import { useEffect, useSyncExternalStore } from 'react'
import { useGameStore } from '../store/useGameStore'
import type { BattleEvent, GameState } from '../engine/types'
import type { BossId } from '../data/bossPhases'
import { deathStart, type BossCue } from '../components/bossCue'
import { playEffect, type SoundCue } from './effects'
import hall from './score/hall.mp3'
import camp from './score/camp.mp3'
import hr from './score/hr.mp3'
import ruler from './score/ruler.mp3'
import redis from './score/redis.mp3'
import mysql from './score/mysql.mp3'
import jvm from './score/jvm.mp3'
import juc from './score/juc.mp3'
import examiner from './score/examiner.mp3'
import architect from './score/architect.mp3'
import bargain from './score/bargain.mp3'

const tracks = {
  hall: [hall, '暮色入塔'],
  camp: [camp, '炉火与茶'],
  hr: [hr, '契约天平'],
  ruler: [ruler, '王座之下'],
  redis: [redis, '余烬地窖'],
  mysql: [mysql, '冰封回廊'],
  jvm: [jvm, '钟楼挽歌'],
  juc: [juc, '列阵长阶'],
  examiner: [examiner, '朱印行军曲'],
  architect: [architect, '星轨赋格'],
  bargain: [bargain, '金秤圆舞曲'],
}
type Track = keyof typeof tracks
function bossTrack(id: GameState['enemyId']): Track {
  if (id === 'examiner' || id === 'architect') return id
  return id === 'hr' ? 'bargain' : 'ruler'
}
export function bossTrackTitle(id: BossId) {
  return tracks[bossTrack(id)][1]
}
export function scoreFor(s: GameState | null): Track {
  if (!s || s.phase === 'map' || s.phase === 'defeat') return 'hall'
  if (['shop', 'campfire', 'event', 'reward', 'victory'].includes(s.phase)) return 'camp'
  if (s.encounter?.tier === 'boss') return bossTrack(s.enemyId)
  if (s.stage === 'hr_round') return 'hr'
  return s.encounter?.domain ?? 'hall'
}
type Mixer = {
  ctx: AudioContext
  music: GainNode
  effects: GainNode
  duck: GainNode
  track?: Track
  source?: AudioBufferSourceNode
  fade?: GainNode
}
let bus: Mixer | undefined
// Returning to the map or the tavern continues the tune instead of repeating its first bars.
const offsets = new Map<Track, number>()
let origin = 0
let request = 0
let pending: Track | undefined
let variant = 0
let status: 'waiting' | 'loading' | 'playing' | 'unavailable' = 'waiting'
const listeners = new Set<() => void>()
let preview: Track | null = null
/** The move book borrows the mixer only. Keep previews out of the game save,
 * and coalesce cleanup plus selection so replacing a page never restarts a song. */
export function previewMusic(id: BossId | null): void {
  const next = id === null ? null : bossTrack(id)
  if (next === preview) return
  preview = next
  for (const changed of listeners) changed()
  queueMicrotask(() => {
    if (preview === next) sync()
  })
}
function update(next: typeof status) {
  status = next
  for (const changed of listeners) changed()
}
const subscribe = (fn: () => void) => {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}
export function useAudioStatus() {
  const state = useSyncExternalStore(
    subscribe,
    () => status,
    () => status,
  )
  const chosen = useSyncExternalStore(
    subscribe,
    () => preview,
    () => null,
  )
  const track = useGameStore((g) => scoreFor(g.run))
  return { title: tracks[chosen ?? track][1], state }
}

function ramp(param: AudioParam, value: number, t: number, time = 0.035) {
  param.cancelScheduledValues(t)
  param.setTargetAtTime(value, t, time)
}
async function changeTrack(m: Mixer, id: Track) {
  const index = ++request
  pending = id
  update('loading')
  try {
    const response = await fetch(tracks[id][0])
    if (!response.ok) throw Error('music')
    const audio = await m.ctx.decodeAudioData(await response.arrayBuffer())
    if (index !== request) return
    const t = m.ctx.currentTime
    if (m.fade && m.source && m.track) {
      offsets.set(m.track, t - origin)
      ramp(m.fade.gain, 0, t, 0.24)
      m.source.stop(t + 1.35)
    }
    const source = m.ctx.createBufferSource()
    const fade = m.ctx.createGain()
    fade.gain.value = 0
    fade.gain.setTargetAtTime(1, t, 0.26)
    source.loop = true
    source.buffer = audio
    source.connect(fade).connect(m.music)
    source.onended = () => {
      source.disconnect()
      fade.disconnect()
    }
    const offset = (offsets.get(id) ?? 0) % audio.duration
    origin = t - offset
    source.start(t, offset)
    Object.assign(m, { source, fade, track: id })
    pending = undefined
    update('playing')
  } catch {
    if (index === request) {
      pending = undefined
      update('unavailable')
    }
  }
}
function sync() {
  if (!bus) return
  const { run, sound, musicVolume, effectsVolume, overlay } = useGameStore.getState()
  const { ctx, music, effects, track } = bus
  const t = ctx.currentTime
  const level = overlay && overlay !== 'audio' ? 0.52 : run?.phase === 'answer_feedback' ? 0.76 : 1
  ramp(music.gain, sound ? (level * musicVolume) / 100 : 0, t, 0.08)
  ramp(effects.gain, sound ? effectsVolume / 100 : 0, t, 0.012)
  if (!sound || !musicVolume) return
  const id = preview ?? scoreFor(run)
  if (id === track && pending) {
    pending = undefined
    request++
    update('playing')
  }
  if (id !== track && id !== pending) void changeTrack(bus, id)
}
function unlock() {
  if (typeof window === 'undefined' || !useGameStore.getState().sound || document.hidden) return
  try {
    if (!bus) {
      const ctx = new AudioContext()
      const music = ctx.createGain(),
        effects = ctx.createGain(),
        duck = ctx.createGain(),
        limit = ctx.createDynamicsCompressor()
      limit.threshold.value = -6
      limit.ratio.value = 10
      limit.attack.value = 0.003
      music.connect(duck).connect(limit)
      effects.connect(limit).connect(ctx.destination)
      bus = { ctx, music, effects, duck }
      sync()
    }
    if (bus.ctx.state !== 'running') void bus.ctx.resume().catch(() => update('unavailable'))
  } catch {
    update('unavailable')
  }
}

