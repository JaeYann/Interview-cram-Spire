import { memo } from 'react'
import { PixelStrip } from './PixelStrip'

// Keep each flame outside the shared SVG definition so the four fires flicker independently.
function Torch({ transform, offset }: { transform: string; offset: number }) {
  return (
    <g transform={transform}>
      <use href="#torch" />
      <g opacity=".86">
        <PixelStrip
          name="torch"
          x={-90}
          y={-266}
          width={184}
          height={264}
          duration={2000}
          delay={offset}
          loop
        />
      </g>
    </g>
  )
}

function masonry() {
  let seed = 17
  const rand = () => (seed = (seed * 48271) % 2147483647) / 2147483647
  const rows = []
  for (let i = 0; i < 14; i++) {
    let x = -170
    while (x < 1600) {
      const w = Math.round(68 + rand() * 103),
        y = i * 53
      rows.push(
        <g key={i + '-' + x} transform={`translate(${x} ${y})`}>
          <path
            d={`M1 5 8 0 ${w - 12} 1 ${w - 2} 6 ${w - 4} 45 ${w - 10} 51 6 50 0 46Z`}
            fill={['#322a22', '#403328', '#372e24', '#2b251e', '#483627'][Math.floor(rand() * 5)]}
            stroke="#17110d"
            strokeWidth="2"
          />
          <path d={`M1 5 10 1 ${w - 10} 2 ${w - 16} 6 15 5 3 17Z`} fill="#d5995c" opacity=".14" />
          <path
            d={`M4 36 14 44 ${w - 13} 44 ${w - 3} 22 ${w - 4} 46 ${w - 10} 50 8 49Z`}
            fill="#120f0c"
            opacity=".53"
          />
          {rand() > 0.5 && (
            <path d="M40 1 51 12 47 13 62 26 43 15 45 11 33 1Z" fill="#17130f" opacity=".65" />
          )}
        </g>,
      )
      x += w
    }
  }
  return rows
}

function floorStones() {
  const rows = []
  let seed = 333
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let i = 0, y = 0; y < 480; i++) {
    const h = 12 + 9 * i
    let x = -180
    while (x < 1690) {
      const w = Math.floor(70 + rand() * 100 + 17 * i)
      const dx = Math.round((x - 800) * (h / 640))
      rows.push(
        <g key={i + 's' + x} transform={`translate(${x} ${y})`}>
          <path
            d={`M0 0 ${w - 5} 1 ${w + dx - 2} ${h - 5} ${w + dx - 13} ${h - 1} ${dx + 3} ${h - 3}Z`}
            fill={['#3e3023', '#3d352a', '#44362a', '#32291f', '#574430'][Math.floor(rand() * 5)]}
            stroke="#120e0b"
            strokeWidth="2"
          />
          <path d={`M2 1H${w - 8}L${w - 26} 3 17 4Z`} fill="#bc884c" opacity=".48" />
          <path
            d={`M${w / 2} ${h - 3}l-18 -7 -22 3 20 -6 -13 -4 30 5 -7 2Z`}
            fill="#18110c"
            opacity=".72"
          />
        </g>,
      )
      x += w
    }
    y += h
  }
  return rows
}

