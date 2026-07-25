# Application Pages and Screens
## Smart Project Management (SPM) Platform

| Page Name | Route | React Component | Access Level | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Login** | `/login` | `LoginScreen` | Public | Standard email/password login. |
| **Register** | `/register` | `RegisterScreen` | Public | Account creation (if open registration). |
| **Forgot Password** | `/forgot-password` | `ForgotPassword` | Public | Triggers password reset email. |
| **Reset Password** | `/reset-password` | `ResetPassword` | Public | Sets new password via token. |
| **Dashboard** | `/dashboard` | `DashboardHome` | All Auth Users | Overview of stats, recent activity, and upcoming deadlines. |
| **Users List** | `/users` | `UserList` | Admin, PM | Table of users within the company. |
| **User Detail** | `/users/:id` | `UserProfile` | Admin, PM, Self | Detailed view of a user's stats and info. |
| **Teams List** | `/teams` | `TeamList` | Admin, PM | List of all teams in the company. |
| **Team Detail** | `/teams/:id` | `TeamDashboard` | Admin, PM, TL, Member | Team members and assigned projects. |
| **Projects List** | `/projects` | `ProjectList` | All Auth Users | List of accessible projects. |
| **Project Detail** | `/projects/:id` | `ProjectDashboard` | All Auth Users | Project overview, milestones, budget (if authorized). |
| **Tasks List/Kanban** | `/projects/:id/tasks` | `TaskBoard` | All Auth Users | Drag-and-drop Kanban or List view of tasks. |
| **Task Calendar** | `/projects/:id/calendar` | `TaskCalendar` | All Auth Users | Calendar view of task deadlines. |
| **Task Detail** | `/tasks/:id` | `TaskDetailModal` | All Auth Users | Detailed view: subtasks, comments, attachments. |
| **Reports** | `/reports` | `ReportsDashboard` | Admin, PM, TL | Charts for performance and project velocity. |
| **My Profile** | `/profile` | `MyProfile` | All Auth Users | Edit personal info, preferences, change password. |
| **Settings** | `/settings` | `GlobalSettings` | Admin | System or company-wide settings. |
| **404 Not Found** | `*` | `NotFoundScreen` | Public | Custom error page for invalid routes. |
