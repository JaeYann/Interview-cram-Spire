import type { CSSProperties } from 'react'
import { Sprite } from './PixelStrip'
import { Contract } from './Negotiator'
import type { interviewBosses } from '../data/enemies'
import { deathStart } from './bossCue'
import '../interview-fx.css'

type Interviewer = (typeof interviewBosses)[keyof typeof interviewBosses]
const feet: [number, number] = [0.5, 0.92]
const blades = [-42, 36, 2]

// Two pieces of the same seal. The block rebounds, leaving only the wet inscription.
function Seal() {
  return (
    <>
      <svg
        viewBox="0 0 180 155"
        className="seal-block"
        stroke="#260e09"
        strokeWidth="5"
        strokeLinejoin="round"
      >
        <path fill="#83221b" d="M30 108L55 72L125 72L151 108V134L30 134Z" />
        <path
          fill="#bb7c33"
          d="M64 90L65 72L74 63L76 43L60 33L62 16L78 7L105 8L120 23L117 35L102 44L104 64L117 78L116 90Z"
        />
        <path
          fill="#f3c764"
          stroke="none"
          d="M66 23L79 11L103 12L108 18L80 20L71 28L86 37L85 59L76 73L78 40Z"
        />
        <path fill="#71351b" d="M78 28L85 19L101 21L103 30L91 35Z" />
        <path fill="#e89e38" d="M47 91L53 71L126 71L137 91Z" />
        <path fill="#761b14" d="M17 96L47 79L135 79L165 96L166 138L150 145L26 145L14 138Z" />
        <path fill="#c93220" d="M18 97H163V133H18Z" />
        <path
          fill="none"
          stroke="#ffd277"
          strokeWidth="4"
          d="M20 100H161M21 129H161M54 110H27V121H42V116M125 110H154V121H138V115M63 101L73 113L61 129M117 101L106 113L120 129"
        />
        <path fill="#983617" d="M90 81L120 113L91 142L60 113Z" />
        <path
          fill="#ffdb64"
          stroke="none"
          d="M70 112L89 90L109 114L92 132L99 115L89 103L80 114L90 126Z"
        />
        <path stroke="#fff4bc" d="M21 137H162" />
      </svg>
      <svg viewBox="-75 -75 150 150" className="seal-mark">
        <path fill="#630c11" opacity=".8" d="M-58 -60L59 -56L55 62L-57 58Z" />
        <g fill="none" stroke="#ff8643" strokeWidth="6">
          <path d="M-51 -52H50V46L21 51H-49ZM-35 -39L-2 -40V-31L-36 -21V32L-15 30M-34 4H-9M6 -35H37V19H21M6 -33V39" />
          <path strokeWidth="3" d="M-60 24V-59L18 -58M60 -31L60 59L12 60M-31 -11L-16 -15" />
        </g>
        <path
          fill="#c32d17"
          d="M-40 -46L-63 -66L-59 -47ZM43 -35L73 -58L52 -29ZM31 44L68 68L53 43ZM-44 37L-72 58L-61 39Z"
        />
      </svg>
    </>
  )
}

// The coin travels between the two live stage anchors even on the stacked mobile field.
export function MintShot() {
  return (
    <div className="mint-shot">
      <svg viewBox="-65 -65 130 130" stroke="#321509" strokeWidth="5">
        <circle r="60" fill="#8a4519" />
        <circle cy="-4" r="56" fill="#f7bd51" />
        <circle cy="-4" r="44" fill="#b56a1d" stroke="#663213" strokeWidth="3" />
        <circle cy="-4" r="49" stroke="#fff5b9" fill="none" strokeDasharray="3 5" />
        <g fill="#ffe08b" strokeWidth="3" strokeLinejoin="round">
          <path d="M-3 -35L4 -35L6 -22L33 -17L33 -12L6 -16L6 17L20 24L20 29H-19V24L-6 17L-6 -16L-33 -11L-33 -18L-6 -22Z" />
          <path d="M-37 4L-23 -15L-10 4ZM10 4L23 -15L36 4Z" fill="none" stroke="#ffe08b" />
          <path d="M-39 2H-9Q-23 27 -39 2ZM8 2H39Q23 27 8 2Z" />
        </g>
        <path
          d="M-54 -38L-45 -36L-39 -57L-37 -38L-18 -35L-37 -32L-43 -18L-44 -32Z"
          fill="#fff8c2"
          stroke="none"
        />
      </svg>
    </div>
  )
}

function Astrolabe({ broken = false }: { broken?: boolean }) {
  return (
    <svg
      className={broken ? 'orbit-broken' : 'orbit-forming'}
      viewBox="-120 -120 240 240"
      fill="none"
      stroke="#e9b85e"
    >
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i} transform={'rotate(' + i * 60 + ')'}>
          <g className="orbit-segment" style={{ '--lag': (i % 3) * 45 + 'ms' } as CSSProperties}>
            <path stroke="#30241a" strokeWidth="9" d="M-49 -87Q0 -115 49 -87" />
            <path strokeWidth="5" d="M-49 -87Q0 -115 49 -87" />
            <path strokeWidth="4" strokeDasharray="2 6" d="M-46 -80Q0 -106 46 -80" />
            <path stroke="#6fc5ab" d="M-43 -75L0 -61L43 -75L0 -100Z" />
            <path stroke="#4a2810" strokeWidth="2" fill="#edcf8d" d="M0 -117L11 -101L0 -76L-11 -101Z" />
            <path fill="#1c786c" d="M0 -111L6 -101L0 -88L-6 -101Z" />
            <circle r="4" cy="-62" fill="#fff5c4" />
          </g>
        </g>
      ))}
      {!broken && (
        <g stroke="#f3dc93" strokeWidth="2">
          <ellipse rx="119" ry="23" transform="rotate(27)" />
          <ellipse rx="119" ry="23" transform="rotate(-27)" />
        </g>
      )}
    </svg>
  )
}

