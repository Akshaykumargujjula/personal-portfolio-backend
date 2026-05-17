# Personal Portfolio Backend

A RESTful API backend for a personal portfolio website built with **Node.js**, **Express.js**, and **MongoDB**.

---

## Features

- Full CRUD operations for **Projects** and **Experiences**
- Input validation using `express-validator`
- Centralized error handling middleware
- Clean MVC architecture (Models → Controllers → Routes)
- Comprehensive test suite using Jest + Supertest + MongoDB Memory Server

---

## Project Structure

```
personal-portfolio-backend/
├── config/
│   └── db.js                  # MongoDB connection
├── controllers/
│   ├── projectController.js   # Project CRUD logic
│   └── experienceController.js # Experience CRUD logic
├── middleware/
│   ├── errorHandler.js        # Centralized error handler
│   └── validateRequest.js     # Request validation rules
├── models/
│   ├── Project.js             # Project Mongoose schema
│   └── Experience.js          # Experience Mongoose schema
├── routes/
│   ├── projectRoutes.js       # /api/projects endpoints
│   └── experienceRoutes.js    # /api/experiences endpoints
├── tests/
│   ├── project.test.js        # Project API tests
│   └── experience.test.js     # Experience API tests
├── .env.example               # Environment variables template
├── .gitignore
├── package.json
├── server.js                  # Application entry point
└── README.md
```

---

## Database Schema

### Projects Collection

| Field          | Type       | Required | Default    | Description                  |
| -------------- | ---------- | -------- | ---------- | ---------------------------- |
| `title`        | String     | Yes      | —          | Project name (max 100 chars) |
| `description`  | String     | Yes      | —          | Project details (max 2000)   |
| `technologies` | [String]   | No       | `[]`       | Tech stack used              |
| `githubUrl`    | String     | No       | `""`       | Source code link             |
| `liveUrl`      | String     | No       | `""`       | Live demo link               |
| `imageUrl`     | String     | No       | `""`       | Preview image link           |
| `date`         | Date       | No       | `Date.now` | Project date                 |
| `createdAt`    | Date       | Auto     | —          | Mongoose timestamp           |
| `updatedAt`    | Date       | Auto     | —          | Mongoose timestamp           |

### Experiences Collection

| Field         | Type    | Required | Default | Description                      |
| ------------- | ------- | -------- | ------- | -------------------------------- |
| `title`       | String  | Yes      | —       | Job title (max 100 chars)        |
| `company`     | String  | Yes      | —       | Company name (max 100 chars)     |
| `description` | String  | Yes      | —       | Role description (max 2000)      |
| `location`    | String  | No       | `""`    | Job location                     |
| `from`        | Date    | Yes      | —       | Start date                       |
| `to`          | Date    | No       | `null`  | End date (null if current)       |
| `current`     | Boolean | No       | `false` | Whether this is the current role |
| `createdAt`   | Date    | Auto     | —       | Mongoose timestamp               |
| `updatedAt`   | Date    | Auto     | —       | Mongoose timestamp               |

---

## API Endpoints

### Projects

| Method   | Endpoint             | Description         |
| -------- | -------------------- | ------------------- |
| `GET`    | `/api/projects`      | Get all projects    |
| `GET`    | `/api/projects/:id`  | Get single project  |
| `POST`   | `/api/projects`      | Create a project    |
| `PUT`    | `/api/projects/:id`  | Update a project    |
| `DELETE` | `/api/projects/:id`  | Delete a project    |

### Experiences

| Method   | Endpoint                | Description            |
| -------- | ----------------------- | ---------------------- |
| `GET`    | `/api/experiences`      | Get all experiences    |
| `GET`    | `/api/experiences/:id`  | Get single experience  |
| `POST`   | `/api/experiences`      | Create an experience   |
| `PUT`    | `/api/experiences/:id`  | Update an experience   |
| `DELETE` | `/api/experiences/:id`  | Delete an experience   |

---

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (local or Atlas)

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd personal-portfolio-backend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your MongoDB URI

# Start development server
npm run dev

# Run tests
npm test
```

---

## Environment Variables

| Variable    | Description              | Default                              |
| ----------- | ------------------------ | ------------------------------------ |
| `PORT`      | Server port              | `5000`                               |
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/portfolio` |
| `NODE_ENV`  | Environment mode         | `development`                        |

---

## Error Handling

The API returns consistent JSON error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    { "field": "title", "message": "Title is required" }
  ]
}
```

Handled error types:
- **400** — Validation errors, invalid ID format, duplicate keys
- **404** — Resource not found
- **500** — Internal server errors
