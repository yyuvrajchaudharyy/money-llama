import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { DAILY_CHALLENGE, DEMO_USER, isDemoEmail } from '../data/demo'
import { getQuizLevel, type QuizLevelId } from '../data/quiz'
import { type LearnLevelId, type TopicId } from '../data/topics'
import {
  createDefaultQuizProgress,
  getNextLevelId,
  isQuizLevelUnlocked,
  sanitizeQuizProgress,
  type QuizProgress,
} from '../lib/quizProgress'

import {
  completeTopicLevel,
  createDefaultTopicProgress,
  sanitizeTopicProgress,
  type TopicCompletionOutcome,
  type TopicProgress,
} from '../lib/topicProgress'

const STORAGE_KEY = 'moneylama.phase1.v2'
const LEGACY_STORAGE_KEY = 'moneylama.phase1.v1'

export interface DemoSession {
  name: string
  email: string
}

export interface LocalAccount {
  name: string
  email: string
  passwordHash: string
  createdAt: string
}

interface ProgressState {
  points: number
  challengeAwarded: boolean
  quiz: QuizProgress
  topics: TopicProgress
  timeSpent: number
}

interface PersistedState {
  session: DemoSession | null
  accounts: LocalAccount[]
  progress: Record<string, ProgressState>
}

export interface AccountResult {
  ok: boolean
  error?: string
  session?: DemoSession
}

interface RegisterAccountInput {
  name: string
  email: string
  passwordHash: string
}

interface LoginAccountInput {
  email: string
  passwordHash: string
}

export interface QuizCompletionSuccess {
  ok: true
  correct: number
  incorrect: number
  total: number
  accuracy: number
  pointsEarned: number
  newlyMastered: number
  totalPoints: number
  nextLevelId: QuizLevelId | null
}

export interface QuizCompletionFailure {
  ok: false
  reason: 'locked' | 'incomplete' | 'unknown'
}

export type QuizCompletionOutcome = QuizCompletionSuccess | QuizCompletionFailure

interface AppContextValue {
  session: DemoSession | null
  isDemo: boolean
  points: number
  challengeAwarded: boolean
  quiz: QuizProgress
  topics: TopicProgress
  enterDemo: () => void
  registerAccount: (input: RegisterAccountInput) => AccountResult
  loginAccount: (input: LoginAccountInput) => AccountResult
  signOut: () => void
  resetDemo: () => void
  awardChallenge: () => boolean
  awardPoints: (amount: number) => void
  getTimeSpent: () => number
  completeQuizLevel: (
    levelId: QuizLevelId,
    answers: Record<string, number>,
  ) => QuizCompletionOutcome
  completeTopicLevel: (
    topicId: TopicId,
    levelId: LearnLevelId,
    answers: Record<string, number>,
  ) => TopicCompletionOutcome
}

const AppContext = createContext<AppContextValue | null>(null)

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

function createDefaultProgress(ownerKey: string | null): ProgressState {
  return {
    points: isDemoEmail(ownerKey) ? DEMO_USER.points : 0,
    challengeAwarded: false,
    quiz: createDefaultQuizProgress(),
    topics: createDefaultTopicProgress(),
    timeSpent: 0,
  }
}

function createDefaultState(): PersistedState {
  return {
    session: null,
    accounts: [],
    progress: {},
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function sanitizeSession(value: unknown): DemoSession | null {
  if (!isRecord(value)) return null
  if (typeof value.name !== 'string' || typeof value.email !== 'string') return null

  const email = normalizeEmail(value.email)
  if (!email) return null
  const fallbackName = email.split('@')[0]
  const name = value.name.trim() || fallbackName

  return {
    name: isDemoEmail(email) ? DEMO_USER.name : name,
    email,
  }
}

function sanitizeAccount(value: unknown): LocalAccount | null {
  if (!isRecord(value)) return null
  if (typeof value.name !== 'string' || typeof value.email !== 'string') return null

  const email = normalizeEmail(value.email)
  const name = value.name.trim()
  if (!email || !name || isDemoEmail(email)) return null

  return {
    name,
    email,
    passwordHash: typeof value.passwordHash === 'string' ? value.passwordHash : '',
    createdAt:
      typeof value.createdAt === 'string' && !Number.isNaN(new Date(value.createdAt).getTime())
        ? value.createdAt
        : new Date().toISOString(),
  }
}

function sanitizeProgress(value: unknown, ownerKey: string): ProgressState {
  const fallback = createDefaultProgress(ownerKey)
  if (!isRecord(value)) return fallback

  return {
    points:
      typeof value.points === 'number' && Number.isFinite(value.points)
        ? Math.max(0, value.points)
        : fallback.points,
    challengeAwarded: Boolean(value.challengeAwarded),
    quiz: sanitizeQuizProgress(value.quiz),
    topics: sanitizeTopicProgress(value.topics),
    timeSpent:
      typeof value.timeSpent === 'number' && Number.isFinite(value.timeSpent)
        ? Math.max(0, value.timeSpent)
        : fallback.timeSpent,
  }
}

function migrateLegacyState(): PersistedState {
  const fallback = createDefaultState()

  try {
    const raw = window.localStorage.getItem(LEGACY_STORAGE_KEY)
    if (!raw) return fallback

    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed)) return fallback

    const session = sanitizeSession(parsed.session)
    const ownerKey = normalizeEmail(session?.email ?? DEMO_USER.email)
    const accounts =
      session && !isDemoEmail(ownerKey)
        ? [
            {
              name: session.name,
              email: ownerKey,
              passwordHash: '',
              createdAt: new Date().toISOString(),
            },
          ]
        : []

    return {
      session,
      accounts,
      progress: {
        [ownerKey]: sanitizeProgress(parsed, ownerKey),
      },
    }
  } catch {
    return fallback
  }
}

