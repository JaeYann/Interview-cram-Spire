import {
  K,
  D,
  B,
  W,
  G,
  O,
  H,
  L,
  Bone,
  p,
  cut,
  Stud,
  Links,
  Horn,
  Flame,
  SentryBoot,
  Gauntlet,
} from './MonsterParts'
import { Negotiator } from './Negotiator'
import { Examiner } from './Examiner'
import { Architect } from './Architect'
import { Slime, Reaper, Twins, GreatKey } from './CacheMonsters'
import { Ghost, Vampire, Spider, ArmoredPhase } from './IndexMonsters'
import { Assassin, Death, Philosopher } from './MarkerMonsters'

function CinderFoot({ at }: { at: string }) {
  return (
    <g transform={at}>
      {p(D, 'M-26-67L2-86L28-74L35-43L27-33L33-7L19 0L-36 0L-44-9L-39-23L-27-30L-33-49Z', 5)}
      {p('#76504a', 'M-29-50L-19-66L11-72L27-62L13-42L-15-39ZM-36-21L5-34L19-21L-17-10L-41-10Z')}
      {p('#b46c50', 'M-38-19L-28-26L2-31L-29-18ZM-27-50L-18-63L5-67L-16-58Z')}
      {p(G, 'M-30-43Q5-53 29-47L32-31Q7-38-28-27Z', 3)}
      {cut('M-27-40Q-3-48 22-45', 2.2, H)}
      {cut('M-22-2L-22-15L-14-23M-3-2L-2-20L10-27M13-3L16-21')}
      <Stud x={-5} y={-39} />
    </g>
  )
}

function CinderFist({ at, tier }: { at: string; tier: number }) {
  return (
    <g transform={at}>
      {p(
        '#533539',
        'M-22-65L14-79L37-57L33-29L46-5L38 17L24 33L-3 37L-10 32L-27 34L-38 21L-38 7L-49 3L-47-18L-31-36Z',
        5,
      )}
      {p(D, 'M15-75L35-54L27-31L42-2L35 16L13 29L-5 31L-25 28L-33 18L7 7L17-15L1-33Z')}
      {p(
        '#926053',
        'M-23-40L-21-59L-3-68L9-61L0-36ZM-43-16L-30-31L-10-32L-17-14L-46 0ZM-32 6L-7-8L-2 10L-28 18ZM3-4L19-13L29-1L10 9Z',
      )}
      {p(
        '#fb8c47',
        'M-24-32L-15-41L4-31L15-42L23-42L6-22L-12-34L-31-28ZM-31 4L-15-8L-17 5L-6 13L-22 8L-22 1Z',
      )}
      {cut('M-39 6L-15-6L-13-18L-5-24M-8 31L-14 18L-10 2L0-6L20-9L27-2M12 31L6 16L11 4M30 24L25 9L31 0')}
      {p(O, 'M-31-46L-25-64Q9-65 35-52L40-33L31-27Q4-41-28-37Z', 3.5)}
      {p(G, 'M-25-62L5-60L26-50L32-32L7-42L-28-45Z')}
      {cut('M-25-60L1-57L17-51M-23-43L-3-43', 2.4, H)}
      <Stud x={-15} y={-52} />
      <Stud x={11} y={-46} />
      {tier > 1 && (
        <Links
          route={[
            [31, -42, 82, 0.8],
            [33, -24, 87, 0.85],
            [37, -6, 75, 0.85],
            [39, 11, 106, 0.85],
            [29, 26, 139, 0.83],
          ]}
        />
      )}
    </g>
  )
}

