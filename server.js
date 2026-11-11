const http = require('http');
const fs = require('fs');
const path = require('path');

let PORT = parseInt(process.env.PORT || '3001', 10);
const PUBLIC_DIR = path.join(__dirname, 'public');

// In-memory backend state (synced with frontend)
let backendState = {
  activeNetworkGross: 58400,
  activeMayfairGross: 8640,
  activeStylistCommissions: 314.80,
  activeAppointmentsCount: 342,
  activeDrawersStatus: '9/9 Balanced',
  offersQueue: [
    { id: 'off-1', branch: 'Mayfair Flagship', title: 'Midweek Caviar Gloss & Blowdry', status: 'PENDING_APPROVAL', yieldLift: '+16%' },
    { id: 'off-2', branch: 'Knightsbridge', title: 'Weekend Champagne Styling Retreat', status: 'PENDING_APPROVAL', yieldLift: '+22%' }
  ]
};

// MIME Types Map
const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
  const pathname = parsedUrl.pathname;

  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // API Routes
  if (pathname === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'healthy',
      system: 'SalonOS Multi-Branch Digital Operating System',
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString()
    }));
    return;
  }

  if (pathname === '/api/state' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(backendState));
    return;
  }

  if (pathname === '/api/checkout' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const amount = payload.amount || 328.54;
        backendState.activeNetworkGross += amount;
        backendState.activeMayfairGross += amount;
        backendState.activeStylistCommissions += (amount * 0.40); // 40% commission split
        
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          message: 'Payment settled & registered in Z-Report',
          receiptRef: '#INV-' + Math.floor(1000 + Math.random() * 9000),
          updatedState: backendState
        }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid JSON payload' }));
      }
    });
    return;
  }

  // Static File Serving
  let filePath = path.join(PUBLIC_DIR, pathname === '/' ? 'index.html' : pathname);

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      filePath = path.join(PUBLIC_DIR, 'index.html');
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (readErr, content) => {
      if (readErr) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('500 Server Internal Error');
      } else {
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(content);
      }
    });
  });
});

function startServer(portToTry) {
  server.listen(portToTry, '0.0.0.0', () => {
    console.log(`=======================================================`);
    console.log(`✨ SalonOS Enterprise Server running on:`);
    console.log(`👉 Local:   http://localhost:${portToTry}`);
    console.log(`👉 Network: http://0.0.0.0:${portToTry}`);
    console.log(`👉 Health:  http://localhost:${portToTry}/api/health`);
    console.log(`=======================================================`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`Port ${portToTry} in use, trying port ${portToTry + 1}...`);
      startServer(portToTry + 1);
    } else {
      console.error('Server error:', err);
    }
  });
}

startServer(PORT);

process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server gracefully.');
  server.close(() => process.exit(0));
});

process.on('SIGINT', () => {
  console.log('SIGINT signal received: closing HTTP server gracefully.');
  server.close(() => process.exit(0));
});