function readState(): PersistedState {
  const fallback = createDefaultState()
  if (typeof window === 'undefined') return fallback

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return migrateLegacyState()

    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed)) return fallback

    const session = sanitizeSession(parsed.session)
    const accounts: LocalAccount[] = []
    const seenAccounts = new Set<string>()
    if (Array.isArray(parsed.accounts)) {
      for (const entry of parsed.accounts) {
        const account = sanitizeAccount(entry)
        if (!account || seenAccounts.has(account.email)) continue
        seenAccounts.add(account.email)
        accounts.push(account)
      }
    }

    const progress: Record<string, ProgressState> = {}
    if (isRecord(parsed.progress)) {
      for (const [key, value] of Object.entries(parsed.progress)) {
        const ownerKey = normalizeEmail(key)
        if (!ownerKey) continue
        progress[ownerKey] = sanitizeProgress(value, ownerKey)
      }
    }

    if (session) {
      const ownerKey = normalizeEmail(session.email)
      if (!progress[ownerKey]) progress[ownerKey] = createDefaultProgress(ownerKey)
    }

    return { session, accounts, progress }
  } catch {
    return fallback
  }
}

function getActiveOwnerKey(state: PersistedState): string | null {
  return state.session ? normalizeEmail(state.session.email) : null
}

