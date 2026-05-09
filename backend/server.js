const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const mongoose = require("mongoose");

mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB Connected"))
.catch((error) => console.log(error));

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running successfully");
});

const PORT = 5000;
const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Phone", price: 20000 },
  { id: 3, name: "Headphones", price: 3000 },
];
const users = [];
users.push({
  email: "admin@gmail.com",
  password: "1234",
  role: "admin",
});

app.get("/products", (req, res) => {
  res.json(products);
});
app.post("/register", (req, res) => {
  const { email, password } = req.body;

  const newUser = {
  email,
  password,
  role: "user",
};

  users.push(newUser);

  res.json({
    message: "User registered successfully",
    user: newUser,
  });
});
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    (u) =>
      u.email === email &&
      u.password === password
  );

  if (user) {
   res.json({
  message: "Login successful",
  role: user.role,
});
  } else {
    res.status(401).json({
      message: "Invalid credentials",
    });
  }
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});