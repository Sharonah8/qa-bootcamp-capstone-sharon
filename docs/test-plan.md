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
- Verify that search is case-insensitive.
- Verify that leading and trailing spaces are ignored.
- Verify that special characters are treated as plain text and do not break the page.
- Verify that an empty search displays the full catalogue.
- Verify that searches with no matches display a clear message.
- Clear search and restore the product listing.
- Filter products by category.
- Filter products by minimum and maximum price, including both boundaries.
- Combine search, category and price filters.
- Verify that clearing one filter preserves other active filters.
- Sort products by name in ascending and descending order.
- Sort products by price in ascending and descending order.
- Verify that sorting applies to all results, not only the visible page.
- Compare selected UI results with API responses.
- Measure search, filtering and sorting response times against the approximately two-second target under normal conditions.

## 2. Exclusions

The following areas are excluded from this test cycle:

- **User registration and authentication:** Not part of the requested Release 2.4 functionality.
- **Shopping cart and checkout:** Outside the product discovery feature.
- **Payment processing:** Not relevant to search, filtering or sorting.
- **Product creation, editing and deletion:** Product administration is outside the release scope.
- **Full load and stress testing:** The available three-day testing period and live environment are not suitable for comprehensive performance testing.
- **Full security penetration testing:** Security testing is not the primary objective of this exercise.
- **Comprehensive cross-browser testing:** Chromium will be prioritised within the available time.
- **Mobile and accessibility testing:** The Product Owner has not decided whether these are requirements for this release. They will not be treated as verified coverage.
- **CO2 Rating sorting:** The Product Owner has not clarified whether this is part of the mandatory Release 2.4 scope.

## 3. Assumptions

The following assumptions will guide testing where the requirements remain unclear:

1. Clearing an individual filter should remove only that filter while preserving other active filters.
2. A minimum price greater than the maximum price should be rejected or return no matching products without producing an application error.
3. Products with equal prices should be displayed consistently. The exact tie-breaking order has not been specified.
4. Products with equal names should not cause inconsistent results or application errors. The exact tie-breaking order has not been specified.
5. Currency and decimal precision for price filtering have not been explicitly clarified.
6. Maximum search input length has not been specified. Testing will use reasonable search terms and observe how the application handles longer inputs.
7. Mobile and accessibility requirements remain undecided for this release.
8. CO2 Rating sorting is not treated as a mandatory requirement until the Product Owner confirms its scope.

The following behaviours are confirmed by the Product Owner and are requirements, not assumptions:

- Search is case-insensitive.
- Search supports partial matches anywhere in the product name.
- Leading and trailing spaces are ignored.
- Special characters are treated as plain text and must not break the page.
- An empty search displays the full catalogue.
- Both price boundaries are inclusive.
- Search, category and price filters can be combined.
- Sorting applies to all results, not only the visible page.
- No-results searches display a clear message.
- Search and filtering should take approximately two seconds under normal conditions.

## 4. Risks

The following are QA risk assessments based on potential customer impact. Likelihood and impact ratings are estimates, not measured defect rates.

| Rank | Risk | Likelihood | Impact | Test response |
|---|---|---|---|---|
| 1 | Search returns incorrect or irrelevant products. | Medium | High | Test full, partial, case-insensitive, whitespace and special-character searches. |
| 2 | Combined filters return products that do not satisfy all selected conditions. | Medium | High | Test search, category and price filters individually and together. |
| 3 | Price filtering mishandles minimum or maximum boundaries. | Medium | High | Test products at, below and above the selected price limits. |
| 4 | Sorting displays products in the wrong order or sorts only the visible page. | Medium | High | Verify ascending and descending sorting across all results. |
| 5 | Search and filtering exceed the expected response time. | Medium | High | Measure response times and compare them with the approximately two-second target. |
| 6 | Clearing one filter unintentionally removes other active filters. | Medium | Medium | Apply multiple filters, clear one and verify the remaining restrictions. |
| 7 | Empty-result states provide unclear or misleading feedback. | Medium | Medium | Search and filter using criteria that return no products. |
| 8 | Changes in the product catalogue make tests unreliable. | Medium | Medium | Select test data dynamically and avoid fixed product IDs or catalogue counts. |
| 9 | Special characters break search functionality or produce unexpected behaviour. | Low | High | Search using special characters and verify that the page remains functional. |

## 5. Scenarios

The scenarios are prioritised according to customer impact and the confirmed requirements. Expected-result sources distinguish Product Owner requirements from unresolved assumptions.

