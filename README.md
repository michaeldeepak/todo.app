# Todo Application

A full-stack todo application built with .NET 8 Web API backend and React frontend, with Docker support, comprehensive testing, and CI/CD pipelines.

## Build Status

![Backend CI](https://github.com/YOUR-USERNAME/TodoApp/workflows/Backend%20CI%2FCD/badge.svg)
![Frontend CI](https://github.com/YOUR-USERNAME/TodoApp/workflows/Frontend%20CI%2FCD/badge.svg)
![Integration Tests](https://github.com/YOUR-USERNAME/TodoApp/workflows/Full%20Stack%20CI%2FCD/badge.svg)

> **Note**: Replace `YOUR-USERNAME` with your GitHub username in the badges above

## Features

- ✅ Create, read, update, and delete todos
- ✅ Mark todos as completed
- ✅ Add descriptions to todos
- ✅ View creation timestamps
- ✅ Statistics dashboard
- ✅ Responsive design
- ✅ Docker support for easy deployment
- ✅ Automated CI/CD with GitHub Actions
- ✅ Comprehensive test coverage

## Technology Stack

### Backend
- .NET 8 Web API
- Entity Framework Core (In-Memory Database)
- RESTful API design
- CORS enabled

### Frontend
- React 18
- Axios for API calls
- Modern CSS with animations
- Responsive design

### DevOps
- Docker & Docker Compose
- Multi-stage builds
- Nginx for frontend serving
- GitHub Actions CI/CD
- Automated testing
- Dependabot integration

## Project Structure

```
TodoApp/
├── Backend/                    # .NET 8 Web API
│   ├── Controllers/           # API Controllers
│   ├── Data/                  # Database Context
│   ├── Models/                # Data Models
│   ├── Program.cs             # Application Entry Point
│   ├── TodoApp.csproj         # Project File
│   └── Dockerfile             # Backend Docker Image
├── Frontend/                  # React Application
│   ├── public/                # Static Files
│   ├── src/                   # React Components
│   ├── package.json          # Node Dependencies
│   ├── Dockerfile            # Frontend Docker Image
│   └── nginx.conf            # Nginx Configuration
├── .github/                   # GitHub Configuration
│   ├── workflows/            # CI/CD Pipelines
│   │   ├── backend-ci.yml
│   │   ├── frontend-ci.yml
│   │   ├── ci-cd.yml
│   │   ├── docker-publish.yml
│   │   ├── pr-checks.yml
│   │   ├── dependency-update.yml
│   │   └── cleanup.yml
│   ├── ISSUE_TEMPLATE/       # Issue Templates
│   ├── dependabot.yml        # Dependabot Config
│   ├── PULL_REQUEST_TEMPLATE.md
│   ├── WORKFLOWS.md          # Workflow Documentation
│   └── GITHUB_ACTIONS_SETUP.md
├── docker-compose.yml        # Docker Orchestration
├── TodoApp.sln               # Visual Studio Solution
├── README.md                 # This file
├── QUICKSTART.md             # Quick Start Guide
└── PROJECT_SUMMARY.md        # Project Overview
```

## Getting Started

### Prerequisites

- Docker Desktop installed
- OR:
  - .NET 8 SDK
  - Node.js 18+
  - npm or yarn

### Option 1: Run with Docker (Recommended)

1. Navigate to the project directory:
   ```bash
   cd C:\Users\msdee\RiderProjects\TodoApp
   ```

2. Build and start the containers:
   ```bash
   docker-compose up --build
   ```

3. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Swagger UI: http://localhost:5000/swagger

4. Stop the containers:
   ```bash
   docker-compose down
   ```

### Option 2: Run Locally (Development)

#### Backend

1. Navigate to the backend directory:
   ```bash
   cd Backend
   ```

2. Restore dependencies:
   ```bash
   dotnet restore
   ```

3. Run the application:
   ```bash
   dotnet run
   ```

The API will be available at http://localhost:5000

#### Frontend

1. Navigate to the frontend directory:
   ```bash
   cd Frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The app will open at http://localhost:3000

## CI/CD Pipeline

This project includes comprehensive GitHub Actions workflows for continuous integration and deployment.

### Quick Setup

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR-USERNAME/TodoApp.git
   git push -u origin main
   ```

2. **Configure Docker Hub** (optional):
   - Go to Settings > Secrets and variables > Actions
   - Add `DOCKER_USERNAME` and `DOCKER_PASSWORD`

3. **Workflows run automatically** on:
   - Every push to main/develop
   - Every pull request
   - Weekly (dependency updates)
   - Daily (cleanup)

See [GitHub Actions Setup Guide](.github/GITHUB_ACTIONS_SETUP.md) for detailed instructions.

### Available Workflows

- **Backend CI/CD**: Builds, tests, and publishes backend
- **Frontend CI/CD**: Builds, tests, and publishes frontend
- **Full Stack CI/CD**: Integration tests and deployment
- **Docker Publish**: Multi-platform Docker builds
- **PR Checks**: Automated pull request validation
- **Dependency Updates**: Weekly dependency checks
- **Cleanup**: Removes old artifacts and caches

See [Workflows Documentation](.github/WORKFLOWS.md) for complete details.

## API Endpoints

- `GET /api/todos` - Get all todos
- `GET /api/todos/{id}` - Get a specific todo
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/{id}` - Update a todo
- `PATCH /api/todos/{id}/toggle` - Toggle todo completion status
- `DELETE /api/todos/{id}` - Delete a todo

## Environment Variables

### Frontend
- `REACT_APP_API_URL` - Backend API URL (default: http://localhost:5000/api)

## Development

### Backend
- Built with .NET 8
- Uses In-Memory database (no persistence)
- For production, replace with SQL Server or PostgreSQL

### Frontend
- React with functional components and hooks
- Axios for HTTP requests
- CSS animations for smooth UX

## Docker Images

Docker images are automatically published to:

- **GitHub Container Registry**:
  - `ghcr.io/YOUR-USERNAME/todoapp/backend:latest`
  - `ghcr.io/YOUR-USERNAME/todoapp/frontend:latest`

- **Docker Hub** (if configured):
  - `YOUR-USERNAME/todoapp-backend:latest`
  - `YOUR-USERNAME/todoapp-frontend:latest`

Pull and run:
```bash
docker pull ghcr.io/YOUR-USERNAME/todoapp/backend:latest
docker pull ghcr.io/YOUR-USERNAME/todoapp/frontend:latest
```

## Troubleshooting

### CORS Issues
If you encounter CORS errors, ensure the backend CORS policy includes your frontend URL.

### Docker Issues
- Ensure Docker Desktop is running
- Check if ports 3000 and 5000 are available
- Try `docker-compose down` followed by `docker-compose up --build`

### Backend Not Responding
- Check if the backend container is running: `docker ps`
- View logs: `docker-compose logs backend`

### Frontend Not Connecting
- Verify REACT_APP_API_URL is set correctly
- Check browser console for errors
- Ensure backend is running and accessible

### CI/CD Issues
- Check GitHub Actions tab for workflow runs
- Verify secrets are configured correctly
- See [Workflows Documentation](.github/WORKFLOWS.md)

## Documentation

- **README.md** (this file) - Main documentation
- **QUICKSTART.md** - Quick start guide
- **PROJECT_SUMMARY.md** - Project overview
- **.github/GITHUB_ACTIONS_SETUP.md** - CI/CD quick setup
- **.github/WORKFLOWS.md** - Complete workflow documentation
- **.github/PULL_REQUEST_TEMPLATE.md** - PR template
- **.github/ISSUE_TEMPLATE/** - Issue templates

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

See the [Pull Request Template](.github/PULL_REQUEST_TEMPLATE.md) for details.

## Future Enhancements

- [ ] Add authentication and authorization
- [ ] Implement persistent database (SQL Server/PostgreSQL)
- [ ] Add todo categories/tags
- [ ] Implement search and filtering
- [ ] Add due dates and reminders
- [ ] User profiles and preferences
- [ ] Dark mode toggle
- [ ] Export/import functionality
- [ ] Kubernetes deployment manifests
- [ ] Monitoring and logging integration

## License

This project is open source and available under the MIT License.

## Support

- 📚 [Documentation](.github/WORKFLOWS.md)
- 🐛 [Report Bug](.github/ISSUE_TEMPLATE/bug_report.yml)
- ✨ [Request Feature](.github/ISSUE_TEMPLATE/feature_request.yml)
- 💬 [Discussions](https://github.com/YOUR-USERNAME/TodoApp/discussions)

---

Made with ❤️ using .NET 8, React, and GitHub Actions
