describe("Login Page", () => {
  beforeEach(() => {
    // Ensure we start fresh
    cy.clearLocalStorage();
  });

  it("should login successfully", () => {
    cy.visit("/app");
    cy.get("input[type=email]").type("test@example.com");
    cy.get("input[type=password]").type("123456");
    cy.get("button[type=submit]").click();
    
    // Wait for login to complete and check for user info display
    cy.get("#userInfo", { timeout: 10000 }).should("be.visible");
    cy.get("#shiftsSection").should("have.class", "active");
  });
});
