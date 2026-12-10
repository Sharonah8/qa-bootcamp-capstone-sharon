# Toolshop Release 2.4 â€” QA Capstone

**Feature:** Product Search, Filter and Sort
**Application:** Practice Software Testing â€” Toolshop
**Automation:** Playwright with TypeScript
**Browser:** Chromium

## Project Overview

This repository contains the QA test plan, automated tests and supporting evidence for the Toolshop Release 2.4 product discovery functionality.

The testing focuses on product-name search, category filtering, price filtering and sorting.

## Prerequisites

- Node.js
- Git
- Access to the Toolshop website and API

## Setup and Running Tests

Clone the repository and open its directory.

Before the first run, create your local environment file:

```powershell
Copy-Item .env.example .env
```

Run these three commands in PowerShell:

**1. Install project dependencies**

```powershell
npm install
```

**2. Install the Chromium browser**

```powershell
npx playwright install chromium
```

**3. Run the automated test suite**

```powershell
npm test
```

The `.env` file is excluded from Git. Do not commit it or expose any secrets it may contain.

## Automated Test Coverage

The submitted automated suite contains three test files:

| Test file | What it checks |
|---|---|
| `tests/TS01-full-name-search.spec.ts` | Searches for a full product name through the UI and verifies matching results. |
| `tests/TS01-product-search-api.spec.ts` | Calls the product search API and verifies the response and matching product names. |
| `tests/smoke.spec.ts` | Checks that the Toolshop home page loads successfully. |

**Automated scenario:** TS01 Full product name search (UI and API).

## Manual Test Coverage

The following scenarios were executed manually:

| Scenario | What was tested | Result |
|---|---|---|
| TS02 | Partial product name search | PASS |
| TS08 | Hammer category filtering | PASS |
| TS09 | Minimum and maximum price filtering ($30 to $50) | PASS |
| TS16 | Price sorting, low-to-high and high-to-low | PASS |

Screenshots and observations are recorded in `docs/test-plan.md`.

## Testing Not Completed

The following planned scenarios were not executed:

- TS03 to TS07: Case sensitivity, whitespace, special characters, no-match searches and clearing search.
- TS10 to TS15: Price boundaries, invalid price ranges, combined filters, clearing individual filters and name sorting.
- TS17 to TS21: Sorting across all results, UI/API comparison, empty filtered results, performance and equal-price sorting.

These scenarios remain outstanding and should not be interpreted as passed.

## Defects and Expected Failures

No confirmed product defects were established during this test cycle.

No tests in the submitted suite are marked as expected failures using `test.fixme()`.

An exploratory attempt to automate slider interaction was abandoned because the test was not completed. Its failure was not sufficient evidence to classify the slider as a product defect. The unfinished exploratory test was removed from the submitted suite.

The detailed assessment and testing limitations are documented in `docs/defects.md`.

## Project Structure

```text
.
.github/
workflows/
docs/
test-plan.md
defects.md
image*.png
pages/
ProductsPage.ts
tests/
smoke.spec.ts
TS01-full-name-search.spec.ts
TS01-product-search-api.spec.ts
playwright.config.ts
package.json
README.md
```

## Limitations

- Testing was performed against the live Toolshop website and API.
- The actual Release 2.4 release candidate was not independently verified.
- Only selected scenarios were completed within the available testing period.
- Mobile, accessibility, comprehensive performance and full security testing were outside this test cycle.
- The live product catalogue may change, affecting test data and results.

## Supporting Documentation

- `docs/test-plan.md` Test scope, risks, scenarios, execution results and evidence.
- `docs/defects.md` Defect assessment, confidence and remaining testing gaps.
- `pages/ProductsPage.ts` Page Object Model for UI testing.
