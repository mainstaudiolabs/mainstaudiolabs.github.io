<script setup>
// 23/12/2026: comandos de macOS completos, para copiar y pegar, en las paginas de los plugins.
// Sale del caso de Andrew (TS '82): instalo "para todos los usuarios", tuvo que armar el comando solo y pego la ruta sin xattr.
// Es UN solo comando por caso: con dos lineas y sudo, la segunda linea se pega adentro del pedido de clave.
import { ref, computed } from 'vue'

const props = defineProps({
  file: { type: String, required: true },            // nombre del .vst3 y del .component, sin extension
  name: { type: String, required: true },            // nombre del plugin
  app: { type: Boolean, default: false }             // true si el zip trae la app standalone
})

const paths = (root) => [
  root + '/Library/Audio/Plug-Ins/VST3/' + props.file + '.vst3',
  root + '/Library/Audio/Plug-Ins/Components/' + props.file + '.component',
  ...(props.app ? ['/Applications/' + props.file + '.app'] : [])
].join(' ')

const options = computed(() => [
  { id: 'user', title: 'If you copied it to your own Library', where: '~/Library/Audio/Plug-Ins/…', cmd: 'xattr -dr com.apple.quarantine ' + paths('~') },
  { id: 'all', title: 'If you copied it to the main Library (all users)', where: '/Library/Audio/Plug-Ins/…', cmd: 'sudo xattr -dr com.apple.quarantine ' + paths('') }
])

const copied = ref('')
function copy(o) {
  navigator.clipboard.writeText(o.cmd)
  copied.value = o.id
  setTimeout(() => { copied.value = '' }, 2000)
}
</script>

<template>
  <div class="mac-install">
    <div class="mac-install-title">macOS: one step before the first use</div>
    <p>macOS blocks downloaded software that isn't registered with Apple, which costs a yearly fee. We'd rather keep our plugins free or very low cost, so you may see that {{ name }} is "damaged", "Not Opened" or can't be verified. Nothing is wrong with it. To tell your Mac that you trust it:</p>
    <ol>
      <li>Copy the files to their folders and close your DAW.</li>
      <li>Open <b>Terminal</b> (Applications › Utilities).</li>
      <li>Copy the <b>whole</b> line that matches your folder, paste it and press Return.</li>
    </ol>
    <div v-for="o in options" :key="o.id" class="mac-install-cmd">
      <div class="mac-install-where"><b>{{ o.title }}</b> <span>{{ o.where }}</span></div>
      <code>{{ o.cmd }}</code>
      <button class="rock-copy-btn" @click="copy(o)">{{ copied === o.id ? 'Copied!' : 'Copy' }}</button>
      <p v-if="o.id === 'all'">It asks for your Mac password. Nothing shows while you type it; that's normal.</p>
    </div>
    <p>If no message appears, it worked: open your DAW and rescan. "No such file" only means you didn't copy that format. If it says "Operation not permitted", delete the files, copy them again from the zip and run the line <b>before</b> opening your DAW.</p>
  </div>
</template>
