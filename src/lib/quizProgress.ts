import {
  QUIZ_LEVELS,
  QUIZ_TOTAL_QUESTIONS,
  getQuizLevel,
  type QuizLevelId,
} from '../data/quiz'

export interface QuizLevelProgress {
  completed: boolean
  completedAt: string | null
  attempts: number
  bestCorrect: number
  earnedPoints: number
  awardedQuestionIds: string[]
  latestAnswers: Record<string, number>
}

export interface QuizProgress {
  levels: Record<QuizLevelId, QuizLevelProgress>
}

export interface QuizSummary {
  levelsCompleted: number
  masteredQuestions: number
  totalQuestions: number
  totalEarned: number
  accuracy: number
  overallProgress: number
  nextLevelId: QuizLevelId | null
}

function createEmptyLevelProgress(): QuizLevelProgress {
  return {
    completed: false,
    completedAt: null,
    attempts: 0,
    bestCorrect: 0,
    earnedPoints: 0,
    awardedQuestionIds: [],
    latestAnswers: {},
  }
}

export function createDefaultQuizProgress(): QuizProgress {
  return {
    levels: QUIZ_LEVELS.reduce(
      (levels, level) => {
        levels[level.id] = createEmptyLevelProgress()
        return levels
      },
      {} as Record<QuizLevelId, QuizLevelProgress>,
    ),
  }
}

function isAnswerIndex(value: unknown, optionCount: number): value is number {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= 0 &&
    value < optionCount
  )
}

export function sanitizeQuizProgress(value: unknown): QuizProgress {
  const fallback = createDefaultQuizProgress()
  if (!value || typeof value !== 'object') return fallback

  const rawLevels = (value as { levels?: unknown }).levels
  if (!rawLevels || typeof rawLevels !== 'object') return fallback

  return {
    levels: QUIZ_LEVELS.reduce(
      (levels, level) => {
        const raw = (rawLevels as Record<string, unknown>)[level.id]
        const base = createEmptyLevelProgress()
        if (!raw || typeof raw !== 'object') {
          levels[level.id] = base
          return levels
        }

        const source = raw as Record<string, unknown>
        const validQuestionIds = new Set(level.questions.map((question) => question.id))

        const awardedQuestionIds = Array.isArray(source.awardedQuestionIds)
          ? Array.from(
              new Set(
                source.awardedQuestionIds.filter(
                  (id): id is string => typeof id === 'string' && validQuestionIds.has(id),
                ),
              ),
            )
          : []

        const latestAnswers: Record<string, number> = {}
        if (source.latestAnswers && typeof source.latestAnswers === 'object') {
          for (const question of level.questions) {
            const answer = (source.latestAnswers as Record<string, unknown>)[question.id]
            if (isAnswerIndex(answer, question.options.length)) {
              latestAnswers[question.id] = answer
            }
          }
        }

        const bestCorrect =
          typeof source.bestCorrect === 'number' && Number.isFinite(source.bestCorrect)
            ? Math.min(Math.max(Math.trunc(source.bestCorrect), 0), level.questions.length)
            : base.bestCorrect
        const attempts =
          typeof source.attempts === 'number' && Number.isFinite(source.attempts)
            ? Math.max(Math.trunc(source.attempts), 0)
            : base.attempts
        const completed = Boolean(source.completed)
        const completedAt =
          typeof source.completedAt === 'string' && source.completedAt
            ? source.completedAt
            : null

        levels[level.id] = {
          completed,
          completedAt,
          attempts: completed && attempts === 0 ? 1 : attempts,
          bestCorrect,
          earnedPoints: awardedQuestionIds.length * level.pointsPerCorrect,
          awardedQuestionIds,
          latestAnswers,
        }
        return levels
      },
      {} as Record<QuizLevelId, QuizLevelProgress>,
    ),
  }
}

export function isQuizLevelUnlocked(levelId: QuizLevelId, progress: QuizProgress): boolean {
  const level = getQuizLevel(levelId)
  if (!level.unlockAfter) return true
  return (
    progress.levels[level.unlockAfter].completed &&
    isQuizLevelUnlocked(level.unlockAfter, progress)
  )
}

export function getNextLevelId(levelId: QuizLevelId): QuizLevelId | null {
  const index = QUIZ_LEVELS.findIndex((level) => level.id === levelId)
  return QUIZ_LEVELS[index + 1]?.id ?? null
}

export function getLevelMasteryPercent(levelId: QuizLevelId, progress: QuizProgress): number {
  const level = getQuizLevel(levelId)
  return Math.round(
    (progress.levels[levelId].awardedQuestionIds.length / level.questions.length) * 100,
  )
}

export function getQuizSummary(progress: QuizProgress): QuizSummary {
  const levelsCompleted = QUIZ_LEVELS.filter((level) => progress.levels[level.id].completed).length
  const masteredQuestions = QUIZ_LEVELS.reduce(
    (total, level) => total + progress.levels[level.id].awardedQuestionIds.length,
    0,
  )
  const totalEarned = QUIZ_LEVELS.reduce(
    (total, level) => total + progress.levels[level.id].earnedPoints,
    0,
  )
  const attemptedLevels = QUIZ_LEVELS.filter((level) => progress.levels[level.id].attempts > 0)
  const attemptedQuestions = attemptedLevels.reduce(
    (total, level) => total + level.questions.length,
    0,
  )
  const bestCorrect = attemptedLevels.reduce(
    (total, level) => total + progress.levels[level.id].bestCorrect,
    0,
  )
  const accuracy =
    attemptedQuestions > 0 ? Math.round((bestCorrect / attemptedQuestions) * 100) : 0
  const overallProgress =
    QUIZ_TOTAL_QUESTIONS > 0
      ? Math.round((masteredQuestions / QUIZ_TOTAL_QUESTIONS) * 100)
      : 0
  const nextLevel = QUIZ_LEVELS.find(
    (level) =>
      !progress.levels[level.id].completed && isQuizLevelUnlocked(level.id, progress),
  )

  return {
    levelsCompleted,
    masteredQuestions,
    totalQuestions: QUIZ_TOTAL_QUESTIONS,
    totalEarned,
    accuracy,
    overallProgress,
    nextLevelId: nextLevel?.id ?? null,
  }
}
