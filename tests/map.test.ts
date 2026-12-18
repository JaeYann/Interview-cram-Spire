import { describe, expect, it } from 'vitest'
import {
  availableNodes,
  generateMap,
  isValidMap,
  stageNames,
  type Stage,
} from '../src/engine/mapGenerator'

describe.each(Object.keys(stageNames) as Stage[])('面试路线 · %s', (stage) => {
  const end = stage === 'hr_round' ? 3 : 5
  it('拒绝缺少首领、终点损坏、断路或跨阶段的存档图', () => {
    const map = generateMap(stage, 17)
    expect(isValidMap(map.slice(0, -1), stage)).toBe(false)
    expect(isValidMap(map, stage === 'first_round' ? 'second_round' : 'first_round')).toBe(false)
    map.at(-2)!.next = ['broken']
    expect(isValidMap(map, stage)).toBe(false)
    map.at(-2)!.next = []
    expect(isValidMap(map, stage)).toBe(false)
  })
  it('可从种子重建，读档不会开放跳步、回头、断路或跨阶段的节点', () => {
    const map = generateMap(stage, 17)
    expect(generateMap(stage, 17)).toEqual(map)
    expect(generateMap(stage, 101)).not.toEqual(map)
    const [first] = availableNodes(map, [])
    const [second] = availableNodes(map, [first.id])
    const saved = JSON.parse(JSON.stringify({ map, path: [first.id] }))
    expect(availableNodes(saved.map, saved.path)).toEqual(availableNodes(map, [first.id]))
    expect(availableNodes(map, [second.id])).toEqual([])
    expect(availableNodes(map, [first.id, first.id])).toEqual([])
    expect(availableNodes(map, [first.id, first.id + '-other'])).toEqual([])
  })

  it('三列中各处均有路可达，沿每一条路线都会在同一位首领处汇合', () => {
    for (let seed = 0; seed < 16; seed++) {
      const map = generateMap(stage, seed)
      expect(isValidMap(map, stage)).toBe(true)
      expect(map).toHaveLength(3 * (end - 1) + 1)
      expect(new Set(map.map((node) => node.kind)).size).toBe(6)
      const bosses = map.filter((node) => node.kind === 'boss')
      expect(bosses).toHaveLength(1)
      expect(bosses[0]).toMatchObject({ step: end, col: 1, next: [] })
      const reached = new Set<string>()
      function follow(path: string[]) {
        const next = availableNodes(map, path)
        if (!next.length) {
          expect(path).toHaveLength(end)
          expect(path.at(-1)).toBe(bosses[0].id)
          if (stage !== 'hr_round') {
            expect(
              map.some(
                (node) => path.includes(node.id) && (node.kind === 'normal' || node.kind === 'elite'),
              ),
            ).toBe(true)
          }
          return
        }
        for (const node of next) {
          reached.add(node.id)
          follow([...path, node.id])
        }
      }
      follow([])
      expect(reached.size).toBe(map.length)
    }
  })

  it('所有边只前进一步，同层从左到右的出边不会反向交叉', () => {
    for (let seed = 0; seed < 32; seed++) {
      const map = generateMap(stage, seed)
      for (let step = 1; step < end; step++) {
        const row = map.filter((node) => node.step === step)
        expect(row.map((node) => node.col)).toEqual([0, 1, 2])
        const targets = row.flatMap((node) => node.next.map((id) => map.find((node) => node.id === id)!))
        expect(targets.every((target) => target.step === step + 1)).toBe(true)
        const order = targets.map((target) => target.col)
        expect(order).toEqual([...order].sort())
      }
    }
  })
})
