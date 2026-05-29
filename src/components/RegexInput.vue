<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useRegexStore } from '../stores/regex'
import * as monaco from 'monaco-editor'
import { AlertCircle } from 'lucide-vue-next'

const store = useRegexStore()
const editorRef = ref<HTMLDivElement>()
let editor: monaco.editor.IStandaloneCodeEditor

const flagOptions = [
  { value: 'g', label: 'g (全局)' },
  { value: 'i', label: 'i (忽略大小写)' },
  { value: 'm', label: 'm (多行)' },
  { value: 's', label: 's (dotAll)' },
  { value: 'u', label: 'u (Unicode)' },
]

function toggleFlag(f: string) {
  store.flags = store.flags.includes(f) ? store.flags.replace(f, '') : store.flags + f
}

onMounted(() => {
  if (!editorRef.value) return
  editor = monaco.editor.create(editorRef.value, {
    value: store.pattern,
    language: 'plaintext',
    theme: 'vs-dark',
    minimap: { enabled: false },
    lineNumbers: 'off',
    scrollBeyondLastLine: false,
    wordWrap: 'on',
    fontSize: 16,
    renderLineHighlight: 'none',
    overviewRulerLanes: 0,
    hideCursorInOverviewRuler: true,
    scrollbar: { vertical: 'hidden', horizontal: 'hidden' },
    padding: { top: 8, bottom: 8 },
    automaticLayout: true,
  })
  editor.onDidChangeModelContent(() => {
    store.pattern = editor.getValue()
  })
})

watch(() => store.pattern, (val) => {
  if (editor && editor.getValue() !== val) editor.setValue(val)
})
</script>

<template>
  <div class="regex-input">
    <div class="section-header">
      <label>正则表达式</label>
      <div class="flags">
        <button v-for="f in flagOptions" :key="f.value" :class="{ active: store.flags.includes(f.value) }" @click="toggleFlag(f.value)" :title="f.label">{{ f.value }}</button>
      </div>
    </div>
    <div ref="editorRef" class="editor"></div>
    <div v-if="store.error" class="error">
      <AlertCircle :size="14" />
      {{ store.error }}
    </div>
  </div>
</template>

<style scoped>
.regex-input { background: var(--bg-card); border-radius: var(--radius); border: 1px solid var(--border); overflow: hidden; }
.section-header { display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; border-bottom: 1px solid var(--border); }
label { font-size: 13px; font-weight: 600; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.5px; }
.flags { display: flex; gap: 4px; }
.flags button { padding: 2px 8px; font-size: 12px; font-weight: 600; }
.editor { height: 60px; }
.error { display: flex; align-items: center; gap: 6px; padding: 8px 14px; background: rgba(239,83,80,0.1); color: var(--error); font-size: 12px; border-top: 1px solid var(--border); }
</style>
