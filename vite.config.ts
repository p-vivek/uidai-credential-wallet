import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { mockCredentials } from './src/api/mockCredentials';

function mockCredentialsMiddleware() {
  return (req: any, res: any) => {
    if (req.method !== 'GET') {
      res.statusCode = 405;
      res.end('Method not allowed');
      return;
    }
    if (req.url?.includes('apiError=true')) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ message: 'Mock API failure' }));
      return;
    }
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify(mockCredentials));
  };
}

export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true' ? '/uidai-credential-wallet/' : '/',
  plugins: [
    react(),
    {
      name: 'mock-credentials-api',
      configureServer(server) {
        server.middlewares.use('/api/credentials', mockCredentialsMiddleware());
      },
      configurePreviewServer(server) {
        server.middlewares.use('/api/credentials', mockCredentialsMiddleware());
      }
    }
  ],
  server: { port: 5173 }
});
