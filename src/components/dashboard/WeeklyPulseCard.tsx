import { motion } from 'framer-motion'
import { Flame, TrendingUp } from 'lucide-react'
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts'
import { WEEKLY_ACTIVITY } from '../../data/demo'

const EMPTY_ACTIVITY = WEEKLY_ACTIVITY.map((day) => ({ ...day, minutes: 0, points: 0 }))

export function WeeklyPulseCard({ isDemo }: { isDemo: boolean }) {
  const activity = isDemo ? [...WEEKLY_ACTIVITY] : EMPTY_ACTIVITY
  const totalMinutes = activity.reduce((total, day) => total + day.minutes, 0)
  const totalHours = Math.floor(totalMinutes / 60)
  const remainingMinutes = totalMinutes % 60

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby="pulse-heading"
      className="relative flex h-full flex-col overflow-hidden rounded-[24px] border border-white/[0.065] sm:col-span-2 lg:col-span-5 bg-[linear-gradient(145deg,rgba(8,21,38,0.92),rgba(5,11,21,0.96))] p-5 shadow-[0_26px_80px_-38px_rgba(0,0,0,0.9)] sm:p-6"
    >
      <div className="pointer-events-none absolute -right-14 top-0 h-44 w-44 rounded-full bg-gold/[0.06] blur-[60px]" />

      <div className="relative flex items-start justify-between">
        <div>
          <p className="flex items-center gap-1.5 text-[8.5px] font-bold uppercase tracking-[0.19em] text-champagne/55">
            <TrendingUp size={11} strokeWidth={1.8} />
            Learning momentum
          </p>
          <h2 id="pulse-heading" className="mt-1.5 text-[19px] font-extrabold tracking-[-0.04em] text-white">
            A quiet, powerful habit.
          </h2>
        </div>
        <div className="flex items-center gap-1.5 rounded-full border border-gold/15 bg-gold/[0.055] px-2.5 py-1">
          <Flame size={10} className="text-champagne" />
          <span className="text-[8px] font-bold text-champagne/70">
            {isDemo ? '7 days' : 'No activity yet'}
          </span>
        </div>
      </div>

      <div className="relative mt-4 flex items-end justify-between">
        <div>
          <p className="text-[27px] font-extrabold leading-none tracking-[-0.055em] text-white">
            {totalHours}h {remainingMinutes}m
          </p>
          <p className="mt-1 text-[8.5px] font-medium text-silver/32">learned this week</p>
        </div>
        <span className="rounded-full border border-white/[0.055] bg-white/[0.025] px-2 py-1 text-[8px] font-semibold text-silver/35">
          Mon — Sun
        </span>
      </div>

      <div className="relative -mx-1 mt-3 h-[126px] w-[calc(100%+0.5rem)]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={activity} margin={{ top: 12, right: 6, left: 6, bottom: 0 }}>
            <defs>
              <linearGradient id="weekly-pulse-gold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F3D27A" stopOpacity={0.34} />
                <stop offset="55%" stopColor="#C99532" stopOpacity={0.1} />
                <stop offset="100%" stopColor="#C99532" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              interval={0}
              tick={{ fill: 'rgba(174,184,199,0.32)', fontSize: 8, fontWeight: 600 }}
              dy={7}
            />
            <Tooltip
              cursor={{ stroke: 'rgba(243,210,122,0.22)', strokeWidth: 1, strokeDasharray: '3 4' }}
              contentStyle={{
                borderRadius: 10,
                border: '1px solid rgba(243,210,122,0.18)',
                background: '#081426',
                boxShadow: '0 12px 30px -12px rgba(0,0,0,0.8)',
                fontSize: 9,
                color: '#fff',
                padding: '6px 9px',
              }}
              labelStyle={{ color: 'rgba(243,210,122,0.65)', fontWeight: 700, fontSize: 8 }}
              itemStyle={{ color: '#F3D27A', fontSize: 9, padding: 0 }}
              formatter={(value) => [`${value ?? 0} min`, 'Learned']}
            />
            <Area
              type="monotone"
              dataKey="minutes"
              stroke="#F3D27A"
              strokeWidth={1.8}
              fill="url(#weekly-pulse-gold)"
              activeDot={{ r: 3.5, fill: '#F3D27A', stroke: '#081426', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="relative mt-auto flex items-center justify-between border-t border-white/[0.05] pt-3.5">
        <p className="text-[8.5px] font-medium text-silver/27">Consistency compounds. Just like money.</p>
        <span className="text-[8px] font-bold uppercase tracking-[0.12em] text-champagne/30">
          {isDemo ? 'Illustrative' : 'Your log'}
        </span>
      </div>
    </motion.section>
  )
}
