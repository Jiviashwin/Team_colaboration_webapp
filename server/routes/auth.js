const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const User = require("../models/User");


const router = express.Router();
const { register, login } = require("../controllers/authController");

// Register route
router.post("/register", register);

// Login route
router.post("/login", login);

router.get("/me", authMiddleware, async (req, res) => {
  try {
    console.log("req.user.id:", req.user.id); // Should log user ID

    const user = await User.findById(req.user.id); // no .select("-password")
    if (!user) return res.status(404).json({ msg: "User not found" });

    res.json(user);
  } catch (err) {
    console.error(err); // 🔥 Print the exact Mongo error
    res.status(500).json({ msg: "Server error", error: err.message });
  }
});



module.exports = router;
