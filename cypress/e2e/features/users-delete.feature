@regression
Feature: Users API - Delete Operations

  Scenario: Delete user returns 204 and an empty body
    When I delete user 2
    Then the response status should be 204
    And the response should match schema "users#emptyBody"
    And the response body should be empty
