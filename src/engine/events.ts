import type { BattleEvent, GameState } from './types'
import { getFloor } from '../data/enemies'

type Target = BattleEvent['target']
type Fx = BattleEvent['fx']

// 副本只保存当前动作的事件。即使触发多段攻击、荆棘、吸血或 OOM，
// 也能依据每次命中前后的生命/格挡，按原始顺序回放，不必反推伤害。
export function nextAction(state: GameState): GameState {
  // 题库是只读数据，不随每次打牌重复复制。
  const s: GameState = structuredClone({ ...state, adventure: undefined, events: [] })
  s.adventure = state.adventure
  s.eventId++
  return s
}

export function log(s: GameState, message: string) {
  s.logs = [...s.logs.slice(-7), message]
}

function read(s: GameState, target: Target, kind: BattleEvent['kind'], label: string, amount: number, fx: Fx): BattleEvent {
  const hp = target === 'player' ? s.hp : s.enemyHp
  const shield = target === 'player' ? s.shield : s.enemyShield
  return { kind, target, label, amount, fx, blocked: 0, hpBefore: hp, hpAfter: hp, shieldBefore: shield, shieldAfter: shield }
}

export function signal(s: GameState, target: Target, kind: 'buff' | 'debuff' | 'miss', label: string, amount = 0, fx: Fx = kind === 'miss' ? 'guard' : kind) {
  s.events.push(read(s, target, kind, label, amount, fx))
}

export function guard(s: GameState, target: Target, amount: number, label: string) {
  if (amount <= 0) return
  const event = read(s, target, 'shield', label, amount, target === 'player' ? 'guard' : 'block')
  event.shieldAfter += amount
  if (target === 'player') s.shield = event.shieldAfter
  else s.enemyShield = event.shieldAfter
  s.events.push(event)
}

export function recover(s: GameState, target: Target, amount: number, max: number, label: string, fx: Fx = 'heal') {
  const event = read(s, target, 'heal', label, amount, fx)
  event.amount = Math.max(0, Math.min(max - event.hpBefore, amount))
  if (!event.amount) return
  event.hpAfter += event.amount
  if (target === 'player') s.hp = event.hpAfter
  else s.enemyHp = event.hpAfter
  s.events.push(event)
}

export function hit(s: GameState, target: Target, amount: number, label: string, fx: Fx, piercing = false) {
  const event = read(s, target, 'damage', label, amount, fx)
  if (!event.hpBefore || amount <= 0) return 0
  event.blocked = piercing ? 0 : Math.min(event.shieldBefore, amount)
  event.shieldAfter -= event.blocked
  event.hpAfter = Math.max(0, event.hpBefore - (amount - event.blocked))
  if (target === 'player') {
    s.hp = event.hpAfter
    s.shield = event.shieldAfter
  } else {
    s.enemyHp = event.hpAfter
    s.enemyShield = event.shieldAfter
  }
  s.events.push(event)
  return event.blocked
}

export function increaseHeap(s: GameState, amount: number, immune = false) {
  if (getFloor(s).domain !== 'jvm') return false
  s.heap = Math.max(0, s.heap + amount)
  if (s.heap < 100) return false
  s.heap = 30
  if (!immune) hit(s, 'player', 30, 'OOM', 'heavy_attack', true)
  return true
}
