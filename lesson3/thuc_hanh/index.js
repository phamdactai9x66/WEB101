import express from "express";
const app = express();

app.use(express.json());

app.get("", (req, res) => {
  console.log("Hello");
  res.end("Hello MindX !");
});

// 1. Lấy danh sách người dùng (có lọc)
// Endpoint: GET /users
// ●      Không có query -> trả về toàn bộ người dùng.
// ●      role: lọc theo vai trò. Ví dụ: /users?role=admin
// ●      isActive: lọc theo trạng thái. Ví dụ: /users?isActive=false -> danh sách tài khoản bị khóa.
// ●      minAge & maxAge: lọc theo khoảng tuổi. Ví dụ: /users?minAge=10&maxAge=12. Thiếu 1 trong 2 thì chỉ lọc theo giá trị còn lại.

const fetchDataUser = () => {
  return fetch("http://localhost:3000/users")
    .then((rs) => rs.json())
    .then((data) => {
      return data;
    });
};

app.get("/users", async (req, res) => {
  try {
    const { role, isActive, minAge, maxAge } = req.query;

    // const fetchUser = await (await fetch("http://localhost:3000/users")).json();

    // lay data tu table User
    let fetchUser = await fetchDataUser();

    // // lọc theo role nếu có query role
    if (role) {
      fetchUser = fetchUser.filter((user) => user.role === role);
    }

    // lọc theo isActive nếu có query isActive
    if (isActive) {
      const isActiveBool = isActive === "true";
      fetchUser = fetchUser.filter((user) => user.isActive === isActiveBool);
    }

    // lọc theo minAge và maxAge nếu có query minAge hoặc maxAge
    if (minAge) {
      fetchUser = fetchUser.filter((user) => user.age >= parseInt(minAge));
    }

    // lọc theo maxAge nếu có query maxAge
    if (maxAge) {
      fetchUser = fetchUser.filter((user) => user.age <= parseInt(maxAge));
    }

    res.send({
      message: "Lấy danh sách người dùng thành công",
      data: fetchUser,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error occurred while fetching users" });
  }
});

app.listen(8080, () => {
  console.log("Server is running!");
});
