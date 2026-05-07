import express from "express";
import { protect, authorize } from "../middleware/authMiddleware.js";
import {
  getCategories,
  createDepartment,
  createSubject,
} from "../controllers/categoryController.js";

const router = express.Router();

router.get("/", getCategories);
router.post("/departments", protect, authorize("admin"), createDepartment);
router.post("/subjects", protect, authorize("admin"), createSubject);

export default router;
