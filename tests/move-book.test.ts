import { describe, expect, it } from 'vitest'
import { moves, previewEvents } from '../src/components/MoveBook'
import { enemyPool } from '../src/data/enemies'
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
  it('默认演示暴击，14 招均可独立选择', () => {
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
