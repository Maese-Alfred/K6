import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';
import { textSummary } from 'https://jslib.k6.io/k6-summary/0.0.1/index.js';
import { options } from '../config/base.js';
import { userCrudFlow } from '../flows/userCrudFlow.js';

export { options };

export default function () {
  userCrudFlow();
}

export function handleSummary(data) {
  return {
    'results/report.html': htmlReport(data),
    stdout: textSummary(data, { indent: ' ', enableColors: true }),
  };
}