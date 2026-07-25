# UML Diagrams
## Smart Project Management (SPM) Platform

### 1. Use Case Diagram

```mermaid
usecaseDiagram
    actor SuperAdmin
    actor ProjectManager
    actor TeamLead
    actor Developer
    actor Client

    usecase "Manage Companies" as UC1
    usecase "Manage Users" as UC2
    usecase "Manage Projects" as UC3
    usecase "Manage Teams" as UC4
    usecase "Manage Tasks" as UC5
    usecase "Add Comments" as UC6
    usecase "Upload Attachments" as UC7
    usecase "View Reports" as UC8
    usecase "View Project Progress" as UC9

    SuperAdmin --> UC1
    SuperAdmin --> UC2
    ProjectManager --> UC3
    ProjectManager --> UC4
    ProjectManager --> UC8
    TeamLead --> UC4
    TeamLead --> UC5
    Developer --> UC5
    Developer --> UC6
    Developer --> UC7
    Client --> UC9
    Client --> UC6
```

### 2. Task Lifecycle Activity Diagram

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

### 3. Component Diagram

```mermaid
graph TD
    subgraph Frontend (React)
        UI[UI Components]
        State[State Management / Redux]
        APIClient[Axios API Client]
        UI --> State
        State --> APIClient
    end

    subgraph Backend (Django REST)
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
