import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const externalDataPath = './countries.json'
const localDataPath = path.resolve(__dirname, 'countries.json')

function getCountriesFile() {
  if (fs.existsSync(externalDataPath)) {
    return externalDataPath
  }
  return localDataPath
}

function countriesDataPlugin() {
  const handleJsonRequest = (req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return next()
    }
    try {
      const json = fs.readFileSync(getCountriesFile(), 'utf-8')
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      res.setHeader('Cache-Control', 'no-store')
      res.end(json)
    } catch {
      res.statusCode = 404
      res.end(JSON.stringify({ error: 'countries.json not found' }))
    }
  }

  return {
    name: 'countries-data-plugin',
    configureServer(server) {
      server.middlewares.use('/countries.json', handleJsonRequest)
    },
    configurePreviewServer(server) {
      server.middlewares.use('/countries.json', handleJsonRequest)
    },
    generateBundle() {
      const file = getCountriesFile()
      if (fs.existsSync(file)) {
        this.emitFile({
          type: 'asset',
          fileName: 'countries.json',
          source: fs.readFileSync(file, 'utf-8'),
        })
      }
    },
  }
}

export default defineConfig({
  plugins: [
    countriesDataPlugin(),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
})
