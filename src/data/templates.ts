export interface RegexTemplate {
  name: string
  pattern: string
  flags: string
  description: string
  category: string
  testText: string
}

export const templates: RegexTemplate[] = [
  { name: '邮箱地址', pattern: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}', flags: 'g', description: '匹配标准邮箱格式', category: '常用', testText: '联系我: test@example.com 或 user.name+tag@domain.co.uk' },
  { name: '手机号(中国)', pattern: '1[3-9]\\d{9}', flags: 'g', description: '匹配中国大陆手机号', category: '常用', testText: '我的手机号是13812345678，备用号15900001111' },
  { name: 'URL', pattern: 'https?://[\\w\\-._~:/?#\\[\\]@!$&\'()*+,;=%]+', flags: 'g', description: '匹配HTTP/HTTPS链接', category: '常用', testText: '访问 https://www.example.com/path?q=1 或 http://test.org' },
  { name: 'IPv4地址', pattern: '(?:(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d?)\\.){3}(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d?)', flags: 'g', description: '匹配IPv4地址', category: '网络', testText: '服务器IP: 192.168.1.1, 网关: 10.0.0.1, 无效: 256.1.1.1' },
  { name: '日期(YYYY-MM-DD)', pattern: '\\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\\d|3[01])', flags: 'g', description: '匹配ISO日期格式', category: '日期', testText: '生日: 1990-01-15, 今天: 2026-05-29' },
  { name: '身份证号', pattern: '[1-9]\\d{5}(?:19|20)\\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\\d|3[01])\\d{3}[\\dXx]', flags: 'g', description: '匹配18位身份证号', category: '常用', testText: '身份证: 110101199001011234' },
  { name: 'HTML标签', pattern: '<([a-zA-Z][a-zA-Z0-9]*)\\b[^>]*>(.*?)</\\1>', flags: 'gs', description: '匹配HTML标签及内容', category: '开发', testText: '<div class="test">Hello</div><span>World</span>' },
  { name: '十六进制颜色', pattern: '#(?:[0-9a-fA-F]{3}){1,2}\\b', flags: 'g', description: '匹配CSS颜色值', category: '开发', testText: '颜色: #fff, #FF5733, #abc123' },
  { name: '密码强度', pattern: '(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}', flags: '', description: '至少8位，含大小写字母、数字和特殊字符', category: '验证', testText: 'Weak1, Strong@Pass1, hello, Test123!@#' },
  { name: '中文字符', pattern: '[\\u4e00-\\u9fa5]+', flags: 'g', description: '匹配中文字符', category: '常用', testText: 'Hello你好World世界Test测试' },
]
