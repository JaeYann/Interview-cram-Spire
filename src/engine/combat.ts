import { availableNodes } from './mapGenerator'
import {
  canRemove,
  campRecovery,
  encounterFor,
  newStage,
  offset,
  shopStock,
  stories,
  toMap,
} from './interview'
import type { Gender } from './types'
import { cards, rewardCards, starterCards } from '../data/cards'
import { enemyPool, getFloor } from '../data/enemies'
import { floors } from '../data/floors'
import { questions } from '../data/questions'
import { relics } from '../data/relics'
import type { Adventure, CardInstance, Domain } from '../types/game'
import { resolveCorrect, resolveWrong } from './damage'
import { addCard, clearHand, deal, discard, draw } from './deck'
import { guard, hit, increaseHeap, log, nextAction, recover, signal } from './events'
import { applyIntent, reflect, syncEnemyPhase } from './intents'
import { dealQuestion, eliminate } from './questionPicker'
import { roll, shuffled } from './random'
import type { Feedback, GameState, Mistake } from './types'

export { enemyAttack, getIntent, getStatuses } from './intents'
export { getFloor } from '../data/enemies'

// 只在入口复制局面，内部结算依次作用在同一份副本上。
// 时间和随机种子显式传入，状态机不读取计时器、浏览器存储或外部随机数。
export function startRun(
  preferred: Domain,
  history: Mistake[],
  now: number,
  seed = now,
  adventure?: Adventure,
  gender: Gender = 'male',
) {
  const s = initialState(preferred, history, now, seed, adventure, gender)
  newStage(s, 'first_round')
  return s
}
// The move book simulates individual floors without touching a real map or a saved interview.
export function startBattle(
  preferred: Domain,
  history: Mistake[],
  now: number,
  seed = now,
  adventure?: Adventure,
) {
  const s = initialState(preferred, history, now, seed, adventure, 'male')
  enterFloor(s, now)
  return s
}
function initialState(
  preferred: Domain,
  history: Mistake[],
  now: number,
  seed: number,
  adventure: Adventure | undefined,
  gender: Gender,
): GameState {
  const s: GameState = {
    runId: now.toString(36) + '-' + (seed >>> 0).toString(36),
    gender,
    stage: 'first_round',
    step: 0,
    map: [],
    path: [],
    coins: 20,
    retried: false,
    eventIndex: -1,
    shop: [],
    battles: 0,
    lastDrop: 0,
    phase: 'combat',
    preferred,
    floor: 1,
    turn: 1,
    seed: seed >>> 0,
    nextUid: 1,
    adventure,
    enemyId: 'slime',
    eventId: 1,
    events: [],
    phaseTwo: false,
    thorns: 0,
    weak: 0,
    vulnerable: 0,
    cardLimit: null,
    cardsPlayed: 0,
    hp: 100,
    maxHp: 100,
    shield: 0,
    energy: 3,
    maxEnergy: 3,
    combo: 0,
    bestCombo: 0,
    heap: 0,
    enemyHp: 0,
    enemyShield: 0,
    barrier: 0,
    weakTurns: 0,
    relics: [],
    deck: [],
    hand: [],
    drawPile: [],
    discardPile: [],
    rewards: [],
    question: questions[0],
    startedAt: now,
    isFollowUp: false,
    eliminated: [],
    gambleStartedAt: null,
    hintVisible: false,
    isolated: false,
    snapshot: false,
    flatBonus: 0,
    multiplier: 1,
    feedback: null,
    logs: [],
    correct: 0,
    answered: 0,
    mistakes: [],
    historyIds: [...new Set(history.map((m) => m.questionId))],
    seen: [],
    streak: 0,
    internUsed: false,
    bloomUsed: false,
    nextEnergy: 0,
    nextDrawPenalty: 0,
    balanceCount: 0,
    attackFactor: 1,
  }
  starterCards.forEach((id) => addCard(s, id))
  return s
}

