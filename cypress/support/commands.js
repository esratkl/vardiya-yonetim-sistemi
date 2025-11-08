Cypress.Commands.add("login", () => {
  cy.request({
    method: "POST",
    url: "http://localhost:3000/login",
    body: {
      email: "test@example.com",
      password: "123456",
    },
    failOnStatusCode: false
  }).then((res) => {
    if (res.status === 200 && res.body.token) {
      window.localStorage.setItem("token", res.body.token);
    }
  });
});

// Custom command to ensure test user exists
Cypress.Commands.add("ensureTestUser", () => {
  cy.request({
    method: "POST",
    url: "http://localhost:3000/users",
    body: {
      user: {
        name: "Test User",
        email: "test@example.com",
        password: "123456",
        password_confirmation: "123456",
        role: "employee"
      }
    },
    failOnStatusCode: false
  });
});

// Track test status for dashboard
Cypress.Commands.add("trackTest", (testName, status, error = null) => {
  cy.task('test:update', { name: testName, status, error }, { log: false });
});
