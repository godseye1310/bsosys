import express from "express";

import authRoutes from "./auth-routes.js";

const router = express.Router();

// mount all routes here
router.use("/auth", authRoutes);


export default router;