<template>
  <section>
    <div class="wrap">
      <SectionHead eyebrow="MASTERS OF SOUND • सुर-साधक" title="साज़-ए-महफ़िल · The Artists" text="The real souls who bring the voice, bansuri, tabla, piano and guitar to life under our spotlights." />
      <div class="voices">
        <NuxtLink v-for="v in voices" :key="v.name" to="/artists" class="voice">
          <img :src="asset(`images/${v.img}`)" :alt="`${v.name}, ${v.role}`" loading="lazy">
          <span class="name">{{ v.name }}</span>
          <span class="role">{{ v.role.toUpperCase() }}</span>
        </NuxtLink>
      </div>
      <p class="center more"><NuxtLink class="btn" to="/artists">Read their diaries</NuxtLink></p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { voices } from '~/data/site'
</script>
