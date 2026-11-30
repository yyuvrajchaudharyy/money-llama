import {
  TOPICS,
  getTopicLevel,
  type TopicId,
  type LearnLevelId,
  type Topic,
} from '../data/topics'

export interface TopicLevelProgress {
  completed: boolean
  completedAt: string | null
  attempts: number
  bestCorrect: number
  earnedPoints: number
  awardedQuestionIds: string[]
  latestAnswers: Record<string, number>
}

export interface TopicProgress {
  levels: Record<TopicId, Record<LearnLevelId, TopicLevelProgress>>
}

function createEmptyLevelProgress(): TopicLevelProgress {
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

export function createDefaultTopicProgress(): TopicProgress {
  const levels: TopicProgress['levels'] = {} as TopicProgress['levels']
  for (const topic of TOPICS) {
    const topicLevels: Record<LearnLevelId, TopicLevelProgress> = {} as Record<
      LearnLevelId,
      TopicLevelProgress
    >
    for (const level of topic.levels) {
      topicLevels[level.level] = createEmptyLevelProgress()
    }
    levels[topic.id] = topicLevels
  }
  return { levels }
}

function isAnswerIndex(value: unknown, optionCount: number): value is number {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= 0 &&
    value < optionCount
  )
}

function asRecord(value: unknown): Record<string, unknown> {
  return value as Record<string, unknown>
}

export function sanitizeTopicProgress(value: unknown): TopicProgress {
  const fallback = createDefaultTopicProgress()
  if (!value || typeof value !== 'object') return fallback

  const raw = asRecord(value)
  const rawLevels = raw.levels
  if (!rawLevels || typeof rawLevels !== 'object') return fallback

  const sourceLevels = asRecord(rawLevels)
  const levels: TopicProgress['levels'] = {} as TopicProgress['levels']

  for (const topic of TOPICS) {
    const rawTopic = sourceLevels[topic.id]
    const topicLevels: Record<LearnLevelId, TopicLevelProgress> = {} as Record<
      LearnLevelId,
      TopicLevelProgress
    >
    if (!rawTopic || typeof rawTopic !== 'object') {
      for (const level of topic.levels) {
        topicLevels[level.level] = createEmptyLevelProgress()
      }
      levels[topic.id] = topicLevels
      continue
    }

    const rawTopicLevels = asRecord(rawTopic)
    for (const level of topic.levels) {
      const raw = rawTopicLevels[level.level]
      const base = createEmptyLevelProgress()
      if (!raw || typeof raw !== 'object') {
        topicLevels[level.level] = base
        continue
      }

      const source = asRecord(raw)
      const validQuestionIds = new Set(level.questions.map((q) => q.id))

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
      const rawLatest = source.latestAnswers
      if (rawLatest && typeof rawLatest === 'object') {
        const latestRecord = asRecord(rawLatest)
        for (const question of level.questions) {
          const answer = latestRecord[question.id]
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
        typeof source.completedAt === 'string' && source.completedAt ? source.completedAt : null

      topicLevels[level.level] = {
        completed,
        completedAt,
        attempts: completed && attempts === 0 ? 1 : attempts,
        bestCorrect,
        earnedPoints: awardedQuestionIds.length * 10,
        awardedQuestionIds,
        latestAnswers,
      }
    }
    levels[topic.id] = topicLevels
  }

  return { levels }
}

export interface TopicCompletionSuccess {
  ok: true
  topicId: TopicId
  levelId: LearnLevelId
  correct: number
  incorrect: number
  total: number
  accuracy: number
  pointsEarned: number
  newlyMastered: number
  totalPoints: number
}

export interface TopicCompletionFailure {
  ok: false
  reason: 'incomplete' | 'unknown'
}

export type TopicCompletionOutcome = TopicCompletionSuccess | TopicCompletionFailure

export function completeTopicLevel(
  state: { topics: TopicProgress; points: number },
  topicId: TopicId,
  levelId: LearnLevelId,
  answers: Record<string, number>,
): { outcome: TopicCompletionOutcome; nextState: { topics: TopicProgress; points: number } } {
  const { level } = getTopicLevel(topicId, levelId)
  const current = state.topics.levels[topicId]?.[levelId]
  if (!current) {
    return {
      outcome: { ok: false, reason: 'unknown' },
      nextState: state,
    }
  }

  const allAnswered = level.questions.every((question) => Number.isInteger(answers[question.id]))
  if (!allAnswered) {
    return { outcome: { ok: false, reason: 'incomplete' }, nextState: state }
  }

  const validAnswers = level.questions.every((question) => {
    const answer = answers[question.id]
    return Number.isInteger(answer) && answer >= 0 && answer < question.options.length
  })
  if (!validAnswers) {
    return { outcome: { ok: false, reason: 'incomplete' }, nextState: state }
  }

  const correctQuestionIds = level.questions
    .filter((question) => answers[question.id] === question.correctIndex)
    .map((question) => question.id)

  const alreadyAwarded = new Set(current.awardedQuestionIds)
  const newlyAwarded = correctQuestionIds.filter((id) => !alreadyAwarded.has(id))

  const pointsPerCorrect = 10
  const pointsEarned = newlyAwarded.length * pointsPerCorrect
  const correct = correctQuestionIds.length
  const total = level.questions.length

  const nextLevelState: TopicLevelProgress = {
    ...current,
    completed: true,
    completedAt: current.completedAt ?? new Date().toISOString(),
    attempts: current.attempts + 1,
    bestCorrect: Math.max(current.bestCorrect, correct),
    earnedPoints: current.earnedPoints + pointsEarned,
    awardedQuestionIds: [...current.awardedQuestionIds, ...newlyAwarded],
    latestAnswers: { ...answers },
  }

  const nextTopics: TopicProgress = {
    ...state.topics,
    levels: {
      ...state.topics.levels,
      [topicId]: {
        ...state.topics.levels[topicId],
        [levelId]: nextLevelState,
      },
    },
  }

  const nextState = {
    topics: nextTopics,
    points: state.points + pointsEarned,
  }

  return {
    outcome: {
      ok: true,
      topicId,
      levelId,
      correct,
      incorrect: total - correct,
      total,
      accuracy: Math.round((correct / total) * 100),
      pointsEarned,
      newlyMastered: newlyAwarded.length,
      totalPoints: nextState.points,
    },
    nextState,
  }
}

export function getTopicCompletionPercent(
  topicId: TopicId,
  levelId: LearnLevelId,
  progress: TopicProgress,
): number {
  const level = progress.levels[topicId]?.[levelId]
  if (!level) return 0
  const topic = getTopic(topicId)
  const topicLevel = topic.levels.find((l) => l.level === levelId)
  const total = topicLevel?.questions.length ?? 0
  return total > 0 ? Math.round((level.awardedQuestionIds.length / total) * 100) : 0
}

function getTopic(topicId: TopicId): Topic {
  return TOPICS.find((t) => t.id === topicId) ?? TOPICS[0]
}

export function getTopicMasteryCount(progress: TopicProgress): number {
  let count = 0
  for (const topic of TOPICS) {
    for (const level of topic.levels) {
      if (progress.levels[topic.id]?.[level.level]?.completed) count++
    }
  }
  return count
}
