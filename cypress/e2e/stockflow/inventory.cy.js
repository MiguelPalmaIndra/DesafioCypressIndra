const loginPage = require("../../pages/LoginPage");
const inventoryPage = require("../../pages/InventoryPage");

//Pruebas de consulta y actualización de inventario
describe("Consulta y actualización de inventario", () => {
  beforeEach(() => {
    cy.resetStockFlow();
    cy.fixture("stockflow-users").then(({ admin }) => {
      loginPage.login(admin.email, admin.password);
    });
    inventoryPage.open();
  });

  //Filtrado de productos por nombre
  it("filtra productos por nombre", () => {
    inventoryPage.search("Mouse");

    inventoryPage.rows().should("have.length", 1).and("contain.text", "Mouse sem fio");
    cy.get('[data-cy="inventory-count"]').should("contain.text", "Exibindo 1 de 4 produto(s).");
  });

  //Búsqueda sin coincidencias
  it("muestra un estado vacío cuando no hay coincidencias", () => {
    inventoryPage.search("producto-que-no-existe");

    inventoryPage.expectEmptyResult();
    cy.get('[data-cy="inventory-count"]').should("contain.text", "Exibindo 0 de 4 produto(s).");
  });

  it("muestra cantidades y estados correctos para el stock inicial", () => {
    inventoryPage.expectStock(1, 12, "Disponível");
    inventoryPage.expectStock(2, 4, "Estoque baixo");
    inventoryPage.expectStock(3, 0, "Sem estoque");
  });

  it("actualiza la cantidad y el estado del stock", () => {
    inventoryPage.stubStockPrompt("10");
    inventoryPage.adjustStock(2);

    cy.get('[data-cy="toast"]').should("be.visible").and("contain.text", "Estoque atualizado!");
    inventoryPage.expectStock(2, 10, "Disponível");
  });

  it("rechaza cantidades negativas y decimales", () => {
    inventoryPage.stubStockPrompt("-1", "1.5");

    inventoryPage.adjustStock(2);
    cy.get('[data-cy="toast"]')
      .should("be.visible")
      .and("contain.text", "Informe uma quantidade inteira igual ou maior que zero.");

    inventoryPage.adjustStock(2);
    cy.get('[data-cy="toast"]')
      .should("be.visible")
      .and("contain.text", "Informe uma quantidade inteira igual ou maior que zero.");

    inventoryPage.expectStock(2, 4, "Estoque baixo");
  });
});
