---
layout: doc
sidebar: false
aside: false
title: Support - Main St Audio Labs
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

<div class="rock-container">
<div class="rock-header">
  <div class="rock-title">Support</div>
  <div class="rock-subtitle">Questions, issues or problems with any of our plugins? Write to us.</div>
</div>

<div class="prose-page">

If you have a question, run into an installation or license issue, or find something that doesn't sound or work the way it should, send us an email. Tell us which plugin and version you are using, your DAW and your operating system, and we will get back to you as soon as we can.

<div class="rock-copy-email-wrapper inline">
  <span class="rock-email-text">mainstaudiolabs@gmail.com</span>
  <button class="rock-copy-btn" @click="copyEmail">{{ btnText }}</button>
</div>

**Clicks, crackles or dropouts?** Read [Performance & Dropouts](/performance) first. Most of the time it's a power setting of your computer, not the plugin, and it takes a minute to fix.

</div>
</div>
