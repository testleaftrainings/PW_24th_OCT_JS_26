import { faker } from '@faker-js/faker';
import { expect, test } from '@playwright/test';
import { LeadsPage, type LeadDetails } from '../pages/LeadsPage';
import { LoginPage } from '../pages/LoginPage';

test('create a lead with generated test data', async ({ page }) => {
  const username = process.env.LEAFTAPS_USERNAME ?? 'democsr';
  const password = process.env.LEAFTAPS_PASSWORD ?? 'crmsfa';
  const lead: LeadDetails = {
    companyName: `${faker.company.name()} ${faker.string.alphanumeric(6)}`,
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
  };

  // Sign in before entering the CRM lead workflow.
  await new LoginPage(page).login(username, password);
  await new LeadsPage(page).createLead(lead);

  await expect(page.getByRole('row').filter({ hasText: lead.companyName })).toBeVisible();
});
