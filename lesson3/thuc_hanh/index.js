import express from "express";
const app = express();

app.use(express.json());

app.get("", (req, res) => {
  res.end("Hello MindX !");
});

app.listen(8080, () => {
  console.log("Server is running!");
});
