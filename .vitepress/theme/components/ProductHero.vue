<script setup>
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { PLUGINS } from '../data/plugins.js'
import { t, localePrefix } from '../data/i18n.js'

const props = defineProps({
  id: { type: String, required: true }
})

const { localeIndex } = useData()
const ui = computed(() => t(localeIndex.value))
const plugin = computed(() => (PLUGINS[localeIndex.value] || PLUGINS.root)[props.id])
const prefix = computed(() => localePrefix(localeIndex.value))
</script>

<template>
  <div v-if="plugin">
    <a class="back-link" :href="withBase(prefix + '/')">{{ ui.backToPlugins }}</a>

    <div class="product-hero">
      <div class="product-shot"><img :src="plugin.img" :alt="plugin.modelRef ? plugin.name + ' – ' + plugin.modelRef : plugin.name" /></div>
      <div class="product-info">
        <h1>{{ plugin.name }}</h1>
        <!-- 01/11/2026: el circuito de referencia, visible (los buscadores y quien llega desde ellos) -->
        <div v-if="plugin.modelRef" class="card-model product-model">{{ plugin.modelRef }}</div>
        <span class="card-tag">{{ plugin.tagline }}</span>
        <div class="card-badges" style="margin-top:.6rem;">
          <span class="chip">🪟 Win</span><span class="chip">🍎 Mac</span><span class="chip">🐧 Linux</span>
        </div>
        <p class="desc">{{ plugin.desc }}</p>

        <!-- 03/12/2026: aviso de actualizacion (plugin.update): que hay de nuevo y como actualizar -->
        <div v-if="plugin.update" class="update-notice">
          <div class="update-notice-title">{{ ui.whatsNew }} {{ plugin.update.version }}<span v-if="plugin.update.date"> · {{ plugin.update.date }}</span></div>
          <ul>
            <li v-for="(u, i) in plugin.update.items" :key="i" v-html="u"></li>
          </ul>
          <p>{{ plugin.update.note || ui.alreadyOwn }}
            <a v-if="plugin.update.notesUrl" :href="plugin.update.notesUrl" target="_blank" rel="noopener">{{ ui.releaseNotes }} ↗</a></p>
        </div>

        <div v-if="plugin.soon" class="callout">{{ ui.soonNotice }}</div>

        <!-- 21/12/2026: invitacion a probarlo con la propia guitarra (plugin.tryIt), arriba de los botones -->
        <div v-if="!plugin.soon && plugin.tryIt" class="try-it">
          <div class="try-it-title">Don't judge it by someone else's demo.</div>
          <p><b>Plug in your own guitar.</b> 30 days, everything unlocked, no sign-up.</p>
          <p>{{ plugin.tryIt }}</p>
        </div>

        <div class="product-cta-row">
          <span v-if="plugin.soon" class="chip soon" style="font-size:1.05rem;">{{ ui.comingSoon }}</span>
          <span v-else-if="plugin.free === false && plugin.price" class="chip free" style="font-size:1.05rem;">{{ plugin.price }}</span>
          <span v-else class="chip free" style="font-size:1.05rem;">{{ ui.free }}</span>
          <a v-if="!plugin.soon && plugin.downloadUrl" class="btn btn-primary" :href="plugin.downloadUrl" target="_blank" rel="noopener">{{ plugin.free === false ? ui.downloadTrial : ui.download }}</a>
          <!-- 12/10/2026: los plugins pagos llevan ademas el boton de compra (Payhip) -->
          <a v-if="!plugin.soon && plugin.buyUrl" class="btn btn-primary" :href="plugin.buyUrl" target="_blank" rel="noopener">{{ ui.buy }} · {{ plugin.price }}</a>
          <!-- 01/11/2026: los gratis sin clave (CS-26) llevan el TIP JAR de Payhip -->
          <a v-if="plugin.tipUrl" class="btn btn-ghost" :href="plugin.tipUrl" target="_blank" rel="noopener">{{ ui.tipJar }} ☕</a>
          <a class="btn btn-ghost" href="#manual">{{ ui.viewManual }} ↓</a>
        </div>
      </div>

      <!-- 11/10/2026: las especificaciones van en una franja de ancho completo, debajo de la
           imagen y el texto (antes, en la columna derecha, dejaban un hueco largo a la izquierda) -->
      <div class="spec-block spec-wide">
        <div class="eyebrow">{{ ui.specs }}</div>
        <ul class="spec-list">
          <li v-for="(s, i) in plugin.specs" :key="i">{{ s }}</li>
        </ul>
      </div>

      <!-- 12/10/2026: aviso opcional (plugin.notice) para quien no conoce el ampli -->
      <div v-if="plugin.notice" class="amp-notice spec-wide">
        <div class="amp-notice-title">{{ plugin.notice.title }}</div>
        <p v-html="plugin.notice.intro"></p>
        <ul>
          <li v-for="(n, i) in plugin.notice.items" :key="i" v-html="n"></li>
        </ul>
        <p v-html="plugin.notice.outro"></p>
      </div>
    </div>
  </div>
</template>
