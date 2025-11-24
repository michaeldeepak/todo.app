import { test, expect } from '@playwright/test';

test.describe('Advanced Todo Application Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should handle rapid todo creation', async ({ page }) => {
    const todos = Array.from({ length: 10 }, (_, i) => ({
      title: `Rapid Todo ${i + 1}`,
      description: `Description for todo ${i + 1}`
    }));

    for (const todo of todos) {
      await page.fill('input[placeholder="What needs to be done?"]', todo.title);
      await page.fill('textarea[placeholder="Add a description (optional)"]', todo.description);
      await page.click('button:has-text("Add Todo")');
      await page.waitForTimeout(100);
    }

    await expect(page.locator('.todo-item')).toHaveCount(10);
    await expect(page.locator('.stats')).toContainText('Total: 10');
  });

  test('should handle long text in title and description', async ({ page }) => {
    const longTitle = 'A'.repeat(200);
    const longDescription = 'B'.repeat(1000);

    await page.fill('input[placeholder="What needs to be done?"]', longTitle);
    await page.fill('textarea[placeholder="Add a description (optional)"]', longDescription);
    await page.click('button:has-text("Add Todo")');
    await page.waitForTimeout(500);

    await expect(page.locator('.todo-text h3').first()).toContainText(longTitle.substring(0, 50));
    await expect(page.locator('.todo-item')).toHaveCount(1);
  });

  test('should handle special characters in todo', async ({ page }) => {
    const specialTitle = 'Test <script>alert("xss")</script> & "quotes" \'apostrophe\'';
    const specialDesc = 'Special chars: @#$%^&*()_+-=[]{}|;:,.<>?/~`';

    await page.fill('input[placeholder="What needs to be done?"]', specialTitle);
    await page.fill('textarea[placeholder="Add a description (optional)"]', specialDesc);
    await page.click('button:has-text("Add Todo")');
    await page.waitForTimeout(500);

    const titleElement = page.locator('.todo-text h3').first();
    await expect(titleElement).toBeVisible();
  });

  test('should maintain state after multiple operations', async ({ page }) => {
    // Add 5 todos
    for (let i = 1; i <= 5; i++) {
      await page.fill('input[placeholder="What needs to be done?"]', `Todo ${i}`);
      await page.click('button:has-text("Add Todo")');
      await page.waitForTimeout(200);
    }

    // Complete todos 1, 3, 5
    const checkboxes = page.locator('.todo-checkbox');
    await checkboxes.nth(0).check();
    await page.waitForTimeout(200);
    await checkboxes.nth(2).check();
    await page.waitForTimeout(200);
    await checkboxes.nth(4).check();
    await page.waitForTimeout(200);

    // Delete todo 2 and 4
    const deleteButtons = page.locator('.btn-delete');
    await deleteButtons.nth(1).click();
    await page.waitForTimeout(300);
    await deleteButtons.nth(2).click();
    await page.waitForTimeout(300);

    // Verify final state
    await expect(page.locator('.todo-item')).toHaveCount(3);
    await expect(page.locator('.stats')).toContainText('Total: 3');
    await expect(page.locator('.stats')).toContainText('Completed: 2');
    await expect(page.locator('.stats')).toContainText('Active: 1');
  });

  test('should handle empty form submission', async ({ page }) => {
    const initialCount = await page.locator('.todo-item').count();
    
    await page.click('button:has-text("Add Todo")');
    await page.waitForTimeout(500);

    // Should not add empty todo
    const currentCount = await page.locator('.todo-item').count();
    expect(currentCount).toBe(initialCount);
  });

  test('should handle rapid toggle operations', async ({ page }) => {
    await page.fill('input[placeholder="What needs to be done?"]', 'Toggle Test');
    await page.click('button:has-text("Add Todo")');
    await page.waitForTimeout(500);

    const checkbox = page.locator('.todo-checkbox').first();
    
    // Toggle 5 times rapidly
    for (let i = 0; i < 5; i++) {
      await checkbox.click();
      await page.waitForTimeout(100);
    }

    // Should end up checked
    await expect(checkbox).toBeChecked();
  });

  test('should show correct timestamp format', async ({ page }) => {
    await page.fill('input[placeholder="What needs to be done?"]', 'Timestamp Test');
    await page.click('button:has-text("Add Todo")');
    await page.waitForTimeout(500);

    const timestamp = await page.locator('.todo-date').first().textContent();
    expect(timestamp).toMatch(/Created: \d+\/\d+\/\d+/);
  });

  test('should handle browser refresh', async ({ page }) => {
    // Add todos
    await page.fill('input[placeholder="What needs to be done?"]', 'Before Refresh');
    await page.click('button:has-text("Add Todo")');
    await page.waitForTimeout(500);

    await page.reload();
    await page.waitForLoadState('networkidle');

    // Note: With in-memory database, todos will be lost
    // This is expected behavior
    const isEmpty = await page.locator('.empty-state').isVisible();
    expect(isEmpty).toBe(true);
  });

  test('should have responsive design elements', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 }); // iPhone size
    
    await expect(page.locator('.header h1')).toBeVisible();
    await expect(page.locator('.todo-form')).toBeVisible();
    
    // Add a todo on mobile
    await page.fill('input[placeholder="What needs to be done?"]', 'Mobile Test');
    await page.click('button:has-text("Add Todo")');
    await page.waitForTimeout(500);

    await expect(page.locator('.todo-item')).toHaveCount(1);
  });

  test('should handle concurrent delete operations', async ({ page }) => {
    // Add 3 todos
    for (let i = 1; i <= 3; i++) {
      await page.fill('input[placeholder="What needs to be done?"]', `Todo ${i}`);
      await page.click('button:has-text("Add Todo")');
      await page.waitForTimeout(200);
    }

    // Try to delete all quickly
    const deleteButtons = page.locator('.btn-delete');
    await deleteButtons.nth(0).click();
    await deleteButtons.nth(0).click();
    await deleteButtons.nth(0).click();
    await page.waitForTimeout(1000);

    // All should be deleted
    await expect(page.locator('.empty-state')).toBeVisible();
    await expect(page.locator('.stats')).toContainText('Total: 0');
  });

  test('should display correct completed visual state', async ({ page }) => {
    await page.fill('input[placeholder="What needs to be done?"]', 'Visual Test');
    await page.click('button:has-text("Add Todo")');
    await page.waitForTimeout(500);

    const todoItem = page.locator('.todo-item').first();
    const checkbox = page.locator('.todo-checkbox').first();

    // Check initial state
    await expect(todoItem).not.toHaveClass(/completed/);

    // Complete the todo
    await checkbox.check();
    await page.waitForTimeout(300);

    // Verify completed state
    await expect(todoItem).toHaveClass(/completed/);
    
    // Verify text has strikethrough (via CSS)
    const title = page.locator('.todo-text h3').first();
    const textDecoration = await title.evaluate(el => 
      window.getComputedStyle(el).textDecoration
    );
    expect(textDecoration).toContain('line-through');
  });

  test('should maintain todo order consistency', async ({ page }) => {
    const todos = ['First', 'Second', 'Third', 'Fourth', 'Fifth'];
    
    for (const todo of todos) {
      await page.fill('input[placeholder="What needs to be done?"]', todo);
      await page.click('button:has-text("Add Todo")');
      await page.waitForTimeout(200);
    }

    const titles = await page.locator('.todo-text h3').allTextContents();
    
    // Should be in reverse order (newest first)
    expect(titles[0]).toBe('Fifth');
    expect(titles[4]).toBe('First');
  });

  test('should handle mixed operations workflow', async ({ page }) => {
    // Create initial todos
    const initialTodos = ['Buy groceries', 'Walk the dog', 'Finish report'];
    for (const todo of initialTodos) {
      await page.fill('input[placeholder="What needs to be done?"]', todo);
      await page.click('button:has-text("Add Todo")');
      await page.waitForTimeout(200);
    }

    // Complete first todo
    await page.locator('.todo-checkbox').nth(0).check();
    await page.waitForTimeout(200);

    // Add another todo
    await page.fill('input[placeholder="What needs to be done?"]', 'Call dentist');
    await page.click('button:has-text("Add Todo")');
    await page.waitForTimeout(200);

    // Complete last todo
    await page.locator('.todo-checkbox').nth(3).check();
    await page.waitForTimeout(200);

    // Delete middle todo
    await page.locator('.btn-delete').nth(1).click();
    await page.waitForTimeout(300);

    // Verify final state
    await expect(page.locator('.todo-item')).toHaveCount(3);
    await expect(page.locator('.stats')).toContainText('Total: 3');
    await expect(page.locator('.stats')).toContainText('Completed: 2');
    await expect(page.locator('.stats')).toContainText('Active: 1');
  });

  test('should have accessible keyboard navigation', async ({ page }) => {
    // Navigate to title input
    await page.keyboard.press('Tab');
    await page.keyboard.type('Keyboard Test');
    
    // Navigate to description
    await page.keyboard.press('Tab');
    await page.keyboard.type('Testing keyboard navigation');
    
    // Navigate to and click Add button
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    
    await page.waitForTimeout(500);

    await expect(page.locator('.todo-item')).toHaveCount(1);
  });
});
