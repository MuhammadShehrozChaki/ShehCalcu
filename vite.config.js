import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { faqItems } from './src/content/faq.js'
import { pageTitle, toolPath, toolSeo } from './src/content/seo.js'
import { site } from './src/content/site.js'
import { tools } from './src/content/tools.js'

const jsonLd = (value) => JSON.stringify(value).replace(/</g, '\\u003c')

function toolSchema(id) {
  const tool = tools.find((item) => item.id === id)
  const seo = toolSeo[id]
  const url = `${site.url}${toolPath(id)}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: tool.title,
        url,
        description: seo.description,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript. Requires a modern web browser.',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: { '@type': 'Organization', name: site.name, url: `${site.url}/` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: site.name, item: `${site.url}/` },
          { '@type': 'ListItem', position: 2, name: tool.title, item: url },
        ],
      },
    ],
  }
}

function siteMetaPlugin() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: site.name,
        url: `${site.url}/`,
        description: site.description,
        publisher: {
          '@type': 'Organization',
          name: site.name,
          url: `${site.url}/`,
        },
      },
      {
        '@type': 'WebApplication',
        name: site.name,
        alternateName: 'Work Experience Calculator',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript. Requires a modern web browser.',
        url: `${site.url}/`,
        description: site.description,
        isAccessibleForFree: true,
        featureList: tools.map((tool) => tool.title),
        publisher: {
          '@type': 'Organization',
          name: site.name,
          url: `${site.url}/`,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  }

  const tokens = {
    __SITE_TITLE__: site.title,
    __SITE_DESCRIPTION__: site.description,
    __SITE_NAME__: site.name,
    __SITE_URL__: site.url,
    __SITE_SCHEMA__: jsonLd(schema),
  }

  let outDir = 'dist'

  return {
    name: 'site-meta',
    configResolved(config) {
      outDir = config.build.outDir
    },
    transformIndexHtml(html) {
      return Object.entries(tokens).reduce(
        (result, [token, value]) => result.split(token).join(value),
        html,
      )
    },
    // One static HTML file per calculator, so each has its own title, description,
    // canonical URL and structured data before any JavaScript runs.
    writeBundle() {
      const home = readFileSync(join(outDir, 'index.html'), 'utf8')
      for (const id of Object.keys(toolSeo)) {
        const seo = toolSeo[id]
        const url = `${site.url}${toolPath(id)}`
        const html = home
          .split(tokens.__SITE_SCHEMA__).join(jsonLd(toolSchema(id)))
          .split(site.title).join(pageTitle(seo.title))
          .split(site.description).join(seo.description)
          .split(`href="${site.url}/"`).join(`href="${url}"`)
          .split(`content="${site.url}/"`).join(`content="${url}"`)
        const dir = join(outDir, seo.slug)
        mkdirSync(dir, { recursive: true })
        writeFileSync(join(dir, 'index.html'), html)
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), siteMetaPlugin()],
  test: {
    environment: 'node',
    exclude: ['**/node_modules/**', '**/dist/**', '**/e2e/**'],
  },
})
