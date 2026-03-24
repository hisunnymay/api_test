import http from 'node:http';
import handler from './api/extract.js';

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  let body = '';
  req.on('data', chunk => { body += chunk; });
  req.on('end', () => {
    if (body && req.headers['content-type']?.includes('application/json')) {
      try { req.body = JSON.parse(body); } catch { req.body = body; }
    }
    res.status = (code) => { res.statusCode = code; return res; };
    res.json = (data) => {
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(data));
    };
    res.send = (data) => { res.end(data); };
    handler(req, res);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Dev server running at http://localhost:${PORT}/api/extract`);
});
