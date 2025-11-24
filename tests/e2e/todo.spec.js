import { test, expect } from '@playwright/test';

test.describe('Todo Application', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should load the application', async ({ page }) => {
    await expect(page).toHaveTitle(/Todo App/);
    await expect(page.locator('h1')).toContainText('Todo Application');
  });

  test('should add a new todo', async ({ page }) => {
    const todoTitle = 'Test Todo Item';
    const todoDescription = 'This is a test description';

    // Fill in the form
    await page.fill('input[placeholder="What needs to be done?"]', todoTitle);
    await page.fill('textarea[placeholder="Add a description (optional)"]', todoDescription);
    
    // Submit the form
    await page.click('button:has-text("Add Todo")');
    
    // Wait for the todo to appear
    await page.waitForTimeout(500);
    
    // Verify the todo was added
    await expect(page.locator('.todo-item')).toHaveCount(1);
    await expect(page.locator('.todo-text h3')).toContainText(todoTitle);
    await expect(page.locator('.todo-text p').first()).toContainText(todoDescription);
  });

  test('should add multiple todos', async ({ page }) => {
    const todos = [
      { title: 'First Todo', description: 'First description' },
      { title: 'Second Todo', description: 'Second description' },
      { title: 'Third Todo', description: 'Third description' },
    ];

    for (const todo of todos) {
      await page.fill('input[placeholder="What needs to be done?"]', todo.title);
      await page.fill('textarea[placeholder="Add a description (optional)"]', todo.description);
      await page.click('button:has-text("Add Todo")');
      await page.waitForTimeout(300);
    }

    // Verify all todos were added
    await expect(page.locator('.todo-item')).toHaveCount(3);
    
    // Verify statistics
    await expect(page.locator('.stats')).toContainText('Total: 3');
    await expect(page.locator('.stats')).toContainText('Active: 3');
    await expect(page.locator('.stats')).toContainText('Completed: 0');
  });

  test('should add todo without description', async ({ page }) => {
    const todoTitle = 'Todo without description';

    await page.fill('input[placeholder="What needs to be done?"]', todoTitle);
    await page.click('button:has-text("Add Todo")');
    await page.waitForTimeout(500);

    await expect(page.locator('.todo-item')).toHaveCount(1);
    await expect(page.locator('.todo-text h3')).toContainText(todoTitle);
  });

  test('should toggle todo completion', async ({ page }) => {
    // Add a todo
    await page.fill('input[placeholder="What needs to be done?"]', 'Toggle Test Todo');
    await page.click('button:has-text("Add Todo")');
    await page.waitForTimeout(500);

    // Toggle completion
    const checkbox = page.locator('.todo-checkbox').first();
    await checkbox.check();
    await page.waitForTimeout(300);

    // Verify todo is marked as completed
    await expect(page.locator('.todo-item').first()).toHaveClass(/completed/);
    await expect(page.locator('.stats')).toContainText('Completed: 1');
    await expect(page.locator('.stats')).toContainText('Active: 0');

    // Toggle back
    await checkbox.uncheck();
    await page.waitForTimeout(300);

    // Verify todo is marked as active
    await expect(page.locator('.stats')).toContainText('Completed: 0');
    await expect(page.locator('.stats')).toContainText('Active: 1');
  });

  test('should delete a todo', async ({ page }) => {
    // Add a todo
    await page.fill('input[placeholder="What needs to be done?"]', 'Todo to Delete');
    await page.click('button:has-text("Add Todo")');
    await page.waitForTimeout(500);

    // Verify todo exists
    await expect(page.locator('.todo-item')).toHaveCount(1);

    // Delete the todo
    await page.click('.btn-delete');
    await page.waitForTimeout(500);

    // Verify todo was deleted
    await expect(page.locator('.todo-item')).toHaveCount(0);
    await expect(page.locator('.empty-state')).toBeVisible();
    await expect(page.locator('.stats')).toContainText('Total: 0');
  });

  test('should handle multiple operations', async ({ page }) => {
    // Add multiple todos
    await page.fill('input[placeholder="What needs to be done?"]', 'First Task');
    await page.click('button:has-text("Add Todo")');
    await page.waitForTimeout(300);

    await page.fill('input[placeholder="What needs to be done?"]', 'Second Task');
    await page.click('button:has-text("Add Todo")');
    await page.waitForTimeout(300);

    await page.fill('input[placeholder="What needs to be done?"]', 'Third Task');
    await page.click('button:has-text("Add Todo")');
    await page.waitForTimeout(300);

    // Complete the first todo
    await page.locator('.todo-checkbox').first().check();
    await page.waitForTimeout(300);

    // Verify statistics
    await expect(page.locator('.stats')).toContainText('Total: 3');
    await expect(page.locator('.stats')).toContainText('Active: 2');
    await expect(page.locator('.stats')).toContainText('Completed: 1');

    // Delete the last todo
    await page.locator('.btn-delete').last().click();
    await page.waitForTimeout(300);

    // Verify updated statistics
    await expect(page.locator('.stats')).toContainText('Total: 2');
    await expect(page.locator('.stats')).toContainText('Active: 1');
  });

  test('should display empty state when no todos', async ({ page }) => {
    await expect(page.locator('.empty-state')).toBeVisible();
    await expect(page.locator('.empty-state')).toContainText('No todos yet');
  });

  test('should clear input fields after adding todo', async ({ page }) => {
    await page.fill('input[placeholder="What needs to be done?"]', 'Test Todo');
    await page.fill('textarea[placeholder="Add a description (optional)"]', 'Test Description');
    await page.click('button:has-text("Add Todo")');
    await page.waitForTimeout(500);

    // Verify fields are cleared
    await expect(page.locator('input[placeholder="What needs to be done?"]')).toHaveValue('');
    await expect(page.locator('textarea[placeholder="Add a description (optional)"]')).toHaveValue('');
  });

  test('should show todo creation timestamp', async ({ page }) => {
    await page.fill('input[placeholder="What needs to be done?"]', 'Timestamped Todo');
    await page.click('button:has-text("Add Todo")');
    await page.waitForTimeout(500);

    // Verify timestamp is displayed
    await expect(page.locator('.todo-date')).toBeVisible();
    await expect(page.locator('.todo-date')).toContainText('Created:');
  });

  test('should maintain todo order (newest first)', async ({ page }) => {
    await page.fill('input[placeholder="What needs to be done?"]', 'First Todo');
    await page.click('button:has-text("Add Todo")');
    await page.waitForTimeout(300);

    await page.fill('input[placeholder="What needs to be done?"]', 'Second Todo');
    await page.click('button:has-text("Add Todo")');
    await page.waitForTimeout(300);

    // Verify order (newest first)
    const todos = await page.locator('.todo-text h3').allTextContents();
    expect(todos[0]).toBe('Second Todo');
    expect(todos[1]).toBe('First Todo');
  });
});
