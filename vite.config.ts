import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import devServer from '@hono/vite-dev-server'
import path from 'node:path'

export default defineConfig({
  plugins: [
    react(),
    devServer({
      entry: 'src/server/index.ts',
      exclude: [
        /^\/(src|node_modules|@vite|@react-refresh).*/,
        /.*\.(ts|tsx|js|jsx|css|less|sass|scss|svg|png|jpg|jpeg|gif|webp|ico|woff|woff2|ttf|eot)$/,
        /^(?!\/api).*/
      ]
    })
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@client': path.resolve(__dirname, './src/client'),
      '@server': path.resolve(__dirname, './src/server'),
      '@shared': path.resolve(__dirname, './src/shared')
    }
  },
  build: {
    outDir: 'dist/client',
    emptyOutDir: true
  }
})
