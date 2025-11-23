import Joi from "joi";

export const createTaskSchema = Joi.object({
    title: Joi.string().min(3).max(50).required(),
    description: Joi.string().max(200).optional(),
    completed: Joi.boolean().optional(),
});

export const updateTaskSchema = Joi.object({
    title: Joi.string().min(3).max(50).optional(),
    description: Joi.string().max(200).optional(),
    completed: Joi.boolean().optional(),
});
//zod schema(another way for validation)
