import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const host = '127.0.0.1:4173';
const prefix = '/__dmrestore_phase2b__/';
const fixture = new URL('../fixture/', import.meta.url);
const htmlType = 'text/html; charset=utf-8';
const headers = {
  'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'Cache-Control': 'no-store',
};
const files = new Map([
  ['first', ['inbox.html', htmlType]],
  ['second', ['inbox.html', htmlType]],
  ['outside', ['inbox.html', htmlType]],
  ['fixture.js', ['fixture.js', 'text/javascript; charset=utf-8']],
  ['fixture.css', ['fixture.css', 'text/css; charset=utf-8']],
]);

createServer(async (request, response) => {
  if (request.method !== 'GET' || request.headers.host !== host || !request.url?.startsWith(prefix)) {
    response.writeHead(404, headers).end();
    return;
  }
  const route = request.url.slice(prefix.length);
  const resource = files.get(route);
  if (resource) {
    try {
      const [file, type] = resource;
      const body = await readFile(new URL(file, fixture));
      response.writeHead(200, { ...headers, 'Content-Type': type }).end(body);
    } catch {
      response.writeHead(500, headers).end();
    }
    return;
  }
  if (/^dest\/(?:[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*\/)*[A-Za-z0-9_.-]*$/.test(route) && !route.includes('..')) {
    const destinationPath = route.slice('dest'.length);
    response.writeHead(200, { ...headers, 'Content-Type': htmlType }).end(
      `<!doctype html><html lang="en"><meta charset="utf-8"><title>Local test receipt</title><h1>Local test receipt</h1><p>Selected fixture destination ${destinationPath}</p></html>`
    );
    return;
  }
  response.writeHead(404, headers).end();
}).listen(4173, '127.0.0.1', () => console.log(`Synthetic inbox at http://${host}${prefix}first`));
