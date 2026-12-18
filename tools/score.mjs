// Original score, rendered once for smooth looping even when a mobile browser is busy.
// Run from the project root with FFmpeg (libmp3lame) on PATH, or set FFMPEG.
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
  e: 2,
  f: 3,
  g: 5,
  a: 7,
  b: 8,
  c: 10,
  D: 12,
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
]
for (const [id, key, meter, bpm, chords, line, rhythm, voice] of score) {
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
  for (let i = 0; i < 16; i++) {
    const h = harmony[chords[i]],
      at = i * bar,
      busy = i >= 4 && i < 14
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
