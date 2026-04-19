import Joi from "joi";

export const updateUserRoleSchema = Joi.object({
	role: Joi.string().valid("admin", "manager", "user").required(),
});
