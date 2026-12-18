import { describe, expect, it } from 'vitest'
import { bossMoves, moves, previewBoss, previewEvents } from '../src/components/MoveBook'
import { bossCue } from '../src/components/bossCue'
import { enemies, enemyPool } from '../src/data/enemies'
import type { BattleEvent } from '../src/engine/types'

type Effect = [BattleEvent['fx'], BattleEvent['target'], number]
const expected: Record<(typeof moves)[number]['fx'], Effect[]> = {
  critical: [['critical', 'enemy', 29]],
  slash: [['slash', 'enemy', 22]],
  pierce: [['pierce', 'enemy', 14]],
  guard: [['guard', 'player', 12]],
  purify: [
    ['purify', 'player', 1],
    ['guard', 'player', 8],
    ['heal', 'player', 4],
  ],
  heal: [
    ['heal', 'player', 5],
    ['slash', 'enemy', 30],
  ],
  heavy_attack: [['heavy_attack', 'player', 17]],
  multi_attack: Array.from({ length: 3 }, (): Effect => ['multi_attack', 'player', 6]),
  drain: [
    ['drain', 'player', 10],
    ['drain', 'enemy', 10],
    ['block', 'enemy', 5],
  ],
  curse: [['curse', 'player', 1]],
  charge: [['charge', 'enemy', 0]],
  ultimate: [['ultimate', 'player', 35]],
  block: [['block', 'enemy', 12]],
  thorns: [['thorns', 'enemy', 4]],
}

describe('招式图鉴', () => {
  it('常规页首招为暴击，14 招均可独立选择', () => {
    expect(moves[0].fx).toBe('critical')
    expect(moves).toHaveLength(14)
    expect(new Set(moves.map((m) => m.fx)).size).toBe(14)
  })

  it.each([...moves])('$title 的目标、特效和数值与重播一致', (move) => {
    expect(enemyPool(move)).toContain(move.enemy)
    const events = previewEvents(move)
    expect(events.map((e) => [e.fx, e.target, e.amount])).toEqual(expected[move.fx])
    expect(previewEvents(move)).toEqual(events)
    if (move.fx === 'pierce') {
      expect(events[0]).toMatchObject({ blocked: 0, shieldBefore: 12, shieldAfter: 12 })
    }
  })
})

describe('首领图鉴', () => {
  const damage = {
    examiner: [20],
    architect: [6, 6, 6],
    hr: [18],
    redisson: [22],
    innodb: [12, 12],
    fullgc: [35],
    aqs: [10, 10, 10],
  }

  it('三轮面试与四域首领各有专属技能、阶段切换和死亡动画', () => {
    expect(bossMoves[0]).toMatchObject({ enemy: 'examiner', scene: 'skill' })
    expect(bossMoves).toHaveLength(21)
    expect(new Set(bossMoves.map((m) => m.title)).size).toBe(21)
    for (const id of Object.keys(damage)) {
      expect(bossMoves.filter((m) => m.enemy === id).map((m) => m.scene)).toEqual([
        'skill',
        'phase',
        'death',
      ])
    }
  })

  it.each(bossMoves)('$title 对应实战结算及首领演出，重播不依赖上一局', (move) => {
    const state = previewBoss(move)
    expect(enemyPool(state)).toContain(move.enemy)
    const boss = enemies[move.enemy]
    expect(state.question.domain).toBe(boss.domain)
    expect(previewBoss(move)).toEqual(state)
    expect(bossCue(state)).toMatchObject({ id: move.enemy, kind: move.scene })
    const hits = state.events.filter((e) => e.kind === 'damage')
    if (move.scene === 'skill') {
      expect(hits.map((hit) => hit.amount)).toEqual(damage[move.enemy])
      expect(hits.every((hit) => hit.target === 'player' && hit.label === move.title)).toBe(true)
    } else {
      expect(hits[0].target).toBe('enemy')
      if (move.scene === 'phase') {
        expect(hits[0].hpBefore).toBeGreaterThan(boss.maxHp / 2)
        expect(state.enemyHp).toBeGreaterThan(0)
        expect(state.enemyHp).toBeLessThan(boss.maxHp / 2)
        expect(state.phaseTwo).toBe(true)
      } else {
        expect(hits[0].hpBefore).toBe(10)
        expect(state.enemyHp).toBe(0)
      }
    }
  })
})
