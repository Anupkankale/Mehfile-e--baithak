<template>
  <div class="sec-head">
    <div class="rule"><b>❖</b></div>
    <p v-if="eyebrow" class="eyebrow-s">{{ eyebrow }}</p>
    <component :is="main ? 'h1' : 'h2'" data-split>{{ title }}</component>
    <p v-if="text">{{ text }}</p>
  </div>
</template>

<script setup lang="ts">
// `main` marks the page's own heading (h1)
defineProps<{ title: string, eyebrow?: string, text?: string, main?: boolean }>()
</script>
