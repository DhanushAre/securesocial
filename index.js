// index.js
const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

let users = [];

app.post("/api/register", (req, res) => {
  users.push(req.body);
  res.json({ message: "User registered", user: req.body });
});

app.get("/api/users", (req, res) => {
  res.json(users);
});

// Use the port Render provides or default to 4000 for local dev
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`✅ SecureSocial running on http://localhost:${PORT}`));
