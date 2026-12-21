---
title: "Main St PreBass 1 – Darkglass B7K Ultra-Style Bass Preamp & Overdrive Plugin (VST3 / AU)"
description: "Main St PreBass 1 is a bass preamp and overdrive plugin simulated as a circuit, part by part: a JFET input stage, a CMOS inverter as the distortion, the clean path in parallel with BLEND, a 4-band EQ with switchable mids, thirteen cabinet impulse responses of our own and a bass tuner. VST3 and AU for Windows, macOS and Linux."
---

<!-- 20/12/2026: página de PreBass 1 (preamp de bajo, topología del B7K Ultra). Licencia en Payhip, US$ 10 (https://payhip.com/b/fSx2q).
     Los nombres de marcas solo como descripción, con el aviso.
     AL PUBLICAR (release PreBass1-v1.0.0):
       - en .vitepress/theme/data/plugins.js: soon: false y downloadUrl;
       - acá abajo: sacar los comentarios de los dos bloques de botones. -->

<script setup>
import { ref } from 'vue'
const btnText = ref('Copy Email')
function copyEmail() {
  navigator.clipboard.writeText('mainstaudiolabs@gmail.com')
  btnText.value = 'Copied!'
  setTimeout(function() { btnText.value = 'Copy Email' }, 2000)
}
</script>

<ProductHero id="main-st-prebass-1" />

<div id="manual"></div>

This manual describes how to use **Main St PreBass 1**, what each control does and how it is built.

<!-- AL PUBLICAR: sacar este comentario
<div style="margin: 1.25rem 0 1.75rem; text-align: center; display: flex; gap: .75rem; justify-content: center; flex-wrap: wrap;">
  <a href="https://github.com/mainstaudiolabs/mainstaudiolabs.github.io/releases/tag/PreBass1-v1.0.0" target="_blank" class="rock-btn rock-btn-primary" style="display: inline-flex; align-items: center; justify-content: center; min-width: 250px; padding: 0.65rem 1.6rem; text-decoration: none; font-size: 1rem;">Download PreBass 1 v1.0.0 (30-day trial) ⬇️</a>
  <a href="https://payhip.com/b/fSx2q" target="_blank" class="rock-btn rock-btn-primary" style="display: inline-flex; align-items: center; justify-content: center; min-width: 250px; padding: 0.65rem 1.6rem; text-decoration: none; font-size: 1rem;">Buy license · $10</a>
</div>
-->

---

## Welcome

**Main St PreBass 1** is a bass preamp and overdrive in the style of the modern two-channel bass pedals. It is not a sample or a profile: the circuit is simulated part by part and solved in real time, at real voltages.

- **The input:** a **J201 JFET** stage, as in the classic bass preamp pedals.
- **The distortion:** a drive op-amp and a single **CD4049UBE CMOS inverter** run as a distortion stage. Two knobs, **LOW IN** and **HIGH IN**, choose which part of your bass goes into it.
- **The clean path, always running in parallel.** **BLEND** mixes in the distortion, so the low end stays solid however hard you drive it.
- **A 4-band active EQ** after the blend: **BASS** and **TREBLE** shelves, and **LO MIDS** and **HI MIDS** peaks with three frequencies each.
- **A cabinet section** with thirteen impulse responses of our own, from three bass rigs. One or two at a time, blended.
- **A bass tuner**, built in.

With **DIST** off it is a clean preamp and DI with a great EQ. With DIST on it goes from a little grit under your clean tone to a full fuzz.

**30-day full trial, then $10 one-time.** During the trial you get everything: no noise bursts, no time-outs and no missing features. After 30 days the plugin goes silent until you activate a license. There is no subscription, and once the license is activated you never need the internet again.

---

## System Requirements

| | |
|---|---|
| **Windows** | 10 or later, 64-bit. Nothing else to install. |
| **macOS** | 10.13 High Sierra or later. Universal binary: runs natively on both Intel and Apple Silicon Macs. |
| **Linux** | x86_64, with glibc 2.35 or later (Ubuntu 22.04 and equivalents onward). |
| **Formats** | VST3 on all three systems; Audio Unit (AU) on macOS for Logic Pro and GarageBand. A standalone application is also included: plug your bass into your audio interface and play, no DAW needed. |
| **CPU** | Moderate in NORMAL quality; HIGH uses close to twice as much. When the track is silent or POWER is off, practically nothing. |

---

## Installation

There is no installer. Copy the files to the folder for your operating system:

| Operating System | VST3 Format | AU (Audio Unit) Format | Standalone Application |
|---|---|---|---|
| **Windows** | `C:\Program Files\Common Files\VST3\` | — | Any folder of your choice |
| **macOS** | `~/Library/Audio/Plug-Ins/VST3/` | `~/Library/Audio/Plug-Ins/Components/` | `/Applications/` |
| **Linux** | `~/.vst3/` | — | Any folder of your choice |

> **Note for macOS users:**  
> Because this is an independent project distributed without an Apple commercial developer certificate, macOS Gatekeeper may say the plugin is damaged or from an unidentified developer. It is neither: you will find three simple Terminal commands in the included `INSTALL.txt` file to authorize it in seconds.

Once copied, run a plugin rescan in your DAW. You will find it listed as **Main St PreBass 1** by Main St Audio Labs.

---

## Trial and License

- **30 days, complete.** The days left are shown at the top right of the window (**TRIAL · 23 DAYS LEFT**). The label turns red during the last five days.
- **Buy whenever you want.** A license is **$10, one-time**, from the **Buy license** button on this page. You can activate it at any moment during the trial: click the **TRIAL** label at the top (or **INFO** → **LICENSE**), paste the key you received and click **ACTIVATE**.
- **Internet once.** Activation checks your key with the store once. After that the plugin works offline for good.
- **When the trial ends,** the plugin goes silent and the license panel opens on its own, with the key field and the **BUY A LICENSE · $10** button.
- **macOS:** GarageBand and Logic Pro (on Apple Silicon) run plugins in a sandbox, and each of those apps keeps its own trial and license. Paste your key once in each of them.
- **Can't activate?** If a firewall, your computer or your host can't reach the internet, write to us with your key. We'll send you an **unlock code** (it starts with `MSAL1-`) that activates the plugin without a connection. Paste it in the same field.

---

## Where to Put It

Put **PreBass 1** on your bass track, or open the **standalone application** to play without a DAW.

### The standalone application

Plug your bass into your audio interface and open the app.

- **The first time,** a bar at the top says *Audio input is muted to avoid feedback loop*. Click **Settings...**, pick your interface and **the input channel your bass is plugged into**, and untick **Mute audio input**. The app remembers it.
- You can change the audio settings at any time with the **Options** button at the top of the window.

With the CAB on it's a complete rig: preamp, distortion, a miked cabinet and the tuner. Use headphones or monitors; to record, use the plugin in your DAW.

### 1. Straight to the mix (the default)

With the **CAB** on, as it opens, the PreBass 1 is a complete bass rig: preamp, distortion and a miked cabinet. Nothing else is needed after it.

### 2. In front of an amp or an amp simulator

Turn the **CAB** off. The PreBass 1 becomes a preamp / DI: send it to your bass amp simulator or re-amp it through a real amp.

### 3. Clean, as a DI with EQ

Turn **DIST** off. The signal goes only through the clean path and the EQ. BLEND and LEVEL do nothing in this mode, as on the pedal.

It is mono, like a pedal: a stereo input is summed to mono and both outputs carry the same signal.

---

## Controls

![Main St PreBass 1](/MainStPreBass1.png)

### Overdrive

The upper panel is the distortion channel, in the order the signal goes through it:

- **LOW IN:** Where the lows start going into the distortion, from 2 kHz (left) down to 30 Hz (right). Up = fatter, down = tighter. The frequency is shown under the knob.
- **HIGH IN:** Up to where the highs go into the distortion, from 500 Hz (left) up to 16 kHz (right). Up = more bite, down = darker.
- **DRIVE:** The gain into the CMOS stage.
- **LEVEL:** The level of the distorted path.
- **BLEND:** The mix of the clean and distorted paths. 0 = all clean, 10 = all distorted.

LOW IN and HIGH IN only shape what goes into the distortion: the clean path keeps all of your bass. If they cross (LOW IN above HIGH IN), a narrow, lower band goes in. That's allowed: it's another sound.

### EQ and MASTER

- **BASS** and **TREBLE:** Shelving controls for the lows and highs.
- **LO MIDS** and **HI MIDS:** Peaking controls. The small switch under each one picks the frequency: **250 Hz / 500 Hz / 1 kHz** for LO MIDS, **750 Hz / 1.5 kHz / 3 kHz** for HI MIDS.
- **MASTER:** The final output level.

The EQ acts on everything, the clean and the distorted paths together. At 5 every band is flat.

### The buttons

- **POWER:** Turns the whole plugin off. The signal passes untouched and the plugin uses **0% CPU**.
- **ACTIVE:** The preamp's bypass. Off, the signal skips the preamp; the CAB stays on.
- **DIST:** Turns the distortion channel on and off. Its light follows how hard the CMOS stage is working.

Double-click a knob to return it to its default.

---

## The Cabinet

- **CAB:** Turns the whole cabinet section on and off.
- **A and B:** Two impulse responses that are mixed together. Click the **A** or **B** circle to turn each one on or off. Pick the cabinet and microphone from the list or with the arrows. B starts off.
- **LEVEL (−24 to +6 dB):** One for A and one for B, so you can blend two microphones of the same cabinet, or two cabinets.
- **LOW CUT (20 to 250 Hz)** and **HIGH CUT (2 to 20 kHz):** Clean-up filters after the mix.

The thirteen impulse responses are our own, from three bass rigs:

| Cabinet | What it is | Microphones |
|---|---|---|
| **8x10 Tube Rig** | An 8x10 with the voice of a classic 300 W tube head | Beta52, Beta52 Bright, SM57 off axis |
| **8x10 Cab** | The 8x10 cabinet on its own, close-miked | SM57, AT4033, D6, e602 |
| **4x12 Growl Rig** | A 100 W tube head on a 4x12: more mids and bite | Beta52, M69N, MD441, SM7, TLM170, U87 |

All of them are levelled to the same loudness as the plugin with the CAB off, so turning the cabinet on or off, or changing microphones, doesn't jump in volume.

---

## Presets

The bar at the top saves and recalls your sounds. **SAVE** stores the current settings as a preset of your own; the arrows and the list move between them. A preset is the complete sound: the pedal, DIST and the cabinet. INPUT, OUT TRIM, QUALITY and the tuner are not saved in presets.

**Default** puts everything back where it starts. Your presets are saved in `Documents/Main St Audio Labs/PreBass 1 Presets`.

---

## The Bottom Bar

- **INPUT (−24 to +24 dB):** How hard your bass hits the preamp. Next to its meter, the peak voltage reaching the input (V pk).
- **OUT TRIM (−36 to +24 dB):** The final level, after everything. Next to its meter, the output level in dBFS.
- **QUALITY:** **NORMAL** (the default) or **HIGH**, if your computer has CPU to spare. When you export, it always renders at the highest quality. The latency is a few samples (3 to 5 at 48 kHz) and is reported to your DAW.

You can resize the window from its corner.

**Silence costs nothing.** After a moment of digital silence on the track the preamp rests and the CPU drops to almost zero. The first note wakes it up instantly.

---

![Tuner](/MainStPreBass1tuner.png)

## Built-In Tuner

Click **TUNER** to open it. It listens to your clean bass, before the preamp, and reads from low B up.

- **A4:** The reference pitch, from 430 to 450 Hz (440 by default), with **−** and **+**.
- **SILENT WHILE TUNING:** Mutes the output while the tuner is open.

The tuner only runs while its panel is open. When you close it, the sound always comes back.

---

![Info Panel](/MainStPreBass1info.png)

## Info

Click **INFO** to open the info panel: what each control does, the version, the license and the website. Click **BACK** to close it.

---

## Frequently Asked Questions

**Why is there no distortion when I turn DRIVE up?**  
Check that **DIST** is on, and that **BLEND** isn't at 0: at 0 you only hear the clean path.

**Why do BLEND and LEVEL do nothing?**  
Because DIST is off. With the distortion channel off only the clean path is left, as on the pedal.

**Can I use my own impulse responses?**  
Not inside the plugin. Turn the **CAB** off and load your IRs in a convolution plugin after the PreBass 1.

**Why is it mono?**  
Like a pedal, it is mono. A stereo input is summed to mono, and both outputs carry the same signal.

**Does it come with presets?**  
It comes with **Default**, and you can save as many of your own as you want.

---

## Credits & Trademarks

- An original model of the circuit by Main St Audio Labs, validated against a SPICE simulation of the circuit.
- Cabinet impulse responses of our own.
- Typefaces: Barlow Condensed and IBM Plex Mono (SIL Open Font License 1.1).
- Developed with the JUCE framework.

*Inspired by the circuit of the Darkglass Microtubes B7K Ultra. All product names, trademarks, and registered trademarks mentioned (including Darkglass, Microtubes and B7K, and the microphone model names such as SM57, Beta52 or U87) are property of their respective owners and are referenced solely for descriptive identification of the modeled equipment. Main St Audio Labs is an independent developer and has no affiliation, endorsement, or commercial sponsorship from these companies.*

<!-- AL PUBLICAR: sacar este comentario
<div style="margin: 1.75rem 0; text-align: center; display: flex; gap: .75rem; justify-content: center; flex-wrap: wrap;">
  <a href="https://github.com/mainstaudiolabs/mainstaudiolabs.github.io/releases/tag/PreBass1-v1.0.0" target="_blank" class="rock-btn rock-btn-primary" style="display: inline-flex; align-items: center; justify-content: center; min-width: 250px; padding: 0.65rem 1.6rem; text-decoration: none; font-size: 1rem;">Download PreBass 1 v1.0.0 (30-day trial) ⬇️</a>
  <a href="https://payhip.com/b/fSx2q" target="_blank" class="rock-btn rock-btn-primary" style="display: inline-flex; align-items: center; justify-content: center; min-width: 250px; padding: 0.65rem 1.6rem; text-decoration: none; font-size: 1rem;">Buy license · $10</a>
</div>
-->

If you record something with PreBass 1, we want to hear it. Copy our email to send us the link:

<div class="rock-copy-email-wrapper inline">
  <span class="rock-email-text">mainstaudiolabs@gmail.com</span>
  <button class="rock-copy-btn" @click="copyEmail">{{ btnText }}</button>
</div>

<div class="print-footer">
  Official website &amp; manual: <a href="https://mainstaudiolabs.github.io/main-st-prebass-1.html" target="_blank">https://mainstaudiolabs.github.io/main-st-prebass-1.html</a>
</div>

<div class="section-head" style="margin-top:3rem;"><h2>Other plugins</h2></div>

<PluginGrid exclude="main-st-prebass-1" />
