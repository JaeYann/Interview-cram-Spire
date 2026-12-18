import { useState } from 'react'
import { cards } from '../data/cards'
import { relics } from '../data/relics'
import { campRecovery, canRemove, curseCount, eligible, price, stories } from '../engine/interview'
import type { GameState } from '../engine/types'
import { useGameStore } from '../store/useGameStore'
import { Art, Flourish, relicMarks } from './Art'

function StillLife({ kind }: { kind: GameState['phase'] }) {
  return (
    <svg
      className="still-life"
      viewBox="0 0 360 137"
      stroke="#1b100b"
      strokeWidth="4"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M7 125Q156 91 353 124L266 133H69Z" fill="#190e09" opacity=".74" />
      {[0, 1].map((r) => (
        <g key={r} transform={r ? 'translate(360 0) scale(-1 1)' : ''}>
          <path d="M12 115L54 84 121 78 105 107 149 124 47 127Z" fill="#4e392d" />
          <path d="M23 111L53 85 111 78 86 93 62 94Z" fill="#ad7144" strokeWidth="2" />
          <path d="M46 126L77 109 92 110 119 100 139 127Z" fill="#825035" />
          <path d="M21 120L32 105 58 100 44 120Z" fill="#302422" />
          <path d="M71 87L110 72 128 101 96 105Z" fill="#3a251b" />
          {kind === 'campfire' ? (
            <path d="M78 113L116 92 213 118 202 131Z" fill="#713517" />
          ) : (
            [0, 1, 2, 3, 4].map((i) => (
              <ellipse
                key={i}
                cx={80 + (i % 2) * 3}
                cy={113 - 6 * i}
                rx="23"
                ry="6.5"
                fill={i === 4 ? '#ffda74' : '#b97930'}
                strokeWidth="2.5"
              />
            ))
          )}
        </g>
      ))}
      {kind === 'campfire' ? (
        <g className="camp-flames">
          <path
            fill="#a42b18"
            d="M145 119Q106 97 142 53L149 72Q181 44 164 6Q212 34 199 74L222 47Q247 94 209 116Z"
          />
          <path
            fill="#e76920"
            strokeWidth="1"
            d="M154 115Q121 96 150 75L157 85Q184 52 184 32Q209 64 197 91L217 74Q229 105 200 116Z"
          />
          <path fill="#ffde77" stroke="none" d="M167 113Q146 99 170 79L174 92 190 66Q219 116 167 113" />
          <path stroke="#ed9837" d="M119 43l-4-8M219 28l6-13M146 25l1-6" />
        </g>
      ) : kind === 'event' ? (
        <g transform="rotate(-8 175 76)">
          <path fill="#b0814c" d="M113 45L171 10 247 42 246 111 113 115Z" />
          <path fill="#f0d19b" d="M129 94L134 21 219 23 233 96Z" />
          <path stroke="#885636" strokeWidth="3" d="M149 38h52m-54 11h57m-57 11h31" />
          <path fill="#c99558" d="M111 45L176 82 247 44 246 114 111 114Z" />
          <path fill="#e8bb78" d="M111 114L173 69 246 114Z" />
          <circle cx="175" cy="77" r="18" fill="#a42b18" />
          <path d="M171 67L182 70 169 85" stroke="#f3924f" fill="none" />
        </g>
      ) : (
        <g>
          <path fill="#512717" d="M109 70L105 31 121 11 233 14 249 29 244 74Z" />
          <path fill="#d6a044" d="M114 60L116 29 125 21 228 25 238 34 233 64Z" />
          <path fill="#331c14" d="M124 56L126 32 227 34 226 58Z" />
          <path fill="#f2bb48" d="M100 79L134 51 147 56 175 36 206 51 216 47 255 76Z" />
          <path fill="#a5522d" d="M101 68H254L247 122 112 125Z" />
          <path stroke="#4b2114" d="M111 92H246M115 109H242" />
          <path
            fill="#d99f43"
            d="M103 68H253V80H105ZM117 78L129 79 137 125 122 124ZM222 80L237 78 232 124 218 124ZM158 73H199L195 103 179 112 161 102Z"
          />
          <path d="M175 99L176 91A5 5 0 1 1 183 91L184 99Z" fill="#110c08" />
        </g>
      )}
    </svg>
  )
}

