/**
 * cypress/e2e/step_definitions/users-create.steps.js
 * Step definitions for users create (POST) operations.
 * Uses shared assertions from common.steps.js
 */

import { When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { ENDPOINTS } from '../../constants/endpoints.js';
import { makeRequest, assertHasProperties } from '../utils/request-helpers.js';

When('I create a user with name {string} and job {string}', (name, job) => {
  makeRequest('POST', ENDPOINTS.USERS, { body: { name, job } });
});

When('I create a user with name {string} without a job', (name) => {
  makeRequest('POST', ENDPOINTS.USERS, { body: { name } });
});

Then('the response should include an id and createdAt', () => {
  assertHasProperties(['id', 'createdAt']);
});
