import { describe, expect, it } from 'vitest'
import { cards } from '../src/data/cards'
import { floors } from '../src/data/floors'
import { relics } from '../src/data/relics'
import {
  advance, answer, camp, canPlay, chooseReward, enemyAttack, playCard, startBattle,
} from '../src/engine/combat'
import { addCard } from '../src/engine/deck'
import type { GameState } from '../src/engine/types'
import type { CardId, RelicId } from '../src/types/game'

function atFloor(floor: number, relics: RelicId[] = []) {
  let s = startBattle('redis', [], 0, 42)
  if (floor === 1) return s
  s.floor = floor - 1
  s.phase = 'reward'
  s.relics = relics
  s.seen = []
  s.rewards = [{ type: 'card', id: 'mvcc_snapshot' }]
  s = chooseReward(s, 0, 0)
  return s.phase === 'campfire' ? camp(s, 'heal', 0) : s
}

function use(s: GameState, id: CardId, elapsed = 0) {
  const copy = structuredClone(s)
  const card = addCard(copy, id)
  copy.hand.push(card)
  return playCard(copy, card.uid, s.startedAt + elapsed)
}

const right = (s: GameState, elapsed = 1000) => answer(s, s.question.answerIndex, s.startedAt + elapsed)
function wrong(s: GameState) {
  const index = [0, 1, 2, 3].find(i => i !== s.question.answerIndex && !s.eliminated.includes(i))!
  return answer(s, index, s.startedAt + 1000)
}
const next = (s: GameState) => advance(s, s.startedAt + 2000)