export function Waystation({ s }: { s: GameState }) {
  const send = useGameStore((g) => g.send)
  const [remove, toggle] = useState(false)
  const shop = s.phase === 'shop',
    camp = s.phase === 'campfire'
  const event = stories[s.eventIndex]
  const clean = curseCount(s)
  const candidates = s.deck.filter(canRemove)
  return (
    <section className="waystation">
      <div>
        <StillLife kind={s.phase} />
        <article className="notice">
          <h1>{shop ? '薪资筹码驿站' : camp ? '摸鱼茶水间' : event.title}</h1>
          <Flourish>{shop ? '行商的藏品' : camp ? '篝火休整' : '职场奇遇'}</Flourish>
          {camp ? (
            remove ? (
              <>
                <p>选择一张基础牌或诅咒，永久移出本局牌组。</p>
                <div className="remove-grid">
                  {candidates.map((c) => (
                    <button
                      key={c.uid}
                      className="brass"
                      onClick={() => send({ type: 'camp', uid: c.uid })}
                    >
                      {cards[c.cardId].name}
                    </button>
                  ))}
                </div>
                <button className="brass" onClick={() => toggle(false)}>
                  再想想
                </button>
              </>
            ) : (
              <>
                <p>热茶渐暖，灰烬低鸣。你有时间做一件事。</p>
                <button className="bargain" onClick={() => send({ type: 'camp', uid: 'heal' })}>
                  <Art id="heart" />
                  <span>
                    煮茶休息<small>恢复 30% 心态，最多 {campRecovery(s)} 点</small>
                  </span>
                  <b>
                    {s.hp} / {s.maxHp}
                  </b>
                </button>
                <button className="bargain" disabled={!candidates.length} onClick={() => toggle(true)}>
                  <Art id="fire" />
                  <span>
                    焚去一张牌<small>永久移除一张诅咒或基础牌</small>
                  </span>
                  <b>{candidates.length} 张可选</b>
                </button>
              </>
            )
          ) : shop ? (
            <>
              <p>
                现有 {s.coins} 枚筹码 · {s.receipt || '可连续购买'}
              </p>
              {s.shop.map((item) => {
                const card = item.type === 'card'
                const spec = card ? cards[item.id] : relics[item.id]
                const cost = price[item.type]
                return (
                  <button
                    key={item.id}
                    className="bargain"
                    disabled={s.coins < cost}
                    onClick={() => send({ type: 'shop', id: item.id })}
                  >
                    <Art id={card ? 'book' : relicMarks[item.id]} />
                    <span>
                      {card ? '卡牌' : '遗物'} · {spec.name}
                      <small>{spec.description}</small>
                    </span>
                    <b>{cost} 枚</b>
                  </button>
                )
              })}
              <button
                className="bargain"
                disabled={!clean || s.coins < price.cleanse}
                onClick={() => send({ type: 'shop', id: 'cleanse' })}
              >
                <Art id="skull" />
                <span>
                  净化知识盲区<small>永久移除 1 张诅咒，现有 {clean} 张</small>
                </span>
                <b>{price.cleanse} 枚</b>
              </button>
              <button className="royal" onClick={() => send({ type: 'shop', id: 'leave' })}>
                离开驿站
              </button>
            </>
          ) : (
            <>
              <p>{event.story}</p>
              {event.offers.map((o, i) => (
                <button
                  className="bargain"
                  key={o.label}
                  disabled={!eligible(s, o)}
                  onClick={() => send({ type: 'event', index: i })}
                >
                  <Art
                    id={
                      o.curse ? 'skull' : o.card ? 'book' : o.remove ? 'fire' : o.coins ? 'gem' : 'heart'
                    }
                  />
                  <span>
                    {o.label}
                    <small>
                      {[
                        o.hp ? '心态 ' + (o.hp > 0 ? '+' : '') + o.hp : '',
                        o.coins ? '筹码 ' + (o.coins > 0 ? '+' : '') + o.coins : '',
                        o.curse ? '加入 1 张诅咒' : '',
                        o.remove ? '移除 1 张诅咒' : '',
                        o.card ? '获得 1 张随机进阶牌' : '',
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </small>
                  </span>
                  <b>{eligible(s, o) ? '选择' : o.remove && !clean ? '无诅咒' : '不足'}</b>
                </button>
              ))}
            </>
          )}
        </article>
      </div>
    </section>
  )
}
