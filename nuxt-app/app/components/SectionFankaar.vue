<template>
  <section id="fankaar">
    <div class="wrap">
      <SectionHead main eyebrow="MASTERS OF SOUND • सुर-साधक" title="साज़-ए-महफ़िल · Voices & Chords" text="The real souls who bring classical compositions, acoustic strings, bansuri breaths, and tabla beats to life under our spotlights. Choose an artiste to open their diary." />
      <div class="voices">
        <button v-for="(v, i) in voices" :key="v.name" type="button" class="voice" :class="{ on: active === i }" :aria-pressed="active === i" aria-controls="diary" @click="select(i)">
          <img :src="asset(`images/${v.img}`)" :alt="`${v.name}, ${v.role}`" loading="lazy">
          <span class="name">{{ v.name }}</span>
          <span class="role">{{ v.role.toUpperCase() }}</span>
          <span class="mr">{{ v.roleMr }}</span>
        </button>
      </div>
      <div id="diary" class="diary" aria-live="polite">
        <img :src="asset(`images/${artist.img}`)" :alt="`${artist.name}, Mehfil performer`" loading="lazy">
        <div>
          <p class="eyebrow-s">{{ artist.instrument }} · ARTISTE DIARY (रोजनामचा)</p>
          <h3>{{ artist.title }}</h3>
          <p>{{ artist.text }}</p>
          <blockquote>"{{ artist.couplet }}"</blockquote>
          <div class="kv">
            <div><b>FAV POET • प्रिय कवी</b>{{ artist.poet }}</div>
            <div><b>PHILOSOPHY • संगीत तत्त्व</b>{{ artist.philosophy }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { voices } from '~/data/site'

const active = ref(0)
const artist = computed(() => voices[active.value]!)

async function select(i: number) {
  active.value = i
  await nextTick()
  ScrollTrigger.refresh()
}
</script>
