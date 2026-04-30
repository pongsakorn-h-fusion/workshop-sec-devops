const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const homePage = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8');
const counterScript = fs.readFileSync(path.join(__dirname, '..', 'public', 'app.js'), 'utf8');

function requestListener(request, response) {
  const method = request.method || 'GET';
  const url = request.url || '/';

  if (method === 'GET' && url === '/') {
    response.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8'
    });
    response.end(homePage);
    return;
  }

  if (method === 'GET' && url === '/app.js') {
    response.writeHead(200, {
      'Content-Type': 'application/javascript; charset=utf-8'
    });
    response.end(counterScript);
    return;
  }

  response.writeHead(404, {
    'Content-Type': 'text/plain; charset=utf-8'
  });
  response.end('Not Found');
}

function createServer() {
  return http.createServer(requestListener);
}

function startServer(port = Number(process.env.PORT) || 3000) {
  const server = createServer();

  return new Promise((resolve) => {
    server.listen(port, () => {
      resolve(server);
    });
  });
}

if (require.main === module) {
  startServer().then((server) => {
    const address = server.address();
    const actualPort = typeof address === 'object' && address ? address.port : Number(process.env.PORT) || 3000;

    console.log(`Home page is running at http://localhost:${actualPort}`);
  });
}

module.exports = {
  createServer,
  requestListener,
  startServer
};