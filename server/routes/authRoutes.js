const express = require("express");
const {
  registerUser,
  loginUser,
  updateProfile,
  getAllUsers,
} = require("../controllers/authController");

console.log("AUTH ROUTES LOADED");

const router = express.Router();

// Test Route
router.get("/test", (req, res) => {
  res.json({ message: "Profile route is working" });
});

// Register
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

// Update Profile
router.put("/profile", updateProfile);

// Get All Users
router.get("/users", getAllUsers);

module.exports = router;