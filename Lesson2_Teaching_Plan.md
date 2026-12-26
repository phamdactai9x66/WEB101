# Lesson Plan - Lesson 2: ExpressJS & CRUD với RESTful API

## 1. Thông tin chung
- **Bài học:** Lesson 2 - ExpressJs
- **Học phần:** Full Stack Web (Backend)
- **Đối tượng:** Học viên đã học Lesson 1 (Node.js http module, route, method cơ bản)
- **Thời lượng đề xuất:** 180 phút (3 tiếng) hoặc 2 buổi x 90 phút
- **Hình thức:** Ôn nhanh Lesson 1 + lý thuyết + live code + thực hành Postman
- **Mục tiêu đầu ra:**
  - Giải thích được vì sao dùng ExpressJS thay vì `http` thuần
  - Cài đặt và khởi tạo server ExpressJS
  - Viết được API GET cơ bản với `req/res`, dùng `res.send()`
  - Hiểu và dùng được **query params**, **route params**, **request body**
  - Thực hiện CRUD (GET/POST/PUT/DELETE) theo tư duy RESTful
  - Trả response có cấu trúc và dùng đúng HTTP status code cơ bản

## 2. Chuẩn bị
- **Giảng viên:** Slide Lesson 2, VS Code, Node.js LTS, Postman, project mẫu
- **Học viên:** Đã cài Node.js/npm, Postman; hiểu Lesson 1
- **Tài liệu nguồn:** https://mindxschool.gitbook.io/full-stack-web/lesson-2-expressjs

## 3. Timeline gợi ý
| Thời gian | Nội dung | Hình thức | Kết quả |
|---|---|---|---|
| 10' | Ôn Lesson 1: http module, route, method | Hỏi đáp | Kết nối kiến thức cũ |
| 15' | Vì sao dùng ExpressJS | Lý thuyết + ví dụ | Hiểu giá trị của framework |
| 15' | Cài đặt & khởi tạo Express server | Live code | Chạy được server Express |
| 15' | GET endpoint, req/res, `res.send` | Live code | Viết được GET API |
| 25' | Read nâng cao: Query params & Route params | Demo + thực hành | Lấy/filter dữ liệu đúng cách |
| 25' | Create với POST + body + `express.json()` | Demo + Postman | Tạo dữ liệu qua body |
| 20' | Update (PUT) & Delete (DELETE) | Demo | Hoàn thiện CRUD |
| 20' | HTTP Status code & response chuẩn | Demo + sửa lỗi | Trả lỗi/thành công rõ ràng |
| 25' | Bài tập users/posts | Thực hành | Vận dụng CRUD RESTful |
| 10' | Tổng kết, Q&A, giao bài | Thảo luận | Chốt kiến thức |

## 4. Kế hoạch giảng dạy chi tiết (Lý thuyết + Ví dụ + Pipeline thực tế)

> **Cách đọc pipeline:** 🔵 Client/Người dùng | 🟠 Server/Express xử lý | 🟣 Middleware/Quy tắc | 🟢 Dữ liệu/Response | 🔴 Lỗi/Cảnh báo

### 4.1 Vì sao chọn ExpressJS (thay cho `http` thuần)?
**Lý thuyết cần truyền đạt (từ slide):**
- `http` module của Node.js làm được server, nhưng code thủ công, dài và phức tạp khi dự án lớn.
- ExpressJS là framework giúp xây server HTTP nhanh, gọn, dễ mở rộng.
- Ưu điểm: đơn giản, linh hoạt, middleware mạnh, hiệu suất tốt (nền Node.js).

**Ví dụ đời sống (pipeline thực tế): Nhà hàng tự quản vs có hệ thống điều phối**
- **Dùng `http` thuần:** giống chủ quán tự nhận order, tự ghi sổ, tự chạy bếp, tự tính tiền -> dễ rối khi đông khách.
- **Dùng ExpressJS:** giống có hệ thống gọi món + điều phối + quy trình chuẩn -> mỗi request đi đúng "luồng" nhanh hơn.