export function visit(state: GameState, id: string, now: number) {
  if (state.phase !== 'map') return state
  const node = availableNodes(state.map, state.path).find((n) => n.id === id)
  if (!node) return state
  const s = nextAction(state)
  s.path.push(id)
  s.step = node.step
  s.floor = offset[s.stage] + s.step
  s.lastDrop = 0
  s.receipt = undefined
  switch (node.kind) {
    case 'camp':
      s.phase = 'campfire'
      break
    case 'event':
      s.phase = 'event'
      s.eventIndex =
        s.eventIndex < 0
          ? roll(s, stories.length)
          : (s.eventIndex + 1 + roll(s, stories.length - 1)) % stories.length
      break
    case 'shop':
      s.phase = 'shop'
      s.shop = shopStock(s)
      break
    default:
      s.encounter = encounterFor(s, node.kind)
      s.battles++
      enterFloor(s, now)
  }
  return s
}

function enterFloor(s: GameState, now: number) {
  s.drawPile = shuffled(s, s.deck)
  const pool = enemyPool(s)
  s.enemyId = pool.length === 1 ? pool[0] : pool[roll(s, pool.length)]
  const config = getFloor(s)
  s.logs = []
  s.turn = 1
  s.combo = s.streak = 0
  s.enemyHp = config.maxHp
  s.enemyShield = 0
  s.barrier = s.enemyId === 'aqs' ? 3 : 0
  s.phaseTwo = false
  s.weak = s.vulnerable = s.thorns = 0
  s.weakTurns = 0
  if (config.domain !== 'jvm') s.heap = 0
  s.internUsed = false
  s.feedback = null
  s.hand = []
  s.discardPile = []
  s.shield = 0
  s.nextDrawPenalty = 0
  s.nextEnergy = 0
  s.maxEnergy = s.relics.includes('iced_americano') ? 4 : 3
  log(s, config.enemyName + ' 登场')
  if (s.relics.includes('iced_americano')) {
    hit(s, 'player', 3, '冰美式', 'debuff', true)
    log(s, '冰美式 · 心态 −3')
  }
  if (s.relics.includes('high_star_oss')) {
    const damage = Math.floor(s.enemyHp * 0.15)
    hit(s, 'enemy', damage, '高星开源', 'pierce', true)
    log(s, '高星开源 · 敌方生命 −' + damage)
  }
  if (!s.hp) s.phase = 'defeat'
  else beginTurn(s, now, s.relics.includes('ali_manual') ? 12 : 0)
}

function beginTurn(s: GameState, now: number, shield: number) {
  s.phase = 'combat'
  s.cardsPlayed = 0
  s.shield = 0
  guard(s, 'player', shield, s.turn === 1 ? '阿里开发手册' : '熔断降级')
  s.energy = s.maxEnergy + s.nextEnergy
  s.nextEnergy = 0
  s.flatBonus = s.balanceCount = 0
  s.attackFactor = s.multiplier = 1
  s.snapshot = s.isolated = false
  s.gambleStartedAt = null
  deal(s)
  dealQuestion(s, now)
  s.feedback = null
  applyIntent(s)
  if (!s.hp) s.phase = 'defeat'
  if (s.enemyId === 'aqs' && !s.barrier && !s.weakTurns) {
    s.barrier = 3
    log(s, '同步屏障已恢复')
    signal(s, 'enemy', 'buff', '同步屏障', 3)
  }
  if (s.isFollowUp) log(s, '追问 · 答对额外穿甲 +15')
}

function endTurn(s: GameState, now: number, nextShield = 0) {
  const curses = s.hand.filter((card) => cards[card.cardId].isCurse)
  if (curses.length) {
    log(s, '残留诅咒 · 心态 −' + curses.length * 4)
    for (const _curse of curses) {
      hit(s, 'player', 4, '知识盲区', 'curse', true)
      if (increaseHeap(s, 10)) log(s, 'OOM · 心态 −30')
    }
  }
  for (const card of s.hand.filter((c) => c.ttl)) {
    log(s, cards[card.cardId].name + ' 已过期')
    signal(s, 'player', 'debuff', '已过期')
  }
  clearHand(s)
  if (!s.hp) {
    s.phase = 'defeat'
    return
  }
  s.turn++
  s.weak = Math.max(0, s.weak - 1)
  s.vulnerable = Math.max(0, s.vulnerable - 1)
  beginTurn(s, now, nextShield)
}

