import { sleep } from 'k6';
import { getProductsList, getBrandsList, searchProduct } from '../services/userService.js';
import { checkBasicPerformance } from '../checks/apiChecks.js';

export function userReadFlow() {
  const productsRes = getProductsList();
  checkBasicPerformance(productsRes, 200, 800);

  sleep(1);

  const brandsRes = getBrandsList();
  checkBasicPerformance(brandsRes, 200, 800);

  sleep(1);

  const searchRes = searchProduct('top');
  checkBasicPerformance(searchRes, 200, 800);

  sleep(1);
}
