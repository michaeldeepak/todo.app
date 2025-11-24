# CI/CD Pipeline Flow Diagram

## 📊 Visual Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                         DEVELOPER WORKFLOW                           │
└─────────────────────────────────────────────────────────────────────┘
                                   │
                    ┌──────────────┴──────────────┐
                    │                             │
              git push                      git push (PR)
                    │                             │
                    ▼                             ▼
┌────────────────────────────────┐  ┌────────────────────────────────┐
│      PUSH TO MAIN/DEVELOP      │  │       PULL REQUEST OPENED       │
└────────────────────────────────┘  └────────────────────────────────┘
                    │                             │
         ┌──────────┴──────────┐                 │
         │                     │                 │
         ▼                     ▼                 ▼
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│  Backend CI/CD  │  │ Frontend CI/CD  │  │   PR Checks     │
├─────────────────┤  ├─────────────────┤  ├─────────────────┤
│ • Build         │  │ • Build         │  │ • Validate      │
│ • Test          │  │ • Test          │  │ • Label         │
│ • Code Quality  │  │ • Lint          │  │ • Build         │
│ • Docker Build  │  │ • Docker Build  │  │ • Test          │
└─────────────────┘  └─────────────────┘  └─────────────────┘
         │                     │                 │
         └──────────┬──────────┘                 │
                    │                            │
                    ▼                            │
         ┌──────────────────────┐               │
         │  Integration Tests   │               │
         ├──────────────────────┤               │
         │ • Docker Compose Up  │               │
         │ • Test Backend API   │               │
         │ • Test Frontend UI   │               │
         │ • Verify Integration │               │
         └──────────────────────┘               │
                    │                            │
         ┌──────────┴──────────┐                │
         │                     │                │
         ▼                     ▼                ▼
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│ Security Scan   │  │ Deploy Staging  │  │   PR Approved   │
├─────────────────┤  ├─────────────────┤  ├─────────────────┤
│ • Trivy Scan    │  │ • Build Images  │  │ • Merge Ready   │
│ • Dependencies  │  │ • Deploy        │  │ • All Checks ✓  │
│ • SARIF Upload  │  │ • Verify        │  └─────────────────┘
└─────────────────┘  └─────────────────┘           │
         │                     │                   │
         │                     ▼                   │
         │          ┌─────────────────┐            │
         │          │ Deploy Production│◄───────────┘
         │          ├─────────────────┤
         │          │ • Approval Req  │
         │          │ • Deploy        │
         │          │ • Create Release│
         │          └─────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│        AUTOMATED SCHEDULES          │
├─────────────────────────────────────┤
│ Weekly (Sunday):                    │
│ • Check backend dependencies        │
│ • Check frontend dependencies       │
│ • Create update PRs                 │
│                                     │
│ Daily (2 AM):                       │
│ • Delete old artifacts (7+ days)    │
│ • Clean caches                      │
│ • Remove old workflow runs (30+ days)│
└─────────────────────────────────────┘
```

## 🔄 Workflow Interactions

```
┌─────────────────────────────────────────────────────────────────────┐
│                        WORKFLOW DEPENDENCIES                         │
└─────────────────────────────────────────────────────────────────────┘

ci-cd.yml (Full Stack)
    │
    ├──► backend-ci.yml (Backend Pipeline)
    │       │
    │       ├──► Build & Test
    │       ├──► Code Quality
    │       └──► Docker Build
    │
    ├──► frontend-ci.yml (Frontend Pipeline)
    │       │
    │       ├──► Build & Test
    │       ├──► Code Quality
    │       └──► Docker Build
    │
    ├──► Integration Tests
    │       │
    │       └──► Docker Compose
    │
    ├──► Security Scan
    │
    ├──► Deploy Staging
    │
    └──► Deploy Production


pr-checks.yml (Pull Requests)
    │
    ├──► Detect Changed Files
    │
    ├──► Backend Checks (if backend changed)
    │
    ├──► Frontend Checks (if frontend changed)
    │
    ├──► Docker Checks (if Dockerfile changed)
    │
    └──► Auto Label


docker-publish.yml (Releases)
    │
    ├──► Build Backend Image
    │       │
    │       ├──► Multi-platform (amd64, arm64)
    │       ├──► Push to GHCR
    │       └──► Push to Docker Hub
    │
    ├──► Build Frontend Image
    │       │
    │       ├──► Multi-platform (amd64, arm64)
    │       ├──► Push to GHCR
    │       └──► Push to Docker Hub
    │
    └──► Verify Images
```

## 🎯 Trigger Events

```
┌─────────────────────────────────────────────────────────────────────┐
│                         TRIGGER MATRIX                               │
└─────────────────────────────────────────────────────────────────────┘

Event                │ Backend CI │ Frontend CI │ Full CI/CD │ PR Checks
─────────────────────┼────────────┼─────────────┼────────────┼──────────
Push to main         │     ✓      │      ✓      │     ✓      │    ✗
Push to develop      │     ✓      │      ✓      │     ✗      │    ✗
PR opened/sync       │     ✓*     │      ✓*     │     ✓      │    ✓
Release published    │     ✗      │      ✗      │     ✗      │    ✗
Tag pushed (v*)      │     ✗      │      ✗      │     ✗      │    ✗
Weekly schedule      │     ✗      │      ✗      │     ✗      │    ✗
Daily schedule       │     ✗      │      ✗      │     ✗      │    ✗
Manual dispatch      │     ✓      │      ✓      │     ✓      │    ✗