function Cinder({ tier }: { tier: number }) {
  return (
    <>
      <CinderFoot at="translate(97 284) scale(.91 1)" />
      <CinderFoot at="translate(193 293) rotate(-3)" />
      {tier === 1 && <Flame at="translate(141 76) scale(1.08)" />}
      {tier === 2 && (
        <>
          <Flame at="translate(81 88) rotate(-25) scale(1.26)" />
          <Flame at="translate(142 82) rotate(-17) scale(1.08)" />
          <Flame at="translate(226 76) rotate(25) scale(1.26)" />
          <Flame at="translate(269 113) rotate(27) scale(.86)" />
        </>
      )}
      {tier === 3 && (
        <>
          <Flame at="translate(110 80) scale(.95)" />
          <Flame at="translate(192 91) rotate(25) scale(1.3)" />
          <Horn at="translate(79 76) scale(-1.05 1.2)" />
          <Horn at="translate(240 108) rotate(10) scale(1.25)" />
        </>
      )}
      {p('#59373a', 'M101 73L75 64L50 72L22 96L20 121L32 133L24 157L38 183L78 176L98 120Z', 5)}
      {p('#926053', 'M26 112L26 97L51 75L81 69L74 89L48 95L43 111Z')}
      {p('#ff8240', 'M21 119L49 117L40 127L60 133L35 132Z')}
      <CinderFist at="translate(53 193) rotate(21) scale(.88)" tier={1} />
      {p(
        '#56363a',
        'M71 100L102 69L147 48L192 49L245 87L235 134L214 163L205 202L177 226L117 229L85 203L81 172L65 148Z',
        5,
      )}
      {p(D, 'M112 84L188 53L238 87L234 138L205 185L200 202L166 217L116 222L85 198L108 202L95 175Z')}
      {p('#8d4537', 'M79 152L107 154L134 184L170 131L211 121L194 168L172 175L166 191L117 202L87 186Z')}
      {p(
        '#eb4d25',
        'M74 136L116 144L138 169L171 127L207 115L195 148L178 147L166 174L143 193L120 192L88 167Z',
        3,
      )}
      {p('#ffae46', 'M84 145L110 151L138 176L175 135L201 121L179 144L155 179L133 189L100 171Z')}
      {p('#fff1ab', 'M108 164L138 181L170 149L153 179L134 186Z')}
      {p(B, 'M78 164L101 176L115 201L132 212L98 203ZM178 173L208 150L192 179L149 206L160 190Z', 3)}
      {p(G, 'M86 192L122 207L181 193L202 177L198 200L162 219L118 225L89 210Z', 3)}
      {p(O, 'M124 210L171 200L198 185L196 200L159 214L123 221Z')}
      <Stud x={103} y={208} />
      <Stud x={163} y={207} />
      {tier === 2 && <Horn at="translate(146 83) rotate(-13) scale(1.17)" />}
      {tier === 3 && <Horn at="translate(154 82) rotate(-13) scale(1.4 1.15)" />}
      <g transform={tier === 1 ? 'translate(1 5)' : 'translate(-10 1)'}>
        {p(
          '#603d3f',
          'M70 78L91 52L127 47L157 63L168 91L158 120L141 141L114 153L78 144L61 124L55 96Z',
          5,
        )}
        {p('#a65e47', 'M60 94L73 78L92 57L121 51L100 74L90 96ZM101 79L130 53L153 66L151 78L108 95Z')}
        {p('#e18d55', 'M69 83L90 58L112 55L87 66ZM132 55L151 67L112 79Z')}
        {p(D, 'M150 69L165 94L154 116L137 139L111 149L78 139L62 119L59 99L83 105L98 104L140 83Z')}
        {p(K, 'M57 90L89 99L147 79L134 109L105 118L66 115Z')}
        {p('#ff5a24', 'M60 94L82 102L84 111L68 107ZM99 103L139 86L130 103L102 113Z')}
        {p('#fff2a3', 'M64 97L80 104L71 104ZM104 105L135 90L115 105L104 109Z')}
        {p('#f78b42', 'M67 118L81 123L89 118L102 126L128 111L122 129L101 140L77 133Z', 2)}
        {p(
          '#855144',
          'M66 115L82 118L81 128L90 121L101 135L111 121L128 113L126 129L109 143L76 137Z',
          2.4,
        )}
        {p(Bone, 'M116 129L137 99L132 122ZM76 129L58 112L65 126Z', 2.4)}
        {cut('M116 52L103 63L110 69L91 82L95 93L92 99M147 112L154 92M150 117L158 98', 2.2)}
        {cut('M114 53L103 63L110 69L92 82L95 90', 2.5, '#ff9840')}
      </g>
      {p(
        '#553639',
        'M162 110L177 75L212 59L244 67L279 95L284 121L270 139L281 165L266 193L206 185L192 160L191 139Z',
        5,
      )}
      {p('#8f5445', 'M167 111L180 78L212 63L241 72L269 95L234 86L212 100L194 132Z')}
      {p('#cd7951', 'M174 105L182 80L213 64L244 75L208 74L189 86Z')}
      {p(D, 'M214 103L239 92L275 100L281 121L262 139L271 163L254 173L213 163L193 138Z')}
      {p('#ed592b', 'M201 74L224 83L219 106L254 115L245 128L262 145L234 128L245 119L207 111L218 87Z')}
      {p('#ffba47', 'M215 87L211 108L243 116L217 106L222 90Z')}
      {cut('M170 114L187 123L208 115M192 135L215 148L215 161M265 133L273 112M259 130L264 118')}
      {tier === 2 && (
        <>
          {p(D, 'M194 86L222 25L229 74L275 48L259 95L304 90L273 126L239 92Z', 4)}
          {p('#935544', 'M198 83L219 40L214 76L224 76L265 58L241 87L254 102L293 94L272 114L243 89Z')}
          {cut('M219 45L210 76L218 82L264 60M280 99L272 110', 3.5, '#ffa33b')}
        </>
      )}
      {tier === 3 && p(G, 'M166 96L184 69L216 55L246 63L281 92L287 108L239 81L211 77L178 105Z', 3)}
      <CinderFist at="translate(250 221) rotate(-8) scale(1.15 1.19)" tier={tier} />
      <Links
        route={
          tier === 1
            ? [
                [169, 135, -51, 0.86],
                [182, 119, -49, 0.86],
                [196, 104, -34, 0.86],
                [211, 95, -18, 0.86],
                [228, 90, 2, 0.86],
              ]
            : [
                [42, 99, 71, 0.78],
                [45, 117, 73, 0.93],
                [56, 137, 49],
                [72, 151, 34],
                [89, 162, 21],
                [109, 168, 6],
                [129, 167, -7],
                [151, 161, -18],
                [168, 150, -32],
                [185, 134, -53],
                [200, 118, -45],
                [218, 104, -20],
                [239, 99, 1],
                [258, 105, 32],
                [276, 119, 48],
              ]
        }
      />
      {tier === 3 && (
        <g transform="translate(103 169) rotate(10)">
          {cut('M-15 1V-14C-15-37 14-38 14-16V1', 11)}
          {cut('M-15 1V-14C-15-37 14-38 14-16V1', 5, H)}
          {p(G, 'M-24-7H20L24 17L5 34L-20 23Z', 4)}
          {p(O, 'M-19 16L15 10L19-4L21 15L4 30Z')}
          {cut('M-20 7L-21-4L14-4', 3, L)}
          {p(K, 'M-6 20L-4 10C-16-1 10-8 5 7L2 10L6 20Z')}
        </g>
      )}
    </>
  )
}

const Slate = '#34414a',
  Sea = '#50696e',
  Jade = '#779696',
  Ice = '#b6c4af'

