import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Check, Copy, Gift, LockKeyhole, Sparkles } from 'lucide-react'
import clsx from 'clsx'
import { getVoucherCode } from '../../lib/vouchers'
import { formatPoints } from '../../lib/format'
import type { VoucherOffer } from '../../data/vouchers'

interface ScratchVoucherProps {
  offer: VoucherOffer
  points: number
  ownerKey: string
  revealed: boolean
  onReveal: () => void
}

function paintScratchSurface(canvas: HTMLCanvasElement, offer: VoucherOffer) {
  const width = canvas.clientWidth
  const height = canvas.clientHeight
  if (width <= 0 || height <= 0) return

  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(width * dpr)
  canvas.height = Math.round(height * dpr)
  const context = canvas.getContext('2d')
  if (!context) return

  context.setTransform(dpr, 0, 0, dpr, 0, 0)
  context.clearRect(0, 0, width, height)
  context.globalCompositeOperation = 'source-over'

  const gradient = context.createLinearGradient(0, 0, width, height)
  gradient.addColorStop(0, '#24344a')
  gradient.addColorStop(0.45, '#0c1a2c')
  gradient.addColorStop(1, '#17263a')
  context.fillStyle = gradient
  context.fillRect(0, 0, width, height)

  context.save()
  context.strokeStyle = 'rgba(243,210,122,0.08)'
  context.lineWidth = 1
  for (let x = -height; x < width + height; x += 24) {
    context.beginPath()
    context.moveTo(x, 0)
    context.lineTo(x + height, height)
    context.stroke()
  }

  const spots = [
    [0.08, 0.16],
    [0.2, 0.74],
    [0.37, 0.22],
    [0.48, 0.84],
    [0.7, 0.15],
    [0.8, 0.68],
    [0.92, 0.34],
    [0.62, 0.56],
  ]
  context.fillStyle = `${offer.color}33`
  spots.forEach(([x, y], index) => {
    context.beginPath()
    context.arc(x * width, y * height, index % 2 === 0 ? 2.2 : 1.3, 0, Math.PI * 2)
    context.fill()
  })

  context.fillStyle = 'rgba(243,210,122,0.14)'
  context.beginPath()
  context.arc(width / 2, 43, 20, 0, Math.PI * 2)
  context.fill()

  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.fillStyle = '#f3d27a'
  context.font = '700 15px "Manrope Variable", sans-serif'
  context.fillText('✦', width / 2, 43)

  context.fillStyle = '#fff8e6'
  context.font = '800 19px "Manrope Variable", sans-serif'
  context.fillText('Scratch to reveal', width / 2, height / 2 - 4)

  context.fillStyle = 'rgba(231,234,240,0.48)'
  context.font = '600 10px "Manrope Variable", sans-serif'
  context.fillText('Use your cursor or finger', width / 2, height / 2 + 19)

  context.fillStyle = `${offer.color}aa`
  context.font = '700 8px "Manrope Variable", sans-serif'
  context.fillText('FICTIONAL DEMO VOUCHER', width / 2, height - 24)
  context.restore()
}

const confetti = [
  { left: '9%', top: '22%', color: '#f3d27a', delay: 0 },
  { left: '18%', top: '68%', color: '#6ee7b7', delay: 0.08 },
  { left: '32%', top: '14%', color: '#7dd3fc', delay: 0.15 },
  { left: '48%', top: '76%', color: '#fda4af', delay: 0.05 },
  { left: '62%', top: '12%', color: '#c4b5fd', delay: 0.18 },
  { left: '76%', top: '64%', color: '#f3d27a', delay: 0.1 },
  { left: '89%', top: '30%', color: '#fb923c', delay: 0.02 },
  { left: '94%', top: '82%', color: '#6ee7b7', delay: 0.22 },
]

