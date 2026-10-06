import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { faqItems } from './src/content/faq.js'
import { site } from './src/content/site.js'

function siteMetaPlugin() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'Work Experience Calculator',
        alternateName: site.name,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript. Requires a modern web browser.',
        url: `${site.url}/`,
        description: site.description,
        isAccessibleForFree: true,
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
  },
})
