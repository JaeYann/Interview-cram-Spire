// Bake the *actual* hand-drawn bosses into PixelFX's actor-aware effects.
// Rasterization runs in the art tool only. The browser ships no renderer.
import { build } from 'esbuild'
import { Resvg } from '@resvg/resvg-js'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
const require = createRequire(import.meta.url)
const result = await build({
  entryPoints: [fileURLToPath(new URL('../src/components/Monster.tsx', import.meta.url))],
  bundle: true,
  write: false,
  jsx: 'automatic',
  format: 'cjs',
  platform: 'node',
  packages: 'external',
})
const entry = { exports: {} }
new Function('module', 'require', result.outputFiles[0].text)(entry, require)
function body(id, floor, phase2 = true) {
  const svg = renderToStaticMarkup(createElement(entry.exports.Monster, { id, floor, phase2 }))
  const w = 64,
    h = 60
  const rgba = new Resvg(svg, { fitTo: { mode: 'width', value: w } }).render().pixels
  const data = new Uint8Array(w * h),
    pixels = new Uint32Array(w * h)
  for (let i = 0; i < data.length; i++) {
    if (rgba[i * 4 + 3] < 140) continue
    data[i] = 1
    pixels[i] = (255 << 24) | (rgba[i * 4 + 2] << 16) | (rgba[i * 4 + 1] << 8) | rgba[i * 4]
  }
  if (data.reduce((a, b) => a + b, 0) < 400) throw Error('Missing silhouette: ' + id)
  return { x: -w / 2, y: -h, w, h, mask: { w, h, data }, pixels }
}

