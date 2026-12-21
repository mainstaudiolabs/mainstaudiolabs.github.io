---
title: "Main St '65 Blackface Luxe – Deluxe Reverb®-Style Amp Plugin (1965 Blackface AB763, 1x12, VST3 / AU)"
description: "Main St '65 Blackface Luxe models the 1965 blackface Fender Deluxe Reverb (AB763) tube by tube: two channels, tube-driven spring reverb, optical vibrato, a pair of 6V6GT, a GZ34 rectifier and a 12-inch speaker, plus a five-pedal board with a compressor, a germanium fuzz, two overdrives and a Uni-Vibe-style vibe. VST3 and AU for Windows, macOS and Linux."
---

<!-- 30/11/2026: página del Main St '65 Blackface Luxe (Deluxe Reverb AB763), con la estructura de la del V-Verb.
     "Deluxe Reverb" es marca registrada de Fender: solo como descripción, con el aviso al pie. Licencia en Payhip
     (US$ 19, https://payhip.com/b/qT520). 03/12/2026: release 65BlackfaceLuxe-v1.0.0 publicado.
     "Uni-Vibe" (marca registrada) solo en las descripciones, como "Uni-Vibe-style"; el pedal se llama Photocell Vibe. -->

<script setup>
import { ref } from 'vue'
const btnText = ref('Copy Email')
function copyEmail() {
  navigator.clipboard.writeText('mainstaudiolabs@gmail.com')
  btnText.value = 'Copied!'
  setTimeout(function() { btnText.value = 'Copy Email' }, 2000)
}
</script>

<ProductHero id="main-st-65-blackface-luxe" />

<div id="manual"></div>

This manual covers how to use the **Main St '65 Blackface Luxe** amplifier, how it is designed and its technical specifications.

---

## Welcome

**Main St '65 Blackface Luxe** simulates the circuit of the 1965 blackface Deluxe Reverb (AB763), the 22-watt combo with a single 12" speaker, component by component. It is not a static capture and not an impulse-response snapshot.

Every stage of the circuit interacts and is solved in real time with Wave Digital Filters (WDF):
- **Both channels, Normal and Vibrato,** with their **7025** preamp tubes, the cathodes they share and the **Treble / Bass** tone stacks with **Volume**, using the taper of the original pots.
- The **reverb circuit.** A **12AT7** drives the reverb transformer into a long **spring tank**, and a recovery stage brings the reverb back into the Vibrato channel.
- The **Vibrato**, an optical tremolo as in the amp: an oscillator tube flashes a **neon lamp** onto a **photocell** that pulses the signal, with **Speed** and **Intensity**.
- A **12AT7 long-tail** phase inverter with its negative feedback.
- A **push-pull pair of 6V6GT**, biased hot as on the original schematic, driving a modelled output transformer.
- A **GZ34** tube rectifier power supply with its choke. Its sag compresses and blooms with your picking.
- A **12" ceramic speaker** modelled as a reactive electrical load that interacts with the power tubes.
- Our own impulse responses of that speaker in a 1×12 open-back combo cabinet: six microphones, each at four positions.
- A **pedalboard** in front of the amp, included: the **CS-26** compressor, the **Zonk '65** germanium fuzz, the **TS '82** and **Dorado '94** overdrives and the **Photocell Vibe**.

With 22 watts and a 12" speaker it sits between a small Princeton and a big Vibroverb: it stays clean at low volume, and it reaches the sweet, singing breakup of a pair of 6V6 at a volume you can play at home. The amp cleans up when you roll back your guitar's volume and pushes into a warm crunch when you dig in.

**30-day full trial, then $19 one-time.** During the trial you get everything: no noise bursts, no time-outs and no missing features. After 30 days the amp goes silent until you activate a license. There is no subscription, and once the license is activated you never need the internet again.

---

## System Requirements

| | |
|---|---|
| **Windows** | Windows 10 or later, 64-bit. Nothing else to install: the plugin has no external library dependencies. |
| **macOS** | macOS 10.13 High Sierra or later. Universal binary: runs natively on both Intel and Apple Silicon Macs. |
| **Linux** | x86_64, with glibc 2.35 or later (Ubuntu 22.04 and later, or equivalent distributions). |
| **Formats** | VST3 on all three systems, plus Audio Unit (AU) on macOS for Logic Pro and GarageBand. A standalone application is also included, so you don't need a DAW at all. |
| **CPU** | The whole amplifier, including the reverb and the vibrato, is solved sample by sample. At the default oversampling (2×) the amp alone takes about a fifth to a quarter of one core of a modern desktop CPU. Each pedal you turn on adds to it: the Zonk '65 the most, the Photocell Vibe almost nothing. If you hear dropouts, see [Performance & Dropouts](/performance). |

---

## Installation

There is no installer. Copy the files to the folder for your operating system:

| Operating System | VST3 Format | AU (Audio Unit) Format | Standalone Application |
|---|---|---|---|
| **Windows** | `C:\Program Files\Common Files\VST3\` | — | Any folder of your choice |
| **macOS** | `~/Library/Audio/Plug-Ins/VST3/` | `~/Library/Audio/Plug-Ins/Components/` | `/Applications/` |
| **Linux** | `~/.vst3/` | — | Any folder of your choice |

> **Note for macOS users:**  
> The plugin is not signed with a paid Apple developer certificate, so macOS Gatekeeper may show a security warning the first time it loads. The plugin is safe. The included `INSTALL.txt` has three lines to copy and paste into Terminal that authorize it in seconds.

Once the files are copied, rescan plugins in your DAW. The plugin appears as **Main St '65 Blackface Luxe**: VST3 on all systems, and also Audio Unit (AU) on macOS for Logic Pro and GarageBand.

---

## Trial and License

- **30 days, complete.** The days left are shown at the top of the window (**TRIAL · 23 DAYS LEFT**). The label turns red during the last five days.
- **Buy whenever you want.** A license is **$19, one-time**, from the **Buy license** button on this page. You can activate it at any moment during the trial: click the **TRIAL** label at the top (or the **`i`** button → **LICENSE** → **OPEN**), paste the key you received and click **activate**.
- **Internet once.** Activation checks your key with the store once. After that the plugin works offline for good.
- **When the trial ends,** the amp goes silent and the license panel opens on its own, with the key field and the **BUY A LICENSE · $19** button.
- **macOS:** GarageBand and Logic Pro (on Apple Silicon) run plugins in a sandbox, and each of those apps keeps its own trial and license. Paste your key once in each of them.
- **Can't activate?** If a firewall, your computer or your host can't reach the internet, write to us with your key. We'll send you an **unlock code** (it starts with `MSAL1-`) that activates the plugin without a connection. Paste it in the same field.

---

## Getting Started

- **Standalone Application:**  
  The first time you launch it, the audio settings window opens on its own. Select your audio interface and, most importantly, **the input channel your guitar is plugged into**. You can reopen it at any time with the **AUDIO** button in the bottom bar.

- **In your DAW:**  
  Insert the plugin on your guitar track. The amplifier circuit is mono, so the plugin takes **a single mono input**: put it on a mono audio track. The output can be mono or stereo (the cabinet can pan its two microphones), so most DAWs also let you load it as a Mono→Stereo effect.

Before you start playing, set the input level with the guide below. It takes a few seconds, and it makes the amplifier (and the pedals) respond the way they should.

---

![Main Interface](/MainSt65BlackfaceLuxe.png)

## Setting the Input Level

A real tube amp doesn't respond to digital decibels. It responds to **the actual voltage the guitar puts into the input jack**. That voltage decides how hard the preamp tubes are driven, when the amp starts to break up and how much the reverb and the power stage compress. Your audio interface changes that level (through its gain knob and its design), so the first step is to set **INPUT** so the amp receives what a guitar would send it.

In the bottom bar, under the **INPUT** meter, the plugin shows the **peak voltage reaching the amp** (after INPUT). The reading holds each peak for about 1.5 seconds.

1. Set the gain on your interface as you normally would: no clipping, with its own meter well below the top.
2. Strum hard with your usual pickup.
3. Turn **INPUT** until the reading under the input meter shows roughly the "hard strum" value for your pickup type:

| Pickup type | Normal playing | Hard strum |
|---|---|---|
| **Vintage single coil** (Strat, Tele) | 0.05 – 0.10 V | **0.3 – 0.5 V** |
| **Hot single coil, P-90** | 0.10 – 0.20 V | **0.5 – 0.8 V** |
| **Humbucker** (PAF style) | 0.10 – 0.25 V | **0.6 – 1.0 V** |
| **Hot humbucker** | 0.20 – 0.40 V | **1.0 – 1.5 V** |
| **Active pickups** | 0.30 – 0.60 V | **1.5 – 2.5 V** |

These values are approximate starting points, since pickups vary a lot. From there, trust your ears: less INPUT behaves like a weaker pickup (cleaner, more headroom), more INPUT like a hotter one.

> **That is what the Input control is for.** It is not a tone control. It matches the level your gear delivers to the level the circuit expects. Set it again whenever your signal path changes: a different interface, a different input on it, a different gain setting, or moving between the standalone and your DAW.

*Reference: with a Focusrite Scarlett (3rd gen) at minimum gain in INST mode, the plugin reads the real voltage at the jack (0 dBFS = 4.62 V peak), so INPUT at 0 dB is already right for that interface.*

---

## Amplifier Controls

The amp face follows the original panel. The knobs are skirted like the real ones: **the value is the number at the top**, under the small marker, and the exact value is shown below each knob. Double-click a knob to return it to its default.

### Channels and input jacks

Like the amp, the plugin has two channels and four input jacks. Click a jack to plug the guitar in there: the output fades out for a moment, the cable changes jack and the sound comes back, as it would on the amp.

| Jack | What it is |
|---|---|
| **NORMAL 1** | Normal channel, full level |
| **NORMAL 2** | Normal channel, about 6 dB lower |
| **VIBRATO 1** | Vibrato channel, full level (the default) |
| **VIBRATO 2** | Vibrato channel, about 6 dB lower |

Jack 2 is the "low" input: use it for hot pickups or when you want more headroom.

- **NORMAL** is the simpler channel: Volume, Treble and Bass. No reverb, no vibrato.
- **VIBRATO** has one more gain stage, the reverb and the vibrato. It is a few dB louder than the Normal channel at the same settings, starts breaking up a little earlier and is a bit brighter: a small capacitor across its Volume control adds treble, strongest at low Volume settings. There are no Bright switches on this amp: the Vibrato channel's extra sparkle is built in, and the Normal channel has none.

Both channels share the power section, as in the amp. The channel you are not playing is still part of the circuit (the two channels share some tube cathodes), so with the vibrato running even the Normal channel picks up a faint pulse in the low end. The real amp does this too.

### Controls

- **Volume (1 to 10):** There is no master volume, so Volume is also the gain. With a pair of 6V6 the amp breaks up earlier than the bigger blackface amps: it stays clean through the first part of the dial and gets its warm, singing crunch past the middle (earlier with hot pickups or a hard attack). Set your final level with **OUTPUT** in the bottom bar.
- **Treble and Bass (1 to 10):** The blackface tone stack, with the middle fixed (there is no Middle control on this amp). The two controls interact with each other and with Volume: with both up, the mids dip. Small moves go a long way.
- **Reverb (1 to 10):** The amount of spring reverb (Vibrato channel only). The springs are driven by a tube, so the reverb also reacts to how hard you play.
- **Speed (1 to 10):** The rate of the vibrato, from about 4 to 12 pulses per second.
- **Intensity (1 to 10):** The depth of the vibrato. It comes from a neon lamp and a photocell, which gives it its slightly uneven, throbbing shape.
- **POWER:** The rocker switch on the right of the panel. When it is off, the amp goes silent and uses no CPU, while the tuner keeps working. The POWER setting isn't saved in presets.

The knobs follow the original controls (audio-taper pots), not a modern reissue's: the volume rises more gradually, and "5" here is quieter than "5" there.

The power tubes run at the bias voltage printed on the original schematic (−35 V). That is hot: today many techs would set a real amp cooler to make the tubes last longer, but tubes don't wear out in a plugin, and the hot bias gives the smoother, fuller breakup the amp was voiced with.

---

## The Footswitch

The original amp came with a two-button footswitch, and it is on the grille here. Each button has its LED:

- **REVERB:** Turns the reverb on and off (on by default).
- **VIBRATO:** Turns the vibrato on and off. **It starts off**: if Speed and Intensity seem to do nothing, press VIBRATO.

---

![Pedalboard](/MainSt65BlackfaceLuxepedals.png)

## The Pedalboard

Click the **PEDALS** card on the grille to open the pedalboard: five pedals from the Main St line in front of the amp, always in this order, as on a real board: **CS-26 → Zonk '65 → TS '82 → Dorado '94 → Photocell Vibe → amp**. The guitar comes in on the right and the last cable goes to the amp on the left. The CS-26, TS '82, Dorado '94 and Photocell Vibe are the same circuit models as our free [CS-26](/cs-26), [TS '82](/ts82), [Dorado '94](/dorado-94) and [Photocell Vibe](/photocell-vibe) plugins; the Zonk '65 fuzz comes only with the amp. All of them are included at no extra cost.

- **Step on the switch:** The stomp button (on the TS '82, the whole lower pad) turns a pedal on and off; the LED and the line under the pedal show it (clicking that line works too). A pedal that is off is out of the signal path and uses no CPU. Switching is click-free. The plugin starts with all five off: the amp on its own.
- **Knobs** go from 0 to 10, as on the pedals; double-click returns a knob to its default. The defaults keep about the same level when you step on a pedal, with a normal single-coil guitar: CS-26 Sustain 5, Attack 5, Blend 10, Ratio 4:1, Bass flat, Volume 7.6; Zonk '65 Fuzz 7, Swell 7.1, Bias 3.5; TS '82 Drive 5, Tone 5, Level 5.5; Dorado '94 Gain 3, Treble 5, Output 1.5 (its unity point is low, as on the original: it has a lot of output); Photocell Vibe Speed 4, Intensity 7, Volume 7.8, Chorus.
- **CS-26:** RATIO (2:1, 4:1, LIMIT) and BASS (flat or 100 Hz) are the two small switches; the six amber LEDs show the gain reduction (3, 6, 9, 12, 15 and 20 dB).
- **Zonk '65:** A three-transistor germanium fuzz in the style of a 1965 British design. **FUZZ** sets how hard it clips and **SWELL** its output level.
- **The Zonk's BIAS:** On the original pedal this is a trimmer inside the box, set once with a screwdriver. It sets the operating point of the last transistor, and it changes the character of the fuzz a lot, so here it is on the front:
  - **Low (0 to 3):** the long, smooth tail: the notes ring out and fade slowly into the fuzz. The pedal has the most gain at rest, so between notes you hear more hiss.
  - **Around 3.5 (the default):** the balance we found by ear: full sustain, a fat tone and the hiss under control.
  - **High (7 to 10):** a gated, sputtery fuzz: as a note dies away it breaks up and cuts off, the classic "dying battery" sound. There is also less hiss between notes.
- **Photocell Vibe:** The photocell vibe of the late '60s: a lamp and four light-dependent resistors sweep four phase stages. **SPEED** sets the rate (about 0.5 to 7.6 Hz), **INTENSITY** how deep the sweep goes and **VOLUME** its output. The small switch picks **CHORUS** (the dry and swept signals mixed: the classic throb) or **VIBRATO** (only the swept signal: a pitch wobble). VIBRATO comes out about 3 dB louder at the same VOLUME, as on the original. The **LAMP** window lights up when the pedal is on.
- **Levels:** There is no input or output trim per pedal. The guitar level is set once, with the amp's INPUT, and each pedal hands its real output voltage to the next one and to the amp. Turning up a pedal's level pushes the amp harder, as in a real rig: past Volume 3 or so the power section is already breaking up, so a boost mostly adds drive and compression rather than loudness.
- **TS '82 or Dorado '94?** The TS '82 is the classic mid-hump overdrive; the Dorado '94 is the transparent one, which keeps the guitar's own voice (a good match for humbuckers). They can be stacked, but most players use one at a time.
- **Why this order?** The compressor first evens out your picking. The fuzz goes right after it and before the overdrives, where a fuzz goes on a real board. The vibe goes last, just before the amp, as a modulation does: a fuzz into the vibe is the classic late-'60s chain.

---

![Cabinet](/MainSt65BlackfaceLuxemics.png)

## The Cabinet

Click the small cabinet on the grille to open the cabinet view. The impulse responses are our own, made with Caja Sintética (our speaker and cabinet simulator) for a **12" ceramic speaker** in a **1×12** open-back combo, with the dimensions of the original cabinet.

- **One or two microphones:** **SM57**, **SM94**, **421**, **121**, **414** and **i5**. The second microphone can be set to **NONE**.
- **Placement on the speaker:** Click (or drag) on the drawing of the speaker where you want each microphone: **Cap** (brightest), **Cap Edge**, **Cone** or **Cone Edge** (darkest). Hovering lights up the ring with its name.
- **BLEND** between the two microphones, **pan** for each one (the output becomes stereo) and **Ø phase** on the second.
- **Classic pairs** in one click: 57 + 121, 57 + 414, 421 + 121 and a wide stereo pair.
- **DIRECT · NO CAB:** Bypasses the cabinet, so you can use your own impulse responses or speaker plugins.

---

## Presets

The preset pill at the top steps through presets (previous / next) and shows a red dot when you have changed something.

- **Factory:** *default*, the plugin as it opens: Vibrato channel, clean, with some reverb.
- **Mine:** **save** stores your own. The menu also has **SAVE AS NEW**, **RENAME**, **DELETE**, **IMPORT** and **OPEN FOLDER**.
- A preset stores the amplifier, the footswitch, the pedalboard (which pedals are on and their knobs) and the cabinet. It doesn't store Input, Output, oversampling, the POWER switch or the tuner.

---

## The Bottom Bar

- **Input / Output:** Digital gain trims (in dB) with their meters. Below them are the peak voltage reaching the amp (see *Setting the Input Level*) and the output level in dBFS.
- **Oversampling (1×, 2×, 4×):** Runs the amp and the pedals at a higher internal sample rate.
  - **2×** is the default and the right choice at 44.1 or 48 kHz.
  - **4×** smooths the top end a bit more when the amp is breaking up hard, at about twice the CPU. With two or more pedals on it needs most of a CPU core: stay at 2× if you hear dropouts.
  - **1×** saves CPU and is fine at 88.2 kHz and above.
  - The internal rate never goes past about 200 kHz, so the choices depend on your project's sample rate: up to 4× at 44.1 or 48 kHz, up to 2× at 88.2 or 96 kHz, and 1× at 176.4 or 192 kHz. Higher choices are greyed out, and the bar shows what is actually running.
- **AUDIO (Standalone):** Opens the audio settings (interface, input channel, sample rate, buffer).

---

## Built-In Tuner

Click the tuning fork icon at the top right to show the tuner.

- **Needle display (±50 cents)** with the detected note. The needle turns **green** when you are in tune.
- **Clean tap:** The tuner listens to the guitar before the pedals and the amplifier, so distortion, reverb and vibrato never confuse it.
- **Silent while tuning:** Optionally mutes the amp while you tune. The sound always comes back when you leave the tuner.
- **Reference pitch (A4):** From 430 Hz to 450 Hz (440 Hz by default).
- **No CPU when hidden:** The tuner only runs while its view is open.

---

## Info and Settings

Click the **`i`** icon at the top right. It shows how the amplifier is made, the version, and the settings:
- the presets folder;
- the default window size;
- your **LICENSE** status, with the button that opens the license panel.

You can resize the window freely, up to 4K, and it keeps its size with your project.

---

## Frequently Asked Questions

**Why is the tremolo called "Vibrato"?**  
That's what it says on the original panel. Technically it is a tremolo, a pulsing volume (the pitch doesn't change), and the plugin keeps the original name. The Photocell Vibe on the pedalboard is a different effect: it sweeps the phase, so it does move the pitch in VIBRATO mode.

**Why is the Vibrato channel brighter than the Normal channel?**  
Because the original is. The Vibrato channel has a small capacitor across its Volume control that lets more treble through, especially at low Volume settings. The Normal channel doesn't have it, and neither channel has a Bright switch.

**I'm playing the Normal channel and I hear a faint pulse.**  
That's the real circuit: the two channels share tube cathodes, so with the vibrato running a little of it leaks into the Normal channel's low end. Turn the vibrato off with the footswitch if you don't want it.

**How is it different from the Main St PR '64 and the Main St '64 V-Verb?**  
All three are blackface amps from the mid '60s. The [PR '64](/main-st-pr64) is the small one: a single channel, a 10" speaker and a bias tremolo. The [V-Verb](/main-st-vv64) is the big one: a pair of 6L6GC (about 40 watts) and a 15" speaker, with lots of clean headroom. The Blackface Luxe sits in between: two channels like the V-Verb, but a pair of 6V6GT (about 22 watts) and a 12" speaker, so it breaks up sooner, at a friendlier volume, and it comes with five pedals.

**Can I use the pedals on their own, or in another order?**  
The order is fixed, as on most boards. If you want them on their own, our free CS-26, TS '82, Dorado '94 and Photocell Vibe plugins are the same circuits.

**Can I activate the license before the trial ends?**  
Yes, at any moment. Once you activate, the trial no longer counts.

**Do I need internet to play?**  
Only once, to activate. If you can't activate online, write to us and we'll send you an unlock code that works offline.

**Why is the processing engine mono?**  
The original circuit is mono. Stereo comes from the cabinet, if you pan its two microphones.

**I hear dropouts or crackles.**  
The whole circuit is solved sample by sample, which takes more CPU than a typical amp plugin, and each pedal that is on adds to it (the fuzz the most). Raise your audio buffer to 256 or 512 samples, and keep oversampling at **2×** (or 1×) while you play, especially with pedals on. If it still happens, read [Performance & Dropouts](/performance): on Windows, the *Balanced* power plan is the most common cause.

**No audio is heard.**  
Check the **POWER** switch on the panel, and that the guitar is in a jack of the channel you want. In the Standalone, open **AUDIO** in the bottom bar and check that your interface and the right input channel are selected. If the trial has ended, the amp stays silent until you activate a license.

---

## Credits & Trademarks

- Spring model after Välimäki, Parker and Abel (JAES 2010), Parker (EURASIP 2011) and Gamper, Parker and Välimäki (DAFx 2011).
- Tube models: Norman Koren (1996); grid current: Dempwolf and Zölzer (DAFx 2011).
- Photocell vibe after Darabundit, Wedelich and Bischoff (DAFx 2019).
- Wave Digital Filters (WDF): `chowdsp_wdf` library by Jatin Chowdhury (BSD-3 License).
- Cabinet impulse responses made with Caja Sintética, our physical cabinet model.
- Unlock-code verification: Monocypher (BSD-2 / CC0).
- Developed with the JUCE framework.
- Typefaces: Barlow Condensed and IBM Plex Mono (SIL Open Font License 1.1), Yellowtail (Apache License 2.0).

*All product names, trademarks and registered trademarks mentioned (including Fender, Deluxe Reverb, Vibroverb, Princeton Reverb, Jensen, Ibanez, Tube Screamer, Klon, Centaur, Uni-Vibe, Shure, Sennheiser, Royer, AKG, Audix and Focusrite) belong to their respective owners. They are referenced only for historical context and to identify the analog equipment that was modelled. Main St Audio Labs is an independent developer and is not affiliated with, endorsed by or sponsored by these companies.*

Questions, problems, or something you recorded with it? Copy our email and write to us:

<div class="rock-copy-email-wrapper inline">
  <span class="rock-email-text">mainstaudiolabs@gmail.com</span>
  <button class="rock-copy-btn" @click="copyEmail">{{ btnText }}</button>
</div>

<div class="print-footer">
  Official website &amp; manual: <a href="https://mainstaudiolabs.github.io/main-st-65-blackface-luxe.html" target="_blank">https://mainstaudiolabs.github.io/main-st-65-blackface-luxe.html</a>
</div>

<div class="section-head" style="margin-top:3rem;"><h2>Other plugins</h2></div>

<PluginGrid exclude="main-st-65-blackface-luxe" />
