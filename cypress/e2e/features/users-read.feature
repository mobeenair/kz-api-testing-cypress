@regression
Feature: Users API - Read Users

  @smoke
  Scenario: List users (page 1)
    When I request GET "/users?page=1"
    Then the response status should be 200
    And the response should match schema "users#usersList"
    And the response time should be less than 2000 ms
    And the users list should not be empty
    And the response should include pagination info

  Scenario: Different pages return different results
    When I request GET "/users?page=1"
    Then the response status should be 200
    And the response should match schema "users#usersList"
    And I store the first user id as "page1FirstUserId"
    When I request GET "/users?page=2"
    Then the response status should be 200
    And the response should match schema "users#usersList"
    And the first user id should not equal stored "page1FirstUserId"

  Scenario: Out-of-range page returns an empty list
    When I request GET "/users?page=999"
    Then the response status should be 200
    And the response should match schema "users#usersListEmpty"
    And the users list should be empty

  Scenario: Get a user by id
    When I request GET "/users/2"
    Then the response status should be 200
    And the response should match schema "users#singleUser"
    And the response should include a single user
    And the user id should be 2
    And the user email should be "janet.weaver@reqres.in"

  Scenario: Unknown user returns 404
    When I request GET "/users/999"
    Then the response status should be 404
    And the response should match schema "users#emptyBody"
    And the response body should be empty
