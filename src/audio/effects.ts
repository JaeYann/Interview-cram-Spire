import type { BossId } from '../data/bossPhases'

export type SoundCue =
  | 'select'
  | 'open'
  | 'close'
  | 'start'
  | 'deal'
  | 'play'
  | 'reward'
  | 'camp'
  | 'win'
  | 'loss'
  | 'correct'
  | 'wrong'
  | 'slash'
  | 'crit'
  | 'pierce'
  | 'shield'
  | 'cleanse'
  | 'heal'
  | 'heavy'
  | 'multi'
  | 'drain'
  | 'curse'
  | 'debuff'
  | 'charge'
  | 'ultimate'
  | 'thorns'
  | 'hit'
  | 'block'
  | 'fall'
  | `${BossId}-${'skill' | 'phase' | 'death'}`

const rate = 24000
const samples = (ms: number) => Math.round((ms * rate) / 1000)
const banks = new WeakMap<BaseAudioContext, Map<string, AudioBuffer>>()

/** Render each small, layered foley sample once. All offsets are in animation ms.
 * Slow replays stretch gesture timing much further than the instrument tails. */
function render(ctx: BaseAudioContext, cue: SoundCue, hits: number, speed: number) {
  const scene = cue.includes('-')
  const stretch = scene ? 1 / speed : 1
  const decay = scene && speed < 1 ? 1.42 : 1
  const data = new Float32Array(samples(scene ? 2200 * stretch : 2500))
  let end = 0
  let peak = 0.41
  // Local seeded noise, independent of the campaign and map generators.
  let seed = 721
  for (const c of cue) seed = (Math.imul(seed, 31) + c.charCodeAt(0)) | 0
  function random() {
    seed ^= seed << 13
    seed ^= seed >>> 17
    seed ^= seed << 5
    return (seed >>> 0) / 4294967296
  }
  // A resonator with a struck or bowed envelope. Pitch can glide to a new center.
  function tone(at: number, ms: number, hz: number, gain: number, to = hz, attack = 3) {
    const start = samples(at * stretch)
    const length = samples(ms * decay)
    const rise = samples(attack * decay)
    const omega = (2 * Math.PI) / rate
    let angle = random() * 2 * Math.PI
    for (let i = 0; i < length; i++) {
      const t = 1 - i / length
      const env = i < rise ? i / rise : (length - i) / (length - rise)
      angle += omega * (to + (hz - to) * t * t)
      data[start + i] += gain * env * env * Math.sin(angle)
    }
    end = Math.max(end, start + length)
  }
  // A moving band of noise supplies the friction of paper, steel and wind.
  function air(at: number, ms: number, hz: number, gain: number, to = hz, attack = 1) {
    const start = samples(at * stretch)
    const length = samples(ms * decay)
    const rise = samples(attack * decay)
    let low = 0,
      high = 0
    for (let i = 0; i < length; i++) {
      const f = hz + ((to - hz) * i) / length
      const a = f / (f + 2350)
      low += (random() * 2 - 1 - low) * a
      high += (low - high) * a * 0.18
      const env = i < rise ? i / rise : (length - i) / (length - rise)
      data[start + i] += (gain * env * env * (low - high)) / Math.sqrt(a)
    }
    end = Math.max(end, start + length)
  }
  function ring(at: number, hz: number, ms: number, gain: number) {
    tone(at, ms, hz, gain)
    tone(at, ms * 0.66, hz * 1.498, gain * 0.44)
    tone(at, ms * 0.45, hz * 2.32, gain * 0.3)
    tone(at, ms * 0.18, hz * 3.76, gain * 0.19)
    air(at, 24, 6200, gain * 0.5)
  }
  function drum(at: number, hz: number, ms: number, gain: number) {
    tone(at, ms, hz * 1.35, gain, hz)
    tone(at, ms * 0.38, hz * 2.2, gain * 0.57, hz * 1.5)
    tone(at, 36, hz * 5.4, gain * 0.63, hz * 1.08, 1)
    air(at, ms * 0.72, 370, gain * 0.66, 85)
    air(at, 52, 3400, gain * 0.57, 220)
  }
  function notes(pitches: number[], spacing: number, duration: number, gain: number, start = 0) {
    pitches.forEach((hz, i) => ring(start + spacing * i, hz, duration, gain * (i ? 0.82 : 1)))
  }
  function scatter(at: number, span: number, count: number, bright: boolean) {
    for (let i = 0; i < count; i++) {
      const t = at + (i / count) * span + random() * 15
      const g = (1 - i / count) * 0.3
      if (bright) ring(t, 830 + random() * 1590, 100 + 200 * random(), g)
      else air(t, 9 + random() * 38, 1200 + random() * 4600, g * 2)
    }
  }
  function sweep(at: number, ms: number, gain: number) {
    air(at, ms, 440, gain, 4800, ms * 0.38)
    air(at, ms * 1.2, 2050, gain * 0.7, 180, ms * 0.54)
  }
  function bolt(at: number) {
    drum(at, 54, 920, 0.74)
    air(at, 920, 3200, 0.7, 100)
    air(at + 94, 360, 320, 0.75, 1300)
    scatter(at, 275, 14, false)
    drum(at + 178, 47, 830, 0.46)
  }
  // Short, uneven folds and a low flex. The creases trail the movement of the leaflet.
  function paper(at: number, volume: number) {
    air(at, 132, 980, volume * 0.71, 4200, 20)
    tone(at + 26, 65, 285, volume * 0.36, 102)
    for (let i = 0; i < 8; i++) {
      const t = at + 13 * i + random() * 6
      air(t, 9 + random() * 17, 3100 + random() * 3900, volume * (1 - i / 11), 1080)
    }
  }
  // A ratchet clicks twice: first the moving tooth, then its lower wooden stop.
  function ratchet(at: number, pitch: number, volume: number) {
    tone(at, 41, pitch, volume, pitch * 0.91, 1)
    air(at, 16, 6300, volume * 0.7)
    tone(at + 15, 45, 290, volume * 0.74, 186, 1)
  }
  // Three shortening rebounds of a metal disk, with two inharmonic modes.
  function coin(at: number, pitch: number, volume: number) {
    for (const [i, bounce] of [0, 83, 129].entries()) {
      const t = at + bounce
      const gain = volume * 0.63 ** i
      tone(t, 186 - 42 * i, pitch, gain, pitch * 0.997, 1)
      tone(t, 111 - 24 * i, pitch * 1.91, gain * 0.34, pitch * 1.88, 1)
      air(t, 21, 5500, gain * 0.69, 1080)
    }
  }

  switch (cue) {
    case 'select':
      peak = 0.17
      drum(0, 325, 75, 0.6)
      ring(9, 910, 85, 0.2)
      break
    case 'open':
    case 'close': {
      peak = 0.23
      const open = cue === 'open'
      air(0, 195, open ? 700 : 4700, 0.6, open ? 4800 : 610, 53)
      air(45, 140, 6500, 0.28, 800, 26)
      drum(open ? 4 : 115, open ? 205 : 144, 132, 0.47)
      break
    }
    case 'deal':
      peak = 0.23
      for (let i = 0; i < 4; i++) {
        air(i * 47, 77, 2400 + i * 880, 0.6, 670, 14)
        tone(i * 47 + 18, 61, 390 - i * 20, 0.28, 195)
      }
      break
    case 'play':
      peak = 0.32
      sweep(0, 114, 0.62)
      drum(58, 196, 103, 0.69)
      air(62, 143, 6700, 0.36, 1150)
      break
    case 'start':
      drum(0, 80, 440, 0.83)
      notes([147, 220, 294, 440], 101, 660, 0.47, 26)
      sweep(96, 470, 0.21)
      break
    case 'camp':
      peak = 0.3
      air(0, 1190, 930, 0.25, 125, 120)
      scatter(60, 730, 18, false)
      notes([220, 330, 370], 153, 880, 0.44, 55)
      break
    case 'reward':
      notes([739.99, 1108.73, 1479.98], 64, 470, 0.6)
      scatter(5, 230, 9, true)
      break
    case 'win':
      drum(0, 66, 905, 0.7)
      drum(505, 60, 910, 0.69)
      notes([293.66, 369.99, 440, 587.33], 168, 1250, 0.56)
      notes([146.83, 220, 293.66], 34, 1670, 0.29, 505)
      sweep(32, 795, 0.27)
      scatter(524, 820, 17, true)
      break
    case 'loss':
      drum(0, 48, 1300, 0.8)
      notes([220, 174.61, 146.83, 110], 253, 1430, 0.38)
      air(54, 1700, 580, 0.29, 125, 480)
      break
    case 'correct':
      peak = 0.26
      notes([587.33, 880], 82, 275, 0.63)
      break
    case 'wrong':
      peak = 0.29
      drum(0, 143, 190, 0.5)
      tone(55, 281, 229, 0.31, 131)
      tone(55, 310, 239, 0.23, 136)
      break
    case 'slash':
      air(0, 207, 5100, 0.8, 245, 6)
      tone(0, 130, 850, 0.24, 109)
      drum(11, 112, 243, 0.59)
      ring(16, 1080, 360, 0.32)
      break
    case 'crit':
      peak = 0.51
      drum(0, 76, 481, 0.99)
      air(0, 286, 5100, 0.75, 255)
      ring(3, 769, 440, 0.52)
      sweep(29, 133, 0.56)
      ring(85, 1162, 550, 0.42)
      scatter(64, 275, 13, true)
      break
    case 'pierce':
      tone(0, 146, 2380, 0.32, 312, 1)
      air(0, 210, 7000, 0.7, 785)
      ring(2, 1478, 470, 0.57)
      drum(14, 91, 251, 0.44)
      scatter(20, 337, 16, true)
      break
    case 'shield':
      drum(0, 176, 260, 0.66)
      ring(6, 434, 540, 0.46)
      tone(0, 551, 202, 0.44, 438, 129)
      tone(0, 688, 308, 0.25, 659, 163)
      sweep(5, 441, 0.19)
      break
    case 'cleanse':
      sweep(0, 430, 0.41)
      notes([369.99, 440, 587.33, 739.99, 880], 64, 450, 0.29)
      scatter(192, 430, 9, true)
      break
    case 'heal':
      peak = 0.31
      tone(0, 540, 293.66, 0.4, 293.66, 102)
      notes([440, 587.33], 128, 641, 0.44)
      break
    case 'heavy':
      peak = 0.5
      drum(0, 58, 800, 1)
      air(0, 580, 2200, 0.64, 85)
      drum(66, 72, 380, 0.36)
      scatter(34, 411, 24, false)
      break
    case 'multi':
      peak = 0.34
      air(0, 104, 4200, 0.81, 1150)
      tone(0, 100, 736, 0.29, 133)
      drum(8, 118, 131, 0.55)
      break
    case 'drain':
      air(0, 610, 1690, 0.66, 180, 89)
      ;[118, 121, 180].forEach((f) => tone(0, 622, f * 2, 0.22, f, 98))
      tone(106, 461, 112, 0.24, 520, 97)
      break
    case 'curse':
      ring(0, 311, 481, 0.5)
      ring(69, 441, 507, 0.38)
      tone(20, 711, 192, 0.45, 60, 138)
      air(54, 633, 4400, 0.37, 170, 93)
      break
    case 'debuff':
      air(0, 390, 4100, 0.62, 270, 38)
      tone(18, 369, 337, 0.35, 121)
      tone(40, 368, 498, 0.23, 161)
      break
    case 'charge':
      tone(0, 986, 48, 0.46, 115, 663)
      tone(0, 1000, 93, 0.29, 225, 698)
      air(0, 905, 226, 0.64, 1770, 649)
      ring(681, 588, 372, 0.35)
      break
    case 'ultimate':
      peak = 0.51
      bolt(0)
      break
    case 'thorns':
      for (let i = 0; i < 5; i++) {
        air(i * 42, 92, 1300, 0.59, 4900)
        ring(i * 42, 595 + i * 122, 216, 0.37)
      }
      break
    case 'hit':
      drum(0, 93, 302, 0.85)
      air(0, 155, 1570, 0.59, 370)
      break
    case 'block':
      drum(0, 125, 221, 0.63)
      ring(3, 670, 368, 0.68)
      ring(12, 867, 226, 0.3)
      break
    case 'fall':
      drum(0, 72, 540, 0.65)
      air(0, 590, 1230, 0.53, 180)
      scatter(30, 360, 20, false)
      break
    case 'examiner-skill':
      // Sealing press: wound-up leather, an abrupt stop, then wax and paper.
      peak = 0.5
      paper(0, 0.31)
      tone(59, 300, 83, 0.36, 165, 201)
      air(132, 239, 2730, 0.49, 245, 134)
      drum(390, 54, 682, 1.08)
      tone(390, 97, 461, 0.63, 169, 1)
      air(390, 52, 5370, 0.8, 340)
      paper(421, 0.63)
      paper(525, 0.42)
      scatter(447, 371, 16, false)
      break
    case 'examiner-phase':
      // The ribbon peels and a draft of flame catches the edge of the scroll.
      paper(16, 0.49)
      paper(133, 0.39)
      tone(16, 890, 73.4, 0.44, 146.8, 401)
      air(254, 978, 110, 0.66, 1820, 236)
      drum(416, 73, 505, 0.78)
      tone(421, 849, 146.8, 0.38, 146.8, 99)
      tone(431, 819, 219.9, 0.24, 219.9, 110)
      scatter(454, 748, 43, false)
      break
    case 'examiner-death':
      // The seal snaps in two dry cracks; warm ash hisses out behind it.
      drum(0, 127, 207, 0.63)
      air(5, 80, 5300, 0.72, 710)
      drum(143, 74, 433, 0.75)
      paper(163, 0.66)
      paper(236, 0.48)
      tone(205, 907, 156, 0.46, 38, 36)
      air(282, 1125, 2000, 0.53, 80, 171)
      scatter(279, 922, 41, false)
      break
    case 'architect-skill':
      // A rotating compass releases up to three blades, one every 160 ms.
      for (let i = 0; i < hits; i++) {
        const t = 150 + i * 160
        const f = [659, 988, 1318][i]
        ratchet(t - 146, f * 1.47, 0.25)
        tone(t - 107, 103, f * 1.3, 0.28, f * 0.72, 72)
        air(t - 113, 158, 380, 0.45, 4120, 88)
        ring(t, f, i === 2 ? 534 : 288, 0.57)
        air(t, 91, 6080, 0.74, 1060)
        drum(t + 5, i === 2 ? 77 : 116, 217, 0.51)
      }
      break
    case 'architect-phase':
      // Stagger the two escapements as the outer dial races to catch the inner one.
      for (let i = 0; i < 11; i++) {
        const t = 137 * i - 5.4 * i * i
        ratchet(t, i % 2 ? 702 : 1089, 0.35)
        ratchet(t + 43, 1726, 0.16)
      }
      tone(0, 1020, 82.4, 0.41, 329.6, 671)
      sweep(488, 637, 0.32)
      drum(933, 87, 401, 0.75)
      notes([329.63, 493.88, 659.26], 39, 704, 0.44, 936)
      break
    case 'architect-death':
      // A bent brass ring unwinds, the teeth fall away and the hub hits the ground.
      tone(0, 822, 678, 0.32, 96, 32)
      tone(2, 790, 684, 0.24, 102, 60)
      for (let i = 0; i < 8; i++) ratchet(17 + i * 31 + 7.1 * i * i, 1709 - i * 131, 0.33)
      ring(108, 990, 395, 0.47)
      ring(319, 652, 421, 0.36)
      drum(682, 67, 571, 0.78)
      ring(686, 247, 731, 0.51)
      scatter(712, 571, 19, true)
      break
    case 'hr-skill':
      // The pans tilt in opposite directions, crash into the beam and spill gold.
      peak = 0.48
      tone(0, 337, 415, 0.23, 615, 131)
      tone(2, 330, 615, 0.24, 308, 121)
      air(91, 291, 1200, 0.43, 398, 143)
      drum(390, 71, 522, 0.93)
      ring(390, 371, 693, 0.53)
      ring(401, 559, 549, 0.31)
      for (let i = 0; i < 8; i++)
        coin(425 + i * 47 + random() * 25, 1290 + random() * 817, 0.27 - i * 0.024)
      break
    case 'hr-phase':
      // Two wing strokes, then the feather crown unfurls above a rising chord.
      sweep(5, 315, 0.4)
      sweep(297, 521, 0.58)
      for (let i = 0; i < 5; i++) air(328 + i * 51, 206, 930, 0.21, 4490, 64)
      notes([369.99, 554.37, 739.99, 880, 1108.73], 111, 741, 0.39, 343)
      tone(496, 925, 184.99, 0.34, 184.99, 242)
      coin(853, 1760, 0.23)
      break
    case 'hr-death':
      // Gold falls in a last little waltz. A sheet settles, then the offer is stamped.
      sweep(0, 485, 0.43)
      ;[1480, 1318, 1109, 988, 880, 740].forEach((f, i) => coin(68 + i * 117, f, 0.3 - i * 0.02))
      air(125, 809, 2000, 0.25, 345, 248)
      paper(805, 0.52)
      drum(1052, 96, 243, 0.73)
      tone(1052, 60, 422, 0.52, 228, 1)
      ring(1063, 554.37, 464, 0.3)
      break
    case 'redisson-skill':
      for (let i = 0; i < 7; i++) ring(i * 52, 481 + (i % 3) * 139, 149, 0.28 + i * 0.015)
      sweep(122, 359, 0.61)
      drum(390, 54, 837, 1.1)
      ring(395, 234, 641, 0.43)
      scatter(405, 510, 28, false)
      break
    case 'redisson-phase':
      air(0, 1350, 173, 0.68, 1290, 499)
      drum(310, 65, 887, 0.77)
      scatter(336, 1100, 47, false)
      ;[395, 523, 704].forEach((t, i) => ring(t, 470 - i * 96, 421, 0.49))
      break
    case 'redisson-death':
      ring(0, 411, 466, 0.7)
      ring(62, 512, 277, 0.44)
      drum(110, 58, 903, 0.8)
      air(16, 1360, 1603, 0.67, 126, 205)
      scatter(100, 1150, 35, false)
      ;[398, 644, 799, 932].forEach((t, i) => ring(t, 515 - i * 67, 210, 0.29 - i * 0.054))
      break
    case 'innodb-skill':
      for (let i = 0; i < hits; i++) {
        const t = 150 + 160 * i
        sweep(t - 85, 120, 0.34)
        drum(t, 80 + i * 25, 322, 0.75)
        ring(t, i ? 1472 : 1080, 337, 0.51)
        scatter(t + 4, 166, 8, true)
      }
      break
    case 'innodb-phase':
      tone(0, 1020, 106, 0.34, 58, 314)
      sweep(146, 771, 0.53)
      drum(330, 98, 836, 0.72)
      ring(586, 902, 496, 0.54)
      ring(720, 1334, 561, 0.51)
      scatter(556, 710, 16, true)
      break
    case 'innodb-death':
      air(0, 540, 4140, 0.52, 570)
      ring(0, 1110, 521, 0.47)
      ring(29, 1630, 443, 0.42)
      scatter(1, 1200, 36, true)
      drum(491, 69, 641, 0.53)
      scatter(557, 762, 21, false)
      break
    case 'fullgc-skill':
      // Tick, deliberate near-silence during the frozen frame, then the bolt.
      ring(0, 893, 68, 0.58)
      drum(26, 244, 65, 0.41)
      bolt(406)
      break
    case 'fullgc-phase':
      for (let i = 0; i < 8; i++) {
        const t = 172 * i - 7 * i * i
        ring(t, i % 2 ? 1115 : 781, 66, 0.39)
        drum(t, 288, 53, 0.45)
      }
      tone(523, 815, 116, 0.41, 443, 518)
      air(523, 831, 480, 0.59, 2830, 537)
      ring(1084, 294, 542, 0.52)
      break
    case 'fullgc-death':
      ring(0, 220, 1441, 0.61)
      ring(8, 218, 1371, 0.27)
      air(128, 1221, 4025, 0.24, 570, 284)
      scatter(310, 1070, 39, false)
      tone(101, 1042, 294, 0.26, 73, 96)
      break
    case 'aqs-skill':
      for (let i = 0; i < hits; i++) {
        const t = 150 + 160 * i
        sweep(t - 123, 165, 0.62)
        tone(t - 123, 151, 410 + 90 * i, 0.21, 976 + 110 * i, 91)
        drum(t, 138 - 27 * i, 215, 0.72)
        ring(t, 613 + 198 * i, 208, 0.33)
      }
      break
    case 'aqs-phase':
      tone(0, 1059, 110, 0.32, 110, 185)
      tone(0, 997, 165, 0.21, 165, 176)
      drum(298, 62, 780, 0.84)
      for (let i = 0; i < 3; i++) {
        const t = 550 + i * 126
        sweep(t, 249, 0.55)
        ring(t + 90, 330 + i * 110, 473, 0.37)
      }
      break
    case 'aqs-death':
      drum(0, 75, 498, 0.6)
      ;[440, 330, 220, 165, 110].forEach((hz, i) => {
        tone(i * 141, 828, hz, 0.4 - i * 0.043, hz * 0.74, 85)
        sweep(i * 141, 321, 0.49 - i * 0.068)
      })
      ring(695, 660, 809, 0.18)
      break
  }

  // Short, asymmetric stone-room reflections. The dry transient remains centered.
  const buffer = ctx.createBuffer(2, end + samples(210), rate)
  for (let channel = 0; channel < 2; channel++) {
    const out = buffer.getChannelData(channel)
    const near = samples(channel ? 27 : 19),
      far = samples(channel ? 77 : 99)
    let reflection = 0
    for (let i = 0; i < out.length; i++) {
      const dry = data[i] ?? 0
      const early = i >= near ? (data[i - near] ?? 0) : 0
      const late = i >= far ? out[i - far] : 0
      reflection += 0.48 * (early * 0.19 + late * 0.16 - reflection)
      out[i] = dry + reflection
    }
  }
  let max = 0.001
  for (let channel = 0; channel < 2; channel++) {
    const out = buffer.getChannelData(channel)
    for (let i = 0; i < out.length; i++) max = Math.max(max, Math.abs(out[i]))
  }
  for (let channel = 0; channel < 2; channel++) {
    const out = buffer.getChannelData(channel)
    for (let i = 0; i < out.length; i++) out[i] *= peak / max
  }
  return buffer
}

