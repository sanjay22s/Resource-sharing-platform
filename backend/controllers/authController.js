import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const generateToken = (id, expiresIn = "7d") => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn });
};

export const register = async (req, res) => {
  const { name, email, password, role, department, adminInviteCode } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email, and password are required" });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters" });
  }
  const existing = await User.findOne({ email });
  if (existing)
    return res.status(409).json({ message: "Email already registered" });

  const requestedRole =
    role === "admin" && adminInviteCode === process.env.ADMIN_INVITE_CODE
      ? "admin"
      : "student";

  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: requestedRole,
    department,
  });

  res.status(201).json({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department,
    },
    token: generateToken(user._id, "7d"),
  });
};

export const login = async (req, res) => {
  const { email, password, rememberMe } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  const user = await User.findOne({ email });
  if (!user)
    return res.status(401).json({ message: "Invalid login credentials" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid)
    return res.status(401).json({ message: "Invalid login credentials" });

  user.rememberMe = rememberMe ?? false;
  await user.save();

  const expiresIn = rememberMe ? "7d" : "1d";
  res.json({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department,
      rememberMe: user.rememberMe,
    },
    token: generateToken(user._id, expiresIn),
  });
};

export const profile = async (req, res) => {
  const user = req.user;
  res.json({ user });
};
