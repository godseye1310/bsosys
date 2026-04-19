import User from "../models/User.js";

// GET ALL USERS (Admin / Manager)
export const getUsers = async (req, res) => {
	try {
		let filter = {};

		// manager → cannot see admins
		if (req.user.role === "manager") {
			filter.role = { $ne: "admin" };
		}

		const users = await User.find(filter).select("-password");

		res.status(200).json(users);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};

// GET SINGLE USER
export const getUserById = async (req, res) => {
	try {
		const user = await User.findById(req.params.id).select("-password");

		if (!user) {
			return res.status(404).json({ message: "User not found" });
		}

		res.status(200).json(user);
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};

// UPDATE USER ROLE (Admin only)

export const updateUserRole = async (req, res) => {
	try {
		const { role } = req.body;

		// Validate role
		const allowedRoles = ["admin", "manager", "user"];
		if (!allowedRoles.includes(role)) {
			return res.status(400).json({ message: "Invalid role" });
		}

		// find user
		const user = await User.findById(req.params.id);

		if (!user) {
			return res.status(404).json({ message: "User not found" });
		}

		// Prevent self role change
		if (String(req.user._id) === req.params.id) {
			return res.status(400).json({
				message: "You cannot change your own role",
			});
		}

		// Prevent removing last admin
		if (user.role === "admin" && role !== "admin") {
			const adminCount = await User.countDocuments({ role: "admin" });

			if (adminCount === 1) {
				return res.status(400).json({
					message: "At least one admin must exist",
				});
			}
		}

		// update role
		user.role = role;
		await user.save();

		res.status(200).json({
			message: "User role updated successfully",
			user: {
				id: user._id,
				name: user.name,
				email: user.email,
				role: user.role,
			},
		});
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
};