export function sound(cue: SoundCue, delay = 0) {
  const s = useGameStore.getState()
  if (!bus || !s.sound || !s.effectsVolume || document.hidden) return
  playEffect(bus.ctx, bus.effects, cue, bus.ctx.currentTime + delay, variant++)
}
export function audition() {
  unlock()
  sound('shield')
  sound('heal', 0.24)
}
type Clip = { event: BattleEvent; delay: number }
const fxCues: Record<BattleEvent['fx'], SoundCue> = {
  attack: 'hit',
  heavy_attack: 'heavy',
  multi_attack: 'multi',
  drain: 'drain',
  debuff: 'debuff',
  curse: 'curse',
  charge: 'charge',
  ultimate: 'ultimate',
  block: 'block',
  thorns: 'thorns',
  slash: 'slash',
  critical: 'crit',
  pierce: 'pierce',
  guard: 'shield',
  purify: 'cleanse',
  heal: 'heal',
  buff: 'select',
  phase: 'charge',
}
export function battleAudio(clips: Clip[], boss?: BossCue, speed = 1) {
  const s = useGameStore.getState()
  if (!bus || !s.sound || !s.effectsVolume || document.hidden || !clips.length) return
  const { ctx, duck, effects } = bus
  const group = ctx.createGain()
  group.connect(effects)
  const start = ctx.currentTime + 0.01
  const hits = clips.filter((c) => c.event.kind === 'damage' && c.event.target === 'player').length
  const play = (cue: SoundCue, ms: number) =>
    playEffect(ctx, group, cue, start + ms / 1000 / speed, variant++, { speed, hits })
  if (boss && boss.kind !== 'idle')
    play(`${boss.id}-${boss.kind}`, boss.kind === 'death' ? deathStart : 0)
  const seen = new Set<SoundCue>()
  for (const { event: e, delay } of clips) {
    const cue = fxCues[e.fx]
    if (e.fx === 'phase' || (e.kind === 'heal' && e.fx === 'drain')) continue
    if (e.blocked > 0) play('block', delay)
    if (boss?.kind === 'skill' && e.kind === 'damage' && e.target === 'player') continue
    if (e.kind !== 'damage' && seen.has(cue)) continue
    seen.add(cue)
    play(cue, delay)
    if (!boss && e.target === 'enemy' && e.kind === 'damage' && !e.hpAfter) play('fall', delay + 175)
  }
  if ((boss && boss.kind !== 'idle') || seen.has('ultimate') || seen.has('crit')) {
    ramp(duck.gain, 0.48, start)
    duck.gain.setTargetAtTime(1, start + 0.59 / speed, 0.32)
  }
  return () => {
    ramp(group.gain, 0, ctx.currentTime, 0.045)
    window.setTimeout(() => group.disconnect(), 220)
  }
}

export function useSoundtrack() {
  useEffect(() => {
    function visibility() {
      if (document.hidden) {
        if (bus) void bus.ctx.suspend().catch(() => {})
        return
      }
      if (bus) unlock()
    }
    function tap(e: MouseEvent) {
      unlock()
      if (
        e.target instanceof Element &&
        e.target.closest('button') &&
        !e.target.closest('.option,.hand,.bargain,.reward,.trail-node,.card')
      )
        sound('select')
    }
    document.addEventListener('pointerdown', unlock, true)
    document.addEventListener('keydown', unlock, true)
    document.addEventListener('click', tap, true)
    document.addEventListener('visibilitychange', visibility)
    const off = useGameStore.subscribe((state, prev) => {
      if (state.sound && !prev.sound) unlock()
      sync()
      if (state.overlay !== prev.overlay) {
        sound(state.overlay ? 'open' : 'close')
        return
      }
      const a = state.run,
        b = prev.run
      if (!a || a.eventId === b?.eventId) return
      if (!b) {
        sound(a.phase === 'map' ? 'start' : 'open')
        return
      }
      if (a.phase === 'victory' || a.phase === 'defeat')
        sound(a.phase === 'victory' ? 'win' : 'loss', 0.26)
      else if (a.phase === 'reward') sound('reward', 0.2)
      else if (a.phase === 'answer_feedback') sound(a.feedback?.correct ? 'correct' : 'wrong')
      else if (a.phase === 'combat') sound(b.phase === 'combat' && a.turn === b.turn ? 'play' : 'deal')
      else if (a.phase === 'campfire' || b.phase === 'campfire') sound('camp')
      else if (a.phase === 'shop' && b.phase === 'shop')
        sound(a.coins === b.coins - 15 ? 'cleanse' : 'reward')
      else sound(a.stage !== b.stage ? 'start' : 'open')
    })
    return () => {
      off()
      document.removeEventListener('pointerdown', unlock, true)
      document.removeEventListener('keydown', unlock, true)
      document.removeEventListener('click', tap, true)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [])
}
