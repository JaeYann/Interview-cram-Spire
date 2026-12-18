import { describe, expect, it } from 'vitest'
import { originalQuestions, questions } from '../src/data/questions'
import { courseUrl } from '../src/data/course'
import { entriesFor, markdown } from '../src/engine/notes'
import { generateLocal } from '../src/engine/resumeGenerator'
import { playCard, startBattle, getFloor } from '../src/engine/combat'
import { bossCue, bossHold, deathDuration, deathStart } from '../src/components/bossCue'
import { bossMoves, previewBoss } from '../src/components/MoveBook'
import { syncEnemyPhase } from '../src/engine/intents'
import { enemies } from '../src/data/enemies'

describe('黑马 2023 经典题库', () => {
  it('每道经典题都有本篇分集，基础题和简历模式保留独立编号', () => {
    const bounds = { redis: [7, 19], mysql: [21, 34], juc: [87, 115], jvm: [116, 134] }
    const distinct = new Set([...questions, ...originalQuestions].map((q) => q.id))
    expect(distinct.size).toBe(160)
    for (const q of questions) {
      const [start, end] = bounds[q.domain]
      expect(q.id.startsWith('hm23_' + q.domain + '_')).toBe(true)
      expect(Number.isInteger(q.coursePart)).toBe(true)
      expect(q.coursePart).toBeGreaterThanOrEqual(start)
      expect(q.coursePart).toBeLessThanOrEqual(end)
    }
    expect(startBattle('redis', [], 0, 42).question.coursePart).toBeDefined()
    expect(generateLocal('Redis 缓存穿透').questions.every((q) => !q.coursePart)).toBe(true)
  })
  it('旧错题按原题回显，新错题笔记带正确分集链接', () => {
    const rows = entriesFor(
      [originalQuestions[0], questions[0]].map((q, at) => ({
        questionId: q.id,
        at,
        selected: 0,
        floor: 1,
      })),
    )
    expect(rows.map((r) => r.question.prompt)).toEqual([questions[0].prompt, originalQuestions[0].prompt])
    expect(markdown(rows, '复习').split(courseUrl + '?p=7')).toHaveLength(2)
    expect(markdown(rows.slice(1), '旧版')).not.toContain(courseUrl)
  })
})

describe('首领演出边界', () => {
  it.each(bossMoves.filter((m) => m.scene === 'phase'))(
    '$enemy 半血转场只触发一次，恢复后不重放，穿甲击杀走死亡时序',
    (move) => {
      const s = previewBoss(move)
      expect(s.events.filter((e) => e.fx === 'phase')).toHaveLength(1)
      const max = enemies[move.enemy].maxHp
      s.events = []
      s.enemyHp = max
      syncEnemyPhase(s)
      s.enemyHp = 10
      syncEnemyPhase(s)
      expect(bossCue(s)?.kind).toBe('idle')
      s.phase = 'combat'
      s.hand = [{ uid: 'final', cardId: 'reverse_interview' }]
      const dead = playCard(s, 'final', 1500)
      expect(dead.phase).toBe(move.floor === 12 || move.enemy === 'hr' ? 'victory' : 'reward')
      expect(bossCue(dead)?.kind).toBe('death')
      expect(bossHold(dead)).toBe(deathDuration + deathStart)
    },
  )
  it('改排到第三层的简历模式 AQS 仍触发影阵，不能把一击致死当转场', () => {
    const adv = generateLocal('JUC 并发 线程池 AQS')
    adv.domains[2] = 'juc'
    const s = startBattle('juc', [], 0, 42, adv)
    Object.assign(s, { enemyId: 'aqs', floor: 3, enemyHp: 85, events: [] })
    expect(getFloor(s).domain).toBe('juc')
    syncEnemyPhase(s)
    expect(s.phaseTwo).toBe(false)
    s.hand = [{ uid: 'counter', cardId: 'reverse_interview' }]
    const lower = playCard(s, 'counter', 10)
    expect(bossCue(lower)).toMatchObject({ id: 'aqs', kind: 'phase' })
    const dead = playCard({ ...s, enemyHp: 9 }, 'counter', 10)
    expect(bossCue(dead)?.kind).toBe('death')
    expect(dead.phaseTwo).toBe(false)
  })
})
