import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function readRequestBody(req: IncomingMessage, maxBytes = 25 * 1024 * 1024): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;
    req.on('data', (chunk: Buffer) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function isLocalRequest(req: IncomingMessage): boolean {
  const host = (req.headers.host || '').split(':')[0].toLowerCase();
  const remote = req.socket.remoteAddress || '';
  const allowedHosts = ['localhost', '127.0.0.1', '[::1]', '::1'];
  const allowedRemote = ['127.0.0.1', '::1', '::ffff:127.0.0.1', ''];
  return allowedHosts.includes(host) && allowedRemote.includes(remote);
}

function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function portfolioLocalEditorPlugin(): Plugin {
  return {
    name: 'portfolio-local-editor',
    apply: 'serve',
    configureServer(server) {
      const rootDir = server.config.root;
      const dataFile = path.resolve(rootDir, 'src', 'data', 'portfolio.json');
      const uploadDir = path.resolve(rootDir, 'public', 'uploads');

      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !req.url.startsWith('/api/')) {
          return next();
        }

        if (!isLocalRequest(req)) {
          return sendJson(res, 403, { error: 'Hanya dapat diakses melalui localhost.' });
        }

        if (req.url === '/api/health' && req.method === 'GET') {
          return sendJson(res, 200, { ok: true, mode: 'local-dev' });
        }

        if (req.url === '/api/portfolio' && req.method === 'POST') {
          try {
            const raw = await readRequestBody(req);
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object' || !parsed.profile || !Array.isArray(parsed.projects)) {
              return sendJson(res, 400, { error: 'Format data portofolio tidak valid.' });
            }
            fs.mkdirSync(path.dirname(dataFile), { recursive: true });
            fs.writeFileSync(dataFile, JSON.stringify(parsed, null, 2) + '\n', 'utf8');
            return sendJson(res, 200, { ok: true });
          } catch (err) {
            return sendJson(res, 500, { error: err instanceof Error ? err.message : 'Gagal menyimpan data.' });
          }
        }

        if (req.url === '/api/upload' && req.method === 'POST') {
          try {
            const raw = await readRequestBody(req);
            const { filename, dataUrl } = JSON.parse(raw) as { filename?: string; dataUrl?: string };
            if (!filename || !dataUrl || typeof dataUrl !== 'string') {
              return sendJson(res, 400, { error: 'File tidak lengkap.' });
            }
            const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
            if (!match) {
              return sendJson(res, 400, { error: 'Format base64 dataUrl tidak valid.' });
            }

            const ext = path.extname(filename).toLowerCase().replace(/[^a-z0-9.]/g, '') || '.bin';
            const base = path
              .basename(filename, path.extname(filename))
              .toLowerCase()
              .replace(/[^a-z0-9_-]/g, '-')
              .replace(/-+/g, '-')
              .slice(0, 40) || 'asset';
            const safeName = `${Date.now()}-${base}${ext}`;

            fs.mkdirSync(uploadDir, { recursive: true });
            const targetPath = path.resolve(uploadDir, safeName);
            if (!targetPath.startsWith(uploadDir)) {
              return sendJson(res, 400, { error: 'Path tidak valid.' });
            }

            const buffer = Buffer.from(match[2], 'base64');
            fs.writeFileSync(targetPath, buffer);
            return sendJson(res, 200, { ok: true, url: `/uploads/${safeName}` });
          } catch (err) {
            return sendJson(res, 500, { error: err instanceof Error ? err.message : 'Gagal mengunggah file.' });
          }
        }

        return next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), portfolioLocalEditorPlugin()],
});
