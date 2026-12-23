import { existsSync } from 'node:fs'
import { spawn } from 'node:child_process'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const viteCli = resolve(projectRoot, 'node_modules', 'vite', 'bin', 'vite.js')
const port = process.env.PORT || '4173'

if (!/^\d+$/.test(port)) {
  console.error(`Invalid PORT value: "${port}"`)
  process.exit(1)
}

if (!existsSync(viteCli)) {
  console.error('Vite is not installed. Run "npm ci" before starting the preview server.')
  process.exit(1)
}

const server = spawn(
  process.execPath,
  [viteCli, 'preview', '--host', '0.0.0.0', '--port', port],
  { stdio: 'inherit' },
)

server.on('error', (error) => {
  console.error(`Preview server failed to start: ${error.message}`)
  process.exitCode = 1
})

server.on('exit', (code, signal) => {
  process.exitCode = signal ? 1 : (code ?? 1)
})
