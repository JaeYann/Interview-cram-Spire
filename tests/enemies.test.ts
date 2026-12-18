import {newStage} from '../src/engine/interview'
import { describe, expect, it } from 'vitest'
import { cards } from '../src/data/cards'
import { enemies, enemyIds, enemyPool, getFloor, type EnemyId } from '../src/data/enemies'
import { floors } from '../src/data/floors'
import { questions } from '../src/data/questions'
import { startBattle,visit,advance, answer, camp, canPlay, chooseReward, playCard, startRun } from '../src/engine/combat'
import { addCard } from '../src/engine/deck'
import { getIntent, getStatuses } from '../src/engine/intents'
import type { GameState } from '../src/engine/types'
import type { Adventure, CardId } from '../src/types/game'

function enter(floor: number, seed: number, adventure?: Adventure) {
  let s = startBattle('mysql', [], 0, seed, adventure)
  if (floor === 1) return s
  s.seen = []
  s.floor = floor - 1
  s.phase = 'reward'
  s.rewards = [{ type: 'card', id: 'minor_gc' }]
  s = chooseReward(s, 0, 0)
  return s.phase === 'campfire' ? camp(s, 'heal', 0) : s
}

// 仅使用公开入口选怪，保证首次意图与真实对局一致。
function encounter(id: EnemyId) {
  const enemy = enemies[id]
  if(id==='hr'||id==='examiner'||id==='architect'){
    const s=startRun('juc',[],0,12,undefined,'male')
    newStage(s,id==='examiner'?'first_round':id==='architect'?'second_round':'hr_round')
    s.path=s.map.filter(n=>n.col===1&&n.step<s.map.at(-1)!.step).map(n=>n.id)
    return visit(s,s.map.at(-1)!.id,0)
  }
  const cfg = floors.find(f => f.domain === enemy.domain && f.tier === enemy.tier)!
  for (let seed = 0; seed < 100; seed++) {
    const s = enter(cfg.floor, seed)
    if (s.enemyId === id) return s
  }
  throw new Error('未从敌人池抽到 ' + id)
}

function play(s: GameState, id: CardId) {
  const copy = structuredClone(s)
  const card = addCard(copy, id)
  copy.hand.push(card)
  return playCard(copy, card.uid, s.startedAt + 100)
}

const right = (s: GameState) => answer(s, s.question.answerIndex, s.startedAt + 1000)
const wrong = (s: GameState) => answer(s, (s.question.answerIndex + 1) % 4, s.startedAt + 1000)
const next = (s: GameState) => advance(s, s.startedAt + 2000)

describe('怪物池与动作预告', () => {
  it('24 个独立敌人，普通层随机抽取，精英和首领固定', () => {
    expect(Object.keys(enemies)).toEqual(enemyIds)
    expect(enemyIds).toHaveLength(24)
    expect(floors.map(f => enemyPool(f).length)).toEqual([4,1,1,3,1,1,3,1,1,3,1,1])
    for (const floor of floors) {
      const drawn = new Set(Array.from({ length: 32 }, (_, seed) => enter(floor.floor, seed).enemyId))
      expect(drawn).toEqual(new Set(enemyPool(floor)))
    }
  })

  it.each(enemyIds)('%s 的每个常规招式都与实际逐段攻击一致', id => {
    const enemy = enemies[id]
    let s = encounter(id)
    expect(s.enemyHp).toBe(enemy.maxHp)
    expect(getFloor(s)).toMatchObject({ enemyName: enemy.name, tier: enemy.tier, domain: s.encounter?.domain ?? enemy.domain })
    const seen = new Set<string>()
    for (let i = 0; i < enemy.intents.length; i++) {
      const intent = getIntent(s)
      expect(intent.preview).toBeTruthy()
      expect(intent.description).toContain('答错')
      seen.add(intent.name)
      const miss = wrong(s)
      const hits = miss.events.filter(e => e.kind === 'damage' && e.target === 'player' && e.label !== 'OOM')
      expect(hits.map(e => e.amount)).toEqual(intent.hits)
      expect(hits.reduce((sum, e) => sum + e.amount, 0)).toBe(intent.damage)
      expect(miss.eventId).toBe(s.eventId + 1)
      s = next(miss)
    }
    expect(seen.size).toBe(enemy.intents.length)
  })

  it('简历路线可以在首层进入 JUC 并在任意首领层套用实际领域的机制', () => {
    const adventure: Adventure = {
      source: 'local', questions,
      domains: ['juc','jvm','juc','redis','juc','jvm','mysql','redis','mysql','jvm','mysql','redis'],
      titles: floors.map(f => '项目回顾 ' + f.floor),
    }
    for (const floor of floors) {
      const s = enter(floor.floor, 18, adventure)
      expect(s.floor).toBe(floor.floor)
      const domain = adventure.domains[s.floor - 1]
      expect(getFloor(s)).toMatchObject({ domain, tier: floor.tier, enemyName: '项目回顾 ' + s.floor })
      expect(getFloor(s).act).toBe(floors.find(f => f.domain === domain)?.act)
      expect(s.question.domain).toBe(domain)
      expect(enemies[s.enemyId].domain).toBe(domain)
    }
    expect(enter(3, 0, adventure)).toMatchObject({ enemyId: 'aqs', barrier: 3 })
    expect(getIntent(next(right(enter(6, 0, adventure)))).kind).toBe('charge')
    expect(next(right(enter(9, 0, adventure))).hand.some(c => c.locked)).toBe(true)
    const redisson = next(right(enter(12, 0, adventure)))
    expect(redisson.enemyShield).toBe(12)
    expect(redisson.hand.some(c => c.ttl)).toBe(true)
  })
})