function GatePaw({ at }: { at: string }) {
  return (
    <g transform={at}>
      {p(
        Slate,
        'M-6-104L20-125L37-110L41-79L27-49L29-24L24-3L-26 0L-43-8L-35-26L-13-34L-5-57L-14-83Z',
        4.8,
      )}
      {p(Sea, 'M-9-83L-3-104L17-116L28-102L24-82L9-56L4-30L-8-28L-1-59Z')}
      {p(Jade, 'M-8-82L-2-100L13-108L1-86L4-72L-4-42L-3-62ZM-35-18L-30-25L-9-31L12-24L-6-23L-14-10Z')}
      {p(O, 'M-11-62L30-68L31-42L-12-35Z', 3)}
      {p(G, 'M-10-60L12-63L17-45L-10-39Z')}
      {cut('M-8-57L21-62', 2.5, H)}
      <Stud x={2} y={-51} />
      {p(Bone, 'M-42-16Q-33-24-24-17L-42-3ZM-21-14Q-14-21-4-15L-22 0ZM-2-12Q7-20 15-14L1-2Z', 2.5)}
      {cut('M-29-17L-24-25L-18-28M-8-16L-2-23L7-25M19-17L21-26M19-86L10-78L16-82L9-69')}
    </g>
  )
}

function GateHead({
  at,
  beak = false,
  crown = false,
  low = false,
}: {
  at: string
  beak?: boolean
  crown?: boolean
  low?: boolean
}) {
  return (
    <g transform={at}>
      {crown && <Horn at="translate(61 52) scale(-.8 .83)" />}
      {p(Slate, 'M64 57C75 24 130 26 158 72L177 119L149 153L104 146L66 133Z', 4)}
      {p(Sea, 'M98 49L128 51L146 70L163 106L143 91L148 113L119 94Z')}
      {p(O, 'M137 56Q118 77 111 105L83 140L99 155Q140 144 157 71Z', 4)}
      {p(G, 'M137 59Q118 93 110 116L89 139L98 147Q132 136 147 66Z')}
      {cut('M142 67Q130 118 98 139', 2.6, H)}
      <Stud x={132} y={95} />
      <Stud x={113} y={131} />
      {p('#241d26', 'M15 95L36 92L67 82L100 96L87 129L66 145L36 143L14 128L47 125L58 111L30 117Z', 4)}
      {p('#984744', 'M32 133Q60 133 61 111L76 104L71 124L55 140Z')}
      {p(
        Bone,
        'M31 104L38 131L46 107L56 117L57 100L64 106L70 98ZM31 137L32 120L40 132L52 118L53 131L69 119L54 142Z',
        2.3,
      )}
      {p(Sea, 'M15 127L45 134L65 127L83 111L107 116L77 145L55 151L26 146Z', 3.7)}
      {p(Jade, 'M21 132L47 136L65 131L50 144L29 143Z')}
      {p(
        Sea,
        'M10 96L19 83L42 77L50 59L79 41L103 39L117 49L139 43L119 69L126 81L109 93L114 106L87 113L103 123L75 129L68 110L74 94L50 107L25 113L11 106Z',
        4.5,
      )}
      {p(
        Slate,
        'M17 101L46 93L65 83L95 62L113 63L109 78L120 81L102 91L109 102L87 107L95 120L77 124L70 109L75 95L45 107L26 110Z',
      )}
      {p(
        Jade,
        'M13 96L21 85L46 81L57 61L78 45L105 42L74 64L61 83L40 89ZM85 86L115 71L111 80L92 88L99 99L83 96Z',
      )}
      {p(Ice, 'M20 87L45 79L54 61L74 49L49 83ZM83 89L106 77L92 86Z')}
      {p(K, 'M48 72L64 68L101 52L88 78L61 85Z')}
      {p('#4fd5e3', 'M56 74L89 60L79 76L63 80Z')}
      {p('#e1fff2', 'M61 74L85 64L69 77Z')}
      {p(G, 'M51 71L40 56L63 60L99 35L107 48L76 65Z', 3)}
      {cut('M52 62L63 64L97 40', 2.2, L)}
      {p(Slate, 'M13 91L28 89L32 96L19 99L17 109L10 104Z', 2)}
      {cut('M33 97L44 95L60 87M84 99L81 108L86 115M73 47L66 50L69 54')}
      {beak ? (
        <>
          {p(G, 'M41 80Q-8 82 11 128L32 105L59 96Z', 3.5)}
          {p(H, 'M39 84Q10 84 10 111L20 94L49 93Z')}
          {p(K, 'M29 95L43 92L35 100Z')}
        </>
      ) : (
        p(Bone, 'M23 107L27 131L37 109Z', 2.2)
      )}
      {crown ? (
        <Horn at="translate(107 48) rotate(5) scale(1.04)" />
      ) : low ? (
        p(Sea, 'M85 53L116 39L114 49L145 44L125 66L118 55L103 62Z', 3)
      ) : (
        <>
          {p(Sea, 'M82 51L110 23L105 42L148 20L135 48L103 62Z', 3)}
          {p(Jade, 'M90 49L107 29L102 47L142 25L121 48Z')}
          {cut('M104 56L132 38L122 51')}
        </>
      )}
    </g>
  )
}

