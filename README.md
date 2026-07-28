# Smart Project Management (SPM)

SPM is a complete, modern web-based Project Management & Team Collaboration Platform. It helps organizations manage multiple teams and projects, assign tasks, monitor progress, and collaborate efficiently.

## Technology Stack
- **Frontend**: React (Vite)
- **Backend**: Django REST Framework
- **Database**: SQLite (Default for easy setup) / PostgreSQL supported
- **Authentication**: JWT (JSON Web Tokens)
- **Styling**: Vanilla CSS with a modern Glassmorphism / Bento Grid layout

## Project Structure
- `/frontend`: Contains the React UI
- `/backend`: Contains the Django API
- `/docs`: Contains Software Engineering Documentation (SRS, ER Diagram, Flow Charts, etc.)
- `.github/workflows`: Contains CI/CD pipeline configuration
- `postman_collection.json`: For API testing

## Getting Started

### Demo Credentials
For testing and demonstration purposes, the following credentials have been provisioned under the company workspace **NovaTech**:
- **Super Admin**: `admin@novatech.com` / `password123`
- **Employee (Developer)**: `employee@novatech.com` / `password123`

### 1. Backend Setup
```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate
# Mac/Linux: source venv/bin/activate

pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate

# Create a superuser to access the admin panel
python manage.py createsuperuser

# Run the server
python manage.py runserver
```

The API will be available at `http://127.0.0.1:8000/api/`.

### 2. Frontend Setup
Open a new terminal window:
```bash
cd frontend
npm install
npm run dev
```

The UI will be available at `http://localhost:5173`.

## Features
- Complete REST API implementation (CRUD for Users, Projects, Tasks, Teams, etc.)
- Secure JWT Authentication
- Responsive Bento Grid Dashboard
- Kanban Board for Task Management
- Postman Collection and CI/CD ready

## Documentation
Please refer to the `/docs` folder for detailed architectural documents, class diagrams, database schemas, and API documentation.
