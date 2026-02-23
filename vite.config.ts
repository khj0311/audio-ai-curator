import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import svgr from 'vite-plugin-svgr';
import fs from 'fs';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  return {
    plugins: [
      react(),
      svgr(),
      tailwindcss(),
      {
        name: 'save-json-api',
        configureServer: (server) => {
          server.middlewares.use('/api/save-style', (req, res) => {
            if (req.method === 'POST') {
              let body = '';
              req.on('data', (chunk) => (body += chunk.toString()));
              req.on('end', () => {
                try {
                  const { path: targetPath, data } = JSON.parse(body);
                  const filePath = path.resolve(__dirname, 'src/style-config.json');

                  const fileContent = fs.readFileSync(filePath, 'utf-8');
                  const config = JSON.parse(fileContent);

                  const keys = targetPath.split('.');
                  let current = config;
                  for (let i = 0; i < keys.length - 1; i++) {
                    current = current[keys[i]];
                  }
                  current[keys[keys.length - 1]] = data;

                  fs.writeFileSync(filePath, JSON.stringify(config, null, 2));

                  res.end(JSON.stringify({ success: true }));
                } catch {
                  res.statusCode = 500;
                  res.end('Internal Server Error');
                }
              });
            }
          });
        },
      },
    ],
    server: {
      port: 4000,
      host: true,
      open: true,
      // proxy: {
      //   '/api': {
      //     target: 'https://firstlook26.dev.novadocent.com',
      //     changeOrigin: true,
      //     secure: false,
      //     rewrite: (path) => path.replace(/^\/api/, ''),
      //   },
      // },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
        '@assets': path.resolve(__dirname, './src/assets'),
        '@components': path.resolve(__dirname, './src/components'),
        '@pages': path.resolve(__dirname, './src/pages'),
        '@hooks': path.resolve(__dirname, './src/hooks'),
      },
    },
    publicDir: mode === 'localdev' ? 'public-localdev' : 'public',
  };
});
