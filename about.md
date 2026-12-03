---
layout: doc
sidebar: false
aside: false
title: About - Main St Audio Labs
---

<script setup>
import { ref } from 'vue'
const btnText = ref('Copy Email')
function copyEmail() {
  navigator.clipboard.writeText('mainstaudiolabs@gmail.com')
  btnText.value = 'Copied!'
  setTimeout(function() { btnText.value = 'Copy Email' }, 2000)
}
</script>


<div class="prose-page">

# About Main St Audio Labs

Hi, I'm **Emiliano Tegli**. I play guitar, I write software, and for years I have been chasing the sound of the records I grew up with. Main St Audio Labs is where those two things meet.

---

## What we do

We take classic electronic circuits, the amps and pedals behind the guitar sounds of the 1950s, 60s and 70s, and rebuild them in digital, part by part.

We don't sample them and we don't fake them with a pile of EQ curves. We start from the original schematic: every tube, transformer, capacitor and resistor that shapes the sound. Then we write the code that solves that circuit in real time, the same way the real one behaves when electricity runs through it. That is why the amps clean up when you roll back your guitar's volume, sag when you dig in, and break up the way the originals do.

It is slow, detailed work, and it is the part we enjoy the most. Each plugin starts at the workbench with the schematic and ends with a guitar plugged in, playing along with the records until it feels right.

---

## Why the name

The name comes from the Rolling Stones' *Exile on Main St.*, recorded in a basement in the south of France in 1971. Greasy, loud, alive. That is the sound we keep going back to, and the reason all of this started.

---

## How we build them

* **Simple to use.** A few knobs, like the real thing. No endless menus or hundreds of presets to scroll through.
* **Free to play.** No registration walls and no subscriptions. Plug in, turn the knobs, and play.

---

<NewsletterSubscribe />

---

## Contact &amp; Feedback

We'd love to hear from you. Ideas, a circuit you'd like to see rebuilt, a track you recorded with our plugins, or just to say hi, write to us:

<div class="rock-copy-email-wrapper inline">
  <span class="rock-email-text">mainstaudiolabs@gmail.com</span>
  <button class="rock-copy-btn" @click="copyEmail">{{ btnText }}</button>
</div>

<p style="margin-top: 2rem; margin-bottom: 1rem;">Having a problem with a plugin? Write to the same address with any question, issue or bug, and we will help you sort it out.</p>

</div>
