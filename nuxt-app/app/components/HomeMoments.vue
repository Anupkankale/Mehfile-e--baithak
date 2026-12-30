<template>
  <section>
    <div class="wrap">
      <SectionHead eyebrow="नज़ारा • VISUAL POETRY • चित्रमैफिल" title="Moments That Stayed" />
      <div class="gallery">
        <article v-for="g in shots" :key="g.img" class="shot">
          <img :src="asset(`images/${g.img}`)" :alt="g.title" loading="lazy">
          <div><h3>{{ g.title }}</h3><p>{{ g.text }}</p></div>
        </article>
      </div>
      <div class="quotes">
        <blockquote v-for="m in seedMemories" :key="m.name">
          {{ m.text }}
          <cite>{{ m.name }}<small>{{ m.place.toUpperCase() }}</small></cite>
        </blockquote>
      </div>
      <p class="center more"><NuxtLink class="btn" to="/gallery">See the gallery &amp; guestbook</NuxtLink></p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { gallery, seedMemories } from '~/data/site'

const shots = gallery.filter(g => ['events', 'audience', 'moments'].includes(g.cat))
</script>

<style scoped>
.quotes{margin-top:clamp(16px,2.6vw,26px)}
</style>
