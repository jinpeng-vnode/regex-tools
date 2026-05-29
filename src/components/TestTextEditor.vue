<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useRegexStore } from '../stores/regex'
import * as monaco from 'monaco-editor'
import { FileText } from 'lucide-vue-next'

const store = useRegexStore()
const editorRef = ref<HTMLDivElement>()
let editor: monaco.editor.IStandaloneCodeEditor
let decorations: monaco.editor.IEditorDecorationsCollection

onMounted(() => {
  if (!editorRef.value) return
  editor = monaco.editor.create(editorRef.value, {
    value: store.testText,
    language: 'plaintext',
    theme: 'vs-dark',
    minimap: { enabled: false },
    lineNumbers: 'on',
    scrollBeyondLastLine: false,
    wordWrap: 'on',
    fontSize: 14,
    automaticLayout: true,
    padding: { top: 8, bottom: 8 },
  })
  decorations = editor.createDecorationsCollection([])
  editor.onDidChangeModelContent(() => {
    store.testText = editor.getValue()
  })
  updateHighlights()
})

watch(() => store.matches, updateHighlights)
watch(() => store.testText, (val) => {
  if (editor && editor.getValue() !== val) editor.setValue(val)
})

function updateHighlights() {
  if (!editor || !decorations) return
  const model = editor.getModel()
  if (!model) return

  const newDecorations = store.matches.map((m, i) => {
    const startPos = model.getPositionAt(m.start)
    const endPos = model.getPositionAt(m.end)
    return {
      range: new monaco.Range(startPos.lineNumber, startPos.column, endPos.lineNumber, endPos.column),
      options: {
        className: `match-highlight match-${i % 4}`,
        hoverMessage: { value: `匹配 #${m.index + 1}: "${m.value}"` },
      },
    }
  })
  decorations.set(newDecorations)
}
</script>

<template>
  <div class="test-editor">
    <div class="section-header">
      <label><FileText :size="14" /> 测试文本</label>
      <span class="match-count">{{ store.matches.length }} 个匹配</span>
    </div>
    <div ref="editorRef" class="editor"></div>
  </div>
</template>

<style scoped>
.test-editor { background: var(--bg-card); border-radius: var(--radius); border: 1px solid var(--border); overflow: hidden; flex: 1; min-height: 300px; display: flex; flex-direction: column; }
.section-header { display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; border-bottom: 1px solid var(--border); }
.section-header label { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; color: var(--text-secondary); }
.match-count { font-size: 12px; color: var(--success); font-weight: 600; }
.editor { flex: 1; min-height: 250px; }
</style>

<style>
.match-highlight { border-radius: 2px; }
.match-0 { background: rgba(79, 195, 247, 0.25); border: 1px solid rgba(79, 195, 247, 0.5); }
.match-1 { background: rgba(102, 187, 106, 0.25); border: 1px solid rgba(102, 187, 106, 0.5); }
.match-2 { background: rgba(255, 167, 38, 0.25); border: 1px solid rgba(255, 167, 38, 0.5); }
.match-3 { background: rgba(171, 71, 188, 0.25); border: 1px solid rgba(171, 71, 188, 0.5); }
</style>
