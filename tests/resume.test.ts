import { afterEach, describe, expect, it, vi } from 'vitest'
import { scenarios } from '../src/data/scenarios'
import { questions } from '../src/data/questions'
import { analyzeResume, generateAI, generateLocal, testConnection } from '../src/engine/resumeGenerator'
import type { Adventure, Domain, Question } from '../src/types/game'

const modules: Domain[] = ['redis', 'mysql', 'jvm', 'juc']
const config = { baseUrl: 'https://interviewer.example/v1/', apiKey: 'mock-secret', model: 'test-model' }
const resume = '交易系统以 Spring Boot、Redisson、MySQL、MQ 承载高并发秒杀，处理缓存一致性与订单幂等。'

function checkChains(bank: Question[]) {
  const ids = new Map(bank.map(q => [q.id, q]))
  expect(ids.size).toBe(bank.length)
  for (const start of bank) {
    let q = start
    const seen = new Set([q.id])
    while (q.followUpId) {
      const next = ids.get(q.followUpId)
      expect(next?.domain).toBe(q.domain)
      expect(seen.has(next!.id)).toBe(false)
      seen.add(next!.id)
      q = next!
    }
    expect(seen.size).toBeLessThanOrEqual(3)
  }
}

function checkRoute(a: Adventure) {
  expect(a.titles).toHaveLength(12)
  expect(a.domains).toHaveLength(12)
  expect(a.domains.filter((_, i) => i % 3 === 2)).toEqual(modules)
  for (const d of modules) expect(a.questions.filter(q => q.domain === d).length).toBeGreaterThanOrEqual(3)
  checkChains(a.questions)
}

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('离线简历分析与场景题库', () => {
  it('识别真实项目措辞、英文别名与全角字符，归一成百分比', () => {
    const { tags, weights } = analyzeResume(
      resume + ' 采用Ｒｅｄｉｓ分布式锁，分库分表、慢 SQL 优化、索引下推和 MVCC。线程池、AQS、G1/ZGC、OOM 排查、RocketMQ。'
    )
    expect(tags).toEqual(expect.arrayContaining([
      'Redis', 'Redisson', '分布式锁', '缓存一致性', '分库分表', '慢SQL优化', '索引', 'MVCC',
      '线程池', 'AQS', 'G1', 'ZGC', 'OOM', 'Spring', 'MQ', '高并发', '秒杀', 'RocketMQ',
    ]))
    expect(new Set(tags).size).toBe(tags.length)
    expect(Object.values(weights).reduce((a, b) => a + b)).toBe(100)
    expect(analyzeResume('使用 Redis 优化接口，Redis 用于存储，Redis 维护数据').weights.redis)
      .toBeGreaterThan(analyzeResume('Redis').weights.redis)
    expect(analyzeResume('没有匹配主题').weights).toEqual({ redis: 25, mysql: 25, jvm: 25, juc: 25 })
  })

  it.each([
    ['redis', 'Redis Redisson 分布式锁 缓存一致性 缓存穿透'],
    ['mysql', 'MySQL MVCC 分库分表 慢SQL优化 索引'],
    ['jvm', 'G1、ZGC、OOM、堆外内存、元空间和 JVM 调优'],
    ['juc', 'JUC 线程池、AQS、CAS、ThreadLocal 和 ReentrantLock'],
  ])('优先考察高权重领域 %s，保留四场首领战', (d, input) => {
    const a = generateLocal(input)
    checkRoute(a)
    expect(a.domains[0]).toBe(d)
    expect(a.domains.filter(x => x === d).length).toBeGreaterThan(3)
    expect(new Set(a.titles).size).toBe(12)
  })

  it('本地生成无网络请求、不保留简历全文、不污染原始题，命中场景包含追问', () => {
    const fetch = vi.fn()
    vi.stubGlobal('fetch', fetch)
    const a = generateLocal(resume + ' 私密项目代号 ABC123')
    expect(fetch).not.toHaveBeenCalled()
    expect(JSON.stringify(a)).not.toContain('ABC123')
    expect(a.source).toBe('local')
    checkRoute(a)
    expect(a.questions.some(q => q.followUpId && q.resumeTags?.includes('分布式锁'))).toBe(true)
    expect(a.questions.some(q => q.resumeTags?.includes('秒杀') && q.codeSnippet)).toBe(true)
    expect(a.questions.some(q => q.resumeTags?.includes('Spring'))).toBe(true)
    expect(a.questions.some(q => q.resumeTags?.includes('MQ'))).toBe(true)
    expect(a.questions.map(q => q.id)).toEqual(generateLocal(resume).questions.map(q => q.id))
    expect(questions).toHaveLength(80)
    expect(questions.every(q => !q.resumeTags)).toBe(true)
    expect(generateLocal('Redisson').questions.some(q => q.tags.includes('分库分表'))).toBe(false)
  })

  it('四十道额外题及其追问遵守契约', () => {
    checkChains(scenarios)
    expect(new Set([...questions, ...scenarios].map(q => q.prompt)).size).toBe(120)
    for (const d of modules) expect(scenarios.filter(q => q.domain === d)).toHaveLength(10)
    for (const q of scenarios) {
      expect(q.prompt.length).toBeLessThanOrEqual(65)
      expect(q.hint.length).toBeLessThanOrEqual(15)
      expect(q.explanation.length).toBeGreaterThanOrEqual(40)
      expect(q.explanation.length).toBeLessThanOrEqual(80)
      expect(q.options).toHaveLength(4)
      expect(new Set(q.options).size).toBe(4)
      expect(q.options[q.answerIndex]).toBeTruthy()
      expect(q.tags.length).toBeGreaterThan(0)
    }
  })
})

