import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Letters } from '../src/components/Letters'
import { MapScreen } from '../src/components/MapScreen'
import { hrQuestions } from '../src/data/questions/hr'
import { getFloor } from '../src/data/enemies'
import { canPlay, camp } from '../src/engine/combat'
import { addCard } from '../src/engine/deck'
import { curseCount, decide, eligible, stories } from '../src/engine/interview'
import {
  availableNodes,
  bossNames,
  generateMap,
  type MapNode,
  type NodeKind,
} from '../src/engine/mapGenerator'
import { generateLocal } from '../src/engine/resumeGenerator'
import { useGameStore } from '../src/store/useGameStore'

const disk = vi.hoisted(() => {
  const data = new Map<string, string>()
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
    removeItem: (key: string) => data.delete(key),
  })
  return data
})

const state = useGameStore.getState
afterAll(() => {
  vi.unstubAllGlobals()
})
const run = () => state().run!
const send = state().send
const choices = () => availableNodes(run().map, run().path)
const visit = (id: string) => send({ type: 'visit', id })
function pick(kind: NodeKind) {
  const node = choices().find((n) => n.kind === kind)!
  visit(node.id)
}
function submit(correct = true) {
  let index = run().question.answerIndex
  if (!correct) {
    do index = (index + 1) % 4
    while (run().eliminated.includes(index))
  }
  send({ type: 'answer', index })
}

// Discard every in-memory field, just as a full page reload would.
async function reload() {
  const saved = new Map(disk)
  useGameStore.setState(useGameStore.getInitialState(), true)
  for (const [key, value] of saved) disk.set(key, value)
  await useGameStore.persist.rehydrate()
  expect(state()).toMatchObject({ run: null, overlay: null, pausedAt: null })
}

async function resumeSame() {
  const snapshot = structuredClone(run())
  await reload()
  state().resume()
  expect(run()).toEqual(snapshot)
}
function fight(correct = true) {
  for (let i = 0; i < 30 && run().phase === 'combat'; i++) {
    submit(correct)
    send({ type: 'advance' })
  }
  expect(run().phase).not.toBe('combat')
}

function clearNode(node: MapNode) {
  visit(node.id)
  switch (run().phase) {
    case 'event':
      send({
        type: 'event',
        index: stories[run().eventIndex].offers.findIndex((o) => eligible(run(), o)),
      })
      break
    case 'campfire':
      send({ type: 'camp', uid: 'heal' })
      break
    case 'shop':
      send({ type: 'shop', id: 'leave' })
      break
    case 'combat': {
      fight()
      expect(run().phase).toBe('reward')
      send({ type: 'reward', index: 0 })
      break
    }
  }
  expect(run().phase).toBe('map')
}

function reachBoss() {
  const preference: NodeKind[] = ['normal', 'camp', 'elite', 'shop', 'event']
  const end = run().stage === 'hr_round' ? 3 : 5
  for (let step = run().step + 1; step < end; step++) {
    const node = choices().sort((a, b) => preference.indexOf(a.kind) - preference.indexOf(b.kind))[0]
    clearNode(node)
  }
  expect(choices()).toHaveLength(1)
  pick('boss')
  expect(getFloor(run()).enemyName).toBe(bossNames[run().stage])
}

function clearTechnicalRound() {
  reachBoss()
  expect(run().stage).not.toBe('hr_round')
  const previous = run().stage
  const coins = run().coins
  fight()
  expect(run()).toMatchObject({ phase: 'reward', coins: coins + 70, stage: previous })
  send({ type: 'reward', index: 0 })
  expect(run()).toMatchObject({
    phase: 'map',
    step: 0,
    path: [],
    stage: previous === 'first_round' ? 'second_round' : 'hr_round',
  })
  expect(state().checkpoint).toEqual(run())
  expect(state().checkpoint!.deck).not.toBe(run().deck)
}

function letter() {
  return renderToStaticMarkup(
    createElement(Letters, {
      s: run(),
      exit: state().finish,
      retry: state().checkpoint ? state().retry : undefined,
    }),
  )
}
beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-01-01T00:00:00Z'))
  disk.clear()
  useGameStore.setState(useGameStore.getInitialState(), true)
})
afterEach(() => {
  vi.useRealTimers()
})

