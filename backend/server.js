const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const fs = require("fs");

const app = express();
app.use(express.json());
app.use(cors());

const SECRET = "secretkey";

// Load data
let users = [];
let assignments = [];

if (fs.existsSync("data.json")) {
  const data = JSON.parse(fs.readFileSync("data.json"));
  users = data.users || [];
  assignments = data.assignments || [];
}

function saveData() {
  fs.writeFileSync("data.json", JSON.stringify({ users, assignments }));
}

// Middleware
function verifyToken(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) return res.status(401).json({ message: "Access Denied" });

  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ message: "Invalid Token" });
    req.user = decoded;
    next();
  });
}

// Register
app.post("/register", async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 10);
  users.push({
    username: req.body.username,
    password: hashed,
    role: req.body.role
  });
  saveData();
  res.json({ message: "Registered" });
});

// Login
app.post("/login", async (req, res) => {
  const user = users.find(u => u.username === req.body.username);
  if (!user) return res.status(404).json({ message: "User not found" });

  const valid = await bcrypt.compare(req.body.password, user.password);
  if (!valid) return res.status(401).json({ message: "Invalid password" });

  const token = jwt.sign({ username: user.username }, SECRET);
  res.json({ token, role: user.role });
});

// Add Assignment
app.post("/assignments", verifyToken, (req, res) => {
  const assignment = {
    id: Date.now(),
    title: req.body.title,
    description: req.body.description,
    deadline: req.body.deadline,
    submissions: []
  };
  assignments.push(assignment);
  saveData();
  res.json({ message: "Added" });
});

// Get Assignments
app.get("/assignments", verifyToken, (req, res) => {
  res.json(assignments);
});

// Submit
app.post("/submit/:id", verifyToken, (req, res) => {
  const assignment = assignments.find(a => a.id == req.params.id);
  if (!assignment) return res.send("Not found");

  assignment.submissions.push({
    student: req.user.username,
    time: new Date()
  });

  saveData();
  res.json({ message: "Submitted" });
});

// Delete
app.delete("/assignments/:id", verifyToken, (req, res) => {
  assignments = assignments.filter(a => a.id != req.params.id);
  saveData();
  res.json({ message: "Deleted" });
});

app.listen(5000, () => console.log("Server running on port 5000"));