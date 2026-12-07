class InventoryPage {
  open() {
    cy.get('[data-cy="nav-inventory"]').click();
    cy.get('[data-cy="inventory-table"]').should("be.visible");
  }

  search(value) {
    cy.get('[data-cy="inventory-search"]').clear().type(value);
  }

  rows() {
    return cy.get('[data-cy="product-row"]');
  }

  expectEmptyResult() {
    cy.get('[data-cy="inventory-empty"]').should("be.visible");
  }

  stubStockPrompt(...responses) {
    cy.window().then((window) => {
      const promptStub = cy.stub(window, "prompt");
      responses.forEach((response, index) => {
        promptStub.onCall(index).returns(response);
      });
    });
  }

  adjustStock(productId) {
    cy.get(`[data-cy="product-row"][data-product-id="${productId}"]`)
      .find('[data-cy="adjust-stock"]')
      .click();
  }

  expectStock(productId, quantity, status) {
    cy.get(`[data-cy="product-row"][data-product-id="${productId}"]`).within(() => {
      cy.get(".stock-number").should("have.text", String(quantity));
      cy.get(".pill").should("have.text", status);
    });
  }
}

module.exports = new InventoryPage();
