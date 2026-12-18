import { memo } from 'react'
import type { Gender } from '../engine/types'
import './characters.css'

type Props = { gender?: Gender; avatar?: boolean }

export const Hero = memo(function Hero({ gender = 'male', avatar = false }: Props) {
  const female = gender === 'female'
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={avatar ? (female ? '65 2 125 125' : '83 7 125 125') : '0 0 280 320'}
      className={avatar ? 'hero-portrait' : 'hero-body'}
      role="img"
      aria-label={female ? '女求职者，手持符笔的铜发游侠' : '男求职者，手托符文书的兜帽骑士'}
      stroke="#110f14"
      strokeWidth="4.6"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {female ? <QuillBearer /> : <CodexBearer />}
    </svg>
  )
})
function CodexBearer() {
  return (
    <g>
      {/* A split muffler rippling behind the hood. */}
      <g className="hero-muffler">
        <path
          fill="#79212a"
          d="M119 113C87 115 62 92 46 88L52 86C29 84 14 77 4 58Q13 63 20 61L10 38C28 53 53 38 73 57L69 48C98 59 94 91 119 96Z"
        />
        <path
          fill="#601d26"
          d="M109 101C85 113 69 100 46 104S15 129 3 130L21 134L10 151C28 149 39 125 58 134L51 138C80 144 96 123 116 120Z"
        />
        <g stroke="none">
          <path
            fill="#b63231"
            d="M99 99C74 92 70 77 51 76Q24 77 16 66L34 70Q21 59 18 50C44 57 58 44 80 70L76 56C88 65 88 86 99 99Z"
          />
          <path fill="#e75639" d="M19 50C39 56 51 48 63 56Q70 60 75 67C51 53 48 67 27 59Z" />
          <path fill="#ff9250" d="M28 53C51 52 53 49 65 57L52 55L56 57Z" />
          <path fill="#441b25" d="M25 74C43 81 61 69 83 92L64 82L70 88Q56 82 45 81Z" />
          <path
            fill="#b33331"
            d="M16 131C36 120 33 106 59 105L86 108C69 111 58 112 45 122L52 120Q36 129 21 140L27 131Z"
          />
          <path fill="#e95835" d="M29 124C46 101 58 106 75 108Q47 109 29 124Z" />
          <path
            fill="#381921"
            d="M38 129Q56 117 78 118L69 125L85 122Q76 132 63 135L68 130Q52 124 38 129Z"
          />
          <path fill="#35151f" d="M48 67L60 64L56 68L78 79L63 74ZM36 62L47 64L42 66Z" />
        </g>
      </g>
      {/* Coat tails. */}
      <path
        fill="#211c27"
        d="M124 128C93 145 94 201 44 214L53 216Q28 239 5 244Q22 253 45 249L34 261C57 254 68 267 95 244L94 251Q127 232 138 204L143 229L160 262L167 253L179 265Q181 228 165 189Z"
      />
      <g stroke="none">
        <path fill="#82242a" d="M115 167C92 227 66 243 28 246L49 239L27 241C55 226 65 202 91 192Z" />
        <path fill="#bc352f" d="M96 185L76 219L77 212C58 231 46 235 29 240L54 226L50 227Z" />
        <path fill="#4c1921" d="M112 173L113 214L83 239L85 230L49 252L56 245Q83 236 98 202Z" />
        <path
          fill="#a1643e"
          d="M109 179Q89 227 57 239Q88 224 103 183ZM144 202L165 250L171 244L171 249L165 256L148 221Z"
        />
      </g>
      {/* Forward leg and boot. */}
      <path
        fill="#302b33"
        d="M122 198L162 190L195 218L193 225L200 240L191 265L198 287Q220 290 226 300L225 307L178 309L162 305L162 294L166 281L159 255L143 244L122 237Z"
      />
      <path
        stroke="none"
        fill="#171721"
        d="M143 201L181 211L163 227L178 225L169 232L179 236L164 249L145 235L125 230Z"
      />
      <path
        stroke="none"
        fill="#554d4e"
        d="M156 206L168 204L183 216L161 221L172 216ZM156 241L169 237L163 243Z"
      />
      <path
        fill="#593424"
        strokeWidth="3.4"
        d="M159 247L195 238L191 253L197 282L205 290L190 299L162 298Q173 280 159 247Z"
      />
      <path
        fill="#353740"
        strokeWidth="3.2"
        d="M159 256Q182 259 194 248L197 280L188 289L169 286L164 276Z"
      />
      <path
        fill="#463b36"
        strokeWidth="3.4"
        d="M166 287L181 291L197 282L202 289Q224 290 225 302L195 305L163 301Z"
      />
      <path
        fill="#4a4750"
        strokeWidth="3.4"
        d="M160 233Q170 222 187 222L199 231L197 247L180 256L159 250L156 241Z"
      />
      <g stroke="none">
        <path
          fill="#201e26"
          d="M159 238L180 249L194 240L187 250L180 253L161 247ZM165 257L178 264L187 257L177 272L168 269ZM169 274L185 280L189 287L170 284Z"
        />
        <path
          fill="#8e663f"
          d="M161 238L172 227L189 224L196 230L185 228L178 247L174 234ZM192 256L194 279L189 283L188 263ZM199 291L214 294L222 299L208 297L199 300Z"
        />
        <path
          fill="#d7a761"
          d="M177 227L186 224L192 227L181 229L179 237ZM192 259L193 273L190 279ZM202 291L214 293L219 297L203 295Z"
        />
        <path
          fill="#17141a"
          d="M164 297L182 297L194 291L183 302L164 301ZM171 235L166 240L170 238ZM189 232L184 241L188 238Z"
        />
      </g>
      <path
        fill="none"
        strokeWidth="2.4"
        d="M166 271L179 276L194 270M190 301L196 290M161 300Q193 307 225 301"
      />
      {/* Near leg in a wide, braced stance. */}
      <path
        fill="#3b3942"
        d="M107 185L146 213L116 243L119 249L106 263L97 265L80 293L92 299Q104 299 105 311L99 316L68 317L49 312L36 311L36 302L42 289L57 279L74 238L82 236L88 223L86 220Z"
      />
      <path
        fill="#1d1c26"
        stroke="none"
        d="M137 206L140 216L113 241L89 232L104 231L97 225L109 222L91 216Z"
      />
      <path
        fill="#60544c"
        stroke="none"
        d="M109 213L95 223L111 218L107 223L121 218ZM98 227L112 225L105 229Z"
      />
      <path
        fill="#68402c"
        strokeWidth="3.7"
        d="M74 239L106 255L90 274L81 295L68 300L46 287L57 275L66 251Z"
      />
      <path
        fill="#333945"
        strokeWidth="3.6"
        d="M66 250L80 249L100 262L86 283L82 293L69 297L50 284L61 270Z"
      />
      <path fill="#474b54" strokeWidth="3.5" d="M76 230L94 227L111 235L113 249L100 263L77 257L66 248Z" />
      <path
        fill="#543427"
        strokeWidth="3.8"
        d="M58 278L81 289L83 298L97 302Q104 305 104 312L76 314L37 304L41 291Z"
      />
      <g stroke="none">
        <path
          fill="#1a1a21"
          d="M78 233L82 241L99 249L110 243L108 251L99 260L79 255L69 247ZM66 255L74 260L68 273L85 284L80 291L53 282L65 266L60 268ZM45 293L54 288L66 294L63 300L72 298L70 310L39 303Z"
        />
        <path
          fill="#748087"
          d="M72 244L78 232L94 230L106 235L87 237L80 250L80 238ZM68 261L76 262L71 272L78 278L58 280Z"
        />
        <path fill="#bcbba5" d="M80 233L92 229L100 233L85 234L80 241ZM66 266L71 265L65 274L61 275Z" />
        <path
          fill="#92542d"
          d="M78 255L97 257L111 245L106 255L99 262ZM59 282L85 273L88 278L62 289L57 288ZM41 296L48 289L65 292L49 294ZM83 301Q99 301 101 309L78 309Z"
        />
        <path
          fill="#f2be78"
          d="M100 260L109 250L103 259ZM80 276L86 274L83 279L73 282ZM84 301L94 303L99 307L85 305Z"
        />
        <path fill="#171419" d="M89 248L106 237L100 244L97 245L96 248ZM86 244L97 239L90 244Z" />
      </g>
      <path
        fill="none"
        strokeWidth="2.2"
        d="M58 281L90 272M60 290L86 281M55 295L76 289M66 307L77 299M37 304Q77 315 104 311M51 309L53 312M59 311L61 314"
      />
      <path fill="#c38648" strokeWidth="2.2" d="M65 279L72 276L77 284L69 288Z" />
      {/* Doublet and tucked sash. */}
      <path
        fill="#363740"
        d="M93 109L148 96L173 118L172 161L163 183L176 208L161 217L156 214L142 234L125 229L116 236L88 221L97 189L85 153Z"
      />
      <path
        fill="#1b1920"
        stroke="none"
        d="M94 132L135 128L131 156L155 157L167 146L163 163L153 180L157 203L167 209L159 214L151 205L139 226L127 215L118 227L94 218L99 191L92 171Z"
      />
      <path
        fill="#771f28"
        strokeWidth="3"
        d="M132 178L154 180L158 215L148 238L137 233L132 240L123 218Z"
      />
      <path fill="#b5362b" stroke="none" d="M137 202L147 202L142 224L131 232L135 216L129 222Z" />
      <path
        fill="#c08b4c"
        stroke="none"
        d="M127 222L133 235L137 230L147 235L154 221L146 232L137 227L133 232Z"
      />
      <path
        fill="#49474a"
        strokeWidth="3.2"
        d="M102 129L163 114L171 133L164 152L148 167L113 164L98 150Z"
      />
      <path fill="#717175" stroke="none" d="M120 143L154 127L160 133L151 152L128 154L141 148Z" />
      <path
        fill="#2a2630"
        stroke="none"
        d="M116 145L124 149L124 159L146 164L167 144L165 151L147 169L115 166Z"
      />
      <path fill="#7d4527" strokeWidth="3.4" d="M103 171L145 119L157 123L118 179Z" />
      <path fill="#cc8446" stroke="none" d="M110 167L140 129L149 125L122 158L123 154Z" />
      <path fill="#69402b" strokeWidth="3.4" d="M94 166Q131 185 164 171L167 190Q137 204 94 187Z" />
      <path
        fill="none"
        stroke="#c0834b"
        strokeWidth="2"
        d="M109 175L131 180M158 177L163 175M121 190L136 192"
      />
      <path fill="#cb8b46" strokeWidth="3" d="M134 178L154 176L157 195L137 198L132 191Z" />
      <path fill="#4a2b20" strokeWidth="1.8" d="M139 183L150 181L152 191L140 192Z" />
      <path
        fill="#ffe093"
        stroke="none"
        d="M135 180L152 178L153 181L139 182L137 190ZM145 186L155 184L156 187L146 188Z"
      />
      <path fill="#77452a" strokeWidth="3" d="M97 172L122 180L119 204L110 209L85 200L89 183Z" />
      <path fill="#97542b" strokeWidth="2.4" d="M94 171L122 178L122 189L104 193L89 181Z" />
      <path fill="#47291f" stroke="none" d="M90 185L104 195L118 192L112 205L88 198Z" />
      <path fill="#f2c173" strokeWidth="2" d="M104 184L109 185L109 190L103 189Z" />
      {/* Raised forearm. The tome rests on the upturned fingers. */}
      <path
        fill="#292630"
        d="M153 119L173 122L186 150L185 167L197 173L222 160L240 181L204 199L181 202L160 191L152 169L164 148Z"
      />
      <path fill="#65442f" strokeWidth="3.1" d="M162 162L181 152L193 174L184 187L163 190L150 176Z" />
      <path fill="#4e4844" strokeWidth="3" d="M173 182L201 172L212 194L182 203L163 193Z" />
      <path
        fill="#1e1c22"
        stroke="none"
        d="M160 172L183 165L190 173L178 183L176 191L200 186L180 199L162 193L168 188L156 186Z"
      />
      <path fill="#bb8146" stroke="none" d="M178 189L187 181L204 185L206 193L181 198L197 192L187 192Z" />
      <path fill="#70412a" strokeWidth="3.1" d="M192 174L202 168L218 192L206 199L192 187Z" />
      <path fill="#ce8947" stroke="none" d="M196 179L202 174L211 191L206 195L209 190Z" />
      {/* Braced arm and iron gauntlet. */}
      <path fill="#452b26" d="M84 132Q60 143 47 166L45 178L57 196L80 189L84 167L102 153Z" />
      <path fill="#17161d" stroke="none" d="M81 144L55 159L56 165L64 161L59 169L74 173L92 158Z" />
      <path fill="#805138" stroke="none" d="M58 158L68 148L83 148Z" />
      <path fill="#515460" strokeWidth="3.5" d="M50 155Q64 150 79 167L86 182L58 196L42 174L39 170Z" />
      <path fill="#2c2e39" strokeWidth="3.2" d="M48 181Q53 166 76 163L86 182L82 190L63 199Z" />
      <path
        fill="#16151b"
        stroke="none"
        d="M47 175L61 159L77 166L61 166L51 182ZM53 182L66 177L59 184L72 181L82 192L64 195Z"
      />
      <path
        fill="#808586"
        stroke="none"
        d="M43 170L52 157L65 159L54 160L46 174ZM55 177L62 169L75 166L78 171L67 171Z"
      />
      <path fill="#c4b293" stroke="none" d="M47 166L52 157L61 159L54 160ZM63 169L75 166L68 170Z" />
      <path fill="#765039" strokeWidth="3" d="M47 183L66 172L81 171L86 181L72 184L54 195Z" />
      <path fill="#ce8b46" stroke="none" d="M50 184L68 173L79 173L71 177L56 182L55 187Z" />
      <path
        fill="#453b3a"
        strokeWidth="3.8"
        d="M57 194L71 181L81 179L96 191L92 198L92 205L86 212L73 214L61 208Z"
      />
      <path fill="#1a161a" stroke="none" d="M59 194L74 196L83 188L90 199L84 209L71 211L62 207Z" />
      <path fill="#626269" strokeWidth="2.8" d="M56 194L67 182L76 189L70 201L57 199Z" />
      <path fill="#584f47" strokeWidth="2.5" d="M69 183L79 179L92 187L90 194L84 196L75 189Z" />
      <path fill="#988471" stroke="none" d="M59 194L66 185L70 188L65 188ZM74 184L79 181L88 187L80 185Z" />
      <path
        fill="#625044"
        stroke="none"
        d="M77 197L82 198L79 206L86 202L85 208L78 210L72 208ZM63 201L70 202L67 206Z"
      />
      <path
        fill="none"
        strokeWidth="2"
        d="M68 209L72 200M75 211L81 199M83 210L88 202M78 190L82 184M48 170L51 166M56 164L54 168"
      />
      {/* Layered shoulder, edge binding and a chased chevron. */}
      <path
        fill="#464751"
        strokeWidth="3.5"
        d="M61 146L73 131L99 125L116 144L107 161L92 167L77 156L58 155Z"
      />
      <path fill="#24242c" stroke="none" d="M60 153L82 149L110 147L105 157L92 164L79 154Z" />
      <path fill="#c4874e" stroke="none" d="M63 150L80 151L93 161L104 156L107 151L91 157L79 150Z" />
      <path
        fill="#494d56"
        d="M63 142Q73 106 98 105Q118 102 128 125L124 145L114 155L95 154L80 146L59 148Z"
      />
      <path
        fill="#22232c"
        stroke="none"
        d="M63 144L84 137L89 142L82 123L103 128L111 111L124 127L121 143L112 151L96 150L82 143Z"
      />
      <path
        fill="#717981"
        stroke="none"
        d="M67 138L75 122L88 111L104 109L113 118L89 116L81 125L84 124L82 131Z"
      />
      <path fill="#b7b399" stroke="none" d="M72 132L77 121L92 110L102 110L90 115L87 120L86 117Z" />
      <path
        fill="#8d582f"
        strokeWidth="2.3"
        d="M60 143Q86 137 94 146L112 147L125 135L124 145L114 156L94 154L81 147L60 149Z"
      />
      <path
        fill="#e6ac60"
        stroke="none"
        d="M65 143L82 142L94 147L108 149L94 150L82 145L61 147ZM115 149L123 140L121 146L115 153Z"
      />
      <path fill="#d4964c" strokeWidth="2.1" d="M88 121L101 128L115 117L107 133L97 139Z" />
      <path fill="#fce0a0" stroke="none" d="M92 125L101 129L111 122L101 134Z" />
      <path
        fill="#16151a"
        stroke="none"
        d="M70 139L79 126L74 138ZM81 135L86 130L84 136ZM109 144L118 133L114 142ZM83 154L93 159L97 159L92 161Z"
      />
      <path
        fill="#c4925b"
        strokeWidth="1.8"
        d="M82 133L85 131L88 133L86 136L83 136ZM112 138L115 135L117 137L116 140L113 141Z"
      />
      {/* Cowl. Light falls along the turned, stitched edge. */}
      <path
        fill="#383c46"
        d="M102 112Q78 108 65 92L77 91Q69 78 69 65L74 70C72 58 83 41 76 25L89 29C94 16 111 17 117 11Q141 -1 162 11Q176 13 185 28L194 41Q205 48 206 61L193 60L193 83L184 106L161 123Z"
      />
      <path
        fill="#1b1c26"
        stroke="none"
        d="M79 86L89 92L81 71L101 75L100 32L136 22L156 25L183 38L197 46L203 57L190 54L190 78L170 111L114 111L77 99L71 94L85 95Z"
      />
      <path
        fill="#555e69"
        stroke="none"
        d="M79 69L84 47L87 51L80 30L91 33Q101 19 119 13L140 9L133 17Q154 11 174 25L161 25L178 35L145 26L114 39L100 55L108 54L101 66L94 91L86 75L90 80L89 64L84 76Z"
      />
      <path
        fill="#80878b"
        stroke="none"
        d="M83 33L95 31L91 37L86 36L91 49ZM93 30L103 22L125 12L148 8L164 14L152 13L158 17L136 15L119 24L127 17L109 23L96 36Z"
      />
      <path
        fill="#d1b586"
        stroke="none"
        d="M108 21Q136 3 157 13L148 11L128 14ZM163 14L176 20L188 38L180 31Z"
      />
      <path
        fill="#16151c"
        stroke="none"
        d="M77 78L81 55L84 51L84 60L88 56L84 77L84 69ZM87 86L101 102L80 98L90 97ZM94 37L107 23L101 32L104 30L99 36L96 36ZM95 42L98 39L92 51ZM110 34L133 20L128 26ZM143 15L155 13L150 16Z"
      />
      <path
        fill="#0f0f15"
        strokeWidth="3"
        d="M99 101Q99 69 118 48Q134 30 158 33Q181 34 201 56L190 71L186 94L172 113L139 123Z"
      />
      {/* Jaw, a warm reflected light from below and planes of shadow. */}
      <path
        fill="#c6794a"
        strokeWidth="3"
        d="M126 60L169 42L189 51L194 67L190 81L192 86L188 94L185 102L172 113L160 112L140 103L126 93L116 87L115 77L121 74L127 78Z"
      />
      <path
        fill="#80432e"
        stroke="none"
        d="M119 78L127 81L131 64L184 49L190 59L180 68L176 75L169 71L164 76L148 74L140 84L145 92L138 92L147 103L131 94L123 88Z"
      />
      <path
        fill="#efa659"
        stroke="none"
        d="M144 86L151 81L161 83L171 77L174 75L176 71L190 62L188 81L185 83L190 85L185 99L172 109L163 109L152 102L160 102L153 96L158 96L161 92L149 92Z"
      />
      <path
        fill="#ffd782"
        stroke="none"
        d="M150 86L166 83L170 80L168 87L157 90ZM180 81L186 87L179 88ZM173 105L183 97L186 91L184 100L172 110L165 108Z"
      />
      <path
        fill="#9d4930"
        stroke="none"
        d="M168 78L171 85L168 89L178 90L174 86L174 79ZM158 95L175 93L180 95L163 101L166 98Z"
      />
      <g stroke="#231317" strokeWidth="1.6">
        <path fill="#fff1bf" d="M140 71Q148 69 154 73L165 78Q158 84 151 81L144 77Z" />
        <path fill="#fff1bf" d="M179 76L191 68Q190 76 186 78L181 79Z" />
      </g>
      <path
        fill="#271618"
        stroke="none"
        d="M136 64L144 64L163 71L169 70L166 76L146 69L139 68ZM137 71Q150 66 166 78L161 77L161 80Q155 85 151 79L151 74L144 73L146 77ZM178 71L190 60L194 61L192 66L179 74ZM178 77L192 65L192 69L188 72L188 76L184 79L181 77Z"
      />
      <path fill="#ffb544" stroke="none" d="M153 77L159 79L156 81L153 80ZM184 75L187 74L185 77Z" />
      <path stroke="none" fill="#fff5c2" d="M157 75L160 75L160 77L158 78ZM185 71L187 71L187 73L185 73Z" />
      <path
        stroke="none"
        fill="#46251d"
        d="M176 75L181 82L185 85L183 87L177 88L181 85ZM170 88L174 90L170 90ZM158 97L159 94Q162 97 169 96L178 94L181 95L167 99Q163 99 160 96ZM168 102L175 100L173 102ZM140 83L147 86L146 88ZM150 93L153 86L153 91L155 89L151 97Z"
      />
      <path stroke="none" fill="#fff2b1" d="M164 98L177 96L174 98L166 99ZM182 89L188 86L186 90Z" />
      {/* Broken, wind-swept bangs, sideburns and hood lining. */}
      <path
        fill="#211a1d"
        strokeWidth="2.4"
        d="M111 92L112 61L125 48L134 41L129 36L161 31L183 39L191 49L196 60L188 56L185 60L182 51Q178 62 171 64L172 58Q165 68 156 68L158 62L149 65L155 53Q140 64 136 77L135 70L132 83L136 92L128 87L127 97L121 91L111 96Z"
      />
      <path
        fill="#51352b"
        stroke="none"
        d="M140 54L150 46L167 41L159 54L163 52L154 60L157 50L145 57L150 52ZM164 61L176 44L178 51L174 57L175 52ZM183 47L189 53L186 54ZM122 70L133 54L129 66L127 62L124 83Z"
      />
      <path
        fill="#b76837"
        stroke="none"
        d="M154 59L158 51L157 57ZM161 63L172 52L167 60ZM174 59L180 49L179 55ZM135 69L145 58L137 70Z"
      />
      <path
        fill="#3a3b46"
        strokeWidth="3.6"
        d="M99 102Q95 76 114 47Q128 26 150 21C167 17 179 28 191 39Q202 47 206 60L196 58Q178 38 156 42Q132 49 125 67Q116 86 130 107L119 113Z"
      />
      <path
        fill="#6e7679"
        stroke="none"
        d="M104 77Q110 44 139 30L153 24L171 25L178 31L164 29L170 33L146 31L129 43L137 40L119 53L120 48ZM104 84L116 67L113 86L118 102L105 95Z"
      />
      <path
        fill="#aaaea0"
        stroke="none"
        d="M118 47L134 31L153 24L163 25L143 30L135 36L137 32L125 43ZM105 86L112 75L108 91Z"
      />
      <path
        fill="#7e4e2b"
        strokeWidth="2.3"
        d="M128 110C112 87 115 68 132 51Q145 37 160 36Q183 32 199 55L204 58L195 57Q176 40 160 44Q142 47 129 67Q121 82 136 105Z"
      />
      <path
        fill="#ebae59"
        stroke="none"
        d="M120 84Q119 65 133 52Q149 35 168 37L184 42L196 54L178 43L165 42L168 40L156 42Q136 47 127 66ZM123 87L133 103L128 104Z"
      />
      <path
        fill="#ffe099"
        stroke="none"
        d="M136 51L151 40L164 38L174 40L158 41ZM185 42L195 48L201 56L196 54ZM127 65L131 57L135 55Z"
      />
      <path
        fill="none"
        strokeWidth="1.65"
        d="M113 68L117 70M116 61L120 64M120 56L123 59M127 48L129 51M134 43L135 46M180 33L185 36"
      />
      {/* Wrapped scarf with a high collar. */}
      <path
        fill="#84212b"
        strokeWidth="4"
        d="M80 100L87 90L105 90Q131 99 151 106L171 112L182 109L178 123L166 134L147 139L142 136L128 137L111 123L90 117Z"
      />
      <path
        fill="#bd342f"
        stroke="none"
        d="M86 101L91 92L111 94Q139 108 164 111L174 114L165 121L147 119L153 122L123 114L107 106L113 112Z"
      />
      <path
        fill="#641c24"
        stroke="none"
        d="M92 108L112 113L130 125L125 119L146 128L163 126L175 119L176 124L161 133L145 136L130 134L113 120L95 115Z"
      />
      <path
        fill="#351921"
        stroke="none"
        d="M100 106L125 116L118 115L130 122L117 118ZM124 123L143 131L157 130L148 136L130 133ZM151 123L165 121L171 117L166 123Z"
      />
      <path
        fill="#ec5937"
        stroke="none"
        d="M90 94L104 92L142 107L130 105L147 112L128 108L108 99L105 101ZM127 113L151 118L160 115L178 113L168 118L148 121ZM150 136L164 130L171 125L168 131Z"
      />
      <path fill="#ffb656" stroke="none" d="M136 104L166 112L177 111L165 115Z" />
      {/* Loose leaves and sparks gather over the open spellbook. */}
      <g className="hero-embers" stroke="none">
        <path
          fill="#f29632"
          d="M212 118Q209 110 204 105Q215 108 217 114L218 101Q229 111 227 120Q234 106 250 103L243 116L228 130ZM221 90L224 83L226 94ZM251 90L261 77L256 86Z"
        />
        <path
          fill="#ffc855"
          d="M205 94L202 82L197 79L202 77L203 67L207 76L212 78L207 81ZM241 97L236 84L228 82L235 79L236 66L241 78L248 80L242 84ZM258 103L257 97L254 96L257 94L258 88L260 94L265 95L260 98Z"
        />
        <path
          fill="#fff6bb"
          d="M205 84L203 79L204 75L206 79ZM238 87L237 82L234 81L237 80L237 74L240 81ZM218 117L220 110L224 120L232 115L227 125Z"
        />
        <path
          fill="#ffcf58"
          d="M217 65L218 59L221 64L220 69ZM247 59L251 54L251 59ZM271 81L273 77L275 82L272 84ZM234 102L237 99L239 103L236 105Z"
        />
      </g>
      <path
        fill="#852328"
        strokeWidth="3"
        d="M242 166L254 162L258 182L270 196L260 193L258 202Q244 191 242 166Z"
      />
      <path fill="#d9492c" stroke="none" d="M246 175L253 170L255 183L265 193L255 189L256 197L248 186Z" />
      <path fill="#ffba50" stroke="none" d="M251 188L255 184L257 186L253 191Z" />
      <path
        fill="#603022"
        strokeWidth="4.4"
        d="M162 126L221 133L270 105L276 159L238 188Q233 193 225 191L171 182Z"
      />
      <path
        fill="#e5a544"
        strokeWidth="2.8"
        d="M164 128L168 117Q204 115 223 131Q230 114 264 99L268 107L224 141Z"
      />
      <path
        fill="#ffdf81"
        strokeWidth="2.1"
        d="M168 124L175 113Q197 114 212 124Q199 112 189 108Q212 108 223 126Q238 101 255 98L245 109L263 104L258 116L225 141Z"
      />
      <path
        fill="#fff8be"
        stroke="none"
        d="M170 124L184 120Q209 120 220 131L222 135L211 128L217 131L186 125L202 129L171 128ZM227 130L248 110L241 120L260 108L252 121L243 123L233 135L237 125ZM210 118L197 110L212 116L220 127Z"
      />
      <path
        fill="#df9a37"
        stroke="none"
        d="M169 123L189 120L179 123L195 123L211 128L190 125L171 126ZM227 132L242 114L233 127L246 118Z"
      />
      {/* Tooled leather covers. */}
      <path fill="#673426" strokeWidth="3.5" d="M222 137L269 108L275 158L234 188L226 189Z" />
      <path fill="#3e201b" stroke="none" d="M233 139L263 120L267 155L239 175Z" />
      <path
        fill="#db9038"
        strokeWidth="1.9"
        d="M249 127L269 111L271 130L266 128L263 123L257 123ZM259 167L264 156L271 148L274 158Z"
      />
      <path
        fill="#ffe78c"
        stroke="none"
        d="M255 125L268 114L268 120L264 118ZM267 156L271 152L272 159L266 163Z"
      />
      <path
        fill="none"
        stroke="#b87a34"
        strokeWidth="1.8"
        d="M243 134L262 122L266 154L243 170ZM247 141L254 146L252 157L260 143L253 141L255 134Z"
      />
      <path fill="#853520" strokeWidth="4" d="M162 125L219 134L229 189L172 181Z" />
      <path fill="#ba5a29" stroke="none" d="M164 128L216 136L222 157Q210 139 176 139L171 167Z" />
      <path fill="#561e1c" stroke="none" d="M172 136L213 143L221 180L179 174Z" />
      <path fill="none" stroke="#eca03d" strokeWidth="1.9" d="M169 132L213 139L221 182L177 176Z" />
      <path
        fill="#946638"
        strokeWidth="2.4"
        d="M162 125L180 128L173 134L171 142L165 145ZM199 132L218 134L220 151L214 147L209 138ZM172 164L180 172L186 182L172 180ZM205 184L213 180L222 170L225 187Z"
      />
      <path
        fill="#ffd276"
        stroke="none"
        d="M164 127L176 129L169 132L167 140ZM205 134L216 136L217 143L214 138ZM174 169L179 176L183 180L175 178ZM214 183L221 174L222 180Z"
      />
      <g fill="none" strokeWidth="4">
        <path stroke="#a7431c" d="M187 149L180 154L190 162M195 169L199 147M204 154L214 162L207 167" />
        <path stroke="#ffdc67" d="M186 148L179 153L189 161M194 168L198 146M203 153L213 161L206 166" />
        <path
          stroke="#fff7bc"
          strokeWidth="1.9"
          d="M186 148L179 153L189 161M194 168L198 146M203 153L213 161L206 166"
        />
      </g>
      <path fill="#613326" strokeWidth="3.1" d="M217 134Q223 137 231 131L241 185L236 190L226 190Z" />
      <path fill="#a96935" stroke="none" d="M220 138L225 138L233 184L228 187Z" />
      <path
        fill="#f2b64c"
        strokeWidth="2"
        d="M217 135L232 132L234 139L219 143ZM220 151L235 148L237 153L221 157ZM224 174L239 171L240 177L225 181ZM226 185L241 182L242 187L236 191L227 191Z"
      />
      <path
        fill="#fff5a9"
        stroke="none"
        d="M218 136L230 134L220 139ZM223 152L233 150L224 154ZM226 175L238 173L227 178Z"
      />
      {/* Segmented fingers close around the bottom corners. */}
      <path
        fill="#754431"
        strokeWidth="3.8"
        d="M203 184L207 177L214 181L220 186L231 187L240 181L241 176L248 174L251 180L247 188L240 191L235 197L217 199L211 196Z"
      />
      <path
        fill="#382122"
        stroke="none"
        d="M208 184L214 188L229 192L242 186L247 176L250 181L245 186L238 189L232 195L218 197Z"
      />
      <path
        fill="#9e5f32"
        strokeWidth="2.8"
        d="M211 192L203 186L197 177L202 173L208 176L218 184L214 189Z"
      />
      <path
        fill="#d78c45"
        stroke="none"
        d="M201 177L204 176L213 183L208 183ZM217 189L225 191L220 195ZM243 179L247 176L246 183L240 187Z"
      />
      <path
        fill="none"
        strokeWidth="2"
        d="M220 196L226 191L225 188M230 195L234 189L233 186M240 189L241 184M204 184L210 179"
      />
      {/* Firelight along worn edges and short, tapered engraving marks. */}
      <g stroke="none">
        <path
          fill="#fbb373"
          d="M17 46Q22 50 39 51L61 54L40 53L23 51L28 57ZM26 124Q38 108 48 107L64 105L49 109L40 114L42 111ZM90 29Q101 19 112 18L98 25ZM79 28L88 31L83 33L84 41Z"
        />
        <path
          fill="#de8049"
          d="M13 242L34 234L23 242L32 243ZM49 216L72 209L62 214L65 214L54 218ZM55 151L60 145L61 148ZM108 99L121 102L115 103Z"
        />
        <path
          fill="#f0c680"
          d="M64 141L69 128L78 117L72 129L74 128ZM42 171L51 157L45 169L47 174ZM47 185L56 199L56 193ZM61 203L71 211L65 209ZM70 244L74 235L80 232L75 238L77 236ZM55 277L63 261L64 266L59 270ZM40 296L42 289L54 284L45 290ZM170 225L188 222L197 230L189 227L190 226L181 226ZM196 232L197 241L194 246L195 238ZM193 263L195 277L192 273ZM174 283L185 284L182 286ZM192 289L199 287L203 290L196 290Z"
        />
        <path
          fill="#ffdc80"
          d="M156 145L159 137L160 151L149 163L154 155ZM152 170L159 160L159 166ZM187 192L204 189L197 193ZM249 156L253 146L251 153ZM210 184L205 178L210 180L216 184ZM178 54L177 59L173 62ZM162 68L169 62L167 66ZM190 61L193 66L190 73ZM185 93L189 87L187 94L182 101Z"
        />
        <path
          fill="#ffeca1"
          d="M109 22L124 13L144 8L128 14ZM176 23L180 25L187 37L180 29ZM152 41Q169 35 183 46L170 41L165 42ZM233 137L267 111L255 122L257 122L248 127ZM163 127L185 132L173 131L164 130ZM245 175L249 174L250 179Z"
        />
        <path
          fill="#23181a"
          d="M80 72L82 63L81 77ZM89 80L93 73L91 83ZM92 87L96 77L94 88ZM104 66L105 58L107 54ZM115 29L121 23L119 27ZM127 22L130 18L129 21ZM91 121L97 122L100 125ZM79 134L82 128L81 134ZM70 141L76 138L72 141ZM104 145L110 139L108 144ZM68 196L69 190L71 187ZM106 180L112 186L108 184ZM129 162L133 157L132 162ZM134 162L139 157L137 162ZM88 245L92 240L91 243ZM81 240L83 237L82 244ZM75 276L82 267L79 273ZM187 241L193 235L188 244ZM192 250L195 247L194 249Z"
        />
        <path
          fill="#dfa861"
          d="M95 181L98 180L99 182L97 183ZM115 186L117 185L118 187L116 188ZM110 196L115 194L113 197ZM109 203L115 199L113 203ZM126 183L130 184L129 186L126 186ZM144 148L147 143L149 145ZM174 243L178 238L176 244ZM211 293L215 295L214 296Z"
        />
      </g>
    </g>
  )
}
function QuillBearer() {
  return (
    <g>
      {/* Loose ponytail, lacquered tie and comb. */}
      <g className="hero-ponytail">
        <path
          fill="#502324"
          d="M115 42Q96 8 61 13L68 17Q45 11 29 32Q18 45 5 41Q11 54 26 51C8 68 34 115 4 138Q18 138 30 127L20 146Q45 136 55 103L61 110Q66 89 55 71Q49 54 70 48L61 58Q79 56 90 64L104 59Z"
        />
        <g stroke="none">
          <path
            fill="#a74229"
            d="M90 34Q65 21 40 39Q21 51 11 44Q26 47 35 31L32 37Q38 24 57 20L72 22L67 17Q82 22 90 34ZM69 42Q45 44 47 67L54 82L47 75Q54 116 27 138L35 120L17 132C48 106 11 67 37 51L30 60Q40 44 69 42Z"
          />
          <path
            fill="#e27639"
            d="M42 31Q48 23 69 23L57 24L70 26Q52 25 31 39L41 29ZM36 64Q32 78 40 89L38 84Q47 104 30 119Q39 102 32 82L29 85Q25 68 36 56L32 67Z"
          />
          <path
            fill="#25171c"
            d="M93 47Q70 37 46 50Q60 34 83 40L79 34ZM25 62L22 75L22 91L30 110L31 98L34 106L29 77L27 82ZM46 53Q35 71 50 91L45 74L48 76ZM42 130L53 103L55 107Z"
          />
          <path
            fill="#f4b965"
            d="M23 45L39 29L36 35ZM27 83L27 73L30 66L29 74L31 82ZM52 21L63 20L60 22Z"
          />
        </g>
      </g>
      <path
        fill="#ae6c32"
        strokeWidth="3"
        d="M73 61L76 45L83 33L74 11L96 26L106 6L112 31L107 55L96 68Z"
      />
      <path
        fill="#ffdc83"
        stroke="none"
        d="M78 56L79 45L87 34L80 19L92 27L87 27L93 32ZM101 24L105 13L108 26Z"
      />
      {/* Split riding coat, gilt facing. */}
      <path
        fill="#18423f"
        d="M94 136L74 183C57 207 50 215 19 218L28 225L7 243L19 242L4 262Q28 253 44 256L38 265Q77 257 95 236L90 251L120 227L165 253L184 258L170 235L183 237L157 184L151 138Z"
      />
      <g stroke="none">
        <path
          fill="#0e2529"
          d="M90 162L80 205L57 222L67 223L24 249L45 244L38 251L79 241L90 227L92 236L99 202L104 226L135 223L152 249L177 254L159 232L168 230L158 202Z"
        />
        <path
          fill="#33736a"
          d="M84 170Q62 214 26 219L29 221L45 220L32 228Q60 223 77 203L68 207ZM68 226L60 230L74 222Q66 234 34 242Z"
        />
        <path
          fill="#c48849"
          d="M57 215L32 223L19 237L35 234L15 254L30 251L49 252L45 258L67 249L52 252L54 248L23 250L40 232L24 234L34 225ZM158 241L176 254L170 243L172 249Z"
        />
      </g>
      {/* Wrinkled breeches, bent knee and sabaton. */}
      <path
        fill="#37313a"
        d="M125 186L155 189L189 219L186 238L192 249L184 288L194 293L215 300L222 307L220 312L166 312L157 308L162 288L152 249L131 234L114 209Z"
      />
      <path fill="#1d1820" stroke="none" d="M131 209L179 224L157 221L171 227L151 230L160 238L140 228Z" />
      <path fill="#84705b" stroke="none" d="M158 205L178 216L165 214L169 219L156 214Z" />
      <path fill="#633421" strokeWidth="3.6" d="M150 240L189 237L185 290L196 298L186 303L165 301Z" />
      <path
        fill="#674531"
        strokeWidth="3"
        d="M164 283L183 288L191 285L189 292L206 295Q220 299 221 308L192 309L159 305Z"
      />
      <path fill="#2b3033" strokeWidth="3" d="M156 253L172 246L189 251L185 282L177 289L164 283Z" />
      <path fill="#3a4549" strokeWidth="3.6" d="M150 230L176 219L192 227L191 246L169 259L154 252Z" />
      <g stroke="none">
        <path
          fill="#16181e"
          d="M153 234L168 248L188 232L181 243L188 241L169 256L156 248ZM161 256L169 261L177 256L172 266L185 261L171 277L177 284L166 281ZM166 293L179 294L192 302L217 301L219 307L164 304Z"
        />
        <path
          fill="#af753d"
          d="M151 239L168 250L190 234L184 243L169 254L157 250ZM157 257L164 266L170 271L174 279L163 277ZM185 253L187 250L182 276L178 281ZM190 294Q212 294 215 302L201 298L202 303Z"
        />
        <path fill="#a79b83" d="M155 230L175 221L186 227L175 225L167 238L167 228Z" />
        <path
          fill="#f9da8b"
          d="M186 227L176 223L183 223ZM182 245L188 237L179 245ZM184 258L186 252L184 269ZM195 294L204 296L200 297Z"
        />
      </g>
      <path
        fill="#413c40"
        d="M107 177L136 211L113 239L111 249L101 253L82 292L102 306L104 315L68 317L37 309L39 298L50 285L71 231L81 225L82 217Z"
      />
      <path stroke="none" fill="#19191e" d="M94 218L128 211L117 228L104 231L99 226L110 224Z" />
      <path
        fill="#693b27"
        strokeWidth="3"
        d="M71 238L105 247L89 275L79 292L91 299L82 306L44 298L59 277Z"
      />
      <path fill="#363e44" strokeWidth="3.6" d="M64 248L93 253L95 268L80 287L72 292L47 284L59 272Z" />
      <path fill="#424a4d" strokeWidth="3.4" d="M60 244L72 227L86 223L106 232L110 244L100 261L74 258Z" />
      <path
        fill="#563423"
        strokeWidth="3.4"
        d="M34 305L38 292L51 278L70 286L82 285L84 296Q103 304 104 313L68 313Z"
      />
      <g stroke="none">
        <path
          fill="#201c22"
          d="M66 242L86 237L91 233L98 244L103 237L100 252L93 255L74 254ZM78 264L92 261L73 281L55 280L69 274L67 268ZM41 300L49 286L60 294L55 297L70 298L61 301L67 309L38 303ZM93 306L78 311L100 310Z"
        />
        <path
          fill="#78837d"
          d="M67 242L74 230L86 226L102 233L86 231L83 246L79 234ZM65 257L74 261L61 272L66 264Z"
        />
        <path
          fill="#ae7235"
          d="M64 243L84 247L105 239L98 250L83 255L72 251ZM58 265L68 272L92 260L86 270L70 278L58 275ZM42 290L52 282L66 289L54 287L50 290ZM85 299L97 307L82 307Z"
        />
        <path
          fill="#f0d68e"
          d="M68 239L74 228L88 226L78 231ZM65 244L85 248L92 245L85 250L72 248ZM55 274L62 263L59 272ZM46 285L53 282L57 285ZM89 301L96 304L93 306Z"
        />
      </g>
      <path
        fill="none"
        strokeWidth="2"
        d="M64 239L73 235M82 289L61 296M64 310L76 299M69 293L78 289M50 303L48 307M86 246L98 241M84 269L78 277M76 242L78 240"
      />
      {/* Left lapel and right arm reaching for the nib. */}
      <path fill="#1f514d" d="M126 110Q165 98 177 139L186 160L209 148L222 172Q193 194 177 191L162 183Z" />
      <path
        fill="#17262a"
        stroke="none"
        d="M159 141L176 148L180 162L183 159L170 169L163 166L175 182L171 184L151 176Z"
      />
      <path fill="#b07a39" strokeWidth="3.5" d="M169 176L199 151L210 153L221 174L185 193L175 192Z" />
      <path fill="#393e42" strokeWidth="2.5" d="M180 172L197 158L209 177L182 190L174 183Z" />
      <path fill="#1c1d22" stroke="none" d="M177 181L194 174L194 169L201 179L184 187Z" />
      <path fill="#f7bf6b" stroke="none" d="M176 173L194 158L190 165L182 168ZM202 156L208 155L215 170Z" />
      {/* Fitted cuirass. The little star repeats on the collar, belt and book. */}
      <path
        fill="#205750"
        d="M88 102L152 99L174 136L160 165L158 180L170 202L164 220L136 240L123 229L111 239L83 222L85 196L101 167L85 160L72 128Z"
      />
      <path
        fill="#0d3033"
        stroke="none"
        d="M116 121L124 156L151 143L148 150L164 140L151 176L163 200L149 218L142 202L133 228L116 213L103 226L88 218L90 196L108 167L84 155L82 137Z"
      />
      <path
        fill="#498275"
        stroke="none"
        d="M144 119L154 127L167 127L161 134L142 147L135 143ZM110 162L126 165L154 157L142 165L133 165L142 168L112 169ZM149 203L158 208L151 215L156 214L148 226L157 206Z"
      />
      <path fill="#cf924a" strokeWidth="2.5" d="M134 137L142 134L148 149L165 134L160 148L144 157Z" />
      <path fill="#583426" strokeWidth="3.2" d="M87 185L151 107L157 116L101 191Z" />
      <path fill="#94613c" stroke="none" d="M103 172L142 124L130 143L133 139L111 169Z" />
      <path fill="#a86c38" strokeWidth="2" d="M109 162L125 142L133 149L117 166Z" />
      <path fill="#301f1d" stroke="none" d="M116 159L124 149L128 151L119 161Z" />
      <path fill="#e8bb62" stroke="none" d="M112 161L123 145L122 151Z" />
      <path fill="#672f22" strokeWidth="3" d="M98 164L127 175L158 168L164 185L129 194L93 188Z" />
      <path fill="#e0a154" strokeWidth="3" d="M125 184L139 169L154 179L145 193L140 206L135 194Z" />
      <path fill="#258070" strokeWidth="2" d="M134 183L139 175L147 181L140 192Z" />
      <path stroke="none" fill="#abe4ac" d="M136 182L139 177L141 179L137 184Z" />
      <path
        stroke="none"
        fill="#e1ac61"
        d="M126 191L132 210L137 213L141 207L151 210L159 193L156 211L136 230L123 217L117 226L123 213L134 220L126 209ZM161 208L145 231L165 213ZM158 172L159 177L148 175Z"
      />

      {/* Gold-bound notebook held tight against the hip. */}
      <path fill="#563327" strokeWidth="4" d="M74 150L124 161L113 220L62 209Z" />
      <path fill="#ecb66c" strokeWidth="2" d="M75 151L122 159L120 166L70 157Z" />
      <path fill="#244043" strokeWidth="3.5" d="M71 158L121 166L111 222L60 211Z" />
      <path fill="#102426" stroke="#b9894d" strokeWidth="2" d="M78 164L115 171L107 215L68 207Z" />
      <path
        stroke="none"
        fill="#f4c36d"
        d="M110 165L119 167L117 179ZM94 217L103 214L110 207L109 219ZM74 165L70 183L67 181L71 162Z"
      />
      <path
        fill="none"
        stroke="#efc778"
        strokeWidth="3.5"
        d="M87 180L79 185L84 192M96 179L87 197M103 184L108 191L101 195"
      />
      <path fill="#234944" d="M65 129L87 156L67 173L73 189L56 195L36 171L41 158Z" />
      <path fill="#0f2628" stroke="none" d="M52 160L84 147L77 162L59 169Z" />
      <path fill="#3b4240" strokeWidth="3.2" d="M39 158L66 160L75 193L53 203L33 179Z" />
      <path fill="#727d71" stroke="none" d="M40 161L54 169L63 163L57 171L65 185L46 171L37 176Z" />
      <path fill="#a36a37" strokeWidth="3" d="M45 197L58 179L71 176L76 186L57 208Z" />
      <path
        fill="#64402e"
        strokeWidth="3.7"
        d="M54 202L66 188L76 183L83 185L83 194L91 201L91 210L82 217L65 215Z"
      />
      <path fill="#1e151a" stroke="none" d="M58 203L70 209L78 205L83 208L89 202L86 211L80 215L66 213Z" />
      <path
        fill="#a67844"
        stroke="none"
        d="M58 201L68 191L74 193L70 195ZM71 190L76 186L82 188L77 189L76 197ZM83 198L89 201L87 205L84 201Z"
      />
      <path
        fill="none"
        strokeWidth="2.1"
        d="M71 188L78 194L85 193M74 213L82 202M69 211L74 205M80 216L85 209"
      />
      <path fill="#f2bd6c" stroke="none" d="M61 181L69 178L61 185L49 196ZM42 161L53 164L45 164L39 170Z" />
      {/* A tiered pauldron over a cream fur-lined mantle. */}
      <path fill="#36423f" strokeWidth="3.9" d="M72 117L95 122L104 149L82 159L67 149L44 154Z" />
      <path fill="#a07340" stroke="none" d="M52 148L76 143L85 151L98 146L80 156L72 148Z" />
      <path fill="#4f6158" d="M46 141L56 120L82 107L109 118L103 142L86 150L69 141L51 146Z" />
      <path fill="#262c2d" stroke="none" d="M55 137L67 123L83 125L100 122L100 139L87 144L72 136Z" />
      <path fill="#9b9f80" stroke="none" d="M57 134L59 122L71 115L85 117L67 123L67 128Z" />
      <path
        fill="#d5984f"
        strokeWidth="2.3"
        d="M48 139L71 134L85 141L104 135L104 142L86 151L72 143L47 146Z"
      />
      <path fill="#f0c175" stroke="none" d="M53 140L69 136L84 142L92 141L87 146L71 139L53 143Z" />
      <path
        fill="#d9b278"
        strokeWidth="3.8"
        d="M76 98L102 86L152 93L177 106L167 109L183 120L155 122L150 132L142 126L135 138L122 128L121 134L108 126L103 129L89 121L64 126L69 117L51 121L56 109L47 110Z"
      />
      <path
        fill="#90603e"
        stroke="none"
        d="M76 114L88 109L125 116L141 124L134 123L133 132L118 122L120 129L109 120L103 125L89 118L71 122L78 116L62 116Z"
      />
      <path
        fill="#ffe4a6"
        stroke="none"
        d="M56 114L68 103L67 109L82 101L80 106L93 100L119 109L108 110L120 117L96 111L102 116L92 112L83 116L87 111L72 112L78 109ZM159 105L173 116L151 112Z"
      />
      <path
        fill="#af7130"
        strokeWidth="2.5"
        d="M88 113L99 109L105 96L109 109L119 114L108 118L101 134L98 119Z"
      />
      <path
        fill="#fff0a1"
        stroke="none"
        d="M92 113L101 111L104 102L104 112L112 114L103 116L101 125L100 115Z"
      />
      {/* High cheekbones, reflected light from the pen. */}
      <path fill="#a45337" strokeWidth="3.5" d="M100 90L118 81L148 86L144 105L150 112L138 122L110 105Z" />
      <path fill="#492222" stroke="none" d="M110 95L142 90L142 111L132 110L138 114Z" />
      <path
        fill="#e89257"
        strokeWidth="3.7"
        d="M93 55L129 26L172 37L179 55L175 68L181 76L177 80L176 86L168 99L157 109L145 107L112 95L105 91L98 94L89 86L88 76L95 71Z"
      />
      <g stroke="none">
        <path
          fill="#a1543a"
          d="M94 76L102 80L106 67L133 39L173 47L176 59L169 55L162 64L153 64L132 61L122 72L124 83L117 80L125 97L107 88L99 90L91 83Z"
        />
        <path
          fill="#ffc777"
          d="M126 77L141 75L152 69L156 60L149 56L159 50L168 53L163 67L170 73L176 75L172 89L158 105L142 102L139 96L146 88L129 90L136 82Z"
        />
        <path
          fill="#ffdf91"
          d="M135 77L149 74L144 80L138 81ZM161 70L169 80L161 79ZM173 87L167 98L156 106L147 103L158 103ZM148 91L157 86L165 85L164 88Z"
        />
        <path
          fill="#dc6940"
          d="M126 83L148 80L141 85L129 86ZM159 68L160 79L154 81L159 85L165 82ZM167 79L173 76L175 80Z"
        />
        <path fill="#7e2d28" d="M142 91L155 89L158 90L167 87L164 92L158 96L150 95Z" />
        <path fill="#ffdb9b" d="M147 92L163 90L158 93L151 93Z" />
        <path
          fill="#472021"
          d="M163 67L164 74L169 79L163 81L166 79ZM156 80L153 81L157 82ZM116 80L115 89L120 92ZM131 81L135 78L132 83ZM145 92L143 89L148 91L158 91L167 87L163 91L149 93ZM152 98L158 97L154 100Z"
        />
      </g>
      <path
        fill="#fff5cf"
        strokeWidth="1.8"
        d="M122 63Q135 59 152 71Q134 79 122 63ZM164 69L177 57L174 68L168 71Z"
      />
      <g fill="#261417" stroke="none">
        <path d="M119 52L132 50L152 58L157 57L154 62L132 55L120 56ZM163 59L176 47L179 51L164 62Z" />
        <path d="M115 57L126 61L120 56L131 60Q142 60 153 72L146 69L144 74L135 74L132 66L125 65L128 69L120 65L115 62L121 62ZM164 69L175 56L181 54L179 59L175 62L174 68L170 71L167 69L171 62Z" />
      </g>
      <path fill="#52ab84" stroke="none" d="M134 68L139 71L145 69L142 73L136 72ZM169 68L173 66L172 69Z" />
      <path fill="#ffffdb" stroke="none" d="M139 65L143 66L142 69L139 68ZM171 62L174 61L173 65L171 65Z" />
      {/* Copper hair and circlet. */}
      <path
        fill="#622825"
        strokeWidth="4"
        d="M82 90L68 94L76 82L66 85L73 63L72 45L81 28L95 22L89 13L106 16L111 10L129 4L144 6L154 12L162 7L161 18Q177 20 183 35L190 35L184 43L187 55L174 50L156 36Q150 51 139 55L143 41Q130 58 114 63L115 56L109 66Q104 86 124 100L112 99L117 109Q98 101 95 74L90 72L88 81L95 96L84 91L73 111Q70 103 82 90Z"
      />
      <g stroke="none">
        <path
          fill="#34171e"
          d="M71 81L86 59L84 67L98 53L94 66L106 54L104 63L118 45L115 57L144 34L131 49L116 61L118 54L106 67L106 78L114 93L105 89L112 103L103 96L98 75L90 69L85 77L92 91L84 88L79 97L84 79ZM150 26L165 26L174 35L173 30L185 49L176 46L155 32L143 49Z"
        />
        <path
          fill="#ae482b"
          d="M82 57L76 55L78 43L90 30L101 29L93 22L113 20L113 15L125 11L120 15Q141 4 154 16L134 18L147 19L118 29L121 24L102 37L102 33ZM115 43L128 30L144 24L131 31L136 31L118 48L122 40ZM160 22L176 29L175 32L164 28ZM102 70L106 88L101 82Z"
        />
        <path
          fill="#e6793e"
          d="M80 45L94 32L111 25L92 37L98 35L86 46ZM105 21L119 15L116 20L130 12L141 11L132 14L132 17L120 20L111 26L113 21ZM124 36L138 28L128 36ZM161 22L172 24L178 32L169 26Z"
        />
        <path
          fill="#ffd785"
          d="M112 16L128 6L141 8L124 10ZM81 38L86 31L93 31L83 36ZM160 19L173 24L166 23ZM99 80L102 91L100 89Z"
        />
        <path
          fill="#28171a"
          d="M90 54L100 44L94 52L101 49L95 56ZM109 35L112 28L112 33ZM124 18L132 14L128 18ZM78 47L83 40L81 47L86 44L82 51ZM138 23L148 21L144 23Z"
        />
      </g>
      <path fill="#aa6431" strokeWidth="2.4" d="M76 56L92 42L106 36L86 55L95 57L80 72L77 78Z" />
      <path fill="#ffc568" stroke="none" d="M78 58L99 41L82 59L91 58L81 68L84 61Z" />
      <path fill="#d49b45" strokeWidth="2.7" d="M78 54L92 61L81 69L69 63Z" />
      <path fill="#53937b" strokeWidth="2" d="M79 58L86 61L80 65L74 62Z" />
      <path fill="#fff29c" stroke="none" d="M76 60L80 57L83 60L79 62Z" />
      <path fill="#d99647" strokeWidth="2.6" d="M89 81L98 86L102 96L96 105L90 97L93 89Z" />
      <path fill="#ffec9c" stroke="none" d="M95 90L98 96L95 100L94 96Z" />

      {/* A fountain pen fashioned into a polearm, script caught in the air. */}
      <g className="hero-stylus">
        <path fill="#4d2821" strokeWidth="4" d="M164 287L165 258L224 112L242 90L239 113L177 266Z" />
        <path fill="#ba6d39" stroke="none" d="M168 259L225 117L224 128L171 263Z" />
        <path fill="#e8a74d" strokeWidth="3" d="M163 284L160 267L166 251L179 257L177 269Z" />
        <path fill="#efb452" strokeWidth="3" d="M212 129L224 103L241 108L231 134L224 138Z" />
        <path fill="#995e34" strokeWidth="2.5" d="M197 179L214 187L210 198L193 190Z" />
        <path
          fill="#ffc868"
          strokeWidth="3.5"
          d="M218 105L225 90Q236 79 240 69L269 29L265 62Q257 82 258 99L238 118L233 109Z"
        />
        <path fill="#8c4a26" stroke="none" d="M221 104L228 95L264 41L244 91L248 100L237 113L232 106Z" />
        <path
          fill="#fff7c1"
          stroke="none"
          d="M223 99L245 64L241 69L266 37L250 65L253 62ZM244 108L250 98L246 88L263 50L253 86L255 95L251 92L256 98Z"
        />
        <path
          fill="#3f261c"
          strokeWidth="2.3"
          d="M267 33L238 96L232 94L226 100L230 104L240 104L242 98L239 95Z"
        />
        <path
          fill="#246656"
          strokeWidth="3"
          d="M221 115L210 93L209 83L230 103L241 107L263 103L247 116L229 122Z"
        />
        <path fill="#ddb253" strokeWidth="3" d="M225 104L239 104L240 118L226 135L220 118Z" />
        <path fill="#278879" strokeWidth="2.4" d="M227 111L235 108L235 117L227 126L224 117Z" />
        <path fill="#8fd0a3" stroke="none" d="M226 115L232 110L231 117L228 122Z" />
        <path
          fill="#ffe997"
          stroke="none"
          d="M222 111L227 106L237 106L226 109L223 119ZM212 91L224 103L218 103ZM242 110L253 107L243 113ZM194 188L197 181L203 184L199 184ZM162 268L165 254L172 256L168 258Z"
        />
        <g stroke="none" className="hero-embers">
          <path
            fill="#f5ae4a"
            d="M185 84Q191 68 216 66L205 64Q228 66 238 48L242 38Q239 64 218 69Q193 71 185 84ZM244 80L255 73Q272 61 271 42Q279 64 254 76ZM272 105L274 100L277 102L277 109ZM215 60L207 47L197 45L205 40L205 23L211 38L219 40L212 46ZM241 32L238 21L233 19L238 17L239 9L242 16L246 18L241 22Z"
          />
          <path
            fill="#fff4af"
            d="M206 41L206 33L209 41L214 42L209 44L211 51L206 44L202 44ZM237 19L239 14L241 18L240 22ZM191 61L193 55L197 61L194 66ZM224 80L228 72L229 77L227 81Z"
          />
        </g>
      </g>
      {/* Reinforced glove wrapping the shaft. */}
      <path
        fill="#7e4227"
        strokeWidth="4"
        d="M198 153L207 144L212 136L220 136L221 139L230 139L235 145L232 152L233 158L226 169L213 172L205 167Z"
      />
      <path
        fill="#351c1b"
        stroke="none"
        d="M202 154L210 148L219 151L216 159L229 156L226 164L215 169L208 166Z"
      />
      <path
        fill="#cf8341"
        stroke="none"
        d="M204 153L209 146L214 139L218 139L217 145L212 147L220 151L215 154ZM224 141L230 142L232 146L223 144ZM222 150L230 153L220 153Z"
      />
      <path
        fill="none"
        strokeWidth="2.4"
        d="M220 138L214 146L223 151L217 159L209 155M222 146L232 151M219 157L229 160M215 162L227 165"
      />
      <path stroke="none" fill="#ffce7a" d="M211 146L214 138L218 139L215 142ZM223 143L226 141L232 144Z" />
    </g>
  )
}
