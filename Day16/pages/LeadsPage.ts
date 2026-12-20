import { Page } from '@playwright/test';

export interface LeadDetails {
  companyName: string;
  firstName: string;
  lastName: string;
  email: string;
}

export class LeadsPage {
  constructor(private readonly page: Page) {}

  async createLead(lead: LeadDetails): Promise<void> {
    await this.page.getByRole('link', { name: 'Leads', exact: true }).click();
    await this.page.getByRole('link', { name: 'Create Lead', exact: true }).click();

    await this.page.locator('#createLeadForm_companyName').fill(lead.companyName);
    await this.page.locator('#createLeadForm_firstName').fill(lead.firstName);
    await this.page.locator('#createLeadForm_lastName').fill(lead.lastName);
    await this.page.locator('#createLeadForm_primaryEmail').fill(lead.email);
    await this.page.locator('input[type="submit"][value="Create Lead"]').click();
  }
}
