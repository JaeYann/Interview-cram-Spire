// Run with npm run pixelfx -- <path to a patch-gg/pixelfx checkout> [contact.png].
// Only needed for art changes. All of the rendered strips ship with the game.
import { bossStrips, includeBody } from './boss-strips.mjs'
import { mkdirSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { resolve, join, dirname } from 'node:path'
import { pathToFileURL, fileURLToPath } from 'node:url'
const ref = '5294518ce7c72e48b6100a744596e0acf57f2826'
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const checkout = resolve(process.argv[2] ?? join(root, '../../work/pixelfx'))
if (execFileSync('git', ['rev-parse', 'HEAD'], { cwd: checkout, encoding: 'utf8' }).trim() !== ref)
  throw Error('Use patch-gg/pixelfx at ' + ref + ' for a reproducible render.')
const tools = (relative) => import(pathToFileURL(join(checkout, 'tools/lib', relative)).href)
const { loadEffect, renderFrames, canvas } = await tools('fxlib.mjs')
const { encodePNG } = await tools('png.mjs')
const out = join(root, 'src/pixelfx')
mkdirSync(out, { recursive: true })
const ramp = (str) => str.split(' ').map((c) => '#' + c)
const gold = ramp('472118 83421e b87526 edaa40 ffda72 fff0bd fffbe4 ffffff')
const fire = ramp('3f0d0b 711112 a82115 cd351c ec6527 ffaa45 ffe6a0 fffff2')
const blue = ramp('182830 234156 33647a 568ca0 86baca b6dde3 e4f9ed fffffa')
const plum = ramp('241120 37182d 502039 762b44 9e414e c96a60 e9a388 ffebce')
const moss = ramp('1d3529 31523c 487357 6c996c 99c580 c2e294 e9f9b0 ffffe5')
const range = (frames, from = 0, step = 1) => Array.from({ length: frames }, (_, i) => from + step * i)
// Each index is a frame in the original simulation. Hold the contact pose, then
// skip progressively more frames as the stroke cools and particles settle.
const bosses = bossStrips({ gold, blue, fire, ramp, range })
const recipes = {
  torch: [
    'fire/torch',
    [14, 10, 46, 66],
    range(30, 0, 2),
    { seed: 4, palette: ramp('8b3217 a8471e cc6226 ed842e ffab3c ffcb60 ffda7c fff1a7 fff8cb') },
  ],
  slash: [
    'melee/sword-slash',
    [0, 10, 132, 90],
    [1, 2, 3, 3, 4, 5, 6, 7, 8, 10, 12, 14, 17, 20, 23],
    { palette: gold },
  ],
  cross: [
    'melee/double-slash',
    [28, 14, 136, 94],
    [1, 2, 3, 4, 5, 6, 6, 6, 7, 8, 9, 10, 12, 14, 16, 18, 21, 24],
    { palette: fire },
  ],
  spark: [
    'impacts/hit-spark',
    [0, 0, 136, 80],
    [0, 1, 1, 2, 3, 4, 5, 6, 8, 11, 13, 15],
    { palette: gold },
  ],
  crit: [
    'impacts/crit-hit',
    [0, 0, 216, 136],
    [0, 1, 2, 2, 3, 4, 5, 6, 8, 10, 12, 15, 18, 22, 27],
    { palette: fire },
  ],
  parry: [
    'impacts/parry',
    [0, 0, 200, 112],
    [0, 1, 2, 3, 4, 6, 8, 10, 12, 15, 18, 21, 25, 30],
    { palette: gold },
  ],
  claw: [
    'melee/claw-swipe',
    [32, 16, 92, 80],
    [1, 2, 3, 4, 5, 6, 7, 8, 10, 13, 17, 21, 27],
    { palette: fire },
  ],
  shield: [
    'impacts/shield-block',
    [28, 25, 120, 78],
    [0, 1, 2, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 24, 27, 30, 33],
    { palette: blue },
  ],
  slam: [
    'impacts/ground-slam',
    [14, 38, 260, 170],
    [0, 1, 2, 3, 5, 7, 10, 13, 17, 22, 29, 35, 42, 54, 78],
    { palette: fire, stone: '#644a35' },
  ],
  lance: ['ice/ice-lance', [0, 0, 176, 64], range(12, 0, 2), { palette: blue }],
  bolt: [
    'lightning/lightning-strike',
    [14, 0, 212, 264],
    [17, 20, 22, 23, 23, 24, 26, 28, 31, 33, 38, 41, 44, 47, 51, 58, 68, 83],
    { palette: gold, sparks: gold.slice(3).reverse() },
  ],
  heal: [
    'holy/heal-aoe',
    [10, 0, 236, 136],
    [2, 5, 8, 11, 14, 17, 20, 24, 28, 33, 38, 44, 52, 62, 73, 86],
    { palette: moss },
  ],
  feather: [
    'holy/feather-burst',
    [0, 0, 160, 160],
    [0, 2, 4, 6, 8, 10, 13, 16, 20, 24, 28, 33, 39, 45, 51, 58, 66, 73, 84],
    { palette: gold },
  ],
  curse: [
    'shadow/curse',
    [10, 5, 92, 84],
    [2, 7, 11, 14, 16, 17, 18, 20, 23, 28, 35, 41, 48, 54, 58, 60, 61, 64, 69, 77, 87, 98],
    {
      palette: plum,
      bone: ramp('230f13 6a3032 b66851 e6ad73 ffe3ae'),
      actor: { x: 0, y: -38, w: 0, h: 0, mask: { w: 0, h: 0 } },
    },
  ],
  drain: [
    'shadow/soul-drain',
    [16, 10, 192, 100],
    range(21, 0, 4),
    {
      palette: ramp('281129 471b38 712452 a53853 c65464 e17680 ff9f77 ffd198'),
      soul: ramp('762747 cc5559 ff9f77 ffeabd'),
    },
  ],
  hex: [
    'shadow/hex-sigil',
    [16, 0, 136, 128],
    [2, 12, 22, 28, 32, 39, 44, 49, 54, 60, 66, 73, 78, 82, 89, 94, 99, 105, 112, 122],
    { palette: plum },
  ],
  thorn: [
    'nature/thorns',
    [10, 0, 206, 92],
    [0, 3, 5, 7, 9, 11, 13, 15, 18, 23, 31, 38, 43, 48, 52, 56, 61, 65, 72],
    { palette: ramp('24130d 4e2816 633719 985325 b67932 d6984f e2bb7a ffe6ad'), glow: gold.slice(1, 5) },
  ],
  charge: ['arcane/spell-charge', [0, 0, 120, 86], range(24, 0, 2), { palette: fire }],
  ...bosses,
}
const contact = process.argv[3]
  ? canvas(1030, 128 * Object.keys(process.env.BOSS_ONLY ? bosses : recipes).length, [36, 27, 21, 255])
  : null
let imports = '',
  manifest = '',
  row = 0
for (const [name, [id, [x, y, w, h], frames, options]] of Object.entries(recipes)) {
  const fx = await loadEffect(id)
  if (name in bosses && options.actor) includeBody(fx, name)
  const r = renderFrames(fx, { actor: false, bg: 'none', fps: 30, options: { ...options, light: 0 } })
  const width = w * frames.length
  if (x + w > r.w || y + h > r.h || width > 4096) throw Error('Invalid frame dimensions for ' + name)
  const pixels = new Uint8ClampedArray(width * h * 4)
  const samples = []
  let drawn = 0
  for (const [j, frame] of frames.entries()) {
    const src = r.frames[frame].clear
    const tile = new Uint8ClampedArray(w * h * 4)
    for (let v = 0; v < h; v++) {
      const from = ((v + y) * r.w + x) * 4
      tile.set(src.subarray(from, from + w * 4), v * w * 4)
    }
    // The beam spans most of the stage and is compressed vertically. Add a
    // second pixel to its streamlines so the streaks survive the downscale.
    if (name === 'drain') {
      for (let p = tile.length - 4; p >= w * 4; p -= 4) {
        const above = p - w * 4
        if (tile[above + 3] > tile[p + 3]) tile.copyWithin(p, above, above + 4)
      }
    }
    for (let p = 0; p < tile.length; p += 4) {
      // The game owns full-screen dimming and the time-stop frame.
      if (tile[p + 3] < 12 || (name === 'bolt' && tile[p] < 10 && tile[p + 1] < 10 && tile[p + 2] < 16))
        tile.fill(0, p, p + 4)
      else drawn++
    }
    for (let v = 0; v < h; v++)
      pixels.set(tile.subarray(v * w * 4, (v + 1) * w * 4), (v * width + j * w) * 4)
    if (contact) samples.push(tile)
  }
  if (!drawn) throw Error('Empty strip: ' + id)
  if (contact && (!process.env.BOSS_ONLY || name in bosses)) {
    const zoom = Math.min(154 / w, 112 / h)
    const cw = Math.round(w * zoom),
      ch = Math.round(h * zoom)
    contact.text(name, 8, row * 128 + 58, 2, [244, 195, 124])
    for (const [i, part] of [0, 0.14, 0.32, 0.54, 0.78, 0.94].entries()) {
      const tile = samples[Math.round((samples.length - 1) * part)]
      const pic = new Uint8ClampedArray(cw * ch * 4)
      for (let n = 0; n < cw * ch; n++) {
        const source = (Math.floor(n / cw / zoom) * w + Math.floor((n % cw) / zoom)) * 4
        pic.set(tile.subarray(source, source + 4), n * 4)
      }
      contact.paste(pic, cw, ch, 90 + i * 156 + ((154 - cw) >> 1), 128 * row + ((128 - ch) >> 1))
    }
    row++
  }
  const png = encodePNG(width, h, pixels)
  writeFileSync(join(out, name + '.png'), png)
  imports += 'import ' + name + " from './" + name + ".png'\n"
  manifest +=
    '  ' +
    name +
    ': { src: ' +
    name +
    ', width: ' +
    w +
    ', height: ' +
    h +
    ', frames: ' +
    frames.length +
    ' },\n'
  console.log(id, frames.length + ' frames', png.length + ' bytes')
}
writeFileSync(
  join(out, 'strips.ts'),
  '// Generated by tools/render-pixelfx.mjs. Edit the recipes there.\n' +
    imports +
    '\nexport const strips = {\n' +
    manifest +
    '} as const\n',
)
if (contact) writeFileSync(resolve(process.argv[3]), contact.png())
