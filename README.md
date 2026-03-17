# Cypress API Automation (BDD)

API test automation for the public ReqRes API using Cypress + Cucumber (Gherkin) with AJV schema validation.

## Project structure

```
cypress/
  constants/
    endpoints.js                   # endpoint helpers
  e2e/
    features/                      # .feature files (Gherkin)
    step_definitions/              # step implementations
    utils/
      request-helpers.js           # cy.request wrapper + shared assertions
  fixtures/
    schemas/                       # JSON schemas for response validation
  support/
    commands.js                    # cy.validateResponseSchema
    e2e.js                         # loads support/commands

cypress.config.js                  # specPattern + baseUrl + plugins
.cypress-cucumber-preprocessorrc.json
```

## Prerequisites

- Node.js 18+ and npm

## Setup

```bash
npm ci
```

Optional: create `cypress.env.json` if you want to send an API key header.

```json
{
  "REQRES_API_KEY": "optional"
}
```

## Run tests

```bash
npm test            # headless
npm run test:open   # interactive runner
npm run test:headed # headed Electron
npm run test:chrome # Chrome (if installed)
```

If Cypress has trouble installing/starting in restricted environments, try a writable cache folder:

```bash
CYPRESS_CACHE_FOLDER=/tmp/cypress-cache npm test
```
