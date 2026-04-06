import { sleep } from 'k6';

export function randomInt(min = 0, max = 1000) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}


export function randomString(length = 8) {
  const chars = 'abcdefghijklmnopqrstuvwxyz';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function randomEmail() {
  return `user_${randomString(5)}_${Date.now()}@test.com`;
}


export function randomSleep(min = 1, max = 3) {
  const time = randomInt(min, max);
  sleep(time);
}