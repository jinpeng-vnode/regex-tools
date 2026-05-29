import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export interface MatchGroup {
  index: number
  start: number
  end: number
  value: string
  groups: { name: string; value: string }[]
}

export type Engine = 'javascript' | 'python' | 'golang'

export const useRegexStore = defineStore('regex', () => {
  const pattern = ref('')
  const flags = ref('g')
  const testText = ref('')
  const engine = ref<Engine>('javascript')

  const matches = computed<MatchGroup[]>(() => {
    if (!pattern.value || !testText.value) return []
    try {
      // 所有引擎在前端都用JS执行，Python/Go模式仅标记语法差异提示
      const re = new RegExp(pattern.value, flags.value)
      const results: MatchGroup[] = []
      let match: RegExpExecArray | null
      let idx = 0

      if (flags.value.includes('g')) {
        while ((match = re.exec(testText.value)) !== null) {
          results.push(parseMatch(match, idx++))
          if (!match[0].length) re.lastIndex++
        }
      } else {
        match = re.exec(testText.value)
        if (match) results.push(parseMatch(match, 0))
      }
      return results
    } catch {
      return []
    }
  })

  const error = computed(() => {
    if (!pattern.value) return ''
    try {
      new RegExp(pattern.value, flags.value)
      return ''
    } catch (e: any) {
      return e.message
    }
  })

  function parseMatch(match: RegExpExecArray, idx: number): MatchGroup {
    const groups: { name: string; value: string }[] = []
    if (match.groups) {
      for (const [name, value] of Object.entries(match.groups)) {
        groups.push({ name, value: value ?? '' })
      }
    }
    // 捕获组（非命名）
    for (let i = 1; i < match.length; i++) {
      if (!match.groups || !Object.values(match.groups).includes(match[i])) {
        groups.push({ name: `Group ${i}`, value: match[i] ?? '' })
      }
    }
    return {
      index: idx,
      start: match.index,
      end: match.index + match[0].length,
      value: match[0],
      groups,
    }
  }

  // 持久化到localStorage
  watch([pattern, flags, testText, engine], () => {
    localStorage.setItem('regex-state', JSON.stringify({
      pattern: pattern.value,
      flags: flags.value,
      testText: testText.value,
      engine: engine.value,
    }))
  })

  // 恢复状态
  const saved = localStorage.getItem('regex-state')
  if (saved) {
    try {
      const s = JSON.parse(saved)
      pattern.value = s.pattern || ''
      flags.value = s.flags || 'g'
      testText.value = s.testText || ''
      engine.value = s.engine || 'javascript'
    } catch {}
  }

  return { pattern, flags, testText, engine, matches, error }
})
