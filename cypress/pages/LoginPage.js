class LoginPage {
  login(email, password) {
    cy.get('[data-cy="login-email"]').clear().type(email);
    cy.get('[data-cy="login-password"]').clear().type(password);
    cy.get('[data-cy="login-submit"]').click();
  }

  expectApplicationVisible() {
    cy.get("#app-screen").should("be.visible");
  }

  expectLoginError(message) {
    cy.get('[data-cy="login-error"]').should("contain.text", message);
  }
}

module.exports = new LoginPage();
