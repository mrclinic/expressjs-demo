import { AppDataSource } from "../config/data-source.js";
import { Task } from "../entities/Task.js";
import { AppError } from "../utils/AppError.js";
import { catchAsync } from "../utils/catchAsync.js";
import { getObjectId } from "../utils/getObjectId.js";
import { sendPaginatedResponse } from "../utils/paginate.js";

const taskRepo = AppDataSource.getMongoRepository(Task);


// GET /api/tasks
export const getTasks = catchAsync(async (req, res) => {
    const { page, limit, skip } = req.pagination;
    const totalTasks = await taskRepo.count({ deleted: false });
    console.log('totalTasks', totalTasks)
    console.log('page, limit, skip', page, limit, skip)
    const tasks = await taskRepo.find({
        where: { deleted: false },
        skip,
        take: limit,
        order: { createdAt: "DESC" }
    });
    sendPaginatedResponse(res, tasks, totalTasks, page, limit);
});

// GET /api/tasks/:id
export const getTask = catchAsync(async (req, res) => {
    const taskId = getObjectId(req.params.id);
    const task = await taskRepo.findOne({
        where: { _id: taskId, deleted: false }
    });
    if (!task) throw new AppError("Task not found", 404);
    res.json(task);
});

// POST /api/tasks
export const createTask = catchAsync(async (req, res) => {
    const newTask = taskRepo.create({
        ...req.body,
        createdBy: String(req.user.id),
        deleted: false, // ensure soft-delete field is set
        completed: req.body.completed ?? false
    });
    await taskRepo.save(newTask);
    res.status(201).json(newTask);
});

// PATCH /api/tasks/:id
export const updateTask = catchAsync(async (req, res) => {
    const taskId = getObjectId(req.params.id);
    const task = await taskRepo.findOne({
        where: { _id: taskId, deleted: false }
    });
    if (!task) throw new AppError("Task not found", 404);
    taskRepo.merge(task, { ...req.body, updatedBy: String(req.user.id) });
    await taskRepo.save(task);
    res.json(task);
});

// DELETE /api/tasks/:id (soft delete)
export const deleteTask = catchAsync(async (req, res) => {
    const taskId = getObjectId(req.params.id);
    const task = await taskRepo.findOne({
        where: { _id: taskId, deleted: false }
    });
    if (!task) throw new AppError("Task not found", 404);
    task.deleted = true;
    task.updatedBy = String(req.user.id);
    await taskRepo.save(task);
    res.json({ message: "Task deleted (soft delete)" });
});
