---
title: "Zonk '65 – Free Zonk Machine Fuzz Plugin (1965 Germanium Fuzz, VST3 / AU)"
description: "Zonk '65 is a free fuzz plugin that models the 1965 John Hornby Skewes Zonk Machine as a real circuit, part by part: three germanium transistors with their leakage currents, the Swell and Fuzz controls, and the bias on the front panel. VST3 and AU for Windows, macOS and Linux."
---

<!-- 24/12/2026: página del Zonk '65 (John Hornby Skewes Zonk Machine). Los nombres de marcas solo como descripción, con el aviso. -->

<script setup>
import { ref } from 'vue'
const btnText = ref('Copy Email')
function copyEmail() {
  navigator.clipboard.writeText('mainstaudiolabs@gmail.com')
  btnText.value = 'Copied!'
  setTimeout(function() { btnText.value = 'Copy Email' }, 2000)
}
</script>

<ProductHero id="zonk65" />

<div id="manual"></div>

This manual describes how to use **Zonk '65** and what each control does.

<div style="margin: 1.25rem 0 1.75rem; text-align: center;">
  <a href="https://github.com/mainstaudiolabs/mainstaudiolabs.github.io/releases/tag/ZonkMachine-v1.0.0" target="_blank" class="rock-btn rock-btn-primary" style="display: inline-flex; align-items: center; justify-content: center; min-width: 250px; padding: 0.65rem 1.6rem; text-decoration: none; font-size: 1rem;">Download Zonk '65 v1.0.0 (FREE) ⬇️</a>
</div>

---

## Welcome

**Zonk '65** is a British germanium fuzz from 1965, the John Hornby Skewes Zonk Machine, rebuilt part by part. It is not a sample or a profile: the whole circuit is solved in real time, with the same parts doing the same work.

- **The input stage:** a germanium transistor as a follower, with a tiny capacitor in front of it that keeps the low end tight.
- **The fuzz stage:** a Mullard **OC75**. The FUZZ control moves its operating point, so it changes how the pedal clips and not only how much.
- **The output stage:** a Mullard **OC44**, held near cut-off by its own leakage current. This is where the splat and the long tail come from, and what BIAS sets.
- **The leakage:** germanium transistors leak, and in this circuit the leakage *is* the bias. It's part of the model, set against published measurements of original units.

