// Keeps content files in Nuxt Studio's canonical format, so Studio never shows "This file doesn't match standard
// Comark syntax". Studio builds that format from the site's content database (title first, then keys A to Z, schema
// defaults written out), so this reads the same database and runs Studio's own serializer.
//
//   pnpm content:check   fails if any file differs (run after a build or `nuxt prepare`, which fill the database)
//   pnpm content:format  rewrites the files that differ
import { readFile, writeFile } from 'node:fs/promises'
import { DatabaseSync } from 'node:sqlite'
import { createHash } from 'node:crypto'
import manifest from '../.nuxt/content/manifest.ts'

// Studio's serializer isn't a public export, so it's imported by path. If a Studio upgrade moves it, this import fails
// loudly (CI goes red) rather than formatting wrongly.
const { contentFromDocument, ensureComarkBody, sanitizeDocumentTree } = await import(
  new URL('../node_modules/nuxt-studio/dist/module/runtime/utils/document/index.js', import.meta.url).href
)

const write = process.argv.includes('--write')
const printHashes = process.argv.includes('--hashes')
const db = new DatabaseSync('.data/content/contents.sqlite', { readOnly: true })

const parse = (type, value) => {
  if (value === null || value === undefined) return value
  if (type === 'json') return JSON.parse(value)
  if (type === 'boolean') return Boolean(value)
  if (type === 'number') return Number(value)
  return value
}

const changed = []
for (const [name, collection] of Object.entries(manifest)) {
  if (name === 'info') continue
  const rows = db.prepare(`SELECT * FROM _content_${name}`).all()
  for (const row of rows) {
    const doc = {}
    for (const [key, value] of Object.entries(row)) doc[key] = parse(collection.fields[key], value)
    // ids look like `<collection>/<path in content/>`
    const fsPath = String(row.id).slice(name.length + 1)
    const text = await contentFromDocument(ensureComarkBody(sanitizeDocumentTree({ ...doc, fsPath }, collection)))
    if (printHashes) console.log(fsPath, createHash('sha256').update(text.trim()).digest('hex').slice(0, 12))
    const file = `content/${fsPath}`
    const current = await readFile(file, 'utf8')
    if (current.trim() === text.trim()) continue
    changed.push(file)
    if (write) await writeFile(file, text.trimEnd() + '\n')
  }
}

if (changed.length === 0) console.log('content: every file is in Studio format')
else if (write) console.log(`content: reformatted ${changed.length} file(s):\n  ${changed.join('\n  ')}`)
else {
  console.error(`content: ${changed.length} file(s) not in Studio format (run pnpm content:format):\n  ${changed.join('\n  ')}`)
  process.exitCode = 1
}
