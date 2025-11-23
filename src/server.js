import dotenv from "dotenv";
import { AppDataSource } from "./config/data-source.js";
import app from "./app.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

AppDataSource.initialize()//ensure db connection is live and ready for use
    .then(() => {
        console.log("Connected to MongoDB");
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch(err => console.error("DB connection error: ", err));
