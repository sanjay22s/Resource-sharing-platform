import express from "express";
import { protect, authorize } from "../middleware/authMiddleware.js";
import {
  getProfile,
  updateProfile,
  listUsers,
  getMyResources,
  getMyDownloads,
} from "../controllers/userController.js";

const router = express.Router();
router.get("/me", protect, getProfile);
router.put("/me", protect, updateProfile);
router.get("/me/resources", protect, getMyResources);
router.get("/me/downloads", protect, getMyDownloads);
router.get("/", protect, authorize("admin"), listUsers);

export default router;