describe('分支面试和实时存档', () => {
  it('选角与擅长领域独立，地图仅开放当前分支，不可绕过弹窗或重复进入', async () => {
    state().choose('female')
    state().pick('juc')
    state().start()
    expect(run()).toMatchObject({
      gender: 'female',
      preferred: 'juc',
      stage: 'first_round',
      phase: 'map',
      path: [],
      step: 0,
    })
    const markup = renderToStaticMarkup(createElement(MapScreen, { s: run(), visit }))
    expect(markup.match(/class="trail-ring"/g)).toHaveLength(3)
    expect(markup).toContain(bossNames.first_round)
    const before = run()
    visit(run().map.at(-1)!.id)
    send({ type: 'advance' })
    state().show('help')
    pick('normal')
    state().show(null)
    expect(run()).toBe(before)
    await resumeSame()
    pick('normal')
    const fightStarted = run()
    expect(fightStarted).toMatchObject({
      phase: 'combat',
      step: 1,
      encounter: { tier: 'normal', domain: 'redis' },
    })
    visit(fightStarted.path[0])
    send({ type: 'reward', index: 0 })
    expect(run()).toBe(fightStarted)
    const card = run().hand.find((c) => c.cardId !== 'circuit_breaker' && canPlay(run(), c))!
    send({ type: 'play', uid: card.uid })
    await resumeSame()
    const { question } = run()
    submit(false)
    const feedback = run()
    submit(false)
    expect(run()).toBe(feedback)
    expect(run().phase).toBe('answer_feedback')
    await resumeSame()
    expect(state().history).toMatchObject([
      { questionId: question.id, count: 1, step: 1, stage: 'first_round' },
    ])
    send({ type: 'advance' })
    fight()
    expect(run()).toMatchObject({ phase: 'reward', coins: 45 })
    await resumeSame()
    send({ type: 'reward', index: 0 })
    expect(run()).toMatchObject({ phase: 'map', step: 1 })
    await resumeSame()
    const after = run()
    visit(after.path[0])
    expect(run()).toBe(after)
    expect(state().history).toMatchObject([{ count: 1 }])
  })

  it('简历出题、倒计时、牌堆与敌方意图在挂起和刷新后原样恢复', async () => {
    const adventure = generateLocal('MySQL 商城慢 SQL 优化 索引 订单服务')
    state().start(adventure)
    pick('normal')
    expect(getFloor(run()).domain).toBe('mysql')
    const s = structuredClone(run())
    const gamble = addCard(s, 'all_in_gamble')
    s.hand.push(gamble)
    useGameStore.setState({ run: s })
    send({ type: 'play', uid: gamble.uid })
    const played = run()
    expect(played.gambleStartedAt).toBe(Date.now())
    vi.advanceTimersByTime(2000)
    state().show('book')
    vi.advanceTimersByTime(10_000)
    state().home()
    vi.advanceTimersByTime(20_000)
    await reload()
    state().resume()
    expect(run()).toEqual({
      ...played,
      startedAt: played.startedAt + 30_000,
      gambleStartedAt: played.gambleStartedAt! + 30_000,
    })
    submit()
    expect(run().feedback?.correct).toBe(true)
    expect(state().history).toEqual([])
  })

  it('精英首题接真实追问，战胜后获得遗物与 50 筹码', async () => {
    state().start()
    pick('elite')
    const id = run().question.followUpId
    expect(id).toBeTruthy()
    submit()
    send({ type: 'advance' })
    expect(run()).toMatchObject({ isFollowUp: true, question: { id } })
    fight()
    expect(run()).toMatchObject({ phase: 'reward', coins: 70 })
    expect(run().rewards.every((r) => r.type === 'relic')).toBe(true)
    send({ type: 'reward', index: 0 })
    expect(run().relics).toHaveLength(1)
    await resumeSame()
  })
})

