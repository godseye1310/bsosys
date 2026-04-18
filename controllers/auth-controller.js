import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { generateToken } from "../utils/jwt.js";

// SIGNUP
export const signup = async (req, res) => {
	try {
		const { name, email, password } = req.body;

		// check existing user
		const existingUser = await User.findOne({ email });
		if (existingUser) {
			return res.status(400).json({ message: "User already exists" });
		}

		// hash password
		const hashedPassword = await bcrypt.hash(password, 10);

		const isFirstUser = (await User.countDocuments()) === 0;

		const role = isFirstUser ? "admin" : "user";

		// create user
		const user = await User.create({
			name,
			email,
			password: hashedPassword,
			role,
		});

		// generate token
		const token = generateToken(user);

		res.status(201).json({
			message: "User created successfully",
			token,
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

// LOGIN
export const login = async (req, res) => {
	try {
		const { email, password } = req.body;

		// find user
		const user = await User.findOne({ email });
		if (!user) {
			return res.status(400).json({ message: "Invalid credentials" });
		}

		// compare password
		const isMatch = await bcrypt.compare(password, user.password);
		if (!isMatch) {
			return res.status(400).json({ message: "Invalid credentials" });
		}

		// generate token
		const token = generateToken(user);

		res.status(200).json({
			message: "Login successful",
			token,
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
