/**
 * Content and configuration for MoneyLlama's Budget Mode.
 *
 * Everything here is illustrative educational content. The budget dashboard is
 * a local demo and does not connect to a bank, card, UPI account or brokerage.
 */

export type BudgetCategoryId =
  | 'food'
  | 'education'
  | 'transportation'
  | 'shopping'
  | 'entertainment'
  | 'bills'
  | 'other'

export type BudgetCycle = 'monthly' | 'weekly'
export type BudgetBucket = 'needs' | 'wants' | 'future'

export interface BudgetCategory {
  id: BudgetCategoryId
  label: string
  shortLabel: string
  description: string
  /** Chart colour and accent used across the dashboard. */
  color: string
  bucket: BudgetBucket
  monthlyDefaultPaise: number
  weeklyDefaultPaise: number
}

export const BUDGET_CATEGORIES: readonly BudgetCategory[] = [
  {
    id: 'food',
    label: 'Food',
    shortLabel: 'Food',
    description: 'Groceries, meals out and everyday snacks',
    color: '#f3d27a',
    bucket: 'needs',
    monthlyDefaultPaise: 700_000,
    weeklyDefaultPaise: 175_000,
  },
  {
    id: 'education',
    label: 'Education',
    shortLabel: 'Education',
    description: 'Courses, books, fees and skill-building',
    color: '#7dd3fc',
    bucket: 'future',
    monthlyDefaultPaise: 350_000,
    weeklyDefaultPaise: 90_000,
  },
  {
    id: 'transportation',
    label: 'Transportation',
    shortLabel: 'Transport',
    description: 'Metro, fuel, autos, cabs and parking',
    color: '#6ee7b7',
    bucket: 'needs',
    monthlyDefaultPaise: 300_000,
    weeklyDefaultPaise: 75_000,
  },
  {
    id: 'shopping',
    label: 'Shopping',
    shortLabel: 'Shopping',
    description: 'Clothes, gadgets and household purchases',
    color: '#fda4af',
    bucket: 'wants',
    monthlyDefaultPaise: 550_000,
    weeklyDefaultPaise: 140_000,
  },
  {
    id: 'entertainment',
    label: 'Entertainment',
    shortLabel: 'Fun',
    description: 'Movies, concerts, subscriptions and outings',
    color: '#c4b5fd',
    bucket: 'wants',
    monthlyDefaultPaise: 300_000,
    weeklyDefaultPaise: 75_000,
  },
  {
    id: 'bills',
    label: 'Bills',
    shortLabel: 'Bills',
    description: 'Rent, utilities, internet and phone bills',
    color: '#fb923c',
    bucket: 'needs',
    monthlyDefaultPaise: 1_050_000,
    weeklyDefaultPaise: 262_500,
  },
  {
    id: 'other',
    label: 'Other expenses',
    shortLabel: 'Other',
    description: 'Gifts, health, repairs and everything else',
    color: '#94a3b8',
    bucket: 'wants',
    monthlyDefaultPaise: 250_000,
    weeklyDefaultPaise: 62_500,
  },
] as const

export const BUDGET_CATEGORY_IDS: readonly BudgetCategoryId[] =
  BUDGET_CATEGORIES.map((category) => category.id)

export const BUDGET_CATEGORY_BY_ID: Record<BudgetCategoryId, BudgetCategory> =
  Object.fromEntries(
    BUDGET_CATEGORIES.map((category) => [category.id, category]),
  ) as Record<BudgetCategoryId, BudgetCategory>

export const BUDGET_BUCKETS: readonly {
  id: BudgetBucket
  label: string
  targetPercent: number
  description: string
  color: string
}[] = [
  {
    id: 'needs',
    label: 'Needs',
    targetPercent: 50,
    description: 'Essentials you cannot comfortably skip.',
    color: '#f3d27a',
  },
  {
    id: 'wants',
    label: 'Wants',
    targetPercent: 30,
    description: 'Enjoyable extras that can flex.',
    color: '#c4b5fd',
  },
  {
    id: 'future',
    label: 'Future',
    targetPercent: 20,
    description: 'Savings, goals and learning investments.',
    color: '#6ee7b7',
  },
] as const