describe('回合效果与分段事件', () => {
  it('5×2 逐段扣盾，4×3 连击中断于死亡，完全免伤不产生红字', () => {
    const slime = encounter('slime')
    slime.shield = 7
    const miss = wrong(slime)
    expect(getIntent(slime).preview).toBe('5×2')
    expect(miss.events.filter(e => e.kind === 'damage')).toMatchObject([
      { fx: 'multi_attack', blocked: 5, hpBefore: 100, hpAfter: 100, shieldBefore: 7, shieldAfter: 2 },
      { fx: 'multi_attack', blocked: 2, hpBefore: 100, hpAfter: 97, shieldBefore: 2, shieldAfter: 0 },
    ])
    const assassin = encounter('assassin')
    expect(getIntent(assassin).hits).toEqual([4, 4, 4])
    expect(wrong(play(assassin, 'mvcc_snapshot')).events.map(e => e.kind)).toEqual(['miss'])
    const fatal = wrong({ ...assassin, hp: 7 })
    expect(fatal.events.filter(e => e.kind === 'damage').map(e => e.hpAfter)).toEqual([3, 0])
    expect(next(fatal).phase).toBe('defeat')
  })

  it('收割者 TTL、阻塞诅咒、双子联防、看门狗与脑裂', () => {
    const reaper = encounter('reaper')
    expect(reaper.events.some(e => e.label === 'TTL')).toBe(true)
    expect(next(right(reaper)).hand.filter(c => c.ttl)).toHaveLength(2)
    const blocked = next(right(encounter('bigkey')))
    expect(blocked.discardPile.filter(c => cards[c.cardId].isCurse)).toHaveLength(1)
    expect(blocked.events.some(e => e.fx === 'curse')).toBe(true)
    const twins = encounter('twins')
    expect(twins.enemyShield).toBe(12)
    expect(right(twins).enemyHp).toBe(twins.enemyHp - 10)
    const boss = next(right(encounter('redisson')))
    expect(boss.enemyHp).toBe(105 - 22 + 6)
    expect(boss.events.map(e => e.fx)).toEqual(['debuff', 'heal', 'block'])
    expect(getIntent(boss).damage).toBe(22)
  })

  it('幽灵虚弱与偷能量，魔蛛易伤和锁牌在各自回合生效', () => {
    const ghost = encounter('ghost')
    expect(getStatuses(ghost, 'player')).toContainEqual(expect.objectContaining({ id: 'weak', turns: 1 }))
    expect(right(ghost).feedback?.damage).toBe(16)
    const second = next(right(ghost))
    expect(second).toMatchObject({ energy: 2, weak: 0 })
    expect(next(right(second)).energy).toBe(3)
    const spider = encounter('spider')
    const locked = spider.hand.find(c => c.locked)!
    expect(playCard(spider, locked.uid, 0)).toBe(spider)
    const marked = next(right(spider))
    expect(marked.vulnerable).toBe(1)
    expect(wrong(marked).feedback?.taken).toBe(18)
    expect(next(wrong(marked)).vulnerable).toBe(0)
  })

  it('回表吸血只转化护盾之后的实际伤害，回血受上限约束', () => {
    const s = next(right(encounter('vampire')))
    const miss = wrong({ ...s, shield: 4 })
    expect(miss).toMatchObject({ hp: 94, enemyHp: s.enemyHp + 6, enemyShield: 3 })
    expect(miss.events.slice(0, 3)).toMatchObject([
      { target: 'player', kind: 'damage', fx: 'drain', amount: 10, blocked: 4 },
      { target: 'enemy', kind: 'heal', amount: 6 },
      { target: 'enemy', kind: 'shield', amount: 3 },
    ])
    expect(wrong({ ...s, shield: 12 })).toMatchObject({ enemyShield: 0, enemyHp: s.enemyHp })
    expect(wrong({ ...s, enemyHp: 58 }).enemyHp).toBe(60)
  })

  it('InnoDB 答题和打牌均可触发狂暴，攻击与锁牌同步变更', () => {
    const s = encounter('innodb')
    const transition = right({ ...s, enemyHp: 84 })
    expect(transition.phaseTwo).toBe(true)
    const second = next(transition)
    expect(second.hand.filter(c => c.locked)).toHaveLength(2)
    expect(getIntent(second).damage).toBe(24)
    const isolated = play(second, 'threadlocal_isolate')
    expect(getIntent(isolated)).toMatchObject({ kind: 'attack', damage: 24 })
    expect(isolated.hand.some(c => c.locked)).toBe(false)
    expect(getIntent(next(right(second))).hits).toEqual([12, 12])
    const normal = next(right(s))
    const early = play({ ...normal, enemyHp: 76 }, 'reverse_interview')
    expect(early.phaseTwo).toBe(true)
    expect(early.hand.filter(c => c.locked)).toHaveLength(2)
    expect(getIntent(early).damage).toBe(12)
  })

  it('石像鬼荆棘可抵挡，软泥每轮推进堆内存，死神易伤持续两回合', () => {
    const s = encounter('gargoyle')
    expect(s.enemyShield).toBe(10)
    const thorns = next(right(s))
    expect(thorns.thorns).toBe(4)
    expect(right(thorns).hp).toBe(96)
    expect(right({ ...thorns, shield: 3 }).hp).toBe(99)
    expect(next(right(thorns)).thorns).toBe(0)
    const leak = encounter('leak')
    expect(leak.heap).toBe(20)
    expect(next(right(leak)).heap).toBe(25)
    const fatal = next({ ...right(leak), hp: 30, heap: 80 })
    expect(fatal).toMatchObject({ phase: 'defeat', hp: 0, heap: 30 })
    const death = encounter('death')
    expect(death.vulnerable).toBe(2)
    expect(getIntent(next(right(death))).damage).toBe(27)
    expect(next(right(next(right(death)))).vulnerable).toBe(0)
  })

  it('哲学家连零费牌也计入限制，监工第三层拒绝，教官逐级升级', () => {
    let philosopher = encounter('philosopher')
    philosopher = play(play(philosopher, 'confident_answer'), 'confident_answer')
    expect(philosopher.energy).toBe(3)
    expect(philosopher.hand.some(card => canPlay(philosopher, card))).toBe(false)
    expect(next(right(philosopher))).toMatchObject({ cardsPlayed: 0, cardLimit: 1 })
    const charged = next(wrong(encounter('foreman')))
    expect(getIntent(charged).kind).toBe('charge')
    const full = next(wrong(charged))
    expect(getIntent(full)).toMatchObject({ kind: 'ultimate', damage: 42 })
    expect(wrong(full).events[0].fx).toBe('ultimate')
    expect(getIntent(next(right(full))).kind).toBe('attack')
    let trainer = encounter('trainer')
    for (const damage of [22, 23, 25, 27]) {
      expect(getIntent(trainer).damage).toBe(damage)
      trainer = next(wrong(trainer))
    }
  })

  it('所有出牌都生成新事件，净化、格挡、追问和穿甲各自使用对应效果', () => {
    const s = encounter('slime')
    for (const card of Object.values(cards)) {
      const played = play(s, card.id)
      expect(played.eventId).toBe(s.eventId + 1)
      expect(played.events.length).toBeGreaterThan(0)
    }
    expect(play(s, 'deep_breath').events[0].fx).toBe('guard')
    expect(play(s, 'knowledge_gap_curse').events[0].fx).toBe('purify')
    expect(right(s).events[0].fx).toBe('slash')
    expect(right(encounter('assassin')).events[0].fx).toBe('critical')
    const follow = next(right(encounter('mvcc')))
    follow.relics.push('covering_index')
    follow.enemyShield = 99
    const shot = right(follow)
    expect(shot.events.map(e => e.fx)).toEqual(['critical', 'pierce', 'pierce'])
    expect(shot.enemyHp).toBe(follow.enemyHp - 8 - 15)
    expect(shot.enemyShield).toBe(99 - 26)
  })
})
