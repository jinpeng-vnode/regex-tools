<script setup lang="ts">
import LandingPage from './LandingPage.vue'
</script>
<template>
  <LandingPage title="IP地址正则表达式" description="匹配IPv4地址格式（0.0.0.0 - 255.255.255.255）" pattern="(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)" flags="g" testText="服务器: 192.168.1.1, 网关: 10.0.0.1, DNS: 8.8.8.8, 无效: 256.1.1.1" :tips="['严格验证每段范围0-255', '不匹配超出范围的数字如256', '如需匹配IPv6可使用更复杂的模式', '建议配合\\b单词边界避免匹配到版本号等']" />
</template>
