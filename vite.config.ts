import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { serveProjects } from './scripts/serve-projects.mjs'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), {
    name: 'project-registry',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        if (!serveProjects(request, response)) next()
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use((request, response, next) => {
        if (!serveProjects(request, response)) next()
      })
    },
  }],
  server: {
    fs: {
      deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/data/*.local.json*', '**/data/project-changes.lock', '**/data/project-documents/**'],
    },
  },
})