```mermaid
flowchart LR
    A["📱 Client gửi Request"] --> B{"Chọn cách xây server"}
    B -->|"http thuần"| C["🧱 Tự xử lý mọi thứ<br/>route thủ công + parse dữ liệu + check method"]
    C --> D["😵 Code dài, dễ rối khi lớn"]
    B -->|"ExpressJS"| E["🚦 Express App<br/>Routing gọn + middleware + hàm hỗ trợ"]
    E --> F["⚡ Xử lý nhanh, rõ ràng<br/>Dễ mở rộng API"]

    style A fill:#E3F2FD,stroke:#1565C0,color:#0D47A1,stroke-width:2px
    style B fill:#FFF9C4,stroke:#F9A825,color:#F57F17,stroke-width:2px
    style C fill:#FFEBEE,stroke:#C62828,color:#B71C1C,stroke-width:2px
    style D fill:#FBE9E7,stroke:#D84315,color:#BF360C,stroke-width:2px
    style E fill:#E8F5E9,stroke:#2E7D32,color:#1B5E20,stroke-width:2px
    style F fill:#E0F2F1,stroke:#00897B,color:#004D40,stroke-width:2px
```

> 💡 **Chốt:** Express không thay thế Node.js; Express chạy **trên** Node.js để viết web server/API dễ hơn.

---

### 4.2 Cài đặt ExpressJS & khởi tạo server
**Lý thuyết cần truyền đạt:**
- Tạo project: `npm init` -> có `package.json`.
- Cài Express: `npm i express` -> xuất hiện `dependencies.express`.
- Khởi tạo app: `import express from 'express'; const app = express();`
- Lắng nghe cổng: `app.listen(port, callback)`.
- Nhắc lại: muốn dùng ESM (`import`) cần `"type": "module"` trong `package.json`.

**Ví dụ đời sống (pipeline thực tế): Mở cửa hàng mới**
1. 🔵 **Đăng ký giấy phép** = `npm init` (tạo hồ sơ dự án).
2. 📦 **Mua dụng cụ vận hành** = `npm i express`.
3. 🟠 **Dựng quầy vận hành** = `const app = express()`.
4. 🟢 **Mở cửa nhận khách** = `app.listen(8080)`.

```mermaid
flowchart LR
    A["📁 Tạo folder server"] --> B["📝 npm init<br/>Tạo package.json"]
    B --> C["📦 npm i express<br/>Cài dependency"]
    C --> D["🧠 index.js<br/>import express + app = express()"]
    D --> E["🚪 app.listen(8080)<br/>Mở cổng nhận request"]
    E --> F["✅ Server is running!"]

    style A fill:#F3E5F5,stroke:#8E24AA,color:#4A148C,stroke-width:2px
    style B fill:#E3F2FD,stroke:#1565C0,color:#0D47A1,stroke-width:2px
    style C fill:#E1F5FE,stroke:#039BE5,color:#01579B,stroke-width:2px
    style D fill:#FFF3E0,stroke:#EF6C00,color:#E65100,stroke-width:2px
    style E fill:#FFF8E1,stroke:#F9A825,color:#F57F17,stroke-width:2px
    style F fill:#E8F5E9,stroke:#2E7D32,color:#1B5E20,stroke-width:2px
```

**Demo code:**
```js
import express from 'express';
const app = express();

app.listen(8080, () => {
  console.log('Server is running!');
});
```

---

### 4.3 GET Request cơ bản với Express (`req`, `res`, `res.send`)
**Lý thuyết cần truyền đạt:**
- Cú pháp: `app.get(route, (req, res) => { ... })`
- `req` (request): dữ liệu client gửi lên.
- `res` (response): đối tượng server dùng để trả dữ liệu.
- `res.end()` trả được nhưng kém linh hoạt; `res.send()` tiện hơn (tự xử lý tốt hơn cho object/kiểu dữ liệu).

