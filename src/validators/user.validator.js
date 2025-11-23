import Joi from "joi";

export const registerSchema = Joi.object({
    username: Joi.string().alphanum().min(3).max(20).required(),
    password: Joi.string().min(6).required(),
    role: Joi.string().valid("user", "admin").optional(),
});

export const loginSchema = Joi.object({
    username: Joi.string().alphanum().min(3).max(20).required(),
    password: Joi.string().min(6).required(),
});
