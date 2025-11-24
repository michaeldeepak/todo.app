# Todo Application Testing Guide

## Overview

This directory contains automated tests for the Todo Application using Playwright.

## Test Structure

```
tests/
├── package.json              # Test dependencies
├── playwright.config.js      # Playwright configuration
├── e2e/
│   └── todo.spec.js         # Main test suite
├── mcp-test-template.js     # MCP browser test template
└── README.md                # This file
```

## Prerequisites

1. **Application Running**: Make sure the Todo app is running
   ```bash
   cd C:\Users\msdee\RiderProjects\TodoApp
   docker-compose up
   ```

2. **Install Dependencies**:
   ```bash
   cd tests
   npm install
   npx playwright install
   ```

## Running Tests

### Standard Playwright Tests

```bash
# Run all tests
npm test

# Run with UI mode (interactive)
npm run test:ui

# Run in headed mode (see browser)
npm run test:headed

# Debug mode
npm run test:debug

# View test report
npm run report
```

### Test Coverage

The test suite covers:

1. ✅ **Application Loading**
   - Verify page title
   - Check main heading

2. ✅ **Adding Todos**
   - Add single todo with title and description
   - Add multiple todos
   - Add todo without description
   - Clear input fields after adding

3. ✅ **Todo Completion**
   - Toggle todo completion status
   - Verify visual changes
   - Verify statistics update

4. ✅ **Deleting Todos**
   - Delete individual todos
   - Verify removal from list
   - Check empty state

5. ✅ **Statistics**
   - Total count
   - Active count
   - Completed count
   - Real-time updates

6. ✅ **UI/UX**
   - Empty state display
   - Timestamp display
   - Todo ordering (newest first)
   - Multiple operations

## Test Scenarios

### Test 1: Load Application
```javascript
- Navigate to http://localhost:3000
- Verify page title contains "Todo App"
- Verify heading "Todo Application" is visible
```

### Test 2: Add Single Todo
```javascript
- Fill in title: "Test Todo Item"
- Fill in description: "This is a test description"
- Click "Add Todo" button
- Verify todo appears in list
- Verify title and description are correct
```

### Test 3: Add Multiple Todos
```javascript
- Add 3 different todos
- Verify all 3 appear in the list
- Verify statistics show "Total: 3"
- Verify "Active: 3" and "Completed: 0"
```

### Test 4: Toggle Completion
```javascript
- Add a todo
- Click checkbox to mark complete
- Verify todo has "completed" class
- Verify statistics update
- Uncheck to mark incomplete
- Verify statistics update again
```

### Test 5: Delete Todo
```javascript
- Add a todo
- Click delete button (trash icon)
- Verify todo removed from list
- Verify statistics update
- Verify empty state if no todos remain
```

### Test 6: Complex Workflow
```javascript
- Add 3 todos
- Complete first todo
- Delete last todo
- Verify statistics: Total: 2, Active: 1, Completed: 1
```

## Using MCP Docker Browser for Testing

The MCP Docker browser tools can be used for interactive testing. Here's the workflow:

1. **Navigate to Application**
   ```javascript
   browser_navigate({ url: "http://localhost:3000" })
   ```

2. **Take Snapshot**
   ```javascript
   browser_snapshot()
   ```

3. **Add Todo**
   ```javascript
   // Fill title
   browser_type({
     element: "title input",
     ref: "[input field ref]",
     text: "My Test Todo"
   })
   
   // Fill description
   browser_type({
     element: "description textarea",
     ref: "[textarea field ref]",
     text: "Test description"
   })
   
   // Click Add button
   browser_click({
     element: "Add Todo button",
     ref: "[button ref]"
   })
   ```

4. **Verify Results**
   ```javascript
   browser_snapshot()
   // Check for todo in the list
   ```

## CI/CD Integration

### GitHub Actions Example
```yaml
name: E2E Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - name: Install dependencies
        run: |
          cd tests
          npm ci
          npx playwright install --with-deps
      - name: Start application
        run: docker-compose up -d
      - name: Run tests
        run: cd tests && npm test
      - name: Upload report
        if: always()
        uses: actions/upload-artifact@v3
        with:
          name: playwright-report
          path: tests/playwright-report/
```

## Troubleshooting

### Application Not Running
```bash
# Check if containers are running
docker ps

# Start the application
cd C:\Users\msdee\RiderProjects\TodoApp
docker-compose up
```

### Port Conflicts
If port 3000 or 5000 is in use:
```bash
# Stop the application
docker-compose down

# Edit docker-compose.yml to use different ports
# Then start again
docker-compose up
```

### Browser Not Installed
```bash
# Install Playwright browsers
npx playwright install
```

### Tests Failing
```bash
# Run in debug mode to see what's happening
npm run test:debug

# Run in headed mode to watch the browser
npm run test:headed

# Check application logs
docker-compose logs
```

## Writing New Tests

### Example Test Structure
```javascript
import { test, expect } from '@playwright/test';

test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should do something', async ({ page }) => {
    // Arrange
    const inputField = page.locator('input');
    
    // Act
    await inputField.fill('test value');
    await page.click('button');
    
    // Assert
    await expect(page.locator('.result')).toContainText('expected');
  });
});
```

## Best Practices

1. **Use data-testid attributes** for stable selectors
2. **Wait for network idle** before assertions
3. **Use explicit waits** instead of timeouts when possible
4. **Keep tests independent** - each test should work in isolation
5. **Clean up after tests** - reset state if needed
6. **Use descriptive test names** - explain what's being tested
7. **Group related tests** using describe blocks
8. **Take screenshots on failure** - configured by default

## Test Reports

After running tests, view the HTML report:
```bash
npm run report
```

The report includes:
- Test results summary
- Execution time
- Screenshots on failure
- Traces for debugging
- Video recordings (if enabled)

## Continuous Improvement

### Add More Tests For:
- [ ] Form validation
- [ ] Error handling
- [ ] Network error scenarios
- [ ] Accessibility testing
- [ ] Performance testing
- [ ] Mobile responsive testing
- [ ] Cross-browser testing

## Resources

- [Playwright Documentation](https://playwright.dev)
- [Testing Best Practices](https://playwright.dev/docs/best-practices)
- [MCP Browser Tools](https://github.com/executeautomation/mcp-playwright)

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review Playwright documentation
3. Check application logs with `docker-compose logs`
