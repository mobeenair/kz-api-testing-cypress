@regression
Feature: Authentication API

  @smoke
  Scenario: Successful login returns a token
    When I login with email "eve.holt@reqres.in" and password "cityslicka"
    Then the response status should be 200
    And the response should match schema "auth#loginSuccess"
    And the response time should be less than 2000 ms
    And the response should contain a token

  Scenario: Login without a password returns an error
    When I login with email "peter@klaven" without a password
    Then the response status should be 400
    And the response should match schema "auth#loginError"
    And the error message should be "Missing password"
    And the response time should be less than 2000 ms

  Scenario: Successful registration returns an id and token
    When I register with email "eve.holt@reqres.in" and password "pistol"
    Then the response status should be 200
    And the response should match schema "auth#registerSuccess"
    And the response time should be less than 2000 ms
    And the response should contain an id and token

  Scenario: Registration without a password returns an error
    When I register with email "sydney@fife" without a password
    Then the response status should be 400
    And the response should match schema "auth#registerError"
    And the error message should be "Missing password"
    And the response time should be less than 2000 ms