// PixelFX exports only the transparent effect layer. Supply the body below
// the ice and the disintegration wave until each effect takes over the pixels.
export function includeBody(fx, name) {
  const mod = fx.mod
  fx.mod = {
    ...mod,
    create(options) {
      const inst = mod.create(options)
      const { mask, pixels, x, y } = options.actor
      let time = 0
      return {
        ...inst,
        update(dt) {
          time += dt
          inst.update(dt)
        },
        drawBack(p) {
          inst.drawBack?.(p)
          // Coins emerge from the ledger. Fold the owl into that point as they fly out.
          const folding = name.startsWith('settle')
          const fold = folding ? Math.min(1, time / 0.53) ** 2 : 0
          const alpha = folding
            ? 1 - fold
            : name === 'unbound'
              ? Math.min(1, Math.max(0, (0.75 - time) / 0.43))
              : mod.actorAlpha(time)
          if (alpha <= 0) return
          for (let i = 0; i < pixels.length; i++) {
            if (!mask.data[i]) continue
            const u = x + (i % mask.w),
              v = y + Math.floor(i / mask.w)
            p.px(Math.round(u * (1 - fold)), Math.round(v * (1 - fold) - 16 * fold), pixels[i], alpha)
          }
        },
      }
    },
  }
}
export function bossStrips({ gold, blue, fire, ramp, range }) {
  const cinnabar = ramp('240a0a 460e13 76121d 991722 ce3423 ea6f3c ffd990 fffadc')
  const jade = ramp('112326 153c3d 185555 207d76 4fa999 8be0c2 ffe6a6 fffff2')
  const amber = ramp('301411 68250f 9c4a17 c47724 eaa336 ffc84e ffe6a0 ffffdf')
  // Keep the original form in a lethal hit that completely skips phase two.
  const endings = {}
  for (const phase of [true, false]) {
    const suffix = phase ? '' : 'Base'
    endings['verdict' + suffix] = [
      'spawn/dissolve-burn',
      [0, 0, 96, 112],
      [...range(19, 0, 3), 57, 60, 64, 68, 73, 79, 86, 96, 106],
      { palette: cinnabar, seed: 34, actor: body('examiner', 5, phase) },
    ]
    endings['starfall' + suffix] = [
      'spawn/shatter-death',
      [2, 0, 164, 96],
      [0, 7, 14, 21, 29, 36, 38, 40, 41, 42, 42, 43, 45, 47, 50, 53, 57, 62, 66, 70, 75, 81, 87, 98],
      { palette: jade, seed: 51, actor: body('architect', 10, phase) },
    ]
    endings['settle' + suffix] = [
      'spawn/coin-drop',
      [0, 0, 160, 88],
      [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 21, 25, 29, 32, 35, 38, 43, 48, 54, 60, 66, 72, 78, 84, 89],
      {
        palette: amber,
        smoke: ramp('4a2319 78351a ad6437 f6cf88'),
        coins: 13,
        seed: 117,
        actor: body('hr', 13, phase),
      },
    ]
  }
  const shadow = ramp('1c111c 2c1729 49213a 73405d a66c7e d9a285 f6d08e fff9da')
  const ice = ramp('10212e 183950 25516a 36738d 68a5b7 a8d8e2 e2f6f5 fffef5')
  return {
    sealStrike: [
      'melee/hammer-smash',
      [0, 0, 204, 112],
      [3, 4, 5, 5, 6, 7, 8, 9, 10, 12, 14, 17, 20, 24, 28, 32, 38, 44, 50, 58],
      { palette: cinnabar, stone: '#601e14', seed: 53 },
    ],
    inkstorm: [
      'fire/fire-tornado',
      [0, 0, 120, 152],
      range(30, 0, 2),
      { palette: cinnabar, height: 88, seed: 15 },
    ],
    orbitSlash: [
      'melee/spin-slash',
      [0, 0, 208, 104],
      [1, 2, 3, 4, 5, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 17, 19, 21, 23],
      { palette: jade, sparks: amber.slice(3).reverse(), radius: 62, seed: 35 },
    ],
    meridian: [
      'arcane/magic-circle-cast',
      [0, 0, 200, 220],
      [0, 7, 14, 21, 28, 36, 42, 46, 49, 52, 55, 60, 65, 70, 76, 80, 86, 92, 99, 109],
      { palette: jade, seed: 73 },
    ],
    gavel: [
      'holy/smite',
      [0, 0, 224, 176],
      [1, 5, 9, 12, 14, 16, 17, 18, 18, 19, 21, 24, 29, 35, 42, 50, 63, 75],
      { palette: amber, stone: '#69351a', seed: 45 },
    ],
    pinions: [
      'holy/feather-burst',
      [0, 0, 160, 160],
      [1, 3, 5, 7, 9, 11, 13, 15, 18, 21, 24, 27, 30, 34, 38, 42, 46, 50, 54, 58, 62, 67, 73, 79, 86],
      { palette: amber.slice(2), seed: 26 },
    ],
    ...endings,
    inferno: [
      'fire/flame-pillar',
      [24, 14, 136, 240],
      [
        1, 5, 10, 13, 15, 17, 18, 19, 20, 21, 23, 27, 32, 38, 45, 53, 59, 64, 68, 73, 79, 87, 99, 115,
        140,
      ],
      { palette: fire, stone: '#68412f', height: 119 },
    ],
    molten: [
      'fire/fire-ring',
      [12, 8, 200, 120],
      [0, 3, 5, 7, 9, 11, 13, 15, 18, 21, 25, 30, 35, 40, 46, 51, 59, 69, 81, 102],
      { palette: fire, reach: 74 },
    ],
    pyre: [
      'spawn/dissolve-burn',
      [0, 0, 96, 112],
      [
        0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74,
        79, 86, 94, 104,
      ],
      { palette: fire, actor: body('redisson', 3) },
    ],
    fangs: [
      'ice/ice-spikes',
      [0, 0, 192, 112],
      [0, 3, 5, 8, 10, 13, 15, 18, 21, 25, 29, 34, 39, 41, 43, 47, 50, 55, 63, 74, 87],
      { palette: ice, reach: 118, height: 62 },
    ],
    rime: [
      'ice/frost-nova',
      [34, 0, 220, 192],
      [0, 6, 10, 13, 15, 16, 17, 18, 20, 23, 26, 30, 35, 43, 52, 65, 78, 92],
      { palette: ice, reach: 77 },
    ],
    fracture: [
      'spawn/shatter-death',
      [2, 0, 164, 96],
      [0, 5, 9, 13, 16, 18, 23, 29, 34, 38, 40, 41, 42, 43, 44, 46, 49, 53, 58, 63, 68, 76, 85, 96],
      { palette: blue, actor: body('innodb', 6) },
    ],
    clock: [
      'arcane/time-stop',
      [25, 8, 146, 128],
      [
        0, 4, 7, 10, 11, 15, 18, 22, 27, 32, 39, 46, 52, 54, 59, 66, 70, 72, 73, 74, 76, 80, 86, 91, 98,
        106,
      ],
      { palette: gold },
    ],
    rewind: [
      'arcane/mana-burst',
      [4, 0, 200, 150],
      [1, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 19, 22, 26, 31, 38, 46, 53],
      { palette: gold },
    ],
    sand: [
      'spawn/disintegrate',
      [0, 0, 176, 100],
      [0, 5, 9, 12, 13, 14, 16, 18, 21, 24, 27, 30, 33, 36, 39, 42, 46, 50, 55, 60, 67, 80, 97],
      { palette: gold, accent: ramp('ba5d24 f7bb58 fff5d5'), actor: body('fullgc', 9) },
    ],
    sweep: [
      'melee/spear-sweep',
      [16, 4, 184, 80],
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 14, 17, 21, 26, 32, 40],
      { palette: shadow, sparks: gold.slice(2, 6).reverse(), stone: '#513639' },
    ],
    phalanx: [
      'shadow/shadow-tendrils',
      [8, 0, 192, 130],
      [0, 5, 9, 12, 14, 16, 18, 22, 26, 32, 39, 46, 53, 60, 67, 73, 78, 83, 88, 91, 95],
      { palette: shadow },
    ],
    unbound: [
      'spawn/soul-rise',
      [0, 0, 96, 140],
      [
        0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60, 63, 66, 69, 72,
        75, 79, 85, 93,
      ],
      { palette: shadow, height: 24, actor: body('aqs', 12) },
    ],
  }
}
