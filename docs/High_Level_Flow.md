# High-Level System Flow
## Smart Project Management (SPM) Platform

### 1. System Architecture

SPM uses a modern three-tier architecture:
1. **Presentation Layer**: React-based Single Page Application (SPA).
2. **Application Layer**: Django REST Framework providing RESTful APIs.
3. **Data Layer**: PostgreSQL database and file storage for attachments.

### 2. High-Level Flowchart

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

### 3. Client-Server Interaction Flow

1. **Initialization**: The user loads the React SPA in their browser.
2. **Authentication**: The client sends credentials. The server validates and returns a JWT access and refresh token.
3. **API Requests**: For subsequent requests, the client includes the JWT in the `Authorization: Bearer <token>` header.
4. **Processing**: The Django backend validates the token, checks role-based permissions, performs business logic, and queries the database.
5. **Response**: The server returns JSON responses.
6. **State Management**: The React frontend updates its local state (Redux/Context) and re-renders the UI components.

### 4. Deployment Architecture

```mermaid
graph LR
    User(Users) --> CDN(Cloudflare / CDN)
    CDN --> WebServer(Nginx Server)
    
    subgraph App Server
        WebServer --> Gunicorn(Gunicorn WSGI)
        Gunicorn --> DjangoApp(Django Application)
    end
    
    subgraph Data Tier
        DjangoApp --> PostgresMain[(PostgreSQL Primary)]
        PostgresMain -.-> PostgresReplica[(PostgreSQL Replica)]
    end
```
