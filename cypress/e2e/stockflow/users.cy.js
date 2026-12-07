const loginPage = require("../../pages/LoginPage");
const registrationPage = require("../../pages/RegistrationPage");

describe("Gestión de usuarios", () => {
  beforeEach(() => {
    cy.resetStockFlow();
  });

  it("registra un usuario y permite iniciar sesión con su cuenta", () => {
    cy.fixture("stockflow-users").then(({ newUser }) => {
      registrationPage.open();
      registrationPage.fill(newUser);
      registrationPage.submit();

      cy.get("#login-screen").should("be.visible");
      cy.get('[data-cy="login-email"]').should("have.value", newUser.email);
      cy.get('[data-cy="toast"]')
        .should("be.visible")
        .and("contain.text", "Usuário cadastrado com sucesso!");

      loginPage.login(newUser.email, newUser.password);
      loginPage.expectApplicationVisible();
      cy.get('[data-cy="top-user-name"]').should("have.text", newUser.name);
    });
  });

  it("rechaza el registro cuando las contraseñas no coinciden", () => {
    cy.fixture("stockflow-users").then(({ passwordMismatchUser }) => {
      registrationPage.open();
      registrationPage.fill(passwordMismatchUser);
      registrationPage.submit();

      registrationPage.expectError("As senhas não coincidem.");
      cy.get('[data-cy="register-form"]').should("be.visible");
    });
  });
});
