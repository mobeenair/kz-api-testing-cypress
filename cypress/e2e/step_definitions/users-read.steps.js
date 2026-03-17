/**
 * cypress/e2e/step_definitions/users-read.steps.js
 * Step definitions for users read (GET) operations
 */

import { When, Then } from '@badeball/cypress-cucumber-preprocessor';
import {
  makeRequest,
  assertArray,
  assertHasProperties,
  assertPropertyEquals,
  assertPropertyType,
  storeValue,
  compareStoredValue,
} from '../utils/request-helpers.js';

When('I request GET {string}', (endpoint) => {
  makeRequest('GET', endpoint);
});

Then('the users list should not be empty', () => {
  assertArray('body.data', 'not_empty');
});

Then('the response should include pagination info', () => {
  assertHasProperties(['page', 'per_page', 'total', 'total_pages']);
});

Then('the response should include a single user', () => {
  assertPropertyType('data', 'object');
});

Then('the users list should be empty', () => {
  assertArray('body.data', 'empty');
});

Then('the user id should be {int}', (id) => {
  assertPropertyEquals('data.id', id);
});

Then('the user email should be {string}', (email) => {
  assertPropertyEquals('data.email', email);
});

Then('I store the first user id as {string}', (aliasName) => {
  storeValue('body.data.0.id', aliasName);
});

Then('the first user id should not equal stored {string}', (aliasName) => {
  compareStoredValue('body.data.0.id', aliasName, 'not_equal');
});
