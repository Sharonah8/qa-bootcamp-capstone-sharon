# Toolshop Release 2.4 — Test Plan

**Prepared by:** QA
**Feature:** Product Search, Filter and Sort
**Application:** Practice Software Testing — Toolshop
**Test environment:** Live Toolshop website and API
**Automation tool:** TypeScript with Playwright
**Browser:** Chromium

## 1. Scope

The objective is to assess whether Toolshop Release 2.4 allows shoppers to find products accurately and efficiently through product-name search, category filtering, price filtering and sorting.

Testing will cover both the user interface and API, with automated tests for selected high-priority scenarios.

The following features and behaviours are in scope:

- Search products using full and partial product names.
- Verify search behaviour for terms with no matching products.
- Verify case-insensitive search.
- Clear search and restore the product listing.
- Filter products by category.
- Filter products by minimum and maximum price.
- Verify minimum and maximum price boundaries.
- Combine search, category and price filters.
- Verify that clearing one filter preserves other active filters.
- Sort products by name in ascending and descending order.
- Sort products by price in ascending and descending order.
- Verify empty-result messages.
- Compare selected UI results with API responses.
- Observe and measure search, filtering and sorting response times.

## 2. Exclusions

The following areas are excluded from this test cycle:

- **User registration and authentication:** Not part of the requested Release 2.4 functionality.
- **Shopping cart and checkout:** Outside the product discovery feature.
- **Payment processing:** Not relevant to search, filtering or sorting.
- **Product creation, editing and deletion:** Product administration is outside the release scope.
- **Full load and stress testing:** The available three-day testing period and live environment are not suitable for comprehensive performance testing.
- **Full security penetration testing:** Security testing is not the primary objective of this exercise.
- **Comprehensive cross-browser and mobile-device testing:** Chromium will be prioritised within the available time.
- **CO2 Rating sorting as a mandatory release requirement:** Pending confirmation from the product owner.

## 3. Assumptions

The following assumptions will guide testing where the requirements are unclear:

1. Product-name search supports partial matches, not only exact matches.
2. Search is case-insensitive.
3. Leading and trailing spaces in search terms are ignored.
4. Selecting a category displays only products belonging to that category.
5. Multiple active filters are applied together, and every displayed product must satisfy all selected conditions.
6. Minimum and maximum price boundaries are inclusive.
7. A minimum price greater than the maximum price should be rejected or return no matching products without producing an application error.
8. Clearing one filter should preserve other active filters.
9. Name and price sorting should support both ascending and descending order.
10. Products with equal names or prices should not cause inconsistent results or application errors. Tie-breaking behaviour requires clarification.
11. Search and filtering should provide clear feedback when no products match.
12. CO2 Rating sorting is not mandatory unless confirmed by the product owner.
13. The performance target will be confirmed with the product owner before a performance pass/fail decision is made.

These assumptions will be reviewed against the product owner's answers on Thursday. Any changes will be documented in the test plan.

## 4. Risks

The following are initial QA risk assessments based on the feature requirements and potential customer impact. Likelihood and impact ratings are estimates, not measured defect rates.

| Rank | Risk | Likelihood | Impact | Test response |
|---|---|---|---|---|
| 1 | Search returns incorrect or irrelevant products. | Medium | High | Test full, partial, case-insensitive and no-match searches. |
| 2 | Combined filters return products that do not satisfy all selected conditions. | Medium | High | Test search, category and price filters individually and together. |
| 3 | Price filtering mishandles minimum or maximum boundaries. | Medium | High | Test products at, below and above the selected price limits. |
| 4 | Sorting displays products in the wrong order. | Medium | Medium | Verify ascending and descending name and price sorting. |
| 5 | Search and filtering are too slow for a good shopping experience. | Medium | High | Measure response times and compare them with the agreed target. |
| 6 | Clearing one filter unintentionally removes other active filters. | Medium | Medium | Apply multiple filters, clear one and verify the remaining restrictions. |
| 7 | Empty-result states provide unclear or misleading feedback. | Medium | Medium | Search and filter using criteria that return no products. |
| 8 | Changes in the product catalogue make tests unreliable. | Medium | Medium | Select test data dynamically and avoid fixed product IDs or catalogue counts. |

## 5. Scenarios

The following scenarios are prioritised according to the risks above. Expected-result sources are the product brief, API documentation, product owner clarification or explicitly stated assumptions. Observed behaviour in the current application is useful exploration evidence but is not treated as a requirement source.

