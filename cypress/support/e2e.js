// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'

// Global test tracking - her test başladığında ve bittiğinde dashboard'u güncelle
beforeEach(function() {
  const testName = this.currentTest?.title || 'Unknown Test';
  const suiteName = this.currentTest?.parent?.title || '';
  const fullTestName = suiteName ? `${suiteName} - ${testName}` : testName;
  
  cy.task('test:start', fullTestName, { log: false });
});

afterEach(function() {
  const testName = this.currentTest?.title || 'Unknown Test';
  const suiteName = this.currentTest?.parent?.title || '';
  const fullTestName = suiteName ? `${suiteName} - ${testName}` : testName;
  const status = this.currentTest?.state || 'unknown';
  const error = this.currentTest?.err ? {
    message: this.currentTest.err.message,
    stack: this.currentTest.err.stack
  } : null;
  
  cy.task('test:end', { name: fullTestName, status, error }, { log: false });
});
