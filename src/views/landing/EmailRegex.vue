<script setup lang="ts">
import LandingPage from './LandingPage.vue'
</script>
<template>
  <LandingPage title="邮箱正则表达式" description="验证和提取邮箱地址的正则表达式，支持常见邮箱格式" pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}" flags="g" testText="联系我: test@example.com 或 user.name+tag@domain.co.uk，无效: @bad, no@" :tips="['支持带+号的Gmail别名格式', '域名部分支持多级子域名', '不匹配缺少@或域名的无效格式', '如需更严格验证建议配合后端校验']" />
</template>
