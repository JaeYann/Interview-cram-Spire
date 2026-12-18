import { useState } from 'react'
import type { GameState } from '../engine/types'
import { availableNodes, bossNames, stageNames, type NodeKind, type Stage } from '../engine/mapGenerator'
import '../map.css'

const names: Record<NodeKind, string> = {
  normal: '普通面试官',
  elite: '精英面试官',
  event: '职场奇遇',
  camp: '摸鱼茶水间',
  shop: '薪资驿站',
  boss: '阶段首领',
}
const notes: Record<NodeKind, string> = {
  normal: '战胜对手，获得 25 筹码',
  elite: '连环追问，获遗物与 50 筹码',
  event: '两难的抉择，未知的得失',
  camp: '回 30% 心态，或删基础牌、诅咒',
  shop: '购买卡牌、遗物或净化诅咒',
  boss: '击败首领，晋级下一轮',
}
const marks: Record<Stage, string> = { first_round: 'I', second_round: 'II', hr_round: 'III' }

function Mark({ kind }: { kind: NodeKind }) {
  const ink = '#281911'
  const sword = (
    <g>
      <path d="M27 42 25 11 32 1 39 11 37 42Z" fill="#bbc0b3" />
      <path d="M32 4 37 12 35 40H32Z" fill="#70776c" stroke="none" />
      <path d="M28 13 32 7 30 34Z" fill="#fffae0" stroke="none" />
      <path d="M29 42H35V58H29Z" fill="#a44f29" />
      <path
        d="M16 35 28 39 32 35 36 39 48 35 46 42 32 47 18 42ZM26 58 32 54 38 58 32 63Z"
        fill="#dba454"
      />
    </g>
  )
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      stroke={ink}
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="#eac781"
    >
      {kind === 'normal' && (
        <>
          <g transform="rotate(-44 32 32)">{sword}</g>
          <g transform="rotate(44 32 32)">{sword}</g>
          <path d="M29 10 31 19 35 8 36 18 43 4 34 12 33 3Z" stroke="none" fill={ink} />
        </>
      )}
      {kind === 'elite' && (
        <>
          <path d="M17 37Q-1 27 4 3 12 18 23 15L38 15Q53 17 61 3 63 25 46 38Z" fill="#8f4f25" />
          <path d="M6 10 17 19 13 24ZM57 12 46 20 51 23Z" fill="#eebe6e" stroke="none" />
          <path
            d="M21 46 11 41 15 30Q9 12 31 8 53 11 50 30L53 41 43 46 41 55 32 60 22 56Z"
            fill="#f7e0b7"
            strokeWidth="3.8"
          />
          <path
            d="M32 11Q44 14 43 29L48 40 40 43 38 52 27 57 39 54 42 44 51 40 47 30Q51 15 32 11"
            fill="#b09067"
            stroke="none"
          />
          <path
            d="M17 25 29 31Q27 42 18 35ZM47 25 35 31Q36 42 46 35ZM32 36 27 45 37 45Z"
            fill={ink}
            stroke="none"
          />
          <path d="m20 31 6 2m13 1 6-3" stroke="#bf341d" strokeWidth="2" />
          <path d="M28 10 34 16 30 18 33 23M26 56V50M32 57V51M38 56V49" fill="none" strokeWidth="2" />
        </>
      )}
      {kind === 'event' && (
        <g transform="rotate(9 32 32)">
          <path
            d="M9 14Q3 6 16 5H51Q59 6 57 19H45L47 53Q46 60 39 60H8Q0 59 5 47L12 46 15 13Z"
            fill="#e0b873"
          />
          <path d="M16 6 51 5Q43 10 47 27L47 55Q44 47 37 47L11 46 14 15Q13 6 8 9Z" fill="#fff0c5" />
          <path d="M12 56 33 55 36 51 13 52Z" fill="#a76d32" stroke="none" />
          <path
            d="M20 22Q20 12 31 12 41 12 41 21 41 27 32 31L30 35H26Q24 28 31 24 37 17 30 17 26 17 26 23ZM25 40 29 36 33 40 28 44Z"
            fill={ink}
            stroke="none"
          />
        </g>
      )}
      {kind === 'camp' && (
        <>
          <path d="M9 53 32 38 55 51 50 59 31 52 13 61Z" fill="#884827" />
          <path
            d="M33 52Q8 54 7 31 16 37 19 35 11 13 34 3 31 14 40 20 46 27 42 31L55 21Q60 52 33 52Z"
            fill="#b8381f"
          />
          <path
            d="M34 26Q48 36 42 44L51 38Q43 56 24 49 17 47 15 40L26 44 24 24 32 37Z"
            fill="#ffd77b"
            stroke="none"
          />
          <path d="M16 52 45 44 49 52 17 61ZM46 57 12 46 17 40 52 50Z" fill="#a76d36" />
          <path d="M14 45 17 41 24 43 20 48ZM42 47 51 50 46 57 39 54Z" fill="#f0c47a" strokeWidth="2" />
        </>
      )}
      {kind === 'shop' && (
        <>
          <path
            d="M21 20 13 7 27 10 35 4 49 8 40 21Q58 32 56 51L60 56Q27 64 4 55L9 49Q3 35 21 20Z"
            fill="#b07535"
          />
          <path d="M14 52Q8 31 24 25L22 35 32 26Q48 24 49 46L39 53Z" fill="#dfad5e" stroke="none" />
          <path d="M25 17 28 11 31 18 41 8 36 19Z" fill="#59391e" stroke="none" />
          <path d="M18 17 44 16 42 23 19 24Z" fill="#983c1d" />
          <path d="M43 22Q52 23 53 31M41 22Q41 30 48 30" fill="none" />
          <circle cx="30" cy="40" r="12" fill="#ffe191" />
          <path d="M26 37H34V44H26Z" fill="#745022" strokeWidth="2" />
        </>
      )}
      {kind === 'boss' && (
        <>
          <path
            d="M13 22 1 14 5 37 12 39 6 45 21 52 32 62 43 52 58 45 52 39 59 37 63 14 50 23 40 19 32 6 23 20Z"
            fill={ink}
          />
          <path
            d="M16 28 4 22 16 35 7 32 15 41 11 43 27 51ZM48 28 60 22 48 35 57 32 49 41 53 43 37 51Z"
            stroke="none"
            fill="#b37b3d"
          />
          <path d="M17 16 23 25 32 6 41 25 49 16 44 45 32 57 20 45Z" fill="#a5301f" />
          <path d="M10 13 24 23 32 5 40 23 54 13 45 39H19Z" fill="#d7963d" />
          <path
            d="M15 20 25 27 32 10 31 20 25 31 20 32ZM43 27 51 20 45 31Z"
            stroke="none"
            fill="#ffecae"
          />
          <path d="M32 19 38 27 32 35 26 27Z" fill="#aa2919" strokeWidth="2.5" />
          <path d="M17 34H47V41H17Z" fill="#ffde8a" />
          <path d="M26 44 32 47 38 44 32 54Z" fill="#ffe28a" stroke="none" />
        </>
      )}
    </svg>
  )
}

