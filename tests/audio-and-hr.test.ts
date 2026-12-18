import { describe, expect, it, vi } from 'vitest'
import { hrQuestions } from '../src/data/questions/hr'
import { answer, advance, startRun, visit } from '../src/engine/combat'
import { newStage } from '../src/engine/interview'
import { scoreFor } from '../src/audio/player'
import { playEffect, type SoundCue } from '../src/audio/effects'
import { generateLocal } from '../src/engine/resumeGenerator'

describe('独立谈薪题库', () => {
  it('所有题均有四项、解析和唯一 ID，追问只沿真实链出现', () => {
    const ids = new Set(hrQuestions.map((q) => q.id))
    expect(ids.size).toBe(hrQuestions.length)
    for (const q of hrQuestions) {
      expect(q.id.startsWith('hr-')).toBe(true)
      expect(new Set(q.options).size).toBe(4)
      expect(q.options[q.answerIndex]).toBeTruthy()
      expect(q.explanation.length).toBeGreaterThan(30)
      if (q.followUpId) expect(ids.has(q.followUpId)).toBe(true)
    }
    for (const resume of [undefined, generateLocal('MySQL 慢查询 JVM')]) {
      const s = startRun('mysql', [], 0, 13, resume)
      newStage(s, 'hr_round')
      const elite = visit(s, s.map.find((n) => n.kind === 'elite')!.id, 100)
      expect(elite.question.followUpId).toBeTruthy()
      const next = advance(answer(elite, elite.question.answerIndex, 620), 920)
      expect(next.question.id).toBe(elite.question.followUpId)
      expect(next.isFollowUp).toBe(true)
      expect(next.feedback).toBeNull()
      const miss = answer(next, (next.question.answerIndex + 1) % 4, 1021)
      expect(miss.coins).toBe(10)
      expect(miss.lastError?.question).toEqual(next.question)
    }
  })
})
describe('声场', () => {
  it('跟随实际对局和节点选择曲目', () => {
    const s = startRun('redis', [], 0, 13)
    expect(scoreFor(null)).toBe('hall')
    expect(scoreFor(s)).toBe('hall')
    expect(scoreFor({ ...s, phase: 'campfire' })).toBe('camp')
    const standard = visit(s, s.map.find((n) => n.kind === 'normal')!.id, 0)
    expect(scoreFor(standard)).toBe('redis')
    expect(scoreFor({ ...standard, encounter: { domain: 'mysql', tier: 'elite' } })).toBe('mysql')
    expect(scoreFor({ ...standard, encounter: { domain: 'jvm', tier: 'boss' } })).toBe('ruler')
    expect(scoreFor({ ...standard, stage: 'hr_round' })).toBe('hr')
  })
  it('同一音色复用样本，多段命中按时调度，慢放首领演出拉开落点', () => {
    const jobs: { at: number; duration: number }[] = []
    const createBuffer = vi.fn((n: number, len: number, hz: number) => {
      const channels = Array.from({ length: n }, () => new Float32Array(len))
      return { duration: len / hz, getChannelData: (i: number) => channels[i] }
    })
    const ctx = {
      createBuffer,
      createBufferSource() {
        return {
          buffer: { duration: 0 },
          playbackRate: { value: 1 },
          connect() {},
          start(t: number) {
            jobs.push({ at: t, duration: this.buffer.duration })
          },
        }
      },
    } as unknown as BaseAudioContext
    const cue = (id: SoundCue, at: number, speed = 1) =>
      playEffect(ctx, {} as AudioNode, id, at, 0, { speed })
    cue('multi', 0.15)
    cue('multi', 0.31)
    cue('aqs-skill', 0.9)
    cue('aqs-skill', 2, 0.35)
    expect(createBuffer).toHaveBeenCalledTimes(3)
    expect(jobs[1].at - jobs[0].at).toBeCloseTo(0.16)
    expect(jobs[3].duration).toBeGreaterThan(jobs[2].duration)
    for (const b of createBuffer.mock.results) {
      const channel = b.value.getChannelData(0) as Float32Array
      expect(channel.some((x) => Math.abs(x) > 0.08)).toBe(true)
      expect(channel.every((x) => Math.abs(x) < 1)).toBe(true)
    }
  })
})
