// ============================================================
// Custom Cypress Commands
// Reusable building blocks for specs across the portfolio.
// ============================================================

/**
 * Catch a browser-level alert() and assert its message contains `expectedText`.
 * Must be set up BEFORE the action that triggers the alert.
 *
 * @example
 *   cy.expectAlert('Wrong password')
 *   loginPage.submit()
 */
Cypress.Commands.add('expectAlert', (expectedText) => {
  cy.on('window:alert', (alertMessage) => {
    expect(alertMessage).to.include(expectedText)
  })
})

/**
 * Set a stable viewport before each test.
 * Defaults match the cypress.config.js viewport — explicit for spec-local overrides.
 */
Cypress.Commands.add('useDesktopViewport', () => {
  cy.viewport(1440, 900)
})

/**
 * Skip the whole suite when a production site blocks automated traffic.
 *
 * Some production targets add bot protection over time (e.g. abb-bank.az
 * started answering every automated request with 403 Forbidden in late
 * 2026). That is an environment change, not a product bug — so instead of
 * a permanently red pipeline (or trying to evade the block, which we never
 * do), the suite checks reachability once and marks its tests as pending.
 * If the site lifts the block, the tests run again automatically.
 *
 * Call from a `before` hook with a regular function so `this` is the runner:
 * @example
 *   before(function () { skipSuiteIfBlocked.call(this, 'https://abb-bank.az/') })
 */
export function skipSuiteIfBlocked (url) {
  cy.request({ url, failOnStatusCode: false }).then((res) => {
    if (res.status === 403) {
      cy.log(`⚠ ${url} returned 403 (bot protection) — skipping suite`)
      this.skip()
    }
  })
}
