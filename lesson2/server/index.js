import express from "express";

const app = express();

// đây là một cách xử lý, giúp cho server nhận dạng dữ liệu gửi lên là một json
// là một hàm xử lý trung gian, tất cả các request sẽ đều đi qua. (sau này gọi là middleware)
app.use(express.json());

const users = [
  { id: 1, name: "Tai", age: 20 },
  { id: 2, name: "Hieu", age: 25 },
  { id: 3, name: "Tung", age: 60 },
  { id: 4, name: "Lan", age: 75 },
];

// phương thức get với base API
app.get("", (req, res) => {
  const data = { school: "MindX technology school" };

  res.send(data);
});

app.get("/users/old", (req, res) => {
  const queryUser = req.query;
  const ageUser = queryUser.age || 50;

  const oldUsers = users.filter((user) => user.age >= ageUser);
  res.send(oldUsers);
});

app.get("/users/:id", (req, res) => {
  const { id } = req.params;
  const user = users.find((item) => item.id === id);

  if (!id) {
    res.status(400).send({
      message: "Vui lòng nhập id",
      success: false,
      data: null,
    });
  }

  // kiểm tra tồn tại user hay không
  if (!user) {
    res.status(404).send({
      message: "Không tìm thấy user",
      success: false,
      data: null,
    });
  } else {
    res.send({
      message: "Tìm thấy user",
      success: true,
      data: user,
    });
  }
});

app.post("/users", (req, res) => {
  const newUser = req.body;
  //   add new user to the users array
  users.push(newUser);
  //   res new list of users
  res.send(users);
});

app.put("/users/:id", (req, res) => {
  const { id } = req.params;
  const fieldsUpdate = req.body;
  const currentUser = users.find((item) => item.id === id);
  for (const key in fieldsUpdate) {
    currentUser[key] = fieldsUpdate[key];
  }
  res.send(users);
});

app.listen(8080, () => {
  console.log("Server is running!");
});