export const Dungeon = memo(function Dungeon({ battle = false }: { battle?: boolean }) {
  const ground = battle ? 498 : 688
  return (
    <div className="dungeon" aria-hidden="true">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id="firelight" cy=".65" r=".63">
            <stop stopColor="#ffc461" />
            <stop offset=".35" stopColor="#ba6326" />
            <stop offset=".75" stopColor="#703215" stopOpacity=".33" />
            <stop offset="1" stopColor="#411b10" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="fall" x2="0" y2="1">
            <stop stopColor="#161210" />
            <stop offset="1" stopColor="#261f1b" />
          </linearGradient>
          <linearGradient id="cutStone">
            <stop stopColor="#14120f" />
            <stop offset=".6" stopColor="#332921" />
            <stop offset="1" stopColor="#5e452e" />
          </linearGradient>
          <linearGradient id="felt" x2=".85" y2=".4">
            <stop stopColor="#320d0c" />
            <stop offset=".38" stopColor="#7b241b" />
            <stop offset=".58" stopColor="#4d1711" />
            <stop offset="1" stopColor="#8c2b1f" />
          </linearGradient>
          <g id="iron-chain" strokeWidth="4" stroke="#0f0c09" fill="none">
            {Array.from({ length: 16 }, (_, i) => (
              <g
                key={i}
                transform={`translate(${i * 19} ${-Math.pow(i - 7.5, 2) * 1.57}) rotate(${(7.5 - i) * 8})`}
              >
                <rect x="-13" y="-5" width="26" height="10" rx="5" />
                <path d="M-9 -7H4" stroke="#64432a" strokeWidth="1.5" />
              </g>
            ))}
          </g>
          <g id="d-banner" stroke="#150e08" strokeLinejoin="round">
            <path
              d="M-70 -120H70L68 75 63 110 61 90 57 118 59 135 44 132 36 167 29 151 22 188 5 196 0 210 -8 193 -14 196 -28 159 -39 164 -50 128 -54 142 -63 114Z"
              fill="url(#felt)"
              strokeWidth="6"
            />
            <path
              d="M-58 -20 -51 105 -13 156 0 181 18 146 53 107 60 -32M-52 -42 -44 101 1 160 45 101 53 -28"
              stroke="#b07a40"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M0 4 -26 60 -17 53 -17 92 -32 107H32L17 92V53L26 60ZM0 57 6 75 0 84 -6 75Z"
              fill="#c39550"
              fillRule="evenodd"
              strokeWidth="3"
            />
            <path d="M-40 50 -40 84 -24 100 -31 79V55ZM40 50V84L24 100 31 79V55Z" fill="#b3884b" />
            <path
              d="M-37 -20 -24 72 -31 148 -42 32ZM24 -32 18 31 36 155 42 65Z"
              fill="#190e08"
              opacity=".21"
              stroke="none"
            />
          </g>
          <g id="torch">
            <ellipse rx="215" ry="235" cy="-50" fill="url(#firelight)" opacity=".67" />
            <path
              d="M-24 5 -10 28 -6 102 0 118 8 105 13 29 25 4Z"
              fill="#140e0b"
              stroke="#0f0b06"
              strokeWidth="5"
            />
            <path d="M-18 6 0 13 20 5 8 26 1 85 -4 28Z" fill="#804022" />
            <path
              className="flame"
              d="M-18 4Q-48 -28 -23 -54L-22 -31Q-2 -52 -13 -83Q2 -77 6 -60Q16 -64 12 -93Q41 -49 21 -41Q33 -42 32 -52Q46 -20 17 6Z"
              fill="#e16b24"
              stroke="#6d2b11"
              strokeWidth="2"
            />
            <path
              className="flame small"
              d="M-16 5Q-23 -13 -16 -32L-11 -21Q3 -39 1 -67Q21 -47 12 -23L23 -33Q23 0 9 7Z"
              fill="#ffca54"
            />
            <path d="M-6 6Q-16 -6 2 -31L6 -14 13 -20 8 7Z" fill="#fff2a5" />
            <path
              d="M-31 0 -25 16H25L31 0ZM-18 25 -14 32H13L18 25ZM-12 70 -9 78H8L11 70Z"
              fill="#49311c"
              stroke="#100b07"
              strokeWidth="4"
            />
            <path d="M-24 3H28L2 7H-21Z" fill="#ef9e45" />
          </g>
          <g id="wing">
            <path
              d="M-4 720V-8H920Q391 67 375 359L367 717H308V389Q304 247 203 216Q114 246 108 392L104 720Z"
              fill="#130f0b"
              stroke="#120e0c"
              strokeWidth="13"
            />
            <path
              d="M0 690V-5H819C586 58 430 126 368 275Q312 173 210 130Q73 189 55 383V700Z"
              fill="url(#cutStone)"
              stroke="#110d08"
              strokeWidth="10"
            />
            {[0, 1, 2].map((i) => (
              <path
                key={i}
                d={`M${45 + 21 * i} 664V365Q${40 + 30 * i} ${220 + 32 * i} 208 ${111 + 45 * i}Q${340 - 19 * i} ${191 + 32 * i} ${381 - 30 * i} 310`}
                stroke="#100d09"
                strokeWidth="13"
                fill="none"
              />
            ))}
            <path
              d="M35 694V354Q45 198 204 125L204 161Q98 216 78 357V694ZM217 125Q341 186 374 277L362 303Q316 209 217 163Z"
              fill="#5b4330"
              stroke="#140e0a"
              strokeWidth="6"
            />
            <path
              d="M42 362 76 358M57 286 91 300M86 226 116 248M131 175 157 202M250 153 232 172M309 197 287 215M354 248 330 249"
              stroke="#1b130d"
              strokeWidth="6"
            />
            <path
              d="M455 720V350Q449 97 845 -12H674Q367 66 360 266V720Z"
              fill="url(#cutStone)"
              stroke="#100c08"
              strokeWidth="9"
            />
            <path
              d="M400 323Q402 114 713 9M461 334Q462 152 674 55"
              stroke="#795334"
              strokeWidth="6"
              fill="none"
            />
            <path
              d="M389 90 477 165M473 38 530 112M569 -12 593 67M347 192 442 222"
              stroke="#18120e"
              strokeWidth="9"
            />
            {[0, 378].map((x) => (
              <g key={x} transform={`translate(${x},0)`} stroke="#130f0a" strokeWidth="5">
                {Array.from({ length: 7 }, (_, i) => (
                  <path
                    key={i}
                    d="M-28 0H65L76 8 71 64 62 73H-32L-40 63 -38 9Z"
                    transform={`translate(0 ${256 + i * 73})`}
                    fill="url(#cutStone)"
                  />
                ))}
                <path
                  d="M-47 240H91L73 272H-38ZM-55 219H97V240H-55ZM-32 337H76V356H-32ZM-52 635H85L92 663H-55Z"
                  fill="#392c20"
                />
                <path
                  d="M58 277H72V330L64 322ZM52 362H70V389L62 409ZM53 414 70 412V483H57Z"
                  fill="#875735"
                  stroke="none"
                />
              </g>
            ))}
            <use href="#iron-chain" transform="translate(57 169) rotate(-9) scale(1.18)" />
            <use href="#d-banner" transform="translate(392 -10) scale(1.11)" />
            <ellipse cx="220" cy="516" rx="322" ry="396" fill="url(#firelight)" opacity=".86" />
          </g>
        </defs>
        <rect width="1600" height="900" fill="url(#fall)" />
        <g className="architecture" transform={`scale(1,${ground / 688})`}>
          <g opacity=".6">{masonry()}</g>
          <path
            d="M552 678V379Q550 190 800 65Q1050 185 1048 370V678"
            fill="#181410"
            stroke="#130d07"
            strokeWidth="18"
          />
          <path
            d="M584 675V400Q585 222 800 101Q1016 222 1016 400V675"
            stroke="#483423"
            strokeWidth="12"
            fill="none"
          />
          <ellipse cx="803" cy="466" rx="700" ry="359" fill="url(#firelight)" opacity=".36" />
          {[false, true].map((mirrored) => (
            <g key={String(mirrored)} transform={mirrored ? 'translate(1600) scale(-1 1)' : undefined}>
              <use href="#wing" />
              <Torch transform="translate(73 340) scale(.96)" offset={mirrored ? -1170 : -240} />
              <Torch transform="translate(452 351) scale(.72)" offset={mirrored ? -1740 : -710} />
            </g>
          ))}
          <path
            d="M0 692V619L22 608 57 627 89 626 133 657 202 679 259 672 339 683 516 658 567 672 596 679 762 667 982 679 1099 655 1136 660 1177 644 1207 660 1408 674 1484 648 1562 639 1600 599V692Z"
            fill="#110e0a"
          />
        </g>
        <g className="flagstones" transform={`translate(0 ${ground - 4})`}>
          <rect width="1600" height="480" fill="#1a120d" />
          {floorStones()}
          {[260, 1340].map((x) => (
            <ellipse key={x} cx={x} cy="-58" rx="458" ry="178" fill="url(#firelight)" opacity=".38" />
          ))}
        </g>
      </svg>
      <div className="grain" />
      <div className="vignette" />
      {Array.from({ length: 18 }, (_, i) => (
        <i
          className="cinder"
          key={i}
          style={{
            left: ((i * 41) % 100) + '%',
            top: 20 + ((i * 29) % 69) + '%',
            animationDelay: -(i % 13) * 0.59 + 's',
            animationDuration: 4 + (i % 5) + 's',
          }}
        />
      ))}
    </div>
  )
})
