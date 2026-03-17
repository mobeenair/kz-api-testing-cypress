/**
 * cypress/e2e/step_definitions/common.steps.js
 * Shared step definitions used across all feature areas.
 * These steps are generic and reusable - not tied to specific features.
 */

import { Then } from '@badeball/cypress-cucumber-preprocessor';
import { assertEmptyBody, assertPropertyEquals, assertPropertyType } from '../utils/request-helpers.js';

// Response Status & Timing
Then('the response status should be {int}', (status) => {
  cy.get('@response').its('status').should('eq', status);
});

Then('the response should match schema {string}', (schemaRef) => {
  cy.validateResponseSchema(schemaRef);
});

Then('the response time should be less than {int} ms', (maxMs) => {
  cy.get('@response').its('duration').should('be.lessThan', maxMs);
});

Then('the response body should be empty', () => {
  assertEmptyBody();
});

// Generic Property Assertions (reusable across all features)
Then('the response should echo name {string} and job {string}', (name, job) => {
  assertPropertyEquals('name', name);
  assertPropertyEquals('job', job);
});

Then('the response should include job {string}', (job) => {
  assertPropertyEquals('job', job);
});

Then('the response should include updatedAt', () => {
  assertPropertyType('updatedAt', 'string');
  cy.get('@response').its('body.updatedAt').should('not.be.empty');
});
