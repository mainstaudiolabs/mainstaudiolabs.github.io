---
layout: doc
sidebar: false
aside: false
title: Performance & Dropouts - Main St Audio Labs
description: "Why circuit-modeled amp plugins need more CPU than most, why they can drop out even on a fast computer, and how to fix it on Windows, macOS and Linux: power plan, buffer size, oversampling and pedals."
---

<!-- 03/12/2026: pagina nueva. Sale de los cortes del V-Verb con el overdrive (44,1 kHz / 256, plan "Equilibrado" de
     Windows): con "Alto rendimiento" no se corta. Ver VibroverbAB763/utiles/PLAN.md, bitacora del 03/12. -->

<div class="rock-container">
<div class="rock-header">
  <div class="rock-title">Performance &amp; Dropouts</div>
  <div class="rock-subtitle">Why our amps need more CPU than most, and how to stop clicks and dropouts</div>
</div>

<div class="prose-page">

If you hear clicks, crackles or short gaps in the sound (like a broken cable), the plugin is missing its deadline: your computer didn't finish a piece of audio in time. It almost never means your computer is too slow. Most of the time it's a setting, and the most common one is the power plan.

**The short version:** set your computer to maximum performance (Windows: *High performance* power plan), and if it still happens, raise the audio buffer to 512 samples or set oversampling to 1×.

---

## Why it happens

**We solve the circuit, every sample.** Our amps aren't samples or EQ curves: they are replicas of the original circuits, built component for component from the original schematics, with the same values. Every tube, transformer, capacitor and resistor, and the power supply, is part of the equations that the plugin solves tens of thousands of times a second (88,200 at 44.1 kHz with the default 2× oversampling). Tubes aren't linear, so each sample is solved by successive approximation until the answer is exact. That's what makes the amp sag, compress and break up like the real one, and it's also why our amps use more CPU than a typical amp plugin.

**The cost isn't constant.** When the amp is clean, a sample is usually solved in a single step. When the power section is breaking up, for example with an overdrive in front or when you dig in hard, the tubes and the negative feedback loop need more steps. In those passages a piece of audio can take about **twice** the average. You can't see this on a CPU meter, which shows the average.

**Audio has a deadline.** Your audio interface asks for sound in buffers. At 44.1 kHz with a 256-sample buffer, each buffer has to be ready in 5.8 ms. If one buffer arrives late, you hear a dropout, even if the average load is low. What matters is the slowest buffer, not the average.

**Power saving slows the processor down.** By default, Windows, macOS and Linux lower the processor's clock speed when the load is light, to save energy. When a demanding passage arrives, the clock may not ramp up in time for that buffer. On our own test machine, a Vibroverb with an overdrive on dropped out at 44.1 kHz / 256 samples with Windows on the *Balanced* power plan, and played without a single dropout on *High performance*. Same computer, same settings.

---

## Quick fixes, in order

1. **Set your computer to maximum performance.** This is the fix that matters most. See your system below.
2. **Laptops: plug in the charger.** On battery, the processor is held back no matter what plan you choose.
3. **Raise the audio buffer** to 256, or to 512 samples if 256 still drops out. At 44.1 kHz, 512 samples adds about 6 ms of latency each way compared with 256, which most players don't notice.
4. **Lower the oversampling** in the bottom bar of the plugin. **2×** is the default; **1×** roughly halves the amp's CPU. Avoid **4×** or higher while you play, especially with pedals on.
5. **Turn off the pedals you aren't using** (on the amps with a pedalboard). A pedal that is off is out of the signal path and uses no CPU. Each one that is on adds to the load.
6. **Close heavy apps while you play:** video, browsers with many tabs, cloud sync running a big upload.

---

## Windows

- **Power plan:** open *Control Panel → Power Options* and choose **High performance** (or **Ultimate Performance**, if your computer shows it). On Windows 11 you may only see *Settings → System → Power & battery → Power mode*: set it to **Best performance**. On some laptops the plan is also set in the manufacturer's own utility.
- **Use the ASIO driver of your audio interface.** In the Standalone, click **AUDIO** in the bottom bar and pick your interface's ASIO driver, not *Windows Audio*. In a DAW, choose it in the DAW's audio settings.
- If you switch back to a power-saving plan when you aren't making music, remember to switch it again before you play.

## macOS

- **Turn off Low Power Mode:** *System Settings → Battery* on laptops (on some desktops, *System Settings → Energy*).
- **Laptops: plug in the charger.**
- Set the buffer in your DAW's audio settings, or with **AUDIO** in the Standalone.
- We're still testing our newest amps on macOS. If you hear dropouts on a Mac after these steps, please write to us.

## Linux

- **CPU governor:** set it to **performance**, for example with `sudo cpupower frequency-set -g performance`, or choose the *Performance* power profile in your desktop's settings.
- **Real-time audio:** run JACK or PipeWire with real-time privileges (your user in the `audio` or `realtime` group, or rtkit enabled). The free tool **rtcqs** checks your setup and tells you what's missing.
- **Buffer:** 256 or 512 samples (in PipeWire, the *quantum*).

---

## Still dropping out?

Write to us from the [Support](/support) page and include:

- the plugin and its version (shown in the plugin's **INFO** view);
- your operating system, your DAW (or Standalone) and your audio interface;
- the sample rate, the buffer size and the oversampling;
- which pedals were on, and when it happens (all the time, only when you play hard, when you switch something on).

We may send you instructions to save a short diagnostic file from the plugin. It tells us exactly where the time goes on your computer.

</div>
</div>
