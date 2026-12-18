import { getFloor } from '../data/enemies'
import { addCard } from './deck'
import { guard, hit, increaseHeap, recover, signal } from './events'
import { getIntent, internProtection, reflect, syncEnemyPhase } from './intents'
import { isMistake } from './questionPicker'
import type { Feedback, GameState } from './types'

export { enemyAttack } from './intents'

export function resolveCorrect(s: GameState, feedback: Feedback, now: number) {
  const { effects } = feedback
  const elapsed = now - s.startedAt
  const act = getFloor(s).domain
  const ultimate = getIntent(s).kind === 'ultimate'
  s.correct++
  s.streak++
  s.combo = Math.min(s.combo + 1, 5)
  s.bestCombo = Math.max(s.bestCombo, s.combo)
  if (s.relics.includes('escape_analysis') && s.streak % 2 === 0) {
    s.energy++
    s.nextEnergy++ // 当前已不可再出牌，额外精力带到下回合
    effects.push('逃逸分析 +1 精力')
  }
  if (s.hand.some(card => card.locked)) {
    s.hand.forEach(card => { delete card.locked })
    effects.push('死锁解除')
  }
  if (ultimate) effects.push(s.enemyId === 'fullgc' ? '打断 STW · 晕眩' : '打断拒绝策略')
  increaseHeap(s, -15)

  let flat = s.flatBonus + s.balanceCount * s.combo * 6
  if (isMistake(s, s.question.id)) {
    feedback.insight = true
    flat += 8
    recover(s, 'player', 5, s.maxHp, '顿悟')
    effects.push('顿悟 +8 伤害 +5 心态')
  }
  let multiplier = s.multiplier
  let critical = s.isFollowUp
  if (s.weak) {
    multiplier *= 0.75
    effects.push('虚弱 ×0.75')
  }
  if (act === 'mysql' && elapsed > 15_000 && !s.relics.includes('fair_lock') && !s.isolated) {
    multiplier *= 0.5
    effects.push('全表扫描 ×0.5')
  }
  if (s.stage !== 'hr_round' && act === 'juc' && elapsed <= 10_000) {
    multiplier *= 1.35
    critical = true
    effects.push('并发暴击 ×1.35')
  }
  if (s.gambleStartedAt !== null) {
    multiplier *= 2.2
    critical = true
    effects.push('背水一战 ×2.2')
  }
  if (s.enemyId === 'aqs') {
    if (s.barrier === 0) {
      multiplier *= 1.5
      critical = true
      effects.push('虚弱 ×1.5')
    } else if (--s.barrier === 0) {
      s.weakTurns = 2
      effects.push('屏障击破 · 虚弱 2 回合')
    } else effects.push('同步屏障 −1')
  }

  const attack = Math.floor((18 + s.combo * 4 + flat) * multiplier + 1e-9)
  const label = s.isFollowUp ? '深度击破' : critical ? '暴击' : '正确作答'
  const blocked = hit(s, 'enemy', attack, label, critical ? 'critical' : 'slash')
  if (blocked > 0) effects.push('敌方格挡 ' + blocked)
  feedback.damage = attack
  if (s.relics.includes('covering_index') && s.question.domain === 'mysql') {
    hit(s, 'enemy', 8, '覆盖索引', 'pierce', true)
    feedback.damage += 8
    effects.push('覆盖索引 +8 穿甲')
  }
  if (s.isFollowUp) {
    hit(s, 'enemy', 15, '深度击破', 'pierce', true)
    feedback.damage += 15
    effects.push('深度击破 +15 穿甲')
  }
  const before = s.hp
  reflect(s, effects)
  feedback.taken = before - s.hp
  syncEnemyPhase(s)
}

export function resolveWrong(s: GameState, feedback: Feedback, now: number) {
  const { selected, effects } = feedback
  const previousHp = s.hp
  const intent = getIntent(s)
  const intern = internProtection(s)
  const protectedHit = s.snapshot || intern
  s.mistakes.push({ questionId: s.question.id, selected, floor: s.floor, stage:s.stage,step:s.step,at: now })
  s.lastError={question:s.question,selected}
  if(s.stage==='hr_round'){
    const loss=Math.min(10,s.coins)
    s.coins-=loss
    effects.push('薪资筹码 −'+loss)
  }
  if (selected === -1) effects.push('背水超时')
  if (!s.snapshot) {
    s.combo = 0
    s.streak = 0
  }
  if (intern) s.internUsed = true
  if (protectedHit) {
    signal(s, 'player', 'miss', '免伤')
    effects.push(s.snapshot ? '快照回滚 · 保留连击' : '实习证明 · 免伤')
  } else {
    if (s.enemyId === 'fullgc' && intent.kind === 'ultimate') {
      s.nextEnergy--
      effects.push('STW 重击 · 下回合精力 −1')
    }
    if (s.enemyId === 'redisson') effects.push('脑裂 +6')
    if (s.enemyId === 'aqs') effects.push('CAS 自旋 +6')
    if (s.vulnerable) effects.push('易伤 ×1.5')
    // 开场效果已有单独的事件，答错时只播放实际造成伤害的动作。
    const fx = intent.kind === 'block' || intent.kind === 'debuff' || intent.kind === 'curse' ||
      intent.kind === 'charge' || intent.kind === 'thorns' ? 'attack' : intent.kind
    let blocked = 0
    for (const amount of intent.hits) {
      if (!s.hp) break
      blocked += hit(s, 'player', amount, intent.name, fx)
    }
    if (blocked > 0) effects.push('护盾抵挡 ' + blocked)
    if (intent.kind === 'drain' && previousHp > s.hp) {
      const taken = previousHp - s.hp
      const before = s.enemyHp
      recover(s, 'enemy', taken, getFloor(s).maxHp, '吸血', 'drain')
      if (s.enemyHp > before) effects.push('敌方吸血 +' + (s.enemyHp - before))
      if (s.enemyId === 'vampire') guard(s, 'enemy', Math.floor(taken / 2), '回表回盾')
    }
    s.discardPile.push(addCard(s, 'knowledge_gap_curse'))
    signal(s, 'player', 'debuff', '知识盲区', 1, 'curse')
    effects.push('知识盲区 +1')
  }
  if (increaseHeap(s, 25, protectedHit)) effects.push(protectedHit ? 'OOM · 免伤' : 'OOM −30 心态')
  feedback.taken = previousHp - s.hp
}