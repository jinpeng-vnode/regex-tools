<script setup lang="ts">
import { useRegexStore } from '../../stores/regex'
import AppHeader from '../../components/AppHeader.vue'
import AppFooter from '../../components/AppFooter.vue'
import RegexInput from '../../components/RegexInput.vue'
import TestTextEditor from '../../components/TestTextEditor.vue'
import MatchResults from '../../components/MatchResults.vue'

defineProps<{ title: string; description: string; pattern: string; flags: string; testText: string; tips: string[] }>()
const store = useRegexStore()

function loadExample(pattern: string, flags: string, testText: string) {
  store.pattern = pattern
  store.flags = flags
  store.testText = testText
}
</script>

<template>
  <div class="landing">
    <AppHeader />
    <main class="container">
      <section class="hero">
        <h1>{{ title }}</h1>
        <p>{{ description }}</p>
        <button class="try-btn" @click="loadExample(pattern, flags, testText)">加载示例到测试器</button>
      </section>
      <div class="editor-area">
        <div class="left"><RegexInput /><TestTextEditor /></div>
        <div class="right"><MatchResults /></div>
      </div>
      <section class="tips">
        <h2>使用技巧</h2>
        <ul><li v-for="(tip, i) in tips" :key="i">{{ tip }}</li></ul>
      </section>
      <section class="back"><router-link to="/">← 返回完整测试器</router-link></section>
    </main>
    <AppFooter />
  </div>
</template>

<style scoped>
.landing { min-height: 100vh; display: flex; flex-direction: column; }
main { flex: 1; padding: 30px 20px; }
.hero { text-align: center; margin-bottom: 30px; }
.hero h1 { font-size: 28px; margin-bottom: 8px; color: var(--accent); }
.hero p { color: var(--text-secondary); margin-bottom: 16px; }
.try-btn { background: var(--accent); color: #000; font-weight: 600; padding: 10px 24px; border: none; border-radius: var(--radius); }
.editor-area { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px; }
.left, .right { display: flex; flex-direction: column; gap: 16px; }
.tips { background: var(--bg-card); border-radius: var(--radius); padding: 20px; border: 1px solid var(--border); margin-bottom: 20px; }
.tips h2 { font-size: 18px; margin-bottom: 12px; }
.tips li { color: var(--text-secondary); font-size: 14px; margin-bottom: 6px; padding-left: 12px; }
.back { text-align: center; padding: 20px; }
@media (max-width: 1024px) { .editor-area { grid-template-columns: 1fr; } }
</style>
