describe('Application Health Check', () => {
  before(() => {
    // Open test dashboard when first test suite starts
    cy.task('openDashboard', null, { log: false });
  });

  it('should load the main page', () => {
    cy.visit('/app');
    cy.get('h1').should('contain', 'Vardiya Yönetim');
  });

  it('should have login form visible', () => {
    cy.visit('/app');
    cy.get('#loginForm').should('be.visible');
    cy.get('input[type=email]').should('exist');
    cy.get('input[type=password]').should('exist');
    cy.get('button[type=submit]').should('exist');
  });
});