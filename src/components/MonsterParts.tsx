// Original bestiary. The same forged fittings recur on the four families.
const K = '#1b1418',
  D = '#322833',
  B = '#534244',
  W = '#8b6b56'
const G = '#b67a40',
  O = '#714128',
  H = '#ebbc73',
  L = '#ffe0a0',
  Bone = '#e8cc9b'
const p = (fill: string, d: string, weight = 0) => <path fill={fill} d={d} strokeWidth={weight} />
const cut = (d: string, weight = 1.8, stroke = K) => (
  <path d={d} fill="none" stroke={stroke} strokeWidth={weight} />
)

function Stud({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {p(G, 'M-4 0Q-4-5 1-4Q5-4 4 1Q3 5-1 4Q-5 3-4 0', 1.6)}
      {p(L, 'M-3 1Q-3-4 2-3L0-1Z')}
    </g>
  )
}

function Links({ route }: { route: number[][] }) {
  return (
    <g>
      {route.map(([x, y, angle, size = 1], i) => (
        <g
          key={i}
          transform={`translate(${x} ${y}) rotate(${angle}) scale(${size} ${size * (i % 2 ? 0.58 : 1)})`}
        >
          {cut('M-4-6L6-6Q14-6 12 1Q11 6 6 6H-6Q-13 6-12 0Q-12-6-4-6Z', 9)}
          {cut('M-4-6L6-6Q14-6 12 1Q11 6 6 6H-6Q-13 6-12 0Q-12-6-4-6Z', 5, W)}
          {cut('M-12-2Q-11-7-6-7H3M8 4L11 2', 2.2, H)}
        </g>
      ))}
    </g>
  )
}

function Horn({ at }: { at: string }) {
  return (
    <g transform={at}>
      {p('#8e603e', 'M-2 8C17 11 42-16 44-49C35-30 11-19-12-15L-16 0Z', 4)}
      {p(Bone, 'M-12-13Q28-19 41-42Q22-10-11-6Z')}
      {p('#533128', 'M-6 2Q26 0 38-27Q27 2 0 6Z')}
      {cut('M-2-16Q8-12 8 4M10-21Q20-17 19-3M23-26Q30-24 31-16', 2.2)}
    </g>
  )
}

function Flame({ at }: { at: string }) {
  return (
    <g transform={at}>
      {p(
        '#b53824',
        'M-17 16C-37-5-13-15-18-37L-8-26Q-13-41 15-65Q6-46 12-35L25-48C19-18 42 3 17 15Z',
        3.5,
      )}
      {p('#ed682b', 'M-12 9Q-23 1-16-22L-9-8Q-7-37 9-54Q0-35 12-20L19-33Q17-12 23-7L15 9Z')}
      {p('#ffc552', 'M-6 13Q-16 3-10-8L-4-2Q5-11 3-29Q25-5 10 9Z')}
      {p(L, 'M-3 7L5-11L10 7Z')}
    </g>
  )
}

function SentryBoot({ at }: { at: string }) {
  return (
    <g transform={at}>
      {p(D, 'M-21-83L14-103L23-64L17-30L24-27L19-3L-8-1L-49-4Q-61-14-34-26L-21-37L-14-51Z', 4.3)}
      {p(B, 'M-16-76L-3-81L2-40L-13-34ZM-36-25L-13-32L3-13L-33-12L-49-15Z')}
      {p(W, 'M-41-20L-17-30L-11-26L-38-17ZM-15-71L-9-72L-11-47Z')}
      {p(G, 'M-23-41L20-51L19-41L-12-32ZM-29-89L-3-100L26-90L23-74L-10-59L-28-67Z', 3)}
      {p(O, 'M-11-60L-3-83L24-89L21-75Z')}
      {cut('M-26-84L-5-96L12-92M-18-40L3-45', 2, L)}
      {cut('M-52-11L-10-8L17-10M-36-26Q-24-25-23-12M-24-29L-11-12M8-37L16-22L10-14', 2.5)}
      <Stud x={-7} y={-78} />
    </g>
  )
}

function Gauntlet({ at }: { at: string }) {
  return (
    <g transform={at}>
      {p(B, 'M-18-13L7-24L21-17L24-1L19 18L0 23L-22 12L-24-5Z', 4)}
      {p(D, 'M16-14L22-3L17 15L2 21L-20 12L-14 5L6 5Z')}
      {p(G, 'M-23-6L-15-15L-1-17L1 3L-9 14L-21 9L-25 0Z', 2.5)}
      {cut('M-20-8L-4-11M-24 0L-4-4M-20 7L-5 3M-16 10L-3 8M10 4L13 17')}
      {p(W, 'M-8-19L6-23L17-13L17 0L6 2L-1-9L-13-10Z', 2.6)}
      {cut('M-7-16L4-19L10-14', 2, H)}
    </g>
  )
}

export { K, D, B, W, G, O, H, L, Bone, p, cut, Stud, Links, Horn, Flame, SentryBoot, Gauntlet }
