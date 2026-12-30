<template>
<section id="baithak">
  <div class="wrap intro">
    <div class="copy">
      <div class="rule" style="margin-left:0;justify-content:flex-start"><b>❖</b></div>
      <p class="eyebrow-s">SINCE 27 DECEMBER 2025</p>
      <p class="philo">"हम अजनबी थे, सुरों ने पहचान कराई..."</p>
      <p class="lead">Some gatherings are heard. Some are felt.</p>
      <p>{{ about[0] }}</p>
      <p><NuxtLink class="btn" to="/about">Read our story</NuxtLink></p>
      <div class="stats">
        <div v-for="n in numbers" :key="n.label" class="stat"><b :data-count="n.value" data-suffix="+">0</b><span>{{ n.label }}</span></div>
      </div>
    </div>
    <div class="art">
      <svg class="diya" id="diya" viewBox="0 0 300 300" aria-hidden="true">
        <!-- halo -->
        <circle class="halo" cx="150" cy="172" r="124" fill="none" stroke="var(--gold)" stroke-width="1.2" opacity=".26"/>
        <circle class="halo" cx="150" cy="172" r="104" fill="none" stroke="var(--gold)" stroke-width="1.2" opacity=".14"/>
        <!-- glow pool, behind the flame -->
        <circle id="diyaGlow" cx="150" cy="166" r="74" fill="var(--gold)" opacity=".13"/>
        <!-- flame, standing on the wick at y=192 -->
        <g id="diyaFlame">
          <path d="M150 100 C158 132 171 152 171 169 C171 185 162 193 150 193 C138 193 129 185 129 169 C129 152 142 132 150 100 Z"
                fill="var(--ember)" opacity=".6"/>
          <path id="diyaFlameIn" d="M150 142 C155 159 161 167 161 174 C161 183 156 189 150 189 C144 189 139 183 139 174 C139 167 145 159 150 142 Z"
                fill="var(--gold-lit)"/>
        </g>
        <!-- lamp -->
        <g fill="none" stroke="var(--gold)" stroke-width="1.3" stroke-linecap="round">
          <path d="M150 200 V186"/>
          <path d="M96 200 C96 226 120 241 150 241 C180 241 204 226 204 200" fill="rgba(126,18,28,.42)"/>
          <path d="M88 200 H212"/>
          <path d="M110 216 C126 227 174 227 190 216" opacity=".55"/>
          <path d="M124 232 C134 237 166 237 176 232" opacity=".35"/>
          <path d="M138 241 h24" opacity=".7"/>
        </g>
      </svg>
    </div>
  </div>
</section>
</template>

<script setup lang="ts">
import { about, numbers } from '~/data/site'
</script>
