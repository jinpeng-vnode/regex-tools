<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRegexStore } from '../stores/regex'
import { templates } from '../data/templates'
import { Library, Copy } from 'lucide-vue-next'

const store = useRegexStore()
const activeCategory = ref('全部')
const categories = computed(() => ['全部', ...new Set(templates.map(t => t.category))])
const filtered = computed(() => activeCategory.value === '全部' ? templates : templates.filter(t => t.category === activeCategory.value))

function applyTemplate(t: typeof templates[0]) {
  store.pattern = t.pattern
  store.flags = t.flags
  store.testText = t.testText
}

function copyPattern(pattern: string) {
  navigator.clipboard.writeText(pattern)
}
</script>

<template>
  <div class="template-library">
    <div class="section-header">
      <label><Library :size="14" /> 常用正则模板</label>
      <div class="categories">
        <button v-for="c in categories" :key="c" :class="{ active: activeCategory === c }" @click="activeCategory = c">{{ c }}</button>
      </div>
    </div>
    <div class="templates-grid">
      <div v-for="t in filtered" :key="t.name" class="template-card" @click="applyTemplate(t)">
        <div class="card-header">
          <span class="name">{{ t.name }}</span>
          <button class="copy-btn" @click.stop="copyPattern(t.pattern)" title="复制"><Copy :size="12" /></button>
        </div>
        <code class="pattern">{{ t.pattern }}</code>
        <p class="desc">{{ t.description }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.template-library { background: var(--bg-card); border-radius: var(--radius); border: 1px solid var(--border); overflow: hidden; }
.section-header { display: flex; align-items: center; justify-content: space-between; padding: 12px 14px; border-bottom: 1px solid var(--border); flex-wrap: wrap; gap: 8px; }
.section-header label { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; color: var(--text-secondary); }
.categories { display: flex; gap: 4px; }
.templates-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 12px; padding: 14px; }
.template-card { background: var(--bg-secondary); border: 1px solid var(--border); border-radius: 6px; padding: 12px; cursor: pointer; transition: all 0.2s; }
.template-card:hover { border-color: var(--accent); transform: translateY(-1px); }
.card-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px; }
.name { font-weight: 600; font-size: 14px; }
.copy-btn { padding: 4px; border: none; background: transparent; }
.pattern { display: block; font-size: 12px; color: var(--accent); word-break: break-all; margin-bottom: 4px; }
.desc { font-size: 12px; color: var(--text-secondary); }
</style>
