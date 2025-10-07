const loginWith = async ({ page, username, password }) => {
  await page.getByLabel('username').fill(username);
  await page.getByLabel('password').fill(password);
  await page.getByRole('button', { name: 'login' }).click();
};

const createBlog = async ({ page, title, author, url }) => {
  await page.getByRole('button', { name: 'create new blog' }).click(); // Match app’s button label
  await page.getByLabel('title').fill(title);
  await page.getByLabel('author').fill(author);
  await page.getByLabel('url').fill(url);
  await page.getByRole('button', { name: 'save' }).click();
  await page.waitForSelector('.notification.success', { state: 'visible' });
};
module.exports = { loginWith, createBlog };