| ID | Scenario | Steps | Expected result | Expected-result source | Type | Automate? |
|---|---|---|---|---|---|---|
| TS01 | Search using a full product name | 1. Open the product listing. 2. Enter a valid full product name. 3. Submit or apply the search. | The matching product is displayed, and unrelated products are excluded. | Product brief; assumption 1, subject to PO confirmation. | UI + API | Yes |
| TS02 | Search using a partial product name | 1. Enter part of a valid product name. 2. Apply the search. 3. Inspect the returned products. | Products matching the partial search term are displayed. | Assumption 1; product owner confirmation pending. | UI + API | Yes |
| TS03 | Search using different letter cases | 1. Search using a product name in lowercase. 2. Repeat using uppercase or mixed case. 3. Compare the results. | Search returns equivalent matching products regardless of letter case. | Assumption 2; product owner confirmation pending. | UI + API | Yes |
| TS04 | Search using leading and trailing spaces | 1. Enter a valid product name with spaces before and after it. 2. Apply the search. | The search handles surrounding spaces without incorrectly excluding matching products. | Assumption 3; product owner confirmation pending. | UI + API | Yes |
| TS05 | Search using a term with no matching products | 1. Enter a search term that does not match any product. 2. Apply the search. | No products are displayed, and a clear empty-result message is provided. | Assumption 11; product owner confirmation pending. | UI + API | Yes |
| TS06 | Clear an active search | 1. Search for a product. 2. Clear the search term or use the clear control. | The search restriction is removed and the product listing is restored. | Assumption 8; product owner confirmation pending. | UI | Yes |
| TS07 | Filter products by category | 1. Open the category filter. 2. Select a category. 3. Inspect the displayed products. | Every displayed product belongs to the selected category. | Product brief; assumption 4. | UI + API | Yes |
| TS08 | Apply a minimum and maximum price range | 1. Set a minimum price. 2. Set a maximum price. 3. Apply the filter. 4. Inspect product prices. | All displayed products have prices within the selected range. | Product brief; assumption 6, subject to PO confirmation. | UI + API | Yes |
| TS09 | Verify minimum and maximum price boundaries | 1. Identify products priced exactly at the minimum and maximum values. 2. Apply the corresponding price range. 3. Inspect the results. | Products priced exactly at either boundary are included. Products outside the range are excluded. | Assumption 6; product owner confirmation pending. | UI + API | Yes |
| TS10 | Apply an invalid price range | 1. Set a minimum price higher than the maximum price. 2. Apply the filter. | The application rejects the invalid range or displays no matching products without crashing or returning misleading results. | Assumption 7; product owner confirmation pending. | UI + API | Yes |
| TS11 | Combine search and category filtering | 1. Enter a valid product search term. 2. Select a category. 3. Inspect the results. | Every displayed product matches the search term and belongs to the selected category. | Assumption 5; product owner confirmation pending. | UI + API | Yes |
| TS12 | Combine search, category and price filtering | 1. Enter a search term. 2. Select a category. 3. Set a price range. 4. Inspect every returned product. | Every displayed product satisfies the search, category and price conditions simultaneously. | Assumption 5; product owner confirmation pending. | UI + API | Yes |
| TS13 | Clear one filter while retaining others | 1. Apply a search term, category and price range. 2. Clear only the category filter. 3. Inspect the results. | The category restriction is removed while the search and price restrictions remain active. | Assumption 8; product owner confirmation pending. | UI | Yes |
| TS14 | Sort products by name in ascending and descending order | 1. Display multiple products. 2. Select Name A–Z. 3. Verify ordering. 4. Select Name Z–A. 5. Verify ordering again. | Products are displayed in the selected alphabetical order. | Product brief; API documentation for supported name sorting. | UI + API | Yes |
| TS15 | Sort products by price in ascending and descending order | 1. Display multiple products with different prices. 2. Select Price Low–High. 3. Verify ordering. 4. Select Price High–Low. 5. Verify ordering again. | Products are displayed in the selected numerical price order. | Product brief; API documentation for supported price sorting. | UI + API | Yes |
| TS16 | Compare UI search results with API results | 1. Search for a valid product term in the UI. 2. Send the equivalent API search request. 3. Compare matching product information. | The UI and API return consistent matching product information. | API documentation; product brief search requirement. | UI + API | Yes |
| TS17 | Verify empty results after applying filters | 1. Apply a category, search term or price range that produces no matches. 2. Inspect the results area. | No unrelated products are displayed, and the user receives clear feedback. | Assumption 11; product owner confirmation pending. | UI | Yes |
| TS18 | Measure search and filtering response times | 1. Record the time taken for a search request. 2. Record the time taken for category and price filtering. 3. Compare the measurements with the agreed target. | Operations complete within the performance threshold agreed with the product owner. Until the target is confirmed, record measurements without assigning a performance pass/fail verdict. | Product owner performance target; confirmation pending. | UI + API | Partially — automate API timing; observe UI timing. |

