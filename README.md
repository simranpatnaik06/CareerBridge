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

### Prerequisites
- Node.js and npm
- Java JDK
- MySQL Server

### Run the Backend

```bash
cd backend
.\mvnw.cmd spring-boot:run
```

### Run the Frontend

```bash
cd frontend
npm install
npm.cmd run dev
```

### Local URLs

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8080 |
| Health API | http://localhost:8080/api/health |
| Opportunities API | http://localhost:8080/api/opportunities |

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
