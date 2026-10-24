import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { faqItems } from './src/content/faq.js'
import { site } from './src/content/site.js'
import { tools } from './src/content/tools.js'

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
    __SITE_SCHEMA__: JSON.stringify(schema).replace(/</g, '\\u003c'),
  }

  return {
    name: 'site-meta',
    transformIndexHtml(html) {
      return Object.entries(tokens).reduce(
        (result, [token, value]) => result.split(token).join(value),
        html,
      )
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