export const BUDGET_BUCKET_BY_ID = Object.fromEntries(
  BUDGET_BUCKETS.map((bucket) => [bucket.id, bucket]),
) as Record<BudgetBucket, (typeof BUDGET_BUCKETS)[number]>

export const BUDGET_BUCKET_LABELS: Record<BudgetBucket, string> = {
  needs: 'Needs',
  wants: 'Wants',
  future: 'Future',
}

export interface BudgetLesson {
  id: string
  eyebrow: string
  title: string
  summary: string
  icon: 'pie' | 'scale' | 'shield' | 'piggy' | 'receipt'
  takeaways: string[]
  example: string
  term: { name: string; definition: string }
}

export const BUDGET_LESSONS: readonly BudgetLesson[] = [
  {
    id: 'fifty-thirty-twenty',
    eyebrow: 'Lesson 01',
    title: 'The 50/30/20 rule',
    summary:
      'A simple starting split for after-tax income: half for needs, a third for wants and a fifth for your future.',
    icon: 'pie',
    takeaways: [
      '50% for needs such as rent, food, transport and bills.',
      '30% for wants such as shopping, entertainment and eating out.',
      '20% for savings, goal contributions and debt repayments.',
      'The percentages are a guide, not a law. Adjust them to your reality.',
    ],
    example:
      'On a ₹35,000 monthly income: ₹17,500 for needs, ₹10,500 for wants and ₹7,000 for future you.',
    term: {
      name: 'Take-home income',
      definition:
        'The amount that actually reaches your bank account after tax and deductions.',
    },
  },
  {
    id: 'needs-vs-wants',
    eyebrow: 'Lesson 02',
    title: 'Needs versus wants',
    summary:
      'A need keeps your life running; a want makes it more enjoyable. Both belong in a healthy budget.',
    icon: 'scale',
    takeaways: [
      'Needs are non-negotiables: rent, basic food, medicine, transport to work.',
      'Wants are flexible: upgrades, subscriptions, dining out and impulse buys.',
      'Ask: would skipping this create a real problem, or only disappointment?',
      'A no-guilt budget plans for some wants instead of pretending they do not exist.',
    ],
    example:
      'A basic phone plan is a need. The newest phone on EMI is usually a want — even if the EMI feels small.',
    term: {
      name: 'Discretionary spending',
      definition:
        'Spending on things you choose to buy but do not strictly need.',
    },
  },
  {
    id: 'emergency-fund',
    eyebrow: 'Lesson 03',
    title: 'Your emergency fund',
    summary:
      'A cash cushion turns a surprise expense into an inconvenience instead of a crisis.',
    icon: 'shield',
    takeaways: [
      'Aim for 3–6 months of essential expenses, not your full income.',
      'Keep it in a safe, quickly accessible place such as a savings account.',
      'Build it in small automatic steps rather than waiting for a windfall.',
      'Refill it after you use it — it is part of the plan, not extra money.',
    ],
    example:
      'If essentials cost ₹18,000 a month, a starter cushion of ₹54,000 covers three months.',
    term: {
      name: 'Liquidity',
      definition:
        'How quickly and easily you can access money without losing value.',
    },
  },
  {
    id: 'savings-that-stick',
    eyebrow: 'Lesson 04',
    title: 'Savings that stick',
    summary:
      'Save before the money has a chance to disappear. Automation beats willpower.',
    icon: 'piggy',
    takeaways: [
      'Pay yourself first: transfer savings on income day.',
      'Name each goal so the money has a purpose.',
      'Start with an amount that is easy to repeat and increase it later.',
      'Track progress weekly — visible progress keeps the habit alive.',
    ],
    example:
      'A ₹2,000 transfer on salary day becomes ₹24,000 saved in a year without a single heroic decision.',
    term: {
      name: 'Savings rate',
      definition:
        'The share of income you keep: (income − expenses) ÷ income × 100.',
    },
  },
  {
    id: 'expense-management',
    eyebrow: 'Lesson 05',
    title: 'Expense management',
    summary:
      'A budget works when it stays close to real life. Small weekly check-ins prevent monthly surprises.',
    icon: 'receipt',
    takeaways: [
      'Review spending once a week, not only when the month ends.',
      'Watch the categories that cross 80% of their limit.',
      'Separate fixed bills from flexible daily spending.',
      'Adjust the budget when life changes instead of abandoning it.',
    ],
    example:
      'If Food is already at 85% by the 18th, plan cheaper meals for the rest of the month — or move money from a low-priority category.',
    term: {
      name: 'Fixed expense',
      definition:
        'A cost that stays broadly the same each month, such as rent or a phone plan.',
    },
  },
] as const

