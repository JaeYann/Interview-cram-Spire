import { useId, type ReactNode } from 'react'
import type { CardId } from '../types/game'

type Scene = 'ember' | 'crags' | 'arcane' | 'grove'
type Palette = [sky: string, middle: string, glow: string, light: string, scene: Scene]

const palette: Record<CardId, Palette> = {
  confident_answer: ['#211916', '#8b4532', '#e49847', '#fff2ad', 'crags'],
  deep_breath: ['#251d1a', '#3e5349', '#759f8b', '#e3faca', 'crags'],
  bloom_filter: ['#1d1714', '#3a4534', '#988846', '#fce390', 'grove'],
  read_source_hint: ['#191311', '#613e31', '#b67346', '#fbd888', 'arcane'],
  steer_topic: ['#201916', '#2f3f37', '#567465', '#b6f9d9', 'crags'],
  circuit_breaker: ['#1a1412', '#762426', '#dd6028', '#fbda7a', 'ember'],
  mvcc_snapshot: ['#191813', '#2f4944', '#658d7d', '#efe4ad', 'arcane'],
  minor_gc: ['#1e1714', '#65322d', '#c87b3b', '#f9c773', 'grove'],
  threadlocal_isolate: ['#21120c', '#593821', '#936742', '#ecc588', 'arcane'],
  index_pushdown: ['#1c1913', '#453b2b', '#836341', '#c9c499', 'ember'],
  aof_rewrite: ['#1c1613', '#7d3537', '#ce6f3b', '#fad172', 'ember'],
  rbtree_balance: ['#1c1613', '#5d3235', '#c25f40', '#f7bd5c', 'crags'],
  reverse_interview: ['#261d1a', '#33453c', '#638675', '#fce19d', 'grove'],
  all_in_gamble: ['#1c1513', '#892527', '#dd5d2e', '#f9cd68', 'ember'],
  knowledge_gap_curse: ['#1b120e', '#3e221c', '#874033', '#da6942', 'grove'],
}

const ink = '#160f0c'
const pearl = '#fff5d4'

function Mirror({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <g transform="translate(180 0) scale(-1 1)">{children}</g>
    </>
  )
}

