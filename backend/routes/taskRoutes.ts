import express from "express";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  toggleTaskStatus
} from "../controllers/taskController";

import { protect, authorize } from "../middleware/authMiddleware";

const router = express.Router();

router.use(protect);

router.post("/", createTask);
router.get("/", getTasks);
router.put("/:id", updateTask);
router.patch("/:id/toggle", toggleTaskStatus);

router.delete("/:id", authorize("admin"), deleteTask);

export default router;