function getActiveProgress(state: PersistedState): ProgressState {
  const ownerKey = getActiveOwnerKey(state)
  if (!ownerKey) return createDefaultProgress(null)
  return state.progress[ownerKey] ?? createDefaultProgress(ownerKey)
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(readState)
  const stateRef = useRef(state)

  useEffect(() => {
    stateRef.current = state
  }, [state])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // The demo remains fully usable if storage is unavailable.
    }
  }, [state])

  const commitState = useCallback((nextState: PersistedState) => {
    stateRef.current = nextState
    setState(nextState)
  }, [])

  const enterDemo = useCallback(() => {
    const current = stateRef.current
    const session = { name: DEMO_USER.name, email: DEMO_USER.email }
    const ownerKey = DEMO_USER.email
    const nextState: PersistedState = {
      ...current,
      session,
      progress: {
        ...current.progress,
        [ownerKey]: current.progress[ownerKey] ?? createDefaultProgress(ownerKey),
      },
    }
    commitState(nextState)
  }, [commitState])

  const registerAccount = useCallback(
    ({ name, email, passwordHash }: RegisterAccountInput): AccountResult => {
      const current = stateRef.current
      const ownerKey = normalizeEmail(email)
      const displayName = name.trim().split(/\s+/)[0] ?? ''

      if (!ownerKey) return { ok: false, error: 'Enter a valid email address to continue.' }
      if (displayName.length < 2) {
        return { ok: false, error: 'Tell us your name — at least 2 characters.' }
      }
      if (isDemoEmail(ownerKey)) {
        return {
          ok: false,
          error: 'That email belongs to the demo profile. Use Continue as Aarav instead.',
        }
      }
      if (current.accounts.some((account) => account.email === ownerKey)) {
        return {
          ok: false,
          error: 'An account with this email already exists on this browser. Log in instead.',
        }
      }

      const account: LocalAccount = {
        name: displayName,
        email: ownerKey,
        passwordHash,
        createdAt: new Date().toISOString(),
      }
      const session: DemoSession = { name: displayName, email: ownerKey }
      const nextState: PersistedState = {
        ...current,
        session,
        accounts: [...current.accounts, account],
        progress: {
          ...current.progress,
          [ownerKey]: current.progress[ownerKey] ?? createDefaultProgress(ownerKey),
        },
      }
      commitState(nextState)
      return { ok: true, session }
    },
    [commitState],
  )

  const loginAccount = useCallback(
    ({ email, passwordHash }: LoginAccountInput): AccountResult => {
      const current = stateRef.current
      const ownerKey = normalizeEmail(email)
      const account = current.accounts.find((item) => item.email === ownerKey)

      if (!account) {
        return {
          ok: false,
          error: 'No local account found with this email. Create an account first.',
        }
      }
      if (account.passwordHash && account.passwordHash !== passwordHash) {
        return { ok: false, error: 'Incorrect password for this local account.' }
      }

      const upgradedAccount =
        account.passwordHash === '' ? { ...account, passwordHash } : account
      const session: DemoSession = { name: account.name, email: account.email }
      const nextState: PersistedState = {
        ...current,
        session,
        accounts: current.accounts.map((item) =>
          item.email === account.email ? upgradedAccount : item,
        ),
        progress: {
          ...current.progress,
          [ownerKey]: current.progress[ownerKey] ?? createDefaultProgress(ownerKey),
        },
      }
      commitState(nextState)
      return { ok: true, session }
    },
    [commitState],
  )

  const signOut = useCallback(() => {
    commitState({ ...stateRef.current, session: null })
  }, [commitState])

  const resetDemo = useCallback(() => {
    const current = stateRef.current
    const ownerKey = getActiveOwnerKey(current)
    if (!ownerKey) return

    commitState({
      ...current,
      progress: {
        ...current.progress,
        [ownerKey]: createDefaultProgress(ownerKey),
      },
    })
  }, [commitState])


  // Track active usage time across web and mobile (Capacitor).
  // Accumulates while the page/app is visible; persists on hide/unload.
  const INTERVAL_MS = 1000

  const startTimeRef = useRef<number | null>(null)
  const tickRef = useRef<number>(0)

  const flushTime = useCallback(() => {
    if (startTimeRef.current === null) return
    const now = Date.now()
    const elapsed = Math.floor((now - startTimeRef.current) / 1000)
    if (elapsed > 0) {
      tickRef.current += elapsed
      startTimeRef.current = now
      const ownerKey = getActiveOwnerKey(stateRef.current)
      if (!ownerKey) return
      const progress = stateRef.current.progress[ownerKey]
      if (!progress) return
      commitState({
        ...stateRef.current,
        progress: {
          ...stateRef.current.progress,
          [ownerKey]: { ...progress, timeSpent: progress.timeSpent + tickRef.current },
        },
      })
      tickRef.current = 0
    }
  }, [commitState])

  const startTracking = useCallback(() => {
    if (startTimeRef.current !== null) return
    startTimeRef.current = Date.now()
  }, [])

  const stopTracking = useCallback(() => {
    if (startTimeRef.current === null) return
    const now = Date.now()
    const elapsed = Math.floor((now - startTimeRef.current) / 1000)
    tickRef.current += elapsed
    startTimeRef.current = null
    flushTime()
  }, [flushTime])

  useEffect(() => {
    if (typeof window === 'undefined' && typeof document === 'undefined') return

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopTracking()
      } else {
        startTracking()
      }
    }

    const handleBeforeUnload = () => {
      stopTracking()
    }

    if (document.visibilityState === 'visible') {
      startTracking()
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('beforeunload', handleBeforeUnload)
    window.addEventListener('pagehide', handleBeforeUnload)

    const interval = setInterval(() => {
      if (startTimeRef.current !== null) {
        tickRef.current += INTERVAL_MS / 1000
      }
    }, INTERVAL_MS)

    return () => {
      stopTracking()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('beforeunload', handleBeforeUnload)
      window.removeEventListener('pagehide', handleBeforeUnload)
      clearInterval(interval)
    }
  }, [startTracking, stopTracking, flushTime])

  const getTimeSpent = useCallback((): number => {
    const ownerKey = getActiveOwnerKey(stateRef.current)
    if (!ownerKey) return 0
    return stateRef.current.progress[ownerKey]?.timeSpent ?? 0
  }, [])

  const awardChallenge = useCallback(() => {
    const current = stateRef.current
    const ownerKey = getActiveOwnerKey(current)
    if (!ownerKey) return false

    const progress = getActiveProgress(current)
    if (progress.challengeAwarded) return false

    commitState({
      ...current,
      progress: {
        ...current.progress,
        [ownerKey]: {
          ...progress,
          points: progress.points + DAILY_CHALLENGE.reward,
          challengeAwarded: true,
        },
      },
    })
    return true
  }, [commitState])

  const awardPoints = useCallback(
    (amount: number) => {
      if (!Number.isFinite(amount) || amount <= 0) return
      const pointsToAdd = Math.round(amount)
      if (pointsToAdd <= 0) return

      const current = stateRef.current
      const ownerKey = getActiveOwnerKey(current)
      if (!ownerKey) return

      const progress = getActiveProgress(current)
      commitState({
        ...current,
        progress: {
          ...current.progress,
          [ownerKey]: { ...progress, points: progress.points + pointsToAdd },
        },
      })
    },
    [commitState],
  )

  const completeQuizLevel = useCallback(
    (levelId: QuizLevelId, answers: Record<string, number>): QuizCompletionOutcome => {
      const level = getQuizLevel(levelId)
      if (!level) return { ok: false, reason: 'unknown' }

      const current = stateRef.current
      const ownerKey = getActiveOwnerKey(current)
      if (!ownerKey) return { ok: false, reason: 'unknown' }

      const progress = getActiveProgress(current)
      if (!isQuizLevelUnlocked(levelId, progress.quiz)) {
        return { ok: false, reason: 'locked' }
      }

      const allAnswered = level.questions.every((question) =>
        Number.isInteger(answers[question.id]),
      )
      if (!allAnswered) return { ok: false, reason: 'incomplete' }

      const validAnswers = level.questions.every((question) => {
        const answer = answers[question.id]
        return Number.isInteger(answer) && answer >= 0 && answer < question.options.length
      })
      if (!validAnswers) return { ok: false, reason: 'incomplete' }

      const correctQuestionIds = level.questions
        .filter((question) => answers[question.id] === question.correctIndex)
        .map((question) => question.id)
      const previousLevel = progress.quiz.levels[levelId]
      const alreadyAwarded = new Set(previousLevel.awardedQuestionIds)
      const newlyAwarded = correctQuestionIds.filter((id) => !alreadyAwarded.has(id))
      const pointsEarned = newlyAwarded.length * level.pointsPerCorrect
      const correct = correctQuestionIds.length
      const total = level.questions.length

      const nextLevelState = {
        ...previousLevel,
        completed: true,
        completedAt: previousLevel.completedAt ?? new Date().toISOString(),
        attempts: previousLevel.attempts + 1,
        bestCorrect: Math.max(previousLevel.bestCorrect, correct),
        earnedPoints: previousLevel.earnedPoints + pointsEarned,
        awardedQuestionIds: [...previousLevel.awardedQuestionIds, ...newlyAwarded],
        latestAnswers: { ...answers },
      }

      const nextProgress: ProgressState = {
        ...progress,
        points: progress.points + pointsEarned,
        quiz: {
          ...progress.quiz,
          levels: {
            ...progress.quiz.levels,
            [levelId]: nextLevelState,
          },
        },
      }

      const nextState: PersistedState = {
        ...current,
        progress: {
          ...current.progress,
          [ownerKey]: nextProgress,
        },
      }

      commitState(nextState)

      return {
        ok: true,
        correct,
        incorrect: total - correct,
        total,
        accuracy: Math.round((correct / total) * 100),
        pointsEarned,
        newlyMastered: newlyAwarded.length,
        totalPoints: nextProgress.points,
        nextLevelId: getNextLevelId(levelId),
      }
    },
    [commitState],
  )

  const completeTopicLevelAction = useCallback(
    (topicId: TopicId, levelId: LearnLevelId, answers: Record<string, number>): TopicCompletionOutcome => {
      const current = stateRef.current
      const ownerKey = getActiveOwnerKey(current)
      if (!ownerKey) return { ok: false, reason: 'unknown' }

      const progress = getActiveProgress(current)
      const { outcome, nextState: libNext } = completeTopicLevel(
        { topics: progress.topics, points: progress.points },
        topicId,
        levelId,
        answers,
      )
      if (!outcome.ok) return outcome

      const nextState: PersistedState = {
        ...current,
        progress: {
          ...current.progress,
          [ownerKey]: {
            ...progress,
            topics: libNext.topics,
            points: libNext.points,
          },
        },
      }

      commitState(nextState)
      return outcome
    },
    [commitState],
  )

  const activeProgress = getActiveProgress(state)
  const isDemo = isDemoEmail(state.session?.email)

  const value = useMemo<AppContextValue>(
    () => ({
      session: state.session,
      isDemo,
      points: activeProgress.points,
      challengeAwarded: activeProgress.challengeAwarded,
      quiz: activeProgress.quiz,
      topics: activeProgress.topics,
      enterDemo,
      registerAccount,
      loginAccount,
      signOut,
      resetDemo,
      awardChallenge,
      awardPoints,
      getTimeSpent,
      completeQuizLevel,
      completeTopicLevel: completeTopicLevelAction,
    }),
    [
      state.session,
      isDemo,
      activeProgress,
      enterDemo,
      registerAccount,
      loginAccount,
      signOut,
      resetDemo,
      awardChallenge,
      awardPoints,
      getTimeSpent,
      completeQuizLevel,
      completeTopicLevelAction,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used inside AppProvider')
  }
  return context
}
