<script setup lang="ts">
import LandingPage from './LandingPage.vue'
</script>
<template>
  <LandingPage title="URL正则表达式" description="匹配HTTP和HTTPS网址链接" pattern="https?://[\w\-._~:/?#\[\]@!$&'()*+,;=%]+" flags="g" testText="访问 https://www.example.com/path?q=test&page=1 或 http://api.test.org/v2" :tips="['同时匹配http和https协议', '支持带查询参数和锚点的URL', '支持端口号如 :8080', '不匹配ftp等其他协议，如需要可改为 \\w+://']" />
</template>
