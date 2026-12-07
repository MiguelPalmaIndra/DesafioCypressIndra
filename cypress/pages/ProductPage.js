class ProductPage {
  open() {
    cy.get('[data-cy="nav-new-product"]').click();
    cy.get('[data-cy="product-form"]').should("be.visible");
  }

  fill(product) {
    cy.get('[data-cy="product-name"]').clear().type(product.name);
    cy.get('[data-cy="product-sku"]').clear().type(product.sku);
    cy.get('[data-cy="product-category"]').select(product.category);
    cy.get('[data-cy="product-supplier"]').clear().type(product.supplier);
    cy.get('[data-cy="product-quantity"]').clear().type(String(product.quantity));
    cy.get('[data-cy="product-minimum"]').clear().type(String(product.minimum));
    cy.get('[data-cy="product-price"]').clear().type(String(product.price));
    cy.get('[data-cy="product-location"]').clear().type(product.location);
  }

  save() {
    cy.get('[data-cy="product-save"]').click();
  }

  expectFeedback(message) {
    cy.get('[data-cy="product-feedback"]').should("contain.text", message);
  }
}

module.exports = new ProductPage();
