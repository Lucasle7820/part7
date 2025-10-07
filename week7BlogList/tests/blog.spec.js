const { test, expect, beforeEach, describe } = require('@playwright/test');
const { loginWith, createBlog } = require('./test_helper');

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    // Reset database
    await request.post('http://localhost:3002/api/testing/reset');

    // Create default user
    await request.post('http://localhost:3002/api/users', {
      data: {
        name: 'Matti Luukkainen',
        username: 'mluukkai',
        password: 'salainen',
      },
    });

    // Go to app
    await page.goto('http://localhost:5173');
  });

  test('login form is shown', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'login' })).toBeVisible();
    await expect(page.getByLabel('password')).toBeVisible();
  });

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith({
        page,
        username: 'mluukkai',
        password: 'salainen',
      });
      await expect(page.getByText('Matti Luukkainen logged in')).toBeVisible();
    });

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith({
        page,
        username: 'mluukkai',
        password: 'wrong',
      });
      const errorDiv = page.locator('.error');
      await expect(errorDiv).toContainText('Wrong username or password');
      await expect(
        page.getByText('Matti Luukkainen logged in')
      ).not.toBeVisible();
    });
  });

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith({
        page,
        username: 'mluukkai',
        password: 'salainen',
      });
      await expect(page.getByText('Matti Luukkainen logged in')).toBeVisible();
    });

    test('a new blog can be created', async ({ page }) => {
      const title = 'helloLucas';
      const author = 'playwright';
      const url = 'www.playwright.com';

      await createBlog({ page, title, author, url });

      await expect(
        page.getByText(`A new blog "${title}" by ${author} added!`)
      ).toBeVisible();
      const blogItem = page.getByText(title).locator('..');
      await blogItem.getByRole('button', { name: 'view' }).click();
      await expect(page.getByText(title, { exact: true })).toBeVisible();
    });
  });
  describe('a blog can be liked and can be deleted by owner', () => {
    beforeEach(async ({ page }) => {
      await loginWith({
        page,
        username: 'mluukkai',
        password: 'salainen',
      });
      await expect(page.getByText('Matti Luukkainen logged in')).toBeVisible();

      const title = 'helloLucas';
      const author = 'playwright';
      const url = 'www.playwright.com';

      await createBlog({ page, title, author, url });
    });

    test('a blog can be liked', async ({ page }) => {
      await page.getByRole('button', { name: 'view' }).click();
      const blogItem = page.locator('[data-testid="blog-content"]');
      await blogItem.waitFor({ state: 'visible', timeout: 10000 });
      const likesParagraph = blogItem
        .locator('p')
        .filter({ hasText: 'Likes:' });
      const likeButton = likesParagraph.getByRole('button', { name: 'like' });
      await expect(likesParagraph).toContainText('Likes: 0');
      await likeButton.click();
      await expect(likesParagraph).toContainText('Likes: 1');
    });
    test('the user who created a blog can delete it', async ({ page }) => {
      await page.getByRole('button', { name: 'view' }).click();
      const blogItem = page.locator('[data-testid="blog-content"]');
      await blogItem.waitFor({ state: 'visible', timeout: 10000 });
      const deleteButton = blogItem.getByRole('button', { name: 'delete' });
      await expect(deleteButton).toBeVisible();

      page.once('dialog', async dialog => {
        expect(dialog.message()).toContain('Delete'); // optional check
        await dialog.accept(); // simulate user clicking "OK"
      });

      await deleteButton.click();
      await expect(
        blogItem.getByText('helloLucas', { exact: true })
      ).not.toBeVisible();
    });
    test('other users cannot see the delete button', async ({
      page,
      request,
    }) => {
      // Create another user
      await request.post('http://localhost:3002/api/users', {
        data: {
          name: 'Arto Hellas',
          username: 'arto',
          password: 'salainen',
        },
      });
      // Logout current user
      await page.getByRole('button', { name: 'logout' }).click();
      // Login as another user
      await loginWith({
        page,
        username: 'arto',
        password: 'salainen',
      });
      await expect(page.getByText('Arto Hellas logged in')).toBeVisible();

      // Try to find delete button
      await page.getByRole('button', { name: 'view' }).first().click();
      const blogItem = page.getByLabel('BlogContent').first();
      const deleteButton = blogItem.getByRole('button', { name: 'delete' });
      await expect(deleteButton).not.toBeVisible();
    });
  });
});
