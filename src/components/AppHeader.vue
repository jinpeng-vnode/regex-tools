<script setup lang="ts">
import { Regex } from 'lucide-vue-next'
</script>

<template>
  <header class="header">
    <div class="container header-inner">
      <router-link to="/" class="logo">
        <Regex :size="24" />
        <span>RegexTool</span>
      </router-link>
      <nav>
        <router-link to="/">测试器</router-link>
        <router-link to="/email-regex">邮箱</router-link>
        <router-link to="/phone-regex">手机号</router-link>
        <router-link to="/url-regex">URL</router-link>
        <router-link to="/ip-regex">IP</router-link>
        <router-link to="/date-regex">日期</router-link>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header { background: var(--bg-secondary); border-bottom: 1px solid var(--border); padding: 12px 0; }
.header-inner { display: flex; align-items: center; justify-content: space-between; }
.logo { display: flex; align-items: center; gap: 8px; font-size: 18px; font-weight: 700; color: var(--accent); }
nav { display: flex; gap: 16px; }
nav a { color: var(--text-secondary); font-size: 14px; }
nav a:hover, nav a.router-link-active { color: var(--accent); }
</style>