| ID | Scenario | Steps | Expected result | Expected-result source | Type | Automate? |
|---|---|---|---|---|---|---|
| TS01 | Search using a full product name | Enter a valid full product name and apply search. | The matching product is displayed and unrelated products are excluded. | Product Owner answers; product brief. | UI + API | Yes |
| TS02 | Search using a partial product name | Enter part of a valid product name and inspect results. | Products containing the search term anywhere in their names are displayed. | Product Owner answers. | UI + API | Yes |
| TS03 | Search using different letter cases | Search using lowercase, uppercase and mixed-case versions of a product name. | Equivalent matching products are returned regardless of letter case. | Product Owner answers. | UI + API | Yes |
| TS04 | Search using leading and trailing spaces | Enter a valid product name with spaces before and after it. | Surrounding spaces are ignored and matching products are returned. | Product Owner answers. | UI + API | Yes |
| TS05 | Search using special characters | Search using a term containing special characters. | Special characters are treated as plain text and do not break the page. | Product Owner answers. | UI + API | Yes |
| TS06 | Search using a term with no matching products | Enter a search term that does not match any product. | No unrelated products are displayed and a clear no-results message appears. | Product Owner answers. | UI + API | Yes |
| TS07 | Clear an active search | Search for a product, then clear the search. | The search restriction is removed and the full catalogue is displayed. | Product Owner answers. | UI | Yes |
| TS08 | Filter products by category | Select a category and inspect the displayed products. | Every displayed product belongs to the selected category. | Product brief; observed UI behaviour. | UI + API | Yes |
| TS09 | Apply a minimum and maximum price range | Set a minimum and maximum price and inspect results. | All displayed products have prices within the selected range. | Product brief; Product Owner answers. | UI + API | Yes |
| TS10 | Verify minimum and maximum price boundaries | Identify products priced exactly at the selected limits and apply the range. | Products at both boundaries are included; products outside the range are excluded. | Product Owner answers. | UI + API | Yes |
| TS11 | Apply an invalid price range | Set a minimum price higher than the maximum price and apply the filter. | The application rejects the range or returns no matching products without crashing. | Assumption 2. | UI + API | If time permits |
| TS12 | Combine search and category filtering | Enter a search term and select a category. | Every displayed product matches the search term and belongs to the selected category. | Product Owner answers. | UI + API | Yes |
| TS13 | Combine search, category and price filtering | Enter a search term, select a category and set a price range. | Every displayed product satisfies all three conditions simultaneously. | Product Owner answers. | UI + API | Yes |
| TS14 | Clear one filter while retaining others | Apply search, category and price filters, then clear only one filter. | The cleared restriction is removed while the other filters remain active. | Assumption 1. | UI | Yes |
| TS15 | Sort products by name in ascending and descending order | Select Name A–Z, verify ordering, then select Name Z–A. | Products are displayed in the selected alphabetical order across all results. | Product brief; Product Owner answers. | UI + API | Yes |
| TS16 | Sort products by price in ascending and descending order | Select Price Low–High, then Price High–Low. | Products are displayed in the selected numerical price order across all results. | Product brief; Product Owner answers. | UI + API | Yes |
| TS17 | Verify sorting across all results | Use a catalogue with multiple result pages and apply a sort option. | Sorting applies to the complete result set, not just the currently visible page. | Product Owner answers. | UI + API | Yes |
| TS18 | Compare UI search results with API results | Search for the same term in the UI and API and compare matching product information. | The UI and API return consistent matching product information. | Product Owner answers; API documentation. | UI + API | Yes |
| TS19 | Verify empty results after applying filters | Apply a category, search term or price range that produces no matches. | No unrelated products are displayed and the user receives clear feedback. | Product Owner answers. | UI | Yes |
| TS20 | Measure search and filtering response times | Record the time taken for search and filtering operations. | Operations complete in approximately two seconds under normal conditions. | Product Owner answers. | UI + API | Partially — automate API timing; observe UI timing. |
| TS21 | Verify equal-price sorting behaviour | Identify products with equal prices and sort by price. | Results remain consistent and the application does not produce errors. Exact tie-breaking order remains unspecified. | Assumption 3. | UI + API | Exploratory initially |

### Manual execution evidence

**TS02 — Partial product name search**

- **Status:** PASS
- **Observation:** Searching for `pliers` returned four matching products: Combination Pliers, Pliers, Long Nose Pliers and Slip Joint Pliers. All returned names contain the search term.
- **Evidence:** `image.png`

**TS08 — Category filter**

- **Status:** PASS
- **Observation:** Selecting the Hammer category displayed seven products: Claw Hammer with Shock Reduction grip, Hammer, Claw Hammer, Thor Hammer, Sledgehammer, Claw Hammer with Fiberglass Handle and Court Hammer.
- **Evidence:** `image-1.png`

**TS09 — Price range**

- **Status:** PASS
- **Selected range:** $30–$50
- **Observation:** Searching within the selected price range returned seven products. All displayed prices were within the selected range.

| Product | Price |
|---|---:|
| Safety helmet face shield | $35.62 |
| Superthin protective gloves | $38.45 |
| Open-ended spanners set | $38.51 |
| Construction helmet | $41.29 |
| Wood carving chisels | $45.23 |
| Cordless drill 12 volt | $46.50 |
| Bolt cutters | $48.41 |

- **Evidence:** `image-2.png`

**TS16 — Price sorting**

- **Status:** PASS
- **Observation:** Sorting by price High to Low displayed the highest-priced product first (Drawer Tool Cabinet, $89.55). Sorting Low to High displayed the lowest-priced product first (Washers, $3.55). Both sort directions behaved as expected.
- **Evidence:** `image-3.png` and `image-4.png`

