import { bossPhases, type BossId } from '../data/bossPhases'
import { cards } from '../data/cards'
import { enemies, getFloor, type Move } from '../data/enemies'
import { addCard } from './deck'
import { guard, hit, increaseHeap, log, recover, signal } from './events'
import { shuffled } from './random'
import type { GameState } from './types'

export interface Intent extends Move {
  preview: string
  description: string
  hits: number[]
  value: number
  damage: number
}

export const internProtection = (s: GameState) => s.relics.includes('big_tech_intern') && !s.internUsed

// 预告、开场效果与答错伤害使用同一个招式，避免画面提示与实际结算不同。
function moveFor(s: GameState): Move {
  const enemy = enemies[s.enemyId]
  if(s.enemyId==='hr' && getFloor(s).tier!=='boss'){
    if(getFloor(s).tier==='normal')return s.turn%2?{kind:'attack',name:'履历核验',power:11}:{kind:'block',name:'岗位匹配',block:7,power:12}
    return s.turn%2?{kind:'debuff',name:'施压追问',weak:1,power:13}:{kind:'multi_attack',name:'反复试探',power:8,strikes:2}
  }
  const cycle = s.phaseTwo && enemy.secondPhase ? enemy.secondPhase : enemy.intents
  if (s.enemyId === 'trainer') {
    return cycle[s.enemyHp <= enemy.maxHp / 2 ? 3 : Math.min(3, s.turn - 1)]
  }
  const move = cycle[(s.turn - 1) % cycle.length]
  if (s.enemyId === 'fullgc' && s.isolated && move.kind === 'ultimate') {
    return { kind: 'attack', name: '已隔离 STW' }
  }
  if (s.isolated && move.lock) return { kind: 'attack', name: '死锁已隔离', power: move.power }
  return move
}

function forecast(s: GameState, move: Move) {
  const base = move.power ?? enemies[s.enemyId].baseAttack
  const n = move.strikes ?? 1
  const bonus = s.enemyId === 'redisson' || s.enemyId === 'aqs' ? 6 / n : 0
  const multiplier = s.attackFactor * (s.gambleStartedAt === null ? 1 : 1.5) * (s.vulnerable ? 1.5 : 1)
  const power = (s.snapshot || internProtection(s)) ? 0 : Math.floor((base + bonus) * multiplier)
  return Array<number>(n).fill(power)
}

export function getIntent(s: GameState): Intent {
  const move = moveFor(s)
  const hits = forecast(s, move)
  const damage = hits.reduce((total, amount) => total + amount, 0)
  const amount = hits.length > 1 ? hits[0] + '×' + hits.length : String(hits[0])
  let preview = amount
  let value = hits[0]
  const parts: string[] = []
  if (move.block) {
    preview = String(value = move.block)
    parts.push('获得 ' + value + ' 护盾')
  }
  if (move.heal) parts.push('恢复 ' + move.heal + ' 生命')
  if (move.thorns) {
    preview = '反伤 ' + (value = move.thorns)
    parts.push('每次受到攻击反弹 ' + value + ' 点伤害')
  }
  if (move.cardLimit) {
    preview = '限 ' + (value = move.cardLimit) + ' 张'
    parts.push('本回合最多出 ' + value + ' 张牌')
  }
  if (move.weak) {
    preview = '虚弱'
    parts.push('虚弱 ' + move.weak + ' 回合，答题伤害降低 25%')
  }
  if (move.vulnerable) {
    preview = '易伤'
    parts.push('易伤 ' + move.vulnerable + ' 回合，受到的攻击伤害增加 50%')
  }
  if (move.ttl) {
    if (move.kind === 'debuff') preview = 'TTL'
    parts.push('给 ' + move.ttl + ' 张手牌附加 TTL')
  }
  if (move.lock) {
    preview = '锁 ' + (value = move.lock) + ' 张'
    parts.push('随机锁定 ' + value + ' 张手牌，答对解锁')
  }
  if (move.energyLoss) {
    preview = '精力 −' + (value = move.energyLoss)
    parts.push('本回合精力 −' + value)
  }
  if (move.curse) {
    preview = '诅咒'
    parts.push('向弃牌堆塞入 ' + move.curse + ' 张额外诅咒')
  }
  if (move.heap) {
    if (move.kind === 'debuff') preview = '堆 +' + move.heap + '%'
    parts.push('占用 ' + move.heap + '% 堆内存')
  }
  if (move.kind === 'charge') {
    preview = s.enemyId === 'fullgc' ? 'STW 蓄力' : '蓄力'
    parts.push(s.enemyId === 'fullgc' ? '下回合释放 STW 停顿' : '下回合触发拒绝策略')
  }
  if (move.kind === 'drain') {
    preview = '吸血 ' + value
    parts.push('按实际伤害恢复生命' + (s.enemyId === 'vampire' ? '，并获得一半的护盾' : ''))
  }
  if (move.kind === 'ultimate' && s.enemyId === 'fullgc') parts.push('答对可打断，答错下回合精力 −1')
  if (move.kind === 'ultimate' && s.enemyId === 'foreman') parts.push('队列已满，答对可避免拒绝策略')
  parts.push(damage ? '答错受到 ' + amount + ' 点攻击伤害' : '答错免伤')
  if (!damage && preview === amount) preview = '免伤'
  return { ...move, hits, damage, preview, value, description: parts.join('。') + '。' }
}

