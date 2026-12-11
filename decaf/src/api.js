// Thin fetch wrapper that talks to the shared BE-decaf Express API.
// The public site reads content (site identity, quick links, law catalog)
// from this backend so edits made in the separate CMS app show up here.
// If the backend is unreachable, callers fall back to the bundled defaults
// in src/data/law.js so the site still works standalone.

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4790'

async function request(path) {
  const res = await fetch(`${API_BASE}${path}`)
  if (!res.ok) throw new Error(`API ${path} failed: ${res.status}`)
  return res.json()
}

export const fetchSiteSettings = () => request('/api/site-settings')
export const fetchQuickLinks = () => request('/api/quick-links')
export const fetchLaws = () => request('/api/laws')

export { API_BASE }
