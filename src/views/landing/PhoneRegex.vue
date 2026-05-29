<script setup lang="ts">
import LandingPage from './LandingPage.vue'
</script>
<template>
  <LandingPage title="手机号正则表达式" description="匹配中国大陆11位手机号码" pattern="1[3-9]\d{9}" flags="g" testText="我的手机号是13812345678，备用号15900001111，座机010-12345678" :tips="['匹配1开头的11位数字', '第二位限制为3-9（覆盖所有运营商号段）', '不匹配座机号码和短号', '如需匹配带区号格式可扩展为: (?:(?:\\+|00)86)?1[3-9]\\d{9}']" />
</template>
