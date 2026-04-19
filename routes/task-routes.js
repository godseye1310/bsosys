import express from "express";
import authMiddleware from "../middlewares/auth-middleware.js";

import {
	createTask,
	getTasks,
	updateTaskStatus,
	assignTask,
	getTaskById,
	updateTask,
} from "../controllers/task-controller.js";

import validate from "../middlewares/validate-middleware.js";
import {
	createTaskSchema,
	updateStatusSchema,
	assignTaskSchema,
	updateTaskSchema,
} from "../validators/task-validator.js";

const router = express.Router();

// all protected // gets user info(id & role) from token.
router.use("/", authMiddleware);

router.post("/", validate(createTaskSchema), createTask);
router.get("/", getTasks);
router.patch("/:id/status", validate(updateStatusSchema), updateTaskStatus);
router.patch("/:id/assign", validate(assignTaskSchema), assignTask);
router.get("/:id", getTaskById);
router.patch("/:id", validate(updateTaskSchema), updateTask);

export default router;
