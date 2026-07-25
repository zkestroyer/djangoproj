# Software Requirements Specification (SRS)
## Smart Project Management (SPM) Platform

### 1. Introduction

#### 1.1 Purpose
The purpose of this Software Requirements Specification (SRS) is to provide a comprehensive description of the Smart Project Management (SPM) platform developed by NovaTech Solutions. This document outlines the functional and non-functional requirements, user roles, system behavior, and architecture constraints. It serves as the primary reference for developers, testers, and stakeholders.

#### 1.2 Scope
SPM is a robust, web-based platform designed to facilitate team collaboration, project tracking, task management, and communication within an organization and with clients. The system handles multiple organizational roles, including Super Admin, Project Manager, Team Lead, Developer, and Client. It provides features like Kanban boards, file attachments, real-time notifications, and comprehensive reporting.

#### 1.3 Definitions and Acronyms
* **SPM**: Smart Project Management
* **JWT**: JSON Web Token
* **API**: Application Programming Interface
* **FK**: Foreign Key
* **UI**: User Interface
* **NFR**: Non-Functional Requirement
* **FR**: Functional Requirement

### 2. Overall Description

#### 2.1 Product Perspective
SPM is an independent web application. The frontend is built using React, and the backend is powered by Django REST Framework (DRF) with a PostgreSQL database. It operates in a standard client-server architecture over HTTPS.

#### 2.2 Product Functions
* User Authentication and Role-based Access Control
* Company and Team Management
* Project and Milestone Tracking
* Task and Subtask Management (Kanban, List, Calendar views)
* File Management and Attachments
* Commenting and Collaboration
* Real-time Notifications and Activity Logging
* Reporting and Analytics Dashboard
* Global Search

#### 2.3 User Characteristics
* **Super Admin**: Complete system access, manages companies and global settings.
* **Project Manager**: Manages projects, assigns teams, oversees milestones and budgets.
* **Team Lead**: Manages team members, assigns tasks to developers, oversees daily progress.
* **Developer**: Executes tasks, updates statuses, logs hours, uploads attachments, and comments.
* **Client**: Views project progress, provides feedback via comments, and reviews milestones.

#### 2.4 Constraints
* The application must be accessible via modern web browsers (Chrome, Firefox, Safari, Edge).
* Backend must follow RESTful principles.
* Strict isolation of data between different companies is required.

#### 2.5 Assumptions
* Users have a reliable internet connection.
* The server environment supports Python 3.10+, Node.js 18+, and PostgreSQL 14+.

### 3. Specific Requirements

#### 3.1 Authentication Module
* **FR-AUTH-001**: The system shall allow users to register with email and password.
* **FR-AUTH-002**: The system shall authenticate users using JWT.
* **FR-AUTH-003**: The system shall provide password reset functionality.
* **FR-AUTH-004**: The system shall enforce role-based access control on all endpoints.

#### 3.2 User & Team Management Module
* **FR-USR-001**: The system shall allow creation, modification, and deletion of user profiles.
* **FR-USR-002**: The system shall allow Project Managers and Admins to create Teams.
* **FR-USR-003**: The system shall allow assigning a Team Lead to a Team.
* **FR-USR-004**: The system shall support adding/removing users from Teams.

#### 3.3 Project Management Module
* **FR-PRJ-001**: The system shall allow creation of Projects with budget, timelines, and status.
* **FR-PRJ-002**: The system shall support assigning Projects to Teams and Clients.
* **FR-PRJ-003**: The system shall support creation and tracking of Milestones within a project.
* **FR-PRJ-004**: The system shall allow archiving and restoring projects.

#### 3.4 Task Management Module
* **FR-TSK-001**: The system shall allow creation, assignment, and status updates of Tasks.
* **FR-TSK-002**: The system shall support Subtasks with binary completion statuses.
* **FR-TSK-003**: The system shall provide a drag-and-drop Kanban view for tasks.
* **FR-TSK-004**: The system shall allow tracking of estimated vs. actual hours per task.

#### 3.5 Collaboration & File Management
* **FR-COL-001**: The system shall allow users to post comments on Tasks.
* **FR-COL-002**: The system shall support nested (threaded) comments.
* **FR-COL-003**: The system shall allow users to attach files to tasks and projects.
* **FR-COL-004**: The system shall restrict file types to secure formats and limit file sizes.

#### 3.6 Notifications & Activity Logs
* **FR-NOT-001**: The system shall generate in-app notifications for task assignments and mentions.
* **FR-NOT-002**: The system shall allow users to mark notifications as read.
* **FR-ACT-001**: The system shall automatically log significant actions (create, update, delete) for audit purposes.

#### 3.7 Reporting & Search
* **FR-REP-001**: The system shall generate project progress reports.
* **FR-REP-002**: The system shall generate team performance metrics.
* **FR-SRC-001**: The system shall provide a global search for projects, tasks, and users.

### 4. Non-Functional Requirements
* **NFR-001 (Performance)**: The API shall respond to 95% of requests within 300ms.
* **NFR-002 (Security)**: Passwords must be hashed using bcrypt. All traffic must be over HTTPS.
* **NFR-003 (Scalability)**: The system architecture must support horizontal scaling of the backend.
* **NFR-004 (Usability)**: The UI must be responsive and accessible, following WCAG 2.1 guidelines.
* **NFR-005 (Availability)**: The system shall target 99.9% uptime.

### 5. External Interface Requirements
* **Frontend**: React SPA communicating via Axios.
* **Backend**: Django REST Framework serving JSON data.
* **Database**: PostgreSQL storing relational data.
* **Storage**: Local or cloud-based blob storage (AWS S3) for attachments.
