import type { MapNode, Stage } from './mapGenerator'
import type { Encounter } from '../data/enemies'
import type { Adventure, CardId, CardInstance, Domain, GamePhase, Question, RelicId } from '../types/game'
import type { EnemyId, IntentKind } from '../data/enemies'

export interface BattleEvent {
  kind: 'damage' | 'shield' | 'heal' | 'buff' | 'debuff' | 'miss'
  fx: IntentKind | 'phase' | 'slash' | 'critical' | 'pierce' | 'guard' | 'purify' | 'heal' | 'buff'
  target: 'player' | 'enemy'
  label: string
  amount: number // 单击原始数值，格挡量见 blocked
  blocked: number
  hpBefore: number
  hpAfter: number
  shieldBefore: number
  shieldAfter: number
}

export interface Mistake {
  mode?: 'classic' | 'resume'
  question?: Question
  count?: number
  questionId: string
  selected: number // 0..3，-1 表示背水一战超时
  floor: number
  stage?: Stage
  step?: number
  at: number
}

export type Reward =
  | { type: 'keepsake'; id: 'seal' }
  | { type: 'card'; id: CardId }
  | { type: 'relic'; id: RelicId }

export interface Feedback {
  selected: number
  correct: boolean
  damage: number // 本次输出（含穿甲，未扣除敌方护盾）
  taken: number // 实际扣除的心态
  insight: boolean // 顿悟
  effects: string[]
}

export type Gender = 'male' | 'female'
export interface GameState {
  runId: string
  gender: Gender
  stage: Stage
  step: number
  map: MapNode[]
  path: string[]
  encounter?: Encounter
  coins: number
  retried: boolean
  lastError?: { question: Question; selected: number }
  eventIndex: number
  shop: Exclude<Reward, { type: 'keepsake' }>[]
  battles: number
  lastDrop: number
  receipt?: string
  phase: Exclude<GamePhase, 'title'>
  adventure?: Adventure
  enemyId: EnemyId
  eventId: number
  events: BattleEvent[] // 本次操作的逐击战报
  preferred: Domain
  floor: number
  turn: number
  hp: number
  maxHp: number
  shield: number
  energy: number
  maxEnergy: number
  combo: number
  bestCombo: number
  heap: number
  enemyHp: number
  enemyShield: number
  phaseTwo: boolean
  thorns: number
  weak: number
  vulnerable: number
  cardLimit: number | null
  cardsPlayed: number
  barrier: number // AQS state
  weakTurns: number
  relics: RelicId[]
  deck: CardInstance[] // 整局牌组（包括本战消耗牌，不包括已净化的诅咒）
  hand: CardInstance[]
  drawPile: CardInstance[]
  discardPile: CardInstance[]
  rewards: Reward[]
  question: Question
  isFollowUp: boolean
  startedAt: number // 当前题目开始时间（毫秒）
  gambleStartedAt: number | null
  eliminated: number[]
  hintVisible: boolean
  isolated: boolean
  snapshot: boolean
  flatBonus: number
  multiplier: number
  feedback: Feedback | null
  logs: string[] // 按时间顺序，最后一项为最新
  correct: number
  answered: number
  mistakes: Mistake[] // 本局

  // 以下为内部的可序列化模拟状态
  seed: number
  nextUid: number
  historyIds: string[]
  seen: string[]
  streak: number
  internUsed: boolean
  bloomUsed: boolean
  nextEnergy: number
  nextDrawPenalty: number
  balanceCount: number
  attackFactor: number
}
