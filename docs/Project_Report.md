# Comprehensive Fullstack Project Report
## Smart Project Management (SPM) Platform

---

## 1. Executive Summary
The Smart Project Management (SPM) Platform is a robust, web-based application designed to facilitate team collaboration, project tracking, task management, and communication within organizations and with external clients. This report serves as a complete technical and functional breakdown of the system, covering everything from high-level architecture and technology choices to low-level data flows and API design. 

---

## 2. Architecture & Technology Stack

The SPM system utilizes a modern, decoupled three-tier architecture to ensure high performance, security, and scalability.

### 2.1 Technology Stack & Rationale
1.  **Frontend (Presentation Layer) - React.js (SPA)**
    *   **Why React?** A Single Page Application (SPA) provides a highly responsive, app-like experience without full page reloads. React's component-based architecture allows for reusable UI elements (like Kanban cards, modals, and charts), making development faster and the UI highly dynamic.
    *   **State Management:** Redux or Context API is used to manage complex global states like user authentication status, real-time notifications, and active project data.
2.  **Backend (Application Layer) - Django & Django REST Framework (DRF)**
    *   **Why Django/DRF?** Python and Django offer rapid development capabilities with built-in security features (preventing SQL injection, XSS, CSRF). DRF provides a robust toolkit for building RESTful APIs rapidly.
    *   **Background Processing:** Celery and Redis are utilized for offloading heavy tasks (like sending batch email notifications, generating heavy PDF reports) from the main request/response cycle, ensuring the API remains fast.
3.  **Database (Data Layer) - PostgreSQL**
    *   **Why PostgreSQL?** Given the highly relational nature of project management (Companies -> Teams -> Projects -> Tasks -> Subtasks), PostgreSQL offers strong ACID compliance, excellent performance for complex joins, and advanced indexing.
4.  **Storage & Deployment**
    *   **File Storage:** AWS S3 (or similar blob storage) is used for storing user-uploaded attachments securely.
    *   **Hosting:** Nginx acts as a reverse proxy, load balancing requests to Gunicorn (which runs the Django app).

### 2.2 High-Level Architecture Flow

```mermaid
graph TD
    Client[Web Browser - React SPA] -->|HTTPS Requests| LB[Load Balancer / Nginx]
    LB -->|API Calls| Backend[Django REST Framework]
    LB -->|Static Files| Static[Static/Media Storage]
    
    Backend -->|SQL Queries| DB[(PostgreSQL)]
    Backend -->|File I/O| Storage[File Storage / AWS S3]
    Backend -->|Background Tasks| Celery[Celery Workers]
    Celery -->|Task Queue| Redis[(Redis)]
    Celery --> DB
    
    subgraph Core Modules
        Backend
        Celery
    end
```

---

## 3. Core Modules & Functionalities

The codebase is organized into modular Django apps to separate concerns logically:

1.  **Dashboard Module**: Displays high-level metrics (total projects, active tasks, team performance). Includes a feed of recent activity and upcoming deadlines.
2.  **User & Team Management Module**: Handles JWT-based authentication. Project Managers and Admins can create Teams, assign Team Leads, and manage memberships.
3.  **Project Management Module**: Creation of Projects with budgets, timelines, and statuses. Supports creation and tracking of Milestones.
4.  **Task Management (Kanban) Module**: The core operational UI. Provides a drag-and-drop Kanban board for tasks. Supports subtasks with binary completion statuses, and tracks estimated vs. actual hours.
5.  **Collaboration & File Module**: Supports threaded (nested) comments on tasks. Users can attach files securely to tasks and projects.
6.  **Reporting & Analytics Module**: Provides visual analytics (bar charts, line graphs, pie charts) for project velocity and team utilization.

---

## 4. User Roles & Access Control

The platform enforces strict Role-Based Access Control (RBAC) at the API level to ensure data security across organizations.

| Feature / Action | Super Admin | Project Manager | Team Lead | Developer | Client |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Manage Companies & Global Users** | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Create/Edit Projects** | ✅ | ✅ | ❌ | ❌ | ❌ |
| **Manage Team Members** | ✅ | ✅ | ✅ | ❌ | ❌ |
| **Create/Assign Tasks** | ✅ | ✅ | ✅ | ❌ | ❌ |
| **Update Task Status** | ✅ | ✅ | ✅ | ✅ (Own) | ❌ |
| **Add Comments** | ✅ | ✅ | ✅ | ✅ | ✅ |

---

## 5. System Data Models & Diagrams

### 5.1 Entity-Relationship Diagram (ERD)
The relational schema models organizational hierarchy, users, projects, and task management.

