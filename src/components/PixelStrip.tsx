import { strips } from '../pixelfx/strips'

export type PixelName = keyof typeof strips
interface Playback {
  name: PixelName
  duration: number
  delay?: number
  loop?: boolean
}
type Bounds = { x?: number; y?: number; width?: number; height?: number }

// One SVG viewport clips the horizontal strip to a single frame. Negative delays
// stagger looping flames. One-shots step past the last cell, back to transparent.
export function PixelStrip({ name, duration, delay = 0, loop = false, ...bounds }: Playback & Bounds) {
  const { src, width, height, frames } = strips[name]
  return (
    <svg
      className="pixel-strip"
      data-pixelfx={name}
      aria-hidden="true"
      focusable="false"
      width="100%"
      height="100%"
      {...bounds}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
    >
      <image
        href={src}
        width={width * frames}
        height={height}
        preserveAspectRatio="none"
        style={{
          animationDuration: duration + 'ms',
          animationDelay: delay + 'ms',
          animationTimingFunction: `steps(${frames}, end)`,
          animationIterationCount: loop ? 'infinite' : 1,
        }}
      />
    </svg>
  )
}

type Point = [number, number]
interface Placement {
  anchor: Point // Contact pixel in a source frame
  at?: Point // Contact point as a fraction of the actor box
  span: number // Width in actor boxes
  turn?: number
  mirror?: boolean
}

export function Sprite({
  anchor,
  at = [0.5, 0.5],
  span,
  turn = 0,
  mirror = false,
  ...play
}: Playback & Placement) {
  const { width, height } = strips[play.name]
  const [x, y] = [(anchor[0] / width) * 100, (anchor[1] / height) * 100]
  return (
    <div
      className="pixel-sprite"
      style={{
        left: at[0] * 100 + '%',
        top: at[1] * 100 + '%',
        width: span * 100 + '%',
        height: ((span * height) / width) * 100 + '%',
        translate: `-${x}% -${y}%`,
        transformOrigin: `${x}% ${y}%`,
        transform: `rotate(${turn}deg) scaleX(${mirror ? -1 : 1})`,
      }}
    >
      <PixelStrip {...play} />
    </div>
  )
}
