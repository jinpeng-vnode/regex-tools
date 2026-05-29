<script setup lang="ts">
import { useRegexStore } from '../stores/regex'
import RegexInput from '../components/RegexInput.vue'
import TestTextEditor from '../components/TestTextEditor.vue'
import MatchResults from '../components/MatchResults.vue'
import RegexExplainer from '../components/RegexExplainer.vue'
import TemplateLibrary from '../components/TemplateLibrary.vue'
import EngineSelector from '../components/EngineSelector.vue'
import AppHeader from '../components/AppHeader.vue'
import AppFooter from '../components/AppFooter.vue'

const store = useRegexStore()
</script>

<template>
  <div class="home">
    <AppHeader />
    <main class="container">
      <div class="toolbar">
        <EngineSelector />
      </div>
      <div class="editor-area">
        <div class="left-panel">
          <RegexInput />
          <TestTextEditor />
        </div>
        <div class="right-panel">
          <MatchResults />
          <RegexExplainer />
        </div>
      </div>
      <TemplateLibrary />
    </main>
    <AppFooter />
  </div>
</template>

<style scoped>
.home { min-height: 100vh; display: flex; flex-direction: column; }
main { flex: 1; padding-top: 20px; padding-bottom: 40px; }
.toolbar { margin-bottom: 16px; display: flex; align-items: center; gap: 12px; }
.editor-area { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px; }
.left-panel, .right-panel { display: flex; flex-direction: column; gap: 16px; }
@media (max-width: 1024px) {
  .editor-area { grid-template-columns: 1fr; }
}
</style>
