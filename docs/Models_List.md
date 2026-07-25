# List of Models
## Smart Project Management (SPM) Platform

### App: `users`
*   **User**: Custom user model extending `AbstractUser`. Handles authentication, personal details, and RBAC roles.
    *   *Relationships*: `Company` (FK).
*   **Company**: Represents the tenant organization. Groups users, teams, and projects.
    *   *Relationships*: None (Independent entity).

### App: `teams`
*   **Team**: Represents a working group within a company.
    *   *Relationships*: `Company` (FK), `User` (FK manager).
*   **TeamMembership**: Through model for Team and User to track when users joined.
    *   *Relationships*: `Team` (FK), `User` (FK).

### App: `projects`
*   **Project**: The main organizational unit for work.
    *   *Relationships*: `Company` (FK), `Team` (FK), `User` (FK client, FK creator).
*   **Milestone**: Significant phase or deadline within a project.
    *   *Relationships*: `Project` (FK).
*   **Label**: Customizable tags for tasks within a project.
    *   *Relationships*: `Project` (FK).

### App: `tasks`
*   **Task**: Individual unit of work within a project.
    *   *Relationships*: `Project` (FK), `User` (FK assignee, FK creator), `Label` (M2M).
*   **Subtask**: Smaller binary checklist items for a task.
    *   *Relationships*: `Task` (FK).

### App: `collaboration`
*   **Comment**: User discussions on a task.
    *   *Relationships*: `Task` (FK), `User` (FK), `Comment` (FK self, for threads).
*   **Attachment**: Uploaded files related to tasks or projects.
    *   *Relationships*: `Task` (FK), `Project` (FK), `User` (FK uploader).

### App: `core`
*   **Notification**: System alerts for users.
    *   *Relationships*: `User` (FK), `Project` (FK), `Task` (FK).
*   **ActivityLog**: Audit trail for system actions.
    *   *Relationships*: `User` (FK), `Project` (FK), `Task` (FK).
