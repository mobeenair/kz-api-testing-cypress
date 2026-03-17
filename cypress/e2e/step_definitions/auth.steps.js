/**
 * cypress/e2e/step_definitions/auth.steps.js
 * Step definitions for authentication tests
 */

import { When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { ENDPOINTS } from '../../constants/endpoints.js';
import { makeRequest, assertPropertyType, assertHasProperties } from '../utils/request-helpers.js';

When('I login with email {string} and password {string}', (email, password) => {
  makeRequest('POST', ENDPOINTS.LOGIN, { body: { email, password } });
});

When('I login with email {string} without a password', (email) => {
  makeRequest('POST', ENDPOINTS.LOGIN, { body: { email } });
});

When('I register with email {string} and password {string}', (email, password) => {
  makeRequest('POST', ENDPOINTS.REGISTER, { body: { email, password } });
});

When('I register with email {string} without a password', (email) => {
  makeRequest('POST', ENDPOINTS.REGISTER, { body: { email } });
});

Then('the response should contain a token', () => {
  assertPropertyType('token', 'string');
});

Then('the error message should be {string}', (expected) => {
  cy.get('@response').its('body.error').should('eq', expected);
});

Then('the response should contain an id and token', () => {
  assertHasProperties(['id', 'token']);
});