describe('沿途节点', () => {
  it('奇遇的代价和收益同时结算，危险或重复选项不可执行', async () => {
    state().start()
    pick('event')
    await resumeSame()
    const s = { ...run(), eventIndex: stories.findIndex((event) => event.title === '拿到内推码') }
    const unsafe = { ...s, hp: 12 }
    expect(decide(unsafe, 0)).toBe(unsafe)
    expect(decide(s, 99)).toBe(s)
    useGameStore.setState({ run: s })
    send({ type: 'event', index: 0 })
    expect(run()).toMatchObject({ phase: 'map', coins: 60, hp: 88, step: 1 })
    const settled = run()
    send({ type: 'event', index: 0 })
    expect(run()).toBe(settled)
    await resumeSame()
  })

  it('商店按标价扣款，商品只可购买一次，净化仅移除一张诅咒', async () => {
    state().start()
    const market = run().map.find((n) => n.kind === 'shop')!
    clearNode(choices().find((n) => n.col === market.col)!)
    visit(market.id)
    expect(run().phase).toBe('shop')
    const s = structuredClone(run())
    s.coins = 105
    addCard(s, 'knowledge_gap_curse')
    addCard(s, 'knowledge_gap_curse')
    useGameStore.setState({ run: s })
    const card = s.shop.find((item) => item.type === 'card')!
    const relic = s.shop.find((item) => item.type === 'relic')!
    send({ type: 'shop', id: card.id })
    expect(run().coins).toBe(80)
    expect(run().deck.at(-1)?.cardId).toBe(card.id)
    send({ type: 'shop', id: card.id })
    await resumeSame()
    expect(run().coins).toBe(80)
    send({ type: 'shop', id: relic.id })
    expect(run().relics).toContain(relic.id)
    send({ type: 'shop', id: 'cleanse' })
    expect(run().coins).toBe(0)
    expect(curseCount(run())).toBe(curseCount(s) - 1)
    const empty = run()
    send({ type: 'shop', id: 'cleanse' })
    expect(run()).toBe(empty)
    send({ type: 'shop', id: 'leave' })
    expect(run().phase).toBe('map')
    await resumeSame()
  })

  it('茶水间回复最大心态的三成，或移除一张基础牌或诅咒，不会消耗奖励牌', async () => {
    state().start()
    const fire = run().map.find((n) => n.kind === 'camp')!
    for (let i = 1; i < fire.step; i++) clearNode(choices().find((n) => n.col === fire.col)!)
    visit(fire.id)
    expect(run().phase).toBe('campfire')
    await resumeSame()
    const s = structuredClone(run())
    s.hp = 30
    const curse = addCard(s, 'knowledge_gap_curse')
    const rare = addCard(s, 'minor_gc')
    expect(camp(s, rare.uid, 0)).toBe(s)
    expect(camp(s, curse.uid, 0).deck).not.toContainEqual(curse)
    const reduced = camp(s, s.deck[0].uid, 0)
    expect(reduced.deck).toHaveLength(s.deck.length - 1)
    expect(reduced.hp).toBe(30)
    useGameStore.setState({ run: s })
    send({ type: 'camp', uid: 'heal' })
    expect(run()).toMatchObject({ phase: 'map', hp: 60, deck: s.deck })
    await resumeSame()
  })
})

