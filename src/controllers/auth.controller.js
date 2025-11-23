import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../config/data-source.js";
import { User } from "../entities/User.js";
import { AppError } from "../utils/AppError.js";
import { catchAsync } from "../utils/catchAsync.js";

const userRepo = AppDataSource.getMongoRepository(User);

export const register = catchAsync(async (req, res) => {
    const { username, password, role } = req.body;
    const existing = await userRepo.findOneBy({ username });
    if (existing) throw new AppError("User already exists", 400);

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = userRepo.create({ username, password: hashedPassword, role });
    await userRepo.save(user);

    res.status(201).json({ message: "User registered" });
});

export const login = catchAsync(async (req, res) => {
    const { username, password } = req.body;
    const user = await userRepo.findOneBy({ username });
    if (!user) throw new AppError("Invalid credentials", 400);

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new AppError("Invalid credentials", 400);

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1h" });
    res.json({ token });
});

// GET /api/users
export const getUsers = catchAsync(async (req, res) => {
    const users = await userRepo.find();
    res.json(users);
});
