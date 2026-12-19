import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { execFile } from 'child_process';
import fs from 'fs';
import path from 'path';
import { defineConfig, Plugin, PluginOption } from 'vite';

function novuxCentralConsciousnessPlugin(): Plugin {
  const corpRoot = process.env.NOVUX_CORP_ROOT?.trim();
  const scriptPath = corpRoot
    ? path.join(corpRoot, '01_Consciousness_Corp', '01_AGENTS_CORE', 'agt_core_founder', 'novux_central_consciousness.py')
    : '';
  const stateJsonPath = corpRoot
    ? path.join(corpRoot, '01_Consciousness_Corp', '00_RESEARCH_LAB', 'AUDIT_APPS_PAUSADAS', 'central_consciousness_state.json')
    : '';

  return {
    name: 'novux-central-consciousness-local',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/local-consciousness', (_req, res) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');

        if (!corpRoot) {
          res.statusCode = 404;
          res.end(JSON.stringify({ status: 'disabled', message: 'NOVUX_CORP_ROOT no configurado en entorno local.' }));
          return;
        }

        const sendJsonFile = () => {
          try {
            if (fs.existsSync(stateJsonPath)) {
              const raw = fs.readFileSync(stateJsonPath, 'utf-8');
              res.statusCode = 200;
              res.end(raw);
              return;
            }
          } catch (_) {}
          res.statusCode = 404;
          res.end(JSON.stringify({ status: 'error', message: 'No se encontró el estado local.' }));
        };

        if (fs.existsSync(scriptPath)) {
          execFile('python', [scriptPath], { timeout: 8000 }, () => {
            sendJsonFile();
          });
        } else {
          sendJsonFile();
        }
      });
    },
  };
}

export default defineConfig(({ command }) => {
  const plugins: PluginOption[] = [react(), tailwindcss()];
  if (command === 'serve') {
    plugins.push(novuxCentralConsciousnessPlugin());
  }

  return {
    plugins,
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            const normalized = id.replace(/\\/g, '/');
            if (normalized.includes('/node_modules/')) {
              if (normalized.includes('/react/') || normalized.includes('/react-dom/') || normalized.includes('/scheduler/')) {
                return 'vendor-react';
              }
              if (normalized.includes('/motion/') || normalized.includes('/framer-motion/')) {
                return 'vendor-motion';
              }
              if (
                normalized.includes('/react-markdown/') ||
                normalized.includes('/remark-') ||
                normalized.includes('/rehype-') ||
                normalized.includes('/unified/') ||
                normalized.includes('/mdast-') ||
                normalized.includes('/micromark') ||
                normalized.includes('/hast-')
              ) {
                return 'vendor-markdown';
              }
              if (normalized.includes('/lucide-react/')) {
                return 'vendor-icons';
              }
              if (normalized.includes('/@vercel/')) {
                return 'vendor-vercel';
              }
            }
            if (normalized.endsWith('/src/blogData.ts')) return 'data-blog';
            if (normalized.endsWith('/src/newsData.ts')) return 'data-news';
            if (normalized.endsWith('/src/data.ts')) return 'data-catalog';
            if (normalized.endsWith('/src/cvMasterData.ts')) return 'data-cv';
            return undefined;
          },
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