```mermaid
erDiagram
    COMPANY ||--o{ USER : employs
    COMPANY ||--o{ TEAM : owns
    COMPANY ||--o{ PROJECT : owns
    
    USER ||--o{ TEAM_MEMBERSHIP : has
    TEAM ||--o{ TEAM_MEMBERSHIP : contains
    
    USER ||--o{ PROJECT : clients
    USER ||--o{ PROJECT : creates
    TEAM ||--o{ PROJECT : assigned_to
    
    PROJECT ||--o{ MILESTONE : contains
    PROJECT ||--o{ TASK : contains
    PROJECT ||--o{ LABEL : contains
    
    USER ||--o{ TASK : creates
    USER ||--o{ TASK : assigned_to
    
    TASK ||--o{ SUBTASK : contains
    TASK }|--|{ LABEL : tagged_with
    
    USER ||--o{ COMMENT : writes
    TASK ||--o{ COMMENT : has
    COMMENT ||--o{ COMMENT : replies_to
    
    USER ||--o{ ATTACHMENT : uploads
    TASK ||--o{ ATTACHMENT : has
```

### 5.2 Class / Component Diagram
This outlines the object-oriented design mapping to Django Models on the backend and UI Components on the frontend.

```mermaid
graph TD
    subgraph Frontend
        UI[UI Components]
        State[State Management / Redux]
        APIClient[Axios API Client]
        UI --> State
        State --> APIClient
    end

    subgraph Backend
        Router[URL Router]
        Views[Views / ViewSets]
        Serializers[Serializers]
        Models[Django ORM Models]
        Router --> Views
        Views --> Serializers
        Serializers --> Models
    end

    APIClient -.->|HTTP/JSON| Router
    Models -.->|SQL| Database[(PostgreSQL)]
```

---

## 6. Detailed System Workflows

To understand what the code is actively doing during critical operations, here are the core activity and sequence flows.

### 6.1 Task Lifecycle Activity Diagram
This diagram shows how a task moves through the system. Developers write code to enforce these state transitions in the backend (e.g., preventing a task from moving to "Completed" without passing "Testing").

```mermaid
stateDiagram-v2
    [*] --> Pending : Task Created
    Pending --> InProgress : Developer Starts Task
    InProgress --> OnHold : Blocker Identified
    OnHold --> InProgress : Blocker Resolved
    InProgress --> Testing : Developer Finishes Coding
    Testing --> InProgress : Bugs Found
    Testing --> Completed : QA Passed
    Pending --> Cancelled : Task No Longer Needed
    InProgress --> Cancelled : Task Deprecated
    Completed --> [*]
    Cancelled --> [*]
```

### 6.2 User Login Flow (Sequence)
Demonstrates the secure JWT authentication cycle.

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant AuthAPI as API /auth/token/
    participant DB

    User->>Frontend: Enters Email & Password
    Frontend->>AuthAPI: POST {email, password}
    AuthAPI->>DB: Query User by Email
    DB-->>AuthAPI: User Record
    AuthAPI->>AuthAPI: Verify Password Hash
    alt Password Correct
        AuthAPI-->>Frontend: 200 OK {access_token, refresh_token}
        Frontend->>Frontend: Store tokens securely
        Frontend->>User: Redirect to Dashboard
    else Password Incorrect
        AuthAPI-->>Frontend: 401 Unauthorized
        Frontend->>User: Show Error Message
    end
    end
```

### 6.3 Password Reset Flow (Sequence)
Shows how a secure token is generated and verified without emailing (as adapted for dev environments).

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant API as API /auth/forgot-password/
    participant DB

    User->>Frontend: Enters Email and clicks Reset
    Frontend->>API: POST {email}
    API->>DB: Query User by Email
    API->>API: Generate secure token & uid (base64)
    API-->>Frontend: 200 OK {reset_link} (Printed to console in dev)
    
    User->>Frontend: Navigates to Reset Link
    User->>Frontend: Enters New Password
    Frontend->>API: POST /auth/reset-password/ {uid, token, password}
    API->>DB: Verify UID and Token validity
    alt Valid Token
        API->>DB: Hash & Save New Password
        API-->>Frontend: 200 OK Success
        Frontend->>User: Redirect to Login
    else Invalid Token
        API-->>Frontend: 400 Bad Request
    end
```

### 6.4 Kanban Drag and Drop Flow (Sequence)
Shows how real-time UI interactions map to API calls and database updates. Optimistic UI updates are used to make the app feel instantaneous.

```mermaid
sequenceDiagram
    participant Dev as Developer
    participant Frontend
    participant API as API /tasks/{id}/update_status/

    Dev->>Frontend: Drags task from "Pending" to "In Progress"
    Frontend->>Frontend: Optimistic UI Update
    Frontend->>API: PATCH {status: "in_progress"}
    API->>API: Validate Status Transition
    API->>API: Update Task Status in DB
    alt Success
        API-->>Frontend: 200 OK
    else Error
        API-->>Frontend: 400 Bad Request
        Frontend->>Frontend: Revert UI Update
        Frontend->>Dev: Show Error
    end
```

---

## 7. API Architecture Overview

The backend exposes a clean, RESTful API. Below is a sample of how the endpoints are structured to provide CRUD operations.

