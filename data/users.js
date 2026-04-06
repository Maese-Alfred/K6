
export function createUserPayload() {
  const randomId = Math.floor(Math.random() * 100000);

  return {
    name: `user_${randomId}`,
    email: `user_${randomId}@test.com`,
    password: 'Test1234',
    title: 'Mr',
    birth_date: '10',
    birth_month: '05',
    birth_year: '1990',
    firstname: 'Test',
    lastname: 'User',
    company: 'TestCompany',
    address1: '123 Test Street',
    country: 'Colombia',
    zipcode: '00000',
    state: 'Antioquia',
    city: 'Medellin',
    mobile_number: '3000000000',
  };
}

export function updateUserPayload() {
  const randomId = Math.floor(Math.random() * 100000);

  return {
    name: `updated_user_${randomId}`,
    email: `updated_${randomId}@test.com`,
    password: 'Updated1234',
  };
}