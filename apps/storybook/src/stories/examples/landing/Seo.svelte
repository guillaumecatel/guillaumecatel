<script lang="ts">
  import { m } from '../../../translations/messages.js'
  import { FAQ, PLANS, PRODUCT } from './data'

  /**
   * Structured data (schema.org) for rich results: the product with its
   * offers, the organization, and the FAQ.
   */
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: PRODUCT.name,
      description: PRODUCT.description(),
      url: PRODUCT.url,
      image: PRODUCT.image,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      offers: PLANS.filter((plan) => plan.price).map((plan) => ({
        '@type': 'Offer',
        name: plan.name(),
        price: plan.price?.monthly,
        priceCurrency: 'EUR',
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: PRODUCT.name,
      url: PRODUCT.url,
      logo: `${PRODUCT.url}/logo.png`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.map((item) => ({
        '@type': 'Question',
        name: item.question(),
        acceptedAnswer: { '@type': 'Answer', text: item.answer() },
      })),
    },
  ]

  // `</` would close the script element early.
  const jsonLd = (data: unknown) =>
    `<script type="application/ld+json">${JSON.stringify(data).replaceAll('</', '<\\/')}</` +
    'script>'
</script>

<svelte:head>
  <title>{PRODUCT.title()}</title>
  <meta
    name="description"
    content={PRODUCT.description()}
  >
  <link
    rel="canonical"
    href={PRODUCT.url}
  >
  <meta
    property="og:type"
    content="website"
  >
  <meta
    property="og:site_name"
    content={PRODUCT.name}
  >
  <meta
    property="og:title"
    content={PRODUCT.title()}
  >
  <meta
    property="og:description"
    content={PRODUCT.description()}
  >
  <meta
    property="og:url"
    content={PRODUCT.url}
  >
  <meta
    property="og:image"
    content={PRODUCT.image}
  >
  <meta
    name="twitter:card"
    content="summary_large_image"
  >
  {#each structuredData as data, index (index)}
    <!-- Serialized JSON of static content only. -->
    {@html jsonLd(data)}
  {/each}
</svelte:head>