export interface BudgetQuizQuestion {
  id: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
  topic: string
}

export const BUDGET_QUIZ_QUESTIONS: readonly BudgetQuizQuestion[] = [
  {
    id: 'split',
    topic: '50/30/20 rule',
    question: 'Under the 50/30/20 rule, what does the 20% represent?',
    options: [
      'Rent and utility bills',
      'Fun and entertainment',
      'Savings and future goals',
      'Money left after shopping',
    ],
    correctIndex: 2,
    explanation:
      'The 20% is for your future: savings, goal contributions and debt repayment. Needs get 50% and wants get 30%.',
  },
  {
    id: 'need-want',
    topic: 'Needs vs wants',
    question: 'Which of these is most clearly a need in a student budget?',
    options: [
      'A second streaming subscription',
      'A monthly bus pass to college',
      'A limited-edition sneaker drop',
      'An upgrade to the newest phone',
    ],
    correctIndex: 1,
    explanation:
      'Transport to college is essential to your routine. The other options are enjoyable wants that can flex.',
  },
  {
    id: 'emergency-size',
    topic: 'Emergency fund',
    question: 'How large should a fully built emergency fund usually be?',
    options: [
      'One week of income',
      '3–6 months of essential expenses',
      'Exactly one year of salary',
      'Whatever is left at month end',
    ],
    correctIndex: 1,
    explanation:
      'Three to six months of essential expenses is a common target. It covers rent, food and bills without forcing new debt.',
  },
  {
    id: 'savings-rate',
    topic: 'Savings rate',
    question: 'You earn ₹40,000 and spend ₹30,000. What is your savings rate?',
    options: ['10%', '20%', '25%', '75%'],
    correctIndex: 2,
    explanation:
      'Savings are ₹10,000. Divide ₹10,000 by ₹40,000 and multiply by 100 to get a 25% savings rate.',
  },
  {
    id: 'budget-warning',
    topic: 'Budgeting habits',
    question: 'You have used 84% of your Food budget on day 15. What is the smartest response?',
    options: [
      'Ignore it until the month ends',
      'Delete the Food category',
      'Plan cheaper meals or rebalance from another category',
      'Stop tracking transactions',
    ],
    correctIndex: 2,
    explanation:
      'An 80% warning is a useful early signal. Adjust the plan now — with cheaper meals or a deliberate rebalance — instead of abandoning it.',
  },
] as const

export type BudgetBadgeId =
  | 'first-step'
  | 'budget-architect'
  | 'goal-setter'
  | 'first-saver'
  | 'goal-crusher'
  | 'budget-scholar'
  | 'week-warrior'

export interface BudgetBadge {
  id: BudgetBadgeId
  name: string
  description: string
  rewardPoints: number
  tone: 'gold' | 'mint' | 'sky' | 'violet' | 'rose' | 'silver'
}

