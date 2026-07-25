# Low-Level System Flow
## Smart Project Management (SPM) Platform

### 1. User Login Flow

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
```

### 2. Project Creation Flow

```mermaid
sequenceDiagram
    participant PM as Project Manager
    participant Frontend
    participant ProjectAPI as API /projects/
    participant DB

    PM->>Frontend: Fills Project Form & Submits
    Frontend->>ProjectAPI: POST /projects/ (Header: Bearer Token)
    ProjectAPI->>ProjectAPI: Validate Token & PM Role
    ProjectAPI->>DB: Insert Project Record
    DB-->>ProjectAPI: Created Project ID
    ProjectAPI->>DB: Log Activity (ActivityLog)
    ProjectAPI-->>Frontend: 201 Created {project_data}
    Frontend->>PM: Show Success & Update List
```

### 3. Task Creation & Assignment Flow

```mermaid
sequenceDiagram
    participant TL as Team Lead
    participant API as API /tasks/
    participant NotifAPI as API /notifications/
    participant DB

    TL->>API: POST /tasks/ {title, project_id, assigned_to_id}
    API->>API: Check Permissions
    API->>DB: Create Task
    DB-->>API: Task Created
    API->>DB: Create Notification for Assigned User
    API->>DB: Log Activity
    API-->>TL: 201 Created
```

### 4. Kanban Drag and Drop Flow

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
