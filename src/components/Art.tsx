import { useId } from 'react'
import type { Domain, RelicId } from '../types/game'
import { colors } from '../ui'

type Mark =
  | 'heart'
  | 'tower'
  | 'sword'
  | 'shield'
  | 'skull'
  | 'book'
  | 'fire'
  | 'bolt'
  | 'gem'
  | 'crown'
  | 'scroll'
  | 'cup'
  | 'lock'
  | 'feather'
  | 'star'
  | 'eye'
  | 'key'
export const relicMarks: Record<RelicId, Mark> = {
  covering_index: 'eye',
  hot_key_cache: 'key',
  escape_analysis: 'feather',
  ali_manual: 'book',
  big_tech_intern: 'scroll',
  fair_lock: 'lock',
  iced_americano: 'cup',
  high_star_oss: 'star',
}
export function Art({ id, size = 30 }: { id: Mark; size?: number }) {
  const edge = '#100b08',
    gold = '#cc8834',
    light = '#ffe29a',
    steel = '#b5bbac',
    bone = '#edd5ac'
  const p = (d: string, fill = gold, w = 2.4) => (
    <path d={d} fill={fill} stroke={w ? edge : 'none'} strokeWidth={w} />
  )
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      strokeLinejoin="round"
      strokeLinecap="round"
      className="art"
    >
      {id === 'heart' && (
        <>
          {p('M24 44C20 42-3 24 4 12Q13 -1 24 12Q37 -1 44 13Q49 24 24 44Z', '#a12422', 3.5)}
          {p('M24 36 10 23Q2 10 16 9L24 16Q33 5 40 13L35 24Z', '#da4130', 0)}
          {p('M9 19Q8 8 18 13L13 15 12 20Z', '#ffc29b', 0)}
        </>
      )}
      {id === 'shield' && (
        <>
          {p('M24 2Q34 9 44 9L41 27Q37 39 24 46Q9 38 7 27L4 9Q15 8 24 2Z', steel, 3.2)}
          {p('M24 8 38 13 36 27 24 39 12 26 10 13Z', '#285571')}
          {p('M24 9 24 37 13 25 11 14Z', '#6aa7bd', 0)}
          {p('M24 12 27 20 34 22 27 24 24 33 21 24 15 22 21 20Z', '#e6efd8', 0)}
        </>
      )}
      {id === 'sword' && (
        <g transform="rotate(39 24 24)">
          {p('M20 32 18 5 24 -5 30 5 28 32Z', steel, 3.5)}
          {p('M24 0 28 7 26 29H24Z', '#5a6360', 0)}
          {p('M20 6 24 0 22 27Z', '#fff8d1', 0)}
          {p('M21 30H27V46H21Z', '#763115')}
          {p('M10 25 22 29 24 26 27 29 38 25 35 33 24 36 13 33Z', gold, 3)}
          {p('M19 45 24 41 29 45 24 51Z', light)}
        </g>
      )}
      {id === 'skull' && (
        <>
          {p('M10 32Q2 26 6 14Q12 -1 28 4Q47 7 42 26L36 32 32 32 31 43 16 43 15 33Z', bone, 3)}
          {p('M9 17 21 22Q20 35 10 27ZM38 17 27 22Q26 34 37 27ZM24 27 20 35 27 35Z', edge, 0)}
          <path
            stroke={edge}
            d="M20 44V38M26 44V37M28 5 22 11 26 13 24 17"
            fill="none"
            strokeWidth="2.5"
          />
        </>
      )}
      {id === 'tower' && (
        <>
          {p('M6 44 12 36 15 15H10L24 2 37 15H33L36 36 42 44Z', '#aa793d', 3)}
          {p('M24 5 15 14H24V40H11L16 36 19 16H28Z', light, 0)}
          {p('M20 26V20L24 17 28 20V26ZM19 43V36L24 31 29 36V43Z', edge, 0)}
        </>
      )}
      {id === 'book' && (
        <>
          {p('M3 7 23 10 37 5 44 9 46 39 28 41 24 44 19 40 3 39Z', '#6a301b', 3)}
          {p('M4 4Q15 3 23 10 33 3 42 5L42 34Q31 32 23 39 16 33 5 34Z', bone)}
          <path
            d="M23 11V38M9 13 18 15M9 19 18 21M9 25 17 27M29 15 38 12M29 21 38 18M29 27 37 25"
            stroke="#7f4b23"
            strokeWidth="2.3"
          />
        </>
      )}
      {id === 'fire' && (
        <>
          {p(
            'M26 2Q17 9 18 24Q12 22 11 15Q-4 39 23 46Q46 43 41 17Q39 23 34 24Q36 10 26 2Z',
            '#cd4d1c',
            3,
          )}
          {p('M26 19Q27 28 18 33L16 29Q12 43 24 43Q36 39 26 19Z', '#ffdc69', 0)}
        </>
      )}
      {id === 'bolt' && p('M25 1 8 28 20 26 14 47 41 17 27 19 35 2Z', light, 3)}
      {id === 'gem' && (
        <>
          {p('M24 1 43 21 24 47 5 21Z', gold, 3)}
          {p('M24 8 36 21 24 39 12 21Z', '#a0271a')}
          {p('M24 10 23 22 13 21Z', '#f99657', 0)}
        </>
      )}
      {id === 'crown' && (
        <>
          {p('M7 33 2 10 14 20 24 5 34 20 46 10 40 34 38 41H10Z', gold, 3)}
          {p('M7 14 14 23 24 10 20 25 10 30Z', light, 0)}
          {p('M24 20 29 27 24 33 19 27Z', '#91271e')}
          {p('M8 34H40V39H8Z', light, 2)}
        </>
      )}
      {id === 'feather' && (
        <>
          {p('M6 44 16 28 14 11 24 18 22 9 40 2 38 17 31 24 36 25 18 31Z', bone)}
          <path d="M6 44 34 10" stroke={edge} strokeWidth="3" />
        </>
      )}
      {id === 'eye' && (
        <>
          {p('M3 24Q24 -3 45 24Q24 51 3 24Z', light)}
          <circle cx="24" cy="24" r="11" fill="#356263" stroke={edge} strokeWidth="3" />
          {p('M24 14 28 24 24 34 20 24Z', edge, 0)}
        </>
      )}
      {id === 'key' && (
        <>
          {p(
            'M18 22Q4 20 6 11Q11 -2 23 8Q31 14 24 19L43 37 36 45 31 39 35 36 30 32 26 35 22 31 25 27Z',
            gold,
          )}
          <circle cx="15" cy="13" r="4" fill={edge} />
        </>
      )}
      {id === 'cup' && (
        <>
          {p('M4 15H35L31 35Q18 49 8 35Z', bone)}
          {p('M34 17Q51 18 33 32Z', gold)}
          <path d="M15 12Q7 8 16 3M24 12Q17 8 24 2" stroke={steel} fill="none" strokeWidth="3" />
        </>
      )}
      {id === 'scroll' && (
        <>
          {p('M7 3H37Q44 4 43 11H36L37 42H8V34H11V10H4Z', bone)}
          {p('M5 34H35L38 44H8Z', gold)}
          {p('M17 14 31 12 30 16 16 18ZM17 21 29 19 28 23 17 25Z', '#6c4929', 0)}
        </>
      )}
      {id === 'star' && p('M24 2 30 16 46 18 34 29 38 44 24 36 10 44 14 29 2 18 18 16Z', light, 3)}
      {id === 'lock' && (
        <>
          <path d="M13 22V15C13 2 35 2 35 15V22" stroke={steel} strokeWidth="7" fill="none" />
          {p('M6 20H42V42H6Z', gold, 3)}
          {p('M24 24 28 29 26 32 28 38H20L22 32 20 29Z', edge, 0)}
        </>
      )}
    </svg>
  )
}

