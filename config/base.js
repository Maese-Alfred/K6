import { ENVIRONMENTS } from './environments.js';

const ENV = __ENV.ENV || 'dev';


export const CONFIG = ENVIRONMENTS[ENV];

export const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
};


export const options = {
  scenarios: {
    load_test: {
      executor: 'ramping-vus',

      startVUs: 0,

      stages: [
        { duration: '10s', target: 10 },  
        { duration: '20s', target: 30 }, 
        { duration: '10s', target: 0 },   
      ],

      gracefulRampDown: '5s',
    },
  },


  thresholds: {

    http_req_duration: ['p(95)<500'],


    http_req_failed: ['rate<0.01'],


    checks: ['rate>0.99'],
  },


  tags: {
    environment: ENV,
    project: 'performance-tests',
  },

  summaryTrendStats: ['avg', 'min', 'med', 'p(90)', 'p(95)', 'max'],


  noConnectionReuse: false,
  userAgent: 'k6-performance-test',
};