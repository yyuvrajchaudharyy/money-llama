import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'

interface ToastState {
  id: number
  message: string
}

interface ToastContextValue {
  showToast: (message: string) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastState | null>(null)
  const timerRef = useRef<number | null>(null)
  const counterRef = useRef(0)

  const showToast = useCallback((message: string) => {
    if (timerRef.current) window.clearTimeout(timerRef.current)
    counterRef.current += 1
    setToast({ id: counterRef.current, message })
    timerRef.current = window.setTimeout(() => setToast(null), 3600)
  }, [])

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-0 top-4 z-[200] flex justify-center px-4 sm:top-6"
        aria-live="polite"
        aria-atomic="true"
      >
        <AnimatePresence>
          {toast ? (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="gold-border flex max-w-sm items-center gap-3 rounded-full border border-gold/20 bg-[#0b1727]/95 px-4 py-2.5 shadow-[0_18px_50px_-18px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold/15 text-champagne">
                <Sparkles size={13} />
              </span>
              <span className="text-[12.5px] font-semibold text-white">{toast.message}</span>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used inside ToastProvider')
  return context
}
