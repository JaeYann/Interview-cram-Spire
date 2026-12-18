import { create } from 'zustand'
import { persist, createJSONStorage, type StateStorage } from 'zustand/middleware'
import { advance, answer, camp, chooseReward, playCard, startRun, visit } from '../engine/combat'
import { completed, decide, shopAction, stories } from '../engine/interview'
import { isValidMap, availableNodes, stageNames, type Stage } from '../engine/mapGenerator'
import type { GameState, Mistake, Gender } from '../engine/types'
import type { Adventure, Domain } from '../types/game'
import { enemies } from '../data/enemies'
import { cards } from '../data/cards'
import { relics } from '../data/relics'

export type Overlay =
  | 'book'
  | 'help'
  | 'leave'
  | 'draw'
  | 'discard'
  | 'relics'
  | 'audio'
  | 'records'
  | 'deck'
type Action =
  | { type: 'answer' | 'reward' | 'event'; index: number }
  | { type: 'play' | 'camp'; uid: string }
  | { type: 'visit' | 'shop'; id: string }
  | { type: 'advance' }
type Snapshot = { data: GameState; at: number }
interface Result {
  stage: Stage
  completed: number
  won: boolean
  gender: Gender
  retried: boolean
  resume: boolean
  at: number
  coins: number
  correct: number
  answered: number
}
interface State {
  run: GameState | null
  save: Snapshot | null
  checkpoint: GameState | null
  records: Result[]
  history: Mistake[]
  preferred: Domain
  gender: Gender
  best: number
  resumeBest: number
  forging: boolean
  sound: boolean
  musicVolume: number
  effectsVolume: number
  overlay: Overlay | null
  pausedAt: number | null
  show: (overlay: Overlay | null) => void
  pick: (domain: Domain) => void
  choose: (gender: Gender) => void
  forge: () => void
  start: (adventure?: Adventure) => void
  resume: () => void
  retry: () => void
  finish: () => void
  send: (action: Action) => void
  home: () => void
  mute: () => void
  setVolume: (bus: 'music' | 'effects', value: number) => void
}
function shift(s: GameState, delta: number): GameState {
  if (s.phase !== 'combat') return s
  return {
    ...s,
    startedAt: s.startedAt + delta,
    gambleStartedAt: s.gambleStartedAt === null ? null : s.gambleStartedAt + delta,
  }
}
function snapshot(s: State) {
  return s.run ? { data: s.run, at: s.pausedAt ?? Date.now() } : s.save
}
function valid(s: GameState) {
  if (
    !s ||
    typeof s.runId !== 'string' ||
    !Object.hasOwn(stageNames, s.stage) ||
    !['male', 'female'].includes(s.gender) ||
    !isValidMap(s.map, s.stage) ||
    !Array.isArray(s.path) ||
    s.step !== s.path.length ||
    !s.map.length ||
    ![
      'map',
      'combat',
      'answer_feedback',
      'reward',
      'event',
      'shop',
      'campfire',
      'victory',
      'defeat',
    ].includes(s.phase) ||
    !Number.isFinite(s.hp) ||
    s.hp < 0 ||
    s.hp > s.maxHp ||
    !Number.isFinite(s.coins) ||
    s.coins < 0 ||
    !Object.hasOwn(enemies, s.enemyId) ||
    !s.question?.options ||
    s.question.options.length !== 4 ||
    ![s.mistakes, s.seen, s.historyIds, s.events, s.rewards, s.shop].every(Array.isArray) ||
    ![s.deck, s.hand, s.drawPile, s.discardPile].every(
      (p) => Array.isArray(p) && p.every((c) => c && Object.hasOwn(cards, c.cardId)),
    ) ||
    !Array.isArray(s.relics) ||
    !s.relics.every((r) => Object.hasOwn(relics, r)) ||
    (s.adventure && !s.adventure.questions?.length)
  )
    return false
  if (s.phase === 'event' && !stories[s.eventIndex]) return false
  if (s.phase === 'answer_feedback' && !s.feedback) return false
  if (s.phase === 'map') return s.hp > 0 && !s.encounter && availableNodes(s.map, s.path).length > 0
  const current = availableNodes(s.map, s.path.slice(0, -1)).find((n) => n.id === s.path.at(-1))
  if (!current) return false
  if (['normal', 'elite', 'boss'].includes(current.kind)) {
    if (s.encounter?.tier !== current.kind || (s.enemyId === 'hr') !== (s.stage === 'hr_round'))
      return false
    switch (s.phase) {
      case 'combat':
        return s.hp > 0 && s.enemyHp > 0 && !s.feedback
      case 'answer_feedback':
        return !!s.feedback
      case 'victory':
        return s.stage === 'hr_round' && current.kind === 'boss' && s.enemyHp === 0 && s.hp > 0
      case 'defeat':
        return s.hp === 0
      case 'reward':
        return (
          s.hp > 0 &&
          s.enemyHp === 0 &&
          s.rewards.length > 0 &&
          !(current.kind === 'boss' && s.stage === 'hr_round')
        )
      default:
        return false
    }
  }
  return (
    !s.encounter &&
    s.hp > 0 &&
    (current.kind === 'camp' ? s.phase === 'campfire' : s.phase === current.kind)
  )
}
function isSafe(data: GameState) {
  try {
    return valid(data)
  } catch {
    return false
  }
}
const unwritable = () => {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('bagu-save-failed'))
}
// Some file viewers deny browser storage. The current run remains playable in memory.
const storage: StateStorage = {
  getItem(key) {
    try {
      if (
        typeof window === 'undefined' &&
        !Object.getOwnPropertyDescriptor(globalThis, 'localStorage')?.value
      )
        return null
      return localStorage.getItem(key)
    } catch {
      return null
    }
  },
  setItem(key, value) {
    try {
      localStorage.setItem(key, value)
    } catch {
      unwritable()
    }
  },
  removeItem(key) {
    try {
      localStorage.removeItem(key)
    } catch {
      /* session only */
    }
  },
}