**Ví dụ đời sống (pipeline thực tế): Hỏi lễ tân thông tin trường học**
1. 🔵 Client (browser/Postman) gọi `GET /`.
2. 🟠 Express nhận đúng route `/` và chạy handler.
3. 🟢 Server trả dữ liệu (chuỗi/JSON) bằng `res.send()`.
4. 🔵 Client hiển thị kết quả.

```mermaid
flowchart LR
    A["🌐 Browser / Postman"] -->|"① GET /"| B["🚦 Express Router<br/>app.get('/')"]
    B -->|"② Gọi handler(req,res)"| C["🟠 Xử lý logic<br/>tạo data"]
    C -->|"③ res.send(data)"| D["📦 Response<br/>JSON/Text"]
    D -->|"④ Hiển thị"| A

    style A fill:#E3F2FD,stroke:#1565C0,color:#0D47A1,stroke-width:2px
    style B fill:#FFF3E0,stroke:#EF6C00,color:#E65100,stroke-width:2px
    style C fill:#F3E5F5,stroke:#8E24AA,color:#4A148C,stroke-width:2px
    style D fill:#E8F5E9,stroke:#2E7D32,color:#1B5E20,stroke-width:2px
```

**Demo code:**
```js
app.get('/', (req, res) => {
  const data = { school: 'MindX technology school' };
  res.send(data);
});
```

**Lỗi hay gặp:** trong handler viết `response.send(...)` nhưng tham số tên là `res`.

---

### 4.4 CRUD & RESTful - Bức tranh tổng quan
**Lý thuyết cần truyền đạt:**
- CRUD: Create, Read, Update, Delete.
- RESTful API quy ước method theo hành động:
  - **GET**: đọc dữ liệu
  - **POST**: tạo dữ liệu
  - **PUT**: cập nhật dữ liệu
  - **DELETE**: xóa dữ liệu

**Ví dụ đời sống (pipeline thực tế): Quản lý hồ sơ học viên trên hệ thống trường học**

```mermaid
flowchart LR
    C["📱 Client / Admin Portal"] -->|"🟢 GET /users<br/>Xem danh sách"| S["🖥️ Express API Server"]
    C -->|"🔵 POST /users<br/>Tạo học viên"| S
    C -->|"🟠 PUT /users/:id<br/>Sửa hồ sơ"| S
    C -->|"🔴 DELETE /users/:id<br/>Xóa/ẩn hồ sơ"| S
    S --> D[("🗄️ Data Source<br/>(users array / DB sau này)")]
    D --> S
    S -->|"📦 JSON + Status Code"| C

    style C fill:#E3F2FD,stroke:#1565C0,color:#0D47A1,stroke-width:2px
    style S fill:#FFF3E0,stroke:#EF6C00,color:#E65100,stroke-width:2px
    style D fill:#EDE7F6,stroke:#5E35B1,color:#311B92,stroke-width:2px
```

| Method | Màu | Hành động | Ví dụ đời sống |
|---|---|---|---|
| 🟢 GET | Xanh lá | Đọc | Xem danh sách học viên |
| 🔵 POST | Xanh dương | Tạo mới | Đăng ký học viên mới |
| 🟠 PUT | Cam | Cập nhật | Sửa số điện thoại/địa chỉ |
| 🔴 DELETE | Đỏ | Xóa | Xóa hồ sơ (hoặc đánh dấu đã xóa) |

---

### 4.5 READ nâng cao: Query Params (lọc/truy vấn linh hoạt)
**Lý thuyết cần truyền đạt:**
- Query params dùng để truyền điều kiện truy vấn trên URL: `?key=value&key2=value2`.
- Lấy bằng `req.query` (Express trả về object).
- Phù hợp khi lọc/tìm kiếm tùy chọn (age, keyword, isPublic...).

