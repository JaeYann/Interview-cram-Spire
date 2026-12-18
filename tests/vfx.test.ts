import { describe, expect, it } from 'vitest'
import { sequence } from '../src/components/VfxLayer'
import { answer, playCard, startBattle } from '../src/engine/combat'
import { generateLocal } from '../src/engine/resumeGenerator'

describe('战报与视觉时序', () => {
  it('多段攻击中护盾衔接准确，三段跳字各间隔 160 毫秒', () => {
    const s = startBattle('juc', [], 0, 12)
    s.floor = 10
    s.enemyId = 'assassin'
    s.shield = 6
    const result = answer(s, (s.question.answerIndex + 1) % 4, 2000)
    const clips = sequence(result.events).filter((c) => c.event.fx === 'multi_attack')
    expect(clips.map((c) => [c.delay, c.event.shieldAfter, c.event.hpAfter])).toEqual([
      [150, 2, 100],
      [310, 0, 98],
      [470, 0, 94],
    ])
  })
  it('STW 停止帧结束后再落雷', () => {
    const s = startBattle('jvm', [], 0, 123)
    s.floor = 9
    s.enemyId = 'fullgc'
    const hits = []
    for (let turn = 1; turn <= 6; turn++) {
      s.turn = turn
      const result = answer(s, (s.question.answerIndex + 1) % 4, 2000)
      hits.push(...sequence(result.events).filter((c) => c.event.fx === 'ultimate'))
    }
    expect(hits.length).toBeGreaterThan(0)
    expect(hits.every((c) => c.delay >= 350)).toBe(true)
  })
  it('有诅咒时净化、叠盾、回血，无诅咒只抽牌', () => {
    const s = startBattle('redis', [], 0, 1)
    s.hp = 85
    s.hand = [{ uid: 'gc', cardId: 'minor_gc' }]
    const plain = playCard(s, 'gc', 2)
    expect(plain.hand).toHaveLength(2)
    expect(plain.events.some((e) => e.fx === 'purify')).toBe(false)
    s.hand.push({ uid: 'curse', cardId: 'knowledge_gap_curse' })
    const cleaned = playCard(s, 'gc', 2)
    expect([cleaned.hp, cleaned.shield, cleaned.hand.length]).toEqual([89, 8, 0])
    expect(cleaned.events.map((e) => e.fx)).toEqual(['purify', 'guard', 'heal'])
  })
  it.each(['Redis 高并发秒杀 库存', 'MySQL 索引 慢 SQL', 'JVM OOM G1', 'JUC 线程池 拒绝策略'])(
    '首题优先命中 %s，并为精英保留追问',
    (text) => {
      const plan = generateLocal(text)
      for (let seed = 0; seed < 12; seed++) {
        const q = startBattle(plan.domains[0], [], 0, seed, plan).question
        expect(q.resumeTags?.length).toBeGreaterThan(0)
        expect(q.followUpId).toBeUndefined()
        expect(plan.questions.some((other) => other.followUpId === q.id)).toBe(false)
      }
    },
  )
})