import { roll, shuffled } from './random'

export type Stage = 'first_round' | 'second_round' | 'hr_round'
export type NodeKind = 'normal' | 'elite' | 'camp' | 'event' | 'shop' | 'boss'

export interface MapNode {
  id: string
  kind: NodeKind
  step: number
  col: number
  next: string[]
}

export const stageNames: Record<Stage, string> = {
  first_round: '一面 · 基础初筛',
  second_round: '二面 · 原理深挖',
  hr_round: 'HR 面 · 终面谈薪博弈',
}

export const bossNames: Record<Stage, string> = {
  first_round: '一线技术面试官',
  second_round: '架构师 / 技术总监',
  hr_round: 'HR 谈薪官',
}

// A separate cursor keeps route generation independent of the battle RNG.
const stageSalt: Record<Stage, number> = {
  first_round: 0xa7d183f3,
  second_round: 0x32ea71cb,
  hr_round: 0xd310e895,
}

export function generateMap(stage: Stage, seed: number): MapNode[] {
  const cursor = { seed: seed ^ stageSalt[stage] }
  const rows: NodeKind[][] = []
  if (stage === 'hr_round') {
    rows.push(
      shuffled<NodeKind>(cursor, ['normal', 'event', 'elite']),
      shuffled<NodeKind>(cursor, ['shop', 'normal', 'camp']),
    )
  } else {
    // The first event and the shop occupy opposite edges. No road can skip
    // a whole lane, so every technical route has a fight before step three.
    const pair: NodeKind[] = ['normal', 'elite']
    const opening: NodeKind[] = ['event', ...shuffled(cursor, pair)]
    const market: NodeKind[] = [...shuffled(cursor, pair), 'shop']
    if (roll(cursor, 2)) {
      opening.reverse()
      market.reverse()
    }
    rows.push(opening, market)
    if (roll(cursor, 2)) {
      // An early camp replaces the second event on half the maps.
      const early: NodeKind[] = ['camp', ...shuffled(cursor, pair)]
      const late: NodeKind[] = [...shuffled<NodeKind>(cursor, ['elite', 'shop']), 'camp']
      if (roll(cursor, 2)) {
        early.reverse()
        late.reverse()
      }
      rows.push(early, late)
    } else {
      rows.push(
        shuffled<NodeKind>(cursor, [...pair, 'event']),
        shuffled<NodeKind>(cursor, ['camp', 'elite', 'shop']),
      )
    }
  }
  rows.push(['boss'])

  const graph = rows.map((kinds, index) =>
    kinds.map((kind, lane): MapNode => {
      const step = index + 1
      const col = kind === 'boss' ? 1 : lane
      return { id: [stage, step, col].join('-'), step, col, kind, next: [] }
    }),
  )

  for (let i = 0; i < graph.length - 1; i++) {
    const row = graph[i]
    const next = graph[i + 1]
    // Straight roads keep every lane reachable. One diagonal per gap ensures
    // no two edges cross. Give lanes that just had a forced move a fork.
    row.forEach((node, lane) => node.next.push((next[lane] ?? next[0]).id))
    if (next.length === 1) break
    for (let gap = 0; gap < 2; gap++) {
      const forced = graph[i - 1]?.[gap].next.length === 1
      const otherForced = graph[i - 1]?.[gap + 1].next.length === 1
      const fromLeft = forced !== otherForced ? forced : roll(cursor, 2) === 0
      if (fromLeft) row[gap].next.push(next[gap + 1].id)
      else row[gap + 1].next.unshift(next[gap].id)
    }
  }
  return graph.flat()
}

// Validate the saved graph itself, including roads the player hasn't taken yet.
// The battle RNG advances between saves, so re-rolling the route is unsafe.
export function isValidMap(map: MapNode[], stage: Stage): boolean {
  const last = stage === 'hr_round' ? 3 : 5
  if (!Array.isArray(map) || map.length !== (last - 1) * 3 + 1) return false
  for (let step = 1; step <= last; step++) {
    const start = (step - 1) * 3
    const row = map.slice(start, start + 3)
    const next = map.slice(start + 3, start + 6)
    let previous = -1
    const reached = new Set<string>()
    for (const [lane, node] of row.entries()) {
      const boss = step === last
      const col = boss ? 1 : lane
      if (!node || node.step !== step || node.col !== col || node.id !== [stage, step, col].join('-'))
        return false
      if (boss ? node.kind !== 'boss' : !['normal', 'elite', 'camp', 'shop', 'event'].includes(node.kind))
        return false
      if (
        !Array.isArray(node.next) ||
        (node.next.length === 0) !== boss ||
        new Set(node.next).size !== node.next.length
      )
        return false
      for (const id of node.next) {
        const dest = next.find((n) => n?.id === id)
        if (!dest || dest.col < previous || Math.abs(dest.col - col) > 1) return false
        previous = dest.col
        reached.add(id)
      }
    }
    if (reached.size !== next.length) return false
  }
  return true
}

// Replaying the short path also rejects stale IDs, skipped steps and backtracking.
export function availableNodes(map: MapNode[], path: string[]): MapNode[] {
  let choices = map.filter((node) => node.step === 1)
  for (const id of path) {
    const current = choices.find((node) => node.id === id)
    if (!current) return []
    choices = map.filter((node) => current.next.includes(node.id))
  }
  return choices
}