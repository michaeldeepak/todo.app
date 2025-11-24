# Run MCP Browser Tests

This document provides instructions for running live tests using the MCP Docker browser tools.

## Prerequisites

1. Start the Todo application:
   ```bash
   cd C:\Users\msdee\RiderProjects\TodoApp
   docker-compose up
   ```

2. Wait for the application to be ready (both frontend and backend)

## Test Execution Steps

### Step 1: Navigate to Application
```
Action: browser_navigate
URL: http://localhost:3000
```

### Step 2: Take Initial Snapshot
```
Action: browser_snapshot
Purpose: Verify application loaded correctly
Expected: See main heading, input fields, and Add Todo button
```

### Step 3: Add First Todo
```
Action 1: browser_snapshot (to get element references)

Action 2: browser_type
Element: "title input field"
Ref: [from snapshot]
Text: "Complete Playwright Tests"

Action 3: browser_type
Element: "description textarea"
Ref: [from snapshot]
Text: "Create automated tests for the todo application"

Action 4: browser_click
Element: "Add Todo button"
Ref: [from snapshot]

Action 5: browser_wait_for
Time: 1 (wait for 1 second)
```

### Step 4: Verify First Todo Added
```
Action: browser_snapshot
Expected: See the new todo in the list with title and description
```

### Step 5: Add Second Todo
```
Action 1: browser_type
Element: "title input"
Ref: [from previous snapshot]
Text: "Test Toggle Functionality"

Action 2: browser_type
Element: "description textarea"
Ref: [from previous snapshot]
Text: "Verify checkbox works correctly"

Action 3: browser_click
Element: "Add Todo button"
Ref: [from previous snapshot]

Action 4: browser_wait_for
Time: 1
```

### Step 6: Add Third Todo
```
Action 1: browser_type
Element: "title input"
Ref: [from snapshot]
Text: "Test Delete Feature"

Action 2: browser_type
Element: "description textarea"
Ref: [from snapshot]
Text: "Ensure todos can be removed"

Action 3: browser_click
Element: "Add Todo button"
Ref: [from snapshot]

Action 4: browser_wait_for
Time: 1
```

### Step 7: Verify Multiple Todos
```
Action: browser_snapshot
Expected: 
- 3 todos visible in list
- Statistics showing "Total: 3"
- Statistics showing "Active: 3"
- Statistics showing "Completed: 0"
```

### Step 8: Toggle First Todo Complete
```
Action 1: browser_snapshot (to find checkbox)

Action 2: browser_click
Element: "first todo checkbox"
Ref: [checkbox ref from snapshot]

Action 3: browser_wait_for
Time: 1

Action 4: browser_snapshot
Expected:
- First todo has completed styling (strikethrough)
- Statistics: "Completed: 1", "Active: 2"
```

### Step 9: Toggle Back to Incomplete
```
Action 1: browser_click
Element: "first todo checkbox"
Ref: [same checkbox ref]

Action 2: browser_wait_for
Time: 1

Action 3: browser_snapshot
Expected:
- First todo back to normal styling
- Statistics: "Completed: 0", "Active: 3"
```

### Step 10: Complete Second Todo
```
Action 1: browser_snapshot

Action 2: browser_click
Element: "second todo checkbox"
Ref: [from snapshot]

Action 3: browser_wait_for
Time: 1

Action 4: browser_snapshot
Expected: Statistics show "Completed: 1", "Active: 2"
```

### Step 11: Delete Third Todo
```
Action 1: browser_snapshot

Action 2: browser_click
Element: "delete button for third todo"
Ref: [from snapshot]

Action 3: browser_wait_for
Time: 1

Action 4: browser_snapshot
Expected:
- Only 2 todos remain
- Statistics: "Total: 2", "Active: 1", "Completed: 1"
```

### Step 12: Delete All Remaining Todos
```
Action 1: browser_click
Element: "delete button"
Ref: [any remaining todo delete button]

Action 2: browser_wait_for
Time: 1

Action 3: browser_click
Element: "delete button"
Ref: [last todo delete button]

Action 4: browser_wait_for
Time: 1

Action 5: browser_snapshot
Expected:
- Empty state message visible
- "No todos yet. Add one to get started!"
- Statistics: "Total: 0"
```

### Step 13: Take Final Screenshot
```
Action: browser_take_screenshot
Filename: "test-complete.png"
Purpose: Document final state
```

### Step 14: Close Browser
```
Action: browser_close
```

## Expected Results Summary

After completing all steps:
- ✅ Application loads successfully
- ✅ Can add todos with title and description
- ✅ Can add multiple todos
- ✅ Statistics update correctly
- ✅ Can toggle todo completion
- ✅ Completed todos have visual indication
- ✅ Can delete todos
- ✅ Empty state displays when no todos
- ✅ All operations work smoothly

## Test Data

### Todos to Create:
1. Title: "Complete Playwright Tests"
   Description: "Create automated tests for the todo application"

2. Title: "Test Toggle Functionality"
   Description: "Verify checkbox works correctly"

3. Title: "Test Delete Feature"
   Description: "Ensure todos can be removed"

## Validation Points

At each snapshot, verify:
- ✅ No error messages displayed
- ✅ UI elements are visible and properly styled
- ✅ Statistics are accurate
- ✅ Todos display in correct order (newest first)
- ✅ All interactions are smooth and responsive

## Notes

- The application uses an in-memory database, so todos will reset when restarting
- Wait times may need adjustment based on system performance
- Element references from snapshots are temporary - get fresh refs for each interaction
- The browser tools require permission for certain actions
