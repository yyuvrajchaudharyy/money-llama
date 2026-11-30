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
import { DAILY_CHALLENGE, DEMO_USER } from '../data/demo'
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

const STORAGE_KEY = 'moneylama.phase1.v1'

export interface DemoSession {
  name: string
  email: string
}

interface PersistedState {
  session: DemoSession | null
  points: number
  challengeAwarded: boolean
  quiz: QuizProgress
  topics: TopicProgress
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
  points: number
  challengeAwarded: boolean
  quiz: QuizProgress
  topics: TopicProgress
  enterDemo: () => void
  signIn: (session: DemoSession) => void
  signOut: () => void
  resetDemo: () => void
  awardChallenge: () => boolean
  awardPoints: (amount: number) => void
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

function createDefaultState(): PersistedState {
  return {
    session: null,
    points: DEMO_USER.points,
    challengeAwarded: false,
    quiz: createDefaultQuizProgress(),
    topics: createDefaultTopicProgress(),
  }
}

function readState(): PersistedState {
  const fallback = createDefaultState()
  if (typeof window === 'undefined') return fallback

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as Partial<PersistedState>

    const session =
      parsed.session &&
      typeof parsed.session.name === 'string' &&
      typeof parsed.session.email === 'string'
        ? { name: parsed.session.name, email: parsed.session.email }
        : null

    return {
      session,
      points:
        typeof parsed.points === 'number' && Number.isFinite(parsed.points)
          ? Math.max(0, parsed.points)
          : fallback.points,
      challengeAwarded: Boolean(parsed.challengeAwarded),
      quiz: sanitizeQuizProgress(parsed.quiz),
      topics: sanitizeTopicProgress(parsed.topics),
    }
  } catch {
    return fallback
  }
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

  const enterDemo = useCallback(() => {
    setState((previous) => ({
      ...previous,
      session: { name: DEMO_USER.name, email: DEMO_USER.email },
    }))
  }, [])

  const signIn = useCallback((session: DemoSession) => {
    setState((previous) => ({ ...previous, session }))
  }, [])

  const signOut = useCallback(() => {
    setState((previous) => ({ ...previous, session: null }))
  }, [])

  const resetDemo = useCallback(() => {
    setState((previous) => {
      const nextState: PersistedState = {
        ...previous,
        points: DEMO_USER.points,
        challengeAwarded: false,
        quiz: createDefaultQuizProgress(),
        topics: createDefaultTopicProgress(),
      }
      stateRef.current = nextState
      return nextState
    })
  }, [])

  const awardChallenge = useCallback(() => {
    if (state.challengeAwarded) return false

    setState((previous) => {
      if (previous.challengeAwarded) return previous
      return {
        ...previous,
        points: previous.points + DAILY_CHALLENGE.reward,
        challengeAwarded: true,
      }
    })

    return true
  }, [state.challengeAwarded])

  const awardPoints = useCallback((amount: number) => {
    if (!Number.isFinite(amount) || amount <= 0) return
    const pointsToAdd = Math.round(amount)
    if (pointsToAdd <= 0) return
    setState((previous) => ({
      ...previous,
      points: previous.points + pointsToAdd,
    }))
  }, [])

  const completeQuizLevel = useCallback(
    (levelId: QuizLevelId, answers: Record<string, number>): QuizCompletionOutcome => {
      const level = getQuizLevel(levelId)
      if (!level) return { ok: false, reason: 'unknown' }

      const current = stateRef.current
      if (!isQuizLevelUnlocked(levelId, current.quiz)) {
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
      const previousLevel = current.quiz.levels[levelId]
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

      const nextState: PersistedState = {
        ...current,
        points: current.points + pointsEarned,
        quiz: {
          ...current.quiz,
          levels: {
            ...current.quiz.levels,
            [levelId]: nextLevelState,
          },
        },
      }

      stateRef.current = nextState
      setState(nextState)

      return {
        ok: true,
        correct,
        incorrect: total - correct,
        total,
        accuracy: Math.round((correct / total) * 100),
        pointsEarned,
        newlyMastered: newlyAwarded.length,
        totalPoints: nextState.points,
        nextLevelId: getNextLevelId(levelId),
      }
    },
    [],
  )

  const completeTopicLevelAction = useCallback(
    (topicId: TopicId, levelId: LearnLevelId, answers: Record<string, number>): TopicCompletionOutcome => {
      const current = stateRef.current
      const { outcome, nextState: libNext } = completeTopicLevel(
        { topics: current.topics, points: current.points },
        topicId,
        levelId,
        answers,
      )
      if (!outcome.ok) return outcome

      const nextState: PersistedState = {
        ...current,
        topics: libNext.topics,
        points: libNext.points,
      }

      stateRef.current = nextState
      setState(nextState)
      return outcome
    },
    [],
  )

  const value = useMemo<AppContextValue>(
    () => ({
      session: state.session,
      points: state.points,
      challengeAwarded: state.challengeAwarded,
      quiz: state.quiz,
      topics: state.topics,
      enterDemo,
      signIn,
      signOut,
      resetDemo,
      awardChallenge,
      awardPoints,
      completeQuizLevel,
      completeTopicLevel: completeTopicLevelAction,
    }),
    [
      state,
      enterDemo,
      signIn,
      signOut,
      resetDemo,
      awardChallenge,
      awardPoints,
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
