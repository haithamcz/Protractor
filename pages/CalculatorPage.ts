import { expect, type Locator, type Page } from '@playwright/test';

/** Operators as they appear in the calculator's drop-down. */
export type Operator = '+' | '-' | '*' | '/' | '%';

/**
 * Page object for https://www.way2automation.com/angularjs-protractor/calc/
 *
 * Playwright locators wait for elements automatically, so there are no explicit sleeps.
 */
export class CalculatorPage {
  readonly page: Page;
  readonly firstInput: Locator;
  readonly operatorSelect: Locator;
  readonly secondInput: Locator;
  readonly goButton: Locator;
  readonly result: Locator;
  readonly historyRows: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstInput = page.locator('input[ng-model="first"]');
    this.operatorSelect = page.locator('select[ng-model="operator"]');
    this.secondInput = page.locator('input[ng-model="second"]');
    this.goButton = page.getByRole('button', { name: 'Go!' });
    this.result = page.locator('form h2');
    this.historyRows = page.locator('table tbody tr');
  }

  async goto(): Promise<void> {
    await this.page.goto('/angularjs-protractor/calc/');
    await expect(this.goButton).toBeVisible();
  }

  /**
   * Enters both operands, picks the operator and presses Go!.
   * Resolves with the result once the "calculating" dots have been replaced by a value.
   */
  async calculate(first: string, operator: Operator, second: string): Promise<string> {
    await this.firstInput.fill(first);
    await this.operatorSelect.selectOption({ label: operator });
    await this.secondInput.fill(second);
    await this.goButton.click();

    // While calculating, the result shows a growing row of dots (". . . ").
    await expect(this.result).not.toHaveText(/^[.\s]*$/);
    return (await this.result.innerText()).trim();
  }

  /** Expression cell ("4 + 4") of a history row; row 0 is the newest calculation. */
  historyExpression(row: number): Locator {
    return this.historyRows.nth(row).locator('td').nth(1);
  }

  /** Result cell of a history row; row 0 is the newest calculation. */
  historyResult(row: number): Locator {
    return this.historyRows.nth(row).locator('td').nth(2);
  }
}