function winFloor(s: GameState) {
  const tier = getFloor(s).tier
  if (s.map.length) {
    s.lastDrop = { normal: 25, elite: 50, boss: 70 }[tier]
    s.coins += s.lastDrop
  }
  if (s.map.length ? s.stage === 'hr_round' && tier === 'boss' : s.floor === floors.length) {
    s.phase = 'victory'
    return
  }
  s.phase = 'reward'
  s.rewards = []
  if (getFloor(s).tier !== 'normal') {
    const available = Object.values(relics).filter((r) => !s.relics.includes(r.id))
    for (const relic of shuffled(s, available).slice(0, 3)) {
      s.rewards.push({ type: 'relic', id: relic.id })
    }
  }
  if (s.map.length && tier === 'elite') {
    // Every elite drops a relic. Once the cabinet is full, the remaining relic is consumed on pickup.
    if (!s.rewards.length) s.rewards.push({ type: 'keepsake', id: 'seal' })
    return
  }
  if (s.rewards.length < 3) {
    for (const id of shuffled(s, rewardCards).slice(0, 3 - s.rewards.length)) {
      s.rewards.push({ type: 'card', id })
    }
  }
}

function expiredGamble(s: GameState, now: number) {
  return s.gambleStartedAt !== null && now - s.gambleStartedAt >= 6000
}

export function answer(state: GameState, index: number, now: number): GameState {
  if (state.phase !== 'combat') return state
  const expired = expiredGamble(state, now)
  const valid = Number.isInteger(index) && index >= 0 && index < 4 && !state.eliminated.includes(index)
  if (!expired && !valid) return state
  const s = nextAction(state)
  if (expired && s.isolated) {
    s.gambleStartedAt = null
    log(s, '隔离生效 · 免疫背水超时')
    if (!valid) return s
  }
  const selected = expired && !s.isolated ? -1 : index
  const correct = selected === s.question.answerIndex
  const feedback: Feedback = { selected, correct, damage: 0, taken: 0, insight: false, effects: [] }
  s.phase = 'answer_feedback'
  s.answered++
  // 本回合消耗已有虚弱时长，新击破的屏障从下回合才开始计时。
  if (s.weakTurns) s.weakTurns--
  if (correct) resolveCorrect(s, feedback, now)
  else resolveWrong(s, feedback, now)
  s.feedback = feedback
  for (const effect of feedback.effects) log(s, effect)
  log(s, correct ? '回答正确 · 攻击力 ' + feedback.damage : '回答错误 · 心态 −' + feedback.taken)
  return s
}

export function advance(state: GameState, now: number): GameState {
  if (state.phase !== 'answer_feedback') return state
  const s = nextAction(state)
  if (!s.hp) s.phase = 'defeat'
  else if (!s.enemyHp) winFloor(s)
  else endTurn(s, now)
  return s
}

export function chooseReward(state: GameState, index: number, now: number): GameState {
  const reward = state.rewards[index]
  if (state.phase !== 'reward' || !reward) return state
  const s = nextAction(state)
  if (reward.type === 'card') addCard(s, reward.id)
  else if (reward.type === 'relic') s.relics.push(reward.id)
  else {
    s.maxHp += 6
    s.hp += 6
  }
  s.rewards = []
  if (s.map.length) {
    s.receipt =
      '获得' +
      (reward.type === 'card'
        ? cards[reward.id].name
        : reward.type === 'relic'
          ? relics[reward.id].name
          : '金印')
    if (getFloor(s).tier === 'boss') newStage(s, s.stage === 'first_round' ? 'second_round' : 'hr_round')
    else toMap(s)
    return s
  }
  if (getFloor(s).tier === 'boss') s.phase = 'campfire'
  else {
    s.floor++
    enterFloor(s, now)
  }
  return s
}

