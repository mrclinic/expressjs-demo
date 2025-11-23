# Task API - Express.js Course Project

A **RESTful Task Management API** built with **Express.js, MongoDB (TypeORM), JWT authentication, and Swagger documentation**.  
This project is designed as a learning resource for Express.js courses, with progressive challenges and “wow” features.

---

## Features

- User authentication with **JWT**
- Role-based access (`user`, `admin`)
- Task CRUD operations with **soft deletes**
- Input validation using **Joi**
- Centralized error handling (`AppError`)
- Async controller wrapper (`catchAsync`)
- **Swagger UI** API documentation
- Security: **Helmet, CORS, rate limiting**
- Dockerized MongoDB and Express app
- Bonus: Activity logs (`createdBy`, `updatedBy`)

---

## Project Structure

task-api/
│── src/
│ ├── config/ # DB + Swagger config
│ ├── controllers/ # Task & Auth logic
│ ├── entities/ # MongoDB models
│ ├── middleware/ # Auth, Validation, Errors
│ ├── routes/ # Express routes
│ ├── utils/ # AppError, catchAsync
│ ├── validators/ # Joi schemas
│ ├── app.js
│ └── server.js
│── .env
│── package.json
│── Dockerfile
│── docker-compose.yml


---

## Prerequisites

- Docker & Docker Compose installed  
- Node.js & npm (if running without Docker)  
- vs code

---

## Running with Docker

1. Build and start containers:

```bash
docker-compose up --build
API will be available at:

http://localhost:5000


Swagger UI (interactive API docs):

http://localhost:5000/api/docs


MongoDB is accessible inside Docker at:

mongodb://root:example@mongodb:27017/taskdb?authSource=admin


Running Locally (Without Docker)

Install dependencies:

npm install


Create a .env file (example):

MONGO_URI=mongodb://root:example@localhost:27017/taskdb?authSource=admin
JWT_SECRET=supersecretkey
PORT=5000


Start MongoDB (if installed locally) or use Docker for MongoDB:


docker run -d -p 27017:27017 --name mongo -e MONGO_INITDB_ROOT_USERNAME=root -e MONGO_INITDB_ROOT_PASSWORD=example mongo

Confirm your Mongo container is running with authentication
docker exec -it mongo mongosh -u root -p example --authenticationDatabase admin


Run the server:

npm run dev


Open Swagger UI:

http://localhost:5000/api/docs

API Endpoints
Auth

POST /api/auth/register – Register new user

POST /api/auth/login – Login and get JWT

GET /api/auth/me – Get current logged-in user

Tasks

GET /api/tasks – Get all tasks

GET /api/tasks/:id – Get task by ID

POST /api/tasks – Create task (admin only)

PUT /api/tasks/:id – Update task (admin only)

PUT /api/tasks/complete-all – Mark all tasks completed (admin only)

DELETE /api/tasks/:id – Soft delete task (admin only)

All routes are protected with JWT, except register/login.

Challenges & Assignments

Pagination: GET /tasks?page=1&limit=10

Task Filtering: GET /tasks?completed=true

Mark All Tasks Completed: PUT /tasks/complete-all

User Profile: GET /auth/me

Extend Validation: Add fields like dueDate, priority

Extra Features (Wow Factor)

Soft deletes with deleted field

Activity logs: createdBy, updatedBy

Security: helmet, cors, rate-limit

Full Swagger UI documentation

Unit & integration tests (Jest + Supertest)

Dockerized for instant setup

Teaching Notes

Introduce one feature per module (CRUD → Auth → Validation → Errors → Docs → Security → Docker)

Encourage students to experiment with Swagger UI

Assign challenges as mini-projects or homework

Show deployment to Render / Heroku / Railway

References

Express.js

TypeORM

MongoDB

Swagger UI

Joi Validation

Conclusion

This project is a full-stack-ready backend teaching resource that illustrates professional patterns in Node.js/Express development.
With Docker and Swagger, students can focus on learning best practices without setup issues


docker exec -it task-mongo mongosh -u root -p example
use taskdb
db.tasks.find().pretty()
Run in Mongo shell:

db.tasks.updateMany(
  { deleted: { $exists: false } },
  { $set: { deleted: false } }
)


This sets deleted: false for all old tasks.