@regression
Feature: Users API - Update Operations

  Scenario: Update a user with PUT
    When I update user 2 with name "Janet" and job "Manager" using PUT
    Then the response status should be 200
    And the response should match schema "users#updateUserPut"
    And the response should echo name "Janet" and job "Manager"
    And the response should include updatedAt

  Scenario: Update a user with PATCH (job only)
    When I update user 2 with job "Developer" using PATCH
    Then the response status should be 200
    And the response should match schema "users#updateUserPatch"
    And the response should include job "Developer"
    And the response should include updatedAt

  Scenario: Update with an empty body returns updatedAt
    When I update user 2 with an empty body using PUT
    Then the response status should be 200
    And the response should match schema "users#updateUserEmpty"
    And the response should include updatedAt
