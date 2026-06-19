const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

const DB_FILE = "answers.json";

// Save Answer
app.post("/answer", (req, res) => {
  const { name, answer, time } = req.body;

  let data = [];

  if (fs.existsSync(DB_FILE)) {
    data = JSON.parse(fs.readFileSync(DB_FILE));
  }

  data.push({
    name,
    answer,
    time,
  });

  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));

  res.json({ success: true });
});

// Admin Panel
app.get("/admin", (req, res) => {
  const password = req.query.password;

  if (password !== "Talha123") {
    return res.status(401).json({
      error: "Wrong Password",
    });
  }

  if (!fs.existsSync(DB_FILE)) {
    return res.json([]);
  }

  const data = JSON.parse(fs.readFileSync(DB_FILE));

  res.json(data);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});