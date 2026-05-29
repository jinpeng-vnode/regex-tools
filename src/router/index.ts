import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', component: () => import('../views/Home.vue'), meta: { title: 'RegexTool - 在线正则表达式测试器' } },
  { path: '/email-regex', component: () => import('../views/landing/EmailRegex.vue'), meta: { title: '邮箱正则表达式 - RegexTool' } },
  { path: '/phone-regex', component: () => import('../views/landing/PhoneRegex.vue'), meta: { title: '手机号正则表达式 - RegexTool' } },
  { path: '/url-regex', component: () => import('../views/landing/UrlRegex.vue'), meta: { title: 'URL正则表达式 - RegexTool' } },
  { path: '/ip-regex', component: () => import('../views/landing/IpRegex.vue'), meta: { title: 'IP地址正则表达式 - RegexTool' } },
  { path: '/date-regex', component: () => import('../views/landing/DateRegex.vue'), meta: { title: '日期正则表达式 - RegexTool' } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  document.title = (to.meta.title as string) || 'RegexTool - 在线正则表达式测试器'
})

export default router
