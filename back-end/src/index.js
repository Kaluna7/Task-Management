const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// contoh: app.use("/api/...", require("./routes/..."));

app.get("/", (req, res) => {
  res.json({ message: "API ready" });
});

module.exports = app;
