import { useState } from 'react'
import { ArrowLeft, Target } from 'lucide-react'
import { useApp } from '../../app/AppContext'
import { useDreams } from '../../lib/dream'
import { DEMO_USER } from '../../data/demo'
import { DREAM_CATEGORIES, type DreamCategoryId, type DreamThemeId } from '../../data/dream'
import { Button } from '../ui/Buttons'
import { Modal } from '../ui/Modal'

interface DreamCreateFormProps {
  onCancel: () => void
}

const DEFAULT_THEME: DreamThemeId = 'midnight'

export function DreamCreateForm({ onCancel }: DreamCreateFormProps) {
  const { session } = useApp()
  const ownerKey = session?.email ?? DEMO_USER.email
  const { addDream } = useDreams(ownerKey)
  const [form, setForm] = useState({
    title: '',
    categoryId: 'personal' as DreamCategoryId,
    targetPaise: 0,
    deadline: '',
    note: '',
    themeId: DEFAULT_THEME,
    initialSavedPaise: 0,
  })
  const [error, setError] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    const result = addDream({
      title: form.title,
      categoryId: form.categoryId,
      targetPaise: form.targetPaise,
      deadline: form.deadline,
      note: form.note,
      themeId: form.themeId,
      initialSavedPaise: form.initialSavedPaise,
    })
    if (!result.ok && result.error) {
      setError(result.error)
    }
  }

  return (
    <Modal open onClose={onCancel} ariaLabel="Create a new dream" className="max-w-[470px]">
      <div className="p-6 pt-8 sm:p-7">
        <div className="flex items-center justify-between gap-3 mb-1">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-1.5 text-[9.5px] font-bold text-silver/40 transition-colors hover:text-white"
          >
            <ArrowLeft size={13} />
            Back
          </button>
          <span className="text-[9px] font-bold uppercase tracking-[0.17em] text-champagne/60">
            New dream
          </span>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-[9px] font-bold uppercase tracking-[0.15em] text-silver/45 block mb-1.5">
              Dream name
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Japan trip, MacBook, course fee"
              className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-2.5 text-white text-[13px] focus:outline-none focus:border-gold/50 transition-colors"
            />
          </div>

          <div>
            <label className="text-[9px] font-bold uppercase tracking-[0.15em] text-silver/45 block mb-1.5">
              Category
            </label>
            <div className="grid gap-2 sm:grid-cols-3">
              {DREAM_CATEGORIES.map((cat) => {
                const active = form.categoryId === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() =>
                      setForm({ ...form, categoryId: cat.id, themeId: cat.defaultTheme })
                    }
                    className={`flex flex-col items-center gap-1.5 rounded-xl border px-3 py-3 transition-colors ${
                      active
                        ? 'border-gold/30 bg-gold/[0.1]'
                        : 'border-white/[0.06] bg-white/[0.025] hover:border-gold/25 hover:bg-gold/[0.05]'
                    }`}
                  >
                    <div className={`grid h-9 w-9 place-items-center rounded-lg border ${
                      active
                        ? 'border-gold/25 bg-gold/[0.08] text-champagne'
                        : 'border-white/[0.08] bg-white/[0.03] text-silver/40'
                    }`}>
                      <Target size={11} strokeWidth={1.6} />
                    </div>
                    <span className={`text-[9px] font-bold leading-none ${active ? 'text-white' : 'text-silver/50'}`}>
                      {cat.shortLabel}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <label className="text-[9px] font-bold uppercase tracking-[0.15em] text-silver/45 block mb-1.5">
              Target amount
            </label>
            <div className="flex items-end gap-1.5">
              <span className="text-[13px] font-bold text-champagne/70">₹</span>
              <input
                type="number"
                min="0"
                value={form.targetPaise > 0 ? Math.round(form.targetPaise / 100) : ''}
                onChange={(e) => {
                  const v = Number(e.target.value)
                  setForm({
                    ...form,
                    targetPaise: Number.isFinite(v) && v >= 0 ? Math.round(v * 100) : 0,
                  })
                }}
                className="flex-1 bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-2.5 text-white text-[15px] font-semibold focus:outline-none focus:border-gold/50 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="text-[9px] font-bold uppercase tracking-[0.15em] text-silver/45 block mb-1.5">
              Target date
            </label>
            <input
              type="date"
              value={form.deadline}
              onChange={(e) => setForm({ ...form, deadline: e.target.value })}
              min={new Date().toISOString().split('T')[0]}
              className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-2.5 text-white text-[13px] focus:outline-none focus:border-gold/50 transition-colors"
            />
          </div>

          <div>
            <label className="text-[9px] font-bold uppercase tracking-[0.15em] text-silver/45 block mb-1.5">
              Starting savings (optional)
            </label>
            <div className="flex items-end gap-1.5">
              <span className="text-[13px] font-bold text-champagne/70">₹</span>
              <input
                type="number"
                min="0"
                value={form.initialSavedPaise > 0 ? Math.round(form.initialSavedPaise / 100) : ''}
                onChange={(e) => {
                  const v = Number(e.target.value)
                  setForm({
                    ...form,
                    initialSavedPaise: Number.isFinite(v) && v >= 0 ? Math.round(v * 100) : 0,
                  })
                }}
                className="flex-1 bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-2.5 text-white text-[15px] font-semibold focus:outline-none focus:border-gold/50 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="text-[9px] font-bold uppercase tracking-[0.15em] text-silver/45 block mb-1.5">
              Note
            </label>
            <textarea
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              placeholder="Why this dream matters to you…"
              rows={2}
              className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-2.5 text-white text-[13px] focus:outline-none focus:border-gold/50 transition-colors"
            />
          </div>

          {error && (
            <p className="rounded-xl border border-rose-400/25 bg-rose-400/[0.06] px-3 py-2 text-[9.5px] font-semibold text-rose-200">
              {error}
            </p>
          )}

          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            <Button variant="outline" size="md" type="button" onClick={onCancel} className="h-10 rounded-xl text-[10px]">
              Cancel
            </Button>
            <Button size="md" type="submit" className="h-10 rounded-xl text-[10px]">
              Create dream
            </Button>
          </div>
        </form>
      </div>
    </Modal>
  )
}
