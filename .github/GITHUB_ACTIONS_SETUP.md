# GitHub Actions Quick Setup Guide

This guide will help you quickly set up GitHub Actions for your TodoApp repository.

## 🚀 Quick Start (5 Minutes)

### Step 1: Push to GitHub

1. **Initialize Git** (if not already done):
   ```bash
   cd C:\Users\msdee\RiderProjects\TodoApp
   git init
   git add .
   git commit -m "Initial commit with GitHub Actions"
   ```

2. **Create GitHub Repository**:
   - Go to https://github.com/new
   - Name: `TodoApp`
   - Don't initialize with README (we already have one)
   - Click "Create repository"

3. **Push Code**:
   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/TodoApp.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Enable Actions (Automatic)

GitHub Actions are automatically enabled for new repositories. Your workflows will start running immediately on push!

### Step 3: Configure Secrets (Optional - for Docker Hub)

If you want to push Docker images to Docker Hub:

1. Go to your repository on GitHub
2. Click **Settings** > **Secrets and variables** > **Actions**
3. Click **New repository secret**
4. Add the following secrets:

   ```
   Name: DOCKER_USERNAME
   Value: your-dockerhub-username
   ```

   ```
   Name: DOCKER_PASSWORD
   Value: your-dockerhub-token
   ```

   > **Note**: Use a Docker Hub access token, not your password. Create one at https://hub.docker.com/settings/security

### Step 4: View Your First Workflow Run

1. Go to the **Actions** tab in your repository
2. You should see workflows running
3. Click on a workflow to see details and logs

## ✅ What's Running Automatically

After pushing your code, these workflows will run:

### On Every Push to Main/Develop:
- ✅ **Backend CI**: Builds, tests, and creates Docker image
- ✅ **Frontend CI**: Builds, tests, and creates Docker image

### On Every Pull Request:
- ✅ **PR Checks**: Validates code, runs tests, labels PR
- ✅ **Backend/Frontend CI**: Runs appropriate checks based on changed files

### Weekly (Automatic):
- ✅ **Dependency Updates**: Checks for package updates

### Daily (Automatic):
- ✅ **Cleanup**: Removes old artifacts and caches

## 📦 Docker Images

Your Docker images will be published to:

1. **GitHub Container Registry** (automatic, free):
   ```
   ghcr.io/YOUR-USERNAME/todoapp/backend:latest
   ghcr.io/YOUR-USERNAME/todoapp/frontend:latest
   ```

2. **Docker Hub** (if secrets configured):
   ```
   YOUR-USERNAME/todoapp-backend:latest
   YOUR-USERNAME/todoapp-frontend:latest
   ```

## 🔒 Optional: Set Up Environments

For deployment workflows, create environments:

1. Go to **Settings** > **Environments**
2. Click **New environment**
3. Create two environments:
   - `staging`
   - `production`
4. Add protection rules (require approvals for production)

## 📊 Add Status Badges

Add these badges to your README.md to show build status:

```markdown
## Build Status

![Backend CI](https://github.com/YOUR-USERNAME/TodoApp/workflows/Backend%20CI%2FCD/badge.svg)
![Frontend CI](https://github.com/YOUR-USERNAME/TodoApp/workflows/Frontend%20CI%2FCD/badge.svg)
![Integration Tests](https://github.com/YOUR-USERNAME/TodoApp/workflows/Full%20Stack%20CI%2FCD/badge.svg)
```

Replace `YOUR-USERNAME` with your GitHub username.

## 🎯 Next Steps

### 1. Customize Dependabot

Edit `.github/dependabot.yml` and replace:
```yaml
reviewers:
  - "your-github-username"  # Change this to your username
assignees:
  - "your-github-username"  # Change this to your username
```

### 2. Configure Branch Protection

1. Go to **Settings** > **Branches**
2. Add rule for `main` branch
3. Enable:
   - ✅ Require pull request reviews before merging
   - ✅ Require status checks to pass before merging
   - ✅ Require branches to be up to date before merging

### 3. Set Up Deployment (Optional)

If you want to deploy automatically:

1. Choose your deployment target (Azure, AWS, etc.)
2. Add deployment secrets to repository
3. Customize deployment steps in `.github/workflows/ci-cd.yml`

See `WORKFLOWS.md` for detailed deployment examples.

## 🔍 Monitoring Your Workflows

### View Workflow Runs
1. Go to the **Actions** tab
2. Click on any workflow to see runs
3. Click on a run to see job details and logs

### View Artifacts
1. Go to a completed workflow run
2. Scroll to "Artifacts" section
3. Download build artifacts if needed

### View Security Alerts
1. Go to **Security** tab
2. Click **Dependabot alerts** or **Code scanning alerts**
3. Review and fix any issues

## 🐛 Troubleshooting

### Workflows Not Running?

**Check:**
- ✅ Actions are enabled in Settings > Actions
- ✅ You pushed to the correct branch (main/develop)
- ✅ Workflow files are in `.github/workflows/` directory

### Docker Push Failing?

**Check:**
- ✅ DOCKER_USERNAME and DOCKER_PASSWORD secrets are set
- ✅ Docker Hub token has write permissions
- ✅ Repository name in workflows matches your Docker Hub username

### Tests Failing?

**Check:**
- ✅ All tests pass locally first
- ✅ Dependencies are properly specified
- ✅ No environment-specific code

## 📚 Learn More

- Full workflow documentation: `.github/WORKFLOWS.md`
- GitHub Actions docs: https://docs.github.com/en/actions
- Issue templates: `.github/ISSUE_TEMPLATE/`
- PR template: `.github/PULL_REQUEST_TEMPLATE.md`

## 🎉 You're All Set!

Your CI/CD pipeline is now configured and running. Every push will:
- ✅ Build and test your code
- ✅ Create Docker images
- ✅ Run security scans
- ✅ Validate pull requests

Happy coding! 🚀
