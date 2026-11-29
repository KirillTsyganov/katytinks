import { marked } from 'marked'

// Vite replaces this call at build time with { './projects/x.md': '<file text>', ... }.
const files = import.meta.glob('./projects/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

// Values are JSON ("text", ["a", "b"]); anything else is kept as a plain string.
function parseValue(raw) {
  try {
    return JSON.parse(raw)
  } catch {
    return raw
  }
}

function parseFrontMatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) return { meta: {}, body: source }

  const meta = {}
  for (const line of match[1].split(/\r?\n/)) {
    const i = line.indexOf(':')
    if (i === -1) continue
    meta[line.slice(0, i).trim()] = parseValue(line.slice(i + 1).trim())
  }
  return { meta, body: match[2] }
}

// Accepts a JSON array, a comma-separated string, or nothing; always returns an array.
function toList(value) {
  if (Array.isArray(value)) return value
  if (typeof value === 'string' && value.trim()) {
    return value.split(',').map((item) => item.trim()).filter(Boolean)
  }
  return []
}

export const projects = Object.entries(files).map(([path, source]) => {
  const { meta, body } = parseFrontMatter(source)
  const slug = path.split('/').pop().replace(/\.md$/, '')
  return { slug, ...meta, stack: toList(meta.stack), html: marked.parse(body) }
})

export function getProject(slug) {
  return projects.find((project) => project.slug === slug)
}