export function ScratchVoucher({
  offer,
  points,
  ownerKey,
  revealed,
  onReveal,
}: ScratchVoucherProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const drawingRef = useRef(false)
  const lastPointRef = useRef<{ x: number; y: number } | null>(null)
  const [copied, setCopied] = useState(false)
  const [scratchHint, setScratchHint] = useState('Scratch the card to unlock the code')
  const reducedMotion = useReducedMotion()
  const unlocked = points >= offer.threshold
  const code = getVoucherCode(ownerKey, offer)

  useEffect(() => {
    if (revealed || !unlocked) return
    const canvas = canvasRef.current
    if (!canvas) return

    const redraw = () => paintScratchSurface(canvas, offer)
    redraw()
    const observer = new ResizeObserver(redraw)
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [offer, revealed, unlocked])

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1800)
    return () => window.clearTimeout(timer)
  }, [copied])

  function scratchAt(event: React.PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current
    if (!canvas || revealed) return
    const context = canvas.getContext('2d')
    if (!context) return
    const rect = canvas.getBoundingClientRect()
    const point = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    }
    const radius = Math.max(20, Math.min(38, rect.width * 0.075))

    context.globalCompositeOperation = 'destination-out'
    const previous = lastPointRef.current
    if (previous) {
      context.lineCap = 'round'
      context.lineJoin = 'round'
      context.lineWidth = radius * 1.8
      context.beginPath()
      context.moveTo(previous.x, previous.y)
      context.lineTo(point.x, point.y)
      context.strokeStyle = 'rgba(0,0,0,1)'
      context.stroke()
    }
    context.beginPath()
    context.arc(point.x, point.y, radius, 0, Math.PI * 2)
    context.fill()
    lastPointRef.current = point
  }

  function measureScratched() {
    const canvas = canvasRef.current
    if (!canvas || revealed) return
    const context = canvas.getContext('2d')
    if (!context) return

    try {
      const frame = context.getImageData(0, 0, canvas.width, canvas.height).data
      let clear = 0
      let total = 0
      for (let index = 3; index < frame.length; index += 32) {
        total += 1
        if (frame[index] < 28) clear += 1
      }
      const ratio = total > 0 ? clear / total : 0
      setScratchHint(`${Math.min(96, Math.round(ratio * 100))}% scratched`)
      if (ratio >= 0.43) {
        onReveal()
      }
    } catch {
      // Canvas readback can fail in locked-down browsers; the reveal button remains.
    }
  }

  function handlePointerDown(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!unlocked || revealed) return
    drawingRef.current = true
    lastPointRef.current = null
    event.currentTarget.setPointerCapture(event.pointerId)
    scratchAt(event)
    setScratchHint('Keep going — almost there')
  }

  function handlePointerMove(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current) return
    scratchAt(event)
  }

  function endScratch(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current) return
    drawingRef.current = false
    lastPointRef.current = null
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    measureScratched()
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  if (!unlocked) {
    const remaining = offer.threshold - points
    const progress = Math.min(100, (points / offer.threshold) * 100)
    return (
      <div className="relative overflow-hidden rounded-[24px] border border-white/[0.07] bg-[linear-gradient(145deg,rgba(13,28,49,0.94),rgba(5,12,22,0.98))] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <span
            className="inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.12em]"
            style={{
              borderColor: `${offer.color}33`,
              backgroundColor: offer.softColor,
              color: offer.color,
            }}
          >
            <span
              className="grid h-4 w-4 place-items-center rounded-full text-[8px] font-extrabold text-[#09121f]"
              style={{ backgroundColor: offer.color }}
            >
              {offer.mark}
            </span>
            {offer.partner} · demo
          </span>
          <LockKeyhole size={16} className="text-silver/30" />
        </div>
        <div className="mt-10 flex flex-col items-center text-center">
          <span className="grid h-14 w-14 place-items-center rounded-2xl border border-gold/15 bg-gold/[0.06] text-champagne">
            <LockKeyhole size={24} strokeWidth={1.5} />
          </span>
          <p className="mt-4 text-[22px] font-extrabold tracking-[-0.045em] text-white">
            {formatPoints(remaining)} LP to unlock
          </p>
          <p className="mt-1 max-w-[290px] text-[9px] font-medium leading-relaxed text-silver/35">
            Reach {formatPoints(offer.threshold)} Llama Points to scratch this {offer.partner}{' '}
            voucher. It is fictional, but the reveal is fun.
          </p>
          <div className="mt-4 w-full max-w-[290px]">
            <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-gold to-champagne transition-[width] duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-[7.5px] font-semibold text-silver/28">
              <span>{formatPoints(points)} LP</span>
              <span>{formatPoints(offer.threshold)} LP</span>
            </div>
          </div>
        </div>
        <p className="mt-7 text-center text-[7px] font-semibold uppercase tracking-[0.13em] text-silver/20">
          No real voucher is locked behind these points
        </p>
      </div>
    )
  }

  return (
    <div>
      <div
        className="relative min-h-[252px] overflow-hidden rounded-[24px] border shadow-[0_30px_80px_-38px_rgba(0,0,0,0.9)]"
        style={{
          borderColor: `${offer.color}40`,
          background: `radial-gradient(120% 130% at 5% 0%, ${offer.softColor}, transparent 58%), linear-gradient(145deg, #122238 0%, #081422 54%, #050d16 100%)`,
        }}
        data-testid={`voucher-card-${offer.id}`}
      >
        <div
          className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full blur-[65px]"
          style={{ backgroundColor: `${offer.color}24` }}
        />
        <div className="relative flex min-h-[252px] flex-col p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className="grid h-10 w-10 place-items-center rounded-xl border text-[16px] font-black text-[#07101c] shadow-[0_8px_24px_-10px_rgba(0,0,0,0.8)]"
                style={{
                  borderColor: `${offer.color}66`,
                  background: `linear-gradient(140deg, ${offer.color}, ${offer.color}b3)`,
                }}
              >
                {offer.mark}
              </span>
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/55">
                  {offer.partner}
                </p>
                <p className="mt-0.5 text-[7px] font-bold uppercase tracking-[0.13em] text-silver/25">
                  Fictional demo voucher
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-white/[0.07] bg-black/20 px-2 py-1 text-[7px] font-bold uppercase tracking-[0.1em] text-silver/35">
              <Gift size={9} />
              {formatPoints(offer.threshold)} LP
            </span>
          </div>

          <div className="mt-6">
            <p
              className="text-[39px] font-black leading-none tracking-[-0.065em] sm:text-[44px]"
              style={{ color: offer.color }}
            >
              {offer.valueLabel}
            </p>
            <p className="mt-1.5 text-[11px] font-bold text-white/80">{offer.title}</p>
            <p className="mt-1 max-w-[380px] text-[8.5px] font-medium leading-relaxed text-silver/32">
              {offer.description}
            </p>
          </div>

          <div className="mt-auto pt-4">
            <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-black/30 px-3 py-2.5">
              <div className="min-w-0">
                <p className="text-[6.5px] font-bold uppercase tracking-[0.14em] text-silver/25">
                  Fake coupon code
                </p>
                <p className="mt-1 break-all font-mono text-[10.5px] font-bold tracking-[0.04em] text-champagne">
                  {revealed ? code : '••••••••••••••••'}
                </p>
              </div>
              <button
                type="button"
                onClick={copyCode}
                disabled={!revealed}
                aria-label="Copy fictional demo coupon code"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.035] text-silver/40 transition-colors hover:border-gold/25 hover:text-champagne disabled:opacity-30"
              >
                {copied ? <Check size={12} className="text-emerald-300" /> : <Copy size={12} />}
              </button>
            </div>
            <p className="mt-2 text-[6.8px] font-semibold uppercase tracking-[0.11em] text-rose-200/35">
              Not redeemable · no real value · demo only
            </p>
          </div>

          {revealed ? (
            <>
              {!reducedMotion
                ? confetti.map((piece, index) => (
                    <motion.span
                      key={`${piece.left}-${piece.top}`}
                      initial={{ opacity: 0, scale: 0, y: 8 }}
                      animate={{ opacity: [0, 0.85, 0], scale: [0, 1, 0.7], y: [8, -10, -22] }}
                      transition={{
                        duration: 1.45,
                        delay: piece.delay,
                        ease: 'easeOut',
                      }}
                      className="pointer-events-none absolute h-1.5 w-1.5 rounded-sm"
                      style={{
                        left: piece.left,
                        top: piece.top,
                        backgroundColor: piece.color,
                        rotate: `${index * 37}deg`,
                      }}
                    />
                  ))
                : null}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute right-4 top-1/2 flex -translate-y-1/2 flex-col items-center gap-1.5 rounded-2xl border border-gold/15 bg-black/30 px-3 py-2 backdrop-blur-sm sm:right-6"
              >
                <Sparkles size={12} className="text-champagne" />
                <span className="text-[6.5px] font-bold uppercase tracking-[0.1em] text-champagne/65">
                  Revealed
                </span>
              </motion.div>
            </>
          ) : (
            <canvas
              ref={canvasRef}
              aria-label={`Scratch to reveal the fictional ${offer.partner} voucher code`}
              role="img"
              data-testid={`voucher-scratch-${offer.id}`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={endScratch}
              onPointerCancel={endScratch}
              className={clsx(
                'absolute inset-0 h-full w-full touch-none transition-opacity duration-500',
                reducedMotion ? 'opacity-95' : 'opacity-100',
              )}
            />
          )}
        </div>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1">
        <p className="text-[7.5px] font-medium text-silver/25">
          {revealed
            ? 'Revealed on this device. This code is intentionally fake.'
            : scratchHint}
        </p>
        {!revealed ? (
          <button
            type="button"
            onClick={onReveal}
            className="inline-flex items-center gap-1 text-[7.5px] font-bold text-champagne/45 transition-colors hover:text-champagne"
          >
            <Sparkles size={9} />
            Reveal without scratching
          </button>
        ) : null}
      </div>
    </div>
  )
}
