import http from 'k6/http';
import { CONFIG } from '../config/base.js';
import { ENDPOINTS } from './api.js';
import { getRequest } from './httpClient.js';

function buildUrl(endpoint) {
  return `${CONFIG.baseUrl}${endpoint}`;
}

function buildParams(name) {
  return {
    tags: { name, environment: CONFIG.name },
    timeout: CONFIG.timeout,
  };
}

export function getProductsList() {
  return getRequest(ENDPOINTS.PRODUCTS_LIST, { name: 'getProductsList' });
}

export function getBrandsList() {
  return getRequest(ENDPOINTS.BRANDS_LIST, { name: 'getBrandsList' });
}

export function searchProduct(searchTerm) {
  return http.post(
    buildUrl(ENDPOINTS.SEARCH_PRODUCT),
    { search_product: searchTerm },
    buildParams('searchProduct')
  );
}

export function verifyLogin(email, password) {
  return http.post(
    buildUrl(ENDPOINTS.VERIFY_LOGIN),
    { email, password },
    buildParams('verifyLogin')
  );
}

export function createAccount(payload) {
  return http.post(
    buildUrl(ENDPOINTS.CREATE_ACCOUNT),
    payload,
    buildParams('createAccount')
  );
}

export function updateAccount(payload) {
  return http.put(
    buildUrl(ENDPOINTS.UPDATE_ACCOUNT),
    payload,
    buildParams('updateAccount')
  );
}

export function deleteAccount(email, password) {
  return http.del(
    buildUrl(ENDPOINTS.DELETE_ACCOUNT),
    { email, password },
    buildParams('deleteAccount')
  );
}

export function getUserDetailByEmail(email) {
  return getRequest(
    `${ENDPOINTS.GET_USER_DETAIL}?email=${encodeURIComponent(email)}`,
    { name: 'getUserDetailByEmail' }
  );
}
