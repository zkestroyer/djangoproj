# User Roles & Permissions
## Smart Project Management (SPM) Platform

### 1. Role Descriptions

*   **Super Admin**: Has global access to the system. Can manage multiple companies, global configurations, and all users.
*   **Project Manager (PM)**: Operates within a specific Company. Can create projects, assign teams, set budgets, and view cross-project reports.
*   **Team Lead**: Manages a specific Team. Can assign tasks to Developers, approve timesheets, and manage team-level settings.
*   **Developer**: Standard worker role. Can view assigned tasks, change task status, log hours, upload files, and post comments.
*   **Client**: External stakeholder. Can view project progress, milestones, and add comments to specific tasks if permitted.

### 2. Permission Matrix

| Feature / Action | Super Admin | Project Manager | Team Lead | Developer | Client |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Manage Companies** | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Manage Users (Global)** | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Manage Users (Company)** | ✅ | ✅ | ❌ | ❌ | ❌ |
| **Create/Edit Projects** | ✅ | ✅ | ❌ | ❌ | ❌ |
| **View Projects** | ✅ | ✅ | ✅ (Assigned) | ✅ (Assigned) | ✅ (Client's) |
| **Create Teams** | ✅ | ✅ | ❌ | ❌ | ❌ |
| **Manage Team Members** | ✅ | ✅ | ✅ | ❌ | ❌ |
| **Create/Assign Tasks** | ✅ | ✅ | ✅ | ❌ | ❌ |
| **Update Task Status** | ✅ | ✅ | ✅ | ✅ (Own) | ❌ |
| **Log Hours** | ✅ | ✅ | ✅ | ✅ (Own) | ❌ |
| **Add Comments** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Upload Attachments** | ✅ | ✅ | ✅ | ✅ | ❌ |
| **View Global Reports** | ✅ | ❌ | ❌ | ❌ | ❌ |
| **View Company Reports** | ✅ | ✅ | ❌ | ❌ | ❌ |
| **View Team Reports** | ✅ | ✅ | ✅ | ❌ | ❌ |
