/**
 * cypress/e2e/step_definitions/users-delete.steps.js
 * Step definitions for users delete (DELETE) operations
 */

import { When } from '@badeball/cypress-cucumber-preprocessor';
import { ENDPOINTS } from '../../constants/endpoints.js';
import { makeRequest } from '../utils/request-helpers.js';

When('I delete user {int}', (id) => {
  makeRequest('DELETE', ENDPOINTS.USER_BY_ID(id));
});
