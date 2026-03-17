import Ajv from 'ajv';
import addFormats from 'ajv-formats';

const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);

function normalizeSchemaRef(schemaRef) {
  // Feature files can use short refs like:
  // - "auth#loginSuccess"  -> fixtures: schemas/auth.json, key: loginSuccess
  // - "users#usersList"    -> fixtures: schemas/users.json, key: usersList
  const [filePart, schemaKey] = schemaRef.split('#');
  if (!filePart || !schemaKey) throw new Error(`Invalid schema ref: "${schemaRef}"`);

  let fixturePath = filePart;
  if (!fixturePath.endsWith('.json')) // Auto-append .json if not provided
    fixturePath = `${fixturePath}.json`;
  if (!fixturePath.includes('/')) // Auto-prefix with "schemas/" if no folder specified
    fixturePath = `schemas/${fixturePath}`;

  return { fixturePath, schemaKey, label: `${fixturePath}#${schemaKey}` };
}

// Validates `@response.body` (or another alias) against a fixture schema.
// `schemaRef` formats:
// - "auth#loginSuccess" (fixture: schemas/auth.json, key: loginSuccess)
// - "users#usersList" (fixture: schemas/users.json, key: usersList)
Cypress.Commands.add('validateResponseSchema', (schemaRef, options = {}) => {
  const { alias = 'response' } = options;
  const { fixturePath, schemaKey, label } = normalizeSchemaRef(schemaRef); // auth#loginError -> schemas/auth.json, loginError, "schemas/auth.json#loginError"

  return cy.get(`@${alias}`).its('body').then((body) => {
    return cy.fixture(fixturePath).then((doc) => {
      const schema = doc?.[schemaKey];
      if (!schema) throw new Error(`Schema not found: "${label}"`);

      const validate = ajv.compile(schema);
      const ok = validate(body);
      if (ok) return;

      const errorText = ajv.errorsText(validate.errors, { separator: '\n' });
      throw new Error(`AJV validation failed (${label}):\n${errorText}`);
    });
  });
});
