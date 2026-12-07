const loginPage = require("../../pages/LoginPage");
const productPage = require("../../pages/ProductPage");

//Pruebas de gestión de productos
describe("Gestión de productos", () => {
  beforeEach(() => {
    cy.resetStockFlow();
    cy.fixture("stockflow-users").then(({ admin }) => {
      loginPage.login(admin.email, admin.password);
    });
  });

  //Registro de un nuevo producto y verificación en el inventario
  it("registra un producto y lo muestra en el inventario", () => {
    cy.fixture("stockflow-products").then(({ newProduct }) => {
      productPage.open();
      productPage.fill(newProduct);
      productPage.save();

      cy.get('[data-cy="toast"]').should("be.visible").and("contain.text", "Produto cadastrado");
      cy.get('[data-cy="inventory-body"]')
        .should("contain.text", newProduct.name)
        .and("contain.text", newProduct.sku);
    });
  });

  //Intento de registro de un producto con SKU duplicado
  it("rechaza el registro de un producto con SKU ya existente", () => {
    cy.fixture("stockflow-products").then(({ duplicateSkuProduct }) => {
      productPage.open();
      productPage.fill(duplicateSkuProduct);
      productPage.save();

      productPage.expectFeedback("Já existe um produto cadastrado com este SKU.");
      cy.get('[data-cy="product-form"]').should("be.visible");
    });
  });
});
