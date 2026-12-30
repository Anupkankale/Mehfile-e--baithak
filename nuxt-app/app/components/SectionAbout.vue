<template>
  <section id="about">
    <div class="wrap">
      <SectionHead main eyebrow="ABOUT US · SINCE 27 DECEMBER 2025" title="Some gatherings are heard. Some are felt." />
      <div class="intro">
        <div class="copy"><p v-for="p in about" :key="p">{{ p }}</p></div>
        <div class="photo"><img :src="asset('images/stageteam.webp')" alt="The Mehfil-E-Baithak team bowing on stage"></div>
      </div>
      <div class="team" style="margin-top:clamp(44px,6vw,72px)">
        <article v-for="p in purpose" :key="p.title" class="card">
          <h2>{{ p.title }}</h2>
          <span class="role">{{ p.role }}</span>
          <p v-for="t in p.text" :key="t">{{ t }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { about, purpose } from '~/data/site'
</script>

<style scoped>
.card h2{font-family:var(--serif);font-weight:400;color:var(--gold-lit);font-size:1.5rem;margin:0 0 4px}
.team{grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))}
</style>
