# CareerBridge – API Plan

## 1. Introduction

This document outlines the planned REST API endpoints for CareerBridge, an internship and job application portal. These APIs will enable students to manage their accounts, explore internship opportunities, submit applications and track their application status. Administrators will be able to manage internship opportunities and review applications.

## 2. API Endpoints

### A. Authentication

| Method | Endpoint | Access | Input | Expected Output |
|---|---|---|---|---|
| POST | `/api/auth/register` | Public | Name, email, password, course, branch, graduation year | Creates a student account and returns a registration success message. |
| POST | `/api/auth/login` | Public | Email, password | Authenticates the user and returns login confirmation and authentication information. |

### B. Opportunities

| Method | Endpoint | Access | Input | Expected Output |
|---|---|---|---|---|
| GET | `/api/opportunities` | Public | Search or filter parameters (optional) | Returns a list of available internship opportunities. |
| GET | `/api/opportunities/:id` | Public | Opportunity ID | Returns detailed information about a specific opportunity. |
| POST | `/api/opportunities` | Admin | Title, organization, description, type, location, work mode, eligibility, deadline, status | Creates a new internship opportunity and returns its details. |
| PATCH | `/api/opportunities/:id` | Admin | Opportunity ID and fields to update | Updates the opportunity and returns confirmation. |
| DELETE | `/api/opportunities/:id` | Admin | Opportunity ID | Deactivates or removes the opportunity and returns confirmation. |

### C. Applications

| Method | Endpoint | Access | Input | Expected Output |
|---|---|---|---|---|
| POST | `/api/applications` | Student | Opportunity ID and resume link (if applicable) | Submits the application and returns application details with its initial status. |
| GET | `/api/applications/my` | Student | Authenticated student information | Returns the student's submitted applications and their current statuses. |
| PATCH | `/api/applications/:id/status` | Admin | Application ID and new status | Updates the application status and returns confirmation. |

## 3. HTTP Methods Used

| HTTP Method | Purpose |
|---|---|
| GET | Retrieve or read data. |
| POST | Create or submit new data. |
| PATCH | Update specific fields of existing data. |
| DELETE | Remove or deactivate data. |

## 4. Access Control

- Public endpoints can be accessed without logging in.
- Student endpoints require student authentication.
- Admin endpoints require administrator authentication and authorization.
- Students can access only their own applications.
- Only administrators can update application statuses.

## 5. Note

This API plan represents the proposed endpoints for the CareerBridge MVP. These endpoints will be implemented during the development phase of the project.

