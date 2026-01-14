Technical Test: NestJS Backend Developer – CRUD & SQL

## Test Overview
* **Objective:** Build a full CRUD system for Task Management.
* **Technologies:** NestJS, TypeORM/Sequelize, SQL (PostgreSQL/MySQL), Class-validator.
* **Time Allotted:** 90 minutes.

---

## 1. Entity Definition
Create an entity named `Task` to represent a table in the database.

**Required Fields:**
- [ ] `id`: Unique identifier (Primary Key), auto-generated.
- [ ] `title`: Task title (String, Required).
- [ ] `description`: Task description (String, Optional).
- [ ] `status`: Task status from an Enum: `OPEN`, `IN_PROGRESS`, `DONE`. (Default: `OPEN`).
- [ ] `createdAt`: Creation date (Timestamp, Automatic).

---

## 2. Logic Layer (Service)
Implement a `TasksService` that interacts with the Entity Repository.

**Functions to Implement:**
* `createTask`: Accept data and save a new task to the database.
* `getAllTasks`: Return all records from the table.
* `getTaskById`: Find a task by ID. If not found, throw a `NotFoundException` (404).
* `updateTaskStatus`: Update only the status field for an existing task.
* `deleteTask`: Delete a task from the database. Ensure the task exists before deleting.

---

## 3. API Layer (Controller)
Expose the following endpoints:

| Method | Route | Description |
| :--- | :--- | :--- |
| **POST** | `/tasks` | Create a new task (receives Body) |
| **GET** | `/tasks` | Fetch all tasks |
| **GET** | `/tasks/:id` | Fetch a specific task by ID |
| **PATCH** | `/tasks/:id/status` | Update task status (receives Status in Body) |
| **DELETE** | `/tasks/:id` | Delete a task |

---

## 4. Quality Requirements & Bonus
* **Validation:** Use DTOs and `class-validator` to ensure the `title` field is not empty in POST requests.
* **Error Handling:** Ensure the server doesn't crash and returns standard HTTP error responses.
* **Bonus:** Add filtering to the `GET /tasks` endpoint so that a Query Parameter named `status` can be sent to retrieve only tasks with that specific status.

---

## 5. Scoring Rubric (Evaluation)

| Category | Item to Check | Points |
| :--- | :--- | :---: |
| **Entity** | Proper field definitions, data types, and Enum usage. | 15 |
| **Data Retrieval** | Implementation of GET (all/specific) and 404 handling. | 20 |
| **Create & Update** | Proper implementation of POST and PATCH (status update). | 20 |
| **Deletion** | Implementation of DELETE with pre-deletion existence check. | 15 |
| **Validation** | Usage of DTOs and class-validator for input integrity. | 15 |
| **Architecture** | Correct separation between Controller/Service and use of DI. | 10 |
| **Bonus** | Implementation of status filtering via Query Params. | +5 |

**Total Score: 100**