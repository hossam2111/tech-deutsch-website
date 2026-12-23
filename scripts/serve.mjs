import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '..', 'dist');
const port = Number(process.env.PORT || 4173);
const explicitHost = process.env.HOST;
const primaryHost = explicitHost || '127.0.0.1';
const shouldOpen = process.argv.includes('--open');
const serverUrl = explicitHost
  ? `http://${explicitHost.includes(':') ? `[${explicitHost}]` : explicitHost}:${port}/`
  : `http://localhost:${port}/`;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ttf': 'font/ttf',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.ico': 'image/x-icon',
};

function openBrowser(url) {
  if (process.platform === 'win32') {
    spawn('cmd', ['/c', 'start', '', url], { detached: true, stdio: 'ignore' }).unref();
  } else if (process.platform === 'darwin') {
    spawn('open', [url], { detached: true, stdio: 'ignore' }).unref();
  } else {
    spawn('xdg-open', [url], { detached: true, stdio: 'ignore' }).unref();
  }
}

function handleRequest(req, res) {
  const reqUrl = new URL(req.url || '/', `http://127.0.0.1:${port}`);
  let pathname = decodeURIComponent(reqUrl.pathname);

  if (pathname.includes('..')) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Forbidden');
    return;
  }

  let filePath = path.join(distDir, pathname);

  // Redirect directory paths missing trailing slash so relative ./ and ../ links resolve accurately
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    if (!pathname.endsWith('/')) {
      res.writeHead(301, { Location: `${pathname}/${reqUrl.search}` });
      res.end();
      return;
    }
    filePath = path.join(filePath, 'index.html');
  } else if (!path.extname(filePath) && fs.existsSync(path.join(filePath, 'index.html'))) {
    if (!pathname.endsWith('/')) {
      res.writeHead(301, { Location: `${pathname}/${reqUrl.search}` });
      res.end();
      return;
    }
    filePath = path.join(filePath, 'index.html');
  }

  if (!filePath.startsWith(distDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Not Found: ${pathname}`);
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  const stream = fs.createReadStream(filePath);
  stream.on('error', () => {
    if (!res.headersSent) res.writeHead(500);
    res.end();
  });
  stream.pipe(res);
}

const server = http.createServer(handleRequest);

server.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {
    console.log(`Tech Deutsch 2.1 preview server is already running at ${serverUrl}`);
    if (shouldOpen) openBrowser(serverUrl);
    process.exit(0);
  }
  console.error('Server error:', err);
  process.exit(1);
});

server.listen(port, primaryHost, () => {
  const finishStart = () => {
    console.log(`Tech Deutsch 2.1 preview server running at ${serverUrl} (http://127.0.0.1:${port}/)`);
    if (shouldOpen) openBrowser(serverUrl);
  };

  if (explicitHost) {
    finishStart();
    return;
  }

  const serverV6 = http.createServer(handleRequest);
  serverV6.on('error', () => {
    finishStart();
  });
  serverV6.listen(port, '::1', () => {
    finishStart();
  });
});
