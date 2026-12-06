# Calculator end-to-end tests (Playwright + TypeScript)

[![Playwright tests](https://github.com/haithamcz/Protractor/actions/workflows/playwright.yml/badge.svg)](https://github.com/haithamcz/Protractor/actions/workflows/playwright.yml)

End-to-end tests for the [AngularJS calculator demo app](https://www.way2automation.com/angularjs-protractor/calc/),
run in Chromium, Firefox and WebKit.

This project started as a Protractor suite. Protractor reached end of life in 2023, so the tests were rewritten
in [Playwright](https://playwright.dev/), with the same page-object structure and broader coverage.

## What's tested

- All five operations (`+`, `-`, `*`, `/`, `%`), driven from a single data table
- Edge cases: division by zero (`Infinity`), non-numeric input (`NaN`), fractional division results
- The inputs are cleared after each calculation
- The history table lists calculations newest first
- A **known bug**: the app truncates decimal operands (`-3 + 1.5` gives `-2`) because it parses input with
  `parseInt`. The test is marked with `test.fail()`, so the suite stays green while the bug exists and flags it
  as soon as it's fixed.

## Tech stack

| Tool             | Version |
|------------------|---------|
| Playwright Test  | 1.65    |
| TypeScript       | 7.0     |
| Node.js          | 20+ (CI uses the current LTS) |

## Running the tests

```bash
npm install                 # first time only
npx playwright install      # downloads the browsers, first time only

npm test                    # all browsers, headless
npm run test:chromium       # Chromium only
npm run test:headed         # watch the browser while the tests run
npx playwright test --ui    # interactive UI mode
npm run report              # open the last HTML report
npm run typecheck           # TypeScript type check
```

## Project structure

```
pages/CalculatorPage.ts      page object: locators and the calculate() action
tests/calculator.spec.ts     test cases
playwright.config.ts         browsers, base URL, timeouts, retries and reporters
.github/workflows/           CI: type check and tests on every push and pull request, plus weekly
```

## Reports

Each run writes an HTML report to `playwright-report/`, with screenshots for failures and a trace for retried
tests. On GitHub Actions the report is uploaded as the `playwright-report` artifact.
