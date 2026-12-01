export type PillarId = 'lesson' | 'budget' | 'investment' | 'dream'

export interface Pillar {
  id: PillarId
  index: string
  title: string
  kicker: string
  description: string
  stat: string
  statLabel: string
  phase: string
  features: string[]
}

export interface LessonModule {
  title: string
  eyebrow: string
  progress: number
  lessons: string
  state: 'complete' | 'active' | 'next'
}

export const DEMO_USER = {
  name: 'Aarav',
  fullName: 'Aarav Sharma',
  email: 'aarav@moneylama.demo',
  city: 'Mumbai',
  memberSince: 'October 2026',
  tier: 'Gold learner',
  level: 4,
  points: 1250,
  nextTierPoints: 1500,
  streak: 7,
  bestStreak: 11,
  lessonsCompleted: 12,
  totalLessons: 34,
  modulesCompleted: 4,
  totalModules: 9,
  quizAverage: 86,
  minutesLearned: 186,
  monthlyIncome: 35000,
  virtualBalance: 100000,
} as const

export function isDemoEmail(email?: string | null): boolean {
  return email?.trim().toLowerCase() === DEMO_USER.email
}

export const DREAM = {
  title: 'Luxury handbag',
  category: 'Personal purchase',
  target: 80000,
  saved: 20000,
  monthlySaving: 10000,
  totalMonths: 8,
  monthsRemaining: 6,
} as const

export const WEEKLY_ACTIVITY = [
  { day: 'Mon', minutes: 12, points: 30 },
  { day: 'Tue', minutes: 18, points: 45 },
  { day: 'Wed', minutes: 9, points: 25 },
  { day: 'Thu', minutes: 24, points: 60 },
  { day: 'Fri', minutes: 16, points: 40 },
  { day: 'Sat', minutes: 28, points: 75 },
  { day: 'Sun', minutes: 21, points: 55 },
] as const

export const STREAK_DAYS = [
  { label: 'M', done: true },
  { label: 'T', done: true },
  { label: 'W', done: true },
  { label: 'T', done: true },
  { label: 'F', done: true },
  { label: 'S', done: true },
  { label: 'S', done: true },
] as const

export const LEARNING_PATH: LessonModule[] = [
  {
    title: 'Saving basics',
    eyebrow: 'Module 01',
    progress: 100,
    lessons: '8 of 8 lessons',
    state: 'complete',
  },
  {
    title: 'Budgeting that works',
    eyebrow: 'Module 02',
    progress: 64,
    lessons: '5 of 8 lessons',
    state: 'active',
  },
  {
    title: 'Banking & digital payments',
    eyebrow: 'Module 03',
    progress: 12,
    lessons: '1 of 7 lessons',
    state: 'next',
  },
]

export const DAILY_CHALLENGE = {
  id: 'salary-safety-net',
  category: 'Money habit',
  title: 'The first move',
  question:
    'Your salary just landed. What is the smartest first move for building an emergency fund?',
  options: [
    'Invest 80% of it right away',
    'Automate a small transfer to savings',
    'Wait until the end of the month',
    'Buy the thing you have been eyeing on EMI',
  ],
  correctIndex: 1,
  reward: 50,
  explanation:
    'Pay yourself first — even a small automatic transfer makes saving consistent. Starter safety net first, big risks later.',
  insight: 'Saving ₹2,000 before you spend is easier than hoping ₹2,000 is left over.',
} as const

export const PILLARS: Pillar[] = [
  {
    id: 'lesson',
    index: '01',
    title: 'Lesson',
    kicker: 'Know the game',
    description: 'Bite-sized lessons that turn money confusion into quiet confidence.',
    stat: '4 / 9',
    statLabel: 'modules complete',
    phase: 'Phase 2',
    features: [
      'Nine guided money modules',
      'Interactive quizzes with instant feedback',
      'Llama Points for every lesson completed',
      'Daily streaks and learning milestones',
    ],
  },
  {
    id: 'budget',
    index: '02',
    title: 'Budget',
    kicker: 'Test before real life',
    description: 'Build a salary, rebalance a budget, and see what happens before it happens.',
    stat: '₹35,000',
    statLabel: 'monthly plan',
    phase: 'Phase 2',
    features: [
      'Income and expense tracking with categories',
      'Monthly and weekly budget limits',
      'Savings goals with deadline maths',
      'Insights, reports, lessons and rewards',
    ],
  },
  {
    id: 'investment',
    index: '03',
    title: 'Investment',
    kicker: 'Learn the market',
    description: 'Trade fictional BSE and NSE prices with ₹1,00,000 in virtual cash — zero real risk.',
    stat: '₹1,00,000',
    statLabel: 'virtual trading cash',
    phase: 'Phase 2',
    features: [
      'Independent simulated BSE and NSE charts',
      '₹1,00,000 virtual trading wallet',
      'Buy, sell and track a virtual portfolio',
      'Permanent simulated order history',
    ],
  },
  {
    id: 'dream',
    index: '04',
    title: 'Dream Mode',
    kicker: 'Make progress feel good',
    description: 'Every lesson, streak and smart decision earns points worth celebrating.',
    stat: '1,250',
    statLabel: 'Llama Points earned',
    phase: 'Phase 6',
    features: [
      'Daily streaks and achievement badges',
      'A growing Llama Points collection',
      'Milestone celebrations',
      'Partner perks for responsible learners',
    ],
  },
]

export const QUICK_STATS = [
  {
    label: 'Monthly income',
    value: 35000,
    note: 'Demo profile',
    format: 'currency',
  },
  {
    label: 'Dream funded',
    value: 25,
    note: '₹20,000 saved',
    format: 'percent',
  },
  {
    label: 'Practice portfolio',
    value: 100000,
    note: 'Virtual balance',
    format: 'currency',
  },
] as const

export const CHALLENGE_HISTORY = [
  { day: 'Mon', correct: true },
  { day: 'Tue', correct: true },
  { day: 'Wed', correct: true },
  { day: 'Thu', correct: true },
  { day: 'Fri', correct: true },
  { day: 'Sat', correct: true },
  { day: 'Sun', correct: false },
] as const
