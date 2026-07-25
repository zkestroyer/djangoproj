# Class Diagram
## Smart Project Management (SPM) Platform

```mermaid
classDiagram
    class User {
        +UUID id
        +String email
        +String password
        +String first_name
        +String last_name
        +String role
        +String avatar
        +String phone
        +Text bio
        +login()
        +change_password()
    }

    class Company {
        +UUID id
        +String name
        +String logo
        +String address
        +String website
        +Text description
        +get_projects()
    }

    class Team {
        +UUID id
        +String name
        +Text description
        +add_member()
        +remove_member()
    }

    class TeamMembership {
        +UUID id
        +DateTime joined_at
    }

    class Project {
        +UUID id
        +String name
        +Text description
        +Date start_date
        +Date end_date
        +Decimal budget
        +String status
        +String priority
        +archive()
        +restore()
    }

    class Milestone {
        +UUID id
        +String title
        +Text description
        +Date due_date
        +String status
    }

    class Task {
        +UUID id
        +String title
        +Text description
        +String priority
        +String status
        +Date due_date
        +Float estimated_hours
        +Float actual_hours
        +Integer order
        +update_status()
        +log_time()
    }

    class Subtask {
        +UUID id
        +String title
        +Boolean is_completed
        +toggle_completion()
    }

    class Label {
        +UUID id
        +String name
        +String color
    }

    class Comment {
        +UUID id
        +Text content
        +DateTime created_at
    }

    class Attachment {
        +UUID id
        +File file
        +String filename
        +String file_type
        +Integer size
        +download()
    }

    class Notification {
        +UUID id
        +String message
        +String notification_type
        +Boolean is_read
        +mark_as_read()
    }

    class ActivityLog {
        +UUID id
        +String action
        +Text description
        +String ip_address
        +DateTime timestamp
    }

    User "*" -- "1" Company : belongs to
    User "1" -- "*" Team : manages (Team Lead)
    Team "*" -- "1" Company : belongs to
    User "1" -- "*" TeamMembership : has
    Team "1" -- "*" TeamMembership : contains
    Project "*" -- "1" Company : belongs to
    Project "*" -- "1" Team : assigned to
    Project "*" -- "1" User : client
    Project "*" -- "1" User : created by
    Milestone "*" -- "1" Project : part of
    Task "*" -- "1" Project : belongs to
    Task "*" -- "1" User : assigned to
    Task "*" -- "1" User : created by
    Task "*" -- "*" Label : has
    Subtask "*" -- "1" Task : part of
    Comment "*" -- "1" Task : on
    Comment "*" -- "1" User : by
    Comment "*" -- "1" Comment : replies to
    Attachment "*" -- "1" Task : on
    Attachment "*" -- "1" Project : on
    Attachment "*" -- "1" User : uploaded by
    Notification "*" -- "1" User : for
    Notification "*" -- "0..1" Project : related to
    Notification "*" -- "0..1" Task : related to
    ActivityLog "*" -- "1" User : performed by
    ActivityLog "*" -- "0..1" Project : related to
    ActivityLog "*" -- "0..1" Task : related to
```