function Ring() {
  return (
    <svg className="trail-ring" viewBox="0 0 100 100" aria-hidden="true" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M77 9Q100 24 97 52C94 86 62 102 30 93 4 84-5 46 12 24Q36 -7 77 9ZM73 12C33 -3-4 35 14 70 32 110 98 88 92 45 89 29 86 22 73 12Z"
      />
      <path d="M11 79C-14 38 22-15 72 4 23-8-8 38 11 79ZM36 92Q83 103 99 56 95 102 36 92ZM85 21 69 11 63 7Q81 12 85 21Z" />
      <path d="M8 60 Q13 81 35 86M57 6Q85 9 94 27" fill="none" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  )
}

// Faded cartographer's marginalia, behind the routes and independent of the hit areas.
function Terrain() {
  return (
    <svg
      className="trail-terrain"
      viewBox="0 0 800 600"
      preserveAspectRatio="none"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    >
      <defs>
        <g id="trail-pine" fill="currentColor">
          <path d="M0 0 -12 6 -5 -7 -15 -2 -5 -21 -11 -17 0 -44 9 -18 5 -21 14 -3 6 -8 12 4Z" />
          <path d="M0 7V-31" strokeWidth="4" />
          <path d="M1 -29 8 -11 3 -16 8 -5 0 -9Z" stroke="none" fill="#e1c593" />
        </g>
        <g id="trail-ridge">
          <path d="M-88 0 -65 -16 -52 -41 -48 -32 -17 -66 -10 -64 0 -88 20 -53 27 -56 52 -15 67 0" />
          <path
            d="M-3 -81 -12 -55 -36 -36 -51 -10 -49 -24 -82 -4 -65 -16 -52 -39 -48 -31 -17 -66 -10 -64Z"
            fill="currentColor"
          />
          <path d="M-7 -67 -11 -40 -6 -44 -19 -20 6 -41 19 -24 9 -53 23 -48 44 -21M-28 -12 -32 -7M-39 -8 -30 -20 -22 -21 -14 -37" />
          <path d="M-54 -11 -24 -37M-28 -22 -19 -34M-5 -65 7 -43 -15 -18 2 -43Z" fill="currentColor" />
        </g>
      </defs>
      <path
        d="M15 304Q68 325 37 372T50 451L11 471M22 301Q78 323 46 374T59 457L12 481M23 288Q90 318 61 378T78 459L21 495M761 105Q716 165 750 187T753 243L779 251M764 122Q728 159 757 181T759 240L779 241M761 431Q588 481 653 548M21 280Q49 259 33 229T72 165M29 272Q56 260 51 222T69 180"
        opacity=".58"
      />
      <use href="#trail-ridge" transform="translate(245 94) scale(.65 .6)" />
      <use href="#trail-ridge" transform="translate(151 128) scale(1.2 1.14)" />
      <use href="#trail-ridge" transform="translate(71 138) scale(.67 .52)" />
      <path d="M38 147 105 132 96 137 226 105 202 118 310 81M199 136 237 118 257 120 323 87M37 66 59 65 72 61 110 61M41 71H76M222 35 268 34 280 27 320 30M172 146 234 142 242 136 285 131" />
      <g transform="translate(657 97)">
        <circle r="50" />
        <circle r="47" strokeDasharray="2 4" strokeWidth="5" />
        <circle r="40" />
        {[0, 90, 180, 270].map((a) => (
          <g key={a} transform={'rotate(' + a + ')'}>
            <path d="M-9 -9 0 -68 9 -9 34 -34 11 -7 8 0H0Z" />
            <path d="M0 -67 -9 -9 0 0ZM9 -9 34 -34 11 -7Z" fill="currentColor" />
          </g>
        ))}
        <circle r="7" fill="#e4c999" strokeWidth="3" />
        <path d="M-12 76 -6 72 0 77 7 69 12 74" />
      </g>
      {[
        [47, 211, 0.88],
        [65, 207, 0.5],
        [39, 243, 0.52],
        [722, 315, 0.66],
        [746, 327, 1.1],
        [731, 336, 0.6],
        [768, 332, 0.65],
        [104, 433, 0.95],
        [86, 452, 1.1],
        [66, 450, 0.6],
        [97, 460, 0.5],
        [39, 511, 0.75],
        [49, 534, 0.55],
        [585, 496, 0.55],
        [568, 506, 0.72],
        [552, 510, 0.44],
      ].map(([x, y, scale]) => (
        <use
          key={x}
          href="#trail-pine"
          transform={'translate(' + x + ' ' + y + ') scale(' + scale + ')'}
        />
      ))}
      <use href="#trail-ridge" transform="translate(504 570) scale(.95 .78)" />
      <use href="#trail-ridge" transform="translate(260 555) scale(.82 .72)" />
      <path d="M182 566 267 550 260 556 306 546M195 569H276M493 576 575 563 562 569 634 552M533 582 611 568M731 477Q707 415 729 399T762 354M733 478Q715 421 737 403T775 351" />
    </svg>
  )
}

