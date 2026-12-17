import { describe, expect, it } from 'vitest'
import { questions, questionById, findQuestions } from '../src/data/questions'
import { domains } from '../src/ui'

describe('题库约束', () => {
  it('全库不重号、不重题', () => {
    expect(questions.length).toBe(80)
    expect(questionById.size).toBe(80)
    expect(new Set(questions.map((q) => q.prompt)).size).toBe(80)
  })
  it.each(domains)('%s 的难度分布、追问链、解析和实战题', (domain) => {
    const data = findQuestions(domain)
    expect([1, 2, 3].map((level) => data.filter((q) => q.difficulty === level).length)).toEqual([8, 8, 4])
    expect(data.filter((q) => q.codeSnippet?.trim()).length).toBeGreaterThanOrEqual(3)
    const targets = new Set(data.map((q) => q.followUpId))
    expect(data.filter((q) => q.followUpId && !targets.has(q.id)).length).toBeGreaterThanOrEqual(2)
    for (const q of data) {
      expect(q.options.length).toBe(4)
      expect(new Set(q.options).size).toBe(4)
      expect(q.options[q.answerIndex]?.trim().length).toBeGreaterThan(0)
      expect(q.prompt.length, q.id).toBeLessThanOrEqual(65)
      expect(q.hint.length, q.id).toBeLessThanOrEqual(15)
      expect(q.explanation.length, q.id).toBeGreaterThanOrEqual(40)
      expect(q.explanation.length, q.id).toBeLessThanOrEqual(80)
      expect(q.tags.length).toBeGreaterThan(0)
      const seen = [q.id]
      let next = q.followUpId
      while (next) {
        expect(seen).not.toContain(next)
        seen.push(next)
        const follow = questionById.get(next)
        expect(follow?.domain).toBe(domain)
        next = follow?.followUpId
      }
      expect(seen.length).toBeLessThanOrEqual(3)
    }
  })
})
