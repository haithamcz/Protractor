import { expect, test } from '@playwright/test';
import { CalculatorPage, type Operator } from '../pages/CalculatorPage';

type Case = { first: string; operator: Operator; second: string; expected: string };

// Expected values were confirmed against the live app.
const arithmetic: Case[] = [
  { first: '4', operator: '+', second: '4', expected: '8' },
  { first: '10', operator: '-', second: '4', expected: '6' },
  { first: '6', operator: '*', second: '7', expected: '42' },
  { first: '8', operator: '/', second: '2', expected: '4' },
  { first: '7', operator: '%', second: '3', expected: '1' },
  { first: '1', operator: '/', second: '3', expected: '0.3333333333333333' },
];

test.describe('Calculator', () => {
  let calculator: CalculatorPage;

  test.beforeEach(async ({ page }) => {
    calculator = new CalculatorPage(page);
    await calculator.goto();
  });

  for (const { first, operator, second, expected } of arithmetic) {
    test(`${first} ${operator} ${second} = ${expected}`, async () => {
      await calculator.calculate(first, operator, second);
      await expect(calculator.result).toHaveText(expected);
    });
  }

  test('dividing by zero gives Infinity', async () => {
    await calculator.calculate('5', '/', '0');
    await expect(calculator.result).toHaveText('Infinity');
  });

  test('non-numeric input gives NaN', async () => {
    await calculator.calculate('a', '+', '1');
    await expect(calculator.result).toHaveText('NaN');
  });

  test('clears both inputs after calculating', async () => {
    await calculator.calculate('2', '+', '3');
    await expect(calculator.firstInput).toHaveValue('');
    await expect(calculator.secondInput).toHaveValue('');
  });

  test('history lists calculations newest first', async () => {
    await calculator.calculate('4', '+', '4');
    await calculator.calculate('6', '*', '7');

    await expect(calculator.historyRows).toHaveCount(2);
    await expect(calculator.historyExpression(0)).toHaveText(/6\s*\*\s*7/);
    await expect(calculator.historyResult(0)).toHaveText('42');
    await expect(calculator.historyExpression(1)).toHaveText(/4\s*\+\s*4/);
    await expect(calculator.historyResult(1)).toHaveText('8');
  });

  test('keeps decimal places in operands', async () => {
    test.fail(true, 'Known bug: calc.js parses operands with parseInt, so -3 + 1.5 gives -2');
    const result = await calculator.calculate('-3', '+', '1.5');
    expect(result).toBe('-1.5');
  });
});