export function Sigil({ domain }: { domain: Domain }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className="sigil" viewBox="0 0 104 119" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" x2=".65" y1="0" y2="1">
          <stop stopColor="#ffe4a0" />
          <stop offset=".4" stopColor="#987337" />
          <stop offset=".58" stopColor="#58361c" />
          <stop offset=".8" stopColor="#daa858" />
          <stop offset="1" stopColor="#7d5329" />
        </linearGradient>
      </defs>
      <g strokeLinejoin="round" stroke="#160f09">
        <path
          d="M52 3Q65 14 96 13L90 67Q86 91 52 115Q20 96 13 68L7 13Q30 16 52 3Z"
          fill={`url(#${id})`}
          strokeWidth="5"
        />
        <path
          d="M52 11Q71 21 88 20L83 65Q78 88 52 105Q25 87 21 65L15 20Q34 21 52 11Z"
          fill={colors[domain]}
          strokeWidth="3"
        />
        <path
          d="M52 12 50 103Q23 82 23 67L16 22Q32 23 52 12Z"
          fill="#fff2bc"
          opacity=".1"
          stroke="none"
        />
        <path
          d="M52 16Q68 24 84 24L79 64Q76 85 52 100Q26 82 25 64L20 24Q35 24 52 16Z"
          stroke="#edc87b"
          fill="none"
          opacity=".5"
        />
        <g fill="#f9da95" strokeWidth="3">
          {domain === 'redis' &&
            [19, 9, -1].map((y) => (
              <path key={y} transform={`translate(0,${y})`} d="M25 44 53 31 80 43 80 48 52 61 25 48Z" />
            ))}
          {domain === 'mysql' && (
            <>
              {[57, 44, 31].map((y) => (
                <path key={y} transform={`translate(0,${y})`} d="M30 9V21Q52 36 74 21V9Z" />
              ))}
              <ellipse cx="52" cy="39" rx="22" ry="9" />
            </>
          )}
          {domain === 'jvm' && (
            <>
              <path d="M64 49Q87 46 74 61L62 65M29 49H68Q67 72 52 73H46Q32 70 29 49ZM26 73Q50 78 72 72Q49 91 26 73Z" />
              <path d="M48 46Q26 39 54 23Q48 32 52 34ZM56 47Q44 40 66 32Z" strokeWidth="1.4" />
            </>
          )}
          {domain === 'juc' && (
            <>
              <path
                d="M52 36 27 73 76 73ZM52 42 52 61 30 72 52 60 73 72"
                fill="none"
                stroke="#f7d798"
                strokeWidth="5"
              />
              {[
                [52, 36],
                [31, 72],
                [73, 72],
                [52, 59],
              ].map(([x, y]) => (
                <circle key={y + x} cx={x} cy={y} r={y === 59 ? 6 : 9} />
              ))}
            </>
          )}
        </g>
      </g>
    </svg>
  )
}

