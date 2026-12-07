const { defineConfig } = require("cypress");

//Configuración BaseURL
const baseUrl = process.env.CYPRESS_BASE_URL || "http://127.0.0.1:5500";

module.exports = defineConfig({
  e2e: {
    baseUrl,
    specPattern: "cypress/e2e/stockflow/**/*.cy.js",
    supportFile: "cypress/support/e2e.js",
    video: false,
    setupNodeEvents() {},
  },
});
