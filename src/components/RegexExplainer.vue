<script setup lang="ts">
import { computed } from 'vue'
import { useRegexStore } from '../stores/regex'
import { explainRegex } from '../utils/regex-explainer'
import { BookOpen } from 'lucide-vue-next'

const store = useRegexStore()
const explanation = computed(() => store.pattern ? explainRegex(store.pattern) : [])
</script>

<template>
  <div class="explainer">
    <div class="section-header">
      <label><BookOpen :size="14" /> 正则解释</label>
    </div>
    <div class="explain-body">
      <div v-if="!explanation.length" class="empty">输入正则表达式查看解析</div>
      <div v-for="(node, i) in explanation" :key="i" class="node" :class="node.type">
        <code class="token">{{ node.text }}</code>
        <span class="desc">{{ node.children?.[0]?.text }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.explainer { background: var(--bg-card); border-radius: var(--radius); border: 1px solid var(--border); overflow: hidden; flex: 1; display: flex; flex-direction: column; }
.section-header { display: flex; align-items: center; padding: 10px 14px; border-bottom: 1px solid var(--border); }
.section-header label { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; color: var(--text-secondary); }
.explain-body { overflow-y: auto; padding: 10px 14px; flex: 1; max-height: 300px; }
.empty { color: var(--text-secondary); font-size: 13px; text-align: center; padding: 20px; }
.node { display: flex; align-items: center; gap: 10px; padding: 4px 8px; border-radius: 4px; margin-bottom: 2px; font-size: 13px; }
.node:hover { background: var(--bg-secondary); }
.token { font-family: monospace; font-size: 14px; font-weight: 600; min-width: 60px; }
.desc { color: var(--text-secondary); }
.node.special .token { color: var(--accent); }
.node.quantifier .token { color: var(--warning); }
.node.group .token { color: #ab47bc; }
.node.anchor .token { color: var(--error); }
.node.charset .token { color: var(--success); }
.node.alternation .token { color: #ff7043; }
.node.literal .token { color: var(--text-primary); }
</style>