describe('回合、出题与牌堆', () => {
  it('固定输入可重放，不改动旧状态，非法操作不会重复结算', () => {
    const s = atFloor(1)
    expect(s).toMatchObject({ phase: 'combat', floor: 1, hp: 100, energy: 3, combo: 0, enemyHp: 45 })
    expect(s.hand).toHaveLength(4)
    expect(s.drawPile).toHaveLength(4)
    expect(s.deck).toHaveLength(8)
    expect(Object.keys(cards)).toHaveLength(15)
    expect(Object.keys(relics)).toHaveLength(8)
    const shot = right(s)
    expect(shot).toEqual(right(atFloor(1)))
    expect(s).toEqual(atFloor(1))
    expect(answer(s, -1, 0)).toBe(s)
    expect(answer(s, 4, 0)).toBe(s)
    expect(advance(s, 0)).toBe(s)
    expect(right(shot)).toBe(shot)
    expect(playCard(shot, shot.hand[0].uid, 0)).toBe(shot)
  })

  it('连击先增后算伤，五层封顶，平衡加成按本次层数计算', () => {
    let s = atFloor(1)
    s.enemyHp = 500
    for (const damage of [22, 26, 30, 34, 38, 38]) {
      const shot = right(s)
      expect(shot.feedback?.damage).toBe(damage)
      s = next(shot)
    }
    expect(s.combo).toBe(5)
    const buff = use(use(s, 'confident_answer'), 'rbtree_balance')
    expect(buff.shield).toBe(15)
    expect(right(buff).feedback?.damage).toBe(38 + 8 + 5 * 6)
    expect(wrong(buff).combo).toBe(0)
    expect(wrong(buff).bestCombo).toBe(5)
  })

  it('先扣护盾，仍加诅咒；新回合清盾、回满精力', () => {
    const s = use(use(atFloor(1), 'deep_breath'), 'read_source_hint')
    expect(s).toMatchObject({ shield: 17, energy: 1, hintVisible: true })
    const miss = wrong(s)
    expect(miss).toMatchObject({ enemyId: 'slime', hp: 100, shield: 7 }) // 5 × 2
    expect(miss.discardPile.at(-1)?.cardId).toBe('knowledge_gap_curse')
    expect(miss.mistakes).toHaveLength(1)
    expect(next(miss)).toMatchObject({ shield: 0, energy: 3, hintVisible: false })
  })

  it('手中诅咒无视护盾，打出永久净化，Minor GC 批量回收并治疗', () => {
    const s = atFloor(1)
    s.hp = 70
    s.shield = 50
    const first = addCard(s, 'knowledge_gap_curse')
    s.hand.push(first, addCard(s, 'knowledge_gap_curse'))
    expect(next(right(s)).hp).toBe(62)
    const cleaned = playCard(s, first.uid, 0)
    expect(cleaned.deck.some(c => c.uid === first.uid)).toBe(false)
    expect(cleaned.energy).toBe(2)
    const gc = use(s, 'minor_gc')
    expect(gc.deck.some(c => cards[c.cardId].isCurse)).toBe(false)
    expect(gc).toMatchObject({ hp: 78, shield: 66, energy: 2 })
    expect(use(gc, 'minor_gc').hand).toHaveLength(6)
  })

  it('布隆过滤器只排除错误项，引导话题刷新题目与选项，跳过保留连击', () => {
    let s = startBattle('jvm', [], 0)
    s = use(s, 'bloom_filter')
    expect(s.eliminated).toHaveLength(2)
    expect(s.eliminated).not.toContain(s.question.answerIndex)
    expect(answer(s, s.eliminated[0], 0)).toBe(s)
    expect(use(s, 'bloom_filter').energy).toBe(s.energy)
    s = use(s, 'steer_topic', 7000)
    expect(s.question.domain).toBe('jvm')
    expect(s.eliminated).toEqual([])
    expect(s.startedAt).toBe(7000)
    s = next(right(s))
    const skipped = use(s, 'circuit_breaker')
    expect(skipped).toMatchObject({ turn: 3, combo: 1, shield: 8, answered: 1, mistakes: [] })
  })

  it('洗牌重用弃牌，消耗牌不再抽到，不残留 TTL', () => {
    let s = use(atFloor(1), 'aof_rewrite')
    expect(s.energy).toBe(3)
    expect(s.hand).toHaveLength(6)
    expect(s.deck).toHaveLength(9)
    s = next(right(s))
    expect(s.hand.filter(c => c.ttl === 1)).toHaveLength(1)
    s.enemyHp = 80
    s = next(right(s))
    expect(s.logs.some(message => message.includes('已过期'))).toBe(true)
    const piles = [...s.hand, ...s.drawPile, ...s.discardPile]
    expect(new Set(piles.map(c => c.uid)).size).toBe(8)
    expect(piles.some(c => c.ttl || c.cardId === 'aof_rewrite')).toBe(false)
  })

  it.each([2, 5, 8, 11])('第 %i 层优先主追问链，连对穿甲无视护盾', floor => {
    let s = atFloor(floor)
    const prefix = 'hm23_' + floors[floor - 1].domain + '_'
    expect(s.question.id).toBe(prefix + '009')
    expect(next(wrong(s)).isFollowUp).toBe(false)
    s = next(right(s))
    expect(s.question.id).toBe(prefix + '010')
    expect(s.isFollowUp).toBe(true)
    s.enemyShield = 100
    const shot = right(s)
    expect(s.enemyHp - shot.enemyHp).toBe(15)
    expect(next(shot).question.id).toBe(prefix + '011')
  })

  it('每模块先出满 20 题；历史错题获得顿悟加成且不带入本局错题', () => {
    let s = atFloor(1)
    s.enemyHp = 1000
    const ids = new Set<string>()
    for (let i = 0; i < 20; i++) {
      ids.add(s.question.id)
      s = next(right(s))
    }
    expect(ids.size).toBe(20)
    const history = [...ids].map(questionId => ({ questionId, floor: 1, at: 0, selected: 1 }))
    const replay = startBattle('redis', history, 0, 42)
    replay.hp = 80
    expect(right(replay)).toMatchObject({ hp: 85, mistakes: [], feedback: { insight: true, damage: 30 } })
  })
})

