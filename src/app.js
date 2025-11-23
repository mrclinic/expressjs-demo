import express from "express";
import taskRoutes from "./routes/task.routes.js";
import authRoutes from "./routes/auth.routes.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFound } from "./middleware/notFound.js";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger.js";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import cors from "cors";

/*What it does: Creates a new Express application instance.
Meaning: app is now your main server object. You attach middleware, routes, and error handlers to it.
Why it matters: Without this, you cannot register routes or middleware. Think of it as initializing your server */
const app = express();

/*What it does: Adds built-in middleware to parse incoming JSON request bodies.
Meaning: If a client sends a request with Content-Type: application/json, this middleware converts the raw JSON into a JavaScript object and attaches it to req.body.
Why it matters: Enables your routes/controllers to easily access request data like:
req.body.title, req.body.completed*/
app.use(express.json());

/*What it does: Adds Cross-Origin Resource Sharing headers to responses.
Meaning: Allows browsers from other domains (like http://localhost:3000) to access your API.
Why it matters: Browsers block requests to different origins by default. Without CORS, front-end apps hosted on another domain can’t call your API.
Optional customization: You can configure CORS to allow only specific domains:
app.use(cors({ origin: "https://myfrontend.com" }));*/
app.use(cors());

/*What it does: Adds multiple security HTTP headers to your responses.
Meaning: Protects your API from some common attacks like:
Cross-site scripting (XSS), Clickjacking, MIME-type sniffing, Other common vulnerabilities
Why it matters: Security best practice — it helps harden your API without you having to manually configure headers.*/
app.use(helmet());

/*What it does: Adds a rate limiting middleware.
Options:
windowMs: 15 * 60 * 1000 → 15 minutes
max: 100 → maximum 100 requests per IP per window
Meaning: Prevents abuse by limiting the number of requests a client can make in a certain time.
Why it matters: Protects your server from brute-force attacks and accidental overload.
Example: If a single IP makes 101 requests in 15 minutes, they get blocked temporarily.*/
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

/*What it does: Mounts your task routes on the /api/tasks path.
Meaning: Any request starting with /api/tasks is handled by taskRoutes.*/
app.use("/api/tasks", taskRoutes);

/*What it does: Mounts your authentication routes on /api/auth.
Meaning: All authentication endpoints (login, register, token refresh, etc.) go here*/
app.use("/api/auth", authRoutes);

/*What it does: Serves your Swagger UI documentation.
swaggerUi.serve → middleware to serve static Swagger assets
swaggerUi.setup(swaggerSpec) → middleware to render your API documentation from your OpenAPI specification (swaggerSpec).
Meaning: Now you can open http://localhost:5000/api/docs in a browser to see your interactive API docs.*/
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/*What it does: Handles any route not defined in your app.
Meaning: If a client requests a URL that doesn’t match any route, this middleware triggers. Usually it sends a 404 response.
Why it matters: Prevents your API from hanging on undefined routes and provides a consistent 404 response.*/
app.use(notFound);

/*What it does: Centralized error-handling middleware.
Meaning: Catches any errors thrown in your routes or middleware (including async errors via catchAsync) and formats a proper response.
Why it matters: Keeps error responses consistent and avoids exposing stack traces to clients in production.*/
app.use(errorHandler);

export default app;
