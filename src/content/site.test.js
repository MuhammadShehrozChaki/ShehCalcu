import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { site } from './site.js'

const read = (path) => readFileSync(new URL(`../../public/${path}`, import.meta.url), 'utf8')

describe('site URL', () => {
  it('robots.txt points at the sitemap on the live domain', () => {
    expect(read('robots.txt')).toContain(`Sitemap: ${site.url}/sitemap.xml`)
  })

  it('sitemap.xml lists the live home page', () => {
    expect(read('sitemap.xml')).toContain(`<loc>${site.url}/</loc>`)
  })

  it('title and description fit in search results', () => {
    expect(site.title.length).toBeLessThanOrEqual(60)
    expect(site.description.length).toBeGreaterThanOrEqual(120)
    expect(site.description.length).toBeLessThanOrEqual(160)
  })
})
