# Cypress API Automation (BDD)

A scalable, maintainable API test setup using Cypress + Cucumber (Gherkin) with reusable step definitions and AJV schema validation.

Targets the public ReqRes API by default.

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

ReqRes API key:
- If you need an API key, generate one from `reqres.in`.
- You can try the key already in `cypress.env.json` (if it works in your environment). If it doesn’t, create your own and update `cypress.env.json`.

## Run tests

```bash
npm test            # headless
npm run test:smoke  # tagged smoke run
npm run test:regression
npm run test:open   # interactive runner
npm run test:headed # headed Electron
npm run test:chrome # Chrome (if installed)
```

## Run a single feature

```bash
npx cypress run --spec cypress/e2e/features/auth.feature
```

## Tags

Add tags above a `Feature` or `Scenario`:

```gherkin
@regression
Feature: Authentication API

  @smoke
  Scenario: Successful login returns a token
```

Run tagged suites:

```bash
npm run test:smoke
npm run test:regression

# custom tag expression
npx cypress run --env TAGS='@smoke and not @wip'
```

If Cypress has trouble installing/starting in restricted environments, try a writable cache folder:

```bash
CYPRESS_CACHE_FOLDER=/tmp/cypress-cache npm test
```
