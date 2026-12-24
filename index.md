---
title: Main St Audio Labs – Tube Amp Plugins (Deluxe Reverb, Vibroverb, Princeton Reverb, Tweed Deluxe 5E3, Champ 5F1) & Guitar Pedal Plugins (Klon, Tube Screamer, Zonk Machine Fuzz, Uni-Vibe)
description: "Guitar amp and pedal plugins rebuilt part by part from the real circuits: the 1965 Fender Deluxe Reverb, the 1964 Vibroverb and Princeton Reverb, the Tweed Deluxe 5E3 and the Tweed Champ 5F1, plus Klon Centaur and Tube Screamer TS9 overdrives, a 1965 Zonk Machine germanium fuzz, a Uni-Vibe, the CS-26 compressor, a bias tremolo, a 1963 spring reverb and a tuner, and the PreBass 1 bass preamp. VST3 and AU for Windows, macOS and Linux."
---

<!-- 01/11/2026: el home se divide en amplificadores y pedales. Las dos secciones van en el HTML (sin pestañas)
     para que los buscadores lean los nombres de los amplis; arriba, dos "puertas" que llevan a cada una. -->

<div class="hero">
  <p class="eyebrow">Independent Audio Lab</p>
  <div class="brand-mark">Main St Audio Labs</div>
  <p class="brand-tagline">Audio Tools, Signal Processors &amp; Engineering Notebooks Inspired by Classic Recordings</p>
  <div class="hero-meta"><span class="chip">VST3 · AU</span><span class="chip">Windows · macOS · Linux</span></div>
</div>

<div class="catalog-doors">
  <a class="door door-amp" href="#amplifiers">
    <span class="door-kicker">Tube amplifiers</span>
    <span class="door-title">Amplifiers</span>
    <span class="door-list">Deluxe Reverb '65 · Vibroverb '64 · Princeton Reverb '64 · Tweed Deluxe 5E3 · Tweed Champ 5F1</span>
    <span class="door-go">See the amps ↓</span>
  </a>
  <a class="door door-fx" href="#pedals">
    <span class="door-kicker">Stompboxes &amp; studio effects</span>
    <span class="door-title">Pedals &amp; Effects</span>
    <span class="door-list">Bass preamp · Overdrives · Fuzz · Vibe · Compressor · Bias tremolo · Spring reverb · Tuner</span>
    <span class="door-go">See the pedals ↓</span>
  </a>
</div>

<section id="amplifiers" class="catalog-section">
  <div class="catalog-head">
    <p class="eyebrow">Tube by tube</p>
    <h2>Tube Amp Plugins</h2>
    <p class="catalog-intro">Classic tube amps rebuilt tube by tube and solved in real time, not sampled. From Fender®: the 1965 blackface <b>Deluxe Reverb</b> and the 1964 blackface <b>Vibroverb</b> and <b>Princeton Reverb</b> (all three with a pedalboard in front), the 1950s tweed <b>Deluxe 5E3</b> and the 1956 tweed <b>Champ 5F1</b>. They clean up with your guitar's volume, sag when you dig in and break up like the real amps.</p>
    <div class="try-it">
      <div class="try-it-title">Don't judge them by someone else's demo.</div>
      <p><b>Plug in your own guitar.</b> Paid amps: 30 days, everything unlocked, no sign-up.</p>
    </div>
  </div>

<PluginGrid category="amp" />

</section>

<section id="pedals" class="catalog-section">
  <div class="catalog-head">
    <p class="eyebrow">Part by part</p>
    <h2>Pedals &amp; Effects</h2>
    <p class="catalog-intro">Stompboxes and outboard effects for your guitar track or your mix: two classic overdrives rebuilt part by part, the 1994 <b>Klon Centaur</b> and the 1982 <b>Ibanez TS9 Tube Screamer</b>; the 1965 <b>Zonk Machine</b> germanium fuzz; the late-1960s <b>Uni-Vibe</b>, with its lamp and photocells; the <b>CS-26</b> transparent compressor, our own design; the bias tremolo of the 1964 Princeton Reverb as a pedal; the 1963 outboard spring reverb; and a needle tuner that costs no CPU. For bass, the <b>PreBass 1</b> preamp and overdrive, with its own cabinet impulse responses.</p>
  </div>

<PluginGrid category="fx" />

</section>

<NewsletterSubscribe />

<div class="rock-home-banner" style="margin-top: 1.5rem;">
  <div class="eyebrow" style="font-size: 1.1rem;">Independent Audio Engineering Lab</div>
  <p style="max-width: 600px; margin: 0.75rem auto 1rem; color: var(--vp-c-text-2);">We craft precision studio audio software with zero bloatware, no recurring subscriptions, and no invasive DRM. Reach out:</p>
  <div class="rock-copy-email-wrapper" style="justify-content: center; margin-bottom: 1rem;">
    <span class="rock-email-text">mainstaudiolabs@gmail.com</span>
    <button class="rock-copy-btn" @click="copyEmail">{{ btnText }}</button>
  </div>
  <a href="/support" class="btn btn-ghost">Need help? Support</a>
</div>

<script setup>
import { ref } from 'vue'
const btnText = ref('Copy Email')
function copyEmail() {
  navigator.clipboard.writeText('mainstaudiolabs@gmail.com')
  btnText.value = 'Copied!'
  setTimeout(function() { btnText.value = 'Copy Email' }, 2000)
}
</script>