describe('区域、遗物和首领机制', () => {
  it('开场触发冰美式、高星开源、手册与热点缓存', () => {
    const s = atFloor(2, ['iced_americano', 'high_star_oss', 'ali_manual', 'hot_key_cache'])
    expect(s).toMatchObject({ hp: 97, energy: 4, maxEnergy: 4, enemyHp: 60, shield: 12 })
    expect(s.eliminated).toHaveLength(1)
    expect(use(s, 'bloom_filter').eliminated).toHaveLength(3)
    expect(next(right(s)).eliminated).toEqual([])
  })

  it('实习证明只免首次，快照额外保连击，逃逸分析每两题回复精力', () => {
    const s = next(right(atFloor(3, ['big_tech_intern', 'escape_analysis'])))
    const miss = wrong(s)
    expect(miss).toMatchObject({ hp: 100, combo: 0, internUsed: true })
    expect(miss.deck.length).toBe(s.deck.length)
    expect(wrong(next(miss)).hp).toBe(78)
    const snapshot = wrong(use({ ...s, internUsed: true }, 'mvcc_snapshot'))
    expect(snapshot).toMatchObject({ hp: 100, combo: 1 })
    expect(snapshot.mistakes).toHaveLength(1)
    const second = right(next(snapshot))
    expect(second.energy).toBe(4)
    expect(next(second).energy).toBe(4)
  })

  it('第 3 层偶数回合敌盾 +12，脑裂 +6，反客为主无视盾且攻击减半', () => {
    const s = next(right(atFloor(3)))
    expect(s.enemyShield).toBe(12)
    expect(enemyAttack(s)).toBe(22)
    const reverse = use(s, 'reverse_interview')
    expect(reverse.enemyShield).toBe(12)
    expect(reverse.enemyHp).toBe(s.enemyHp - 14)
    expect(wrong(reverse).hp).toBe(89)
    expect(use({ ...s, enemyHp: 14 }, 'reverse_interview').phase).toBe('reward')
  })

  it('MySQL 超过 15 秒才减半，公平锁与隔离豁免，覆盖索引穿甲后加', () => {
    const s = atFloor(4, ['covering_index'])
    expect(right(s, 15_000).feedback?.damage).toBe(22 + 8)
    expect(right(s, 15_001).feedback?.damage).toBe(11 + 8)
    expect(right(use(s, 'threadlocal_isolate'), 20_000).feedback?.damage).toBe(30)
    const buff = use(atFloor(4, ['fair_lock']), 'index_pushdown')
    expect(buff.hand).toHaveLength(5)
    expect(right(buff, 18_000).feedback?.damage).toBe(Math.floor(22 * 1.6))
  })

  it('第 6 层锁牌，答对或隔离解锁，隔离下回合少抽一张', () => {
    const s = next(right(atFloor(6)))
    expect(s.hand.filter(c => c.locked)).toHaveLength(1)
    expect(canPlay(s, s.hand.find(c => c.locked)!)).toBe(false)
    expect(right(s).hand.some(c => c.locked)).toBe(false)
    const isolated = use(s, 'threadlocal_isolate')
    expect(isolated.energy).toBe(4)
    expect(isolated.hand.some(c => c.locked)).toBe(false)
    expect(next(right(isolated)).hand).toHaveLength(3)
  })

  it('JVM 正确释放、错误分配，溢出立即扣血并重置，诅咒也可触发 OOM', () => {
    const s = atFloor(7)
    s.heap = 75
    expect(right(s).heap).toBe(60)
    expect(wrong(s)).toMatchObject({ enemyId: 'death', heap: 30, hp: 55 }) // 易伤 10 × 1.5，OOM 30
    const feedback = right(s)
    feedback.heap = 90
    feedback.hand.push(addCard(feedback, 'knowledge_gap_curse'))
    expect(next(feedback)).toMatchObject({ heap: 30, hp: 66 })
  })

  it('STW 每三回合一次，打断、重击精力惩罚与隔离免疫', () => {
    const charging = next(right(atFloor(9)))
    expect(charging.logs.at(-1)).toContain('蓄力')
    const s = next(right(charging))
    expect(enemyAttack(s)).toBe(35)
    expect(right(s).feedback?.effects.join()).toContain('打断')
    expect(next(wrong(s))).toMatchObject({ hp: 65, energy: 2 })
    expect(next(wrong(use(s, 'threadlocal_isolate')))).toMatchObject({ hp: 78, energy: 3 })
  })

  it('JUC 10 秒暴击边界，第 11 层半血升级', () => {
    const s = atFloor(11)
    expect(right(s, 10_000).feedback?.damage).toBe(29)
    expect(right(s, 10_001).feedback?.damage).toBe(22)
    expect(enemyAttack({ ...s, enemyHp: 58 })).toBe(22)
    expect(enemyAttack({ ...s, enemyHp: 57 })).toBe(27)
  })

  it('AQS 屏障三次击破，之后两个回合虚弱再重置，答错额外受伤', () => {
    let s = atFloor(12)
    expect(wrong(s).hp).toBe(70)
    s.enemyHp = 1000
    for (const barrier of [2, 1, 0]) {
      s = next(right(s))
      expect(s.barrier).toBe(barrier)
    }
    expect(s.weakTurns).toBe(2)
    expect(right(s).feedback?.damage).toBe(Math.floor(34 * 1.35 * 1.5))
    s = next(right(s))
    expect(s.weakTurns).toBe(1)
    expect(next(wrong(s))).toMatchObject({ weakTurns: 0, barrier: 3 })
  })

  it('背水一战从出牌计时，超时计错，免疫时只解除赌注', () => {
    const s = use(atFloor(1), 'all_in_gamble', 2000)
    expect(right(s, 7999).feedback?.damage).toBe(48)
    const late = right(s, 8000)
    expect(late.mistakes[0].selected).toBe(-1)
    expect(late.hp).toBe(86) // 史莱姆每段 5 × 1.5 各自向下取整
    expect(answer(s, -1, 8000)).toEqual(late)
    const isolated = use(s, 'threadlocal_isolate', 3000)
    expect(answer(isolated, -1, 8000)).toMatchObject({ phase: 'combat', gambleStartedAt: null, hp: 100 })
  })
})

