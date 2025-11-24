# GitHub Actions CI/CD Documentation

This document describes the GitHub Actions workflows configured for the TodoApp project.

## 📋 Table of Contents

1. [Overview](#overview)
2. [Workflows](#workflows)
3. [Setup Instructions](#setup-instructions)
4. [Required Secrets](#required-secrets)
5. [Workflow Details](#workflow-details)
6. [Customization](#customization)

## Overview

The TodoApp project uses GitHub Actions for continuous integration and continuous deployment (CI/CD). The workflows automatically build, test, and deploy both the backend and frontend components.

## Workflows

### 1. Backend CI/CD (`backend-ci.yml`)

**Triggers:**
- Push to `main` or `develop` branches (Backend changes)
- Pull requests to `main` or `develop` branches (Backend changes)

**Jobs:**
- **Build and Test**: Restores dependencies, builds, runs tests, and publishes artifacts
- **Code Quality**: Performs format checking and security scanning
- **Docker Build**: Builds and optionally pushes Docker images

### 2. Frontend CI/CD (`frontend-ci.yml`)

**Triggers:**
- Push to `main` or `develop` branches (Frontend changes)
- Pull requests to `main` or `develop` branches (Frontend changes)

**Jobs:**
- **Build and Test**: Installs dependencies, runs linting, tests, and builds
- **Code Quality**: ESLint checks and bundle size analysis
- **Docker Build**: Builds and optionally pushes Docker images

### 3. Full Stack CI/CD (`ci-cd.yml`)

**Triggers:**
- Push to `main` branch
- Pull requests to `main` branch
- Manual dispatch

**Jobs:**
- **Backend Pipeline**: Runs backend CI workflow
- **Frontend Pipeline**: Runs frontend CI workflow
- **Integration Tests**: Tests the full stack with Docker Compose
- **Security Scan**: Vulnerability scanning with Trivy
- **Deploy Staging**: Deploys to staging environment
- **Deploy Production**: Deploys to production environment (requires approval)

### 4. Docker Publish (`docker-publish.yml`)

**Triggers:**
- Release published
- Push to version tags (`v*`)
- Manual dispatch

**Jobs:**
- **Build and Push Backend**: Multi-platform Docker build for backend
- **Build and Push Frontend**: Multi-platform Docker build for frontend
- **Verify Images**: Pulls and verifies published images

### 5. Pull Request Checks (`pr-checks.yml`)

**Triggers:**
- Pull request opened, synchronized, or reopened

**Jobs:**
- **PR Validation**: Validates PR title and checks for conflicts
- **Changed Files Detection**: Detects which components changed
- **Backend Checks**: Runs backend-specific checks
- **Frontend Checks**: Runs frontend-specific checks
- **Docker Checks**: Validates Docker configuration
- **Auto Label**: Automatically labels PRs based on changed files

### 6. Dependency Updates (`dependency-update.yml`)

**Triggers:**
- Weekly schedule (Sunday at midnight)
- Manual dispatch

**Jobs:**
- **Update Backend Dependencies**: Checks and updates .NET packages
- **Update Frontend Dependencies**: Checks and updates npm packages
- **Dependabot Auto-merge**: Automatically merges minor/patch updates

### 7. Cleanup (`cleanup.yml`)

**Triggers:**
- Daily schedule (2 AM)
- Manual dispatch

**Jobs:**
- **Cleanup Artifacts**: Deletes artifacts older than 7 days
- **Cleanup Caches**: Removes old GitHub Actions caches
- **Cleanup Workflow Runs**: Deletes workflow runs older than 30 days

## Setup Instructions

### 1. Enable GitHub Actions

1. Go to your repository on GitHub
2. Navigate to **Settings** > **Actions** > **General**
3. Under "Actions permissions", select "Allow all actions and reusable workflows"
4. Click **Save**

### 2. Configure Repository Settings

#### Enable Issues and Discussions
1. Go to **Settings** > **General**
2. Check "Issues" and "Discussions" under Features
3. Click **Save changes**

#### Configure Branch Protection
1. Go to **Settings** > **Branches**
2. Add branch protection rule for `main`:
   - Require pull request reviews
   - Require status checks to pass
   - Require branches to be up to date
   - Include administrators

### 3. Set Up Environments

1. Go to **Settings** > **Environments**
2. Create two environments:
   - **staging**: Add reviewers if needed
   - **production**: Add required reviewers and deployment branches

## Required Secrets

Configure these secrets in **Settings** > **Secrets and variables** > **Actions**:

### Docker Hub (Optional but Recommended)

```
DOCKER_USERNAME=your-dockerhub-username
DOCKER_PASSWORD=your-dockerhub-password-or-token
```

### Deployment Secrets (if using deployment workflows)

```
REACT_APP_API_URL=https://api.your-domain.com/api
SLACK_WEBHOOK=https://hooks.slack.com/services/YOUR/WEBHOOK/URL (optional)
```

### Cloud Provider Secrets (choose based on your deployment)

**AWS:**
```
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_REGION=us-east-1
```

**Azure:**
```
AZURE_CREDENTIALS=your-service-principal-json
```

**Google Cloud:**
```
GCP_PROJECT_ID=your-project-id
GCP_SA_KEY=your-service-account-key-json
```

## Workflow Details

### Backend CI Workflow

```yaml
Environment Variables:
- DOTNET_VERSION: '8.0.x'

Artifacts:
- backend-build (7 days retention)

Docker Images:
- ghcr.io/[owner]/todoapp/backend:latest
- [dockerhub]/todoapp-backend:latest
```

### Frontend CI Workflow

```yaml
Environment Variables:
- NODE_VERSION: '18'
- REACT_APP_API_URL: Configurable

Artifacts:
- frontend-build (7 days retention)

Docker Images:
- ghcr.io/[owner]/todoapp/frontend:latest
- [dockerhub]/todoapp-frontend:latest
```

### Integration Tests

The integration test workflow:
1. Builds both backend and frontend
2. Starts services with Docker Compose
3. Waits for services to be ready
4. Runs API and UI tests
5. Shows logs if tests fail
6. Cleans up containers

### Security Scanning

Security scanning includes:
- **Trivy**: Filesystem vulnerability scanning
- **Dependency Review**: Checks for vulnerable dependencies in PRs
- Results uploaded to GitHub Security tab

## Customization

### Changing Trigger Branches

Edit the workflow files to change trigger branches:

```yaml
on:
  push:
    branches: [ main, develop, your-branch ]
```

### Adjusting Test Coverage

Modify test commands in the workflow:

**Backend:**
```yaml
- name: Run tests
  run: dotnet test --collect:"XPlat Code Coverage" --settings coverlet.runsettings
```

**Frontend:**
```yaml
- name: Run tests
  run: npm test -- --coverage --coverageThreshold='{"global":{"lines":80}}'
```

### Custom Deployment Steps

Replace placeholder deployment steps in `ci-cd.yml`:

**Example: Deploy to Azure App Service**
```yaml
- name: Deploy to Azure
  uses: azure/webapps-deploy@v2
  with:
    app-name: your-app-name
    publish-profile: ${{ secrets.AZURE_WEBAPP_PUBLISH_PROFILE }}
    package: ./publish
```

**Example: Deploy to AWS Elastic Beanstalk**
```yaml
- name: Deploy to AWS
  uses: einaregilsson/beanstalk-deploy@v21
  with:
    aws_access_key: ${{ secrets.AWS_ACCESS_KEY_ID }}
    aws_secret_key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
    application_name: todoapp
    environment_name: todoapp-prod
```

### Adding Notifications

Add Slack notifications to any workflow:

```yaml
- name: Notify Slack
  uses: 8398a7/action-slack@v3
  with:
    status: ${{ job.status }}
    text: 'Build completed'
    webhook_url: ${{ secrets.SLACK_WEBHOOK }}
  if: always()
```

## Status Badges

Add these badges to your README.md:

```markdown
![Backend CI](https://github.com/your-username/TodoApp/workflows/Backend%20CI%2FCD/badge.svg)
![Frontend CI](https://github.com/your-username/TodoApp/workflows/Frontend%20CI%2FCD/badge.svg)
![Docker](https://github.com/your-username/TodoApp/workflows/Docker%20Publish/badge.svg)
```

## Troubleshooting

### Workflow Not Triggering

1. Check that Actions are enabled in repository settings
2. Verify the file path matches the trigger conditions
3. Ensure you have the correct branch name

### Docker Push Failing

1. Verify Docker Hub credentials are set correctly
2. Check that the repository name matches your Docker Hub username
3. Ensure you have write permissions to the registry

### Tests Failing in CI but Passing Locally

1. Check environment variables are set correctly
2. Verify Node/npm versions match between local and CI
3. Check for timezone or locale-specific issues
4. Review the full logs in the Actions tab

### Deployment Issues

1. Verify all required secrets are configured
2. Check deployment target is accessible
3. Review deployment logs for specific errors
4. Ensure service accounts have necessary permissions

## Best Practices

1. **Keep secrets secure**: Never commit secrets to the repository
2. **Use environments**: Separate staging and production configurations
3. **Review logs**: Check workflow logs regularly for issues
4. **Monitor performance**: Watch build times and optimize if needed
5. **Update dependencies**: Keep Actions and dependencies up to date
6. **Test locally**: Use `act` tool to test workflows locally
7. **Document changes**: Update this documentation when modifying workflows

## Additional Resources

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Docker Build Push Action](https://github.com/docker/build-push-action)
- [.NET Actions](https://github.com/actions/setup-dotnet)
- [Node Actions](https://github.com/actions/setup-node)

## Support

For issues with the workflows, please open an issue using the bug report template.
