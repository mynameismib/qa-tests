import { test, expect, request } from '@playwright/test';
import { getToken } from './tokenManager';
import dotenv from 'dotenv';

dotenv.config();
if (!process.env.BASE_URL) {
  throw new Error('❌ Missing BASE_URL in .env file!');
}



test('GET user by externalId', async () => {
  
    const token = await getToken();

    const apiContext = await request.newContext({
    baseURL: process.env.BASE_URL,
    extraHTTPHeaders: {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/json'
    }
  });

  const response = await apiContext.get('/users?externalId=2538131');

  console.log('Status:', response.status());        // vezi statusul real
  const body = await response.text();               // vezi exact ce returnează serverul
  console.log('Body:', body);

//   expect(response.status()).toBe(200);

  await apiContext.dispose();
});
