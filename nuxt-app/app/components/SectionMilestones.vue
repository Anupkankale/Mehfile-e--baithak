<template>
  <section id="milestones">
    <div class="wrap">
      <SectionHead eyebrow="नज़राना • नाते सुरांचे" title="Milestones & Achievements" text="Every number is a smile, a shared couplet, a quiet tear under candlelight, and a bridge built across modern isolation." />
      <div class="aadaab">
        <div v-for="m in milestones" :key="m.title"><h3>{{ m.title }}</h3><p>{{ m.text }}</p></div>
      </div>
      <p class="eyebrow-s center" style="margin:56px 0 22px">IN THE NEWS • वृत्तपत्रांतून</p>
      <PressCuttings />
      <p class="eyebrow-s center" style="margin-top:34px">ALSO FEATURED IN</p>
      <div class="partners" style="margin:14px 0 0"><span v-for="p in press" :key="p">{{ p }}</span></div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { milestones, press } from '~/data/site'
</script>

<style scoped>
h3{font-family:var(--serif);font-size:.78rem;letter-spacing:.2em;color:var(--gold);margin:0 0 10px;font-weight:400}
</style>
