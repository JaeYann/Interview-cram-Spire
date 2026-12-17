import { useEffect, useMemo, useRef, useState } from 'react'
import { useGameStore } from '../store/useGameStore'
import {
  analyzeResume,
  generateAI,
  generateLocal,
  testConnection,
  type AIConfig,
} from '../engine/resumeGenerator'
import { readResume } from '../engine/readResume'
import { names, domains, accent } from '../ui'
import { Dungeon } from './Dungeon'
import { Tools } from './TitleScreen'
import { Art, Flourish } from './Art'

const sample = `Java 后端工程师 · 交易平台
负责高并发秒杀服务，Spring Boot + MySQL + Redis + RocketMQ。
使用 Redisson 分布式锁防止重复下单，Lua 原子扣减库存，异步写入订单。用延迟双删处理缓存一致性，并用消息幂等机制防止重复消费。
按用户 ID 分库分表，通过 EXPLAIN 和联合索引优化慢 SQL，排查 MVCC 和间隙锁引起的并发问题。
负责线程池隔离与拒绝策略调整，基于 AQS 实现并发限流。排查过 ThreadLocal 泄漏导致的 OOM，并使用 G1 调优降低停顿时间。`
const storageKey = 'bagu-spire-interviewer'
const empty: AIConfig = { baseUrl: 'https://api.openai.com/v1', model: 'gpt-4.1-mini', apiKey: '' }
function readConfig(): AIConfig {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '{}')
    if (['baseUrl', 'model', 'apiKey'].every((k) => typeof saved?.[k] === 'string')) return saved
  } catch {
    /* Browser storage is optional. */
  }
  return empty
}
export function ResumeForgeScreen() {
  const { home, start } = useGameStore()
  const [text, setText] = useState('')
  const [config, setConfig] = useState(readConfig)
  const [remembered, setRemembered] = useState(true)
  const [job, setJob] = useState<'' | 'file' | 'test' | 'ai'>('')
  const [msg, setMsg] = useState(''),
    [error, setError] = useState('')
  const [drag, setDrag] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)
  const request = useRef<AbortController | null>(null)
  useEffect(() => () => request.current?.abort(), [])
  const profile = useMemo(() => analyzeResume(text), [text])
  const ai = !!config.apiKey.trim()
  function edit(newConfig: AIConfig, clear = false) {
    setConfig(newConfig)
    setMsg('')
    setError('')
    try {
      if (clear) localStorage.removeItem(storageKey)
      else localStorage.setItem(storageKey, JSON.stringify(newConfig))
      setRemembered(true)
    } catch {
      setRemembered(false)
    }
  }
  function fill(value: string) {
    setText(value)
    setError('')
    setMsg('')
  }
  async function upload(file?: File) {
    if (!file || job) return
    setJob('file')
    setError('')
    setMsg('')
    try {
      const content = await readResume(file)
      fill(content)
      setMsg(file.name + ' · 已在本地提取 ' + content.length + ' 字符')
    } catch (e) {
      setError(e instanceof Error ? e.message : '无法读取文件，请粘贴文字。')
    } finally {
      setJob('')
    }
  }
  function local() {
    if (!text.trim() || job) return
    start(generateLocal(text.trim()))
  }
  async function ask(task: 'ai' | 'test') {
    if (job || !ai) return
    setError('')
    setMsg('')
    setJob(task)
    const controller = new AbortController()
    request.current = controller
    try {
      const cfg = {
        baseUrl: config.baseUrl.trim(),
        model: config.model.trim(),
        apiKey: config.apiKey.trim(),
      }
      if (task === 'test') {
        await testConnection(cfg, controller.signal)
        if (!controller.signal.aborted) setMsg('连接成功，可以使用 AI 面试官。')
      } else {
        const adv = await generateAI(text.trim(), cfg, controller.signal)
        if (!controller.signal.aborted) start(adv)
      }
    } catch (e) {
      if (controller.signal.aborted) setMsg('已取消请求。')
      else setError(e instanceof Error ? e.message : '请求失败，请检查接口和模型名称。')
    } finally {
      setJob('')
      request.current = null
    }
  }
  return (
    <main className="world forge">
      <Dungeon />
      <header className="ironbar">
        <button onClick={home}>
          <Art id="tower" /> 返回大厅
        </button>
        <Tools />
      </header>
      <section className="altar">
        <h1>简历解析祭坛</h1>
        <Flourish>简历深挖拷打</Flourish>
        <div className="ledger">
          <div className="sheet">
            <div className="sheet-head">
              <h2>
                <Art id="feather" /> 项目手记
              </h2>
              <button disabled={!!job} onClick={() => fill(sample)}>
                填入示例 Java 后端简历
              </button>
            </div>
            <textarea
              aria-label="简历纯文本"
              value={text}
              disabled={!!job}
              onChange={(e) => fill(e.target.value)}
              placeholder="在此粘贴简历，建议保留技术栈、项目职责、性能指标和故障排查经历，删除姓名等个人信息。"
            />
            <input
              hidden
              ref={fileInput}
              type="file"
              accept=".txt,.md,.pdf"
              onChange={(e) => {
                void upload(e.target.files?.[0])
                e.target.value = ''
              }}
            />
            <button
              className={'dropzone ' + (drag ? 'dragging' : '')}
              disabled={!!job}
              onClick={() => fileInput.current?.click()}
              onDragOver={(e) => {
                e.preventDefault()
                setDrag(true)
              }}
              onDragLeave={() => setDrag(false)}
              onDrop={(e) => {
                e.preventDefault()
                setDrag(false)
                void upload(e.dataTransfer.files[0])
              }}
            >
              <Art id="scroll" size={28} />
              {job === 'file' ? '正在解析…' : '拖入或选择文件　TXT / MD / PDF'}
            </button>
            <details className="config">
              <summary>
                AI 面试官配置 <small>{ai ? '已填写密钥' : '可选'}</small>
              </summary>
              <div className="inputs">
                {(['baseUrl', 'model', 'apiKey'] as const).map((k) => (
                  <label key={k}>
                    {{ baseUrl: 'Base URL', apiKey: 'API Key', model: 'Model' }[k]}
                    <input
                      autoComplete="off"
                      disabled={!!job}
                      spellCheck={false}
                      type={k === 'apiKey' ? 'password' : 'text'}
                      value={config[k]}
                      onChange={(e) => edit({ ...config, [k]: e.target.value })}
                    />
                  </label>
                ))}
              </div>
              <p>
                配置以明文留在此浏览器的 localStorage。请使用受限密钥和可信接口。测试连接不会发送简历。
              </p>
              <div className="flex gap-4">
                <button disabled={!ai || !!job} className="brass" onClick={() => ask('test')}>
                  测试连接
                </button>
                <button onClick={() => edit(empty, true)} disabled={!!job}>
                  清除配置
                </button>
              </div>
              {!remembered && <p>浏览器禁用了存储，本次配置只在当前页面有效。</p>}
            </details>
          </div>
          <div className="sheet">
            <h2>
              <Art id="eye" /> 简历命中的高危拷打点
            </h2>
            <div className="stamp-list">
              {profile.tags.length ? (
                profile.tags.map((t) => <span key={t}>{t}</span>)
              ) : (
                <p>
                  {text.trim()
                    ? '暂未命中关键词，将均衡考察四类技术。'
                    : '导入简历后，这里会标记可能被追问的技术与场景。'}
                </p>
              )}
            </div>
            <h3>模块占比</h3>
            <div className="weights">
              {domains.map((d) => (
                <div key={d} style={accent(d)}>
                  <b>{names[d]}</b>
                  <span>
                    <i style={{ width: (text.trim() ? profile.weights[d] : 0) + '%' }} />
                  </span>
                  <b>{text.trim() ? profile.weights[d] + '%' : '—'}</b>
                </div>
              ))}
            </div>
            <div className="forge-end">
              <p className="privacy">
                {ai
                  ? '点击「发送简历并生成」会将上方全文发送至 ' + config.baseUrl + '。建议先脱敏。'
                  : '本地解析，简历原文不保存、不上传。按技术命中安排 12 层挑战。'}{' '}
                错题及解析保存在本机。
              </p>
              {error && <p role="alert">{error}</p>}
              <p role="status">
                {job === 'ai'
                  ? '正在生成 24–36 道项目题与 12 层考官，可能需要几分钟…'
                  : job === 'test'
                    ? '正在测试连接…'
                    : msg}
              </p>
              {job === 'ai' || job === 'test' ? (
                <button className="brass" onClick={() => request.current?.abort()}>
                  取消请求
                </button>
              ) : (
                <>
                  <button
                    className="royal"
                    disabled={!text.trim() || !!job}
                    onClick={ai ? () => ask('ai') : local}
                  >
                    {ai ? '发送简历并生成' : '开启离线试炼'}
                  </button>
                  {ai && (
                    <button className="local-only" disabled={!text.trim() || !!job} onClick={local}>
                      {error ? '改用离线模式' : '仅使用本地题库'}
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
