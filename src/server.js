const http = require('node:http');

function requestListener(_request, response) {
  response.writeHead(200, {
    'Content-Type': 'text/plain; charset=utf-8'
  });
  response.end('Hello World');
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

    console.log(`Hello World server is running at http://localhost:${actualPort}`);
  });
}

module.exports = {
  createServer,
  requestListener,
  startServer
};