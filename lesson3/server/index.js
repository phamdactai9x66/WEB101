import express from "express";
const app = express();

app.use(express.json());

// const users = [
//   { id: 1, name: "Tai", age: 20 },
//   { id: 2, name: "Hieu", age: 25 },
//   { id: 3, name: "Tung", age: 60 },
//   { id: 4, name: "Lan", age: 75 },
// ];

// phương thức get với base API
app.get("", (req, res) => {
  res.end("Hello MindX 123456!");
});

app.get("/users", (req, res) => {
  fetch("http://localhost:3000/users")
    .then((rs) => {
      return rs.json();
    })
    .then((data) => {
      res.send({
        message: "Hello MindX-er",
        data,
      });
    });
});

app.post("/register", (req, res) => {
  try {
    const { userName, email, passWord } = req.body;
    // kiểm tra dữ liệu đầu vào nhận từ body
    if (!userName) throw new Error("userName is required!");
    if (!email) throw new Error("email is required!");
    if (!passWord) throw new Error("password is required!");

    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userName,
        email,
        passWord,
      }),
    })
      .then((rs) => rs.json())
      .then((newUser) => {
        res.status(201).send({
          data: newUser,
          success: true,
          error: "Đăng ký tài khoản thành công",
        });
      })
      .catch((error) => {
        res.status(403).send({
          data: null,
          success: false,
          error: error.message,
        });
      });

    // const newUser = users.push({
    //   userName,
    //   email,
    //   passWord,
    // });
    res.status(201).send({
      data: newUser,
      success: true,
      error: "Đăng ký tài khoản thành công",
    });
  } catch (error) {
    res.status(403).send({
      data: null,
      success: false,
      error: error.message,
    });
  }
});

app.listen(8080, () => {
  console.log("Server is running!");
});
