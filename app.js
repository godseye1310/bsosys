import express from "express";
import cors from "cors";
import routes from "./routes/index.js";

const app = express();

// middlewares
app.use(
	cors({
		origin: "*",
	}),
);
app.use(express.json());

// root route (sanity check)
app.get("/", (req, res) => {
	res.send("Smart Ops System API is running...");
});

// health check (useful later)
app.get("/api/health", (req, res) => {
	res.status(200).json({
		status: "OK",
		message: "Server is healthy",
	});
});

app.use("/api", routes);

// 404 handler (IMPORTANT)
app.use((req, res) => {
	res.status(404).json({
		message: "Route not found",
	});
});

export default app;
