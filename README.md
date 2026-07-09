# SOAT Digital – Automatización QA (Interseguro)

Suite de automatización end-to-end para el flujo de cotización de SOAT de Interseguro (`https://test.interseguro.pe/soat-digital/`), construida con **Cucumber.js** + **Playwright** siguiendo el patrón **Screenplay**.

## Requisitos previos

- [Node.js](https://nodejs.org/) 20.17+ o 22.9+ (probado también en 20.15, con warnings de engine no bloqueantes)
- npm

## Instalación

```bash
git clone <url-del-repo>
cd reto_tecnico_tcs
npm install
npx playwright install
```

`npx playwright install` descarga los navegadores que usa Playwright (Chromium, Firefox, WebKit). Para correr contra Edge se usa el Edge ya instalado en el sistema (`channel: msedge`), no hace falta descargarlo aparte.

> Los navegadores se lanzan en modo **headed** (`headless: false`), así que se necesita un entorno con interfaz gráfica para correr las pruebas.

## Configuración de ambientes

El proyecto soporta múltiples ambientes vía archivos `.env.<ambiente>` y la variable `ENV` (`src/config/environment.js`):

| Archivo      | BASE_URL                                         |
|--------------|---------------------------------------------------|
| `.env.dev`   | `https://test.interseguro.pe/soat-digital/`        |
| `.env.qa`    | `https://test-qa.interseguro.pe/soat-digital/`     |
| `.env.prod`  | *(no incluido — créalo con el `BASE_URL` real si necesitas correr contra prod)* |

Si no se define `ENV`, se usa `dev` por defecto.

## Ejecutar las pruebas

```bash
npm test              # todas las features (ambiente dev por defecto)
npm run test:dev
npm run test:qa
npm run test:prod     # requiere haber creado .env.prod primero

npm run chrome        # fuerza Chromium
npm run edge          # fuerza Edge
npm run firefox       # fuerza Firefox
```

Correr por tag (útil para un flujo puntual):

```bash
npx cucumber-js --tags "@negativo"
npx cucumber-js --tags "@planEconomico"
npx cucumber-js --tags "@placaNoRegistrada"
```

## Reportes

- `reports/report.html` — reporte HTML de Cucumber.
- `reports/screenshots/` — capturas de pantalla: se generan automáticamente cuando un escenario falla, y también la del resumen de compra (`resumen-compra-<placa>.png`).

Esta carpeta no se versiona (ver `.gitignore`); se regenera en cada corrida.

## Estructura del proyecto

```
src/
├── config/
│   └── browserManager.js       # lanza el navegador segun la variable BROWSER
├── hooks/
│   └── hooks.js                 # Before/After: contexto de Playwright + screenshot en fallos
├── features/
│   └── soat.feature             # escenarios en Gherkin
├── steps/
│   └── soat.steps.js            # step definitions (glue code)
├── screenplay/                  # patron Screenplay
│   ├── actors/                  # Actor: ejecuta tasks y responde questions
│   ├── targets/                 # selectores del sitio (SoatTargets)
│   ├── interactions/            # acciones atomicas reutilizables (Click, Fill, Type...)
│   ├── tasks/                   # flujos de negocio (QuoteByPlate, SelectPlanByIndex...)
│   └── questions/                # lectura de estado para aserciones (VehicleName, PlanPrices...)
└── utils/
    ├── testContext.js           # contexto compartido (browser/context/page)
    └── plateGenerator.js        # genera placas aleatorias con formato peruano valido
```

## Escenarios cubiertos

**Camino feliz**
- `@actualizacion` — alternar marca/modelo del vehículo y validar que el modelo cambie según la marca seleccionada.
- `@planEconomico` — elegir el plan más económico y validar que sea efectivamente el de menor precio.
- `@resumen` — capturar el resumen de compra y validar que los datos del vehículo coincidan con los mostrados al inicio del flujo.
- `@placaNoRegistrada` — cotizar con una placa no registrada (generada aleatoriamente), completar el formulario manual de vehículo + contratante, y llegar a la selección de planes.

**Negativos** (tag `@negativo`)
- `@placaInvalida` — placa vacía o con formato inválido.
- `@cuponInvalido` — cupón de descuento inválido.
- `@datosContratanteInvalidos` — DNI o correo electrónico inválidos.
- `@sinMarca` — intentar continuar sin seleccionar la marca del vehículo.
