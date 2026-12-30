<template>
  <div>
    <div class="cuttings">
      <button v-for="c in cuttings" :key="c.img" type="button" class="cutting" :aria-label="`Read the ${c.paper} article`" @click="show(c)">
        <img :src="asset(`images/${c.img}`)" :alt="`${c.paper} newspaper cutting: ${c.title}`" loading="lazy">
        <span class="cap">
          <span class="tag">{{ c.paper.toUpperCase() }}<template v-if="c.date"> · {{ c.date }}</template></span>
          <span class="ttl" :lang="c.lang">{{ c.title }}</span>
        </span>
      </button>
    </div>
    <dialog ref="box" class="reader" :aria-label="open?.paper" @click="box?.close()">
      <div class="page"><img v-if="open" :class="{ wide: open.wide }" :src="asset(`images/${open.img}`)" :alt="`${open.paper} newspaper cutting: ${open.title}`"></div>
      <button type="button" class="btn solid">Close</button>
    </dialog>
  </div>
</template>

<script setup lang="ts">
import { cuttings } from '~/data/site'

const box = ref<HTMLDialogElement>()
const open = ref<typeof cuttings[number]>()

function show(c: typeof cuttings[number]) {
  open.value = c
  box.value?.showModal()
}
</script>

<style scoped>
.cuttings{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:clamp(16px,2.6vw,26px)}
.cutting{padding:0;font:inherit;color:inherit;text-align:left;cursor:zoom-in;border:1px solid var(--hair);border-radius:4px;overflow:hidden;background:rgba(36,5,10,.35);transition:border-color .5s}
.cutting:hover{border-color:var(--gold)}
.cutting img{display:block;width:100%;aspect-ratio:5/4;object-fit:cover;object-position:top;background:#fff}
.cap{display:block;padding:18px 20px 22px}
.tag{display:block;font-size:.68rem;letter-spacing:.2em;color:var(--gold)}
.ttl{display:block;font-family:var(--deva);color:var(--gold-lit);font-size:1.1rem;line-height:1.5;margin-top:6px}
.reader{max-width:min(1000px,94vw);max-height:92dvh;padding:0;border:1px solid var(--gold);border-radius:4px;background:#fff;overflow:hidden;cursor:zoom-out}
.reader[open]{display:flex;flex-direction:column}
.reader::backdrop{background:rgba(20,2,5,.88)}
.page{overflow:auto;min-height:0}
.page img{display:block;max-width:100%;margin:auto}
.reader .btn{flex:none;justify-content:center;border-radius:0}
@media(max-width:700px){.page img.wide{max-width:none;width:900px}}
</style>