export function camp(state: GameState, choice: string, now: number): GameState {
  if (state.phase !== 'campfire') return state
  const s = nextAction(state)
  if (choice === 'heal') recover(s, 'player', campRecovery(s), s.maxHp, '营地休整')
  else {
    if (!s.deck.some((c) => c.uid === choice && (!s.map.length || canRemove(c)))) return state
    s.deck = s.deck.filter((c) => c.uid !== choice)
  }
  if (s.map.length) {
    s.receipt =
      choice === 'heal'
        ? '休息 · 心态 +' + (s.hp - state.hp)
        : '移除' + cards[state.deck.find((c) => c.uid === choice)!.cardId].name
    toMap(s)
    return s
  }
  s.floor++
  enterFloor(s, now)
  return s
}

export function canPlay(s: GameState, card: CardInstance): boolean {
  if (s.phase !== 'combat' || card.locked || cards[card.cardId].cost > s.energy) return false
  if (s.cardLimit !== null && s.cardsPlayed >= s.cardLimit) return false
  if (card.cardId === 'bloom_filter' && (s.bloomUsed || s.eliminated.length >= 3)) return false
  if (card.cardId === 'all_in_gamble' && s.gambleStartedAt !== null) return false
  return s.hand.some((c) => c.uid === card.uid)
}

export function playCard(state: GameState, uid: string, now: number): GameState {
  const index = state.hand.findIndex((c) => c.uid === uid)
  if (index < 0 || !canPlay(state, state.hand[index])) return state
  if (expiredGamble(state, now)) return answer(state, -1, now)
  const s = nextAction(state)
  const [card] = s.hand.splice(index, 1)
  s.cardsPlayed++
  s.energy -= cards[card.cardId].cost
  const name = cards[card.cardId].name
  log(s, '打出 · ' + name)
  switch (card.cardId) {
    case 'confident_answer':
      s.flatBonus += 8
      break
    case 'deep_breath':
      guard(s, 'player', 12, name)
      break
    case 'bloom_filter':
      eliminate(s, 2)
      s.bloomUsed = true
      break
    case 'read_source_hint':
      s.hintVisible = true
      guard(s, 'player', 5, name)
      break
    case 'steer_topic':
      dealQuestion(s, now, true)
      break
    case 'circuit_breaker':
      discard(s, card)
      if (s.weakTurns) s.weakTurns--
      endTurn(s, now, 8)
      return s
    case 'mvcc_snapshot':
      s.snapshot = true
      signal(s, 'player', 'buff', name, 0, 'guard')
      break
    case 'minor_gc': {
      const curses = s.hand.filter((c) => cards[c.cardId].isCurse)
      if (!curses.length) {
        signal(s, 'player', 'buff', '抽 2 张')
        draw(s, 2)
      } else {
        signal(s, 'player', 'buff', '净化 ×' + curses.length, curses.length, 'purify')
        s.hand = s.hand.filter((c) => !cards[c.cardId].isCurse)
        curses.forEach((c) => discard(s, c))
        guard(s, 'player', curses.length * 8, name)
        recover(s, 'player', curses.length * 4, s.maxHp, name)
      }
      break
    }
    case 'threadlocal_isolate':
      s.energy++
      s.isolated = true
      s.nextDrawPenalty++
      s.hand.forEach((c) => {
        delete c.locked
      })
      signal(s, 'player', 'buff', name, 0, 'guard')
      break
    case 'index_pushdown':
      s.multiplier *= 1.6
      if (s.question.domain === 'mysql') draw(s, 1)
      break
    case 'aof_rewrite':
      s.energy++
      draw(s, 2)
      break
    case 'rbtree_balance':
      guard(s, 'player', 15, name)
      s.balanceCount++
      break
    case 'reverse_interview':
      hit(s, 'enemy', 14, name, 'pierce', true)
      s.attackFactor *= 0.5
      syncEnemyPhase(s)
      reflect(s)
      if (!s.hp) s.phase = 'defeat'
      else if (!s.enemyHp) winFloor(s)
      break
    case 'all_in_gamble':
      s.gambleStartedAt = now
      break
    case 'knowledge_gap_curse':
      signal(s, 'player', 'buff', '净化', 1, 'purify')
      break // discard 对诅咒执行永久净化
  }
  if (!s.events.length) signal(s, 'player', 'buff', name)
  // 先结算抽牌，再弃置当次打出的牌，避免牌堆耗尽时立即抽回自己。
  discard(s, card)
  return s
}
