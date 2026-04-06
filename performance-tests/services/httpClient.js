import http from 'k6/http';
import { CONFIG, DEFAULT_HEADERS } from '../config/base.js';


function buildUrl(endpoint) {
  return `${CONFIG.baseUrl}${endpoint}`;
}

function buildParams(tags = {}, headers = {}) {
  return {
    headers: {
      ...DEFAULT_HEADERS,
      ...headers,
    },
    tags: {
      ...tags,
      environment: CONFIG.name,
    },
    timeout: CONFIG.timeout,
  };
}

export function getRequest(endpoint, tags = {}) {
  return http.get(
    buildUrl(endpoint),
    buildParams({ method: 'GET', endpoint, ...tags })
  );
}

export function postRequest(endpoint, payload, tags = {}, headers = {}) {
  return http.post(
    buildUrl(endpoint),
    JSON.stringify(payload),
    buildParams({ method: 'POST', endpoint, ...tags }, headers)
  );
}


export function putRequest(endpoint, payload, tags = {}, headers = {}) {
  return http.put(
    buildUrl(endpoint),
    JSON.stringify(payload),
    buildParams({ method: 'PUT', endpoint, ...tags }, headers)
  );
}

export function deleteRequest(endpoint, tags = {}) {
  return http.del(
    buildUrl(endpoint),
    null,
    buildParams({ method: 'DELETE', endpoint, ...tags })
  );
}