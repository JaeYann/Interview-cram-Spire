import { useRef, useState, type CSSProperties } from 'react'
import type { CardId, CardInstance } from '../types/game'
import type { GameState } from '../engine/types'
import { cards } from '../data/cards'
import { accent } from '../ui'
import { canPlay } from '../engine/combat'
import { useGameStore } from '../store/useGameStore'
import { CardArt } from './CardArt'
import { Art } from './Art'

export function CardFace({ id, instance }: { id: CardId; instance?: CardInstance }) {
  const card = cards[id]
  return (
    <span className={'card-face ' + (card.isCurse ? 'curse' : '')} style={accent(card.domain)}>
      <span className={id === 'threadlocal_isolate' ? 'card-name long' : 'card-name'}>{card.name}</span>
      <span className="cost num">{card.cost}</span>
      <span className="artwork">
        <CardArt id={id} />
      </span>
      <span className="card-type">
        {card.isCurse ? '诅咒' : card.domain === 'general' ? '话术' : '原理'}
      </span>
      <span className="card-text">
        <span>
          {card.description
            .split(/(消耗|护盾|穿甲|免疫|[+-]?\d+(?:\.\d+)?|精力|诅咒|伤害)/g)
            .map((token, i) => (i % 2 ? <b key={i}>{token}</b> : token))}
        </span>
      </span>
      {!!instance?.ttl && <strong className="stamp">TTL · 1</strong>}
      {instance?.locked && (
        <strong className="stamp">
          <Art id="lock" size={20} />
          死锁
        </strong>
      )}
    </span>
  )
}

function Pile({ draw, n }: { draw?: boolean; n: number }) {
  const show = useGameStore((s) => s.show)
  return (
    <button
      className={'pile ' + (draw ? 'draw' : 'discard')}
      onClick={() => show(draw ? 'draw' : 'discard')}
    >
      <span className="backs">
        <i />
        <i />
        <i>
          <Art id={draw ? 'tower' : 'skull'} size={34} />
        </i>
        <b className="num">{n}</b>
      </span>
      {draw ? '抽牌堆' : '弃牌堆'}
    </button>
  )
}

export function HandBar({ s }: { s: GameState }) {
  const [hover, setHover] = useState<string>()
  const nodes = useRef(new Map<string, HTMLButtonElement>())
  const [flying, setFlying] = useState<
    { id: CardId; rect: DOMRect; key: string; to?: { x: number; y: number } }[]
  >([])
  const send = useGameStore((g) => g.send)
  const hand = s.hand,
    active = s.feedback ? -1 : hand.findIndex((c) => c.uid === hover)
  const gap = Math.min(0.99, 4.08 / hand.length)
  const play = (c: CardInstance, button: HTMLButtonElement) => {
    if (!canPlay(s, c)) return
    const rect = button.getBoundingClientRect()
    const pile = button.closest('.fan')!.getBoundingClientRect()
    const spent = hand.filter(
      (card) => card.uid === c.uid || (c.cardId === 'minor_gc' && cards[card.cardId].isCurse),
    )
    const flights = spent.flatMap((card) => {
      const box = nodes.current.get(card.uid)?.getBoundingClientRect()
      if (!box) return []
      const to = cards[card.cardId].isCurse
        ? {
            x: pile.left - box.left - box.width / 2,
            y: pile.top - box.top - box.height / 2 - rect.height * 0.55,
          }
        : undefined
      return [{ key: s.eventId + '-' + card.uid, id: card.cardId, rect: box, to }]
    })
    setFlying((f) => [...f, ...flights])
    window.setTimeout(() => setFlying((f) => f.filter((x) => !flights.some((a) => a.key === x.key))), 850)
    setHover(undefined)
    button.blur()
    send({ type: 'play', uid: c.uid })
  }
  return (
    <div className={'hand-area ' + (s.feedback ? 'settled' : '')}>
      <Pile draw n={s.drawPile.length} />
      <div className="orb">
        <div />
        <Art id="bolt" size={30} />
        <strong className="num">
          {s.energy}
          <small>/{s.maxEnergy}</small>
        </strong>
        <span>精力</span>
      </div>
      <div className="fan" onMouseLeave={() => setHover(undefined)}>
        {!hand.length && <span className="empty-hand">手牌已用完，请作答</span>}
        {hand.map((c, i) => {
          const pos = i - (hand.length - 1) / 2,
            offset = pos * gap,
            focused = active === i
          const x = offset + (active === -1 || focused ? 0 : Math.sign(i - active) * 0.13)
          const style = {
            '--x': x,
            '--angle': offset * 5.4 + 'deg',
            '--drop': Math.pow(offset, 2) * 0.039,
            zIndex: focused ? 30 : i + 1,
          } as CSSProperties
          const name = cards[c.cardId].name
          return (
            <div
              className={'slot ' + (focused ? 'raised' : '')}
              key={c.uid}
              style={style}
              onMouseMove={() => {
                if (!s.feedback && hover !== c.uid) setHover(c.uid)
              }}
              onMouseLeave={() => setHover(undefined)}
            >
              <button
                className="play-card"
                ref={(node) => {
                  if (node) nodes.current.set(c.uid, node)
                  else nodes.current.delete(c.uid)
                }}
                onFocus={() => setHover(c.uid)}
                onBlur={() => setHover(undefined)}
                aria-label={name + '，费用 ' + cards[c.cardId].cost}
                disabled={!!s.feedback}
                aria-disabled={!canPlay(s, c)}
                onClick={(e) => play(c, e.currentTarget)}
              >
                <CardFace id={c.cardId} instance={c} />
              </button>
            </div>
          )
        })}
      </div>
      <Pile n={s.discardPile.length} />
      {flying.map(({ id, rect, key, to }) => (
        <div
          key={key}
          className={'flying ' + (to ? 'purging' : cards[id].exhaust ? 'consume' : '')}
          aria-hidden="true"
          style={
            {
              left: rect.left,
              top: rect.top,
              width: rect.width,
              height: rect.height,
              '--fly-x': (to?.x ?? 0) + 'px',
              '--fly-y': (to?.y ?? 0) + 'px',
            } as CSSProperties
          }
        >
          <CardFace id={id} />
        </div>
      ))}
    </div>
  )
}
