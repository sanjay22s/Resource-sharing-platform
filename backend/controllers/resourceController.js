import cloudinary from "../utils/cloudinary.js";
import Resource from "../models/Resource.js";
import Download from "../models/Download.js";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.join(__dirname, "..", "uploads");

const cloudinaryConfigured = () =>
  process.env.CLOUDINARY_CLOUD_NAME &&
  process.env.CLOUDINARY_API_KEY &&
  process.env.CLOUDINARY_API_SECRET &&
  !process.env.CLOUDINARY_CLOUD_NAME.startsWith("your_") &&
  !process.env.CLOUDINARY_API_KEY.startsWith("your_") &&
  !process.env.CLOUDINARY_API_SECRET.startsWith("your_");

const saveLocalFile = async (file, req) => {
  await fs.mkdir(uploadsDir, { recursive: true });
  const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, "-");
  const filename = `${Date.now()}-${safeName}`;
  const destination = path.join(uploadsDir, filename);
  await fs.writeFile(destination, file.buffer);
  const baseUrl = `${req.protocol}://${req.get("host")}`;
  return {
    secure_url: `${baseUrl}/uploads/${filename}`,
    public_id: `local:${filename}`,
  };
};

export const createResource = async (req, res) => {
  const { title, description, category, department, subject, tags } = req.body;
  const file = req.file;

  if (!title || !category || !department || !subject) {
    return res.status(400).json({
      message: "Title, category, department, and subject are required",
    });
  }
  if (!file)
    return res.status(400).json({ message: "Resource file is required" });

  const result = cloudinaryConfigured()
    ? await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { resource_type: "auto", folder: "campushub/resources" },
          (error, response) => {
            if (error) reject(error);
            else resolve(response);
          },
        );
        stream.end(file.buffer);
      })
    : await saveLocalFile(file, req);

  const resource = await Resource.create({
    title,
    description,
    category,
    department,
    subject,
    fileUrl: result.secure_url,
    fileType: file.mimetype,
    cloudinaryId: result.public_id,
    uploadedBy: req.user._id,
    tags: tags ? tags.split(",").map((tag) => tag.trim()) : [],
  });

  res.status(201).json(resource);
};

export const listResources = async (req, res) => {
  const { search, category, department, subject, sort } = req.query;
  const query = {};

  if (search) {
    const regex = { $regex: search, $options: "i" };
    query.$or = [
      { title: regex },
      { description: regex },
      { category: regex },
      { department: regex },
      { subject: regex },
      { tags: regex },
    ];
  }
  if (category) query.category = category;
  if (department) query.department = department;
  if (subject) query.subject = subject;

  const sortBy =
    sort === "downloads"
      ? { downloads: -1 }
      : sort === "oldest"
        ? { createdAt: 1 }
        : { createdAt: -1 };

  const resources = await Resource.find(query)
    .populate("uploadedBy", "name email role department")
    .sort(sortBy);
  res.json(resources);
};

export const getResourceById = async (req, res) => {
  const resource = await Resource.findById(req.params.id).populate(
    "uploadedBy",
    "name email",
  );
  if (!resource) return res.status(404).json({ message: "Resource not found" });
  res.json(resource);
};

export const openResource = async (req, res) => {
  const resource = await Resource.findById(req.params.id);
  if (!resource) return res.status(404).json({ message: "Resource not found" });

  if (resource.cloudinaryId?.startsWith("local:")) {
    const filename = resource.cloudinaryId.replace("local:", "");
    const filePath = path.join(uploadsDir, filename);
    res.setHeader("Content-Type", resource.fileType || "application/octet-stream");
    res.setHeader("Content-Disposition", `inline; filename="${filename}"`);
    return res.sendFile(filePath);
  }

  return res.redirect(resource.fileUrl);
};

export const downloadResource = async (req, res) => {
  const resource = await Resource.findById(req.params.id);
  if (!resource) return res.status(404).json({ message: "Resource not found" });

  resource.downloads += 1;
  await resource.save();
  await Download.create({
    resource: resource._id,
    user: req.user._id,
    ipAddress: req.ip,
  });

  res.json({ fileUrl: resource.fileUrl, message: "Download ready", resource });
};

export const deleteResource = async (req, res) => {
  const resource = await Resource.findById(req.params.id);
  if (!resource) return res.status(404).json({ message: "Resource not found" });

  const isOwner = resource.uploadedBy.toString() === req.user._id.toString();
  const isAdmin = req.user.role === "admin";
  if (!isOwner && !isAdmin) {
    return res.status(403).json({
      message: "You can only delete resources uploaded by your account",
    });
  }

  if (resource.cloudinaryId?.startsWith("local:")) {
    const filename = resource.cloudinaryId.replace("local:", "");
    await fs.rm(path.join(uploadsDir, filename), { force: true });
  } else if (resource.cloudinaryId) {
    await cloudinary.uploader.destroy(resource.cloudinaryId, {
      resource_type: "auto",
    });
  }
  await resource.deleteOne();
  res.json({ message: "Resource deleted successfully" });
};

export const analyticsOverview = async (req, res) => {
  const totalResources = await Resource.countDocuments();
  const totalDownloads = await Download.countDocuments();
  const recentResources = await Resource.find()
    .sort({ createdAt: -1 })
    .limit(5);
  const trending = await Resource.find().sort({ downloads: -1 }).limit(5);

  const categoryStats = await Resource.aggregate([
    { $group: { _id: "$category", count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 5 },
  ]);

  const lastWeek = new Date();
  lastWeek.setDate(lastWeek.getDate() - 6);
  const downloadsByDay = await Download.aggregate([
    { $match: { createdAt: { $gte: lastWeek } } },
    {
      $group: {
        _id: {
          $dateToString: { format: "%Y-%m-%d", date: "$createdAt" },
        },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  const dayLabels = Array.from({ length: 7 }).map((_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    return date.toISOString().slice(0, 10);
  });

  const weeklyDownloads = dayLabels.map((label) => {
    const day = downloadsByDay.find((item) => item._id === label);
    return { label, count: day ? day.count : 0 };
  });

  const activityFeed = await Download.find()
    .sort({ createdAt: -1 })
    .limit(8)
    .populate("user", "name")
    .populate("resource", "title");

  res.json({
    totalResources,
    totalDownloads,
    recentResources,
    trending,
    categoryStats,
    weeklyDownloads,
    activityFeed,
  });
};
