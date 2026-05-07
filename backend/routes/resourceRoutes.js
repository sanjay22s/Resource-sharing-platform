import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";
import {
  createResource,
  listResources,
  getResourceById,
  openResource,
  downloadResource,
  deleteResource,
  analyticsOverview,
} from "../controllers/resourceController.js";

const router = express.Router();

router.get("/", listResources);
router.get("/analytics", protect, analyticsOverview);
router.get("/:id/open", openResource);
router.get("/:id", getResourceById);
router.post("/", protect, upload.single("file"), createResource);
router.post("/:id/download", protect, downloadResource);
router.delete("/:id", protect, deleteResource);

export default router;
