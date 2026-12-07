class RegistrationPage {
  open() {
    cy.get('[data-cy="go-register"]').click();
    cy.get('[data-cy="register-form"]').should("be.visible");
  }

  fill(user) {
    cy.get('[data-cy="register-name"]').clear().type(user.name);
    cy.get('[data-cy="register-email"]').clear().type(user.email);
    cy.get('[data-cy="register-role"]').select(user.role);
    cy.get('[data-cy="register-password"]').clear().type(user.password);
    cy.get('[data-cy="register-confirm"]').clear().type(user.confirmation);
  }

  submit() {
    cy.get('[data-cy="register-submit"]').click();
  }

  expectError(message) {
    cy.get('[data-cy="register-error"]').should("contain.text", message);
  }
}

module.exports = new RegistrationPage();