export const enemyAttack = (s: GameState) => getIntent(s).damage

function lockCards(s: GameState, count: number) {
  if (s.isolated) return
  const available = s.hand.filter(c => !c.locked)
  const locked = shuffled(s, available).slice(0, count)
  locked.forEach(c => { c.locked = true })
  if (locked.length) {
    signal(s, 'player', 'debuff', '锁牌', locked.length)
    log(s, '死锁 · 锁定 ' + locked.length + ' 张手牌')
  }
}

export function syncEnemyPhase(s: GameState) {
  if (s.enemyId === 'hr' && s.encounter?.tier !== 'boss') return
  if (!(s.enemyId in bossPhases) || s.phaseTwo || !s.enemyHp || s.enemyHp * 2 >= enemies[s.enemyId].maxHp) return
  const phase = bossPhases[s.enemyId as BossId]
  s.phaseTwo = true
  signal(s, 'enemy', 'buff', phase.name, 0, 'phase')
  log(s, phase.name + ' · ' + phase.text)
  // A card can break the threshold before the answer. Match the new limit without replaying turn-start effects.
  if (s.phase === 'combat' && s.enemyId === 'architect') s.cardLimit = moveFor(s).cardLimit ?? null
  if (s.enemyId !== 'innodb') return
  // 反客为主可能在作答前打入下一阶段，此时立即强化当前招式。
  if (s.phase === 'combat' && moveFor(s).lock) lockCards(s, 1)
}

export function applyIntent(s: GameState) {
  const move = moveFor(s)
  const ttl = Math.max(move.ttl ?? 0, getFloor(s).domain === 'redis' && s.turn % 2 === 0 ? 1 : 0)
  if (ttl) {
    const legal = s.hand.filter(c => !cards[c.cardId].isCurse)
    const marked = shuffled(s, legal).slice(0, ttl)
    marked.forEach(c => { c.ttl = 1 })
    if (marked.length) signal(s, 'player', 'debuff', 'TTL', marked.length)
  }
  if (move.lock) lockCards(s, move.lock)
  if (move.heal) recover(s, 'enemy', move.heal, getFloor(s).maxHp, move.name)
  if (move.block) {
    guard(s, 'enemy', move.block, move.name)
    log(s, move.name + ' · 护盾 +' + move.block)
  }
  s.thorns = move.thorns ?? 0
  if (s.thorns) signal(s, 'enemy', 'buff', '荆棘', s.thorns, 'thorns')
  s.cardLimit = move.cardLimit ?? null
  if (move.cardLimit) signal(s, 'player', 'debuff', '出牌限制', move.cardLimit)
  if (move.weak) {
    s.weak = move.weak
    signal(s, 'player', 'debuff', '虚弱', move.weak)
  }
  if (move.vulnerable) {
    s.vulnerable = move.vulnerable
    signal(s, 'player', 'debuff', '易伤', move.vulnerable)
  }
  if (move.energyLoss) {
    s.energy = Math.max(0, s.energy - move.energyLoss)
    signal(s, 'player', 'debuff', '精力窃取', move.energyLoss, 'drain')
  }
  if (move.curse) {
    for (let i = 0; i < move.curse; i++) s.discardPile.push(addCard(s, 'knowledge_gap_curse'))
    signal(s, 'player', 'debuff', move.name, move.curse, 'curse')
    log(s, move.name + ' · 知识盲区 +' + move.curse)
  }
  if (move.heap) {
    signal(s, 'player', 'debuff', '泄漏', move.heap)
    if (increaseHeap(s, move.heap)) log(s, 'OOM · 心态 −30')
  }
  if (move.kind === 'charge') {
    signal(s, 'enemy', 'buff', move.name, 0, 'charge')
    log(s, s.enemyId === 'fullgc' ? '正在蓄力 STW' : '任务即将满载')
  }
  if (move.kind === 'ultimate') log(s, '答对可打断 ' + move.name)
}

