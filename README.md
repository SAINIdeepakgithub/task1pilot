# TaskPilot - Modern Task Management Application

A full-stack collaborative task management application built with React, Node.js, and MongoDB. TaskPilot helps teams organize, track, and manage tasks efficiently with role-based permissions and real-time updates.

## Features

### Authentication & Authorization
- JWT-based authentication with secure token management
- Role-based access control with 4 user roles:
  - Admin: Full system access
  - Project Manager: Can create projects and manage tasks
  - Team Member: Can create and manage their own tasks
  - Viewer: Read-only access

### Project Management
- Create and manage projects with team collaboration
- Add team members to projects via email
- Project-based task organization
- Delete projects (admin and project owners only)

### Task Management
- Create, edit, and delete tasks with rich details
- Priority levels (High, Medium, Low) with color coding
- Status tracking (To Do, In Progress, Done)
- Deadline management with date formatting
- Drag-and-drop task movement between status columns

### Modern UI/UX
- Glass morphism design with beautiful gradients
- Responsive layout that works on all devices
- Smooth animations and hover effects
- Dark/light theme with modern styling
- Custom TaskPilot favicon

### Technical Features
- Real-time updates with optimistic UI
- Error boundaries for robust error handling
- Loading states and skeleton screens
- Form validation and user feedback
- RESTful API with proper error handling

## Tech Stack

### Frontend
- React.js - Modern UI framework
- Styled Components - CSS-in-JS styling
- Context API - State management
- Axios - HTTP client for API calls
- @dnd-kit - Drag and drop functionality

### Backend
- Node.js - Server runtime
- Express.js - Web framework
- MongoDB - NoSQL database
- Mongoose - ODM for MongoDB
- JWT - Authentication tokens
- bcryptjs - Password hashing

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Git

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/yourusername/taskpilot.git
   cd taskpilot
   ```

2. Install dependencies
   ```bash
   # Install backend dependencies
   cd backend
   npm install

   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

3. Environment Setup
   ```bash
   # Backend environment
   cd backend
   cp .env.example .env
   # Edit .env with your MongoDB URI and JWT secret

   # Frontend environment
   cd ../frontend
   cp .env.example .env
   # Edit .env with your backend API URL
   ```

4. Start the application
   ```bash
   # Start backend (from backend directory)
   npm start

   # Start frontend (from frontend directory)
   npm start
   ```

5. Access the application
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Project Structure

```
TaskPilot/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── projectController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── permissionMiddleware.js
│   ├── models/
│   │   ├── Project.js
│   │   ├── Task.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── projectRoutes.js
│   │   └── taskRoutes.js
│   └── server.js
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── taskpilot-favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddMemberModal.js
│   │   │   ├── CreateProjectModal.js
│   │   │   ├── CreateTaskModal.js
│   │   │   ├── ErrorBoundary.js
│   │   │   ├── FilterBar.js
│   │   │   ├── TaskDetailModal.js
│   │   │   └── TaskCard.js
│   │   ├── context/
│   │   │   ├── AuthContext.js
│   │   │   ├── ProjectContext.js
│   │   │   └── TaskContext.js
│   │   ├── pages/
│   │   │   ├── AuthPage.js
│   │   │   └── DashboardPage.js
│   │   └── App.js
│   └── package.json
└── README.md
```

## Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Usage Guide

### Getting Started
1. Register a new account or login with existing credentials
2. Select your role during registration (Team Member by default)
3. Create projects to organize your tasks
4. Add team members to collaborate on projects
5. Create tasks with priorities and deadlines
6. Drag and drop tasks between status columns

### Role Permissions

| Action | Admin | Project Manager | Team Member | Viewer |
|--------|-------|-----------------|-------------|--------|
| Create Projects | Yes | Yes | No | No |
| Delete Projects | Yes | Yes (own) | No | No |
| Add Members | Yes | Yes (own projects) | No | No |
| Create Tasks | Yes | Yes | Yes | No |
| Delete Tasks | Yes | Yes (own) | Yes (own) | No |
| Edit Tasks | Yes | Yes | Yes (own) | No |
| View All | Yes | Yes | Yes | Yes |

## Deployment

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Backend (Render/Railway)
1. Connect your GitHub repository
2. Set environment variables
3. Deploy with automatic builds

## Contributing

1. Fork the repository
2. Create a feature branch (git checkout -b feature/amazing-feature)
3. Commit your changes (git commit -m 'Add amazing feature')
4. Push to the branch (git push origin feature/amazing-feature)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- React.js for the amazing frontend framework
- Express.js for the robust backend framework
- MongoDB for the flexible database
- Styled Components for beautiful styling
- @dnd-kit for smooth drag-and-drop functionality

---

TaskPilot - Where productivity meets simplicity