export function playEffect(
  ctx: BaseAudioContext,
  output: AudioNode,
  cue: SoundCue,
  when: number,
  variant = 0,
  options: { hits?: number; speed?: number } = {},
): void {
  let bank = banks.get(ctx)
  if (!bank) banks.set(ctx, (bank = new Map()))
  const boss = cue.includes('-')
  const count = cue === 'innodb-skill' ? 2 : cue === 'aqs-skill' || cue === 'architect-skill' ? 3 : 1
  const hits = Math.min(count, Math.max(1, Math.round(options.hits || count)))
  const speed = boss && options.speed === 0.35 ? 0.35 : 1
  const key = cue + '-' + hits + '-' + speed
  let buffer = bank.get(key)
  if (!buffer) {
    buffer = render(ctx, cue, hits, speed)
    bank.set(key, buffer)
  }
  const source = ctx.createBufferSource()
  source.buffer = buffer
  // Never shift a boss's hit markers or detune the melodic success cues.
  if (/^(deal|play|hit|multi|crit|block|slash|pierce|heavy|thorns|fall|open|close)$/.test(cue)) {
    source.playbackRate.value = [1, 1.053, 0.958, 1.025, 0.98][Math.abs(Math.trunc(variant)) % 5]
  }
  source.connect(output)
  source.onended = () => source.disconnect()
  source.start(when)
}
