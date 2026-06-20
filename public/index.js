require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Body parsing middleware for JSON bodies
app.use(express.json());

// BONUS: Custom logging middleware
app.use((req, res, next) => {
  console.log(
    `[${new Date().toISOString()}] ${req.method} request to ${req.url}`,
  );
  next();
});

// Serve static HTML page at root '/'
app.use(express.static(path.join(__dirname, "public")));

// POST /user route -> Accepts {name, email}; responds "Hello, [name]!"
app.post("/user", (req, res) => {
  const { name, email } = req.body;

  // Error handling: 400 for missing data
  if (!name || !email) {
    return res
      .status(400)
      .json({ error: "Missing required fields: name and email" });
  }

  return res.status(201).send(`Hello, ${name}!`);
});

// GET /user/:id route -> Responds "User [id] profile"
app.get("/user/:id", (req, res) => {
  const userId = req.params.id;
  res.send(`User ${userId} profile`);
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something broke!");
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
