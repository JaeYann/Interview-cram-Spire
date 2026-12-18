import { renderToStaticMarkup } from 'react-dom/server'
import { describe, it, expect } from 'vitest'
import { Dungeon } from '../src/components/Dungeon'
import { bossCue } from '../src/components/bossCue'
import { moves, previewEvents, bossMoves, previewBoss } from '../src/components/MoveBook'
import { sequence, VfxLayer } from '../src/components/VfxLayer'
import { strips } from '../src/pixelfx/strips'
import type { BattleEvent } from '../src/engine/types'

function eventsFor(fx: (typeof moves)[number]['fx']) {
  return previewEvents(moves.find((m) => m.fx === fx)!)
}
describe('PixelFX 战报回放', () => {
  it('所有帧图都在场景或实战事件中播放，连击逐段出爪', () => {
    const seen = new Set<string>()
    function record(html: string) {
      for (const [, key] of html.matchAll(/data-pixelfx="(\w+)"/g)) seen.add(key)
    }
    const dungeon = renderToStaticMarkup(<Dungeon />)
    expect(dungeon.match(/data-pixelfx="torch"/g)).toHaveLength(4)
    record(dungeon)
    for (const move of moves) {
      const events = previewEvents(move)
      const html = renderToStaticMarkup(
        <VfxLayer events={events} charge={move.fx === 'charge'} thorns={move.fx === 'thorns'} />,
      )
      expect(html).toContain('data-pixelfx=')
      if (move.fx === 'multi_attack') expect(html.match(/data-pixelfx="claw"/g)).toHaveLength(3)
      record(html)
    }
    for (const move of bossMoves) {
      const state = previewBoss(move)
      const cue = bossCue(state)
      expect(cue?.kind).toEqual(move.scene)
      const html = renderToStaticMarkup(<VfxLayer boss={cue} events={state.events} />)
      expect(html).toContain('data-pixelfx=')
      record(html)
      if (cue?.kind === 'death' && ['examiner', 'architect', 'hr'].includes(cue.id)) {
        const direct = renderToStaticMarkup(
          <VfxLayer boss={{ ...cue, enraged: false }} events={state.events} />,
        )
        expect(direct).toMatch(/data-pixelfx="\w+Base"/)
        expect(html).not.toMatch(/data-pixelfx="\w+Base"/)
        record(direct)
      }
    }
    const debuff: BattleEvent = { ...eventsFor('curse')[0], label: '易伤', fx: 'debuff' }
    record(renderToStaticMarkup(<VfxLayer events={[debuff]} />))
    expect([...seen].sort()).toEqual(Object.keys(strips).sort())
  })

  it('同步吸血后再回盾，连击和净化按照确定的时序播放', () => {
    const delays = (fx: (typeof moves)[number]['fx']) => sequence(eventsFor(fx)).map((clip) => clip.delay)
    expect(delays('multi_attack')).toEqual([150, 310, 470])
    expect(delays('purify')).toEqual([270, 540, 780])
    expect(delays('drain')).toEqual([270, 270, 570])
  })

  it('同一战报中仅在实际抵挡伤害时插入格挡火花', () => {
    const events = eventsFor('slash')
    expect(renderToStaticMarkup(<VfxLayer events={events} />)).not.toContain('data-pixelfx="parry"')
    const blocked = {
      ...events[0],
      shieldBefore: 12,
      shieldAfter: 0,
      blocked: 12,
      hpAfter: events[0].hpBefore - 10,
    }
    const html = renderToStaticMarkup(<VfxLayer events={[blocked]} />)
    expect(html).toContain('data-pixelfx="parry"')
    expect(html).toContain('格挡 12')
    expect(html).toContain('−10')
  })
})
