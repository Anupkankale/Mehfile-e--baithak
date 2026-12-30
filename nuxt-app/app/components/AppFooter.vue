<template>
  <footer class="foot">
    <div class="wrap">
      <div class="cols">
        <div class="about">
          <NuxtLink to="/" class="id">
            <img :src="asset('images/logo.png')" alt="" width="72" height="72">
            <span>महफ़िल-ए-बैठक<small>MEHFIL-E-BAITHAK</small></span>
          </NuxtLink>
          <p>A Mumbai-based musical collective bringing people together through ghazals, Sufi melodies, Bollywood classics, shayari and storytelling.</p>
        </div>
        <nav aria-label="Footer">
          <h2>EXPLORE</h2>
          <ul class="links">
            <li v-for="l in navLinks" :key="l.to"><NuxtLink :to="l.to">{{ l.label }}</NuxtLink></li>
          </ul>
        </nav>
        <div>
          <h2>CONTACT</h2>
          <ul>
            <li><a :href="site.phoneHref">{{ site.phone }}</a></li>
            <li><a :href="site.phone2Href">{{ site.phone2 }}</a></li>
            <li><a :href="`mailto:${site.email}`">{{ site.email }}</a></li>
            <li>{{ site.location }}</li>
          </ul>
        </div>
        <div>
          <h2>FOLLOW</h2>
          <ul>
            <li><a :href="site.instagram" target="_blank" rel="noopener">Instagram</a></li>
            <li><a :href="whatsappLink('Hi Mehfil-E-Baithak')" target="_blank" rel="noopener">WhatsApp</a></li>
          </ul>
        </div>
      </div>
      <p class="bye" lang="mr">दिवे मंद झाले, शेवटचा सूर विरला, संवाद अजून चालू आहेत. पुन्हा भेटू पुढील मैफिलीत...</p>
      <div class="base">
        <p>© {{ new Date().getFullYear() }} Mehfil-E-Baithak. All Rights Reserved.</p>
        <p>Web craft by <span id="heart" class="heart">💗</span> <a href="https://anupkankale.com" target="_blank" rel="noopener">Anup Kankale</a></p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { navLinks, site } from '~/data/site'
</script>

<style scoped>
.foot{position:relative;z-index:2;border-top:1px solid var(--hair);background:rgba(20,2,5,.55);padding:clamp(48px,6vw,76px) 0 0;font-size:.95rem;color:rgba(242,226,196,.8)}
.cols{display:grid;grid-template-columns:1.7fr .8fr 1.2fr .7fr;gap:40px clamp(28px,5vw,64px)}
.id{display:flex;align-items:center;gap:14px;text-decoration:none;font-family:var(--deva);font-size:1.35rem;line-height:1.3;color:var(--gold-lit)}
.id img{width:72px;height:72px;object-fit:contain}
.id small{display:block;font-family:var(--sans);font-size:.66rem;letter-spacing:.26em;color:var(--soft)}
.about p{margin:18px 0 0;max-width:38ch}
h2{font-family:var(--serif);font-weight:400;font-size:.78rem;letter-spacing:.24em;color:var(--gold);margin:0 0 12px}
ul{list-style:none;margin:0;padding:0}
li{padding:4px 0}
a{text-decoration:none;transition:color .3s}
li a:hover,li a.router-link-active,.base a:hover{color:var(--gold-lit)}
.bye{font-family:var(--deva);color:var(--gold-lit);text-align:center;font-size:1.1rem;line-height:1.7;margin:clamp(36px,5vw,56px) 0 0}
.base{display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px 28px;margin-top:28px;padding:22px 170px 26px 0;border-top:1px solid var(--hair);font-size:.85rem}
.base p{margin:0}
.base a{color:var(--gold-lit);border-bottom:1px solid var(--hair)}
.heart{display:inline-block;margin:0 .3em}
@media(max-width:960px){.cols{grid-template-columns:1fr 1fr}.about{grid-column:1/-1}}
@media(max-width:560px){
  .cols{grid-template-columns:1fr 1.5fr;gap:34px 20px}
  .cols nav{grid-column:1/-1}
  .links{display:grid;grid-template-columns:repeat(3,1fr)}
  .cols>div:nth-child(3){order:3}.cols>div:nth-child(4){order:2}
  li{padding:8px 0}
  .bye{text-align:left}
  .base{flex-direction:column;padding:20px 0 84px}
}
</style>