export function reflect(s: GameState, effects: string[] = []) {
  if (!s.thorns) return
  const blocked = hit(s, 'player', s.thorns, '荆棘', 'thorns')
  const label = '荆棘反伤 ' + (s.thorns - blocked)
  if (s.phase === 'answer_feedback') effects.push(label)
  else log(s, label)
}

export interface Status {
  id: string
  name: string
  description: string
  turns: number | null
}

export function getStatuses(s: GameState, target: 'player' | 'enemy'): Status[] {
  const out: Status[] = []
  const add = (id: string, name: string, description: string, turns: number | null = null) =>
    out.push({ id, name, description, turns })
  const move = moveFor(s)
  if (target === 'player') {
    if (s.weak) add('weak', '虚弱', '答题伤害降低 25%。', s.weak)
    if (s.vulnerable) add('vulnerable', '易伤', '受到的攻击伤害增加 50%。', s.vulnerable)
    if (s.cardLimit) add('limit', '限牌 ' + Math.max(0, s.cardLimit - s.cardsPlayed), '本回合最多可打出 ' + s.cardLimit + ' 张牌。', 1)
    if (s.hand.some(c => c.locked)) add('locked', '锁牌', '被锁定的牌本回合不可打出。', 1)
    if (s.hand.some(c => c.ttl)) add('ttl', 'TTL', '带标记的牌在回合结束时过期。', 1)
    if (s.hand.some(c => cards[c.cardId].isCurse)) add('curse', '知识盲区', '每张残留诅咒扣 4 点心态。', 1)
    if (s.snapshot) add('snapshot', '快照', '答错免伤，不产生诅咒，保留连击。', 1)
    else if (internProtection(s)) add('snapshot', '实习证明', '首次答错免伤，不产生诅咒。')
    if (s.isolated) add('isolated', '隔离', '免疫超时、锁牌和 STW。', 1)
    if (move.energyLoss) add('energy', '精力 −' + move.energyLoss, '本回合被偷取精力。', 1)
    if (s.flatBonus) add('attack', '伤害 +' + s.flatBonus, '答对获得额外伤害。', 1)
    if (s.multiplier !== 1) add('attack', '伤害 ×' + Number(s.multiplier.toFixed(2)), '索引下推提高答题伤害。', 1)
    if (s.balanceCount) add('attack', '红黑树', '答对每层连击额外造成 6 点伤害。', 1)
    if (s.gambleStartedAt !== null) add('attack', '背水', '6 秒内答对伤害 ×2.2，答错或超时承受 ×1.5 伤害。', 1)
  } else {
    if (s.thorns) add('thorns', '荆棘 ' + s.thorns, '每次受到攻击反弹 ' + s.thorns + ' 点伤害。', 1)
    if (s.phaseTwo && s.enemyId in bossPhases) {
      const phase = bossPhases[s.enemyId as BossId]
      add('phase', phase.name, phase.text)
    }
    if (s.enemyId === 'trainer') add('phase', move.name, '锁逐回合升级，降至半血后直接升级为重量级锁。')
    if (s.enemyId === 'foreman') add('queue', '队列 ' + ((s.turn - 1) % 3 + 1) + '/3', '每回合增加一层，满三层触发拒绝策略。')
    if (s.enemyId === 'leak') add('heap', '泄漏', '回合开始占用 20% 堆内存。')
    if (s.enemyId === 'aqs') {
      if (s.barrier) add('barrier', '屏障 ' + s.barrier, '答对减少一层，清空后进入虚弱期。')
      else if (s.weakTurns) add('vulnerable', '虚弱', '受到的答题伤害增加 50%。', s.weakTurns)
    }
    if (s.attackFactor < 1) add('weak', '攻击减半', '反客为主降低本回合攻击伤害。', 1)
    if (move.kind === 'charge') add('charge', '蓄力', '下回合释放大招。', 1)
    if (move.kind === 'drain') add('drain', '吸血', '按实际造成的伤害恢复生命。', 1)
  }
  return out
}
