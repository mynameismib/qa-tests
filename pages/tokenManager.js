// tokenManager.js
process.env['NODE_TLS_REJECT_UNAUTHORIZED'] = '0';

import fetch from 'node-fetch';

const tokenEndpoint = 'https://api.allianz-trade.com/v1/idp/oauth2/authorize';
const apiKeyProd = 'YmVuaWFtaW4ubWFjaW5hLmV4dEBhbGxpYW56LXRyYWRlLmNvbTpxSjYsR1c1dENUSzk=';

let bearerToken = '';
let tokenExpiresAt = 0;

async function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// funcție pentru generarea token-ului
async function generateToken() {
  console.log('🔐 Generating new bearer token...');
  const response = await fetch(tokenEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ apiKey: apiKeyProd })
  });

  const data = await response.json();

  if (!data.access_token) throw new Error('Missing access_token in token response');

  bearerToken = data.access_token;
  tokenExpiresAt = Math.floor(Date.now() / 1000) + (data.expires_in || 3600);
  console.log(`✅ Token acquired. Expires in ${data.expires_in} seconds`);
}

// funcție care returnează tokenul curent, regenerându-l dacă e aproape expirat
export async function getToken() {
  const now = Math.floor(Date.now() / 1000);
  if (!bearerToken || now >= tokenExpiresAt - 60) {
    await generateToken();
  }
  return bearerToken;
}
