@regression
Feature: Users API - Create Users

  @smoke
  Scenario: Create a user (name and job)
    When I create a user with name "John Doe" and job "Engineer"
    Then the response status should be 201
    And the response should match schema "users#createUser"
    And the response time should be less than 2000 ms
    And the response should echo name "John Doe" and job "Engineer"
    And the response should include an id and createdAt

  Scenario: Create a user (name only)
    When I create a user with name "John Only" without a job
    Then the response status should be 201
    And the response should match schema "users#createUser"
    And the response should include an id and createdAt
