<template>
  <section class="band">
    <div class="wrap">
      <SectionHead
        eyebrow="आमंत्रण • COME SIT WITH US • स्नेहबंध"
        :title="past ? 'अगली महफ़िल जल्द ही...' : ev.name"
        :text="past ? 'The date for our next mehfil will be announced soon. You can also bring a private mehfil to your home or team.' : `${ev.date} · ${ev.venue}`"
      />
      <div class="hero-actions" style="margin-top:0">
        <NuxtLink class="btn solid" to="/events">Events &amp; private mehfils</NuxtLink>
        <NuxtLink class="btn" to="/contact">Contact us</NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { featuredEvent as ev } from '~/data/site'

const past = useEventPast()
</script>