// The control points of each row share the same bend. Increasing column
// order is preserved along the entire curve, even with irregular spacing.
const spread = [
  [-12, 18, -14],
  [17, -14, 13],
  [-9, 20, -21],
  [14, -17, 15],
]
export function MapScreen({ s, visit }: { s: GameState; visit: (id: string) => void }) {
  const [hover, setHover] = useState<string>()
  const choices = availableNodes(s.map, s.path)
  const active = new Set(choices.map((node) => node.id))
  const passed = new Set(s.path)
  const possible = new Set(active)
  const end = s.map.find((node) => node.kind === 'boss')!.step
  const spots = s.map.map((node) => {
    if (possible.has(node.id)) node.next.forEach((id) => possible.add(id))
    const x = node.kind === 'boss' ? 400 : 400 + (node.col - 1) * 240 + spread[node.step - 1][node.col]
    const y = ((end - node.step) / (end - 1)) * 600
    return { ...node, x, y }
  })
  const location = new Map(spots.map((n) => [n.id, n]))
  const stageBoss = bossNames[s.stage]
  const guide = {
    ...notes,
    boss: s.stage === 'hr_round' ? '赢下谈薪，领取录用通知书' : notes.boss,
    elite: s.stage === 'hr_round' ? '压力面试，获遗物与 50 筹码' : notes.elite,
  }

  return (
    <section className="trail-map" aria-label="面试路线图">
      <div className="trail-scroll">
        <div className="trail-rod" aria-hidden="true" />
        <div className="trail-paper">
          <section className={'trail-chart' + (end === 3 ? ' trail-short' : '')} aria-label="选路">
            <Terrain />
            <div className="trail-field">
              <svg
                className="trail-paths"
                viewBox="0 0 800 600"
                preserveAspectRatio="none"
                aria-hidden="true"
                fill="none"
                strokeLinecap="round"
              >
                {spots.map((spot) =>
                  spot.next.map((id) => {
                    const next = location.get(id)!
                    const bend = spot.step % 2 === 0 ? 18 : -18
                    const dy = (spot.y - next.y) * 0.36
                    const drawn = passed.has(spot.id) && passed.has(id)
                    const onward = passed.has(spot.id) && active.has(id)
                    const highlight = spot.id === hover
                    const color = drawn
                      ? 'past'
                      : onward
                        ? 'onward'
                        : highlight
                          ? 'preview'
                          : possible.has(spot.id)
                            ? 'future'
                            : 'lost'
                    return (
                      <path
                        key={spot.id + id}
                        vectorEffect="non-scaling-stroke"
                        className={'trail-road ' + color}
                        d={[
                          'M',
                          spot.x,
                          spot.y,
                          'C',
                          spot.x + bend,
                          spot.y - dy,
                          next.x + bend,
                          next.y + dy,
                          next.x,
                          next.y,
                        ].join(' ')}
                      />
                    )
                  }),
                )}
              </svg>
              {spots.map(({ id, x, y, kind, step }) => {
                const open = active.has(id)
                const done = passed.has(id)
                const status = open
                  ? 'available'
                  : done
                    ? 'visited'
                    : possible.has(id)
                      ? 'future'
                      : 'lost'
                const name = kind === 'boss' ? stageBoss : names[kind]
                const description = '第 ' + step + ' 步 · ' + name
                return (
                  <button
                    key={id}
                    type="button"
                    className={['trail-node', status, 'trail-' + kind].join(' ')}
                    style={{ left: x / 8 + '%', top: y / 6 + '%' }}
                    disabled={!open}
                    onClick={() => visit(id)}
                    onPointerEnter={() => open && setHover(id)}
                    onPointerLeave={() => setHover(undefined)}
                    onFocus={() => setHover(id)}
                    onBlur={() => setHover(undefined)}
                    title={description + ' · ' + guide[kind]}
                    aria-label={description + (done ? '（已通过）' : '')}
                  >
                    {open && <Ring />}
                    <span className="trail-symbol">
                      <Mark kind={kind} />
                    </span>
                    {done && (
                      <svg aria-hidden="true" className="trail-tick" viewBox="0 0 46 39">
                        <path
                          d="M2 20 8 14 17 23Q23 14 44 3L30 17 16 36Z"
                          fill="#96281c"
                          stroke="#ecd09a"
                          strokeWidth="1.5"
                        />
                      </svg>
                    )}
                    <span className="trail-label">{name}</span>
                  </button>
                )
              })}
            </div>
          </section>
          <aside className="trail-guide" aria-label="图例">
            <header className="trail-heading">
              <div aria-hidden="true">{marks[s.stage]}</div>
              <h1>{stageNames[s.stage]}</h1>
              <p role="status">
                {s.step === 0 && s.stage !== 'first_round'
                  ? '本轮起点已存档'
                  : s.receipt || '点击朱圈，选择下一步'}
              </p>
              {s.retried && <b>复试重考</b>}
            </header>
            <dl>
              {(Object.keys(names) as NodeKind[]).map((kind) => (
                <div
                  key={kind}
                  className={hover && location.get(hover)?.kind === kind ? 'spotlight' : ''}
                >
                  <dt>
                    <Mark kind={kind} />
                    {names[kind]}
                  </dt>
                  <dd>{guide[kind]}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
        <div className="trail-rod" aria-hidden="true" />
      </div>
    </section>
  )
}
