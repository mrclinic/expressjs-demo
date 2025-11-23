import { EntitySchema } from "typeorm";

export const User = new EntitySchema({
    name: "User",
    tableName: "users",   // force correct collection
    columns: {
        _id: {
            primary: true,
            type: "objectId",
            generated: true,   // let MongoDB generate
            objectId: true     // explicitly mark as ObjectId 
        },
        username: { type: "string" },
        password: { type: "string" },
        role: { type: "string", default: "user" }
    }
});
