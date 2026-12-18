import { describe, expect, it } from 'vitest'
import { scoreFor } from '../src/audio/player'
import { bossCue } from '../src/components/bossCue'
import {
  advance,
  answer,
  getFloor,
  getIntent,
  getStatuses,
  playCard,
  startRun,
  visit,
} from '../src/engine/combat'
import { newStage, toMap } from '../src/engine/interview'
import type { Stage } from '../src/engine/mapGenerator'
import { generateLocal } from '../src/engine/resumeGenerator'
import type { GameState } from '../src/engine/types'
import type { Adventure, EnemyTier } from '../src/types/game'

function enter(stage: Stage, tier: EnemyTier, adventure?: Adventure) {
  let s = startRun('mysql', [], 0, 13, adventure)
  newStage(s, stage)
  // 沿实际生成的中路依次进入节点，略过前置战斗和奖励，保留选路与面试科目计数。
  if (tier === 'boss') {
    for (const node of s.map.filter((n) => n.col === 1 && n.kind !== 'boss')) {
      s = visit(s, node.id, node.step * 100)
      toMap(s)
    }
  }
  const node = s.map.find((n) => n.kind === tier)!
  const battle = visit(s, node.id, 1000)
  expect(battle.phase).toBe('combat')
  expect(battle.encounter?.tier).toBe(tier)
  return battle
}

// 直接对照答题前的每段预告、战斗回放事件、最终心态扣减。
function miss(s: GameState) {
  const intent = getIntent(s)
  const result = answer(s, (s.question.answerIndex + 1) % 4, s.startedAt + 500)
  const hits = result.events.filter((e) => e.kind === 'damage' && e.target === 'player')
  expect(hits.map((e) => e.amount)).toEqual(intent.hits)
  expect(result.feedback?.taken).toBe(intent.damage)
  expect(s.hp - result.hp).toBe(intent.damage)
  return result
}

const rounds = [
  {
    stage: 'first_round',
    id: 'examiner',
    music: 'examiner',
    phase: '赤卷开封',
    opening: { name: '朱印驳回', preview: '20', hits: [20] },
    second: { name: '密卷重封', preview: '14', hits: [14] },
    signature: { name: '朱印驳回', preview: '24', hits: [24] },
  },
  {
    stage: 'second_round',
    id: 'architect',
    music: 'architect',
    phase: '浑天星仪',
    opening: { name: '星轨三裁', preview: '6×3', hits: [6, 6, 6] },
    second: { name: '接口封锁', preview: '限 1 张', hits: [17] },
    signature: { name: '星轨三裁', preview: '8×3', hits: [8, 8, 8] },
  },
  {
    stage: 'hr_round',
    id: 'hr',
    music: 'bargain',
    phase: '金羽加冕',
    opening: { name: '预算封顶', preview: '10', hits: [12] },
    second: { name: '终轮压价', preview: '7×3', hits: [7, 7, 7] },
    // 第三回合施加的易伤仍生效，22 点基础伤害实际打出 33 点。
    signature: { name: '金秤裁决', power: 22, preview: '33', hits: [33] },
  },
] as const

it('出牌打破星仪阈值时限制立即同步，剩余张数不会变为负数', () => {
  const s = advance(miss(enter('second_round', 'boss')), 2000)
  s.enemyHp = 80
  s.hand = [{ uid: 'break', cardId: 'reverse_interview' }]
  s.cardsPlayed = 1
  expect(s.cardLimit).toBe(2)
  const next = playCard(s, 'break', 2200)
  expect(bossCue(next)).toMatchObject({ id: 'architect', kind: 'phase' })
  expect(next.cardLimit).toBe(1)
  expect(getStatuses(next, 'player')).toContainEqual(expect.objectContaining({ name: '限牌 0' }))
})

describe.each([
  { mode: '普通', adventure: undefined },
  { mode: '简历', adventure: generateLocal('MySQL 慢查询优化、线程池与 AQS') },
])('$mode 面试地图', ({ adventure }) => {
  it.each(rounds)('$stage 首领、配乐、变身和增强后的预告一致', (round) => {
    const initial = enter(round.stage, 'boss', adventure)
    expect(initial.enemyId).toBe(round.id)
    expect(scoreFor(initial)).toBe(round.music)
    expect(getIntent(initial)).toMatchObject(round.opening)
    const opening = miss(initial)
    expect(scoreFor(opening)).toBe(round.music)
    expect(bossCue(opening)).toMatchObject({ id: round.id, kind: round.id === 'hr' ? 'idle' : 'skill' })
    if (round.id === 'hr') expect(initial.enemyShield).toBe(10)

    const nearHalf = { ...initial, enemyHp: Math.ceil(getFloor(initial).maxHp / 2) }
    const changed = answer(nearHalf, nearHalf.question.answerIndex, 1500)
    expect(changed.enemyHp).toBeGreaterThan(0)
    expect(changed.enemyHp).toBeLessThan(getFloor(initial).maxHp / 2)
    expect(bossCue(changed)).toMatchObject({ id: round.id, kind: 'phase', enraged: true })
    expect(changed.events.filter((e) => e.fx === 'phase')).toMatchObject([{ label: round.phase }])

    const second = advance(changed, 2000)
    expect(getStatuses(second, 'enemy')).toContainEqual(
      expect.objectContaining({ id: 'phase', name: round.phase }),
    )
    expect(getIntent(second)).toMatchObject(round.second)
    if (round.id === 'examiner') expect(second.enemyShield).toBe(14)
    if (round.id === 'architect') expect(second.cardLimit).toBe(1)
    let finisher = advance(miss(second), 3000)
    if (round.id === 'hr') finisher = advance(miss(finisher), 4000)
    expect(getIntent(finisher)).toMatchObject(round.signature)
    expect(bossCue(miss(finisher))).toMatchObject({ id: round.id, kind: 'skill', enraged: true })

    const defeated = answer({ ...finisher, enemyHp: 1 }, finisher.question.answerIndex, 5000)
    expect(bossCue(defeated)).toMatchObject({ id: round.id, kind: 'death' })
    expect(advance(defeated, 8000).phase).toBe(round.id === 'hr' ? 'victory' : 'reward')
  })

  it.each(['normal', 'elite'] as const)('HR 的 %s 节点不播放首领曲，不触发首领演出或变身', (tier) => {
    const s = enter('hr_round', tier, adventure)
    expect(getIntent(s).name).toBe(tier === 'normal' ? '履历核验' : '施压追问')
    const half = answer({ ...s, enemyHp: Math.ceil(getFloor(s).maxHp / 2) }, s.question.answerIndex, 1500)
    expect(half.enemyHp).toBeGreaterThan(0)
    expect(half.enemyHp).toBeLessThan(getFloor(s).maxHp / 2)
    const defeated = answer({ ...s, enemyHp: 1 }, s.question.answerIndex, 1500)
    expect(defeated.enemyHp).toBe(0)
    for (const state of [s, miss(s), half, defeated]) {
      expect(scoreFor(state)).toBe('hr')
      expect(bossCue(state)).toBeUndefined()
      expect(state.phaseTwo).toBe(false)
      expect(state.events.some((e) => e.fx === 'phase')).toBe(false)
      expect(getStatuses(state, 'enemy').some((status) => status.id === 'phase')).toBe(false)
    }
  })
})
