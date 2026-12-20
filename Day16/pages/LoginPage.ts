import { expect, Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async login(username: string, password: string): Promise<void> {
    await this.page.goto('http://leaftaps.com/opentaps/control/main');
    await this.page.locator('#username').fill(username);
    await this.page.locator('#password').fill(password);
    await this.page.locator('.decorativeSubmit').click();

    await this.page.getByText('CRM/SFA', { exact: true }).click();
    await expect(this.page.getByRole('link', { name: 'Leads', exact: true })).toBeVisible();
  }
}
