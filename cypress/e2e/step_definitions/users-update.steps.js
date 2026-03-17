/**
 * cypress/e2e/step_definitions/users-update.steps.js
 * Step definitions for users update (PUT/PATCH) operations.
 * Uses shared assertions from common.steps.js
 */

import { When } from '@badeball/cypress-cucumber-preprocessor';
import { ENDPOINTS } from '../../constants/endpoints.js';
import { makeRequest } from '../utils/request-helpers.js';

When('I update user {int} with name {string} and job {string} using PUT', (id, name, job) => {
  makeRequest('PUT', ENDPOINTS.USER_BY_ID(id), { body: { name, job } });
});

When('I update user {int} with job {string} using PATCH', (id, job) => {
  makeRequest('PATCH', ENDPOINTS.USER_BY_ID(id), { body: { job } });
});

When('I update user {int} with an empty body using PUT', (id) => {
  makeRequest('PUT', ENDPOINTS.USER_BY_ID(id), { body: {} });
});
