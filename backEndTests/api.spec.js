import { test, expect, request } from '@playwright/test';
import { getToken } from './tokenManager';

test('GET user by externalId', async () => {
  
    const token = await getToken();

    const apiContext = await request.newContext({
    baseURL: 'https://api.allianz-trade.com/idp/v2',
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
