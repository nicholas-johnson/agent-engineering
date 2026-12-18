// Run with: node server.mjs
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';

const visits = JSON.parse(
  readFileSync(new URL('./visits.json', import.meta.url), 'utf8'),
);

function send(response, status, body) {
  response.writeHead(status, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(body));
}

const server = createServer((request, response) => {
  const url = new URL(request.url, 'http://127.0.0.1:5081');
  if (request.method === 'GET' && url.pathname === '/visits') {
    return send(response, 200, visits);
  }
  send(response, 404, { error: 'Not found' });
});

server.listen(5081, '127.0.0.1', () => {
  console.log('Visitor book: http://127.0.0.1:5081/visits');
});