* Only if relevant files changed


Event                │ Docker Publish │ Dependency Update │ Cleanup
─────────────────────┼────────────────┼───────────────────┼─────────
Push to main         │       ✗        │         ✗         │    ✗
Push to develop      │       ✗        │         ✗         │    ✗
PR opened/sync       │       ✗        │         ✗         │    ✗
Release published    │       ✓        │         ✗         │    ✗
Tag pushed (v*)      │       ✓        │         ✗         │    ✗
Weekly schedule      │       ✗        │         ✓         │    ✗
Daily schedule       │       ✗        │         ✗         │    ✓
Manual dispatch      │       ✓        │         ✓         │    ✓
```

## 📦 Artifact Flow

```
┌─────────────────────────────────────────────────────────────────────┐
│                         ARTIFACT PIPELINE                            │
└─────────────────────────────────────────────────────────────────────┘

Source Code
    │
    ├──► Backend Build
    │       │
    │       ├──► backend-build artifact (7 days)
    │       └──► Backend Docker Image
    │               │
    │               ├──► ghcr.io/.../backend:latest
    │               ├──► ghcr.io/.../backend:sha-xxxxx
    │               └──► dockerhub/.../backend:latest
    │
    └──► Frontend Build
            │
            ├──► frontend-build artifact (7 days)
            └──► Frontend Docker Image
                    │
                    ├──► ghcr.io/.../frontend:latest
                    ├──► ghcr.io/.../frontend:sha-xxxxx
                    └──► dockerhub/.../frontend:latest
```

## 🔒 Security Pipeline

```
┌─────────────────────────────────────────────────────────────────────┐
│                        SECURITY CHECKS                               │
└─────────────────────────────────────────────────────────────────────┘

Every Push/PR
    │
    ├──► Code Quality Scan
    │       │
    │       ├──► .NET Format Check
    │       └──► ESLint
    │
    ├──► Dependency Scan
    │       │
    │       ├──► Dependabot Alerts
    │       └──► Dependency Review (PRs)
    │
    └──► Vulnerability Scan
            │
            ├──► Trivy Filesystem Scan
            ├──► Anchore Scan
            └──► SARIF Upload to Security Tab

Weekly
    │
    └──► Dependency Updates
            │
            ├──► Check Backend Packages
            ├──► Check Frontend Packages
            ├──► Check Docker Images
            ├──► Check GitHub Actions
            └──► Create Update PRs
```

## 🚀 Deployment Pipeline

```
┌─────────────────────────────────────────────────────────────────────┐
│                      DEPLOYMENT FLOW                                 │
└─────────────────────────────────────────────────────────────────────┘

Push to main
    │
    ├──► All Tests Pass
    │
    ├──► Integration Tests Pass
    │
    ├──► Security Scan Pass
    │
    └──► Deploy Staging
            │
            ├──► Build Images
            ├──► Deploy to Staging
            ├──► Verify Deployment
            ├──► Send Notification
            │
            └──► Deploy Production
                    │
                    ├──► Require Approval ⏸
                    ├──► Build Images
                    ├──► Deploy to Production
                    ├──► Verify Deployment
                    ├──► Create GitHub Release
                    └──► Send Notification
```

## 📊 Status Badge Flow

```
┌─────────────────────────────────────────────────────────────────────┐
│                        STATUS BADGES                                 │
└─────────────────────────────────────────────────────────────────────┘

README.md
    │
    ├──► Backend CI Badge
    │       └──► Shows: passing ✓ / failing ✗
    │
    ├──► Frontend CI Badge
    │       └──► Shows: passing ✓ / failing ✗
    │
    └──► Integration Tests Badge
            └──► Shows: passing ✓ / failing ✗
```

## 🔄 PR Lifecycle

```
┌─────────────────────────────────────────────────────────────────────┐
│                    PULL REQUEST LIFECYCLE                            │
└─────────────────────────────────────────────────────────────────────┘

1. PR Opened
    │
    ├──► PR Validation
    │       ├──► Check title format
    │       └──► Check for conflicts
    │
    ├──► Detect Changed Files
    │       ├──► Backend changes?
    │       ├──► Frontend changes?
    │       └──► Docker changes?
    │
    ├──► Run Component Tests
    │       ├──► Backend tests (if backend changed)
    │       ├──► Frontend tests (if frontend changed)
    │       └──► Docker tests (if Docker changed)
    │
    ├──► Auto Label PR
    │       ├──► Add "backend" label
    │       ├──► Add "frontend" label
    │       └──► Add "docker" label
    │
    └──► Comment Status
            └──► Build status
            └──► Test results

2. PR Updated
    │
    └──► Repeat all checks

3. PR Approved
    │
    └──► All checks must pass ✓

4. PR Merged
    │
    └──► Trigger main branch workflows
```

This visual documentation helps understand how all the workflows interact and when they're triggered!