**Ví dụ đời sống (pipeline thực tế): Lọc sản phẩm trên Shopee**
- Người dùng chọn "tuổi >= 50", "địa chỉ Hà Nội" -> app gắn điều kiện lên URL.
- Server đọc query, lọc dữ liệu, trả kết quả phù hợp.

```mermaid
flowchart LR
    A["👤 User chọn bộ lọc<br/>old=50"] --> B["📱 Client tạo URL<br/>/users?old=50"]
    B -->|"① GET /users?old=50"| C["🖥️ Express Server"]
    C -->|"② req.query = { old: '50' }"| D["⚙️ Lọc dữ liệu<br/>age >= 50"]
    D -->|"③ Kết quả lọc"| E["📦 Response JSON<br/>Danh sách user phù hợp"]
    E --> A

    style A fill:#F3E5F5,stroke:#8E24AA,color:#4A148C,stroke-width:2px
    style B fill:#E3F2FD,stroke:#1565C0,color:#0D47A1,stroke-width:2px
    style C fill:#FFF3E0,stroke:#EF6C00,color:#E65100,stroke-width:2px
    style D fill:#FFF9C4,stroke:#F9A825,color:#F57F17,stroke-width:2px
    style E fill:#E8F5E9,stroke:#2E7D32,color:#1B5E20,stroke-width:2px
```

**Demo code:**
```js
app.get('/users', (req, res) => {
  const { old } = req.query;
  if (old) {
    return res.send(users.filter((u) => u.age >= Number(old)));
  }
  res.send(users);
});
```

**Gợi ý hỏi lớp:** URL Google Translate có query nào? (`sl`, `tl`, `text`, `op`).

---

### 4.6 READ nâng cao: Route Params (lấy đúng 1 tài nguyên theo id)
**Lý thuyết cần truyền đạt:**
- Route params dùng khi định danh tài nguyên cụ thể trên đường dẫn: `/users/:id`.
- Lấy bằng `req.params`.
- Có thể có nhiều params (nested route): `/users/:id/posts/:postId`.
- Nên dùng gọn, rõ nghĩa; ưu tiên `:id` cho resource chính.

**Ví dụ đời sống (pipeline thực tế): Tra cứu hồ sơ bệnh nhân theo mã số**
- Mã hồ sơ nằm ngay trên "địa chỉ" hồ sơ: `/patients/12345`.
- Server lấy đúng `12345` để tìm đúng người.

```mermaid
flowchart LR
    A["📱 Client gọi<br/>GET /users/12345"] --> B["🚦 Route match<br/>/users/:id"]
    B --> C["🟠 req.params<br/>{ id: '12345' }"]
    C --> D["🔎 Tìm user theo id"]
    D --> E{"Có user?"}
    E -->|"Có"| F["✅ Trả user"]
    E -->|"Không"| G["❌ Trả lỗi không tìm thấy"]

    style A fill:#E3F2FD,stroke:#1565C0,color:#0D47A1,stroke-width:2px
    style B fill:#FFF3E0,stroke:#EF6C00,color:#E65100,stroke-width:2px
    style C fill:#F3E5F5,stroke:#8E24AA,color:#4A148C,stroke-width:2px
    style D fill:#FFF9C4,stroke:#F9A825,color:#F57F17,stroke-width:2px
    style E fill:#FFE0B2,stroke:#FB8C00,color:#E65100,stroke-width:2px
    style F fill:#E8F5E9,stroke:#2E7D32,color:#1B5E20,stroke-width:2px
    style G fill:#FFEBEE,stroke:#C62828,color:#B71C1C,stroke-width:2px
```

**Demo code:**
```js
app.get('/users/:id', (req, res) => {
  const { id } = req.params;
  const user = users.find((item) => item.id === id);
  res.send(user);
});
```

**So sánh nhanh (nói trên lớp):**
- **Query params**: lọc/tìm kiếm (`?old=50&city=HN`) -> tùy chọn, nhiều điều kiện.
- **Route params**: định danh tài nguyên (`/users/:id`) -> thường bắt buộc, chỉ rõ đối tượng.

