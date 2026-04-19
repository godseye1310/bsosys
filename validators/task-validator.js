import Joi from "joi";

export const createTaskSchema = Joi.object({
	title: Joi.string().required().messages({
		"any.required": "Title is Required.",
		"string.empty": "Title is Required.",
	}),

	description: Joi.string().allow("", null),

	assignedTo: Joi.string().hex().length(24).optional(),

	dueDate: Joi.date().iso().optional(),
});

export const updateStatusSchema = Joi.object({
	status: Joi.string().valid("todo", "in-progress", "done").required(),
});

export const assignTaskSchema = Joi.object({
	assignedTo: Joi.string().hex().length(24).required().messages({
		"any.required": "assignedTo is Required.",
		"string.empty": "assignedTo is Required.",
	}),
});

export const updateTaskSchema = Joi.object({
	title: Joi.string().optional(),
	description: Joi.string().allow("", null),
	dueDate: Joi.date().iso().optional(),
});
