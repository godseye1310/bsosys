# Smart Operations System (Backend)

A scalable backend system designed to improve team operations, task management, and accountability.

---

## Overview

This system provides:

*  Authentication (JWT-based)
*  Role-Based Access Control (Admin, Manager, User)
*  Task Management System
*  User Management & Role Assignment
*  Input Validation
*  Clean Architecture

---

## Tech Stack

* **Node.js**
* **Express.js**
* **MongoDB (Mongoose)**
* **JWT Authentication**
* **Joi Validation**

---

## Project Structure

```
├── controllers/
├── models/
├── routes/
├── middlewares/
├── validators/
├── utils/
├── config/
├── app.js
├── server.js
└── package.json
```

---

## Setup Instructions

### 1. Clone the repo

```bash
git clone <repo-url>
cd bsosys
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Setup environment variables

Create a `.env` file:

```env
PORT=5170
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
```

---

### 4. Run the server

```bash
npm run dev
```

---

### 5. API Base URL

```
http://localhost:5170/api
```

---

## Authentication

All protected routes require:

```
Authorization: Bearer <JWT_TOKEN>
```

---

## Roles

* **Admin** → Full system control
* **Manager** → Manage tasks and assignments
* **User** → Execute assigned tasks

---

## Core Features

### Task Management

* Create tasks
* Assign tasks
* Update task status

### User Management

* View users
* Assign roles (admin only)

---

## API Testing

Use:

* Postman

---

## Deployment

Backend deployed on:

* Render

Database:

* MongoDB Atlas

---

## Notes

* Input validation handled via Joi
* Role-based authorization enforced in middleware + controllers
* CORS enabled for frontend integration

---

## Future Improvements

* Activity Logs
* Notifications
* Dashboard analytics
* Pagination & search
* Rate limiting enhancements

---

# Engineering Decision Made

## 1. System Architecture

The backend has architecture sys as:

```
Routes -> Middleware -> Controllers -> Models -> Database
```

### Components:

* **Routes**: Define API endpoints
* **Middleware**: Auth, validation, RBAC
* **Controllers**: Business logic
* **Models**: Data schema (Mongoose)

This separation ensures maintainability and scalability.

---

## 2. Database Design

### User

* name
* email
* password
* role (admin, manager, user)

### Task

* title
* description
* status
* dueDate
* assignedTo (User reference)
* createdBy (User reference)

### Relationships

* Task → User (assignedTo, createdBy)

This design ensures clear ownership and accountability.

---

## 3. Key Decisions

### JWT Authentication

Chosen for:

* Stateless architecture
* Scalability
* Simplicity in frontend-backend communication

---

### MongoDB

Chosen for:

* Fast development
* Flexible schema
* Easy relationship handling with refs

---

### Joi Validation

Chosen for:

* Schema-based validation
* Clean separation from business logic
* Reusability

---

### Role-Based Access Control (RBAC)

Implemented via:

* Middleware (`allowRoles`)
* Controller-level checks

This prevents unauthorized access and enforces business rules.

---

## 4. Trade-offs

### Not implemented

* Activity logs
* Advanced filtering & search
* Complex analytics

### Reason:

Focused on core functionality within time constraints.

---

* No microservices
* Single service used

### Reason:

* Simpler architecture for assignment scope
* Faster development

---

## 5. Scaling Strategy (10,000+ users)

Potential bottlenecks:

* DB query performance
* API latency

### Improvements:

* Add indexing (MongoDB)
* Pagination on APIs
* Load balancing

---

## 6. Security Considerations

* Password hashing using bcrypt
* JWT authentication
* Role-based authorization
* Input validation (Joi)
* Sensitive data excluded (password not returned)

---

## 7. Future Improvements

If given more time:

* Activity logs
* Dashboard insights
* Advanced filtering & search
* Rate limiting improvements
* Refresh token implementation

---

## 8. Scope Decisions

### Built:

* Auth system
* RBAC
* Task management
* User role management
* Validation layer

### Not Built:

* Real-time collaboration
* Notifications
* File uploads

### Reason:

Prioritized core system design and correctness.

---

## 9. Product Thinking

The system addresses:

* Task visibility
* Role-based responsibility

By enforcing structured workflows and tracking task ownership.

---

## Conclusion

The system is designed to be:

* Modular
* Scalable
* Easy to extend

It balances simplicity with real-world architecture practices.


---

API DOCUMENTATION (FOR FRONTEND)

---

# AUTH APIs

## 1. Signup

**POST** `/api/auth/signup`

### Body:

```json
{
  "name": "Avi",
  "email": "avi@test.com",
  "password": "123456"
}
```

### Access:

* Public

---

## 2. Login

**POST** `/api/auth/login`

### Body:

```json
{
  "email": "avi@test.com",
  "password": "123456"
}
```

### Response:

```json
{
  "token": "JWT_TOKEN",
  "user": {
    "id": "...",
    "name": "...",
    "role": "user"
  }
}
```

---

# USER APIs

## 1. Get All Users

**GET** `/api/users`

### Access:

* Admin ✅
* Manager ✅

---

## 2. Get User By ID

**GET** `/api/users/:id`

### Access:

* Admin ✅
* Manager ✅

---

## 3. Update User Role

**PATCH** `/api/users/:id/role`

### Body:

```json
{
  "role": "manager"
}
```

### Access:

* Admin only ✅

---

# TASK APIs

## 1. Create Task

**POST** `/api/tasks`

### Body:

```json
{
  "title": "Task title",
  "description": "Optional",
  "assignedTo": "USER_ID",
  "dueDate": "2026-04-25T00:00:00.000Z"
}
```

### Access:

* Admin ✅
* Manager ✅

---

## 2. Get All Tasks

**GET** `/api/tasks`

### Access:

* Admin → all tasks
* Manager → own + assigned
* User → assigned only

---

## 3. Get Task By ID

**GET** `/api/tasks/:id`

### Access:

* Admin → any
* Manager → own/assigned
* User → assigned only

---

## 4. Update Task

**PATCH** `/api/tasks/:id`

### Body:

```json
{
  "title": "Updated title",
  "description": "Updated desc",
  "dueDate": "2026-05-01T00:00:00.000Z"
}
```

### Access:

* Admin ✅
* Creator (manager) ✅

---

## 5. Update Task Status

**PATCH** `/api/tasks/:id/status`

### Body:

```json
{
  "status": "in-progress"
}
```

### Access:

* Admin ✅
* Assigned user ✅

---

## 6. Assign Task

**PATCH** `/api/tasks/:id/assign`

### Body:

```json
{
  "assignedTo": "USER_ID"
}
```

### Access:

* Admin ✅
* Manager ✅

---

# Headers (ALL PROTECTED ROUTES)

```http
Authorization: Bearer <JWT_TOKEN>
```
---

## Dev

Avinash K.