const lobby = { run: null, overlay: null, pausedAt: null, forging: false }
export const useGameStore = create<State>()(
  persist(
    (set, get) => ({
      ...lobby,
      gender: 'male',
      preferred: 'redis',
      best: 0,
      resumeBest: 0,
      save: null,
      checkpoint: null,
      history: [],
      records: [],
      sound: true,
      musicVolume: 50,
      effectsVolume: 72,
      mute() {
        set((s) => ({ sound: !s.sound }))
      },
      setVolume(bus, value) {
        const v = Math.min(100, Math.max(0, Math.round(value)))
        if (Number.isFinite(v)) set(bus === 'music' ? { musicVolume: v } : { effectsVolume: v })
      },
      choose(gender) {
        set({ gender })
      },
      pick(preferred) {
        set({ preferred })
      },
      home() {
        set({ ...lobby, save: snapshot(get()) })
      },
      forge() {
        set({ ...lobby, save: snapshot(get()), forging: true })
      },
      start(adventure) {
        const { preferred, gender, history } = get()
        const relevant = history.filter((m) => (m.mode === 'resume') === !!adventure)
        set({
          ...lobby,
          run: startRun(preferred, relevant, Date.now(), undefined, adventure, gender),
          save: null,
          checkpoint: null,
        })
      },
      resume() {
        const { run, save } = get()
        if (run || !save || !valid(save.data)) return
        set({ ...lobby, run: shift(structuredClone(save.data), Date.now() - save.at), save: null })
      },
      retry() {
        const { run, checkpoint, overlay } = get()
        if (
          overlay ||
          run?.phase !== 'defeat' ||
          !checkpoint ||
          run.runId !== checkpoint.runId ||
          run.stage !== checkpoint.stage ||
          checkpoint.phase !== 'map' ||
          checkpoint.step !== 0 ||
          run.stage === 'first_round'
        )
          return
        set({ ...lobby, run: { ...structuredClone(checkpoint), retried: true }, save: null })
      },
      finish() {
        const { run, records } = get()
        if (!run || !['victory', 'defeat'].includes(run.phase)) return
        const { stage, gender, retried, coins, correct, answered } = run
        const result: Result = {
          stage,
          gender,
          retried,
          coins,
          correct,
          answered,
          completed: completed(run),
          won: run.phase === 'victory',
          resume: !!run.adventure,
          at: Date.now(),
        }
        set({ ...lobby, save: null, checkpoint: null, records: [result, ...records].slice(0, 100) })
      },
      show(overlay) {
        const { run, pausedAt } = get()
        const now = Date.now()
        if (overlay) set({ overlay, pausedAt: pausedAt ?? now })
        else set({ overlay: null, pausedAt: null, run: run ? shift(run, now - (pausedAt ?? now)) : null })
      },
      send(action) {
        const { run: s, history, overlay, best, resumeBest, checkpoint } = get()
        if (!s || overlay) return
        const now = Date.now()
        let run: GameState
        switch (action.type) {
          case 'visit':
            run = visit(s, action.id, now)
            break
          case 'shop':
            run = shopAction(s, action.id)
            break
          case 'event':
            run = decide(s, action.index)
            break
          case 'play':
            run = playCard(s, action.uid, now)
            break
          case 'answer':
            run = answer(s, action.index, now)
            break
          case 'advance':
            run = advance(s, now)
            break
          case 'reward':
            run = chooseReward(s, action.index, now)
            break
          case 'camp':
            run = camp(s, action.uid, now)
            break
        }
        if (run === s) return
        // Only an actual wrong answer appends to the journal. Hydration and retry never replay actions.
        const mode = run.adventure ? 'resume' : 'classic'
        let record = history
        for (let i = s.mistakes.length; i < run.mistakes.length; i++) {
          const m = run.mistakes[i]
          const index = record.findIndex(
            (h) => h.questionId === m.questionId && (h.mode ?? 'classic') === mode,
          )
          const count = index < 0 ? 1 : (record[index].count ?? 1) + 1
          const entry: Mistake = {
            ...m,
            mode,
            question: run.adventure || run.stage === 'hr_round' ? s.question : undefined,
            count,
          }
          record = [entry, ...record.filter((_, j) => j !== index)]
          run.mistakes[i] = { ...entry, count: 1 }
        }
        const cleared = completed(run)
        set({
          run,
          history: record,
          checkpoint: run.stage !== s.stage ? structuredClone(run) : checkpoint,
          best: run.adventure || run.retried ? best : Math.max(best, cleared),
          resumeBest: run.adventure && !run.retried ? Math.max(resumeBest, cleared) : resumeBest,
        })
      },
    }),
    {
      name: 'bagu-spire-v1',
      storage: createJSONStorage(() => storage),
      // A single localStorage write commits the live snapshot, milestone and journal together.
      partialize: (s) => ({
        history: s.history,
        preferred: s.preferred,
        best: s.best,
        resumeBest: s.resumeBest,
        gender: s.gender,
        sound: s.sound,
        musicVolume: s.musicVolume,
        effectsVolume: s.effectsVolume,
        records: s.records,
        save: snapshot(s),
        checkpoint: s.checkpoint,
      }),
      merge: (persisted, current) => {
        const disk = persisted as Partial<State> | undefined
        if (!disk) return current
        const restored = {
          ...current,
          ...lobby,
          save: null,
          checkpoint: null,
          history: Array.isArray(disk.history) ? disk.history : [],
          records: Array.isArray(disk.records) ? disk.records : [],
          preferred: disk.preferred ?? current.preferred,
          gender: disk.gender ?? current.gender,
          best: disk.best ?? 0,
          resumeBest: disk.resumeBest ?? 0,
          sound: disk.sound ?? true,
          musicVolume: disk.musicVolume ?? 50,
          effectsVolume: disk.effectsVolume ?? 72,
        }
        try {
          const { save, checkpoint } = disk
          if (save && Number.isFinite(save.at) && valid(save.data)) {
            const ok =
              checkpoint &&
              isSafe(checkpoint) &&
              checkpoint.step === 0 &&
              checkpoint.phase === 'map' &&
              checkpoint.runId === save.data.runId &&
              checkpoint.stage === save.data.stage &&
              checkpoint.gender === save.data.gender &&
              JSON.stringify(checkpoint.map) === JSON.stringify(save.data.map)
            return { ...restored, save, checkpoint: ok ? checkpoint : null }
          }
        } catch {
          /* Ignore an unreadable save without clearing independent records. */
        }
        return restored
      },
    },
  ),
)
