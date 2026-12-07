import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import { defineConfig, type Plugin } from 'vite';
import dotenv from 'dotenv';
import { createCashfreeOrder, verifyCashfreeOrder } from './server/cashfreeHandler.js';

dotenv.config();

function cashfreeDevPlugin(): Plugin {
  return {
    name: 'cashfree-dev-middleware',
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const cleanUrl = (req.url || '').split('?')[0];
        if (
          cleanUrl === '/bhubaneswar' ||
          cleanUrl === '/bhubaneswar/' ||
          (cleanUrl.startsWith('/bhubaneswar/') && !path.extname(cleanUrl))
        ) {
          const bbsrIndex = path.resolve(__dirname, 'dist/bhubaneswar/index.html');
          if (fs.existsSync(bbsrIndex)) {
            res.setHeader('Content-Type', 'text/html; charset=UTF-8');
            res.statusCode = 200;
            res.end(fs.readFileSync(bbsrIndex, 'utf8'));
            return;
          }
        }
        next();
      });
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        // Serve FIITJEE Bhubaneswar 12-Suite OS SPA for /bhubaneswar and /bhubaneswar/* sub-paths
        const cleanUrl = (req.url || '').split('?')[0];
        if (
          cleanUrl === '/bhubaneswar' ||
          cleanUrl === '/bhubaneswar/' ||
          (cleanUrl.startsWith('/bhubaneswar/') && !path.extname(cleanUrl))
        ) {
          const bbsrIndex = path.resolve(__dirname, 'public/bhubaneswar/index.html');
          if (fs.existsSync(bbsrIndex)) {
            res.setHeader('Content-Type', 'text/html; charset=UTF-8');
            res.statusCode = 200;
            res.end(fs.readFileSync(bbsrIndex, 'utf8'));
            return;
          }
        }
        // Create Cashfree Order Endpoint
        if (req.url === '/api/create-cashfree-order' && req.method === 'POST') {
          let body = '';
          req.on('data', chunk => {
            body += chunk;
          });
          req.on('end', async () => {
            try {
              const data = JSON.parse(body || '{}');
              const result = await createCashfreeOrder(data);
              res.setHeader('Content-Type', 'application/json');
              res.statusCode = 200;
              res.end(JSON.stringify(result));
            } catch (err: any) {
              res.setHeader('Content-Type', 'application/json');
              res.statusCode = 500;
              res.end(JSON.stringify({ error: err.message || 'Order creation failed' }));
            }
          });
          return;
        }

        // Verify Cashfree Order Endpoint
        if (req.url?.startsWith('/api/verify-cashfree-order')) {
          try {
            const parsedUrl = new URL(req.url, 'http://localhost');
            const orderId = parsedUrl.searchParams.get('orderId');
            if (!orderId) {
              res.setHeader('Content-Type', 'application/json');
              res.statusCode = 400;
              res.end(JSON.stringify({ error: 'orderId parameter is required' }));
              return;
            }
            const result = await verifyCashfreeOrder(orderId);
            res.setHeader('Content-Type', 'application/json');
            res.statusCode = 200;
            res.end(JSON.stringify(result));
          } catch (err: any) {
            res.setHeader('Content-Type', 'application/json');
            res.statusCode = 500;
            res.end(JSON.stringify({ error: err.message || 'Order verification failed' }));
          }
          return;
        }

        next();
      });
    }
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(), 
      tailwindcss(),
      cashfreeDevPlugin()
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
