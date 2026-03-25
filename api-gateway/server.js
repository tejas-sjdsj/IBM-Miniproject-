const express = require("express");
const cors = require("cors");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();
app.use(cors());

app.use("/auth", createProxyMiddleware({
  target: "http://localhost:5001",
  changeOrigin: true
}));

app.listen(5000, () => console.log("API Gateway running on 5000"));