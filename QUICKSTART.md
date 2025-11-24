# Quick Start Guide

## Running with Docker (Easiest Method)

1. **Open PowerShell or Command Prompt** and navigate to the project:
   ```powershell
   cd C:\Users\msdee\RiderProjects\TodoApp
   ```

2. **Start the application**:
   ```powershell
   docker-compose up --build
   ```

3. **Access the application**:
   - Todo App: http://localhost:3000
   - API Documentation: http://localhost:5000/swagger

4. **Stop the application**:
   - Press `Ctrl+C` in the terminal
   - Or run: `docker-compose down`

## Running Locally for Development

### Start Backend (Terminal 1)

```powershell
cd C:\Users\msdee\RiderProjects\TodoApp\Backend
dotnet restore
dotnet run
```

Backend will run on: http://localhost:5000

### Start Frontend (Terminal 2)

```powershell
cd C:\Users\msdee\RiderProjects\TodoApp\Frontend
npm install
npm start
```

Frontend will open automatically at: http://localhost:3000

## First Time Setup

### If you don't have Docker:
- Download Docker Desktop: https://www.docker.com/products/docker-desktop

### If you don't have .NET 8:
- Download .NET 8 SDK: https://dotnet.microsoft.com/download/dotnet/8.0

### If you don't have Node.js:
- Download Node.js 18+: https://nodejs.org/

## Verify Everything Works

1. Open http://localhost:3000
2. Click "Add Todo" to create a new task
3. Check/uncheck the checkbox to mark as complete
4. Click the trash icon to delete

## Troubleshooting

**Port already in use?**
- Change ports in docker-compose.yml:
  ```yaml
  ports:
    - "8080:80"  # Frontend (change 3000 to 8080)
    - "5001:80"  # Backend (change 5000 to 5001)
  ```

**Docker not running?**
- Start Docker Desktop from Windows

**Backend not connecting?**
- Check if backend is running: `docker ps`
- View logs: `docker-compose logs backend`

## Next Steps

- Read the full README.md for more details
- Explore the API at http://localhost:5000/swagger
- Modify the code and see hot-reload in action!

Happy coding! 🚀