---

### 4.7 CREATE với POST + Request Body + Middleware `express.json()`
**Lý thuyết cần truyền đạt:**
- POST dùng để tạo dữ liệu mới.
- Dữ liệu gửi trong **request body** (không lộ trên URL như query cho dữ liệu nhạy cảm/lớn).
- Cần `app.use(express.json())` để Express parse JSON body -> đọc được `req.body`.
- `express.json()` là middleware (hàm trung gian chạy qua request).

**Ví dụ đời sống (pipeline thực tế): Điền form đăng ký tài khoản**
- Client điền form (name, email, age) -> gửi "trong phong bì" (body), không dán lên thanh địa chỉ.
- Cổng an ninh (middleware) kiểm tra/đọc đúng định dạng JSON.
- Server nhận dữ liệu, tạo user mới, trả kết quả.

```mermaid
flowchart LR
    A["📝 Client điền form<br/>name, email, age"] -->|"① POST /users<br/>Body JSON"| B["🛂 Middleware<br/>express.json()"]
    B -->|"② Parse body thành object"| C["🟠 Handler POST /users"]
    C -->|"③ req.body"| D["⚙️ Validate + Tạo user mới"]
    D --> E[("🗄️ Lưu vào users[] / DB")]
    E --> F["📦 Response 201<br/>Tạo thành công"]
    F --> A

    style A fill:#E3F2FD,stroke:#1565C0,color:#0D47A1,stroke-width:2px
    style B fill:#EDE7F6,stroke:#5E35B1,color:#311B92,stroke-width:2px
    style C fill:#FFF3E0,stroke:#EF6C00,color:#E65100,stroke-width:2px
    style D fill:#FFF9C4,stroke:#F9A825,color:#F57F17,stroke-width:2px
    style E fill:#F1F8E9,stroke:#689F38,color:#33691E,stroke-width:2px
    style F fill:#E8F5E9,stroke:#2E7D32,color:#1B5E20,stroke-width:2px
```

**Demo code:**
```js
app.use(express.json());

app.post('/users', (req, res) => {
  const body = req.body;
  users.push(body);
  res.send(users);
});
```

**Lưu ý Postman:** Body -> raw -> JSON.

---

### 4.8 UPDATE (PUT) & DELETE
**Lý thuyết cần truyền đạt:**
- **PUT**: cập nhật dữ liệu (thường gửi `id` qua params + dữ liệu mới qua body).
- **DELETE**: xóa dữ liệu theo `id` (params).
- Thực tế production thường **soft delete** (`isDelete: true`) thay vì xóa hẳn.

**Ví dụ đời sống (pipeline thực tế): Cập nhật/hủy đơn hàng**
- PUT: khách đổi địa chỉ nhận hàng cho đơn `#123`.
- DELETE: khách hủy đơn `#123` (hệ thống thường chỉ đánh dấu hủy để còn lưu lịch sử).

```mermaid
flowchart TD
    A["📱 Client chọn đơn #123"] --> B{"Hành động"}
    B -->|"🟠 PUT /orders/123<br/>Body: địa chỉ mới"| C["Server tìm đơn theo id"]
    C --> D["Cập nhật field cần đổi"]
    D --> E["✅ Response: Đơn đã cập nhật"]

    B -->|"🔴 DELETE /orders/123"| F["Server tìm đơn theo id"]
    F --> G{"Xóa kiểu nào?"}
    G -->|"Hard delete"| H["Xóa khỏi mảng/DB"]
    G -->|"Soft delete (khuyến nghị)"| I["Đánh dấu isDelete=true"]
    H --> J["✅ Response: Đã xóa"]
    I --> J

    style A fill:#E3F2FD,stroke:#1565C0,color:#0D47A1,stroke-width:2px
    style B fill:#FFF9C4,stroke:#F9A825,color:#F57F17,stroke-width:2px
    style C fill:#FFF3E0,stroke:#EF6C00,color:#E65100,stroke-width:2px
    style D fill:#FFE0B2,stroke:#FB8C00,color:#E65100,stroke-width:2px
    style E fill:#E8F5E9,stroke:#2E7D32,color:#1B5E20,stroke-width:2px
    style F fill:#FFF3E0,stroke:#EF6C00,color:#E65100,stroke-width:2px
    style G fill:#F3E5F5,stroke:#8E24AA,color:#4A148C,stroke-width:2px
    style H fill:#FFEBEE,stroke:#C62828,color:#B71C1C,stroke-width:2px
    style I fill:#E0F2F1,stroke:#00897B,color:#004D40,stroke-width:2px
    style J fill:#E8F5E9,stroke:#2E7D32,color:#1B5E20,stroke-width:2px
```

