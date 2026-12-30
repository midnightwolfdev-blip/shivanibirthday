const { test, expect } = require('@playwright/test');

test('birthday site login, bot, story and logout flows work', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  const password = page.locator('#password');
  const bot = page.locator('#flyingBot');
  await expect(password).toBeVisible();
  await page.waitForTimeout(450);
  const fieldBox = await password.boundingBox();
  const botBox = await bot.boundingBox();
  expect(botBox).not.toBeNull();
  expect(Math.abs((botBox.x + botBox.width / 2) - (fieldBox.x + fieldBox.width / 2))).toBeLessThan(18);
  expect(botBox.y + botBox.height).toBeLessThanOrEqual(fieldBox.y + 2);

  await password.fill('shivani');
  await expect(bot).toHaveClass(/bot-excited/);
  await password.press('Enter');
  await expect(page.locator('#main')).toBeVisible();

  await page.locator('#storyOpen').click();
  await expect(page.locator('#warningModal')).toHaveClass(/open/);
  await page.locator('#haanBatao').click();
  await expect(page.locator('#storyModal')).toHaveClass(/open/);
  await page.locator('#playStory').click();
  await expect(page.locator('#sceneCaption')).not.toHaveText('Every great story starts somewhere…');
  await page.waitForTimeout(800);
  await expect(page.locator('#sceneLocation')).toContainText('October 2022');
  await page.locator('#storyModal [data-close]').click();
  await expect(page.locator('#storyModal')).not.toHaveClass(/open/);

  await page.locator('#logoutButton').click();
  await expect(page.locator('#logoutModal')).toHaveClass(/open/);
  await expect(bot).toHaveClass(/bot-crying/);
  await page.locator('#stayButton').click();
  await expect(page.locator('#logoutFinalModal')).toHaveClass(/open/);
  await page.locator('#leaveButton').click();
  await expect(page.locator('#gate')).toBeVisible();
  await expect(page.locator('#main')).toBeHidden();
  expect(errors).toEqual([]);
});
