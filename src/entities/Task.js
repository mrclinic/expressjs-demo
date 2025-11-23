import { EntitySchema } from "typeorm";

export const Task = new EntitySchema({
    name: "Task",
    tableName: "tasks",   // force correct collection
    columns: {
        _id: {
            primary: true,
            type: "objectId",
            generated: true,   // let MongoDB generate
            objectId: true     // explicitly mark as ObjectId
        },
        title: {
            type: "string"
        },
        description: {
            type: "string",
            nullable: true
        },
        completed: {
            type: "boolean",
            default: false
        },
        deleted: {
            type: "boolean",
            default: false
        },
        createdBy: {
            type: "string",
            nullable: true
        },
        updatedBy: {
            type: "string",
            nullable: true
        },
        createdAt: {
            type: "timestamp",
            createDate: true,   // auto-set when created
        },
        updatedAt: {
            type: "timestamp",
            updateDate: true,   // auto-set when updated
        },
    }
});
