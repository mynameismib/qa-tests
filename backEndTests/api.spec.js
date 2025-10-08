import { test, expect } from '@playwright/test';
import { getToken } from './tokenManager';

test('GET user by externalId', async ({ request }) => {
  const token = await getToken();

  const response = await request.get(`${process.env.BASE_URL}/users?externalId=${process.env.PROD_TEST_USER}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });

  //1. Verify the status of the code
  expect(response.status(), 'Status code should be 200').toBe(200);

  //2. Parse the body
  const body = await response.json();
  console.log('Body:', body);

  //3. Verify the structure of the response
  expect(Array.isArray(body), 'Response should be an array').toBeTruthy();
  expect(body.length, 'Response should contain at least one user').toBeGreaterThan(0);

  const user = body[0];
  expect(user).toHaveProperty('userId');
  expect(user).toHaveProperty('externalId');
  expect(user.externalId).toBe(process.env.PROD_TEST_USER);
  expect(user.enterpriseUser).toHaveProperty('initialGroup');

});