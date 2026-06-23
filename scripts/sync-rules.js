import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const rootDir = path.resolve(__dirname, '..')
const agentsMdPath = path.join(rootDir, 'AGENTS.md')

if (!fs.existsSync(agentsMdPath)) {
  console.error('[Error] AGENTS.md does not exist at root!')
  process.exit(1)
}

const agentsMdContent = fs.readFileSync(agentsMdPath, 'utf8')

// Target paths for copying/syncing
const targets = [
  path.join(rootDir, 'CLAUDE.md'),
  path.join(rootDir, '.cursorrules'),
  path.join(rootDir, '.copilotrules'),
  path.join(rootDir, '.agents', 'AGENTS.md'),
]

targets.forEach((targetPath) => {
  const dir = path.dirname(targetPath)
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
  fs.writeFileSync(targetPath, agentsMdContent, 'utf8')
  console.log(`[Sync] Synced to ${path.relative(rootDir, targetPath)}`)
})

console.log('[Sync] All AI rules synced successfully.')
