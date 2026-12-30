<template>
  <div>
    <div class="jaali" />
    <div id="notes" class="notes" />
    <div class="grain" />
    <AppHeader />
    <slot />
    <AppFooter />
    <MusicToggle />
  </div>
</template>

<script setup lang="ts">
useLayoutAnimations()
</script>
