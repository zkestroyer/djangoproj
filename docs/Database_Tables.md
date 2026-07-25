# Database Tables
## Smart Project Management (SPM) Platform

### 1. User
| Field Name | Data Type | Constraints | Default | Description |
|---|---|---|---|---|
| id | UUID | PRIMARY KEY | uuid4 | Unique identifier for the user |
| email | VARCHAR(255) | UNIQUE, NOT NULL | - | User's email address |
| password | VARCHAR(255) | NOT NULL | - | Hashed password |
| first_name | VARCHAR(100) | NOT NULL | - | User's first name |
| last_name | VARCHAR(100) | NOT NULL | - | User's last name |
| role | VARCHAR(50) | NOT NULL | 'Developer' | User role (e.g., Admin, Developer) |
| company_id | UUID | FOREIGN KEY | NULL | Link to Company |
| avatar | VARCHAR(255) | NULL | NULL | URL to profile picture |
| phone | VARCHAR(20) | NULL | NULL | Contact number |
| bio | TEXT | NULL | NULL | Short biography |

### 2. Company
| Field Name | Data Type | Constraints | Default | Description |
|---|---|---|---|---|
| id | UUID | PRIMARY KEY | uuid4 | Unique identifier |
| name | VARCHAR(255) | NOT NULL | - | Company name |
| logo | VARCHAR(255) | NULL | NULL | URL to company logo |
| address | VARCHAR(500) | NULL | NULL | Physical address |
| website | VARCHAR(255) | NULL | NULL | Company website |
| description| TEXT | NULL | NULL | About the company |

### 3. Team
| Field Name | Data Type | Constraints | Default | Description |
|---|---|---|---|---|
| id | UUID | PRIMARY KEY | uuid4 | Unique identifier |
| name | VARCHAR(100) | NOT NULL | - | Team name |
| description| TEXT | NULL | NULL | Team description |
| company_id | UUID | FOREIGN KEY, NOT NULL | - | Link to Company |
| manager_id | UUID | FOREIGN KEY | NULL | Link to User (Team Lead) |

### 4. Project
| Field Name | Data Type | Constraints | Default | Description |
|---|---|---|---|---|
| id | UUID | PRIMARY KEY | uuid4 | Unique identifier |
| name | VARCHAR(200) | NOT NULL | - | Project name |
| description| TEXT | NULL | NULL | Project details |
| company_id | UUID | FOREIGN KEY, NOT NULL | - | Link to Company |
| team_id | UUID | FOREIGN KEY | NULL | Assigned team |
| start_date | DATE | NULL | NULL | Project start date |
| end_date | DATE | NULL | NULL | Estimated completion date |
| budget | DECIMAL(12,2) | NULL | 0.00 | Allocated budget |
| status | VARCHAR(50) | NOT NULL | 'planning' | Current status |
| priority | VARCHAR(50) | NOT NULL | 'medium' | Importance level |
| client_id | UUID | FOREIGN KEY | NULL | Link to User (Client) |
| created_by_id| UUID | FOREIGN KEY, NOT NULL | - | User who created project |

### 5. Task
| Field Name | Data Type | Constraints | Default | Description |
|---|---|---|---|---|
| id | UUID | PRIMARY KEY | uuid4 | Unique identifier |
| title | VARCHAR(255) | NOT NULL | - | Task title |
| description| TEXT | NULL | NULL | Task details |
| project_id | UUID | FOREIGN KEY, NOT NULL | - | Link to Project |
| assigned_to_id| UUID | FOREIGN KEY | NULL | User handling the task |
| created_by_id| UUID | FOREIGN KEY, NOT NULL | - | User who created task |
| priority | VARCHAR(50) | NOT NULL | 'medium' | Task priority |
| status | VARCHAR(50) | NOT NULL | 'pending' | Task progress status |
| due_date | DATE | NULL | NULL | Deadline |
| estimated_hours| FLOAT | NULL | 0.0 | Expected time to complete |
| actual_hours| FLOAT | NULL | 0.0 | Time spent |
| order | INTEGER | NOT NULL | 0 | Position in Kanban board |

*(Additional tables follow the same standard constraint and typing formats as defined in the ER Diagram.)*
