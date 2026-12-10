import { createContext, useCallback, useEffect, useState } from 'react'
import { site } from '../content/site.js'
import { pageTitle, toolIdFromPath, toolPath, toolSeo } from '../content/seo.js'
import { TOOL_IDS, getTool } from '../content/tools.js'

/** The calculator this URL is about, or null on the home page. Read by ToolShell for the h1. */
export const PageToolContext = createContext(null)

// Links shared before tool pages existed used #tool-<id> on the home page.
function toolIdFromLegacyHash(hash) {
  const value = (hash || '').replace(/^#/, '')
  if (!value.startsWith('tool-')) return null
  const id = value.slice(5)
  return getTool(id).id === id ? id : null
}

function readLocation() {
  if (typeof window === 'undefined') return null
  return toolIdFromPath(window.location.pathname) || toolIdFromLegacyHash(window.location.hash)
}

function setMeta(selector, attribute, value) {
  document.querySelector(selector)?.setAttribute(attribute, value)
}

// The built HTML already carries the right tags for each page; this keeps
// them right after in-app navigation, which does not reload the page.
function syncHead(pageToolId) {
  const seo = pageToolId ? toolSeo[pageToolId] : null
  const title = seo ? pageTitle(seo.title) : site.title
  const description = seo ? seo.description : site.description
  const url = `${site.url}${pageToolId ? toolPath(pageToolId) : '/'}`
  document.title = title
  setMeta('meta[name="description"]', 'content', description)
  setMeta('link[rel="canonical"]', 'href', url)
  setMeta('meta[property="og:url"]', 'content', url)
  setMeta('meta[property="og:title"]', 'content', title)
  setMeta('meta[property="og:description"]', 'content', description)
}

export function useToolRoute() {
  const [pageToolId, setPageToolId] = useState(readLocation)

  useEffect(() => {
    // Move an old #tool-<id> link onto the tool's own address.
    const legacy = toolIdFromLegacyHash(window.location.hash)
    if (legacy && !toolIdFromPath(window.location.pathname)) {
      window.history.replaceState(null, '', toolPath(legacy))
    }
    function onPopState() {
      setPageToolId(readLocation())
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    syncHead(pageToolId)
  }, [pageToolId])

  const navigate = useCallback((id) => {
    if (window.location.pathname !== toolPath(id)) window.history.pushState(null, '', toolPath(id))
    setPageToolId(id)
  }, [])

  return { pageToolId, selectedId: pageToolId || TOOL_IDS.experience, navigate }
}
