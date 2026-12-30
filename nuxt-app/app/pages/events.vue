<template>
  <main>
    <SectionUpcoming />
    <SectionMehfil />
    <SectionPrivate />
  </main>
</template>

<script setup lang="ts">
import { featuredEvent as ev, site } from '~/data/site'

usePageAnimations()
usePageSeo('/events', 'Events & Private Mehfils | Mehfil-E-Baithak', 'Upcoming Mehfil-E-Baithak sittings, what to expect from the evening, and private mehfils for homes and companies.')

const { siteUrl } = useRuntimeConfig().public
const past = useEventPast()
useHead(() => ({
  script: past.value ? [] : [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'MusicEvent',
      'name': ev.name,
      'description': `${ev.tagline} Limited to 25 guests.`,
      'image': `${siteUrl}og-image.jpg`,
      'url': siteUrl,
      'startDate': ev.startISO,
      'endDate': ev.endISO,
      'eventStatus': 'https://schema.org/EventScheduled',
      'eventAttendanceMode': 'https://schema.org/OfflineEventAttendanceMode',
      'location': { '@type': 'Place', 'name': 'Page 2', 'address': { '@type': 'PostalAddress', 'addressLocality': 'Thakurli', 'addressRegion': 'Maharashtra', 'addressCountry': 'IN' } },
      'organizer': { '@type': 'Organization', 'name': 'Mehfil-E-Baithak', 'url': siteUrl, 'telephone': '+919326869492', 'email': site.email },
      'offers': { '@type': 'Offer', 'price': String(ev.price), 'priceCurrency': 'INR', 'availability': 'https://schema.org/LimitedAvailability', 'url': `${siteUrl}events/` }
    })
  }]
}))
</script>
