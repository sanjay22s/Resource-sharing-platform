import User from "../models/User.js";
import Resource from "../models/Resource.js";
import Download from "../models/Download.js";

export const getProfile = async (req, res) => {
  res.json({ user: req.user });
};

export const updateProfile = async (req, res) => {
  const { name, department, avatar } = req.body;
  const user = await User.findById(req.user._id);
  if (!user) return res.status(404).json({ message: "User not found" });

  user.name = name ?? user.name;
  user.department = department ?? user.department;
  user.avatar = avatar ?? user.avatar;
  await user.save();
  res.json({ user });
};

export const listUsers = async (req, res) => {
  const users = await User.find().select("-password").sort({ createdAt: -1 });
  res.json(users);
};

export const getMyResources = async (req, res) => {
  const resources = await Resource.find({ uploadedBy: req.user._id })
    .populate("uploadedBy", "name email role department")
    .sort({ createdAt: -1 });

  res.json(resources);
};

export const getMyDownloads = async (req, res) => {
  const downloads = await Download.find({ user: req.user._id })
    .populate({
      path: "resource",
      populate: { path: "uploadedBy", select: "name email role department" },
    })
    .sort({ createdAt: -1 });

  res.json(downloads);
};