| Method | Endpoint | Description | Auth | Roles | Request Body | Response |
|---|---|---|---|---|---|---|
| POST | `/api/auth/token/` | Login / get JWT token | No | Any | `{email, password}` | `200 {access, refresh}` |
| GET | `/api/projects/` | List projects | Yes | All | None | `200 [Project]` |
| POST | `/api/projects/` | Create project | Yes | Admin, PM | `{name, team_id, ...}`| `201 Created` |
| GET | `/api/tasks/` | List tasks (filterable) | Yes | All | None | `200 [Task]` |
| PATCH| `/api/tasks/{id}/update_status/`| Update status | Yes | PM, TL, Dev| `{status}` | `200 OK` |

## 8.1 Code Execution Flow (Step-by-Step)

To provide a clear understanding of what the code is doing under the hood, here is a step-by-step breakdown of how a typical feature—such as **fetching and displaying a project's tasks**—executes across the codebase.

### Step 1: The User Interaction (Frontend Component)
*   **Location:** `frontend/src/components/projects/`
*   **Action:** When a user clicks on a project, the React Router loads the `ProjectDetailComponent`.
*   **Code Execution:** The component mounts and triggers a `useEffect` hook. Inside this hook, it dispatches a Redux action or directly calls an Axios utility function to fetch the task list for that specific project ID.

### Step 2: The API Request (Frontend Service)
*   **Location:** `frontend/src/services/api.js`
*   **Action:** The Axios client constructs a GET request to `/api/tasks/?project={id}`.
*   **Code Execution:** Axios automatically attaches the user's JWT (JSON Web Token) to the `Authorization` header to prove the user's identity and permissions.

### Step 3: URL Routing (Backend Router)
*   **Location:** `backend/spm_project/urls.py` and `backend/tasks/urls.py`
*   **Action:** The Django server receives the HTTP request. 
*   **Code Execution:** The main URL configuration forwards the request to the `tasks` app router, which matches the `/api/tasks/` endpoint to the `TaskViewSet`.

### Step 4: Authentication & View Logic (Backend ViewSet)
*   **Location:** `backend/tasks/views.py`
*   **Action:** The `TaskViewSet` takes over.
*   **Code Execution:**
    1.  **Auth Check:** DRF's authentication classes verify the JWT token.
    2.  **Permission Check:** Custom permission classes verify if the user is part of the project (e.g., they are the PM, Developer, or Client assigned to it).
    3.  **Queryset Filtering:** The `get_queryset()` method filters the `Task` database models to only include tasks belonging to `project={id}`.

### Step 5: Data Serialization (Backend Serializer)
*   **Location:** `backend/tasks/serializers.py`
*   **Action:** Formatting complex database models into JSON.
*   **Code Execution:** The `TaskSerializer` takes the raw Postgres database records (from the Django ORM) and converts them into a clean Python dictionary. It also handles nested relationships (e.g., resolving the assignee's UUID into their full name and avatar URL).

### Step 6: Database Execution (PostgreSQL)
*   **Location:** `backend/tasks/models.py` -> PostgreSQL
*   **Action:** The Django ORM executes the optimized SQL query against the Postgres database.
*   **Code Execution:** The database retrieves the task rows, applies necessary joins (for labels, assignees), and returns the data to the Django server.

### Step 7: The API Response (Backend -> Frontend)
*   **Action:** The ViewSet returns a `200 OK` HTTP response with the serialized JSON data payload.

### Step 8: State Update and Re-render (Frontend)
*   **Location:** `frontend/src/store/` and `frontend/src/components/`
*   **Action:** The Redux store updates its `tasks` state with the new data.
*   **Code Execution:** React detects the state change and dynamically re-renders the `TaskBoardComponent`. The raw JSON data is transformed into visually appealing Kanban cards on the user's screen.

## 8.2 Code Execution Flow: Exporting PDF and CSV Reports

### Step 1: The User Interaction (Frontend Component)
*   **Location:** `frontend/src/pages/Reports.jsx`
*   **Action:** The user clicks the "Export CSV" or "Export PDF" button.

### Step 2: PDF Export Generation
*   **Code Execution:** If "Export PDF" is clicked, `window.print()` is invoked. Modern browsers intercept this and, combined with CSS `@media print` queries, render the graphical charts and tables into a clean, printable PDF document without requiring heavy backend generation.

### Step 3: CSV Export Generation
*   **Code Execution:** If "Export CSV" is clicked, the `handleExportCSV` function dynamically constructs a CSV string. It iterates through the `projects` or `tasks` state arrays, joining attributes (ID, Title, Status, Priority, Due Date) with commas and escaping strings appropriately.
*   **Action:** A hidden `<a>` tag is created in the DOM, assigned a Data URI containing the encoded CSV string, programmatically clicked, and then removed. This triggers an instant file download on the client's machine.

---

## 9. Conclusion
The Smart Project Management Platform is architected for resilience, security, and scalability. By separating the frontend (React) and backend (Django DRF) and strictly controlling data flow via REST APIs and JWT authentication, the codebase is highly maintainable. The extensive use of relational modeling ensures data integrity, while the API design allows for future extensions such as mobile applications or third-party integrations.
