import express from "express";
const app = express();

// phương thức get với base API
app.get("", (req, res) => {
  res.end("Hello MindX!");
});
app.listen(8080, () => {
  console.log("Server is running!");
});