It's the same circuit as the Zonk '65 on the pedalboard of the [Main St '65 Blackface Luxe](/main-st-65-blackface-luxe), as a plugin of its own, for any amp.

**Free, forever.** No license key, no time limit and nothing locked. If Zonk '65 earns a place on your board, the [tip jar](https://payhip.com/b/7XO0F) keeps the lights on.

---

## System Requirements

| | |
|---|---|
| **Windows** | 10 or later, 64-bit. Nothing else to install. |
| **macOS** | 10.13 High Sierra or later. Universal binary: runs natively on both Intel and Apple Silicon Macs. |
| **Linux** | x86_64, with glibc 2.35 or later (Ubuntu 22.04 and equivalents onward). |
| **Formats** | VST3 on all three systems; Audio Unit (AU) on macOS for Logic Pro and GarageBand. It is an effect for your DAW: there is no standalone application. |
| **CPU** | Moderate: on our test machine, about 10% of one core at 48 kHz at the default 2× oversampling (about 5% at 1×). When the track is silent or the pedal is off, practically nothing. |

---

## Installation

Copy the files to the appropriate folder for your operating system:

| Operating System | VST3 Format | AU (Audio Unit) Format |
|---|---|---|
| **Windows** | `C:\Program Files\Common Files\VST3\` | — |
| **macOS** | `~/Library/Audio/Plug-Ins/VST3/` | `~/Library/Audio/Plug-Ins/Components/` |
| **Linux** | `~/.vst3/` | — |

<MacInstall file="MainStZonk65" name="Zonk '65" />

Once copied, run a plugin rescan in your DAW. You will find it listed as **Zonk '65** by Main St Audio Labs.

---

## Where to Put It

Put **Zonk '65** at the front of the guitar track, before your amp simulator (or before the amp you re-amp through). The input is calibrated like our amps, to the voltage of a real guitar, so the fuzz reacts to your picking like the pedal.

- **Into a clean amp:** the whole character of the fuzz, up front.
- **Into an amp that's breaking up:** thicker and more compressed. Bring SWELL down if it gets too much.
- **With other pedals:** a compressor goes before it, overdrives after it, and a vibe last, right before the amp. A fuzz into our free [Photocell Vibe](/photocell-vibe) is the classic late-'60s chain.

---

## Controls

- **SWELL (0–10):** The output level of the pedal. The default, 7.1, keeps about the same level when you step on the switch, with a normal single-coil guitar.
- **FUZZ (0–10):** From a gritty drive to a full, velcro-like fuzz.
- **BIAS (0–10):** On the original this is a fixed resistor inside the box, chosen to suit the transistor. It sets the operating point of the last transistor, and it changes the character of the fuzz a lot, so here it is on the front:
  - **Low (0 to 3):** the long, smooth tail: the notes ring out and fade slowly into the fuzz. The pedal has the most gain at rest, so between notes you hear more hiss.
  - **Around 3.5 (the default):** the balance we found by ear: full sustain, a fat tone and the hiss under control.
  - **High (7 to 10):** a gated, sputtery fuzz: as a note dies away it breaks up and cuts off, the classic "dying battery" sound. There is also less hiss between notes.
- **The switch:** Step on it to turn the pedal on and off. Off, it's a true bypass: the signal passes untouched and the circuit doesn't run, so it uses practically no CPU. It is the same as your DAW's bypass button. The **LED** and the line under the pedal show it (clicking that line works too).

Move the mouse over a knob to read its value. Double-click a knob to return it to its default.

---

## The Bottom Bar

- **INPUT (−24 to +24 dB):** How hard the signal hits the pedal. Below its meter, the peak voltage reaching the pedal (V pk).
- **OUTPUT (−36 to +24 dB):** The final level. Below its meter, the output level in dBFS.
- **OVERSAMPLING (1×, 2×, 4×):** Reduces aliasing, the harsh tones that don't follow the note. **2×** is the default. 2× and 4× add 3 and 4 samples of latency, reported to your DAW. Oversampling counts from 48 kHz: at 96 kHz each setting runs one step lower and costs the same.
- **i:** What the controls do, the version, the website and the tip jar.

You can resize the window from its corner; it keeps its size with your project.

**Silence costs nothing.** After a moment of digital silence on the track (gaps between regions, a stopped transport) the pedal rests and the CPU drops to almost zero. The first note wakes it up instantly.

---

## Setting INPUT

The pedal responds to the **actual voltage** at its input jack, like our amps. `0 dBFS` corresponds to **4.62 V peak** at the jack (a Focusrite Scarlett 3rd gen at minimum gain, INST input). Strum hard and adjust INPUT until the reading under the input meter lands in the range of your pickups:

| Pickup type | Normal playing | Hard strum |
|---|---|---|
| **Vintage single coil** (Strat, Tele) | 0.05 – 0.10 V | **0.3 – 0.5 V** |
| **Hot single coil, P-90** | 0.10 – 0.20 V | **0.5 – 0.8 V** |
| **Humbucker** (PAF style) | 0.10 – 0.25 V | **0.6 – 1.0 V** |
| **Hot humbucker** | 0.20 – 0.40 V | **1.0 – 1.5 V** |
| **Active pickups** | 0.30 – 0.60 V | **1.5 – 2.5 V** |

---

![Info Panel](/zonk65-info.png)

## Info

Click **i** to open the info panel: what each control does, the version, the website and the tip jar. Click **BACK**, or anywhere outside the card, to close it.

---

## Frequently Asked Questions

**Why does it hiss when I stop playing?**  
The pedal itself is silent: with nothing at its input, nothing comes out. But a fuzz has a huge amount of gain at rest, so it lifts whatever noise your guitar and your interface bring. Turn BIAS up for less hiss, bring FUZZ down, or put a noise gate before the pedal.

**Is it the same Zonk '65 as in the Blackface Luxe?**  
Yes: the same circuit, the same controls and the same defaults. Here it works in front of any amp, with its own INPUT and OUTPUT.

**My amp plugin drops out with the fuzz in front. Is it the pedal?**  
Usually not. A fuzz keeps the amp breaking up all the time, and that's the heaviest moment for an amp that solves its tubes one by one, ours included. See [Performance & Dropouts](/performance).

**Why is it mono?**  
Like a pedal, it is mono. A stereo input is summed to mono, and both outputs carry the same signal.

**Is it really free?**  
Yes. No key, no time limit, nothing locked. The tip jar is there if you want to support the lab.

---

## Credits & Trademarks

- An original model of the circuit by Main St Audio Labs, built with Wave Digital Filters and validated against a separate simulation of the whole circuit.
- Circuit and measurements: R.G. Keen's tracing of the Zonk Machine (GEOFEX, 2002) and published measurements of original units by D\*A\*M.
- Wave Digital Filters (WDF): `chowdsp_wdf` library by Jatin Chowdhury (BSD-3 License).
- Typefaces: Barlow Condensed, IBM Plex Mono and Montserrat (SIL Open Font License 1.1).
- Developed with the JUCE framework.

*All product names, trademarks, and registered trademarks mentioned (including John Hornby Skewes, Zonk Machine, Mullard and Focusrite) are property of their respective owners and are referenced solely for historical context and descriptive identification of the modeled analog equipment. Main St Audio Labs is an independent developer and has no affiliation, endorsement, or commercial sponsorship from these companies.*

<div style="margin: 1.75rem 0; text-align: center;">
  <a href="https://github.com/mainstaudiolabs/mainstaudiolabs.github.io/releases/tag/ZonkMachine-v1.0.0" target="_blank" class="rock-btn rock-btn-primary" style="display: inline-flex; align-items: center; justify-content: center; min-width: 250px; padding: 0.65rem 1.6rem; text-decoration: none; font-size: 1rem;">Download Zonk '65 v1.0.0 (FREE) ⬇️</a>
</div>

If you record something with Zonk '65, we want to hear it. Copy our email to send us the link:

<div class="rock-copy-email-wrapper inline">
  <span class="rock-email-text">mainstaudiolabs@gmail.com</span>
  <button class="rock-copy-btn" @click="copyEmail">{{ btnText }}</button>
</div>

<div class="print-footer">
  Official website &amp; manual: <a href="https://mainstaudiolabs.github.io/zonk65.html" target="_blank">https://mainstaudiolabs.github.io/zonk65.html</a>
</div>

<div class="section-head" style="margin-top:3rem;"><h2>Other plugins</h2></div>

<PluginGrid exclude="zonk65" />