describe('整局流转', () => {
  it('连闯 12 层，三选一奖励、无重复遗物、三处营地与胜利结算', () => {
    let s = startBattle('mysql', [], 0, 12345)
    const camps: number[] = []
    let now = 0
    for (let floor = 1; floor <= 12; floor++) {
      expect(s.floor).toBe(floor)
      expect(s.phase).toBe('combat')
      if (floor === 1) {
        const free = s.hand.find(c => !cards[c.cardId].cost)
        if (free) s = playCard(s, free.uid, now)
      }
      while (s.phase === 'combat') {
        now += 2000
        s = advance(right(s), now)
        expect(s.turn).toBeLessThan(20)
      }
      if (floor === 12) break
      expect(s.phase).toBe('reward')
      expect(new Set(s.rewards.map(r => r.id)).size).toBe(3)
      expect(s.rewards.some(r => r.type === 'relic' && s.relics.includes(r.id))).toBe(false)
      const boss = floor % 3 === 0
      expect(s.rewards.filter(r => r.type === 'relic')).toHaveLength(floor % 3 === 1 ? 0 : floor === 11 ? 2 : 3)
      s = chooseReward(s, 0, now)
      expect(s.phase === 'campfire').toBe(boss)
      if (s.phase === 'campfire') {
        camps.push(floor)
        const uid = s.deck[0].uid
        const removed = camp(s, uid, now)
        expect(removed.deck.some(c => c.uid === uid)).toBe(false)
        expect(camp({ ...s, hp: 50 }, 'heal', now).hp).toBe(s.relics.includes('iced_americano') ? 77 : 80)
        s = removed
      }
    }
    expect(camps).toEqual([3, 6, 9])
    expect(s.phase).toBe('victory')
    expect(new Set(s.relics).size).toBe(7)
    expect(s.mistakes).toEqual([])
    expect(s.correct).toBe(s.answered)
  })

  it('心态归零后结算，重开只带入历史错题编号', () => {
    let s = atFloor(1)
    while (s.phase === 'combat') s = next(wrong(s))
    expect(s).toMatchObject({ phase: 'defeat', hp: 0 })
    const fresh = startBattle('juc', s.mistakes, 0, 42)
    expect(fresh).toMatchObject({ floor: 1, hp: 100, combo: 0, answered: 0, mistakes: [], relics: [] })
    expect(fresh.deck).toHaveLength(8)
    expect(fresh.historyIds.length).toBeGreaterThan(0)
  })
})