function GateBeast({ tier }: { tier: number }) {
  return (
    <>
      {p(
        Slate,
        'M231 183C322 162 304 110 273 82Q256 63 278 34Q268 59 292 74C334 115 310 189 255 207Z',
        4.4,
      )}
      {p(Jade, 'M264 172Q312 135 288 92Q317 136 264 172')}
      {p(G, 'M279 9L255 39L262 42L254 58L282 70L278 51L292 55Z', 3.5)}
      {p(H, 'M278 15L260 39L269 39L261 54L278 59L273 40Z')}
      {cut('M291 104L306 98M294 112L309 106M282 155L295 170M277 160L289 176', 4, G)}
      <GatePaw at="translate(192 271) scale(.79 .78)" />
      <GatePaw at="translate(71 273) rotate(13) scale(.88 .94)" />
      {tier === 2 && (
        <>
          {p(Slate, 'M126 164C88 93 110 34 241 5L212 34L234 30L200 62L214 63L178 96Z', 5)}
          {p(Jade, 'M126 100Q124 47 231 12L203 34Q161 53 126 100Z')}
          {cut('M139 109Q158 74 211 43M147 116Q163 89 200 67', 5, Sea)}
        </>
      )}
      {p(
        Sea,
        'M93 137L142 106L179 113L220 106Q274 114 282 176L269 206L241 232L209 225L197 210L138 231L89 217L72 189Z',
        5,
      )}
      {p(Slate, 'M101 148L154 139L183 163L237 128L261 142L277 184L249 224L189 206L141 226L102 208Z')}
      {p(Jade, 'M175 153L204 119L231 112L263 135L241 131L208 139L226 134Z')}
      <GatePaw at="translate(247 282) rotate(-6) scale(1.03 .95)" />
      {p(Sea, 'M251 139L276 159L281 190L266 221L241 225L207 215L196 182L212 152Z', 4)}
      {p(Jade, 'M201 181L216 154L246 143L264 157L236 156L211 191L218 209Z')}
      {p(Slate, 'M266 164L276 188L260 215L238 218L220 207L242 201Z')}
      {cut('M214 174L229 162L222 179L245 171L234 192M250 203L266 189L261 201')}
      {p(G, 'M179 128L201 109L237 103L264 117L276 141L245 130L210 142L190 166Z', 3)}
      {p(H, 'M190 128L202 112L235 106L257 117L218 117Z')}
      {cut('M193 144L211 126L242 121L264 132', 3, O)}
      <Stud x={231} y={113} />
      {tier === 2 && (
        <g>
          {p(
            Sea,
            'M138 186Q105 104 225 52L276 17L273 53L287 43L275 84L291 76L272 115L248 123L258 136L189 153Z',
            4.5,
          )}
          {p(Slate, 'M195 137L229 84L275 40L265 73L281 56L261 98L280 87L266 111L238 118L248 133Z')}
          {p(Jade, 'M151 141Q171 86 227 58L272 25L233 76L191 106Z')}
          {p(Ice, 'M168 115Q190 78 234 56L262 35L223 70Z')}
          {cut('M185 140L269 53M212 137L271 85M235 127L265 111', 3)}
          {p(G, 'M142 149L176 105L208 95L185 125L193 131L173 153Z', 3)}
        </g>
      )}
      <GatePaw at="translate(134 294) rotate(-5) scale(1.16 1.08)" />
      {p(Sea, 'M117 164L157 127L191 146L200 169L186 206L164 227L132 217L124 198L101 195Z', 4)}
      {p(Jade, 'M112 182L138 150L166 144L145 171L134 200Z')}
      {p(Slate, 'M151 202L182 163L193 167L181 204L161 217L142 211Z')}
      {p(
        G,
        'M113 186L126 163L160 142L186 151L193 174L170 208L146 218L136 212L164 191L176 164L164 157L136 169Z',
        2.8,
      )}
      <Stud x={165} y={198} />
      {tier === 3 ? (
        <>
          <GateHead at="translate(88 10) rotate(6 90 50) scale(.96)" crown />
          <GateHead at="translate(2 95) rotate(-6 84 82) scale(.98)" low />
          <Links
            route={[
              [210, 94, 52, 0.82],
              [218, 110, 80, 0.86],
              [218, 127, 101, 0.86],
              [211, 144, 123, 0.88],
              [198, 157, 148, 0.82],
              [181, 166, 160, 0.9],
              [162, 173, 168, 0.92],
              [144, 177, 145, 0.8],
              [132, 191, 118, 0.82],
            ]}
          />
        </>
      ) : (
        <GateHead
          at={tier === 2 ? 'translate(1 36) scale(1.12)' : 'translate(3 25) scale(1.2)'}
          crown={tier === 2}
          beak={tier === 2}
        />
      )}
    </>
  )
}

const Ochre = '#db8126',
  Honey = '#ffba42',
  Rust = '#973e1e',
  Pit = '#54202a'
function Blister({ at }: { at: string }) {
  return (
    <g transform={at}>
      {p(Rust, 'M-11-1Q-7-17 7-10Q16-2 8 8Q-5 15-11 2Z', 2.4)}
      {p(Ochre, 'M-10-1C-5-18 14-9 7 0Q-2 9-10 1Z')}
      {p(L, 'M-7-4Q-4-10 2-8L0-5Z')}
    </g>
  )
}

function MireEye({ at }: { at: string }) {
  return (
    <g transform={at}>
      {p(Pit, 'M-38-2C-35-42 37-50 45-5Q42 30 10 35C-23 40-38 25-38-2Z', 4)}
      {p('#f29236', 'M-31 0C-30-41 27-41 36-10C51 29-29 47-31 0Z', 3)}
      {p('#ffe7ac', 'M-31-3C-26-35 11-37 29-13C27 13-5 31-24 16Q-31 10-31-3Z')}
      {p('#b42a16', 'M-21 15C-36-9-7-37 12-17C33 8 0 39-21 15Z', 2)}
      {p(K, 'M-11-23Q-25 0-8 21Q6-4-11-23Z')}
      {p('#fffbe1', 'M-9-2C-12-14 0-18 3-10Q4-2-9-2ZM4-17L10-18L8-14Z')}
      {p(Ochre, 'M-41 11Q-46-41 4-44Q39-45 54-13C31-35-21-33-41 11Z', 3.5)}
      {p(Honey, 'M-39-8Q-29-52 26-35Q-19-39-39-8')}
      {cut('M-22 34Q19 54 46 18M29 41L38 35', 2.6)}
    </g>
  )
}

function Tendril({ at }: { at: string }) {
  return (
    <g transform={at}>
      {p(
        Rust,
        'M1 21C44 21 60-1 58-45C57-65 37-86 51-99Q63-109 66-94Q65-86 58-92Q59-79 71-87C88-105 54-136 32-109C5-79 60-27-4-30Z',
        4.7,
      )}
      {p(Ochre, 'M35-107Q56-126 71-103C61-119 39-105 40-90C38-68 72 0 1 14L-1-27C62-23 11-75 35-107Z')}
      {p(Honey, 'M29-78Q23-107 46-112Q21-100 35-77Q56-20 12-16Q50-32 29-78Z')}
      {cut('M52-85Q48-96 58-97M25 10Q43 6 50-14', 2.4)}
      {p(
        H,
        'M54-28Q58-37 59-26Q59-13 54-19ZM48-5Q55-12 55-5Q52 3 46 2ZM32 10Q41 4 42 9Q38 17 31 16Z',
        1.8,
      )}
    </g>
  )
}

