# Student Assignment Management System

## Description
The Student Assignment Management System is a full-stack web application designed to manage academic assignments efficiently. It allows teachers to create assignments with deadlines and students to view and submit them. The system also tracks submissions and provides analytics using charts.

---

## Features

### Authentication
- Role-based login (Teacher / Student)
- Secure authentication using JWT

### Teacher Features
- Create assignments with title, description, and deadline
- View all submissions
- Track number of submissions per assignment
- View student usernames who submitted

### Student Features
- View assignments
- See deadlines with warning alerts
- Submit assignments

### Analytics
- Graphical representation of submissions using Chart.js

### Data Persistence
- Data stored using JSON file (no reset on restart)

### UI Features
- Responsive design using Bootstrap
- Gradient background and animations
- Separate pages (Dashboard, Assignments, Analytics)

---

## Tech Stack

- Frontend: React.js
- Backend: Node.js, Express.js
- Authentication: JSON Web Token (JWT)
- Database: File-based storage (JSON)
- Charts: Chart.js
- Styling: Bootstrap + CSS

---

## Project Structure
- student-assignment-management/
- │
- ├── backend/
- │ ├── server.js
- │ └── data.json
- │
- ├── frontend/
- │ ├── src/
- │ │ ├── App.js
- │ │ ├── Dashboard.js
- │ │ ├── Login.js
- │ │ ├── Register.js
- │ │ ├── Navbar.js
- │ │ ├── AssignmentsPage.js
- │ │ ├── ChartPage.js
- │ │ └── AssignmentChart.js
- │
- └── README.md


---

## ⚙️ Installation & Setup

### Backend Setup
```bash
cd backend
npm install
node server.js
```
### Frontend Setup
```bash
cd frontend
npm install
npm start
```
### Running the Application
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## API Testing

### You can test APIs using Postman:
- Register
- Login
- Add Assignment
- Submit Assignment
- View Assignments

### Key Concepts Covered
- CRUD Operations
- REST API Development
- JWT Authentication
- Role-Based Access Control
- Data Persistence
- React Routing
- Data Visualization
