# Automatización E2E de StockFlow

Proyecto de pruebas end-to-end con Cypress y JavaScript para la aplicación StockFlow incluida en `StockFlow_Local`.

## Requisitos

- Node.js y npm.
- Visual Studio Code con Live Server (o un servidor estático equivalente).

## Instalación y configuración

```bash
npm ci
```

Abre `StockFlow_Local/stockflow_controle_estoque.html` con Live Server desde la raíz del repositorio. La configuración usa por defecto el servidor:

`http://127.0.0.1:5500`

Si Live Server usa otra dirección o puerto, configura `CYPRESS_BASE_URL` con el origen del servidor (sin añadir la ruta del archivo HTML). En Bash:

```bash
export CYPRESS_BASE_URL="http://127.0.0.1:5501"
```

## Ejecución

```bash
npm run cy:open
```

Para ejecución headless:

```bash
npm test
```

La aplicación de prueba debe estar disponible en la BaseURL antes de ejecutar las pruebas.

## Estructura

```text
cypress/
├── e2e/stockflow/       # Suites de autenticación, usuarios, productos e inventario
├── fixtures/            # Usuarios y datos de productos
├── pages/               # Page Objects para las pantallas de la aplicación
└── support/
    ├── commands.js      # Comandos para reiniciar datos e iniciar sesión
    └── e2e.js
StockFlow_Local/         # Aplicación bajo prueba
cypress.config.js        # BaseURL y configuración E2E
```

Cada prueba elimina la base de datos de demostración de `localStorage` antes de abrir la aplicación, que vuelve a cargar sus datos iniciales. Así las pruebas se pueden repetir sin depender de ejecuciones anteriores.

## Cobertura automatizada

- **Autenticación:** inicio de sesión correcto y credenciales inválidas.
- **Usuarios:** registro exitoso e intento rechazado por contraseñas diferentes.
- **Productos:** alta correcta y rechazo de SKU duplicado.
- **Inventario:** búsquedas con y sin resultados, validación de cantidades y estados de stock, actualización exitosa y rechazo de cantidades negativas o decimales.

Los selectores de prueba utilizan los atributos `data-cy` existentes en StockFlow.
