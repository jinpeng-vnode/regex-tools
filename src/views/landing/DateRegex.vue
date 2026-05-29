<script setup lang="ts">
import LandingPage from './LandingPage.vue'
</script>
<template>
  <LandingPage title="日期正则表达式" description="匹配YYYY-MM-DD格式的ISO标准日期" pattern="\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])" flags="g" testText="生日: 1990-01-15, 今天: 2026-05-29, 无效: 2026-13-01, 2026-00-15" :tips="['月份限制01-12', '日期限制01-31', '不验证月份与日期的逻辑关系（如2月30日）', '如需匹配其他格式如DD/MM/YYYY可调整分隔符']" />
</template>
