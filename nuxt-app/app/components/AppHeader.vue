<template>
  <header id="nav" class="nav" :class="{ open }">
    <div class="wrap">
      <NuxtLink class="brand" to="/">महफ़िल-ए-बैठक<small>MEHFIL-E-BAITHAK</small></NuxtLink>
      <nav id="menu" aria-label="Main">
        <ul>
          <li v-for="l in navLinks" :key="l.to"><NuxtLink class="lnk" :to="l.to" @click="open = false">{{ l.label }}</NuxtLink></li>
        </ul>
      </nav>
      <NuxtLink class="btn" to="/events">Reserve Seat</NuxtLink>
      <button class="burger" type="button" aria-controls="menu" :aria-expanded="open" :aria-label="open ? 'Close menu' : 'Open menu'" @click="open = !open"><i /><i /></button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { navLinks } from '~/data/site'

const open = ref(false)
const route = useRoute()
watch(() => route.path, () => { open.value = false })
</script>
