describe("Shift Management", () => {
  beforeEach(() => {
    // Login first
    cy.visit("/app");
    cy.get("input[type=email]").type("test@example.com");
    cy.get("input[type=password]").type("123456");
    cy.get("button[type=submit]").click();
    cy.get("#shiftsSection", { timeout: 10000 }).should("have.class", "active");
  });

  it("should add a new shift", () => {
    // Get current date and time for the test
    const now = new Date();
    const startDate = new Date(now.getTime() + 24 * 60 * 60 * 1000); // Tomorrow
    const endDate = new Date(startDate.getTime() + 8 * 60 * 60 * 1000); // 8 hours later
    
    // Format dates for datetime-local input
    const formatDateTimeLocal = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      const hours = String(date.getHours()).padStart(2, '0');
      const minutes = String(date.getMinutes()).padStart(2, '0');
      return `${year}-${month}-${day}T${hours}:${minutes}`;
    };

    const startTimeStr = formatDateTimeLocal(startDate);
    const endTimeStr = formatDateTimeLocal(endDate);

    cy.get("input#startTime").type(startTimeStr);
    cy.get("input#endTime").type(endTimeStr);
    cy.get("#shiftForm button[type=submit]").click();
    
    // Wait for success message and verify shift appears in list
    cy.get("#shiftMessage", { timeout: 10000 }).should("contain", "başarıyla");
    cy.get(".shifts-list").should("not.be.empty");
    cy.get(".shift-item").should("exist");
  });
});
