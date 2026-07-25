# Database ER Diagram
## Smart Project Management (SPM) Platform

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
    PROJECT ||--o{ ATTACHMENT : has
    
    USER ||--o{ NOTIFICATION : receives
    PROJECT ||--o| NOTIFICATION : related_to
    TASK ||--o| NOTIFICATION : related_to
    
    USER ||--o{ ACTIVITY_LOG : performs
    PROJECT ||--o| ACTIVITY_LOG : related_to
    TASK ||--o| ACTIVITY_LOG : related_to

    USER {
        uuid id PK
        varchar email
        varchar password
        varchar first_name
        varchar last_name
        varchar role
        uuid company_id FK
        varchar avatar
        varchar phone
        text bio
    }

    COMPANY {
        uuid id PK
        varchar name
        varchar logo
        varchar address
        varchar website
        text description
    }

    TEAM {
        uuid id PK
        varchar name
        text description
        uuid company_id FK
        uuid manager_id FK
    }

    TEAM_MEMBERSHIP {
        uuid id PK
        uuid team_id FK
        uuid user_id FK
    }

    PROJECT {
        uuid id PK
        varchar name
        text description
        uuid company_id FK
        uuid team_id FK
        date start_date
        date end_date
        decimal budget
        varchar status
        varchar priority
        uuid client_id FK
        uuid created_by_id FK
    }

    MILESTONE {
        uuid id PK
        varchar title
        text description
        uuid project_id FK
        date due_date
        varchar status
    }

    LABEL {
        uuid id PK
        varchar name
        varchar color
        uuid project_id FK
    }

    TASK {
        uuid id PK
        varchar title
        text description
        uuid project_id FK
        uuid assigned_to_id FK
        uuid created_by_id FK
        varchar priority
        varchar status
        date due_date
        float estimated_hours
        float actual_hours
        integer order
    }

    SUBTASK {
        uuid id PK
        varchar title
        uuid task_id FK
        boolean is_completed
    }

    COMMENT {
        uuid id PK
        text content
        uuid task_id FK
        uuid user_id FK
        uuid parent_id FK
    }

    ATTACHMENT {
        uuid id PK
        varchar file
        varchar filename
        varchar file_type
        integer size
        uuid task_id FK
        uuid project_id FK
        uuid uploaded_by_id FK
    }

    NOTIFICATION {
        uuid id PK
        uuid user_id FK
        varchar message
        varchar notification_type
        boolean is_read
        uuid related_project_id FK
        uuid related_task_id FK
    }

    ACTIVITY_LOG {
        uuid id PK
        uuid user_id FK
        varchar action
        text description
        uuid project_id FK
        uuid task_id FK
        varchar ip_address
    }
```