function Flare({ x, y, r = 1, color = pearl }: { x: number; y: number; r?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r})`} fill={color} stroke="none">
      <path d="M0-10Q.85-1 7 0Q1 1 0 10Q-1 1-7 0Q-.85-1 0-10" />
      <path opacity=".6" d="M-4-5L-.3-1L4-5L1 0L4 5L0 1L-4 5L-1 0Z" />
    </g>
  )
}

function Landscape({ colors }: { colors: Palette }) {
  const [shadow, middle, glow, light, scene] = colors
  return (
    <>
      {scene === 'crags' && (
        <>
          <path
            fill={light}
            opacity=".24"
            d="M-2 25L21 28 15 26 53 31 44 30 88 35Q24 32 0 36ZM180 9L125 22 144 20 95 29 188 18ZM-3 47L55 41 18 48 85 45 13 54Z"
          />
          <path
            fill={middle}
            d="M0 32L13 42 18 39 34 51 43 48 52 53 62 49 72 63 87 57 99 62 113 53 120 54 140 37 145 39 149 34 166 45 182 27V92H0Z"
          />
          <path
            fill={glow}
            opacity=".72"
            d="M14 44L18 39 34 51 26 48 28 51 19 44ZM130 46L140 37 144 39 149 34 143 47 144 42 135 50 140 41ZM48 56L62 49 54 61 57 54ZM160 51L183 26 176 47 177 38Z"
          />
          <path
            fill={shadow}
            opacity=".88"
            d="M-5 33L11 48 15 46 23 57 35 61 32 57 56 70 65 69 83 83 116 68 121 69 145 55 154 57 161 52 166 52 180 40V91H0Z"
          />
          <path
            fill={light}
            opacity=".36"
            d="M0 59Q32 64 72 59L34 65 51 65 0 73ZM180 48L138 64 151 62 108 74 139 69 131 71 180 60Z"
          />
          <path
            fill={ink}
            d="M0 61L11 64 9 68 24 71 28 75 39 75 56 91H0ZM180 67L165 72 168 73 150 76 136 86 122 90H180Z"
          />
        </>
      )}
      {scene === 'grove' && (
        <>
          <path
            fill={middle}
            opacity=".84"
            d="M24-5L38 16 34 33 40 57 39 85H27L33 57 24 39 29 18 14-3ZM42-1L44 14 56 34 51 15 50 0ZM152-3L148 25 128 38 145 31 132 71 151 67 154 26 164-2ZM119-2L113 18 124 36 118 15 124-2Z"
          />
          <path
            fill={shadow}
            d="M-1 0H18L15 18 27 49 18 44 15 30 8 60 28 80 2 81ZM180 0H162L167 17 162 32 144 52 166 37 164 63 153 83 180 78Z"
          />
          <path
            fill={ink}
            d="M0 31Q9 37 17 60Q12 43 26 29Q20 46 32 61L42 65 31 53Q44 56 59 73L89 90H0ZM180 41Q163 53 159 73Q161 60 150 45Q154 64 136 71L140 59Q124 65 111 90H180Z"
          />
          <path
            fill={glow}
            opacity=".44"
            d="M15 68Q19 66 31 72L22 69 33 67ZM148 71Q151 63 149 56L153 65ZM173 41L165 48 160 60Z"
          />
        </>
      )}
      {scene === 'ember' && (
        <>
          <path
            fill={middle}
            d="M0 55Q25 34 14 17Q38 36 26 48Q53 38 34 6Q60 19 54 45L90 69Q137 49 150 0L147 38Q169 31 169 9L170 38 180 23V90H0Z"
          />
          <path
            fill={glow}
            d="M10 80Q33 62 24 43Q34 52 33 62Q63 51 57 27Q68 47 65 70H114Q142 52 138 25Q154 44 142 61L174 39Q169 58 158 81Z"
          />
          <path
            fill={light}
            opacity=".38"
            d="M8 4L71 42 31 8 78 38 74 16 92 38 119 -4 105 34 146 8 115 40 176 22 116 54 175 73 106 61 101 90 79 90 66 56 0 72 59 50Z"
          />
          <path
            fill={ink}
            d="M0 41L8 57 5 45 25 67 39 69 44 76 76 91H0ZM180 44L175 60 168 55 154 72 157 65 143 73 141 78 116 91H180Z"
          />
        </>
      )}
      {scene === 'arcane' && (
        <>
          <g stroke={light} opacity=".32" fill="none">
            <ellipse cx="90" cy="43" rx="67" ry="54" transform="rotate(-15 90 43)" />
            <ellipse
              cx="90"
              cy="43"
              rx="65"
              ry="52"
              transform="rotate(-15 90 43)"
              strokeWidth="2"
              strokeDasharray="1 5"
            />
            <circle cx="90" cy="43" r="42" />
          </g>
          <path
            fill={shadow}
            opacity=".68"
            d="M0 66Q15 41 41 63Q22 44 55 44Q20 34 0 57ZM184 63Q169 52 146 62Q168 38 142 31Q162 28 170 44Q174 26 180 31V92H0V86Q39 63 66 79L108 77Z"
          />
          <path
            fill={light}
            opacity=".28"
            d="M0 74Q15 46 41 61Q14 51 0 78ZM127 72Q144 60 166 62Q150 58 165 49Q143 59 127 72Z"
          />
        </>
      )}
      {Array.from({ length: 48 }, (_, i) => {
        const x = (i * 31 + i * i * 13) % 181
        const y = (i * i * 7 + i * 13 + 5) % 89
        return (
          <path
            key={i}
            fill={i % 3 ? light : pearl}
            opacity={0.25 + (i % 6) / 10}
            transform={`translate(${x} ${y}) rotate(${(i * 23) % 100}) scale(${0.22 + (i % 7) * 0.12})`}
            d="M-1 1L0-3 1 0 0 2Z"
          />
        )
      })}
    </>
  )
}

type Paints = { gold: string; steel: string; page: string; halo: string; gem: string }

function Subject({ id, paints }: { id: CardId; paints: Paints }) {
  const { gold, steel, page, halo, gem } = paints
  switch (id) {
    case 'confident_answer':
      return (
        <>
          <circle cx="99" cy="40" r="35" fill="#f8c16a" stroke="#fef0a0" strokeWidth="1" />
          <circle cx="99" cy="40" r="31" fill="#fde4a2" stroke="none" />
          <path
            fill="#883535"
            d="M99 52Q111 24 158 3L147 15 167 7Q160 18 148 22L166 18Q153 29 139 32L152 31 124 43Z"
          />
          <path fill="#dd843e" stroke="none" d="M104 50Q127 25 152 15L135 28 150 22 129 34 141 30Z" />
          <path fill="#7b282a" d="M90 56Q51 56 10 83L37 76 26 85 64 72 48 85 84 67 104 56Z" />
          <path fill="#d85c2e" stroke="none" d="M82 59Q60 59 28 77L67 65 47 76Z" />
          <path
            fill="#d97c34"
            d="M66 61Q86 53 95 38Q105 23 131 32L140 37 123 44Q117 65 89 65L72 72 76 65 60 69Z"
          />
          <path fill="#f9ca63" stroke="none" d="M81 60L94 57 111 41 124 40 113 48 113 45 98 60 100 56Z" />
          <path
            fill={pearl}
            strokeWidth="1.1"
            d="M89 44L101 28 99 22 110 26Q128 23 134 34L128 39 120 40 113 46 114 40 98 52 102 45 84 54Z"
          />
          <path fill="#d16d30" d="M129 34Q145 34 141 47L137 42 124 41Z" />
          <path fill={ink} stroke="none" d="M112 28L130 35 120 36Z" />
          <circle cx="122" cy="33" r="1.6" stroke="none" fill="#c84223" />
          <path
            fill="#aa4029"
            d="M99 48Q91 17 64 13L16 2Q19 12 43 19L12 13Q18 22 40 28L17 24Q25 35 54 39L29 37Q39 49 68 49L51 51Q59 58 78 57L72 62Q94 62 99 48Z"
          />
          <path
            fill="#f39d3a"
            stroke="none"
            d="M24 7L63 16Q90 20 96 46L79 33 88 46 74 39 81 50 63 45 72 47 41 42 67 40 30 30 65 35 24 18 62 28Z"
          />
          <path
            fill="#fef0a4"
            stroke="none"
            d="M22 4L70 15Q92 20 97 41L85 28 90 37 68 24 77 33 50 19 67 24Z"
          />
          <path
            fill="none"
            stroke="#6c3335"
            strokeWidth="1.35"
            d="M38 18L70 30 68 27 82 36M43 27L64 34 60 31 74 39M45 37L69 42 63 39 78 45M55 48L76 50 73 47 86 49"
          />
          <path
            fill="#fff3b4"
            stroke="none"
            d="M6 51L36 52 13 54ZM26 65L66 56 50 62ZM130 64L174 46 138 65Z"
          />
          <Flare x={108} y={21} r={0.95} />
          <Flare x={47} y={15} r={0.6} />
        </>
      )
    case 'deep_breath':
      return (
        <>
          <circle cx="90" cy="39" r="34" fill="#d4f9c2" stroke="#9ad1b7" strokeWidth="2" />
          <circle cx="90" cy="39" r="29" fill="none" stroke="#8bbda5" strokeWidth="1" />
          <path fill="#394c43" d="M28 90L42 76 57 73 63 69 78 71 88 67 118 69 142 78 148 91Z" />
          <path fill="#201916" stroke="none" d="M34 90L46 79 78 76 70 85 96 78 132 80 145 90Z" />
          <path fill="#602c2e" d="M71 36Q43 36 29 19Q56 27 69 21L86 26 79 41Z" />
          <path fill="#de7b36" stroke="none" d="M37 23Q60 30 71 23L80 28Q63 37 37 23Z" />
          <path
            fill="#2e231f"
            d="M76 33L62 41 65 50Q36 60 56 72L80 74 90 71 111 74Q145 68 115 54L118 41 103 34Z"
          />
          <path
            fill="#735257"
            stroke="none"
            d="M55 62Q62 54 76 57L99 67 71 62 63 64 77 68Q56 69 55 62ZM103 58Q119 52 125 62L113 60 99 66Z"
          />
          <path
            fill="#ce642e"
            d="M78 31L65 36 58 48 61 56 75 51 73 60 94 67 111 59 107 50 124 56 120 39 104 31Z"
          />
          <path
            fill="#f7bb55"
            stroke="none"
            d="M65 42L75 34 94 48 109 36 110 42 94 56 93 63 78 56 93 59 74 42 63 50Z"
          />
          <path
            fill="#7d292b"
            stroke="none"
            d="M72 40L92 56 108 41 105 50 99 53 106 51 105 57 94 62 77 50Z"
          />
          <path fill="#32433a" d="M73 33Q74 15 91 10Q106 15 108 33L93 43 84 39Z" />
          <path fill="#547163" stroke="none" d="M76 29Q77 18 91 12L85 18 95 17 82 23Z" />
          <path fill={ink} stroke="#e59a43" strokeWidth="1.6" d="M77 32Q92 9 104 32L92 41Z" />
          <path fill="none" stroke="#b2f2d4" strokeWidth="1.7" d="M84 30L88 32M94 32L98 30" />
          <Mirror>
            <path fill="#d1905c" strokeWidth="1.7" d="M72 50L81 48 86 42 89 41 88 52 81 57 74 57Z" />
            <path fill="#f5ad48" strokeWidth="1.6" d="M63 52L75 48 80 57 69 62 62 60Z" />
          </Mirror>
          <path
            fill="#bafede"
            stroke="none"
            d="M2 44Q28 26 66 42Q15 32 26 51Q40 69 136 55Q189 47 146 32Q203 44 153 57Q61 77 24 55Q12 43 30 39Q10 39 2 44ZM33 76Q44 68 80 72Q175 79 165 54Q186 83 81 76Q44 72 33 76Z"
          />
          <Flare x={90} y={46} r={1.15} />
          <Flare x={144} y={31} r={0.8} />
        </>
      )
    case 'bloom_filter':
      return (
        <>
          <Mirror>
            <path fill="#35473e" d="M91 83Q40 88 15 45Q34 45 49 57L42 46Q72 48 91 83Z" />
            <path fill="#7d8d46" stroke="none" d="M79 76L22 49 45 54 49 64 56 62 50 51 70 67 65 67Z" />
            <path fill="#281f1b" d="M91 79Q63 61 25 76Q43 76 55 86L69 84 64 87Q85 86 91 79Z" />
            <path fill="#962324" d="M90 69Q52 63 47 13Q83 24 90 69Z" />
            <path fill="#db4d3c" stroke="none" d="M51 18Q64 23 72 37L62 29 67 46Z" />
            <path fill="#b42c2d" d="M82 70Q44 65 37 31Q71 36 82 70Z" />
            <path fill="#f07f50" stroke="none" d="M40 34L51 39 68 49 56 45 70 61Q49 53 40 34Z" />
          </Mirror>
          <path fill="#bc2020" d="M90 4Q121 33 90 66Q59 33 90 4Z" />
          <path fill="#ed643a" stroke="none" d="M90 8Q76 29 87 41L89 18 93 39 98 30Z" />
          <Mirror>
            <path fill="#e84b3a" d="M89 58Q65 49 69 15Q88 28 89 58Z" />
            <path fill="#f7ba69" stroke="none" d="M71 19L82 33 80 33 84 44Q74 36 71 19Z" />
          </Mirror>
          <ellipse cx="90" cy="51" rx="18" ry="10" fill="#f29526" />
          {[-50, -31, -13, 6, 25, 45].map((r, i) => (
            <g key={r} transform={`rotate(${r} 90 55)`}>
              <path stroke="#f4b845" d={`M90 55L90 ${31 + (i % 2) * 5}`} />
              <ellipse
                cx="90"
                cy={30 + (i % 2) * 5}
                rx="2.6"
                ry="4.6"
                fill="#fdee90"
                stroke="#df772e"
                strokeWidth="1.2"
              />
            </g>
          ))}
          <Mirror>
            <path fill="#901e1f" d="M90 60Q61 44 36 50Q51 61 53 68Q71 82 90 73Z" />
            <path fill="#dd4239" stroke="none" d="M42 51Q65 51 84 62L75 61 83 67 56 64Z" />
            <path fill="#f49c60" stroke="none" d="M40 51Q65 48 79 58Q61 54 49 56Z" />
          </Mirror>
          <path fill="#c42d2e" d="M90 49Q101 58 117 57Q112 76 89 79Q67 76 63 57Q78 58 90 49Z" />
          <path
            fill="#ef7142"
            stroke="none"
            d="M67 59L90 51 111 59 101 69 105 61 92 73 90 58 86 68 78 60 78 66Z"
          />
          <path fill="#fad176" stroke="none" d="M65 58Q80 57 90 49Q99 55 114 58L98 58 90 54 80 59Z" />
          <Flare x={90} y={41} r={1.35} />
          <Flare x={49} y={19} r={0.76} />
          <Flare x={131} y={33} r={0.9} />
        </>
      )
    case 'read_source_hint':
      return (
        <>
          <ellipse cx="89" cy="41" rx="69" ry="51" fill={halo} stroke="none" />
          <path fill="#602c2e" d="M19 39L85 42 99 43 160 36 153 74 104 80 98 85 82 85 76 79 26 74Z" />
          <path fill={gold} d="M24 42L89 48 155 40 149 71 109 74 92 81 70 76 30 71Z" />
          <Mirror>
            <path fill="#b1784c" d="M91 77Q76 69 35 68L24 34 82 41 92 49Z" />
            <path fill={page} d="M90 73Q68 58 36 63L24 28Q63 22 90 43Z" />
            <path
              fill="#a66b3e"
              stroke="none"
              d="M91 73Q68 59 35 64L32 53 36 56 35 50 40 59Q70 53 87 68L77 39 89 44Z"
            />
            <path fill="#fff3be" stroke="none" d="M28 30Q63 24 86 42Q64 33 45 35L53 32 38 32 40 39Z" />
            <path
              fill="none"
              stroke="#8f4837"
              strokeWidth="1.6"
              d="M41 39Q58 37 72 43M44 44L53 44M58 45Q65 46 74 49M47 50Q57 48 70 53M74 54L78 56"
            />
            <path fill={gold} strokeWidth="1.5" d="M22 56L30 59 33 66 48 70 49 75 25 74Z" />
            <path fill="none" stroke="#6d3336" strokeWidth="1" d="M36 66Q69 64 84 72" />
          </Mirror>
          <path fill="#bd3730" strokeWidth="1.4" d="M55 61L62 61 69 87 60 82 54 86Z" />
          <path
            fill="#e38b28"
            stroke="#9f482a"
            strokeWidth="1.4"
            d="M90 59Q65 42 79 23Q77 30 84 33Q80 19 97 5Q92 24 104 27L105 17Q118 41 90 59Z"
          />
          <path
            fill="#fdef89"
            stroke="none"
            d="M91 54Q74 41 83 35L87 41 93 16Q97 32 103 35L105 28Q109 44 91 54Z"
          />
          <Flare x={92} y={38} r={1.66} />
          <Flare x={56} y={20} r={0.65} />
          <Flare x={126} y={28} r={0.9} />
        </>
      )
    case 'steer_topic':
      return (
        <>
          <path
            fill="none"
            stroke={ink}
            strokeWidth="7"
            d="M-5 50Q39 87 58 55M112 24Q131 -3 153 16Q166 31 190 17"
          />
          <path
            fill="none"
            stroke="#c37e48"
            strokeDasharray="2 3"
            strokeWidth="3"
            d="M-5 50Q39 87 58 55M112 24Q131 -3 153 16Q166 31 190 17"
          />
          <g transform="translate(89 45) rotate(26) scale(1.13 .94)">
            <circle cy="-39" r="9" fill={gold} />
            <circle cy="-39" r="5" fill="#455d51" />
            <circle cy="5" r="37" fill="#6e3a3a" />
            <circle r="37" fill={gold} />
            <circle r="32" fill="#3f3337" stroke="#633421" strokeWidth="1" />
            <circle r="28" fill="#25312b" stroke={gold} strokeWidth="3" />
            <path
              fill="#4d685b"
              stroke="none"
              d="M-26-4Q-22-23 3-25L-14-9 19-16-2 5 8 1-15 20Q-29 12-26-4Z"
            />
            {Array.from({ length: 8 }, (_, i) => (
              <g key={i} transform={`rotate(${i * 45})`}>
                <path fill={gold} strokeWidth=".9" d="M0-24L5-5 0 0-5-5Z" />
                <path fill="#71473c" stroke="none" d="M0-23L4-6 0 0Z" />
                <circle cy="-34.5" r="1.4" fill={pearl} strokeWidth=".6" />
                <path stroke="#fad283" strokeWidth="1" d="M-6-25L-5-22M-11-23L-10-21M-15-21L-14-19" />
              </g>
            ))}
            <path fill={steel} d="M-7 0L0 33 7 0Z" />
            <path fill="#db442d" d="M-7 0L0-34 7 0Z" />
            <path fill="#f8bd70" stroke="none" d="M-5 0L0-29 0 0Z" />
            <circle r="5.5" fill={gold} strokeWidth="1.5" />
            <circle r="2" fill="#608272" strokeWidth=".9" />
          </g>
          <Flare x={67} y={15} r={0.81} />
          <Flare x={121} y={64} r={0.63} />
        </>
      )
    case 'circuit_breaker':
      return (
        <>
          <path
            fill="#fadf5c"
            stroke="none"
            d="M30 15L80 33 74 7 91 32 136 0 107 37 174 36 106 52 145 83 99 58 91 84 84 57 46 86 64 54 6 53 66 41Z"
          />
          <g transform="rotate(-19 90 45)">
            {[0, 180].map((r) => (
              <g transform={`rotate(${r} 90 45)`} key={r}>
                <path fill={steel} d="M-3 25H23C55 26 54 64 25 65H-8V53H20C33 53 33 37 20 37H-3Z" />
                <path fill="#2d231f" stroke="none" d="M-4 57L22 56Q42 54 38 36Q46 61 22 62H-4Z" />
                <path
                  fill={steel}
                  d="M79 38L73 41 69 36 62 39 49 38Q38 39 40 46L36 43 28 45C27 33 36 25 48 25H70L68 29 75 27Z"
                />
                <path fill="#412921" stroke="none" d="M35 39Q38 29 54 29L65 31 69 34H46Q39 34 35 39Z" />
                <path fill={steel} d="M14 40L51 40 57 46 50 51 14 50 10 45Z" />
                <path fill="#fff0cb" stroke="none" d="M16 42H48L44 45H19Z" />
                <path
                  fill={steel}
                  d="M28 52L41 52Q42 55 51 54L70 54 67 50 80 51 75 56 79 61 71 65H45Q32 65 28 52Z"
                />
                <path
                  fill="#ed7632"
                  stroke="none"
                  d="M67 26L74 26 83 36 78 36 85 47 73 38 69 40ZM67 51L79 49 78 56 85 56 74 64 69 62 74 57Z"
                />
                <path
                  fill={pearl}
                  stroke="none"
                  d="M70 27L78 28 82 35 76 32 80 39 75 35ZM74 54L82 53 77 59Z"
                />
              </g>
            ))}
          </g>
          <path
            fill={pearl}
            stroke="none"
            d="M58 21L88 36 85 16 93 34 116 14 96 43 125 53 97 51 108 70 89 55 72 81 81 52 57 55 80 45Z"
          />
          <path
            fill="#c1512d"
            strokeWidth="1"
            d="M54 5L67 11 62 17ZM113 76L122 72 129 82ZM127 50L140 54 128 56ZM42 27L52 26 59 32Z"
          />
        </>
      )
    case 'mvcc_snapshot':
      return (
        <>
          {[26, 154, 90].map((x) => (
            <g
              key={x}
              transform={`translate(${x} 45) scale(${x === 90 ? 1 : 0.69}) rotate(-14) translate(-90 -45)`}
              opacity={x === 90 ? 1 : 0.32}
            >
              <path fill={steel} d="M59 15L68 15 66 74H59ZM112 17L120 16 121 74 114 76Z" />
              {[0, 180].map((r) => (
                <g key={r} transform={`rotate(${r} 90 45)`}>
                  <path fill="#2c3a33" d="M68 16Q65 35 86 44L86 46H94L94 44Q115 34 112 16Z" />
                  <path
                    fill="#8abca4"
                    stroke="none"
                    d="M71 18L108 18Q114 37 91 43L98 38 79 34 89 37Q73 35 71 18Z"
                  />
                  <path fill="#fde7ae" stroke="none" d="M73 19L77 20Q76 30 84 34Q74 31 73 19Z" />
                  <path fill={gold} d="M53 11L62 6H118L127 11 124 18H56Z" />
                  <path fill="#55373a" stroke="none" d="M57 12H123L121 15H60Z" />
                  <path
                    fill={steel}
                    strokeWidth="1.5"
                    d="M57 17L64 14 71 17 67 26 60 25ZM109 17L116 14 123 17 120 25 113 26Z"
                  />
                  <path fill={gem} strokeWidth="1.4" d="M81 12L90 3 99 12 90 21Z" />
                  <path fill={pearl} stroke="none" d="M84 12L90 5V13Z" />
                </g>
              ))}
              <path
                fill="#e2853d"
                stroke="#fbdc6e"
                strokeWidth="1.2"
                d="M76 28Q88 32 105 28Q102 35 91 43L91 55 107 68H73L89 55 89 43Z"
              />
              <path fill="#fef29c" stroke="none" d="M76 67L90 56 85 64 95 67ZM87 33L98 31 90 38Z" />
            </g>
          ))}
          <path fill="#beffe3" stroke="none" d="M29 16C-6 38 172 89 151 44C180 95 -7 41 29 16Z" />
          <Flare x={103} y={31} r={1.1} />
          <Flare x={65} y={59} r={0.85} />
        </>
      )
    case 'minor_gc':
      return (
        <>
          <path fill="#303f37" d="M77 23L106 17 108 28C155 44 128 83 94 83Q55 87 52 62Q50 44 78 33Z" />
          <path
            fill="#688d7c"
            stroke="none"
            d="M78 26L102 19 104 32Q134 39 125 57L123 47Q70 38 58 56Q59 44 83 34Z"
          />
          <path
            fill="#567566"
            stroke="#221a17"
            strokeWidth="1.3"
            d="M57 57Q64 47 84 51T127 44Q134 75 95 79Q51 82 57 57Z"
          />
          <path
            fill="#9cd4ba"
            stroke="none"
            d="M57 59Q75 51 89 56T125 48Q122 66 88 69L100 71Q68 78 62 57Z"
          />
          <path fill="#cdf8b9" stroke="none" d="M58 56Q62 49 83 51T126 44Q113 57 91 55Q72 51 58 56Z" />
          <path fill={page} strokeWidth="1.5" d="M73 10L96 3 102 17 83 20Z" />
          <path fill={gold} d="M70 17L105 9 110 21 75 30Z" />
          <path fill="#7d3c29" stroke="none" d="M74 21L105 14 104 18 77 25Z" />
          <path
            fill="none"
            stroke="#302521"
            strokeWidth="4"
            d="M78 35L110 26Q120 24 137 41M99 28Q113 20 127 16"
          />
          <path
            fill="#4b8c42"
            d="M110 26Q132 5 152 15Q133 37 110 26ZM136 40Q160 31 155 55Q141 54 136 40Z"
          />
          <path fill="#c9d65f" stroke="none" d="M112 26L146 15Q126 16 112 26ZM138 40L153 51 145 41Z" />
          <path
            fill="#fff3c8"
            stroke="none"
            d="M81 37Q58 45 63 63L70 66Q64 51 81 37ZM114 35L122 42 116 40ZM89 75L105 71 100 75Z"
          />
          <g fill="#beffe3" stroke="#547163" strokeWidth="1.1">
            <circle cx="83" cy="61" r="3.3" />
            <circle cx="101" cy="56" r="4.3" />
            <circle cx="94" cy="44" r="3.2" />
          </g>
          <path
            fill="#a1dbc0"
            stroke="none"
            d="M47 70Q10 56 42 37Q52 31 42 14Q62 30 45 42Q20 56 47 70ZM119 69Q162 58 143 35Q172 60 119 69Z"
          />
          <Flare x={69} y={47} r={0.92} />
          <Flare x={102} y={61} r={0.86} />
        </>
      )
    case 'threadlocal_isolate':
      return (
        <>
          <g
            transform="translate(90 40) scale(1.7 1) rotate(12)"
            stroke="#ffb792"
            strokeWidth=".75"
            opacity=".72"
            fill="none"
          >
            {Array.from({ length: 10 }, (_, i) => (
              <path
                key={i}
                transform={`rotate(${i * 36})`}
                d="M0 0V-78M0-19Q5-14 11.17-15.37M0-32Q9-24 18.81-25.89M0-46Q11-35 27.04-37.21M0-62Q16-47 36.44-50.16"
              />
            ))}
          </g>
          <Mirror>
            <path
              fill="#322722"
              d="M83 46L60 30 52 5 62 13 69 28 85 35ZM77 54L57 43 44 20 21 35 43 10 60 20 65 35 83 43ZM78 59L54 51 32 64 29 77 44 64 64 63 78 67ZM83 64L72 62 54 74 50 89 69 75 86 71Z"
            />
            <path
              fill="#945e4b"
              stroke="none"
              d="M54 11L67 28 68 35 62 29ZM31 26L44 13 56 22 44 17ZM36 63L55 54 68 60 54 58ZM55 77L69 67 60 77Z"
            />
            <path
              fill="#face79"
              stroke="none"
              d="M57 16L64 20 62 24ZM48 14L56 18 51 25ZM53 55L60 58 56 61 48 58ZM59 75L67 70 66 75Z"
            />
          </Mirror>
          <path fill="#241b18" d="M90 4Q61 10 72 39L82 51 101 49Q127 19 90 4Z" />
          <path
            fill="#97604d"
            stroke="none"
            d="M90 8Q70 16 75 30L78 21 81 37 88 43 98 35 103 18 106 31Q111 15 90 8Z"
          />
          <path fill={gold} d="M70 21L82 27 90 9 99 27 110 21 97 40 90 45 83 37Z" />
          <path fill={gem} d="M90 17L98 31 90 41 82 31Z" />
          <path fill="#2a201d" d="M90 42L104 38 106 55 100 65 99 75 91 68 83 76 80 64 74 53 76 38Z" />
          <path fill="#db8b6f" stroke="none" d="M79 43L90 48 101 43 95 51 90 59 85 51Z" />
          <path fill="#f9cb69" strokeWidth="1" d="M77 52L87 56 86 60 81 60ZM103 52L93 56 94 60 99 60Z" />
          <Flare x={90} y={29} r={1.05} />
          <Flare x={46} y={53} r={0.65} />
          <Flare x={131} y={19} r={0.76} />
        </>
      )
    case 'index_pushdown':
      return (
        <>
          <path
            fill="#4b6458"
            d="M158-7Q138 9 134 21L167 3Q142 31 118 39L134 39 102 68 59 73 59 44 89 9 85 23 118-7Z"
          />
          <path
            fill="#7aa691"
            stroke="none"
            d="M137 0L113 24 128 16 100 39 148 20 108 52 119 49 92 66 69 58 68 41 85 22 77 38 113 4 104 22Z"
          />
          <path fill="#b5f8d8" stroke="none" d="M118 12L94 36 105 33 92 43 119 36 96 54 82 52 79 40Z" />
          <path fill="#2b3931" d="M60 77L49 62 52 45 73 33 93 36 105 48 100 69 84 82Z" />
          <path
            fill="#516e60"
            strokeWidth="1.2"
            d="M51 57L59 45 74 34 80 48 67 57ZM80 48L91 37 102 49 89 52 87 68ZM68 57L77 50 86 68 75 75Z"
          />
          <path
            fill="#a9e7ca"
            stroke="none"
            d="M55 51L72 37 75 45 68 42ZM81 47L90 36 95 41 90 41ZM72 59L77 53 79 61 75 57Z"
          />
          <path
            fill="#211916"
            d="M0 80L25 72 38 74 39 67 56 71 68 75 87 64 106 72 124 64 132 73 154 75 161 81 180 74V94H0Z"
          />
          <path
            fill="#95cbb1"
            stroke="none"
            d="M14 38L56 66 42 35 65 65 69 49 76 64 88 51 82 65 145 45 105 66 164 65 104 74 119 86 91 75 76 90 62 75 28 85 47 74 6 68 47 66Z"
          />
          <path
            fill="#fff9db"
            stroke="none"
            d="M22 53L59 69 51 55 66 69 75 64 74 69 105 59 91 69 109 68 85 73 91 81 80 75 75 84 72 73 43 79 60 72Z"
          />
          <path
            fill={steel}
            strokeWidth="1.6"
            d="M25 43L32 51 20 49ZM40 24L47 28 42 37 32 31ZM127 49L135 37 142 41 135 48ZM128 78L134 60 142 69ZM24 81L34 71 44 81 39 86Z"
          />
          <Flare x={71} y={66} r={1.35} />
          <Flare x={117} y={21} r={0.72} />
        </>
      )
    case 'aof_rewrite':
      return (
        <>
          <path fill={page} d="M20 28L104 30Q93 38 104 53L126 65 117 82 39 79Q48 70 26 49Q15 41 20 28Z" />
          <path fill="#ab6c43" stroke="none" d="M24 35L89 37 77 43 42 42 39 51Z" />
          <path
            fill={page}
            d="M20 44C7 30 13 19 27 21L95 24Q109 24 103 36L26 34Q21 35 20 44ZM29 67L107 69Q123 51 135 68Q142 81 127 84L39 81Q30 80 29 67Z"
          />
          <path fill="#673a28" d="M124 82Q111 81 118 69L128 68Q135 77 124 82Z" />
          <path
            fill="#feefb1"
            stroke="none"
            d="M16 29Q22 23 33 25L90 28 26 28 21 32ZM33 70L103 72 53 74 40 75Z"
          />
          <path
            fill="none"
            stroke="#763628"
            strokeWidth="1.6"
            d="M40 45L61 46M47 51L52 52M56 52L67 52M52 60Q67 54 75 61Q70 56 67 59Q66 65 81 62"
          />
          <path
            fill="#a22c2e"
            d="M86 49Q91 22 118 9L113 17Q140 4 165 7Q149 13 141 30L129 31 138 34Q128 44 113 42L118 46Q110 50 93 52Z"
          />
          <path
            fill="#d9512f"
            stroke="none"
            d="M89 45L106 22 102 34 119 17 117 23Q140 9 156 10L128 23 138 23 122 29 136 30 113 35 117 37 100 42Z"
          />
          <path
            fill="#f6b54e"
            stroke="none"
            d="M92 41L105 25 103 34 113 27 118 19 118 23 136 13 123 26 109 36ZM117 39L132 34 125 39Z"
          />
          <path fill={gold} strokeWidth="1.5" d="M72 62L86 45 95 43 122 27 151 12 119 31 98 49 89 55Z" />
          <path
            fill="#fbeb99"
            stroke="none"
            d="M95 34Q55 26 86 16Q99 10 89 5Q120 12 87 21Q75 27 95 34ZM123 52Q159 41 151 19Q171 46 123 52Z"
          />
          <Flare x={76} y={59} r={1.06} />
          <Flare x={137} y={14} r={0.78} />
        </>
      )
    case 'rbtree_balance':
      return (
        <>
          <circle cx="92" cy="39" r="36" fill="#f9cb75" stroke="#e2a04a" strokeWidth="2" />
          <circle cx="92" cy="39" r="32" fill="#feeeae" stroke="none" />
          <path fill="#302521" d="M9 91L37 81 50 81 63 71 83 74 105 71 121 75 130 79 153 84 160 91Z" />
          <path
            fill="#201916"
            d="M49 80Q88 73 79 55Q76 48 61 47L44 37 59 42 72 41 56 32 62 27 64 32 82 38 98 28 84 25 78 15 91 21 110 18 101 24 116 24 100 35 96 42 115 37 124 28 128 33 147 35 135 38 125 37 114 45 92 51Q80 68 122 79L100 78 84 72 70 80Z"
          />
          <path
            fill="#944432"
            stroke="none"
            d="M73 74Q97 60 78 45Q89 46 90 51Q84 63 101 74L87 67ZM82 43L101 28 96 36 105 35 92 44ZM86 49L115 40 109 44Z"
          />
          <path fill="#16110f" stroke="none" d="M52 82L85 71 75 80 98 78 127 86 93 82 99 88Z" />
          {[
            [39, 34, 1],
            [61, 21, 1.08],
            [87, 14, 0.88],
            [121, 18, 1],
            [140, 31, 0.93],
            [119, 44, 0.62],
            [51, 46, 0.55],
          ].map(([x, y, s]) => (
            <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
              <path
                fill="#892224"
                strokeWidth="2"
                d="M-21 5L-13-2-16-4-6-5-7-9 0-8 6-12 9-7 17-5 14-2 22 2 14 4 16 7 6 6 4 10-3 7-13 9-10 5Z"
              />
              <path
                fill="#d4462f"
                stroke="none"
                d="M-16 3L-9-1-11-3 2-5 5-9 15-3 10-2 15 1 1 0-2 3-8 1Z"
              />
              <path fill="#f28e44" stroke="none" d="M-8-2L4-6 9-4 1-3 0-1Z" />
            </g>
          ))}
          <path
            fill="#b1292a"
            strokeWidth="1"
            d="M19 56L31 58 24 61ZM124 61L131 57 130 62ZM59 65L54 70 49 68ZM146 51L153 45 151 55ZM33 73L41 69 41 73Z"
          />
        </>
      )
    case 'reverse_interview':
      return (
        <g transform="rotate(8 90 45)">
          <Mirror>
            <path fill="#7a2122" d="M64 42Q37 23 31 53L41 50Q34 75 15 72Q46 91 53 57L53 67 65 56Z" />
            <path
              fill="#d94b2f"
              stroke="none"
              d="M39 44Q54 29 60 49L54 43Q52 67 38 73L47 55 39 60 46 44Z"
            />
            <path fill={gold} d="M43 41L50 36 57 45 48 53Z" />
          </Mirror>
          <path
            fill={page}
            d="M90 24L75 26Q60 9 42 6Q43 22 53 36L51 49 60 59 63 70 72 69 90 84 108 69 117 70 120 59 129 49 127 36Q137 22 138 6Q120 9 105 26Z"
          />
          <Mirror>
            <path fill="#a2352f" strokeWidth="1.5" d="M50 14Q51 30 61 35L68 27Z" />
            <path fill="#feeeb7" stroke="none" d="M54 44Q59 25 83 31L75 35 83 40 57 40Z" />
            <path
              fill="#ac362f"
              stroke="none"
              d="M54 34Q58 43 73 43L84 51 68 46 65 48 71 51 64 52 80 60 65 59Z"
            />
            <path fill={ink} strokeWidth="1.2" d="M56 39Q68 48 72 46L84 54Q65 55 56 39Z" />
            <path fill="#f7c14b" stroke="none" d="M66 47L79 52 71 51Z" />
            <path
              fill="#79433d"
              stroke="none"
              d="M57 55L67 66 73 62 85 75 83 63 90 69 90 81 72 68 65 69Z"
            />
          </Mirror>
          <path fill="#ae372a" stroke="none" d="M74 27L89 40 105 27 90 49Z" />
          <path fill={gold} strokeWidth="1.5" d="M90 11L100 27 90 41 80 27Z" />
          <path fill="#962526" strokeWidth="1.2" d="M90 19L95 27 90 34 85 27Z" />
          <path fill={ink} strokeWidth="1" d="M83 62L90 70 97 62Z" />
          <path fill="none" strokeWidth="1.4" d="M82 69Q87 73 90 69Q93 73 98 69" />
          <Flare x={89} y={24} r={0.65} />
        </g>
      )
    case 'all_in_gamble':
      return (
        <>
          <path
            fill="#f29231"
            stroke="none"
            d="M49 89Q19 58 35 24Q31 55 57 59Q45 44 54 37Q68 29 56 9Q85 30 74 52L88 45Q80 37 92 23Q107 10 93 0Q124 3 118 35Q151 26 142 12Q176 32 136 64Q162 58 157 43Q165 69 126 90Z"
          />
          <path
            fill="#fded8e"
            stroke="none"
            d="M55 78Q24 57 47 38Q39 60 59 60L62 29 79 56 93 38 110 11 109 48 147 30 121 68 151 62 129 83Z"
          />
          {[
            [66, 54, -24],
            [115, 34, 16],
          ].map(([x, y, r], i) => (
            <g transform={`translate(${x} ${y}) rotate(${r})`} key={x}>
              <path fill={page} d="M-25-15L-3-28 23-18 26 9 4 25-23 15Z" />
              <path fill="#fff4d2" strokeWidth="1.6" d="M-24-15L-3-28 23-18 0-5Z" />
              <path fill="#a25b41" strokeWidth="1.6" d="M0-5L23-18 26 9 4 25Z" />
              <path fill="#f8be72" stroke="none" d="M3-4L22-15 18-11 10-4 7 16ZM-21 12L-3 13 1 19Z" />
              <path fill="#fff6c1" stroke="none" d="M-22-12L-1-3-19-7-19 9Z" />
              <g fill="#312621" stroke="none">
                <ellipse cx="-1" cy="-17" rx="3.5" ry="2.3" />
                {i === 0 && (
                  <>
                    <ellipse cx="-11" cy="-16" rx="3.5" ry="2.3" />
                    <ellipse cx="9" cy="-17" rx="3.5" ry="2.3" />
                  </>
                )}
                <ellipse cx="7" cy="-3" rx="2.7" ry="3.3" />
                <ellipse cx="19" cy="7" rx="2.7" ry="3.3" />
                {i === 1 && (
                  <>
                    <ellipse cx="17" cy="-9" rx="2.7" ry="3.3" />
                    <ellipse cx="9" cy="13" rx="2.7" ry="3.3" />
                  </>
                )}
              </g>
              {i === 0 ? (
                <circle cx="-10" cy="4" r="5.9" fill="#b92d2c" strokeWidth="1.3" />
              ) : (
                <g fill="#2a211d" stroke="none">
                  <circle cx="-17" cy="-6" r="3" />
                  <circle cx="-15" cy="9" r="3" />
                  <circle cx="-6" cy="-1" r="3" />
                  <circle cx="-4" cy="13" r="3" />
                  <circle cx="-10.5" cy="3.5" r="2.8" />
                </g>
              )}
            </g>
          ))}
          <Flare x={75} y={29} r={0.93} />
          <Flare x={134} y={27} r={0.81} />
        </>
      )
    case 'knowledge_gap_curse':
      return (
        <>
          <Mirror>
            <path
              fill="#794d3d"
              stroke="#241c19"
              d="M94 81C24 77 6 31 45 10C23 52 70 36 54 19Q82 26 67 42Q116 56 94 81Z"
            />
            <path fill="#cc8790" stroke="none" d="M38 24C14 45 55 64 62 58Q31 45 38 24Z" />
            <path fill="#342823" d="M77 46C46 40 39 16 55 4Q48 18 74 20Z" />
            <path fill="#906364" stroke="none" d="M50 12Q52 23 68 24L65 31 60 24 59 27Z" />
          </Mirror>
          <path
            fill={page}
            d="M62 46Q52 13 89 11Q129 12 117 45L121 57 114 62 107 62 103 77 78 77 73 62 65 61 59 55Z"
          />
          <path
            fill="#74555b"
            stroke="none"
            d="M82 14Q111 21 110 35L103 30 111 53 107 57 99 58 100 73 96 73 95 62 87 66 77 59 70 57 63 45 65 57 75 61 79 75 102 76 105 61 117 55 114 46Q125 14 82 14Z"
          />
          <path
            fill="#221a17"
            d="M62 36L85 43Q83 60 69 52L66 48ZM117 36L95 43Q96 60 110 52L114 47ZM90 52L84 60 95 60Z"
          />
          <path fill="#ec4c4f" stroke="none" d="M68 41L82 45 78 50 72 48ZM112 41L98 45 102 50 108 48Z" />
          <path
            fill="none"
            strokeWidth="2"
            d="M84 78L82 68M90 78V65M96 78L97 67M88 12L84 21 91 23 86 32M68 26L74 31 68 32 73 38"
          />
          <path fill="#ffefb8" stroke="none" d="M65 32Q62 22 80 16L75 21 79 22 70 27Z" />
          <path
            fill="#e4555a"
            stroke="none"
            d="M101 48Q120 39 130 24Q130 38 112 44Q147 29 144 12Q163 41 101 48Z"
          />
          <Flare x={104} y={46} r={0.83} color="#fcdd94" />
        </>
      )
  }
}

// Short, broken strokes reinforce the form in the shadows.
const etchings: Record<CardId, string> = {
  confident_answer:
    'M52 37L58 39M58 36L65 39M70 48L74 51M76 48L81 51M86 48L90 49M97 59L100 63M100 58L103 61M105 57L107 60M107 54L110 58M111 53L113 55M33 73L48 67M46 72L57 66M120 42L123 43',
  deep_breath:
    'M63 43L69 40M62 47L71 42M60 51L69 46M108 43L115 46M111 42L114 43M77 27L82 19M81 23L83 20M97 20L105 29M97 23L104 31M81 59L91 63M88 64L94 66M48 79L57 78M108 79L122 83',
  bloom_filter:
    'M47 54L58 61M51 54L59 59M54 55L61 59M58 57L63 59M110 57L121 49M113 57L126 50M119 56L126 52M76 69L78 72M78 68L81 73M82 68L85 75M86 70L87 75M98 72L103 68M104 69L106 67',
  read_source_hint:
    'M37 61L50 60M42 64L57 63M60 64L76 67M129 63L148 61M129 65L140 64M101 70L112 65M106 69L115 66M87 67L83 58M85 66L82 63M94 63L98 56M94 68L100 60M126 62L132 58M131 63L137 59',
  steer_topic:
    'M53 62L58 60M55 65L60 62M57 68L63 65M60 70L65 67M67 75L71 73M71 77L74 75M77 80L79 77M81 82L83 78M106 79L108 74M109 78L111 72M117 73L117 69M122 70L119 64',
  circuit_breaker:
    'M25 48L26 54M29 47L30 51M32 46L33 49M119 52L126 47M124 50L130 45M130 48L134 44M140 41L144 36M57 67L61 60M62 66L65 61M67 65L70 61M123 14L127 17M127 12L131 16',
  mvcc_snapshot:
    'M54 28L58 27M55 30L59 29M56 32L61 30M68 67L72 65M68 70L74 67M72 72L74 70M109 41L114 38M110 43L115 40M111 45L115 43M111 48L116 46M113 50L116 49M85 75L90 73M99 71L111 67',
  minor_gc:
    'M72 75L77 78M75 74L82 79M79 74L85 78M82 73L90 78M88 75L91 77M99 76L108 72M105 75L112 71M109 73L115 69M112 27L122 29M114 25L127 28M131 20L139 18M80 11L86 9M83 13L94 9',
  threadlocal_isolate:
    'M46 17L43 22M48 19L46 23M51 20L48 24M134 17L137 22M132 19L134 23M129 20L132 24M52 54L54 60M55 55L57 60M59 56L60 60M128 54L126 60M125 55L123 60M121 56L120 60',
  index_pushdown:
    'M74 47L68 44M74 50L65 46M70 51L64 48M98 52L91 56M98 55L92 58M99 57L94 59M75 58L79 59M73 61L80 62M39 30L41 34M37 29L39 34M131 46L137 41M133 47L139 42',
  aof_rewrite:
    'M30 36L54 39M33 39L46 41M40 58L46 63M44 58L51 64M48 61L54 65M52 63L58 65M83 61L93 56M87 62L95 58M90 64L98 59M37 77L70 78M79 77L113 78M123 21L133 16M125 23L140 15M108 39L123 36',
  rbtree_balance:
    'M83 61L90 56M82 65L90 60M78 69L91 63M75 72L88 66M88 70L96 75M92 69L99 74M97 70L103 74M91 38L90 43M94 36L93 41M66 77L58 82M60 77L55 80M112 80L119 84M117 79L123 83',
  reverse_interview:
    'M62 49L61 54M64 53L64 58M66 55L67 60M69 59L68 62M71 60L71 63M113 63L117 61M112 66L116 64M108 68L113 65M94 73L99 69M93 76L101 70M93 79L103 73M83 72L85 77M80 70L83 76',
  all_in_gamble:
    'M70 72L68 69M74 73L70 67M77 71L72 63M81 71L77 64M82 67L79 63M85 62L83 58M100 41L100 47M103 45L102 49M107 48L106 52M110 48L108 54M129 39L135 36M129 42L135 39M128 45L134 42',
  knowledge_gap_curse:
    'M98 19L105 22M99 21L109 26M101 25L111 30M105 30L112 33M111 34L114 35M65 53L73 57M69 57L75 59M110 54L115 49M106 59L116 52M112 57L116 54M79 64L84 62M80 66L88 63M91 64L99 61',
}

// Prefix every paint server so repeated cards can safely share the same document.
export function CardArt({ id }: { id: CardId }) {
  const uid = 'card' + useId().replace(/:/g, '')
  const [shadow, middle, glow, light] = palette[id]
  const url = (key: string) => `url(#${uid}-${key})`
  const paints: Paints = {
    gold: url('gold'),
    steel: url('steel'),
    page: url('page'),
    halo: url('halo'),
    gem: url('gem'),
  }
  return (
    <svg
      viewBox="0 0 180 90"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <radialGradient id={uid + '-sky'} cx=".5" cy=".46" r=".61">
          <stop stopColor={light} />
          <stop offset=".33" stopColor={glow} />
          <stop offset=".76" stopColor={middle} />
          <stop offset="1" stopColor={shadow} />
        </radialGradient>
        <radialGradient id={uid + '-halo'}>
          <stop stopColor={pearl} />
          <stop offset=".39" stopColor={light} stopOpacity=".74" />
          <stop offset="1" stopColor={glow} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={uid + '-gold'} x2=".4" y2="1">
          <stop stopColor="#feee9c" />
          <stop offset=".41" stopColor="#f7bd5a" />
          <stop offset=".52" stopColor="#ad5729" />
          <stop offset=".83" stopColor="#673427" />
          <stop offset="1" stopColor="#f5b14b" />
        </linearGradient>
        <linearGradient id={uid + '-steel'} x2=".17" y2="1">
          <stop stopColor="#f9ecd9" />
          <stop offset=".36" stopColor="#90c3ab" />
          <stop offset=".46" stopColor="#4f6b5d" />
          <stop offset=".8" stopColor="#302521" />
          <stop offset="1" stopColor="#cb9467" />
        </linearGradient>
        <linearGradient id={uid + '-page'} x2=".36" y2=".93">
          <stop stopColor="#fff8cd" />
          <stop offset=".52" stopColor="#fcdd9f" />
          <stop offset="1" stopColor="#c78a5b" />
        </linearGradient>
        <linearGradient id={uid + '-gem'} x2=".2" y2=".9">
          <stop stopColor={pearl} />
          <stop offset=".25" stopColor={light} />
          <stop offset=".55" stopColor={glow} />
          <stop offset=".9" stopColor={middle} />
        </linearGradient>
        <radialGradient id={uid + '-vignette'} r=".68">
          <stop stopColor={ink} stopOpacity="0" offset=".52" />
          <stop stopColor={ink} stopOpacity=".14" offset=".72" />
          <stop stopColor={ink} stopOpacity=".83" offset="1" />
        </radialGradient>
      </defs>
      <path d="M0 0H180V90H0Z" fill={url('sky')} />
      <Landscape colors={palette[id]} />
      <g stroke={ink} strokeWidth="2.75">
        <Subject id={id} paints={paints} />
        <path d={etchings[id]} strokeWidth=".8" stroke="#1d1714" opacity=".65" fill="none" />
      </g>
      <path d="M0 0H180V90H0Z" fill={url('vignette')} />
    </svg>
  )
}
