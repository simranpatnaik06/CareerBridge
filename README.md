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
- Explore relevant opportunities.
- Manage profiles and track applications.

**Admin features**
- Manage opportunity listings.
- Organize internship and training information.
- Access administrative dashboard features.

*Features are being implemented in phases.*

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | React, Vite, HTML, CSS, JavaScript |
| Backend | Java, Spring Boot |
| Data Access | Spring Data JPA |
| Database | MySQL |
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

### Week 3 — Initial Development
- Developed the React frontend screens.
- Set up the Java Spring Boot backend.
- Connected the backend to MySQL.
- Created four database tables and corresponding Java entities.
- Implemented the Opportunity Repository.
- Developed and tested the initial REST APIs.

**Implemented API endpoints**

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Backend health check |
| GET | `/api/opportunities` | Retrieve opportunities |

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
│           ├── controller/
│           ├── dto/
│           ├── entity/
│           └── repository/
│
└── README.md
```

## Getting Started

Follow these steps to run CareerBridge locally.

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

Start MySQL and create the CareerBridge database:

```sql
CREATE DATABASE careerbridge;
```

### Database Configuration

The backend uses environment variables to keep database credentials secure.

Before starting the backend, configure these environment variables on your system:

- `DB_URL` – `jdbc:mysql://localhost:3306/careerbridge`
- `DB_USERNAME` – `careerbridge_app`
- `DB_PASSWORD` – Your MySQL application user's password

Do not commit database passwords or other credentials to GitHub.

### 3. Run the Backend

Open a terminal:

```bash
cd backend
.\mvnw.cmd spring-boot:run
```

The backend runs at:

`http://localhost:8080`

### 4. Run the Frontend

Open a **separate terminal**:

```bash
cd frontend
npm install
npm.cmd run dev
```

The frontend runs at:

`http://localhost:5173`

### 5. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend status |
| GET | `/api/opportunities` | Retrieve opportunities |

### Local URLs

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8080 |
| Health API | http://localhost:8080/api/health |
| Opportunities API | http://localhost:8080/api/opportunities |

## Demo Login Credentials

The following temporary credentials are available for demonstrating the Student and Admin dashboards.

| Role | Email | Password |
|---|---|---|
| Student | `student@test.com` | `student123` |
| Admin | `admin@test.com` | `admin123` |

**Note:** These are temporary frontend-only demo credentials. They are hardcoded for demonstration purposes and are not connected to backend authentication or MySQL. They should not be used for real accounts or secure access.

## Upcoming Development

- Student authentication and profile management
- Opportunity application submission
- Application status tracking
- Admin opportunity management
- Resume upload and recommendations
- Deployment and final testing

---

**CareerBridge**  
*Connecting students with opportunities.*
