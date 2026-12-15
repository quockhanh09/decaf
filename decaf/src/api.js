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

function normalizeLaw(law) {
  const articles = Array.isArray(law?.articles) ? law.articles : []
  const tocArticles = Array.isArray(law?.tocArticles)
    ? law.tocArticles
    : articles.map((article) => ({
        id: article.id,
        label: `${article.no || ''}${article.title ? ` ${article.title}` : ''}`.trim(),
      }))

  return {
    ...law,
    articles,
    historyOptions: Array.isArray(law?.historyOptions) ? law.historyOptions : [],
    tocArticles,
  }
}

export const fetchSiteSettings = () => request('/api/site-settings')
export const fetchQuickLinks = () => request('/api/quick-links')
export const fetchLaws = async () => {
  const laws = await request('/api/laws')
  return Array.isArray(laws) ? laws.map(normalizeLaw) : []
}

export { API_BASE }
