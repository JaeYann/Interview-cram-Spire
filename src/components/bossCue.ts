import type { GameState } from '../engine/types'
import { bossPhases, type BossId } from '../data/bossPhases'

export type BossCue = {
  id: BossId
  kind: 'skill' | 'phase' | 'death' | 'idle'
  enraged: boolean
  className: string
}
export const signature = {
  examiner: 'heavy_attack',
  architect: 'multi_attack',
  hr: 'heavy_attack',
  redisson: 'heavy_attack',
  innodb: 'multi_attack',
  fullgc: 'ultimate',
  aqs: 'multi_attack',
} as const

// Resolve by identity, never floor number. Resume mode can move an entire act.
export function bossCue(s: GameState): BossCue | undefined {
  if (!(s.enemyId in bossPhases) || (s.enemyId === 'hr' && s.encounter?.tier !== 'boss')) return
  const id = s.enemyId as BossId
  const kind = s.events.some((e) => e.target === 'enemy' && e.kind === 'damage' && e.hpAfter === 0)
    ? 'death'
    : s.events.some((e) => e.fx === 'phase')
      ? 'phase'
      : s.events.some((e) => e.target === 'player' && e.kind === 'damage' && e.fx === signature[id])
        ? 'skill'
        : 'idle'
  return {
    id,
    kind,
    enraged: s.phaseTwo,
    className: ['boss-' + id, 'boss-' + kind, s.phaseTwo ? 'awakened' : ''].join(' ').trim(),
  }
}

// Allow the last damage number to land before handing the body to the pixel strip.
export const deathStart = 610
export const deathDuration = 1490
export function bossHold(s: GameState) {
  const cue = bossCue(s)
  if (cue?.kind === 'death') return deathStart + deathDuration
  if (cue?.kind === 'phase') return 1460
  if (cue?.kind === 'skill') return 1100
  return 0
}
