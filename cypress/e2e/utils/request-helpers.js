/**
 * cypress/e2e/utils/request-helpers.js
 * Shared request and assertion utilities for all step definitions
 */

/**
 * Build HTTP headers with optional API key
 */
export function buildHeaders() {
  const headers = { 'Content-Type': 'application/json' };
  const apiKey = Cypress.env('REQRES_API_KEY');
  if (apiKey) headers['x-api-key'] = apiKey;
  return headers;
}

/**
 * Make an HTTP request and store response as alias
 * @param {string} method - HTTP method (GET, POST, PUT, PATCH, DELETE)
 * @param {string} url - Request URL
 * @param {object} options - Additional options (body, useHeaders, alias)
 */
export function makeRequest(method, url, options = {}) {
  const { body = undefined, useHeaders = true, alias = 'response' } = options;

  const requestConfig = {
    method,
    url,
    failOnStatusCode: false,
  };

  if (useHeaders) {
    requestConfig.headers = buildHeaders();
  }

  if (body !== undefined) {
    requestConfig.body = body;
  }

  cy.request(requestConfig).as(alias);
}

/**
 * Generic array property assertion
 * @param {string} path - Path to the array in response body
 * @param {string} condition - 'empty' or 'not_empty'
 */
export function assertArray(path, condition) {
  if (condition === 'empty') {
    cy.get('@response').its(path).should('be.an', 'array').and('have.length', 0);
  } else if (condition === 'not_empty') {
    cy.get('@response').its(path).should('be.an', 'array').and('have.length.greaterThan', 0);
  }
}

/**
 * Assert that response body has specific properties
 * @param {string[]} properties - Array of property names to check
 */
export function assertHasProperties(properties) {
  cy.get('@response').its('body').should((body) => {
    properties.forEach((prop) => {
      expect(body).to.have.property(prop);
    });
  });
}

/**
 * Assert specific property value matches expected
 * @param {string} path - Path to property in response
 * @param {any} expected - Expected value
 */
export function assertPropertyEquals(path, expected) {
  cy.get('@response').its(`body.${path}`).should('eq', expected);
}

/**
 * Assert specific property value is a certain type
 * @param {string} path - Path to property in response
 * @param {string} type - Type name ('string', 'number', 'object', 'array')
 */
export function assertPropertyType(path, type) {
  cy.get('@response').its(`body.${path}`).should('be.a', type);
}

/**
 * Assert response body is empty (empty object, empty string, or null)
 */
export function assertEmptyBody() {
  cy.get('@response').its('body').should((body) => {
    const isEmptyObject = body && typeof body === 'object' && !Array.isArray(body) && Object.keys(body).length === 0;
    const isEmptyString = body === '';
    const isNullish = body == null;
    expect(isEmptyObject || isEmptyString || isNullish, `body was: ${JSON.stringify(body)}`).to.equal(true);
  });
}

/**
 * Store a value from response as an alias for later use
 * @param {string} path - Path to value in response body
 * @param {string} aliasName - Alias name to store as
 */
export function storeValue(path, aliasName) {
  cy.get('@response').its(path).then((value) => {
    cy.wrap(value).as(aliasName);
  });
}

/**
 * Compare stored alias value with current response value
 * @param {string} path - Path to current value in response body
 * @param {string} aliasName - Alias name to compare against
 * @param {string} comparison - 'equal' or 'not_equal'
 */
export function compareStoredValue(path, aliasName, comparison = 'not_equal') {
  cy.get('@response').its(path).then((value) => {
    cy.get(`@${aliasName}`).then((storedValue) => {
      if (comparison === 'equal') {
        expect(value).to.equal(storedValue);
      } else {
        expect(value).to.not.equal(storedValue);
      }
    });
  });
}
