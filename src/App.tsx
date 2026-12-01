import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { lazy, Suspense, useEffect } from 'react'
import { AppProvider, useApp } from './app/AppContext'
import { LanguageProvider } from './app/LanguageContext'
import { ToastProvider } from './app/ToastContext'
import { LogoMark } from './components/ui/Logo'
import { WelcomeScreen } from './screens/WelcomeScreen'

const DashboardScreen = lazy(() =>
  import('./screens/DashboardScreen').then((module) => ({ default: module.DashboardScreen })),
)

function DashboardLoading() {
  return (
    <div className="grid min-h-svh place-items-center bg-ink">
      <div className="flex flex-col items-center gap-4">
        <div className="relative grid h-20 w-20 place-items-center">
          <span className="absolute inset-0 animate-ping rounded-full border border-gold/20 [animation-duration:2.6s]" />
          <span className="absolute inset-2 rounded-full border border-dashed border-gold/20 [animation:spin_14s_linear_infinite]" />
          <LogoMark className="h-10 w-10" />
        </div>
        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-champagne/45">
          Preparing your money space
        </p>
      </div>
    </div>
  )
}

function AppShell() {
  const { session } = useApp()
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [session])

  return (
    <AnimatePresence mode="wait" initial={false}>
      {session ? (
        <motion.div
          key="dashboard"
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <Suspense fallback={<DashboardLoading />}>
            <DashboardScreen />
          </Suspense>
        </motion.div>
      ) : (
        <motion.div
          key="welcome"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <WelcomeScreen />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <AppProvider>
      <LanguageProvider>
        <ToastProvider>
          <AppShell />
        </ToastProvider>
      </LanguageProvider>
    </AppProvider>
  )
}
