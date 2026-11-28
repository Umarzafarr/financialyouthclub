import { createContext, useContext, useEffect, useState } from 'react'

const Ctx = createContext(null)
export const PREVIEW_KEY = 'fyc-preview-content'

// Content lives in /public/content.json. The manager portal edits it and publishes
// a new version to GitHub, which redeploys the site. While editing, the portal can
// also store a draft in this browser so "Preview" shows unpublished changes.
export function ContentProvider({ children }) {
  const [content, setContent] = useState(null)
  useEffect(() => {
    const preview = new URLSearchParams(location.search).has('preview')
    if (preview) {
      try {
        const draft = localStorage.getItem(PREVIEW_KEY)
        if (draft) { setContent(JSON.parse(draft)); return }
      } catch {}
    }
    fetch('/content.json', { cache: 'no-cache' }).then(r => r.json()).then(setContent)
  }, [])
  return <Ctx.Provider value={{ content, setContent }}>{children}</Ctx.Provider>
}

export const useContent = () => useContext(Ctx).content
export const useSetContent = () => useContext(Ctx).setContent