function Maw({ at }: { at: string }) {
  return (
    <g transform={at}>
      {p(Pit, 'M-53-8C-43-36-12-28 16-18Q39-11 62-31Q56 4 35 25C3 87-76 59-53-8Z', 4.5)}
      {p(K, 'M-46 24Q-54-20-18-16L48-9L28 23L7 40Z')}
      {p('#9d3a34', 'M-42 37C-64-5 2-23-1 23Q28 14 32 24L9 47Q-23 61-42 37Z')}
      {p('#dc7055', 'M-48 21Q-45 4-27 4L-18 10Q-39 5-48 21ZM-6 24L8 23L-8 29Z')}
      {p(
        Bone,
        'M-51-11Q-35-31-10-21Q36-5 55-23L34 6L35-10L17 18L16-10L0 1L-4-14L-12 5L-24-17L-34 12L-38-13L-48 9Z',
        2.8,
      )}
      {p(Bone, 'M-42 40L-40 20L-28 42L-17 29L-11 42L2 25L9 33L26 14L24 42Q-13 72-42 40Z', 2.5)}
      {p(Ochre, 'M-53 27C-46 53-4 53 20 34L41 10C31 54-37 84-53 27Z', 2.8)}
    </g>
  )
}

function Overflow({ tier }: { tier: number }) {
  return (
    <>
      {tier > 1 && (
        <>
          <Tendril at="translate(99 122) rotate(-10) scale(-1.05 1.02)" />
          <Tendril at="translate(210 151) rotate(9) scale(.95 1.16)" />
        </>
      )}
      {tier === 3 && (
        <>
          <Tendril at="translate(158 151) rotate(22) scale(.82 1.32)" />
          <Tendril at="translate(224 180) rotate(67) scale(.58 .74)" />
        </>
      )}
      <Tendril at="translate(104 227) rotate(-7) scale(-1.13 .96)" />
      <Tendril at="translate(214 229) rotate(6) scale(1.12 1.08)" />
      {p(B, 'M77 187L237 189L241 250L219 282L204 284L191 273L129 273L117 284L86 280L87 257Z', 5)}
      {p(D, 'M92 209L229 211L236 243L211 277L197 264L129 265L102 275L91 253Z')}
      {p(O, 'M72 191Q165 166 246 192L234 251Q196 288 91 262L78 244Z', 5)}
      {p('#4f3934', 'M92 204L224 200L211 254Q182 274 107 255L86 238Z')}
      {p(
        G,
        'M84 228L113 232L120 262L97 256ZM125 231L152 234L154 265L130 261ZM178 225L186 227L182 262L174 264Z',
      )}
      {cut('M92 245Q164 272 227 243', 6)}
      {cut('M92 245Q164 272 227 243', 3, H)}
      {p(G, 'M64 170Q160 152 254 174L250 209Q164 245 67 209Z', 5)}
      {p(O, 'M76 190Q160 211 249 181L246 207Q163 239 70 206Z')}
      {cut('M70 194Q150 225 233 199', 4, H)}
      {[78, 103, 129, 161, 210, 237].map((x, i) => (
        <Stud key={x} x={x} y={204 + [0, 6, 11, 12, 9, 3][i]} />
      ))}
      {p(
        Rust,
        'M98 63Q111 43 140 55Q155 19 192 43Q215 46 223 74Q253 82 241 126Q263 135 248 169Q270 202 233 211Q222 222 216 249Q214 272 258 262Q290 251 310 281Q273 269 252 285Q201 306 180 267Q170 249 183 222Q185 192 154 191C101 213 140 264 102 241Q91 233 96 212Q84 191 72 232Q62 267 99 264Q139 266 168 288Q117 294 74 288Q25 286 37 236Q51 208 56 181Q42 147 62 129Q54 82 98 63Z',
        5,
      )}
      {p(
        Ochre,
        'M69 178Q49 138 73 129Q51 83 104 67Q119 44 145 60Q159 24 186 46Q214 45 218 80Q253 87 232 125Q250 142 239 167Q264 184 231 203Q195 235 221 265Q229 274 258 268Q275 258 297 276Q263 268 248 279Q197 293 190 260Q189 246 196 208Q180 154 135 176C93 200 122 258 103 234Q100 194 86 192Q67 190 56 227Q41 265 87 271Q123 270 155 285Q117 281 76 281Q27 278 48 230Z',
      )}
      {p(
        Honey,
        'M105 69Q116 46 151 64Q171 31 193 52Q179 49 161 72L184 79L158 78L111 95L81 80ZM64 121Q57 85 90 80L109 115L78 145ZM51 245Q52 192 78 186Q57 201 51 245ZM185 180Q218 188 204 234Q215 207 237 190Q245 166 227 155L225 178Q195 164 185 180Z',
      )}
      {p(
        Rust,
        'M164 50Q196 37 208 76Q169 52 164 63ZM184 133Q210 118 193 91Q218 109 209 135L193 145L226 138Q220 159 188 151L173 159Z',
      )}
      {cut(
        'M74 240Q66 260 100 259M44 264Q49 279 95 279M209 275Q217 284 242 277M71 160L58 170M202 173Q220 176 211 204',
        2.2,
      )}
      <Maw at="translate(116 145) rotate(5) scale(.95 .89)" />
      <MireEye
        at={
          tier === 1
            ? 'translate(107 85) rotate(12) scale(1.24 1.12)'
            : 'translate(102 91) rotate(18) scale(1)'
        }
      />
      {tier === 1 ? (
        <>
          <Blister at="translate(183 85) scale(1.34)" />
          <Blister at="translate(212 100) scale(.8)" />
          <Blister at="translate(203 76) scale(.64)" />
          {p(G, 'M137 34L185 10L210 16L226 43L217 55L160 71L141 62Z', 4)}
          {p(B, 'M151 39L194 21L214 43L158 58Z', 2.4)}
          {cut('M148 33L186 14L207 19', 3, L)}
          <Stud x={177} y={38} />
        </>
      ) : (
        <>
          <MireEye at="translate(173 66) rotate(-22) scale(.85)" />
          <MireEye at="translate(202 112) rotate(-27) scale(.66)" />
        </>
      )}
      {tier === 3 && (
        <>
          <MireEye at="translate(121 44) scale(.74)" />
          <MireEye at="translate(220 36) scale(.57)" />
          <Maw at="translate(213 167) rotate(27) scale(.6)" />
          <MireEye at="translate(230 247) scale(.49)" />
        </>
      )}
      <Blister at="translate(186 160) scale(.64)" />
      <Blister at="translate(211 249) scale(.55)" />
      <Blister at="translate(76 270) scale(.76)" />
      <Blister at="translate(92 277) scale(.45)" />
      <Blister at="translate(147 217) scale(.65)" />
      {p(
        L,
        'M69 106Q77 117 72 124Q65 121 69 106ZM52 249Q47 259 68 270Q45 267 52 249ZM193 216Q203 201 190 195Q198 193 199 203L196 224Z',
      )}
    </>
  )
}

