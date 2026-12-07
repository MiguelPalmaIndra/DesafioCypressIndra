const loginPage = require("../../pages/LoginPage");

describe("Autenticación", () => {
  beforeEach(() => {
    cy.resetStockFlow();
    cy.fixture("stockflow-users").as("users");
  });

  //Inicio de sesión con credenciales válidas
  it("permite iniciar sesión con las credenciales de administrador", function () {
    loginPage.login(this.users.admin.email, this.users.admin.password);

    loginPage.expectApplicationVisible();
    cy.get('[data-cy="top-user-name"]').should("have.text", this.users.admin.name);
  });

  //Inicio de sesión con credenciales inválidas
  it("muestra un error con credenciales inválidas", function () {
    loginPage.login(this.users.invalid.email, this.users.invalid.password);

    loginPage.expectLoginError("E-mail ou senha inválidos.");
    cy.get("#login-screen").should("be.visible");
  });
});
