import { check } from 'k6';

export function checkStatus200(response) {
  return check(response, {
    'status is 200': (r) => r.status === 200,
  });
}

export function checkStatus(response, expectedStatus) {
  return check(response, {
    [`status is ${expectedStatus}`]: (r) => r.status === expectedStatus,
  });
}

export function checkResponseTime(response, maxDuration = 500) {
  return check(response, {
    [`response time < ${maxDuration}ms`]: (r) =>
      r.timings.duration < maxDuration,
  });
}


export function checkResponseNotEmpty(response) {
  return check(response, {
    'response body is not empty': (r) => r.body && r.body.length > 0,
  });
}


export function checkBasicPerformance(response, expectedStatus = 200, maxDuration = 500) {
  return check(response, {
    [`status is ${expectedStatus}`]: (r) => r.status === expectedStatus,
    [`response time < ${maxDuration}ms`]: (r) =>
      r.timings.duration < maxDuration,
    'response body not empty': (r) => r.body && r.body.length > 0,
  });
}