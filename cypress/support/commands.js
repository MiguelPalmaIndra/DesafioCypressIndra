Cypress.Commands.add("resetStockFlow", () => {
  cy.visit("/StockFlow_Local/stockflow_controle_estoque.html", {
    onBeforeLoad(window) {
      window.localStorage.removeItem("stockflow_demo_v1");
    },
  });
});

Cypress.Commands.add("login", (email, password) => {
  cy.get('[data-cy="login-email"]').clear().type(email);
  cy.get('[data-cy="login-password"]').clear().type(password);
  cy.get('[data-cy="login-submit"]').click();
});
