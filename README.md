# Task Manager

A simple and efficient task management application with a modern UI and RESTful API.

## Features

- Add, view, update, and delete tasks
- Set task priorities (low, medium, high)
- Mark tasks as complete/incomplete
- Filter tasks by status (all, active, completed)
- Responsive design for mobile and desktop
- RESTful API backend

## Tech Stack

- **Frontend**: HTML, CSS, JavaScript, Tailwind CSS, Font Awesome
- **Backend**: Python, Flask, SQLAlchemy
- **Database**: SQLite (can be easily switched to PostgreSQL/MySQL)
- **Deployment**: Docker, Docker Compose

## Getting Started

### Prerequisites

- Docker and Docker Compose installed
- Git (optional, for cloning the repository)

### Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/task-manager.git
   cd task-manager
   ```

2. Make the deployment script executable:
   ```
   chmod +x deploy.sh
   ```

3. Run the deployment script:
   ```
   ./deploy.sh
   ```

4. Access the application:
   - Frontend: http://localhost
   - Backend API: http://localhost:5000/api/tasks

### Manual Setup (Without Docker)

#### Backend

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Create and activate a virtual environment:
   ```
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```
   pip install -r requirements.txt
   ```

4. Run the Flask application:
   ```
   python app.py
   ```

#### Frontend

1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Open `index.html` in your web browser, or use a simple HTTP server:
   ```
   python -m http.server 8000
   ```
   Then access http://localhost:8000

## API Endpoints

- `GET /api/tasks` - Get all tasks (add `?filter=active` or `?filter=completed` to filter)
- `GET /api/tasks/<id>` - Get a specific task
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/<id>` - Update a task
- `PATCH /api/tasks/<id>/toggle` - Toggle task completion status
- `DELETE /api/tasks/<id>` - Delete a task

## Screenshots

![Task Manager Interface](screenshots/interface.png)

## License

This project is licensed under the MIT License - see the LICENSE file for details.