export function Flourish({ children }: { children?: React.ReactNode }) {
  return (
    <div className="flourish">
      <i />
      {children ?? <Art id="gem" size={24} />}
      <i />
    </div>
  )
}

export function ScrollBack() {
  return (
    <svg className="paperback" viewBox="0 0 660 460" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="roll" x2="0" y2="1">
          <stop stopColor="#93652f" />
          <stop offset=".26" stopColor="#f7dfa6" />
          <stop offset=".68" stopColor="#d7b479" />
          <stop offset="1" stopColor="#76441d" />
        </linearGradient>
        <linearGradient id="paper">
          <stop stopColor="#ac773f" />
          <stop offset=".08" stopColor="#dfc597" />
          <stop offset=".29" stopColor="#e6d7b9" />
          <stop offset=".75" stopColor="#ecdbb4" />
          <stop offset=".91" stopColor="#dec18f" />
          <stop offset="1" stopColor="#98632c" />
        </linearGradient>
        <g id="rod" stroke="#231407" strokeWidth="3">
          <path d="M3 9 16 1 644 3 657 12 646 21 15 21Z" fill="#7c4521" />
          <path d="M17 4Q338 -3 642 4L639 23Q327 17 19 24Z" fill="url(#roll)" />
          <path d="M15 1H29L31 26H12ZM627 1H645L646 26H629Z" fill="#a57632" />
          <path d="M12 9 30 7M629 10H645" stroke="#f9dc8e" strokeWidth="4" />
        </g>
      </defs>
      <path
        d="M24 12 634 10 643 55 641 121 636 129 642 133 637 226 643 312 639 396 645 430 633 450 24 451 18 396 22 289 16 276 23 233 19 167 24 161 17 154 21 69Z"
        fill="url(#paper)"
        stroke="#201107"
        strokeWidth="5"
      />
      <path
        d="M33 15 34 177 31 324 36 444 623 443 627 309 624 138 628 12M28 15 29 196 27 344 31 440M631 22 629 120 633 320 630 442"
        fill="none"
        stroke="#996432"
        strokeWidth="1.8"
      />
      <path
        d="M22 151 53 163 37 161 23 169ZM640 312 619 334 628 316 579 317 627 310ZM92 20 130 49 85 25 46 69 55 23ZM28 380 73 443 28 431Z"
        fill="#744422"
        opacity=".28"
      />
      <use href="#rod" />
      <use href="#rod" transform="translate(0 460) scale(1 -1)" />
    </svg>
  )
}
