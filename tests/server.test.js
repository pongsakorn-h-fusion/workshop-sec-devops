const assert = require('node:assert/strict');
const { once } = require('node:events');
const test = require('node:test');

const { createServer } = require('../src/server');

test('GET / returns Hello World', async () => {
  const server = createServer();

  server.listen(0);
  await once(server, 'listening');

  const { port } = server.address();
  const response = await fetch(`http://127.0.0.1:${port}`);
  const text = await response.text();

  assert.equal(response.status, 200);
  assert.equal(text, 'Hello World');

  server.close();
  await once(server, 'close');
});