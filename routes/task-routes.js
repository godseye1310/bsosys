import express from "express";
import authMiddleware from "../middlewares/auth-middleware.js";

import {
	createTask,
	getTasks,
	updateTaskStatus,
	assignTask,
} from "../controllers/task-controller.js";

const router = express.Router();

// all protected
router.use(authMiddleware);

router.post("/", createTask);
router.get("/", getTasks);
router.patch("/:id/status", updateTaskStatus);
router.patch("/:id/assign", assignTask);

export default router;