describe('阶段判定和复试存档', () => {
  it('不能将普通战的快照误读为通关，也不能携带上局的阶段存档', async () => {
    state().start()
    pick('normal')
    const key = useGameStore.persist.getOptions().name!
    const persisted = JSON.parse(disk.get(key)!)
    persisted.state.save.data.phase = 'victory'
    disk.set(key, JSON.stringify(persisted))
    await reload()
    state().resume()
    expect(state()).toMatchObject({ run: null, save: null, checkpoint: null, records: [] })
  })
  it('损坏地图不进入状态机，先前收录的真实错题仍可查阅', async () => {
    state().start()
    pick('normal')
    submit(false)
    const history = state().history
    const key = useGameStore.persist.getOptions().name!
    const persisted = JSON.parse(disk.get(key)!)
    persisted.state.save.data.map.pop()
    disk.set(key, JSON.stringify(persisted))
    await reload()
    state().resume()
    expect(state().history).toEqual(history)
    expect(state()).toMatchObject({ save: null, run: null, checkpoint: null })
  })

  it('另一局同轮的检查点不能覆盖有效的即时存档', async () => {
    state().start()
    clearTechnicalRound()
    pick('normal')
    const key = useGameStore.persist.getOptions().name!
    const persisted = JSON.parse(disk.get(key)!)
    persisted.state.checkpoint.map = generateMap('second_round', 1)
    expect(persisted.state.checkpoint.map).not.toEqual(run().map)
    disk.set(key, JSON.stringify(persisted))
    await resumeSame()
    expect(state().checkpoint).toBeNull()
  })

  it('止步一面只能退场，刷新后战绩不重复入账', async () => {
    state().start()
    pick('normal')
    fight(false)
    expect(run()).toMatchObject({ phase: 'defeat', stage: 'first_round', hp: 0 })
    await resumeSame()
    expect(letter()).toContain('止步一面')
    expect(letter()).toContain(run().lastError!.question.prompt.slice(0, 5))
    expect(letter()).not.toContain('读取阶段存档')
    state().retry()
    expect(run().phase).toBe('defeat')
    state().finish()
    state().finish()
    await reload()
    expect(state()).toMatchObject({
      save: null,
      checkpoint: null,
      records: [{ completed: 0, stage: 'first_round', won: false, retried: false }],
    })
  })

  it('二面死亡只回到二面起点，复试恢复全量局面，不回滚也不重复写错题，进入 HR 后更新检查点', async () => {
    state().choose('female')
    state().start()
    clearTechnicalRound()
    const origin = structuredClone(run())
    await resumeSame()
    expect(state().checkpoint).toEqual(origin)
    pick('normal')
    expect(['jvm', 'juc']).toContain(getFloor(run()).domain)
    const firstQuestion = run().question
    fight(false)
    expect(run()).toMatchObject({ stage: 'second_round', phase: 'defeat' })
    const history = structuredClone(state().history)
    expect(history.length).toBeGreaterThan(0)
    const best = state().best
    await resumeSame()
    expect(letter()).toContain('止步二面')
    expect(letter()).toContain('读取阶段存档')
    expect(letter()).toContain('女士')
    state().retry()
    expect(run()).toEqual({ ...origin, retried: true })
    expect(run().deck).not.toBe(state().checkpoint!.deck)
    expect(state().history).toEqual(history)
    await resumeSame()
    expect(state().history).toEqual(history)
    pick('normal')
    expect(run().question).toEqual(firstQuestion)
    fight()
    send({ type: 'reward', index: 0 })
    expect(state().checkpoint).toEqual(origin)
    clearTechnicalRound()
    expect(run().retried).toBe(true)
    await resumeSame()
    expect(state().checkpoint).toEqual(run())
    expect(state().checkpoint?.stage).toBe('hr_round')
    reachBoss()
    fight()
    expect(run().phase).toBe('victory')
    state().finish()
    expect(state().history).toEqual(history)
    expect(state()).toMatchObject({
      save: null,
      checkpoint: null,
      best,
      records: [{ stage: 'hr_round', won: true, completed: 13, retried: true, gender: 'female' }],
    })
  })

  it('HR 场景题答偏扣筹码，首领击败前止步 HR 面，复试仅重置本轮', async () => {
    expect(new Set(hrQuestions.map((q) => q.id)).size).toBeGreaterThanOrEqual(10)
    state().start()
    clearTechnicalRound()
    clearTechnicalRound()
    const start = structuredClone(run())
    reachBoss()
    expect(hrQuestions).toContainEqual(run().question)
    const before = run().coins
    submit(false)
    expect(run().coins).toBe(before - 10)
    expect(state().history[0].question).toEqual(run().question)
    send({ type: 'advance' })
    fight(false)
    expect(run()).toMatchObject({ phase: 'defeat', stage: 'hr_round', step: 3 })
    await resumeSame()
    expect(letter()).toContain('止步 HR 面')
    expect(letter()).toContain(bossNames.hr_round)
    const history = state().history
    state().retry()
    expect(run()).toEqual({ ...start, retried: true })
    expect(state().history).toEqual(history)
  })

  it('通过三轮领取录用通知书，硬核通关战绩永久保留，两层存档均释放', async () => {
    state().start()
    clearTechnicalRound()
    clearTechnicalRound()
    reachBoss()
    fight()
    expect(run()).toMatchObject({ phase: 'victory', stage: 'hr_round', enemyHp: 0, retried: false })
    await resumeSame()
    expect(letter()).toContain('录用通知书')
    expect(letter()).not.toContain('读取阶段存档')
    state().finish()
    await reload()
    expect(state()).toMatchObject({
      best: 13,
      save: null,
      checkpoint: null,
      records: [{ completed: 13, won: true, retried: false, resume: false }],
    })
  })
})
