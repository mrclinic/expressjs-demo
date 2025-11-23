import "reflect-metadata";
import { DataSource } from "typeorm";
import { Task } from "../entities/Task.js";
import { User } from "../entities/User.js";

/** for mongoose */
/* export const AppDataSource = new DataSource({
    type: "mongodb",
    url: process.env.MONGO_URI,
    useNewUrlParser: true,
    useUnifiedTopology: true,
    synchronize: true,
    logging: false,
    entities: [Task, User],
}); */

/**for typeorm */
export const AppDataSource = new DataSource({
    type: "mongodb",
    host: "localhost",
    port: 27017,
    username: "root",
    password: "example",
    database: "taskdb",
    authSource: "admin",
    synchronize: true,
    logging: false,
    entities: [Task, User],
});
