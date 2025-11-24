# Todo Application

A full-stack todo application built with .NET 8 Web API backend and React frontend, with Docker support and comprehensive automated testing.

## Features

- ✅ Create, read, update, and delete todos
- ✅ Mark todos as completed
- ✅ Add descriptions to todos
- ✅ View creation timestamps
- ✅ Statistics dashboard
- ✅ Responsive design
- ✅ Docker support for easy deployment
- ✅ **26 Automated Playwright tests**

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

### Testing
- Playwright (26 automated tests)
- MCP Docker Browser support
- CI/CD ready

### DevOps
- Docker & Docker Compose
- Multi-stage builds
- Nginx for frontend serving

## Project Structure

```
TodoApp/
├── Backend/
│   ├── Controllers/
│   │   └── TodosController.cs
│   ├── Data/
│   │   └── TodoContext.cs
│   ├── Models/
│   │   └── TodoItem.cs
│   ├── Program.cs
│   ├── TodoApp.csproj
│   └── Dockerfile
├── Frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── Dockerfile
│   └── nginx.conf
├── tests/
│   ├── e2e/
│   │   ├── todo.spec.js
│   │   └── advanced-todo.spec.js
│   ├── playwright.config.js
│   ├── run-tests.bat
│   ├── run-tests.ps1
│   └── README.md
└── docker-compose.yml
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

## Running Tests

### Quick Start

```bash
cd tests
.\run-tests.bat    # Windows
# or
.\run-tests.ps1   # PowerShell
```

### Manual Test Execution

```bash
cd tests
npm install
npx playwright install

# Run all tests
npm test

# Interactive UI mode (recommended)
npm run test:ui

# Headed mode (visible browser)
npm run test:headed

# Debug mode
npm run test:debug

# View report
npm run report
```

### Test Coverage

- **26 Automated Tests** covering:
  - Application loading
  - Todo CRUD operations
  - Toggle completion
  - Statistics updates
  - Edge cases (long text, special characters)
  - Responsive design
  - Keyboard accessibility
  - And more...

See `tests/README.md` and `tests/TESTING_SUMMARY.md` for complete details.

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

### Testing
- Playwright for E2E testing
- MCP Docker Browser support
- Comprehensive test coverage

## Docker Images

The application uses multi-stage Docker builds for optimized image sizes:

- **Backend**: Based on `mcr.microsoft.com/dotnet/aspnet:8.0`
- **Frontend**: Based on `nginx:alpine` with React build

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

### Test Issues
- Ensure application is running before tests
- Install Playwright browsers: `npx playwright install`
- See `tests/README.md` for detailed troubleshooting

## Documentation

- **README.md** (this file) - Main documentation
- **QUICKSTART.md** - Quick start guide
- **PROJECT_SUMMARY.md** - Project overview
- **tests/README.md** - Testing documentation
- **tests/TESTING_SUMMARY.md** - Test coverage details
- **tests/MCP_BROWSER_TESTS.md** - MCP browser testing guide

## Future Enhancements

- [ ] Add authentication and authorization
- [ ] Implement persistent database (SQL Server/PostgreSQL)
- [ ] Add todo categories/tags
- [ ] Implement search and filtering
- [ ] Add due dates and reminders
- [ ] User profiles and preferences
- [ ] Dark mode toggle
- [ ] Export/import functionality
- [ ] Visual regression testing
- [ ] Performance testing

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