function mockChat(content: string) {
  const fetch = vi.fn<typeof globalThis.fetch>().mockImplementation(async () =>
    Response.json({ choices: [{ message: { content } }] }))
  vi.stubGlobal('fetch', fetch)
  return fetch
}

function fixture() {
  return {
    titles: Array.from({ length: 12 }, (_, i) => '项目审查官' + (i + 1)),
    questions: structuredClone(modules.flatMap(d => scenarios.filter(q => q.domain === d).slice(0, 6))),
  }
}

describe('兼容对话接口（模拟请求）', () => {
  it('测试连接只发极短测试消息，不附带简历、浏览器凭据或其他会话信息', async () => {
    const fetch = mockChat('OK')
    await testConnection(config)
    const [url, req] = fetch.mock.calls[0]
    expect(url).toBe('https://interviewer.example/v1/chat/completions')
    expect(req).toMatchObject({ redirect: 'error', credentials: 'omit', referrerPolicy: 'no-referrer' })
    expect(req?.headers).toMatchObject({ Authorization: 'Bearer mock-secret' })
    expect(JSON.parse(String(req?.body))).toEqual({
      model: 'test-model', stream: false, messages: [{ role: 'user', content: '请只回复 OK。' }],
    })
    await testConnection({ ...config, baseUrl: 'http://localhost:1234/v1/chat/completions' })
    expect(fetch.mock.calls[1][0]).toBe('http://localhost:1234/v1/chat/completions')
  })

  it.each(['http://remote.example', 'http://localhost.evil.example', 'https://user:pass@evil.example',
    'https://remote.example/v1/models', 'https://remote.example/v1?token=test', 'javascript:alert(1)', 'bad url'])
  ('阻止不安全或无效的地址 %s', async baseUrl => {
    const fetch = mockChat('OK')
    await expect(testConnection({ ...config, baseUrl })).rejects.toThrow(/HTTPS|Base URL/)
    expect(fetch).not.toHaveBeenCalled()
  })

  it('兼容 JSON 围栏、额外提示和尾逗号，重映射追问，保留代码字面量', async () => {
    const data = fixture()
    data.questions[0].codeSnippet = 'String s = ",}";'
    const json = JSON.stringify(data).slice(0, -1) + ',}'
    const fetch = mockChat('生成结果\n```json\n' + json + '\n```')
    const a = await generateAI(resume, config)
    checkRoute(a)
    expect(a.questions).toHaveLength(24)
    expect(a.source).toBe('ai')
    expect(a.questions[0].codeSnippet).toEqual(data.questions[0].codeSnippet)
    expect(a.questions[0].resumeTags).toContain('秒杀')
    expect(a.questions.every(q => q.id.startsWith('resume_ai_'))).toBe(true)
    const body = JSON.parse(String(fetch.mock.calls[0][1]?.body))
    expect(body.messages[1]).toEqual({ role: 'user', content: resume })
    expect(JSON.stringify(body)).not.toContain(config.apiKey)
    expect((await generateAI(resume, config)).questions[0].id).toBe(a.questions[0].id)
    data.questions[0].prompt = '若线上库存仍有一件，两个线程都判断有货，可能发生什么？'
    mockChat(JSON.stringify(data))
    expect((await generateAI(resume, config)).questions[0].id).not.toBe(a.questions[0].id)
  })

  it('拒绝截断、选项错误、错误题量、失效追问链、缺少代码或称号', async () => {
    mockChat('损坏的 JSON')
    await expect(generateAI(resume, config)).rejects.toThrow(/JSON/)
    const invalid = async (mutate: (data: ReturnType<typeof fixture>) => void, expected: RegExp) => {
      const data = fixture()
      mutate(data)
      mockChat(JSON.stringify(data))
      await expect(generateAI(resume, config)).rejects.toThrow(expected)
    }
    await invalid(d => d.titles.pop(), /称号/)
    await invalid(d => d.questions.pop(), /题量/)
    await invalid(d => { d.questions[0].options[1] = d.questions[0].options[0] }, /选项/)
    await invalid(d => { d.questions[0].followUpId = 'lost' }, /追问/)
    await invalid(d => { d.questions[0].followUpId = d.questions[0].id }, /循环/)
    await invalid(d => d.questions.forEach(q => delete q.followUpId), /追问链/)
    await invalid(d => d.questions.forEach(q => delete q.codeSnippet), /实战题/)
    await invalid(d => { d.questions[0].hint = '' }, /提示/)
  })

  it('认证错误不回显服务报告，支持请求中止和超时', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(config.apiKey, { status: 401 })))
    await expect(testConnection(config)).rejects.toThrow(/认证失败/)
    await expect(testConnection(config)).rejects.not.toThrow(config.apiKey)
    vi.stubGlobal('fetch', vi.fn((_: string, init: RequestInit) => new Promise((_, reject) =>
      init.signal?.addEventListener('abort', () => reject(new Error('aborted'))))))
    const controller = new AbortController()
    const job = generateAI(resume, config, controller.signal)
    controller.abort()
    await expect(job).rejects.toThrow(/取消/)
    vi.useFakeTimers()
    const timeout = expect(testConnection(config)).rejects.toThrow(/超时/)
    await vi.advanceTimersByTimeAsync(21000)
    await timeout
  })
})
