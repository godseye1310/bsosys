import Task from "../models/Task.js";

// CREATE TASK
export const createTask = async (req, res) => {
	try {
		const { title, description, assignedTo, dueDate } = req.body;

		if (!["admin", "manager"].includes(req.user.role)) {
			return res.status(403).json({
				message: "Only admin or manager can create tasks",
			});
		}

		const task = await Task.create({
			title,
			description,
			assignedTo,
			dueDate: dueDate ? new Date(dueDate) : undefined,
			createdBy: req.user._id,
		});

		res.status(201).json(task);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};

// GET TASKS (ROLE BASED)
export const getTasks = async (req, res) => {
	try {
		let filter = {};

		if (req.user.role === "user") {
			filter.assignedTo = req.user._id;
		}

		// manager -> can see assigned tasks
		if (req.user.role === "manager") {
			filter = {
				$or: [
					{ assignedTo: req.user._id },
					{ createdBy: req.user._id },
				],
			};
		}

		const tasks = await Task.find(filter)
			.populate("assignedTo", "name email")
			.populate("createdBy", "name email");

		res.status(200).json(tasks);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};

// UPDATE TASK STATUS
export const updateTaskStatus = async (req, res) => {
	try {
		const { status } = req.body;

		const task = await Task.findById(req.params.id);

		if (!task) {
			return res.status(404).json({ message: "Task not found" });
		}

		// only assigned user or admin can update
		if (
			req.user.role !== "admin" &&
			String(task.assignedTo) !== String(req.user._id)
		) {
			return res.status(403).json({ message: "Not allowed" });
		}

		task.status = status;
		await task.save();

		res.status(200).json(task);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};

// ASSIGN TASK
export const assignTask = async (req, res) => {
	try {
		const { assignedTo } = req.body;

		const task = await Task.findById(req.params.id);

		if (!task) {
			return res.status(404).json({ message: "Task not found" });
		}

		// only admin or manager
		if (!["admin", "manager"].includes(req.user.role)) {
			return res.status(403).json({ message: "Not allowed" });
		}

		task.assignedTo = assignedTo;
		await task.save();

		res.status(200).json(task);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};

// GET TASK BY ID
export const getTaskById = async (req, res) => {
	try {
		const task = await Task.findById(req.params.id)
			.populate("assignedTo", "name email")
			.populate("createdBy", "name email");

		if (!task) {
			return res.status(404).json({ message: "Task not found" });
		}

		// RBAC check
		if (
			req.user.role === "user" &&
			String(task.assignedTo?._id) !== String(req.user._id)
		) {
			return res.status(403).json({ message: "Not allowed" });
		}

		if (
			req.user.role === "manager" &&
			String(task.createdBy?._id) !== String(req.user._id) &&
			String(task.assignedTo?._id) !== String(req.user._id)
		) {
			return res.status(403).json({ message: "Not allowed" });
		}

		res.status(200).json(task);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};

// UPDATE TASK DETAILS (Admin or creator only)
export const updateTask = async (req, res) => {
	try {
		const { title, description, dueDate } = req.body;

		const task = await Task.findById(req.params.id);

		if (!task) {
			return res.status(404).json({ message: "Task not found" });
		}

		// Only admin or creator
		if (
			req.user.role !== "admin" &&
			String(task.createdBy) !== String(req.user._id)
		) {
			return res.status(403).json({ message: "Not allowed" });
		}

		if (title) task.title = title;
		if (description) task.description = description;
		if (dueDate) task.dueDate = new Date(dueDate);

		await task.save();

		res.status(200).json(task);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};
