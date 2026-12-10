import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { site } from './site.js'
import { pageTitle, toolIdFromPath, toolPath, toolSeo } from './seo.js'
import { tools } from './tools.js'

const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

describe('tool pages', () => {
  it('every calculator has search data', () => {
    expect(Object.keys(toolSeo).sort()).toEqual(tools.map((tool) => tool.id).sort())
  })

  it('titles and descriptions fit Google results and are unique', () => {
    const titles = new Set()
    for (const [id, seo] of Object.entries(toolSeo)) {
      const full = pageTitle(seo.title)
      expect(full.length, id).toBeLessThanOrEqual(60)
      expect(seo.description.length, id).toBeGreaterThanOrEqual(120)
      expect(seo.description.length, id).toBeLessThanOrEqual(160)
      expect(seo.description, id).not.toMatch(/["<>]/)
      expect(seo.title, id).not.toMatch(/["<>]/)
      expect(titles.has(full), id).toBe(false)
      titles.add(full)
    }
    expect(titles.has(site.title)).toBe(false)
  })

  it('paths round-trip and unknown paths are ignored', () => {
    for (const id of Object.keys(toolSeo)) expect(toolIdFromPath(toolPath(id))).toBe(id)
    expect(toolIdFromPath('/gpa-calculator')).toBe('gpa')
    expect(toolIdFromPath('/')).toBeNull()
    expect(toolIdFromPath('/nope/')).toBeNull()
  })

  it('the sitemap lists every tool page', () => {
    for (const id of Object.keys(toolSeo)) {
      expect(sitemap).toContain(`<loc>${site.url}${toolPath(id)}</loc>`)
    }
  })
})
