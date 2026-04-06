import { sleep } from 'k6';
import {
  createAccount,
  verifyLogin,
  getUserDetailByEmail,
  deleteAccount,
} from '../services/userService.js';
import { checkBasicPerformance } from '../checks/apiChecks.js';
import { createUserPayload } from '../data/users.js';

export function userFlow() {
  const user = createUserPayload();

  const createRes = createAccount(user);
  checkBasicPerformance(createRes, 200, 1000);

  sleep(1);

  const loginRes = verifyLogin(user.email, user.password);
  checkBasicPerformance(loginRes, 200, 800);

  sleep(1);

  const detailRes = getUserDetailByEmail(user.email);
  checkBasicPerformance(detailRes, 200, 800);

  sleep(1);

  const deleteRes = deleteAccount(user.email, user.password);
  checkBasicPerformance(deleteRes, 200, 800);

  sleep(1);
}