**Scenario notes:**

- Test data should be selected from the current catalogue rather than relying on fixed product IDs or product counts.
- API tests should validate response status and relevant response data, not only whether a request succeeds.
- UI tests should verify the actual displayed product results and active filter behaviour.
- Where expected behaviour depends on an assumption, the scenario must be reviewed after the product owner provides clarification.
- Sorting of products with identical names or prices may require an additional scenario once the tie-breaking requirement is confirmed.
- CO2 Rating sorting will be added only if the product owner confirms it is part of the release scope.

## 6. Test Data and Environment

### Test environment

Testing will use:

- **Application:** Practice Software Testing — Toolshop.
- **Environment:** Live Toolshop website and API.
- **Browser:** Chromium.
- **Automation framework:** Playwright with TypeScript.
- **Execution environment:** Local development environment and GitHub Actions CI.
- **API testing:** Playwright API request functionality.
- **Evidence:** Screenshots, API response details, test execution reports and defect records.

The live environment is being used because no separate Release 2.4 test environment or release candidate is available.

### Test data required

| Data | Purpose |
|---|---|
| Existing product with a known full name | Full-name search. |
| Product with a searchable partial name | Partial-name search. |
| Product with a name that can be searched in different cases | Case-insensitive search. |
| Search term with no matching product | Negative search testing. |
| Existing category containing products | Category filtering. |
| Products with different prices | Price filtering and sorting. |
| Products priced at the selected minimum and maximum boundaries | Boundary testing. |
| Price range with minimum greater than maximum | Invalid price range testing. |
| Products satisfying multiple search, category and price conditions | Combined filter testing. |
| Products with different names and prices | Sorting verification. |

### Test data management

- Retrieve product information dynamically from the live catalogue or API.
- Identify suitable products and categories before executing scenarios.
- Avoid hard-coded product IDs and fixed product counts.
- Recheck selected test data before execution because the catalogue may change.
- Record the actual product names, prices and categories used during execution.
- Do not expose API keys, passwords or `.env` contents in test evidence or AI prompts.

### Environment constraints

- No source code or dedicated Release 2.4 release candidate is available.
- The live catalogue may change during the test period.
- Performance measurements may be affected by network conditions and the shared live environment.
- The final release recommendation will explicitly state that the assessment assumes the live site represents Release 2.4.

## 7. Release Criteria

The final recommendation will be based on the results of the planned scenarios, the severity of identified defects, the reliability of the tested functionality and the available evidence.

### Ship

Recommend **Ship** when:

- High-priority search, category, price and combined-filter scenarios pass.
- Search results contain relevant products and exclude unrelated products.
- Price filtering returns products within the selected boundaries.
- Name and price sorting work correctly in both directions.
- UI and API results are consistent for the tested cases.
- Empty-result states provide appropriate feedback.
- No unresolved critical or high-severity defects affect the tested release functionality.
- Available automated tests pass and supporting evidence is recorded.
- All critical scenarios have been executed and sufficient evidence exists to establish that core product discovery functionality works reliably.

### Ship with known risks

Recommend **Ship with known risks** when:

- Core search, filtering and sorting functionality works correctly.
- Remaining defects are limited to lower-severity issues or behaviours outside the confirmed mandatory release scope.
- The impact and limitations of outstanding defects are documented.
- The product owner or relevant release decision-maker explicitly accepts the outstanding risks.
- There is no unresolved issue that makes core product discovery unreliable.
- Any incomplete lower-priority testing is clearly documented and its impact assessed.

### Hold

Recommend **Hold** when:

- Search regularly returns incorrect or unrelated products.
- Category, price or combined filters display products that do not satisfy the selected conditions.
- Price boundary errors cause valid products to be excluded or invalid products to be included.
- Sorting produces materially incorrect results.
- UI and API inconsistencies indicate that customers may receive misleading product information.
- A critical or high-severity defect remains unresolved in core search, filtering or sorting functionality.
- The application crashes, becomes unusable or fails to provide reliable results during core user journeys.
- A critical scenario has not been executed or there is insufficient evidence to establish that core product search, filtering and sorting work reliably.
- Required functionality cannot be sufficiently verified because of a significant environment or testability issue.

### Release recommendation evidence

The final recommendation will include:

- Total scenarios executed and their pass/fail status.
- Automated test execution results.
- Outstanding defects, their severity and customer impact.
- Relevant screenshots, API responses and Playwright reports.
- Any unverified assumptions or outstanding product owner clarifications.
- Known limitations resulting from testing against the live environment.

The recommendation will explicitly state that testing was performed against the live Toolshop environment and assumes that it represents Release 2.4. It will not claim that the actual release candidate has been independently verified.