**Demo code:**
```js
app.put('/users/:id', (req, res) => {
  const { id } = req.params;
  const fieldsUpdate = req.body;
  const currentUser = users.find((item) => item.id === id);
  for (const key in fieldsUpdate) {
    currentUser[key] = fieldsUpdate[key];
  }
  res.send(users);
});

app.delete('/users/:id', (req, res) => {
  const { id } = req.params;
  const idx = users.findIndex((item) => item.id === id);
  users.splice(idx, 1);
  res.send(users);
});
```

**Bug cần chỉ ra (rất hay gặp):** slide dùng `currentUser[key] === fieldsUpdate[key]` (so sánh) thay vì `=` (gán) -> dữ liệu không cập nhật.

---

### 4.9 HTTP Status Code & Response chuẩn
**Lý thuyết cần truyền đạt:**
- Status code giúp client biết kết quả thuộc nhóm nào: thành công, lỗi client, lỗi server...
- Một số mã hay dùng: `200`, `201`, `401`, `403`, `404`, `500`.
- Nên trả response có cấu trúc: `{ message, success, data }` + status code phù hợp.

**Ví dụ đời sống (pipeline thực tế): Gọi shipper giao hàng**
- 200: giao thành công.
- 201: tạo đơn giao mới thành công.
- 404: không tìm thấy địa chỉ/đơn.
- 401/403: không có quyền/không được phép.
- 500: hệ thống giao vận lỗi nội bộ.

```mermaid
flowchart TD
    A["📱 Client gửi Request"] --> B["🖥️ Express xử lý"]
    B --> C{"Kết quả?"}
    C -->|"Thành công"| D["🟢 200 OK<br/>Lấy/Cập nhật thành công"]
    C -->|"Tạo mới thành công"| E["🔵 201 Created"]
    C -->|"Thiếu xác thực"| F["🟡 401 Unauthorized"]
    C -->|"Không có quyền"| G["🟠 403 Forbidden"]
    C -->|"Không tìm thấy dữ liệu"| H["🔴 404 Not Found"]
    C -->|"Lỗi server"| I["⚫ 500 Internal Server Error"]

    style A fill:#E3F2FD,stroke:#1565C0,color:#0D47A1,stroke-width:2px
    style B fill:#FFF3E0,stroke:#EF6C00,color:#E65100,stroke-width:2px
    style C fill:#FFF9C4,stroke:#F9A825,color:#F57F17,stroke-width:2px
    style D fill:#E8F5E9,stroke:#2E7D32,color:#1B5E20,stroke-width:2px
    style E fill:#E1F5FE,stroke:#0288D1,color:#01579B,stroke-width:2px
    style F fill:#FFF8E1,stroke:#FBC02D,color:#F57F17,stroke-width:2px
    style G fill:#FBE9E7,stroke:#FB8C00,color:#E65100,stroke-width:2px
    style H fill:#FFEBEE,stroke:#C62828,color:#B71C1C,stroke-width:2px
    style I fill:#ECEFF1,stroke:#455A64,color:#263238,stroke-width:2px
```

