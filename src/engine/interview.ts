import { rewardCards, starterCards, cards } from '../data/cards'
import { relics } from '../data/relics'
import type { Encounter } from '../data/enemies'
import type { CardInstance, Domain, EnemyTier } from '../types/game'
import { addCard } from './deck'
import { nextAction } from './events'
import { bossNames, generateMap, type Stage } from './mapGenerator'
import { roll, shuffled } from './random'
import type { GameState } from './types'

export const offset = { first_round: 0, second_round: 5, hr_round: 10 }
export function completed(s: GameState) {
  return offset[s.stage] + s.step - Number(!['map', 'reward', 'victory'].includes(s.phase))
}
export function newStage(s: GameState, stage: Stage) {
  s.stage = stage
  s.map = generateMap(stage, s.seed)
  s.path = []
  s.step = 0
  s.floor = offset[stage] + 1
  s.battles = 0
  s.receipt = undefined
  s.lastDrop = 0
  s.heap = 0
  s.lastError = undefined
  toMap(s)
}

export function toMap(s: GameState) {
  s.phase = 'map'
  s.logs = []
  s.feedback = null
  s.encounter = undefined
  s.hand = []
  s.discardPile = []
  s.drawPile = []
  s.shop = []
  s.rewards = []
  s.combo = s.shield = s.thorns = s.weak = s.vulnerable = s.barrier = s.weakTurns = 0
  s.enemyHp = s.enemyShield = 0
  s.phaseTwo = false
  s.gambleStartedAt = null
  s.turn = 1
  s.eliminated = []
  s.hintVisible = s.isFollowUp = false
  s.events = []
}
export function encounterFor(s: GameState, tier: EnemyTier): Encounter {
  const boss = tier === 'boss'
  // HR uses the purple palette only. The question bank, timers, damage and intents use their own rules.
  if (s.stage === 'hr_round')
    return {
      domain: 'juc',
      tier,
      hr: true,
      title: boss ? bossNames[s.stage] : tier === 'elite' ? '压力面试官' : '招聘专员',
    }
  const first = s.stage === 'first_round'
  const pair: Domain[] = first ? ['redis', 'mysql'] : ['jvm', 'juc']
  const plan = s.adventure?.domains.filter((d) => pair.includes(d)) ?? []
  // Alternate the two subjects, with extra encounters going to the CV's stronger one.
  const priority = plan[0] ?? pair[0]
  const other = pair.find((d) => d !== priority)!
  const domain = boss
    ? s.battles === 1
      ? other
      : plan.length
        ? priority
        : pair[roll(s, 2)]
    : s.battles % 2 === 0
      ? priority
      : other
  const titles = s.adventure?.titles.filter((_, i) => s.adventure!.domains[i] === domain)
  const title = boss
    ? bossNames[s.stage]
    : titles?.length
      ? titles[Math.floor(s.battles / 2) % titles.length]
      : undefined
  return { tier, domain, title }
}

export const canRemove = (c: CardInstance) => starterCards.includes(c.cardId) || !!cards[c.cardId].isCurse
export const campRecovery = (s: GameState) => Math.ceil(s.maxHp * 0.3)
export const price = { card: 25, relic: 65, cleanse: 15 }
export function shopStock(s: GameState): GameState['shop'] {
  const choices = shuffled(
    s,
    Object.values(relics).filter((r) => !s.relics.includes(r.id)),
  )
  const stock: GameState['shop'] = shuffled(s, rewardCards)
    .slice(0, 2)
    .map((id) => ({ type: 'card', id }))
  if (choices.length) stock.push({ type: 'relic', id: choices[0].id })
  return stock
}
export function shopAction(state: GameState, id: string) {
  if (state.phase !== 'shop') return state
  const s = nextAction(state)
  if (id === 'leave') {
    toMap(s)
    return s
  }
  if (id === 'cleanse') {
    const i = s.deck.findIndex((c) => cards[c.cardId].isCurse)
    if (i < 0 || s.coins < price.cleanse) return state
    s.deck.splice(i, 1)
    s.coins -= price.cleanse
    s.receipt = '净化 1 张诅咒'
  } else {
    const item = s.shop.find((r) => r.id === id)
    if (!item || s.coins < price[item.type]) return state
    if (item.type === 'card') addCard(s, item.id)
    else if (!s.relics.includes(item.id)) s.relics.push(item.id)
    else return state
    s.receipt = '购得' + (item.type === 'card' ? cards[item.id].name : relics[item.id].name)
    s.coins -= price[item.type]
    s.shop = s.shop.filter((r) => r.id !== id)
  }
  return s
}
interface Offer {
  label: string
  hp?: number
  coins?: number
  curse?: boolean
  remove?: boolean
  card?: boolean
}
export const stories: { title: string; story: string; offers: Offer[] }[] = [
  {
    title: '拿到内推码',
    story: '旧同事递来一张火漆封好的名帖。赶在日落前投递，就能搭上这批面试。',
    offers: [
      { label: '熬夜重写项目经历', coins: 40, hp: -12 },
      { label: '请老友指点', card: true, coins: -15 },
      { label: '按原计划投递', hp: 8 },
    ],
  },
  {
    title: '遇到 KPI 面',
    story: '面试官看了眼沙漏，开始追问一套与岗位无关的框架。你怎么接招？',
    offers: [
      { label: '硬着头皮演示方案', coins: 50, curse: true },
      { label: '请他澄清岗位要求', coins: 10 },
      { label: '及时结束这场面试', hp: 15 },
    ],
  },
  {
    title: '猎头画饼',
    story: '“明年就能上市。”猎头许下翻倍的年终奖，合同里却只有一行小字。',
    offers: [
      { label: '逐条核实薪酬构成', coins: 30, hp: -8 },
      { label: '接受口头承诺', coins: 55, curse: true },
      { label: '婉拒，整理面经', remove: true },
    ],
  },
  {
    title: '深夜的模拟面试',
    story: '旅店楼下，一位前辈正收拾黑板。他愿意用最后一壶茶替你复盘。',
    offers: [
      { label: '请他点评薄弱点', coins: -10, remove: true },
      { label: '交换一份题解', hp: -8, card: true },
      { label: '早点休息', hp: 12 },
    ],
  },
]
export const curseCount = (s: GameState) => s.deck.filter((c) => cards[c.cardId].isCurse).length
export function eligible(s: GameState, offer: Offer) {
  return (
    s.hp + (offer.hp ?? 0) > 0 &&
    s.coins + (offer.coins ?? 0) >= 0 &&
    (!offer.remove || curseCount(s) > 0)
  )
}
export function decide(state: GameState, index: number) {
  if (state.phase !== 'event') return state
  const offer = stories[state.eventIndex]?.offers[index]
  if (!offer || !eligible(state, offer)) return state
  const s = nextAction(state)
  s.hp = Math.min(s.maxHp, s.hp + (offer.hp ?? 0))
  s.coins += offer.coins ?? 0
  if (offer.curse) addCard(s, 'knowledge_gap_curse')
  s.receipt =
    offer.label +
    ' · ' +
    (offer.curse
      ? '诅咒 +1'
      : offer.remove
        ? '净化成功'
        : offer.coins
          ? '筹码 +' + offer.coins
          : '心态 +' + (s.hp - state.hp))
  if (offer.card) {
    const card = addCard(s, shuffled(s, rewardCards)[0])
    s.receipt = '获得' + cards[card.cardId].name
  }
  if (offer.remove)
    s.deck.splice(
      s.deck.findIndex((c) => cards[c.cardId].isCurse),
      1,
    )
  toMap(s)
  return s
}
