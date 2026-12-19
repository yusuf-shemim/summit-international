'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

const CYCLE_MS = 10000
const FLIGHT_MS = 4600
const START_DELAY_MS = 900
// The logo plane's nose points up and to the right at roughly this angle.
const NOSE_ANGLE_DEG = -32
const NOSE_AXIS = { x: Math.cos((NOSE_ANGLE_DEG * Math.PI) / 180), y: Math.sin((NOSE_ANGLE_DEG * Math.PI) / 180) }

type Point = { x: number; y: number }

function bezier(p0: Point, p1: Point, p2: Point, p3: Point, t: number): Point {
  const u = 1 - t
  return {
    x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
    y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
  }
}

function bezierTangent(p0: Point, p1: Point, p2: Point, p3: Point, t: number): Point {
  const u = 1 - t
  return {
    x: 3 * u * u * (p1.x - p0.x) + 6 * u * t * (p2.x - p1.x) + 3 * t * t * (p3.x - p2.x),
    y: 3 * u * u * (p1.y - p0.y) + 6 * u * t * (p2.y - p1.y) + 3 * t * t * (p3.y - p2.y),
  }
}

const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2

export function TitlePlane() {
  const planeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const plane = planeRef.current
    const track = plane?.parentElement
    if (!plane || !track) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let width = track.clientWidth
    let height = track.clientHeight
    const observer = new ResizeObserver(() => {
      width = track.clientWidth
      height = track.clientHeight
    })
    observer.observe(track)

    let frame = 0
    let previousHeading: number | null = null
    let bank = 0
    let previousTime = performance.now()
    const startedAt = performance.now() + START_DELAY_MS

    const render = (now: number) => {
      frame = requestAnimationFrame(render)
      const elapsed = now - startedAt
      const cycleTime = ((elapsed % CYCLE_MS) + CYCLE_MS) % CYCLE_MS

      if (elapsed < 0 || cycleTime > FLIGHT_MS) {
        plane.style.opacity = '0'
        previousHeading = null
        bank = 0
        return
      }

      const progress = cycleTime / FLIGHT_MS
      const t = easeInOutSine(progress)

      // A low swoop under the first line that climbs out past the top right, echoing the logo's swoosh.
      const p0 = { x: -0.14 * width, y: 0.82 * height }
      const p1 = { x: 0.3 * width, y: 1.08 * height }
      const p2 = { x: 0.62 * width, y: 0.12 * height }
      const p3 = { x: 1.08 * width, y: -0.18 * height }

      const position = bezier(p0, p1, p2, p3, t)
      const tangent = bezierTangent(p0, p1, p2, p3, t)
      const heading = (Math.atan2(tangent.y, tangent.x) * 180) / Math.PI

      // Roll into the turn proportionally to how fast the heading changes, smoothed for a soft, natural bank.
      const dt = Math.max(1, now - previousTime)
      previousTime = now
      const turnRatePerSecond = previousHeading === null ? 0 : ((heading - previousHeading) / dt) * 1000
      previousHeading = heading
      const targetBank = Math.max(-35, Math.min(35, turnRatePerSecond * -0.9))
      bank += (targetBank - bank) * Math.min(1, dt / 220)

      const bob = Math.sin(progress * Math.PI * 3) * 2.5
      const depth = 1 + Math.sin(progress * Math.PI) * 0.12
      const fade = Math.min(1, progress / 0.1, (1 - progress) / 0.12)

      plane.style.opacity = String(Math.max(0, fade))
      plane.style.transform =
        `translate3d(${position.x}px, ${position.y + bob}px, 0) ` +
        `rotate(${heading - NOSE_ANGLE_DEG}deg) ` +
        `perspective(400px) rotate3d(${NOSE_AXIS.x}, ${NOSE_AXIS.y}, 0, ${bank}deg) ` +
        `scale(${depth})`
    }

    frame = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [])

  return (
    <div
      ref={planeRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 -mt-4 -ml-5 opacity-0 will-change-transform motion-reduce:hidden md:-mt-5 md:-ml-7"
    >
      <Image src="/images/summit-plane.png" alt="" width={214} height={156} className="h-7 w-auto md:h-10" />
    </div>
  )
}