const Plum = '#482e55',
  Silk = '#754580',
  Iris = '#a978b0',
  Pearl = '#ffdfad'

function SentryStaff({ tier }: { tier: number }) {
  return (
    <g transform="rotate(-3.8 60 275)">
      {p(O, 'M53 71L67 66L65 272L57 289L52 273Z', 4.3)}
      {cut('M56 84L55 251', 2.4, G)}
      {p(G, 'M47 63L72 63L77 79L51 95L45 91L46 82L64 75L51 76ZM52 252L67 245L70 264L57 285L48 263Z', 3.5)}
      {p(H, 'M50 66H65L46 72ZM52 256L64 251L57 276Z')}
      {cut('M53 107L68 99M53 117L68 109M53 196L64 190M53 211L65 205M53 228L65 222', 3.5, G)}
      {tier === 1 ? (
        <>
          {p(G, 'M57 73L30 47L37 32L55 48L78 45L87 19Q96 53 68 67Z', 4)}
          {p(Silk, 'M57 15L72 29L60 48L49 33Z', 3)}
          {p('#ebbbeb', 'M57 19L60 34L52 33Z')}
          <Links
            route={[
              [36, 55, 74, 0.62],
              [38, 67, 73, 0.6],
              [39, 80, 105, 0.64],
              [38, 93, 93, 0.65],
            ]}
          />
        </>
      ) : (
        <>
          <Links
            route={[
              [86, 52, 82, 0.76],
              [88, 67, 97, 0.7],
              [86, 81, 108, 0.66],
              [82, 94, 107, 0.7],
              [83, 108, 84, 0.69],
            ]}
          />
          {p(Plum, 'M20 22L42 34L60 18L79 33L95 19L90 51L61 74L31 59Z', 4)}
          {p(G, 'M25 18L38 45L54 48L60 59L80 39L92 18L92 47L64 74L37 65L21 41Z', 3)}
          {p(H, 'M24 27L36 53L48 55L59 68L40 62L25 40Z')}
          {p(Iris, 'M61 7L79 34L58 58L40 35Z', 4)}
          {p('#edcafd', 'M60 13L58 35L46 34Z')}
          {p(Silk, 'M58 35L74 34L58 53Z')}
          <Stud x={61} y={66} />
        </>
      )}
    </g>
  )
}

