# Release Recommendation — Toolshop Release 2.4

**Feature:** Product Search, Filter and Sort  
**Prepared by:** QA  
**Environment:** Live Toolshop website and API

## 1. Recommendation

**HOLD — Do not approve Release 2.4 for release based on the current test evidence.**

The testing completed provides positive evidence for selected search, category filtering and price sorting behaviours. However, only five of the 21 planned scenarios were executed. Several important release criteria remain unverified, and there is insufficient evidence to establish that the complete product discovery functionality works reliably.

This recommendation is based on incomplete test coverage rather than a confirmed critical or high-severity product defect.

## 2. Evidence Supporting the Recommendation

A total of five of the 21 planned scenarios were completed.

**Automated testing**
- TS01: Full product name search through the UI — PASS. Evidence: [`TS01-full-name-search.spec.ts`](../tests/TS01-full-name-search.spec.ts).
- TS01: Full product name search through the API — PASS. Evidence: [`TS01-product-search-api.spec.ts`](../tests/TS01-product-search-api.spec.ts).
- Additional Toolshop home page smoke test — PASS. Evidence: [`smoke.spec.ts`](../tests/smoke.spec.ts).
- Automated execution: three Playwright tests passed. The workflow can be reviewed in [GitHub Actions](https://github.com/Sharonah8/qa-bootcamp-capstone-sharon/actions).

**Manual testing**
- TS02: Partial product name search — PASS.
- TS08: Hammer category filtering — PASS.
- TS09: $30–$50 price filtering — PASS.
- TS16: Price sorting in both directions — PASS.

The manual execution results and supporting screenshots are recorded in the [test plan](test-plan.md).

No confirmed product defects were established during this test cycle. The exploratory slider automation attempt was incomplete and did not provide sufficient evidence to classify the behaviour as a product defect. See the [defect assessment](defects.md).

## 3. Outstanding Risks and Gaps

Sixteen planned scenarios were not executed. Important outstanding areas include:

- Special-character and other search behaviour.
- Exact price boundary validation and invalid price ranges.
- Combined search, category and price filters.
- Clearing individual filters while preserving other selections.
- Name sorting and sorting across all results.
- Direct UI/API result consistency.
- Empty-result feedback.
- Performance against the approximately two-second target.
- Equal-price sorting behaviour.

The absence of confirmed defects should not be interpreted as proof that these behaviours are defect-free.

Testing was conducted against the live Toolshop website and API. The actual Release 2.4 release candidate was not independently verified. The live catalogue may also change.

## 4. What Would Change the Recommendation?

QA should reconsider the Hold recommendation after:

1. Completing the outstanding high-priority and critical scenarios, particularly combined filtering, price boundaries, special-character searches and sorting across all results.
2. Verifying UI/API consistency and appropriate empty-result feedback.
3. Recording performance measurements under normal test conditions.
4. Investigating and resolving any critical or high-severity defects identified.
5. Reviewing the additional execution evidence against the agreed release criteria.

The recommendation may change to **Ship** if the critical scenarios pass, sufficient evidence establishes reliable core functionality, and no unresolved critical or high-severity defects remain.

A **Ship with known risks** recommendation may be considered if remaining gaps are demonstrably outside mandatory release scope, their impact is assessed, and the Product Owner or release decision-maker explicitly accepts the risks.

## 5. Conclusion

The completed tests demonstrate that selected product search, category filtering and price sorting behaviours work as expected in the tested live environment. However, the current evidence does not provide sufficient confidence for an unconditional release decision.

**Final QA recommendation: HOLD pending further testing and evidence review.**