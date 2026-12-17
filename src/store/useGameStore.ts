import { create } from 'zustand'
import { persist, createJSONStorage, type StateStorage } from 'zustand/middleware'

import { advance, answer, camp, chooseReward, playCard, startRun } from '../engine/combat'
import type { GameState, Mistake } from '../engine/types'
import type { Adventure, Domain } from '../types/game'

export type Overlay = 'book' | 'help' | 'leave' | 'draw' | 'discard' | 'relics'
type Action =
  | { type: 'answer' | 'reward'; index: number }
  | { type: 'play' | 'camp'; uid: string }
  | { type: 'advance' }
interface State {
  run: GameState | null
  history: Mistake[]
  preferred: Domain
  best: number
  resumeBest: number
  forging: boolean
  forge: () => void
  sound: boolean
  overlay: Overlay | null
  pausedAt: number | null
  show: (overlay: Overlay | null) => void
  pick: (domain: Domain) => void
  start: (adventure?: Adventure) => void
  send: (action: Action) => void
  home: () => void
  mute: () => void
}
let audio: AudioContext | undefined
export function chime(notes: number[], duration = 0.1) {
  if (!useGameStore.getState().sound || typeof window === 'undefined' || !window.AudioContext) return
  try {
    const ctx = (audio ??= new AudioContext())
    if (ctx.state === 'suspended') void ctx.resume()
    notes.forEach((pitch, i) => {
      const t = ctx.currentTime + i * duration * 0.7
      const oscillator = ctx.createOscillator(),
        volume = ctx.createGain()
      oscillator.type = 'triangle'
      oscillator.frequency.setValueAtTime(pitch, t)
      volume.gain.setValueAtTime(0.001, t)
      volume.gain.exponentialRampToValueAtTime(0.15, t + 0.012)
      volume.gain.exponentialRampToValueAtTime(0.001, t + duration * 2.5)
      oscillator.connect(volume).connect(ctx.destination)
      oscillator.start(t)
      oscillator.stop(t + duration * 2.6)
    })
  } catch {
    /* Audio may be disabled on the device. */
  }
}
// Some file viewers deny browser storage. The current run remains playable in memory.
const storage: StateStorage = {
  getItem(key) {
    try {
      return localStorage.getItem(key)
    } catch {
      return null
    }
  },
  setItem(key, value) {
    try {
      localStorage.setItem(key, value)
    } catch {
      /* session only */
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
export const useGameStore = create<State>()(
  persist(
    (set, get) => ({
      run: null,
      forging: false,
      resumeBest: 0,
      preferred: 'redis',
      history: [],
      best: 0,
      sound: true,
      overlay: null,
      pausedAt: null,
      pick(preferred) {
        set({ preferred })
        chime([262, 330])
      },
      mute() {
        set((s) => ({ sound: !s.sound }))
        chime([330, 494])
      },
      home() {
        set({ run: null, forging: false, overlay: null, pausedAt: null })
      },
      forge() {
        set({ run: null, forging: true, overlay: null, pausedAt: null })
      },
      start(adventure) {
        const { preferred, history } = get()
        const relevant = history.filter((item) => (item.mode === 'resume') === !!adventure)
        const expertise = adventure?.domains[0] ?? preferred
        set({
          run: startRun(expertise, relevant, Date.now(), undefined, adventure),
          forging: false,
          overlay: null,
          pausedAt: null,
        })
        chime([196, 294, 392, 494], 0.14)
      },
      show(overlay) {
        const { run, pausedAt } = get()
        const now = Date.now()
        if (overlay) set({ overlay, pausedAt: pausedAt ?? now })
        else {
          const delta = now - (pausedAt ?? now)
          set({
            overlay: null,
            pausedAt: null,
            run:
              run?.phase === 'combat'
                ? {
                    ...run,
                    startedAt: run.startedAt + delta,
                    gambleStartedAt: run.gambleStartedAt === null ? null : run.gambleStartedAt + delta,
                  }
                : run,
          })
        }
      },
      send(action) {
        const { run: s, overlay, history, best, resumeBest } = get()
        if (!s || overlay) return
        const now = Date.now()
        let run: GameState
        switch (action.type) {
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
        const mode = run.adventure ? 'resume' : 'classic'
        const added = run.mistakes.slice(s.mistakes.length)
        let record = history
        for (const m of added) {
          const index = record.findIndex(
            (h) => h.questionId === m.questionId && (h.mode ?? 'classic') === mode,
          )
          const count = index < 0 ? 1 : (record[index].count ?? 1) + 1
          const entry: Mistake = { ...m, mode, question: run.adventure ? s.question : undefined, count }
          record = [entry, ...record.filter((_, i) => i !== index)]
          run.mistakes[run.mistakes.indexOf(m)] = { ...entry, count: 1 }
        }
        const cleared = run.floor - Number(run.enemyHp > 0)
        set({
          run,
          best: run.adventure ? best : Math.max(best, cleared),
          resumeBest: run.adventure ? Math.max(resumeBest, cleared) : resumeBest,
          history: record,
        })
        if (run.phase === 'answer_feedback')
          chime(run.feedback?.correct ? [262, 392, 523] : [146, 98, 65], 0.11)
        else if (run.phase === 'victory' || run.phase === 'reward') chime([294, 370, 440, 588], 0.13)
        else if (run.phase === 'defeat') chime([220, 165, 110, 82], 0.2)
        else chime(action.type === 'play' ? [196, 392] : [247], 0.07)
      },
    }),
    {
      name: 'bagu-spire-v1',
      storage: createJSONStorage(() => storage),
      partialize: ({ history, preferred, best, resumeBest, sound }) => ({
        history,
        preferred,
        best,
        resumeBest,
        sound,
      }),
    },
  ),
)