function LoosePages({ burning = false }: { burning?: boolean }) {
  return (
    <>
      {Array.from({ length: 8 }, (_, i) => {
        const side = i % 2 ? -1 : 1
        return (
          <svg
            key={i}
            viewBox="-20 -25 40 50"
            className={'loose-page ' + (burning ? 'burning' : '')}
            style={
              {
                '--wait': (burning ? deathStart + 180 : 320) + i * 48 + 'ms',
                '--side': side,
                '--rise': ((i * 23) % 49) + 36 + '%',
                '--tilt': side * (i * 28 + 40) + 'deg',
              } as CSSProperties
            }
          >
            <path
              d="M-17 -22L12 -20L17 -6L13 19L5 15L0 22L-12 19L-15 4L-11 6Z"
              fill={burning ? '#d37c3e' : '#ecce8d'}
              stroke="#3f140a"
              strokeWidth="2"
            />
            <path
              stroke="#73381c"
              strokeWidth="1.6"
              d="M-8 -16L9 -14M-8 -11L6 -10M-7 -6L10 -4M-6 -1L3 0M-6 3L8 4"
            />
            <path stroke="#b62611" strokeWidth="3" d="M4 8L10 9L9 15L2 13Z" fill="none" />
            {burning && <path fill="#ffdc5d" d="M-14 19L-15 0L-8 9L-3 5L0 12L9 13L4 17L1 25Z" />}
          </svg>
        )
      })}
    </>
  )
}

export function InterviewHit({ id, i, delay }: { id: Interviewer; i: number; delay: number }) {
  if (id === 'examiner')
    return (
      <>
        <Seal />
        <Sprite
          name="sealStrike"
          anchor={[114, 92]}
          at={feet}
          span={1.97}
          delay={delay - 65}
          duration={675}
        />
      </>
    )
  if (id === 'architect')
    return (
      <>
        <svg
          className="divider-flash"
          viewBox="-110 -110 220 220"
          style={{ '--arc': blades[i] + 'deg' } as CSSProperties}
        >
          <g stroke="#ffdd94" fill="none">
            <path stroke="#25564c" strokeWidth="4" d="M-99 2L0 -16L96 4L2 18Z" />
            <path d="M-99 2L0 -16L96 4L2 18Z" />
            <path strokeDasharray="3 7" d="M-86 2H92" />
            <path fill="#e4ffdb" d="M-105 1L-94 -2L-89 -16L-87 -3L-60 1L-87 5L-90 13L-94 5Z" />
          </g>
        </svg>
        <Sprite
          name="orbitSlash"
          anchor={[104, 63]}
          span={1.96}
          turn={blades[i]}
          mirror={i === 1}
          delay={delay - 84}
          duration={420}
        />
        <Sprite
          name="spark"
          anchor={[44, 44]}
          span={0.87}
          at={
            [
              [0.4, 0.59],
              [0.62, 0.56],
              [0.5, 0.49],
            ][i] as [number, number]
          }
          turn={blades[i]}
          delay={delay}
          duration={280}
        />
      </>
    )
  return (
    <>
      <Sprite name="gavel" anchor={[112, 148]} at={feet} span={1.94} delay={delay - 257} duration={776} />
      <Sprite name="spark" anchor={[44, 44]} span={1.44} turn={28} delay={delay} duration={373} />
    </>
  )
}

export function InterviewPhase({ id }: { id: Interviewer }) {
  if (id === 'examiner')
    return (
      <>
        <div className="seal-wind">
          <Sprite
            name="inkstorm"
            anchor={[60, 136]}
            at={[0.19, 0.93]}
            span={1}
            duration={1010}
            delay={325}
          />
          <Sprite
            name="inkstorm"
            anchor={[60, 136]}
            at={[0.84, 0.9]}
            span={0.91}
            mirror
            duration={970}
            delay={375}
          />
        </div>
        <LoosePages />
      </>
    )
  if (id === 'architect')
    return (
      <>
        <Sprite name="meridian" anchor={[100, 192]} at={feet} span={1.35} delay={240} duration={1100} />
        <Astrolabe />
      </>
    )
  return (
    <>
      <Sprite name="pinions" anchor={[80, 60]} at={[0.5, 0.42]} span={1.78} delay={450} duration={1000} />
      <Sprite name="spark" anchor={[44, 44]} at={[0.5, 0.13]} span={0.75} delay={752} duration={510} />
    </>
  )
}

export function InterviewEnding({ id }: { id: Interviewer }) {
  if (id === 'examiner') return <LoosePages burning />
  if (id === 'architect') return <Astrolabe broken />
  return (
    <>
      <Sprite
        name="pinions"
        anchor={[80, 60]}
        at={[0.45, 0.45]}
        span={1.48}
        delay={deathStart + 145}
        duration={1285}
        mirror
      />
      <svg
        className="last-contract"
        stroke="#25150b"
        strokeLinejoin="round"
        strokeLinecap="round"
        viewBox="147 119 130 143"
      >
        <Contract />
      </svg>
    </>
  )
}
