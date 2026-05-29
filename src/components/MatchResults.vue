<script setup lang="ts">
import { useRegexStore } from '../stores/regex'
import { List } from 'lucide-vue-next'

const store = useRegexStore()
</script>

<template>
  <div class="match-results">
    <div class="section-header">
      <label><List :size="14" /> 匹配详情</label>
    </div>
    <div class="results-body">
      <div v-if="!store.matches.length" class="empty">
        {{ store.pattern ? '无匹配结果' : '输入正则表达式开始测试' }}
      </div>
      <div v-for="m in store.matches" :key="m.index" class="match-item">
        <div class="match-header">
          <span class="match-idx">#{{ m.index + 1 }}</span>
          <span class="match-value">"{{ m.value }}"</span>
          <span class="match-pos">位置 {{ m.start }}-{{ m.end }}</span>
        </div>
        <div v-if="m.groups.length" class="groups">
          <div v-for="g in m.groups" :key="g.name" class="group-item">
            <span class="group-name">{{ g.name }}</span>
            <span class="group-value">"{{ g.value }}"</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.match-results { background: var(--bg-card); border-radius: var(--radius); border: 1px solid var(--border); overflow: hidden; max-height: 400px; display: flex; flex-direction: column; }
.section-header { display: flex; align-items: center; padding: 10px 14px; border-bottom: 1px solid var(--border); }
.section-header label { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; color: var(--text-secondary); }
.results-body { overflow-y: auto; padding: 10px 14px; flex: 1; }
.empty { color: var(--text-secondary); font-size: 13px; text-align: center; padding: 20px; }
.match-item { padding: 8px 10px; border-radius: 6px; background: var(--bg-secondary); margin-bottom: 8px; }
.match-header { display: flex; align-items: center; gap: 8px; font-size: 13px; }
.match-idx { color: var(--accent); font-weight: 700; }
.match-value { color: var(--success); font-family: monospace; word-break: break-all; }
.match-pos { color: var(--text-secondary); font-size: 11px; margin-left: auto; }
.groups { margin-top: 6px; padding-top: 6px; border-top: 1px solid var(--border); }
.group-item { display: flex; align-items: center; gap: 8px; font-size: 12px; padding: 2px 0; }
.group-name { color: var(--warning); font-weight: 600; }
.group-value { color: var(--text-primary); font-family: monospace; }
</style>
