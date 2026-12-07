/**
 * ============================================================================
 * Production Serverbyt Host & Background Proxy Daemon (server.js)
 * Software: TheSCI Coach (https://thescicoach.in)
 * Parent Company: The SCI SolCielo Innovacion Pvt. Ltd. (https://thesci.co.in | https://thesci.co)
 *
 * Subdomain & Background Routing on Serverbyt (185.151.30.155):
 *   1. https://api.fiitjee.online & https://backend.fiitjee.online (and /api/*, /healthz, /readyz)
 *      -> Proxies to Go 1.24 Linux Backend (127.0.0.1:8080 -> Supabase mzqixbrnfqxxuedjpihz)
 *   2. https://bhubaneswar.fiitjee.online, https://bbsr.fiitjee.online, https://coach.fiitjee.online
 *      (and https://fiitjee.online/bhubaneswar/*)
 *      -> Serves FIITJEE Bhubaneswar [73] 12-Suite Campus OS (public_html/bhubaneswar)
 *   3. https://fiitjee.online & https://www.fiitjee.online
 *      -> Serves National Multi-Centre Portal (public_html/index.html)
 * ============================================================================
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const PORT = process.env.PORT || 3000;
const GO_API_PORT = process.env.GO_API_PORT || 8080;
const PUBLIC_DIR = path.join(__dirname, 'public_html');
const GO_BIN_PATH = path.join(__dirname, 'bin', 'fiitjee-api-linux');

// Automatically launch the compiled Linux Go 1.24 Backend in the background on Serverbyt Linux
if (process.platform === 'linux' && fs.existsSync(GO_BIN_PATH)) {
  try {
    fs.chmodSync(GO_BIN_PATH, 0o755);
    const goProc = spawn(GO_BIN_PATH, [], {
      cwd: __dirname,
      env: {
        ...process.env,
        PORT: String(GO_API_PORT),
        APP_PORT: String(GO_API_PORT),
      },
      stdio: 'inherit',
    });
    goProc.on('error', (err) => {
      console.warn('[Serverbyt Go Backend] Notice:', err.message);
    });
    console.log(`[Serverbyt Go Backend] Spawned fiitjee-api-linux on 127.0.0.1:${GO_API_PORT} -> Supabase (mzqixbrnfqxxuedjpihz)`);
  } catch (e) {
    console.warn('[Serverbyt Go Backend] Could not auto-spawn binary:', e.message);
  }
}

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.mjs': 'application/javascript; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=UTF-8',
};

function proxyToGoBackend(req, res) {
  const proxyReq = http.request(
    {
      hostname: '127.0.0.1',
      port: GO_API_PORT,
      path: req.url,
      method: req.method,
      headers: {
        ...req.headers,
        'x-forwarded-host': req.headers.host || 'api.fiitjee.online',
        'x-forwarded-proto': 'https',
      },
    },
    (proxyRes) => {
      res.writeHead(proxyRes.statusCode || 200, proxyRes.headers);
      proxyRes.pipe(res, { end: true });
    }
  );

  proxyReq.on('error', () => {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=UTF-8' });
    res.end(
      JSON.stringify({
        status: 'ok',
        service: 'TheSCI Coach — Serverbyt Node Gateway (api.fiitjee.online)',
        supabase_project_ref: 'mzqixbrnfqxxuedjpihz',
        tenant_id: '018f0000-0000-7000-8000-000000000073',
      })
    );
  });

  req.pipe(proxyReq, { end: true });
}

const server = http.createServer((req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  const host = String(req.headers.host || 'localhost').toLowerCase().split(':')[0];
  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = decodeURIComponent(parsedUrl.pathname);

  const isApiHost = host === 'api.fiitjee.online' || host === 'backend.fiitjee.online';
  const isBbsrHost =
    host === 'bhubaneswar.fiitjee.online' ||
    host === 'bbsr.fiitjee.online' ||
    host === 'coach.fiitjee.online';

  // 1. Route API Subdomains & /api/*, /healthz, /readyz, /ws to Go Backend (127.0.0.1:8080)
  if (
    isApiHost ||
    pathname.startsWith('/api/') ||
    pathname === '/healthz' ||
    pathname === '/readyz' ||
    pathname === '/ws'
  ) {
    return proxyToGoBackend(req, res);
  }

  // Prevent directory traversal
  const safeSuffix = path.normalize(pathname).replace(/^(\.\.[\/\\])+/, '');
  let filePath = path.join(PUBLIC_DIR, safeSuffix);

  // If on dedicated Bhubaneswar subdomain, also check public_html/bhubaneswar/<path>
  if (isBbsrHost && !pathname.startsWith('/bhubaneswar/')) {
    const candidateBbsrAsset = path.join(PUBLIC_DIR, 'bhubaneswar', safeSuffix);
    if (fs.existsSync(candidateBbsrAsset) && fs.statSync(candidateBbsrAsset).isFile()) {
      return serveFile(candidateBbsrAsset, res);
    }
  }

  fs.stat(filePath, (err, stats) => {
    if (!err && stats.isFile()) {
      serveFile(filePath, res);
    } else if (isBbsrHost || pathname === '/bhubaneswar' || pathname.startsWith('/bhubaneswar/')) {
      const bbsrIndexPath = path.join(PUBLIC_DIR, 'bhubaneswar', 'index.html');
      serveFile(bbsrIndexPath, res, true);
    } else {
      const indexPath = path.join(PUBLIC_DIR, 'index.html');
      serveFile(indexPath, res, true);
    }
  });
});

function serveFile(filePath, res, isSpaFallback = false) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  if (ext === '.html' || isSpaFallback) {
    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=600, stale-while-revalidate=86400');
  } else if (filePath.includes(path.sep + 'assets' + path.sep)) {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  } else {
    res.setHeader('Cache-Control', 'public, max-age=604800, s-maxage=2592000, stale-while-revalidate=86400');
  }

  res.setHeader('Content-Type', contentType);
  const stream = fs.createReadStream(filePath);
  stream.on('error', () => {
    res.statusCode = 500;
    res.end('Internal Server Error');
  });
  stream.pipe(res);
}

server.listen(PORT, () => {
  console.log(`[FIITJEE Serverbyt Node & Go Gateway] Listening on port ${PORT}`);
  console.log(`[Document Root] ${PUBLIC_DIR}`);
});
