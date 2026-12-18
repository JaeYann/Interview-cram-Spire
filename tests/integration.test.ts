import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { sequence } from '../src/components/VfxLayer'
import { getFloor } from '../src/data/enemies'
import { questions } from '../src/data/questions'
import { resumeNotes } from '../src/engine/notes'
import { generateLocal } from '../src/engine/resumeGenerator'
import { useGameStore } from '../src/store/useGameStore'

// Zustand 在首次导入时同步读取持久化状态。每个测试都有一份独立的空存储。
vi.hoisted(() => vi.stubGlobal('localStorage', { getItem: () => null, setItem: vi.fn() }))

const state = useGameStore.getState
const run = () => state().run!
const submit = (correct: boolean) => {
  const index = (run().question.answerIndex + (correct ? 0 : 1)) % 4
  state().send({ type: 'answer', index })
}

function begin(adv?: Parameters<ReturnType<typeof state>['start']>[0]) {
  state().start(adv)
  const node = run().map.find((n) => n.kind === 'normal' && n.step === 1)!
  state().send({ type: 'visit', id: node.id })
}
function clearFloor() {
  for (let i = 0; i < 12 && run().phase === 'combat'; i++) {
    submit(true)
    state().send({ type: 'advance' })
  }
  expect(run().phase).toBe('reward')
  state().send({ type: 'reward', index: 0 })
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-01-01T00:00:00Z'))
  vi.stubGlobal('localStorage', { getItem: () => null, setItem: vi.fn() })
  useGameStore.setState(useGameStore.getInitialState(), true)
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('两份契约共用战斗引擎', () => {
  it('简历路线、专属称号与最高楼层独立，返回普通试炼恢复原擅长领域', () => {
    state().pick('jvm')
    state().forge()
    expect(state().forging).toBe(true)
    const adventure = generateLocal('MySQL 索引下推 慢SQL优化 分库分表 MVCC')
    begin(adventure)
    expect(state().forging).toBe(false)
    expect(getFloor(run())).toMatchObject({ domain: 'mysql', enemyName: adventure.titles[0] })
    expect(run().question.resumeTags?.length).toBeGreaterThan(0)
    clearFloor()
    expect(state()).toMatchObject({ best: 0, resumeBest: 1 })
    state().home()
    expect(state().run).toBeNull()
    begin()
    expect(run().preferred).toBe('jvm')
    expect(run().adventure).toBeUndefined()
    expect(getFloor(run()).domain).toBe('redis')
    expect(questions).toContainEqual(run().question)
    clearFloor()
    const options = run().map.find((n) => n.id === run().path[0])!.next
    const next =
      run().map.find((n) => options.includes(n.id) && n.kind !== 'shop') ??
      run().map.find((n) => options.includes(n.id))!
    state().send({ type: 'visit', id: next.id })
    if (run().phase === 'shop') state().send({ type: 'shop', id: 'leave' })
    else clearFloor()
    expect(state()).toMatchObject({ best: 2, resumeBest: 1 })
  })

  it('再战复用本次题库与路线，清空单局状态，只读入对应模式的错题', () => {
    begin()
    submit(false)
    const classic = run().question
    expect(resumeNotes(state().history)).toBe('')

    const adventure = generateLocal('Redis 秒杀 高并发 库存')
    begin(adventure)
    expect(run().historyIds).toEqual([])
    const first = run().question
    submit(false)
    begin(run().adventure)
    expect(run().adventure).toEqual(adventure)
    expect(run()).toMatchObject({
      floor: 1,
      turn: 1,
      hp: 100,
      combo: 0,
      mistakes: [],
      historyIds: [first.id],
    })
    expect(run().deck.some((c) => c.cardId === 'knowledge_gap_curse')).toBe(false)
    state().home()
    begin()
    expect(run().historyIds).toEqual([classic.id])
    expect(run().mistakes).toEqual([])
    expect(state().history).toMatchObject([
      { mode: 'resume', question: first, count: 1 },
      { mode: 'classic', questionId: classic.id, count: 1 },
    ])
  })

  it('即使题号相同也分别累计错答次数，历史顿悟不会跨模式触发', () => {
    begin()
    const q = run().question
    submit(false)
    const adventure = { ...generateLocal('Redis'), questions: [{ ...q, resumeTags: ['Redis'] }] }
    begin(adventure)
    submit(true)
    expect(run().feedback?.insight).toBe(false)
    for (let i = 0; i < 2; i++) {
      begin(adventure)
      submit(false)
      expect(run().mistakes).toMatchObject([{ mode: 'resume', count: 1 }])
    }
    expect(state().history).toMatchObject([
      { mode: 'resume', questionId: q.id, count: 2 },
      { mode: 'classic', questionId: q.id, count: 1 },
    ])
    begin(adventure)
    submit(true)
    expect(run().feedback?.insight).toBe(true)
  })

  it('持久化包含完整题库但不保存原始简历，重新载入后可按频次导出简历笔记', async () => {
    const storage = new Map<string, string>()
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
    })
    begin()
    const classic = run().question
    submit(false)
    const adventure = generateLocal('Redis 秒杀 缓存一致性 项目代号 ABC123')
    const hot = adventure.questions.find((q) => q.resumeTags?.includes('秒杀') && q.codeSnippet)!
    const other = adventure.questions.find(
      (q) => q.resumeTags?.includes('缓存一致性') && !q.resumeTags.includes('秒杀'),
    )!
    for (const q of [hot, hot, other]) {
      begin({ ...adventure, questions: [q] })
      submit(false)
    }
    const saved = new Map(storage)
    const serialized = Array.from(saved.values()).join()
    expect(serialized).not.toContain('ABC123')
    expect(serialized).toContain(adventure.titles[0])
    expect(serialized).not.toContain('"run":')
    useGameStore.setState(useGameStore.getInitialState(), true)
    saved.forEach((value, key) => storage.set(key, value))
    await useGameStore.persist.rehydrate()
    expect(state().run).toBeNull()
    expect(state().save?.data.adventure?.titles).toEqual(adventure.titles)
    const notes = resumeNotes(state().history)
    expect(notes).toContain(hot.prompt)
    expect(notes).toContain(other.prompt)
    expect(notes.indexOf(hot.prompt)).toBeLessThan(notes.indexOf(other.prompt))
    expect(notes).toContain(hot.codeSnippet)
    expect(notes).toContain(hot.explanation)
    expect(notes).toContain(hot.options[hot.answerIndex])
    expect(notes).toContain(hot.options[(hot.answerIndex + 1) % 4])
    expect(notes).toMatch(/秒杀.*2 次/)
    expect(notes).not.toContain(classic.prompt)
    expect(notes).not.toContain('普通试炼')
  })

  it('连击按 160 毫秒间隔回放护盾与心态，重复提交不重复扣血或计错', () => {
    begin()
    useGameStore.setState({ run: { ...run(), enemyId: 'slime', shield: 6 } })
    submit(false)
    const hits = sequence(run().events).filter((c) => c.event.fx === 'multi_attack')
    expect(hits).toHaveLength(2)
    expect(hits[1].delay - hits[0].delay).toBe(160)
    expect(hits.map((c) => c.event)).toMatchObject([
      { shieldBefore: 6, shieldAfter: 1, hpBefore: 100, hpAfter: 100 },
      { shieldBefore: 1, shieldAfter: 0, hpBefore: 100, hpAfter: 96 },
    ])
    submit(false)
    expect(run().hp).toBe(96)
    expect(state().history).toMatchObject([{ count: 1 }])
  })
})
