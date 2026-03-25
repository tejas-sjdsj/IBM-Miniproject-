const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/login", (req, res) => {
  const { username } = req.body;
  res.json({ username });
});

app.listen(5001, () => console.log("Auth Service running on 5001"));