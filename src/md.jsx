import { marked } from 'marked'

marked.setOptions({ gfm: true, breaks: false })

export const slugify = s => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const renderer = new marked.Renderer()
renderer.heading = function ({ tokens, depth }) {
  const text = this.parser.parseInline(tokens)
  return `<h${depth} id="${slugify(text)}">${text}</h${depth}>`
}
renderer.table = function (token) {
  const html = marked.Renderer.prototype.table.call(this, token)
  return `<div class="tbl">${html}</div>`
}
renderer.link = function ({ href, title, tokens }) {
  const text = this.parser.parseInline(tokens)
  const ext = /^https?:/.test(href)
  return `<a href="${href}"${title ? ` title="${title}"` : ''}${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>${text}</a>`
}

export function toHtml(md = '') { return marked.parse(md, { renderer }) }
export function headings(md = '') {
  return [...md.matchAll(/^## (.+)$/gm)].map(m => {
    const text = m[1].replace(/\*\*/g, '').replace(/\*/g, '')
    return { text, id: slugify(marked.parseInline(m[1])) }
  })
}

export function Markdown({ text, className = 'prose' }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: toHtml(text) }} />
}
