import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import User from "../models/User.js";

function createToken(user) {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is not configured");
  return jwt.sign({ sub: user._id.toString(), role: user.role }, process.env.JWT_SECRET, { expiresIn: "2h" });
}

function publicUser(user) {
  return { id: user._id, name: user.name, email: user.email, role: user.role, avatarUrl: user.avatarUrl };
}

export async function register(req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) return res.status(503).json({ success: false, message: "Database is not connected yet." });
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    if (name.length < 2 || name.length > 80) return res.status(400).json({ success: false, message: "Name must be between 2 and 80 characters." });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ success: false, message: "Enter a valid email address." });
    if (password.length < 8 || password.length > 72) return res.status(400).json({ success: false, message: "Password must be between 8 and 72 characters." });
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ success: false, message: "An account with this email already exists." });
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, passwordHash });
    return res.status(201).json({ success: true, message: "Account created successfully.", token: createToken(user), user: publicUser(user) });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ success: false, message: "An account with this email already exists." });
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) return res.status(503).json({ success: false, message: "Database is not connected yet." });
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    const user = await User.findOne({ email }).select("+passwordHash");
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ success: false, message: "Email or password is incorrect." });
    }
    return res.status(200).json({ success: true, message: "Login successful.", token: createToken(user), user: publicUser(user) });
  } catch (error) {
    next(error);
  }
}

export function getMe(req, res) {
  return res.json({ success: true, user: publicUser(req.user) });
}
