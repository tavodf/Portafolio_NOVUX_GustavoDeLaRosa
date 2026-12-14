import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { execFile } from 'child_process';
import fs from 'fs';
import path from 'path';
import { defineConfig, Plugin } from 'vite';

function novuxCentralConsciousnessPlugin(): Plugin {
  const corpRoot = process.env.NOVUX_CORP_ROOT || path.resolve(__dirname, '../../01_NOVUX_SAS/NOVUX_CORPORATIVO');
  const scriptPath = path.join(corpRoot, '01_Consciousness_Corp', '01_AGENTS_CORE', 'agt_core_founder', 'novux_central_consciousness.py');
  const stateJsonPath = path.join(corpRoot, '01_Consciousness_Corp', '00_RESEARCH_LAB', 'AUDIT_APPS_PAUSADAS', 'central_consciousness_state.json');

  return {
    name: 'novux-central-consciousness-local',
    configureServer(server) {
      server.middlewares.use('/api/local-consciousness', (_req, res) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');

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

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), novuxCentralConsciousnessPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor-react': ['react', 'react-dom'],
            'vendor-motion': ['motion'],
            'vendor-markdown': ['react-markdown', 'remark-gfm'],
            'vendor-icons': ['lucide-react'],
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
