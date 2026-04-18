import Joi from "joi";

export const signupSchema = Joi.object({
	name: Joi.string().min(2).required().messages({
		"any.required": "Name is Required.",
		"string.empty": "Name is Required.",
	}),

	email: Joi.string().email().required().messages({
		"any.required": "Email is Required.",
		"string.empty": "Email is Required.",
	}),

	password: Joi.string().min(6).required().messages({
		"any.required": "Password is Required.",
		"string.empty": "Password is Required.",
		"string.min": "Password must be at least 6 characters.",
	}),
});

export const loginSchema = Joi.object({
	email: Joi.string().email().required().messages({
		"any.required": "Email is Required.",
		"string.empty": "Email is Required.",
	}),

	password: Joi.string().required().messages({
		"any.required": "Password is Required.",
		"string.empty": "Password is Required.",
	}),
});
