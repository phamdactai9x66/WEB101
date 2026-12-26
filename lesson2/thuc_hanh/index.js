import express from "express";
import { customers } from "./data.js";
const app = express();

app.use(express.json());

// phương thức get với base API
app.get("", (req, res) => {
  res.end("Hello MindX!");
});

// GET /customers
// Trả về danh sách toàn bộ khách hàng
// Cho phép lọc khách hàng, sắp xếp theo tuổi tăng dần

app.get("/customers", (req, res) => {
  const queryCustomer = req.query;
  const ageCustomer = queryCustomer.age || 50;

  // filter ra những khách hàng có tuổi nhỏ hơn hoặc bằng ageCustomer
  const filteredCustomers = customers.filter(
    (customer) => customer.age <= ageCustomer,
  );

  // sắp xếp theo tuổi tăng dần
  filteredCustomers.sort((a, b) => a.age - b.age);

  res.send(filteredCustomers);
});

// 2. Lấy thông tin chi tiết của một khách hàng
// Viết API để lấy thông tin chi tiết của một khách hàng dựa trên id.
// Endpoint: GET /customers/:id

app.get("/customers/:id", (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).send({
      message: "Vui lòng nhập id",
      success: false,
      data: null,
    });
  }

  // kiểm tra tồn tại customer hay không

  const customer = customers.find((item) => item.id === id);

  if (!customer) {
    return res.status(404).send({
      message: "Khách hàng không tồn tại",
      success: false,
      data: null,
    });
  }

  res.send(customer);
});

// Viết API để lọc danh sách sản phẩm dựa trên khoảng giá minPrice và maxPrice được truyền vào thông qua query parameters, Nếu không có 1 trong 2, thì trả về toàn bộ danh sách product API có dạng như sau:
// GET /products?minPrice=?&maxPrice=?

//  Ví dụ: GET /products?minPrice=5000000&maxPrice=10000000 sẽ trả về danh sách sản phẩm có giá từ 5 triệu đến 10 triệu.

app.get("/products", (req, res) => {
  const { minPrice, maxPrice } = req.query;

  let filteredProducts = products;

  if (minPrice && maxPrice) {
    filteredProducts = products.filter(
      (product) => product.price >= minPrice && product.price <= maxPrice,
    );
  }

  res.send(filteredProducts);
});

// Viết API để thêm một khách hàng mới vào danh sách khách hàng.
// POST /customers

// Nhận thông tin khách hàng từ body của request (bao gồm, name, email, và age).
// Thêm khách hàng mới vào mảng customers và trả về thông tin khách hàng mới thêm. (DONE)
// id phải được sinh ra ngẫu nhiên, không được phép trùng (có thể dùng module crypto) (DONE)
// email là duy nhất, không được trùng. (DONE)

app.post("/customers", (req, rest) => {
  const newCustomer = req.body;

  // Kiểm tra thông tin khách hàng có đầy đủ hay không
  if (
    newCustomer.email === undefined ||
    newCustomer.name === undefined ||
    newCustomer.age === undefined
  ) {
    return rest.status(400).send({
      message: "Vui lòng nhập đầy đủ thông tin khách hàng",
      success: false,
      data: null,
    });
  }

  const existingCustomer = customers.find(
    (customer) => customer.email === newCustomer.email,
  );

  // Kiểm tra email đã tồn tại hay chưa
  if (existingCustomer) {
    return rest.status(400).send({
      message: "Email đã tồn tại",
      success: false,
      data: null,
    });
  }

  // Sinh id ngẫu nhiên
  newCustomer.id = Date.now().toString();
  // Thêm khách hàng mới vào mảng customers
  customers.push(newCustomer);

  rest.status(201).send({
    message: "Khách hàng đã được thêm thành công",
    success: true,
    data: newCustomer,
  });
});

app.listen(8080, () => {
  console.log("Server is running!");
});
