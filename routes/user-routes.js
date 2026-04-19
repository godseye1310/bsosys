import express from "express";
import authMiddleware from "../middlewares/auth-middleware.js";
import allowRoles from "../middlewares/role-middleware.js";

import {
	getUsers,
	getUserById,
	updateUserRole,
} from "../controllers/user-controller.js";

import validate from "../middlewares/validate-middleware.js";
import { updateUserRoleSchema } from "../validators/user-validator.js";

const router = express.Router();

// all routes protected
router.use(authMiddleware);

// get users (admin + manager)
router.get("/", allowRoles("admin", "manager"), getUsers);

// get single user
router.get("/:id", allowRoles("admin", "manager"), getUserById);

// update role (admin only)
router.patch(
	"/:id/role",
	allowRoles("admin"),
	validate(updateUserRoleSchema),
	updateUserRole,
);

export default router;