export const BUDGET_BADGES: readonly BudgetBadge[] = [
  {
    id: 'first-step',
    name: 'First Step',
    description: 'Log your first income or expense entry.',
    rewardPoints: 25,
    tone: 'gold',
  },
  {
    id: 'budget-architect',
    name: 'Budget Architect',
    description: 'Set a limit for every spending category.',
    rewardPoints: 30,
    tone: 'sky',
  },
  {
    id: 'goal-setter',
    name: 'Goal Setter',
    description: 'Create your first savings goal with a deadline.',
    rewardPoints: 30,
    tone: 'violet',
  },
  {
    id: 'first-saver',
    name: 'First Saver',
    description: 'Add money to any savings goal.',
    rewardPoints: 25,
    tone: 'mint',
  },
  {
    id: 'goal-crusher',
    name: 'Goal Crusher',
    description: 'Reach the target on a savings goal.',
    rewardPoints: 100,
    tone: 'gold',
  },
  {
    id: 'budget-scholar',
    name: 'Budget Scholar',
    description: 'Answer three budgeting quiz questions correctly.',
    rewardPoints: 50,
    tone: 'sky',
  },
  {
    id: 'week-warrior',
    name: 'Week Warrior',
    description: 'Complete a weekly 80% challenge.',
    rewardPoints: 75,
    tone: 'rose',
  },
] as const

export const BUDGET_BADGE_BY_ID = Object.fromEntries(
  BUDGET_BADGES.map((badge) => [badge.id, badge]),
) as Record<BudgetBadgeId, BudgetBadge>

export const BUDGET_REWARDS = {
  firstEntry: 25,
  budgetArchitect: 30,
  goalSetter: 30,
  firstContribution: 25,
  goalCompleted: 100,
  quizQuestion: 20,
  budgetScholar: 50,
  weeklyChallenge: 75,
} as const

export const WEEKLY_CHALLENGE = {
  id: 'under-eighty',
  title: 'The 80% check-in',
  description:
    'Log at least one expense this week and keep total weekly spending at or below 80% of your weekly budget.',
  targetRatio: 0.8,
  minimumEntries: 1,
  rewardPoints: BUDGET_REWARDS.weeklyChallenge,
  badgeId: 'week-warrior' as BudgetBadgeId,
} as const

export interface BudgetGlossaryTerm {
  term: string
  definition: string
  example: string
}

export const BUDGET_GLOSSARY: readonly BudgetGlossaryTerm[] = [
  {
    term: 'Budget',
    definition: 'A plan that tells each rupee where to go before you spend it.',
    example: '₹7,000 for food, ₹3,000 for transport, ₹5,000 for savings.',
  },
  {
    term: 'Fixed expense',
    definition: 'A cost that stays broadly the same every month.',
    example: 'Rent, a phone plan or a monthly bus pass.',
  },
  {
    term: 'Variable expense',
    definition: 'A cost that changes with your choices or usage.',
    example: 'Groceries, electricity or a weekend outing.',
  },
  {
    term: 'Sinking fund',
    definition:
      'Money set aside in small amounts for a known future cost.',
    example: 'Saving ₹1,500 a month for an annual laptop repair.',
  },
  {
    term: 'Emergency fund',
    definition:
      'Cash reserved for unexpected essential costs, kept separate from day-to-day spending.',
    example: 'Three months of rent, food and bills.',
  },
  {
    term: 'Savings rate',
    definition:
      'The percentage of income you keep after expenses.',
    example: 'Saving ₹8,000 from ₹40,000 income is a 20% savings rate.',
  },
] as const

export const BUDGET_QUIZ_TOTAL_POINTS =
  BUDGET_QUIZ_QUESTIONS.length * BUDGET_REWARDS.quizQuestion +
  BUDGET_REWARDS.budgetScholar

export const BUDGET_MAX_REWARD_POINTS =
  BUDGET_REWARDS.firstEntry +
  BUDGET_REWARDS.budgetArchitect +
  BUDGET_REWARDS.goalSetter +
  BUDGET_REWARDS.firstContribution +
  BUDGET_REWARDS.goalCompleted +
  BUDGET_QUIZ_QUESTIONS.length * BUDGET_REWARDS.quizQuestion +
  BUDGET_REWARDS.budgetScholar +
  BUDGET_REWARDS.weeklyChallenge
