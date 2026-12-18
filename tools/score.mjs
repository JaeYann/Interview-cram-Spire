// Original score, rendered once for smooth looping even when a mobile browser is busy.
// Run from the project root with FFmpeg (libmp3lame) on PATH, or set FFMPEG.
// To render just the interview themes: node tools/score.mjs examiner architect bargain
import { spawnSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
mkdirSync('src/audio/score', { recursive: true })
const R = 32000,
  tau = 2 * Math.PI
let cursor = 217
const rand = () => (cursor = (Math.imul(cursor, 1664525) + 1013904223) >>> 0) / 4294967296
const hz = (n) => 440 * 2 ** ((n - 69) / 12)
const notes = {
  d: 0,
  n: 1,
  e: 2,
  f: 3,
  g: 5,
  a: 7,
  b: 8,
  c: 10,
  D: 12,
  N: 13,
  E: 14,
  F: 15,
  G: 17,
  A: 19,
  B: 20,
  C: 22,
  x: 11,
}
const harmony = {
  d: [0, 7, 12, 15, 19],
  n: [1, 8, 13, 17, 20],
  c: [-2, 5, 10, 14, 17],
  b: [-4, 3, 8, 12, 15],
  a: [-5, 2, 7, 11, 14],
  f: [3, 10, 15, 19, 22],
  g: [-7, 0, 5, 8, 14],
  m: [-5, 2, 7, 10, 14],
  s: [0, 7, 10, 14, 19],
}
// Name, tonic, metre, bpm, harmony, line (two phrases), rhythm, lead voice.
const score = [
  [
    'hall',
    38,
    3,
    72,
    'ddbcdfgcdbfcggad',
    'aDe fga cD a | bD FaG ED c | ad efg ac D | bfg eag xE d',
    0,
    'wind',
  ],
  [
    'camp',
    43,
    3,
    66,
    'dfcbdgmcdfcbgmdd',
    'FaD EF cge d | fga BD a g | fD c aD b | gf eca d -',
    0,
    'lute',
  ],
  [
    'redis',
    38,
    4,
    97,
    'ddbcddgaddbfbgac',
    'dfa D aG ed | fad Fg e x | DAF E dFg a | bDF gea xA ce',
    1,
    'bow',
  ],
  [
    'mysql',
    40,
    3,
    83,
    'dcmgdcbadfcmgbad',
    'a cge a g | F Eaf b x | dfa F E Dc | gdg ba xE D',
    2,
    'chime',
  ],
  [
    'jvm',
    36,
    4,
    86,
    'ddsgbbcadfbgdmac',
    'D a ce g | bda bD ceg ax | dfa Fa bDa ge | dD ca exa c',
    3,
    'choir',
  ],
  [
    'juc',
    40,
    4,
    104,
    'dcdadgbcdcfbgcad',
    'eda cge d ax | da fgD b c | Dce G aF D | gDa e xA d',
    4,
    'lute',
  ],
  [
    'ruler',
    38,
    4,
    111,
    'ddgbddcadfbgdbac',
    'dDa F ED b | dFa D G x | aDF A FG e | Dda bD xEA c',
    5,
    'horn',
  ],
  ['hr', 41, 3, 74, 'dgbcdfcmddcgbaad', 'a fgD b ge | dfa c ge a | D FA EG gd | fb ax xEa d', 2, 'wind'],
  // Interview themes have their own orchestration and rhythmic phrasing below.
  ['examiner', 38, 4, 90, 'ddndgbnaddbgfgns', 'dan d - nf | gfb D NG xa | dfa D bfg d | FDa g N Ed'],
  [
    'architect',
    40,
    5,
    124,
    'dfgcbdgafcgbdsca',
    'dfae fD agbg e | bD afed gd ax | Fa Ge gdb D | adfe G ce xea',
  ],
  ['bargain', 42, 3, 76, 'dgbafcgadmbgcgad', 'ad gf b ax | FD c gba x | aFD E Db g | ec Gex a d'],
]
const selected = new Set(process.argv.slice(2))
for (const id of selected) if (!score.some(([name]) => name === id)) throw Error('Unknown score: ' + id)
for (const [id, key, meter, bpm, chords, line, rhythm, voice] of score) {
  if (selected.size && !selected.has(id)) continue
  cursor = key * 37 + bpm
  const beat = 60 / bpm,
    bar = meter * beat,
    N = Math.round(bar * 16 * R)
  const L = new Float32Array(N),
    Q = new Float32Array(N)
  function add(at, wave, gain, pan) {
    let j = (Math.round(R * at) + N) % N
    const l = gain * Math.sqrt(1 - pan),
      r = gain * Math.sqrt(1 + pan)
    for (let i = 0; i < wave.length; i++) {
      L[j] += wave[i] * l
      Q[j] += wave[i] * r
      if (++j === N) j = 0
    }
  }
  function strike(kind, at, pitch, vol, pan) {
    const bell = kind === 'chime',
      drum = kind === 'drum',
      wood = kind === 'rim'
    const f = hz(pitch),
      dur = bell ? 4 : drum ? 0.97 : wood ? 0.28 : 2.45
    const wave = new Float32Array(R * dur)
    const ratios = bell
      ? [1, 2.01, 2.402, 3.012, 4.13, 5.34, 6.1]
      : drum
        ? [1, 1.52, 2.04, 2.58, 3.62, 4.95]
        : wood
          ? [1, 1.69, 2.82]
          : [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13]
    for (const [j, ratio] of ratios.entries()) {
      let theta = rand() * tau,
        a = bell
          ? [0.78, 0.38, 0.16, 0.21, 0.08, 0.058, 0.027][j]
          : drum
            ? 1.05 / (1 + j * 1.1)
            : (0.93 + 0.19 * rand()) / (1 + j * 1.29)
      const step = (tau * f * ratio * (1 + (bell || drum ? 0 : 0.000095 * j * j))) / R
      const decay = Math.exp(-(4.9 + 1.7 * j) / R / dur)
      let bend = drum ? 0.81 : wood ? 0.2 : 0.008
      for (let i = 0; i < wave.length; i++) {
        wave[i] += Math.sin(theta) * a
        theta += step * (1 + bend)
        bend *= 0.9975
        a *= decay
      }
    }
    let noise = 0
    for (let i = 0; i < wave.length; i++) {
      noise += (rand() - 0.5 - noise) * (drum ? 0.11 : 0.46)
      wave[i] =
        (wave[i] + noise * (drum ? 2 : 0.42) * Math.exp(-i / (drum ? 1950 : 420))) *
        Math.min(1, i / (bell ? 540 : drum ? 90 : 55), (wave.length - 1 - i) / 700)
    }
    add(at, wave, vol, pan)
  }
  // Wavetable ensemble with a small spread in tuning, bow attack and vibrato.
  function sustain(kind, at, pitch, dur, vol, pan) {
    const f = hz(pitch),
      air = kind === 'wind',
      choir = kind === 'choir',
      horn = kind === 'horn'
    const table = new Float32Array(2048)
    for (let p = 1; p <= Math.min(35, 7500 / f); p++) {
      const peak = (c, w) => Math.exp(-(((p * f - c) / w) ** 2))
      const g = air
        ? 1 / p ** 2.6
        : choir
          ? (0.36 + 1.4 * peak(570, 160) + 0.82 * peak(1060, 190) + 0.45 * peak(2660, 240)) / p ** 1.07
          : (0.6 + peak(horn ? 420 : 320, 185) + 0.48 * peak(1250, 420)) / p ** (horn ? 1.12 : 1.32)
      const phase = rand() * tau
      for (let i = 0; i < table.length; i++) table[i] += g * Math.sin((tau * p * i) / 2048 + phase)
    }
    const count = air ? 1 : horn ? 3 : 4
    for (let v = 0; v < count; v++) {
      const wave = new Float32Array(Math.round(R * (dur + 0.48)))
      const wobble = ((4.1 + rand()) * tau) / R
      const inc = ((2048 * f) / R) * (1 + (v - (count - 1) * 0.5) * 0.0029)
      const shift = rand() * tau,
        attack = Math.min(dur * 0.47, air ? 0.08 : horn ? 0.19 : choir ? 0.47 : 0.27)
      let phase = rand() * 2048,
        wind = 0
      for (let i = 0; i < wave.length; i++) {
        const t = i / R,
          k = Math.floor(phase),
          frac = phase - k
        const env = Math.min(1, t / attack) * Math.min(1, Math.max(0, 1 - (t - dur) / 0.48)) ** 2
        wind += (rand() * 2 - 1 - wind) * 0.28
        wave[i] =
          (table[k] * (1 - frac) + table[(k + 1) % 2048] * frac + wind * (air ? 0.083 : 0.023)) *
          env *
          (0.9 + 0.1 * Math.sin(4 * t + shift))
        phase += inc * (1 + 0.003 * Math.sin(wobble * i + shift) - 0.016 * Math.exp(-t * 34))
        if (phase >= 2048) phase -= 2048
      }
      add(at + rand() * 0.034, wave, vol / Math.sqrt(count), pan + (v - (count - 1) * 0.5) * 0.22)
    }
  }
  const melody = line.split(' ').filter((t) => t !== '|')
  if (melody.length !== 16 || chords.length !== 16) throw Error('Incomplete phrase: ' + id)

  // The judge's four-square march. A semitone above tonic darkens the horn call.
  // In the response the massed viols double the call one octave above the brass.
  function march(i, h, at) {
    const phrase = melody[i],
      reply = i >= 8
    const times = phrase.length === 3 ? [0, 1.5, 2] : phrase.length === 2 ? [0, 2.5] : [0]
    sustain('bow', at - 0.03, key + h[0], bar * 0.9, 0.23, -0.1)
    sustain('choir', at, key + h[1], bar * 0.83, 0.13, 0.14)
    for (const b of [0, 2]) {
      strike('drum', at + b * beat, b ? 36 : 32, b ? 0.39 : 0.63, b ? 0.13 : -0.11)
      strike('lute', at + b * beat + 0.018, key + h[0], 0.29, -0.2)
      sustain('bow', at + b * beat, key + h[b ? 3 : 2], beat * 0.84, 0.17, 0.24)
    }
    // Two short side-drum taps precede each heavy downbeat.
    for (const b of i % 4 === 3 ? [1.5, 1.75, 2.75, 3.25, 3.5, 3.75] : [1.5, 3.5, 3.75]) {
      strike('drum', at + b * beat, b < 2 ? 49 : 45, b === 3.75 ? 0.22 : 0.13, -0.33)
      strike('rim', at + b * beat + 0.005, 52, 0.1, 0.24)
    }
    if (i % 4 === 0) strike('chime', at, key + 12, 0.22, -0.42)
    if (phrase === '-') {
      for (const [k, degree] of [1, 2, 3, 4].entries())
        strike('lute', at + k * beat, key + h[degree], 0.29, 0.18)
      return
    }
    for (const [j, letter] of [...phrase].entries()) {
      const t = at + times[j] * beat
      const len = ((times[j + 1] ?? 4) - times[j]) * beat
      const pitch = key + 12 + notes[letter]
      sustain('horn', t, pitch, len * 0.74, 0.195, -0.04)
      if (reply) sustain('bow', t + 0.035, pitch + 12, len * 0.67, 0.085, 0.25)
    }
  }

  // The architect's wheel. Two imitative figures turn against each other in
  // 5/4, with a shorter answer in a second register and the fulcrum on beat 4.
  function orbit(i, h, at) {
    const phrase = melody[i]
    const times = { 1: [0], 2: [0, 3], 3: [0, 1.5, 3], 4: [0, 1, 2, 3] }[phrase.length]
    sustain('bow', at, key + h[0], bar * 0.96, 0.16, -0.1)
    for (const [k, degree] of [0, 2, 3, 1, 4, 3, 1, 2, 4, 2].entries()) {
      const time = at + k * beat * 0.5
      const accent = k === 0 || k === 6
      const pitch = key + h[degree] + 12
      strike('lute', time, pitch, accent ? 0.22 : 0.108, -0.46)
      if (k % 2 && i % 4 !== 3) strike('lute', time + beat / 4, key + h[4 - degree] + 12, 0.082, 0.51)
      if (accent) {
        strike('drum', time, k === 0 ? 39 : 46, 0.22, 0)
        strike('chime', time, pitch + 12, 0.082, 0.44)
      } else if (!(k % 2)) strike('rim', time, 74, 0.046, 0.31)
    }
    for (const [j, letter] of [...phrase].entries()) {
      const start = at + times[j] * beat
      const len = ((times[j + 1] ?? 5) - times[j]) * beat
      const pitch = key + 24 + notes[letter]
      sustain('wind', start, pitch, len * 0.81, 0.213, -0.24)
      if (i < 14) sustain('bow', start + 2 * beat, pitch - 12, len * 0.53, 0.105, 0.26)
      if (i >= 8 && i < 12) strike('chime', start, pitch, 0.097, 0.36)
    }
    if (i % 4 === 3) {
      for (let k = 0; k < 7; k++)
        strike('rim', at + bar - (beat * (7 - k)) / 4, 55 + k * 2, 0.042 + k * 0.009, 0.42 - k * 0.14)
    }
  }

  // The owl's court waltz. The bass and two plucked chords are deliberately
  // unbalanced; the second chord leans forward, the third comes slightly late.
  function waltz(i, h, at) {
    const phrase = melody[i]
    const times = phrase.length === 3 ? [0, 1, 2.25] : phrase.length === 2 ? [0, 1.75] : [0]
    strike('drum', at, 36, 0.197, 0.08)
    strike('lute', at, key + h[0], 0.276, -0.05)
    sustain('bow', at, key + h[0], beat * 1.78, 0.155, -0.08)
    for (const [pan, b] of [
      [-0.37, 0.94],
      [0.38, 2.05],
    ]) {
      for (let j = 0; j < 3; j++) {
        const pitch = key + h[j + 2] + 12
        strike('lute', at + beat * b + 0.016 * j, pitch, b < 1 ? 0.145 : 0.107, pan)
      }
    }
    if (i % 4 === 3) {
      for (const [k, degree] of [4, 3, 2, 1, 0].entries())
        strike('chime', at + beat * (1.75 + k / 4), key + h[degree] + 24, 0.081, -0.54 + 0.24 * k)
    }
    for (const [j, letter] of [...phrase].entries()) {
      const t = at + times[j] * beat,
        len = ((times[j + 1] ?? 3) - times[j]) * beat
      const pitch = key + 12 + notes[letter]
      sustain('choir', t, pitch, len * 0.84, 0.219, 0.08)
      if (i >= 8) sustain('wind', t + 0.04, pitch + 12, len * 0.71, 0.109, -0.32)
      if (j === 0) strike('chime', t, pitch + 12, 0.126, 0.25)
    }
    if (i % 4 === 0 || i > 11) sustain('bow', at, key + h[3], bar * 0.9, 0.09, 0.37)
  }
  const interview = { examiner: march, architect: orbit, bargain: waltz }[id]
  for (let i = 0; i < 16; i++) {
    const h = harmony[chords[i]],
      at = i * bar,
      busy = i >= 4 && i < 14
    if (interview) {
      interview(i, h, at)
      continue
    }
    const intensity = 0.8 + 0.2 * Math.cos((i % 4) * 0.9)
    sustain('bow', at - 0.07, key + h[0], bar, 0.25, 0)
    sustain('choir', at + 0.023, key + h[1], bar, 0.15, -0.16)
    sustain('bow', at + 0.05, key + h[3], bar * 0.94, 0.105, 0.16)
    if (i % 4 === 0) strike('chime', at, key + h[2] + 12, 0.116, 0.45)
    const seq = meter === 3 ? [2, 4, 3, 1, 3, 4] : [1, 3, 2, 4, 1, 2, 3, 2]
    for (let k = 0; k < seq.length; k++) {
      if ((!busy || !rhythm) && k % 2 === 1 && k !== 3) continue
      if ((i + k) % 7 === 0 && k) continue
      const degree = seq[i % 2 === 0 ? k : seq.length - k - 1]
      strike(
        'lute',
        at + (k * beat) / 2 + rand() * 0.02,
        key + h[degree] + (rhythm === 2 ? 12 : 0),
        (0.069 + 0.048 * rand()) * (k % 2 ? 0.79 : 1),
        k % 2 ? 0.42 : -0.43,
      )
    }
    const phrase = melody[i]
    if (phrase !== '-')
      for (let j = 0; j < phrase.length; j++) {
        const beats = phrase.length === 3 ? [0, 0.48, 0.745] : phrase.length === 2 ? [0, 0.665] : [0]
        const t = at + beats[j] * bar + 0.023,
          dur = ((beats[j + 1] ?? 1) - beats[j]) * bar
        const pitch = key + 12 + notes[phrase[j]]
        if (voice === 'lute' || voice === 'chime')
          strike(voice, t, pitch + (voice === 'chime' ? 12 : 0), 0.184, 0.02)
        else sustain(voice, t, pitch, dur * 0.85, 0.172 * intensity, 0)
        if (busy && j === 0) strike('lute', t - 0.015, pitch, 0.092, -0.08)
      }
    if (rhythm === 0) {
      if (i % 4 === 2) strike('chime', at + beat, key + h[4] + 12, 0.075, -0.41)
      if (id === 'hall' && i % 2 === 0) strike('drum', at, 34, 0.16, 0)
      continue
    }
    const beats = [
      [],
      [0, 1.5, 2.5, 3],
      [0, 2],
      [0, 2, 2.75],
      [0, 0.75, 2, 3.5],
      [0, 0.5, 1.5, 2, 2.75, 3.5],
    ][rhythm]
    for (const b of beats) {
      if (!busy && b % 1) continue
      strike(
        'drum',
        at + b * beat,
        b === 0 ? 33 : b % 1 ? 44 : 38,
        (b === 0 ? 0.39 : b % 1 ? 0.145 : 0.23) * (rhythm === 2 ? 0.67 : 1),
        b % 1 ? 0.21 : -0.12,
      )
      if (rhythm === 4 || rhythm === 5) strike('lute', at + b * beat, key + h[0], 0.22, -0.12)
    }
    if (i % 4 === 3) strike('drum', at + bar - 0.25 * beat, 46, 0.12, 0.37)
    if (rhythm === 3 || rhythm === 4 || rhythm === 2)
      for (let j = 0; j < meter; j++) strike('rim', at + beat * (j + 0.5), j % 2 ? 70 : 68, 0.038, 0.31)
  }
  // Feed the end into the beginning, including early reflections and the damped hall tail.
  function room(chan, other, spread) {
    const result = new Float32Array(N)
    for (const delay of [1051, 1439, 1717, 1973, 2267, 2591, 2821, 3121]) {
      const lag = delay + spread,
        ring = new Float32Array(lag)
      let filter = 0,
        k = 0
      for (let i = -R * 4; i < N; i++) {
        const j = i < 0 ? i + N : i,
          v = ring[k]
        filter += 0.28 * (v - filter)
        ring[k] = chan[j] * 0.73 + other[j] * 0.27 + filter * 0.71
        if (i >= 0) result[i] += v * 0.087
        if (++k === lag) k = 0
      }
    }
    for (let i = 0; i < N; i++) result[i] += chan[i] + 0.12 * other[(N + i - 7520 - spread) % N]
    return result
  }
  const left = room(L, Q, 0),
    right = room(Q, L, 173)
  let energy = 0
  for (let j = 0; j < N; j++) energy += left[j] ** 2 + right[j] ** 2
  const gain = 0.134 / Math.sqrt(energy / (2 * N))
  const pcm = new Float32Array(2 * N)
  for (let i = 0; i < N; i++) {
    pcm[2 * i] = 0.89 * Math.tanh(left[i] * gain)
    pcm[2 * i + 1] = 0.89 * Math.tanh(right[i] * gain)
  }
  const args = [
    '-y',
    '-loglevel',
    'error',
    '-f',
    'f32le',
    '-ar',
    String(R),
    '-ac',
    '2',
    '-i',
    '-',
    '-codec:a',
    'libmp3lame',
    '-b:a',
    '80k',
    'src/audio/score/' + id + '.mp3',
  ]
  const out = spawnSync(process.env.FFMPEG || 'ffmpeg', args, { input: Buffer.from(pcm.buffer) })
  if (out.status !== 0 || !Number.isFinite(gain))
    throw new Error('Failed rendering ' + id + ': ' + (out.error ?? out.stderr))
  console.log(id, N / R, 'seconds')
}
