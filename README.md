# CareerBridge

**Internship & Job Application Portal**

CareerBridge is a web-based platform designed to help students discover internship opportunities, explore career options, and manage their application journey. It also provides an administrative interface for managing opportunity listings.

**Developed as part of:** ImpactX Global · Aether Cohort 03

---

## Overview

CareerBridge aims to simplify the process of finding and managing internship opportunities through a single platform.

**Student features**
- Browse internship and training opportunities.
- Search and filter opportunities by domain, type, location, and skills.
- View opportunity details.
- Register and log in securely.
- View and update personal profiles.
- Manage profile information, education, skills, and projects.

**Admin features**
- Access the administrative dashboard.
- Access role-protected administrative pages.

*Features are being implemented in phases.*

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | React, Vite, HTML, CSS, JavaScript |
| Backend | Java 21, Spring Boot |
| Data Access | Spring Data JPA |
| Database | MySQL |
| Authentication | JWT, BCrypt |
| API Testing | Postman |
| Tools | VS Code, Git, GitHub |

## Development Progress

### Week 1 — Planning & Setup
- Analysed project requirements.
- Identified user roles and core features.
- Selected the technology stack.
- Prepared the development environment.
- Created the initial project blueprint.

### Week 2 — Design & Database Planning
- Designed the Entity Relationship Diagram.
- Prepared the Data Dictionary.
- Identified mandatory and optional fields.
- Documented application statuses.
- Created UI wireframes and user flows.

### Week 3 — Authentication & Student Profile

**Database**
- Created and configured the `careerbridge` MySQL database.
- Implemented four database tables: `users`, `student_profiles`, `opportunities`, and `applications`.
- Created corresponding Java entities and repositories.

---

## Week 4 – Authentication and Student Profile

### Implemented Features
- Student registration and login.
- Password hashing using Spring Security PasswordEncoder.
- JWT-based authentication.
- Student profile viewing and editing.
- Student profile API integration.
- Protected Student and Admin routes.

### Authentication API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Retrieve authenticated user details |

### Student Profile API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/student/profile` | Retrieve student profile |
| PUT | `/api/student/profile` | Update student profile |

### Evidence

Week 4 screenshots and supporting documentation are available in:

`docs/week-4/`

### Technology Stack
- React
- Spring Boot
- Java
- MySQL
- Spring Security
- JWT

**Authentication**
- Implemented Student registration through `POST /api/auth/register`.
- Added duplicate email validation.
- Implemented BCrypt password hashing.
- Implemented login through `POST /api/auth/login`.
- Added JWT-based authentication with token expiry.
- Implemented `GET /api/auth/me` to retrieve safe authenticated-user details.
- Added logout functionality on the frontend.
- Public registration automatically assigns the Student role.

**Student Profile**
- Implemented protected profile retrieval and updating.
- Connected the React profile page to the backend.
- Added profile persistence using MySQL.
- Ensured students can access and update only their own profiles.

**Role Protection**
- Implemented backend role-based access checks.
- Protected Student and Admin API routes.
- Added frontend route protection for Student and Admin pages.
- Created an initial Admin account through controlled database setup.

**Testing**
- Tested registration and login.
- Verified duplicate registration and incorrect password rejection.
- Tested profile persistence after refresh.
- Verified student data isolation.
- Tested invalid JWT handling.
- Tested Student/Admin role restrictions.
- Configured and tested frontend-backend CORS communication.

## Implemented API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Backend health check |
| GET | `/api/opportunities` | Retrieve opportunities |
| POST | `/api/auth/register` | Register a Student |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Retrieve authenticated-user details |
| GET | `/api/student/profile` | Retrieve the logged-in Student's profile |
| PUT | `/api/student/profile` | Update the logged-in Student's profile |

**Authentication:** Protected endpoints require a valid JWT Bearer token.

## Project Structure

```text
CareerBridge/
├── frontend/
│   └── src/
│       ├── assets/
│       ├── components/
│       └── pages/
│
├── backend/
│   └── src/main/java/
│       └── com/careerbridge/backend/
│           ├── config/
│           ├── controller/
│           ├── dto/
│           ├── entity/
│           └── repository/
│
└── README.md
```

## Getting Started

### Prerequisites
- Node.js and npm
- Java JDK 21
- MySQL Server
- Git

### 1. Clone the Repository

```bash
git clone <your-github-repository-url>
cd CareerBridge
```

### 2. Set Up the Database

Start MySQL and create the database:

```sql
CREATE DATABASE careerbridge;
```

Configure your MySQL connection in the backend's `application.properties` file using your local database credentials.

Do not commit database passwords or other credentials to GitHub.

### 3. Configure JWT Secret

Set the `JWT_SECRET` environment variable before starting the backend.

Example for PowerShell:

```powershell
$env:JWT_SECRET="your-own-secure-secret-of-at-least-32-characters"
```

Use a private secret for your own environment. Never publish it in the repository.

### 4. Run the Backend

Open a terminal:

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

The backend runs at:

`http://localhost:8080`

### 5. Run the Frontend

Open a separate terminal:

```bash
cd frontend
npm install
npm.cmd run dev
```

The frontend runs at:

`http://localhost:5173`

## Local URLs

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8080 |
| Health API | http://localhost:8080/api/health |
| Opportunities API | http://localhost:8080/api/opportunities |

## Security Notes

- Passwords are stored as BCrypt hashes, not plain text.
- JWT tokens have an expiry time.
- Public registration creates Student accounts only.
- Admin access is provisioned through a controlled setup process.
- Protected backend endpoints validate authentication and role permissions.
- API responses do not expose password hashes or secret values.
- Environment files and secrets must not be committed to GitHub.

## Upcoming Development

Future development phases may include:
- Opportunity application submission.
- Application status tracking.
- Extended Admin opportunity management.
- Additional deployment and integration improvements.

---

**CareerBridge**  
*Connecting students with opportunities.*

**ImpactX Global · Aether Cohort 03**
