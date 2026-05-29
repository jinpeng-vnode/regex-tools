// 正则表达式语法解析器 - 将正则转为可读的解释文本
export interface ExplanationNode {
  text: string
  type: 'literal' | 'quantifier' | 'group' | 'anchor' | 'charset' | 'special' | 'alternation'
  children?: ExplanationNode[]
}

const TOKEN_MAP: Record<string, string> = {
  '.': '任意字符（除换行符）',
  '\\d': '数字 [0-9]',
  '\\D': '非数字 [^0-9]',
  '\\w': '单词字符 [a-zA-Z0-9_]',
  '\\W': '非单词字符',
  '\\s': '空白字符',
  '\\S': '非空白字符',
  '\\b': '单词边界',
  '\\B': '非单词边界',
  '\\n': '换行符',
  '\\t': '制表符',
  '\\r': '回车符',
  '^': '字符串开头',
  '$': '字符串结尾',
}

export function explainRegex(pattern: string): ExplanationNode[] {
  const nodes: ExplanationNode[] = []
  let i = 0

  while (i < pattern.length) {
    const ch = pattern[i]

    if (ch === '\\' && i + 1 < pattern.length) {
      const seq = pattern.slice(i, i + 2)
      if (TOKEN_MAP[seq]) {
        nodes.push({ text: seq, type: 'special', children: [{ text: TOKEN_MAP[seq], type: 'literal' }] })
      } else {
        nodes.push({ text: seq, type: 'literal', children: [{ text: `转义字符 "${pattern[i + 1]}"`, type: 'literal' }] })
      }
      i += 2
    } else if (ch === '[') {
      const end = findClosingBracket(pattern, i)
      const charset = pattern.slice(i, end + 1)
      const negated = pattern[i + 1] === '^'
      nodes.push({ text: charset, type: 'charset', children: [{ text: `${negated ? '不匹配' : '匹配'}字符集: ${charset}`, type: 'literal' }] })
      i = end + 1
    } else if (ch === '(') {
      const end = findClosingParen(pattern, i)
      const group = pattern.slice(i, end + 1)
      const inner = pattern.slice(i + 1, end)
      let desc = '捕获组'
      if (inner.startsWith('?:')) desc = '非捕获组'
      else if (inner.startsWith('?=')) desc = '正向前瞻'
      else if (inner.startsWith('?!')) desc = '负向前瞻'
      else if (inner.startsWith('?<=')) desc = '正向后顾'
      else if (inner.startsWith('?<!')) desc = '负向后顾'
      else if (inner.startsWith('?<')) desc = `命名捕获组 "${inner.match(/\?<([^>]+)>/)?.[1]}"`
      nodes.push({ text: group, type: 'group', children: [{ text: desc, type: 'literal' }] })
      i = end + 1
    } else if (ch === '|') {
      nodes.push({ text: '|', type: 'alternation', children: [{ text: '或（替代分支）', type: 'literal' }] })
      i++
    } else if ('*+?'.includes(ch)) {
      const lazy = pattern[i + 1] === '?'
      const qMap: Record<string, string> = { '*': '0次或多次', '+': '1次或多次', '?': '0次或1次' }
      nodes.push({ text: lazy ? ch + '?' : ch, type: 'quantifier', children: [{ text: `${qMap[ch]}${lazy ? '（非贪婪）' : ''}`, type: 'literal' }] })
      i += lazy ? 2 : 1
    } else if (ch === '{') {
      const end = pattern.indexOf('}', i)
      if (end !== -1) {
        const q = pattern.slice(i, end + 1)
        const parts = q.slice(1, -1).split(',')
        let desc = ''
        if (parts.length === 1) desc = `恰好 ${parts[0]} 次`
        else if (parts[1] === '') desc = `至少 ${parts[0]} 次`
        else desc = `${parts[0]} 到 ${parts[1]} 次`
        nodes.push({ text: q, type: 'quantifier', children: [{ text: desc, type: 'literal' }] })
        i = end + 1
      } else {
        nodes.push({ text: ch, type: 'literal', children: [{ text: `字面量 "${ch}"`, type: 'literal' }] })
        i++
      }
    } else if (TOKEN_MAP[ch]) {
      nodes.push({ text: ch, type: 'anchor', children: [{ text: TOKEN_MAP[ch], type: 'literal' }] })
      i++
    } else {
      nodes.push({ text: ch, type: 'literal', children: [{ text: `字面量 "${ch}"`, type: 'literal' }] })
      i++
    }
  }
  return nodes
}

function findClosingBracket(s: string, start: number): number {
  for (let i = start + 1; i < s.length; i++) {
    if (s[i] === '\\') { i++; continue }
    if (s[i] === ']') return i
  }
  return s.length - 1
}

function findClosingParen(s: string, start: number): number {
  let depth = 0
  for (let i = start; i < s.length; i++) {
    if (s[i] === '\\') { i++; continue }
    if (s[i] === '(') depth++
    if (s[i] === ')') { depth--; if (depth === 0) return i }
  }
  return s.length - 1
}
