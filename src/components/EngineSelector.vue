<script setup lang="ts">
import { useRegexStore, type Engine } from '../stores/regex'
import { Cpu } from 'lucide-vue-next'

const store = useRegexStore()
const engines: { value: Engine; label: string }[] = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'python', label: 'Python' },
  { value: 'golang', label: 'Go' },
]
</script>

<template>
  <div class="engine-selector">
    <Cpu :size="14" />
    <span class="label">引擎:</span>
    <button v-for="e in engines" :key="e.value" :class="{ active: store.engine === e.value }" @click="store.engine = e.value">{{ e.label }}</button>
    <span v-if="store.engine !== 'javascript'" class="note">* 当前使用JS引擎模拟，语法差异请参考对应文档</span>
  </div>
</template>

<style scoped>
.engine-selector { display: flex; align-items: center; gap: 8px; color: var(--text-secondary); font-size: 13px; }
.label { font-weight: 600; }
.note { font-size: 11px; color: var(--warning); margin-left: 8px; }
</style>
