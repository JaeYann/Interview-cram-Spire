import { hrQuestions } from '../data/questions/hr'
import { getFloor } from '../data/enemies'
import { questions } from '../data/questions'
import { scenarios } from '../data/scenarios'
import type { Difficulty, Domain, Question } from '../types/game'
import type { GameState } from './types'
import { roll, shuffled } from './random'

const difficulty = { normal: 1, elite: 2, boss: 3 } as const
const normalTopics: Partial<Record<Domain, RegExp>> = {
  mysql: /索引|SQL|回表|B\+树/i,
  juc: /线程池|线程状态|拒绝策略/,
}
function library(s: GameState) {
  return s.stage === 'hr_round' ? hrQuestions : (s.adventure?.questions ?? questions)
}

const projectPrompts = new Set(scenarios.map((q) => q.prompt))
function focusCount(q: Question) {
  return q.resumeTags?.filter((t) => !['Redis', 'MySQL', 'JVM', 'JUC'].includes(t)).length ?? 0
}

function pool(s: GameState, domain: Domain, level: Difficulty): Question[] {
  const bank = library(s)
  const chainTargets = new Set(bank.map((q) => q.followUpId))
  const choices = bank.filter((q) => q.domain === domain)
  const all = choices.length ? choices : bank
  let unseen = all.filter((q) => !s.seen.includes(q.id))
  if (!unseen.length) {
    // 单个模块耗尽后仅重置该模块，且避开刚答过的题。
    const ids = new Set(all.map((q) => q.id))
    s.seen = s.seen.filter((id) => !ids.has(id) || id === s.question.id)
    unseen = all.length === 1 ? all : all.filter((q) => q.id !== s.question.id)
  }
  const matching = unseen.filter((q) => q.difficulty === level)
  if (s.stage === 'hr_round') {
    const roots = matching.filter((q) => q.followUpId && !s.seen.includes(q.followUpId))
    if (level === 2 && roots.length) return roots
    const solo = matching.filter((q) => !chainTargets.has(q.id))
    if (solo.length) return solo
    const loose = unseen.filter((q) => !chainTargets.has(q.id))
    return loose.length ? loose : bank.filter((q) => !chainTargets.has(q.id) && q.id !== s.question.id)
  }
  if (s.adventure) {
    if (level === 2) {
      const roots = unseen.filter(
        (q) => q.followUpId && !chainTargets.has(q.id) && !s.seen.includes(q.followUpId),
      )
      if (roots.length) return roots
    }
    const eligible = matching.length ? matching : unseen
    const solo = eligible.filter((q) => !q.followUpId && !chainTargets.has(q.id))
    // 让首题直接回应简历，同时为精英层保留完整的追问链。
    if (s.floor === 1 && !s.seen.length) {
      const independent = unseen.filter((q) => !q.followUpId && !chainTargets.has(q.id))
      const exact = (q: Question) => focusCount(q) > 0
      const related = (q: Question) => !!q.resumeTags?.length
      for (const selected of [
        solo.filter((q) => exact(q) && projectPrompts.has(q.prompt)),
        solo.filter(exact),
        independent.filter(exact),
        solo.filter(related),
        independent.filter(related),
      ]) {
        if (selected.length) return selected
      }
    }
    if (level !== 2 && solo.length) return solo
    return eligible
  }
  if (!matching.length) return unseen

  if (level === 2) {
    // 每个模块以 009 开始主追问链，次链由 followUpId 自动识别。
    const primary = matching.find((q) => q.id === 'hm23_' + domain + '_009' && q.followUpId)
    if (primary) return [primary]
    const roots = matching.filter((q) => q.followUpId && !chainTargets.has(q.id))
    if (roots.length) return roots
  }
  const topic = normalTopics[domain]
  if (level === 1 && topic) {
    const preferred = matching.filter((q) => topic.test(q.tags.join(' ')) || !!q.codeSnippet)
    if (preferred.length) return preferred
  }
  return matching
}

export function isMistake(s: GameState, id: string) {
  return s.historyIds.includes(id) || s.mistakes.some((m) => m.questionId === id)
}

export function eliminate(s: GameState, count: number) {
  const choices = [0, 1, 2, 3].filter((i) => i !== s.question.answerIndex && !s.eliminated.includes(i))
  s.eliminated.push(...shuffled(s, choices).slice(0, count))
}

export function dealQuestion(s: GameState, now: number, steer = false) {
  const floor = getFloor(s)
  const domain = steer && s.stage !== 'hr_round' ? s.preferred : floor.domain
  const probing = floor.tier === 'elite' || (s.stage === 'second_round' && floor.tier === 'boss')
  const chain =
    !steer && probing && s.feedback?.correct && s.question.followUpId
      ? library(s).find(
          (q) => q.id === s.question.followUpId && q.domain === domain && !s.seen.includes(q.id),
        )
      : undefined
  if (chain) {
    s.question = chain
  } else {
    let candidates = pool(s, domain, probing && s.turn === 1 ? 2 : difficulty[floor.tier])
    // A later elite may revisit a subject after all its independent chains have been seen.
    // Re-open just one full chain so a new follow-up is still possible.
    if (s.map.length && !steer && probing && s.turn === 1) {
      const bank = library(s)
      const byId = new Map(bank.map((q) => [q.id, q]))
      const targets = new Set(bank.map((q) => q.followUpId))
      const roots = bank.filter(
        (q) => q.domain === domain && q.followUpId && byId.has(q.followUpId) && !targets.has(q.id),
      )
      const fresh = roots.filter((q) => !s.seen.includes(q.id) && !s.seen.includes(q.followUpId!))
      if (fresh.length) candidates = fresh
      else if (roots.length) {
        const root = roots[roll(s, roots.length)]
        const reset = new Set<string>()
        for (
          let q: Question | undefined = root;
          q && !reset.has(q.id);
          q = q.followUpId ? byId.get(q.followUpId) : undefined
        )
          reset.add(q.id)
        s.seen = s.seen.filter((id) => !reset.has(id))
        candidates = [root]
      }
    }
    const weighted = candidates.flatMap((q) => {
      const focus = focusCount(q)
      const relevance = focus ? 10 + Math.min(6, focus * 2) : q.resumeTags?.length ? 2 : 1
      return Array<Question>(relevance * (isMistake(s, q.id) ? 3 : 1)).fill(q)
    })
    s.question = weighted[roll(s, weighted.length)]
  }
  s.seen.push(s.question.id)
  s.isFollowUp = !!chain
  s.startedAt = now
  s.eliminated = []
  s.hintVisible = false
  s.bloomUsed = false
  if (!steer && s.turn === 1 && s.relics.includes('hot_key_cache')) eliminate(s, 1)
}
