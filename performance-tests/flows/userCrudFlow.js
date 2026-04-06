import { sleep } from 'k6';
import { getProductsList, createAccount, updateAccount, deleteAccount } from '../services/userService.js';
import { checkBasicPerformance } from '../checks/apiChecks.js';
import { createUserPayload } from '../data/users.js';

export function userCrudFlow() {

  const getRes = getProductsList();
  checkBasicPerformance(getRes, 200, 800);

  sleep(1);

  const user = createUserPayload();
  const postRes = createAccount(user);
  checkBasicPerformance(postRes, 200, 1000);

  sleep(1);

  const updatedUser = createUserPayload();
  updatedUser.email = user.email;
  const putRes = updateAccount(updatedUser);
  checkBasicPerformance(putRes, 200, 1000);

  sleep(1);

  const deleteRes = deleteAccount(user.email, user.password);
  checkBasicPerformance(deleteRes, 200, 1000);

  sleep(1);
}