**Demo code:**
```js
app.get('/users/:id', (req, res) => {
  const { id } = req.params;
  const user = users.find((item) => item.id === id);
  if (!user) {
    return res.status(404).send({
      message: 'Không tìm thấy user',
      success: false,
      data: null,
    });
  }
  return res.status(200).send({
    message: 'Tìm user thành công',
    success: true,
    data: user,
  });
});
```

**Lưu ý giảng viên:** Trường hợp "không tìm thấy" nên dùng `404` (slide ví dụ có chỗ dùng `500`, cần giải thích lại cho đúng ngữ nghĩa).

## 5. Mini Demo Script (giảng viên chạy live)
1. `mkdir server && cd server && npm init -y`
2. `npm i express`
3. Tạo `index.js`, bật server Express (`listen`).
4. Viết `GET /` trả JSON bằng `res.send()`.
5. Tạo mảng `users` giả -> viết `GET /users` và `GET /users?old=50` (query).
6. Viết `GET /users/:id` (params).
7. Thêm `app.use(express.json())` -> viết `POST /users` (body).
8. Viết `PUT /users/:id` và `DELETE /users/:id`.
9. Thêm status code (`200/201/404`) và test toàn bộ bằng Postman.

## 6. Bài tập trên lớp (theo slide) + tiêu chí chấm nhanh
**Dữ liệu:** tạo `data.js` gồm `users` và `posts` như slide.

**Bài tập:**
1. GET `/users/:id` - lấy thông tin user theo id
2. POST `/users` - tạo user (id random/uuid, email duy nhất)
3. GET `/users/:userId/posts` (hoặc endpoint tương đương) - lấy posts của user
4. POST `/users/:userId/posts` - tạo post cho user
5. PUT `/posts/:postId` - cập nhật post (chỉ chủ post được sửa)
6. DELETE `/posts/:postId` - xóa post (chỉ chủ post được xóa)
7. GET `/posts?content=...` - tìm post theo content
8. GET `/posts?isPublic=true` - chỉ trả post public

**Tiêu chí chấm nhanh:**
- Đúng method + endpoint + cách lấy dữ liệu (`params/query/body`)
- Có validate cơ bản (thiếu field, không tìm thấy, trùng email)
- Response JSON có cấu trúc rõ ràng
- Dùng status code hợp lý (`200/201/400/403/404`)

## 7. Lưu ý sư phạm & lỗi hay gặp
- Quên `app.use(express.json())` -> `req.body` bị `undefined`.
- Nhầm `query params` (`req.query`) với `route params` (`req.params`).
- Dùng `===` thay vì `=` khi cập nhật dữ liệu (bug trong slide PUT).
- Không trả `return` sau khi `res.status(...).send(...)` -> code chạy tiếp gây lỗi gửi response 2 lần.
- Dùng `500` cho mọi lỗi; cần phân biệt `400/404/401/403/500`.
- Quên restart server sau khi sửa code (hoặc chưa dùng nodemon).
- Đặt route động `/users/:id` trước route tĩnh đặc biệt nếu thiết kế chưa cẩn thận (nên nhắc quy tắc đặt route).

## 8. Câu hỏi thảo luận cuối buổi
1. Khi nào dùng query params, khi nào dùng route params?
2. Vì sao POST nên dùng body thay vì nhét dữ liệu nhạy cảm lên URL?
3. Vì sao production thường soft delete thay vì xóa hẳn?

## 9. Bài về nhà
- Hoàn thiện 8 bài tập users/posts.
- Chuẩn hóa response `{ message, success, data }` cho tất cả API.
- Bổ sung xử lý lỗi: user không tồn tại, post không tồn tại, không có quyền sửa/xóa.
- Đọc trước Lesson 3: lưu trữ dữ liệu bằng resource/database thay vì mảng trong file JS.

## 10. Tài liệu tham khảo
- Slide Lesson 2: https://mindxschool.gitbook.io/full-stack-web/lesson-2-expressjs
- HTTP Status Codes: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status
- HTTP Request structure: https://bkhost.vn/blog/http-request/