function Sentry({ tier }: { tier: number }) {
  return (
    <>
      {p(
        Plum,
        'M154 98Q206 67 232 107C313 121 271 180 314 196L298 196L311 211Q282 202 268 187Q286 239 309 244L283 248L300 267L273 257L276 272L235 249L241 269Q209 248 174 240L115 264L126 243L94 253L90 207Z',
        4.6,
      )}
      {p(
        Silk,
        'M194 111Q251 102 277 141Q273 151 301 193L271 170L283 183L241 155Q247 191 278 218Q223 195 208 159ZM212 201Q251 233 287 241L267 245L274 255Q238 225 222 229L238 245L209 229Z',
      )}
      {p(Iris, 'M209 111Q265 115 275 145L249 132L254 140L226 126ZM265 177L283 197L269 189Z')}
      {cut('M202 143Q267 208 264 222M275 233L287 238M229 200L250 216M255 163L272 185', 2)}
      {tier === 3 && (
        <>
          {p(
            Plum,
            'M162 63C194-40 270 39 307 15L299 39L310 43Q272 65 255 54Q282 83 310 73L300 86Q260 117 220 76L225 93L193 57Z',
            4.3,
          )}
          {p(
            Silk,
            'M180 47C212-8 265 46 301 22L287 40L296 43Q269 51 228 31L255 47L243 45Q233 56 282 83L298 81Q278 94 234 65L246 79ZM219 60L208 66L228 75Z',
          )}
          {p(Iris, 'M191 32Q213 0 260 28L236 22L255 32Q217 17 191 32Z')}
          {cut('M285 35L294 32M258 42L267 45M249 61L274 79', 2, H)}
        </>
      )}
      <SentryBoot at="translate(122 281) rotate(4) scale(.91 .95)" />
      <SentryBoot at="translate(203 294) rotate(-6) scale(1.03 1.1)" />
      {p(B, 'M106 103L80 117L70 140L49 139L43 171L75 186L119 156Z', 5)}
      {p(G, 'M107 89L80 101L68 129L95 151L123 127Z', 3.2)}
      {p(D, 'M87 109L75 126L96 142L108 120Z')}
      <SentryStaff tier={tier} />
      <Gauntlet at="translate(49 150) rotate(8) scale(.9)" />
      {p(
        Plum,
        'M111 130L187 117L211 180L243 212L210 217L190 231L172 205L143 258L117 231L119 211L91 227L80 218L107 167Z',
        4.4,
      )}
      {p(
        Silk,
        'M117 176L139 188L118 203L89 218L107 197ZM132 206L165 189L145 242L130 222ZM182 179L212 202L195 216Z',
      )}
      {cut('M122 211L121 228L142 250L168 200M184 207L194 225L222 207', 3.2, G)}
      {p(G, 'M99 114L171 83L207 115L185 178L143 192L105 176Z', 4)}
      {p(D, 'M104 129L166 117L196 136L177 176L144 187L111 172Z', 3)}
      {p(B, 'M116 145L133 146L175 128L167 151L137 164L120 161Z')}
      {cut('M107 147L137 155L180 137M111 161L141 170L175 154', 3.6, G)}
      {p(O, 'M102 168L132 178L184 163L192 177L148 194L107 188Z', 3)}
      {p(H, 'M131 174L147 171L154 190L136 194L126 188Z', 2.3)}
      {p(K, 'M133 181L144 178L148 186L136 189Z')}
      {p(Silk, 'M88 124Q95 97 143 95L194 84L209 115L159 131L129 148Q94 145 88 124Z', 4.5)}
      {p(Plum, 'M95 121L143 113L197 91Q173 127 140 127L155 129L125 142L96 135Z')}
      {cut('M97 131L123 136L164 122M170 119L177 115', 2.6, Iris)}
      {tier === 1 ? (
        <>
          {p(
            Plum,
            'M82 96L92 64Q89 29 166 16L162 25Q191 31 201 69L214 89L192 89L165 112L121 122L87 115Z',
            4.8,
          )}
          {p(Silk, 'M84 95L96 65Q96 34 158 21L151 28L173 36L198 83L161 63L185 83L172 84Q128 41 84 95Z')}
          {p(Iris, 'M104 56Q115 34 149 27L137 35L148 36Q122 39 104 56Z')}
          {p(K, 'M91 98Q118 49 165 89L151 112L107 120L94 112Z')}
          {cut('M85 106C111 46 145 62 176 97L165 96L156 106', 4.7, G)}
          {p(W, 'M108 111L149 96L139 118L114 125L102 116Z', 2.5)}
          {cut('M115 114L118 120M124 110L127 117M134 106L135 115', 2.6)}
        </>
      ) : (
        <>
          <Horn at="translate(110 72) rotate(18) scale(-1 .9)" />
          {p(B, 'M91 78Q85 35 144 30Q203 32 192 99L160 103L135 122L104 123L97 103L82 96Z', 5)}
          {p(W, 'M96 74Q100 35 151 36L175 46L143 44L119 60L119 73Z')}
          {p(D, 'M165 44L184 60L189 92L158 104L132 117L110 118L105 82L149 77Z')}
          {p(K, 'M86 76L115 86L173 57L151 100L112 109L87 96Z')}
          {p(G, 'M89 68L112 71L161 51L170 61L126 86L117 98L108 84L84 74Z', 3)}
          {cut('M91 71L110 76L157 57M112 76L116 89', 2.5, H)}
          {p(O, 'M97 102L113 97L154 87L149 111L118 129L101 120Z', 3)}
          {p(G, 'M100 103L115 101L121 123L105 116ZM118 102L147 92L136 112L123 122Z')}
          {cut('M106 106L109 116M114 105L117 118M127 103L125 114M137 100L133 110', 3.2)}
          <Horn at="translate(177 72) rotate(-6) scale(1.23 1.05)" />
          {tier === 3 && (
            <>
              {p(O, 'M92 55L88 13L112 35L134 4L147 34L181 7L170 52L113 73Z', 4)}
              {p(G, 'M93 24L103 46L113 42L132 13L137 45L168 24L153 47L112 65L97 50Z')}
              {p(H, 'M96 29L114 47L131 18L119 52L110 62Z')}
              {p(Iris, 'M130 30L139 44L126 58L118 46Z', 2.6)}
            </>
          )}
        </>
      )}
      {p('#d592ee', 'M98 87L109 94L109 100L100 96ZM120 93L150 79L140 95L120 100Z')}
      {p(Pearl, 'M99 89L106 94L101 94ZM123 94L146 83L132 94Z')}
      {p(B, 'M183 106L224 119L238 164L218 201L192 194L182 161Z', 4)}
      {p(D, 'M204 143L229 146L232 168L221 183L206 177L211 169Z')}
      {p(G, 'M191 163L236 142L243 160L226 193L193 187Z', 3)}
      {p(O, 'M207 163L235 152L235 164L222 185L209 182Z')}
      {cut('M197 164L228 151M199 178L211 177', 2.6, H)}
      <Gauntlet at="translate(202 202) rotate(-33) scale(1.07)" />
      {tier === 3 && (
        <>
          {p(O, 'M180 113L192 81L240 57L230 94L268 85L243 124L220 139Z', 4)}
          {p(H, 'M199 82L233 64L209 94L254 93L223 115Z')}
        </>
      )}
      {p(G, 'M159 116Q179 82 216 93L238 108L250 134L221 149L190 154L180 150Z', 4)}
      {p(B, 'M166 115Q181 87 214 97L230 110L240 132L201 144L188 140Z', 2.5)}
      {p(W, 'M171 114Q187 91 212 99L227 112L203 108L183 123Z')}
      {p(D, 'M192 125L217 111L235 129L200 142L188 138Z')}
      {cut('M166 110Q188 81 219 98M187 148L227 142', 2.8, H)}
      <Stud x={198} y={122} size={1.5} />
      <Stud x={225} y={128} />
      {tier > 1 && (
        <Links
          route={[
            [170, 116, 115, 0.74],
            [162, 132, 127, 0.78],
            [153, 144, 143, 0.72],
            [139, 150, 161, 0.76],
            [125, 151, 190, 0.72],
            [112, 145, 208, 0.7],
          ]}
        />
      )}
    </>
  )
}