### 5.1 Test Execution Summary

Testing was completed against the live Toolshop website and API within the available testing period.

**Automated scenarios**

| Scenario | Execution | Result |
|---|---|---|
| TS01 — Full product name search | Playwright UI test | PASS |
| TS01 — Full product name search | Playwright API test | PASS |

An additional smoke test was also executed successfully.

**Manual scenarios**

| Scenario | Result | Observation |
|---|---|---|
| TS02 — Partial product name search | PASS | Searching for "pliers" returned four matching products. |
| TS08 — Category filter | PASS | Selecting Hammer displayed seven products. |
| TS09 — Price range | PASS | The $30–$50 range returned seven products, all within the selected range. |
| TS16 — Price sorting | PASS | Low-to-high and high-to-low sorting displayed the expected lowest- and highest-priced products first. |

**Scenarios not executed**

The following scenarios were not completed during this test cycle:

TS03, TS04, TS05, TS06, TS07, TS10, TS11, TS12, TS13, TS14, TS15, TS17, TS18, TS19, TS20 and TS21.

These scenarios remain outstanding and should not be interpreted as passed.

**Exploratory testing limitation**

An exploratory attempt was made to automate slider interaction. The test was not completed, and the observed failure was not established as a confirmed product defect. The unfinished exploratory test was removed from the submitted automated suite.

**Overall execution assessment**

Five of the 21 planned scenarios were completed: one scenario was automated through both UI and API tests, while four were executed manually. The remaining scenarios require further testing. Consequently, the results provide evidence of selected product discovery behaviours but do not establish complete Release 2.4 coverage.

### Scenario notes

- Test data should be selected from the current catalogue rather than relying on fixed product IDs or product counts.
- API tests should validate response status and relevant response data, not only whether a request succeeds.
- UI tests should verify the actual displayed products and active filter behaviour.
- Confirmed Product Owner answers should be treated as expected requirements.
- Scenarios based on unresolved assumptions should be reviewed if the Product Owner provides further clarification.
- Performance measurements should be recorded with the conditions under which they were taken. Network and live-environment conditions may affect results.
- CO2 Rating sorting will be added to mandatory coverage only if the Product Owner confirms it is part of the release.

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
| Search term with leading and trailing spaces | Whitespace handling. |
| Search term containing special characters | Special-character handling. |
| Search term with no matching product | Negative search testing. |
| Existing category containing products | Category filtering. |
| Products with different prices | Price filtering and sorting. |
| Products priced at the selected minimum and maximum boundaries | Boundary testing. |
| Price range with minimum greater than maximum | Invalid price range testing. |
| Products satisfying multiple search, category and price conditions | Combined-filter testing. |
| Products with different names and prices | Sorting verification. |
| Products with equal prices | Equal-price sorting behaviour. |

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
- Mobile and accessibility requirements have not been decided by the Product Owner.
- The final release recommendation will explicitly state that the live site is being used as the test environment and that the actual release candidate has not been independently verified.

## 7. Release Criteria

The final recommendation will be based on the results of the planned scenarios, the severity of identified defects, the reliability of the tested functionality and the available evidence.

### Ship

Recommend **Ship** when:

- High-priority search, category, price and combined-filter scenarios pass.
- Search results contain relevant products and exclude unrelated products.
- Special-character searches do not break the page.
- Price filtering returns products within the selected boundaries.
- Name and price sorting work correctly in both directions and apply across all results.
- UI and API results are consistent for the tested cases.
- Empty-result states provide appropriate feedback.
- Search and filtering meet the approximately two-second target under the recorded normal test conditions.
- No unresolved critical or high-severity defects affect the tested release functionality.
- Available automated tests pass and supporting evidence is recorded.
- All critical scenarios have been executed and sufficient evidence exists to establish that core product discovery functionality works reliably.

### Ship with known risks

Recommend **Ship with known risks** when:

- Core search, filtering and sorting functionality works correctly.
- Remaining defects are limited to lower-severity issues or behaviours outside the confirmed mandatory release scope.
- The impact and limitations of outstanding defects are documented.
- The Product Owner or relevant release decision-maker explicitly accepts the outstanding risks.
- There is no unresolved issue that makes core product discovery unreliable.
- Any incomplete lower-priority testing is clearly documented and its impact assessed.

### Hold

Recommend **Hold** when:

- Search regularly returns incorrect or unrelated products.
- Special-character searches break the application or produce unsafe or unusable behaviour.
- Category, price or combined filters display products that do not satisfy the selected conditions.
- Price boundary errors cause valid products to be excluded or invalid products to be included.
- Sorting produces materially incorrect results or fails to sort across all results.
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
- Any unverified assumptions or outstanding Product Owner clarifications.
- Performance measurements and the conditions under which they were taken.
- Known limitations resulting from testing against the live environment.

The recommendation will explicitly state that testing was performed against the live Toolshop environment and assumes that it represents Release 2.4. It will not claim that the actual release candidate has been independently verified.