/**
 * cypress/constants/endpoints.js
 * API Endpoints and constants
 */

export const BASE_URL = 'https://reqres.in/api';

export const ENDPOINTS = {
  LOGIN: '/login',
  REGISTER: '/register',
  USERS: '/users',
  USER_BY_ID: (id) => `/users/${id}`,
};
