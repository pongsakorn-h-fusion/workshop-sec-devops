const assert = require('node:assert/strict');
const { once } = require('node:events');
const test = require('node:test');

const { createServer } = require('../src/server');

test('GET / returns the home page with a counting button', async () => {
  const server = createServer();

  server.listen(0);
  await once(server, 'listening');

  const { port } = server.address();
  const response = await fetch(`http://127.0.0.1:${port}`);
  const text = await response.text();

  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type') || '', /^text\/html;/);
  assert.match(text, /<h1>Hello World<\/h1>/);
  assert.match(text, /id="count-button"/);
  assert.match(text, /id="count-value"/);

  server.close();
  await once(server, 'close');
});

test('GET /app.js returns the counting script', async () => {
  const server = createServer();

  server.listen(0);
  await once(server, 'listening');

  const { port } = server.address();
  const response = await fetch(`http://127.0.0.1:${port}/app.js`);
  const script = await response.text();

  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type') || '', /^application\/javascript;/);
  assert.match(script, /countButton\.addEventListener/);
  assert.match(script, /count \+= 1/);

  server.close();
  await once(server, 'close');
});