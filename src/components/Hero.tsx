/** Codex bearer, facing the opponent. The parent controls sizing and motion. */
export function Hero() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 280 320"
      role="img"
      aria-label="戴着兜帽、手托符文书的程序员勇者"
      stroke="#110f14"
      strokeWidth="4.6"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {/* A split muffler rippling behind the hood. */}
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
      <g stroke="none">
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
    </svg>
  )
}