interface MonsterProps {
  floor: number
  id?: string
  phase2?: boolean
}

function Bestiary({ id, phase2, floor }: MonsterProps) {
  switch (id) {
    case 'examiner':
      return <Examiner phase2={phase2} />
    case 'architect':
      return <Architect phase2={phase2} />
    case 'hr':
      return <Negotiator phase2={phase2} />
    case 'slime':
      return <Slime />
    case 'reaper':
      return <Reaper />
    case 'bigkey':
      return (
        <>
          <Cinder tier={1} />
          <GreatKey />
        </>
      )
    case 'twins':
      return <Twins />
    case 'disaster':
      return <Cinder tier={2} />
    case 'redisson':
      return (
        <>
          <Cinder tier={3} />
          {phase2 && (
            <g className="new-form">
              <g className="flame-vein">
                {cut(
                  'M101 143L103 157L95 161L105 171L99 188L115 174L122 179L132 161M187 101L206 88L204 103L231 84L237 91M242 143L227 171L250 166L234 193L259 186L254 207',
                  8,
                  '#932011',
                )}
                {cut(
                  'M101 143L103 157L95 161L105 171L99 188L115 174L122 179L132 161M187 101L206 88L204 103L231 84L237 91M242 143L227 171L250 166L234 193L259 186L254 207',
                  3,
                  '#ffda60',
                )}
              </g>
              <Flame at="translate(205 88) rotate(15) scale(1.16)" />
              <Flame at="translate(250 97) rotate(30) scale(.95)" />
            </g>
          )}
        </>
      )
    case 'ghost':
      return <Ghost />
    case 'vampire':
      return <Vampire />
    case 'spider':
      return <Spider />
    case 'mvcc':
      return (
        <>
          <GateBeast tier={1} />
          <Dial at="translate(158 179) rotate(-14) scale(.83)" />
        </>
      )
    case 'innodb':
      return (
        <>
          <GateBeast tier={3} />
          {phase2 && (
            <g className="new-form">
              <ArmoredPhase />
            </g>
          )}
        </>
      )
    case 'gargoyle':
      return <GateBeast tier={2} />
    case 'leak':
      return <Overflow tier={1} />
    case 'death':
      return <Death />
    case 'gc':
      return <Overflow tier={2} />
    case 'fullgc':
      return (
        <>
          <Overflow tier={3} />
          <Links
            route={[
              [73, 217, 23, 0.81],
              [90, 223, 14, 0.83],
              [107, 227, 10, 0.87],
              [126, 230, 4, 0.87],
              [174, 230, -5, 0.87],
              [190, 226, -12, 0.84],
              [207, 221, -18, 0.83],
              [226, 214, -24, 0.86],
            ]}
          />
          <Dial at="translate(150 231) rotate(9)" reverse={phase2} />
        </>
      )
    case 'assassin':
      return <Assassin />
    case 'philosopher':
      return <Philosopher />
    case 'foreman':
      return <Sentry tier={1} />
    case 'trainer':
      return <Sentry tier={2} />
    case 'aqs':
      return (
        <>
          {phase2 && (
            <g className="new-form">
              <g className="shadow-guard">
                {[1, -1].map((side) => (
                  <g
                    key={side}
                    transform={`translate(${side === 1 ? 34 : 286} ${side === 1 ? 37 : 30}) scale(${side} 1)`}
                  >
                    <path
                      d="M-31 98L-22 54L-9 42L-23 12L-20 -12L-3 4L19 -12L16 18L9 40L26 55L30 109Z"
                      fill="#2b1929"
                      stroke="#b57865"
                      strokeWidth="4"
                    />
                    <path
                      d="M-16 13L4 23L0 32L-14 24ZM7 21L14 15L12 24L6 30Z"
                      fill="#fed58a"
                      stroke="none"
                    />
                    <path d="M-29 62L-23 23L-14 33L-22 52L-18 139" stroke="#bd8051" strokeWidth="4" />
                  </g>
                ))}
              </g>
            </g>
          )}
          <Sentry tier={3} />
        </>
      )
  }
  // Keep fixed-floor encounters and the original title illustration available.
  const tier = ((floor - 1) % 3) + 1
  if (floor < 4) return <Cinder tier={tier} />
  if (floor < 7) return <GateBeast tier={tier} />
  if (floor < 10) return <Overflow tier={tier} />
  return <Sentry tier={tier} />
}

function Dial({ at, reverse }: { at: string; reverse?: boolean }) {
  return (
    <g transform={at}>
      {p(G, 'M-11-26L-10-36L7-36L10-26L29-9L27 12L9 28L-15 25L-30 9L-28-13Z', 4)}
      {p(H, 'M-26-10L-11-24L8-24L24-9L10-16L-18-6L-21 12Z')}
      <circle r="21" fill={D} strokeWidth="3" />
      {cut('M0-17L0-14M0 14L0 17M-17 0L-14 0M14 0L17 0', 2.7, H)}
      {reverse ? (
        <g className="new-form">
          <circle r="23" stroke="#ffd86a" strokeWidth="3" fill="#412118" />
          <g className="dial-hand">{cut('M-6 -8L0 0L0-21', 4.2, '#fff1b9')}</g>
        </g>
      ) : (
        cut('M-9-11L0 0L9-3', 3.8, L)
      )}
      <Stud x={0} y={0} size={0.86} />
    </g>
  )
}

export function Monster(props: MonsterProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 300"
      aria-hidden="true"
      preserveAspectRatio="xMidYMax meet"
      stroke={K}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <Bestiary {...props} />
    </svg>
  )
}
