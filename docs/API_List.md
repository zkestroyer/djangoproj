# API Endpoints List
## Smart Project Management (SPM) Platform

### Authentication
| Method | Endpoint | Description | Auth | Roles | Request Body | Response |
|---|---|---|---|---|---|---|
| POST | `/api/auth/register/` | Register user | No | Any | `{email, password, ...}` | `201 Created` |
| POST | `/api/auth/token/` | Login / get token | No | Any | `{email, password}` | `200 {access, refresh}` |
| POST | `/api/auth/token/refresh/` | Refresh JWT | No | Any | `{refresh}` | `200 {access}` |

### Users & Companies
| Method | Endpoint | Description | Auth | Roles | Request Body | Response |
|---|---|---|---|---|---|---|
| GET | `/api/users/` | List users | Yes | Admin, PM | None | `200 [User]` |
| POST | `/api/companies/` | Create company | Yes | Admin | `{name, address}` | `201 Created` |

### Projects & Milestones
| Method | Endpoint | Description | Auth | Roles | Request Body | Response |
|---|---|---|---|---|---|---|
| GET | `/api/projects/` | List projects | Yes | All | None | `200 [Project]` |
| POST | `/api/projects/` | Create project | Yes | Admin, PM | `{name, team_id, ...}`| `201 Created` |
| POST | `/api/projects/{id}/archive/`| Archive project | Yes | Admin, PM | None | `200 OK` |
| POST | `/api/milestones/` | Add milestone | Yes | Admin, PM | `{title, date, ...}` | `201 Created` |

### Tasks & Subtasks
| Method | Endpoint | Description | Auth | Roles | Request Body | Response |
|---|---|---|---|---|---|---|
| GET | `/api/tasks/` | List tasks | Yes | All | None (filters via query)| `200 [Task]` |
| POST | `/api/tasks/` | Create task | Yes | PM, TL | `{title, project_id...}`| `201 Created` |
| PATCH| `/api/tasks/{id}/update_status/`| Update status | Yes | PM, TL, Dev| `{status}` | `200 OK` |
| POST | `/api/subtasks/` | Add subtask | Yes | All | `{title, task_id}` | `201 Created` |

### Collaboration
| Method | Endpoint | Description | Auth | Roles | Request Body | Response |
|---|---|---|---|---|---|---|
| POST | `/api/comments/` | Add comment | Yes | All | `{content, task_id}` | `201 Created` |
| POST | `/api/attachments/` | Upload file | Yes | All but Client| `multipart/form-data` | `201 Created` |

### Reports & Misc
| Method | Endpoint | Description | Auth | Roles | Request Body | Response |
|---|---|---|---|---|---|---|
| GET | `/api/dashboard/stats/` | Get dash metrics| Yes | All | None | `200 {stats}` |
| GET | `/api/activities/` | Get activity feed | Yes | All | None | `200 [Activity]` |
| GET | `/api/attachments/` | Get files list  | Yes | All | None | `200 [Attachment]`|
| GET | `/api/search/?q=` | Global search | Yes | All | None | `200 {results}` |
