import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import Admin from "../models/Admin.js";

const router = express.Router();

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "Username and password are required" });
    }

    const admin = await Admin.findOne({
      $or: [{ username }, { email: username }],
    });
    if (!admin) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({
      token,
      admin: { id: admin._id, username: admin.username, email: admin.email },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/register  (only used to create the first admin; disabled if one exists)
router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const existing = await Admin.countDocuments();
    if (existing > 0) {
      return res.status(403).json({ message: "Admin already exists" });
    }
    const admin = await Admin.create({ username, email, password });
    res.status(201).json({ id: admin._id, username: admin.username });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
