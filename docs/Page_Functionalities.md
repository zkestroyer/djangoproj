# Page Functionalities
## Smart Project Management (SPM) Platform

### 1. Dashboard (`/dashboard`)
*   **Functionality**: Displays high-level metrics (total projects, active tasks, team performance). Includes a feed of recent activity and a list of upcoming deadlines.
*   **Interactions**: Clicking a project/task redirects to its detail page. Filtering by date range.
*   **APIs Called**:
    *   `GET /api/dashboard/stats/`
    *   `GET /api/activities/` (with limit)

### 2. Projects List (`/projects`)
*   **Functionality**: Shows a card or table view of all projects the user has access to.
*   **Interactions**: Search by name, filter by status (active, completed), sort by due date. PMs can click "Create New Project" to open a modal.
*   **APIs Called**:
    *   `GET /api/projects/`
    *   `POST /api/projects/` (on create)

### 3. Task Kanban Board (`/projects/:id/tasks`)
*   **Functionality**: Visual board displaying tasks grouped by status (Pending, In Progress, Testing, Completed).
*   **Interactions**: Drag and drop tasks between columns to update status. Click a task to open the Task Detail Modal. Add new tasks directly inline.
*   **APIs Called**:
    *   `GET /api/tasks/?project={id}`
    *   `PATCH /api/tasks/{id}/update_status/` (on drop)
    *   `POST /api/tasks/` (on quick add)

### 4. Task Detail Modal
*   **Functionality**: Deep dive into a task. Shows description, assignee, priority, subtasks, attachments, and comment thread.
*   **Interactions**: Toggle subtask completion, upload files, post comments, update estimated/actual hours.
*   **APIs Called**:
    *   `GET/PUT /api/tasks/{id}/`
    *   `GET/POST/PUT /api/subtasks/?task={id}`
    *   `GET/POST /api/comments/?task={id}`
    *   `GET/POST /api/attachments/?task={id}`

### 5. Reports (`/reports`)
*   **Functionality**: Provides visual analytics (bar charts, line graphs, pie charts) for project velocity and team utilization.
*   **Interactions**: Export data to CSV/PDF. Switch between Project and Team views.
*   **APIs Called**:
    *   `GET /api/reports/projects/`
    *   `GET /api/reports/tasks/`
    *   `GET /api/reports/team-performance/`
