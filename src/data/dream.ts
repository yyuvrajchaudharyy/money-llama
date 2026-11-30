/**
 * Content and configuration for MoneyLlama's Dream Mode.
 *
 * Every dream, reward, voucher hint and saving figure is illustrative. Dream
 * Mode is a local educational planner and never moves real money.
 */

export type DreamCategoryId =
  | 'education'
  | 'technology'
  | 'travel'
  | 'business'
  | 'lifestyle'
  | 'personal'

export type DreamThemeId =
  | 'midnight'
  | 'aurora'
  | 'sunset'
  | 'lagoon'
  | 'lavender'
  | 'rose'

export type DreamCategoryIcon =
  | 'education'
  | 'technology'
  | 'travel'
  | 'business'
  | 'lifestyle'
  | 'personal'

export interface DreamCategory {
  id: DreamCategoryId
  label: string
  shortLabel: string
  description: string
  tagline: string
  icon: DreamCategoryIcon
  color: string
  softColor: string
  defaultTargetPaise: number
  targetPresetsPaise: number[]
  defaultTheme: DreamThemeId
}

export const DREAM_CATEGORIES: readonly DreamCategory[] = [
  {
    id: 'education',
    label: 'Education',
    shortLabel: 'Education',
    description: 'Courses, certifications, degrees and skill-building.',
    tagline: 'Learn something that opens doors.',
    icon: 'education',
    color: '#7dd3fc',
    softColor: 'rgba(125,211,252,0.13)',
    defaultTargetPaise: 5_000_000,
    targetPresetsPaise: [2_500_000, 5_000_000, 10_000_000],
    defaultTheme: 'lagoon',
  },
  {
    id: 'technology',
    label: 'Technology',
    shortLabel: 'Technology',
    description: 'Laptops, cameras, creative gear and useful upgrades.',
    tagline: 'The tools for your next chapter.',
    icon: 'technology',
    color: '#c4b5fd',
    softColor: 'rgba(196,181,253,0.13)',
    defaultTargetPaise: 15_000_000,
    targetPresetsPaise: [6_000_000, 15_000_000, 25_000_000],
    defaultTheme: 'lavender',
  },
  {
    id: 'travel',
    label: 'Travel',
    shortLabel: 'Travel',
    description: 'Trips, flights, stays and stories worth collecting.',
    tagline: 'Trade someday for a boarding pass.',
    icon: 'travel',
    color: '#6ee7b7',
    softColor: 'rgba(110,231,183,0.13)',
    defaultTargetPaise: 25_000_000,
    targetPresetsPaise: [5_000_000, 12_000_000, 25_000_000],
    defaultTheme: 'aurora',
  },
  {
    id: 'business',
    label: 'Business',
    shortLabel: 'Business',
    description: 'A studio, a side hustle or the first version of your idea.',
    tagline: 'Fund the thing you keep thinking about.',
    icon: 'business',
    color: '#f3d27a',
    softColor: 'rgba(243,210,122,0.13)',
    defaultTargetPaise: 30_000_000,
    targetPresetsPaise: [10_000_000, 30_000_000, 50_000_000],
    defaultTheme: 'midnight',
  },
  {
    id: 'lifestyle',
    label: 'Lifestyle',
    shortLabel: 'Lifestyle',
    description: 'Experiences, upgrades and things that make ordinary days better.',
    tagline: 'A little life, deliberately funded.',
    icon: 'lifestyle',
    color: '#fda4af',
    softColor: 'rgba(253,164,175,0.13)',
    defaultTargetPaise: 8_000_000,
    targetPresetsPaise: [2_000_000, 8_000_000, 20_000_000],
    defaultTheme: 'rose',
  },
  {
    id: 'personal',
    label: 'Personal Goals',
    shortLabel: 'Personal',
    description: 'Your own definition of a meaningful milestone.',
    tagline: 'Name it. That is the first step.',
    icon: 'personal',
    color: '#fb923c',
    softColor: 'rgba(251,146,60,0.13)',
    defaultTargetPaise: 5_000_000,
    targetPresetsPaise: [1_500_000, 5_000_000, 10_000_000],
    defaultTheme: 'sunset',
  },
] as const

export const DREAM_CATEGORY_BY_ID = Object.fromEntries(
  DREAM_CATEGORIES.map((category) => [category.id, category]),
) as Record<DreamCategoryId, DreamCategory>

export const DREAM_CATEGORY_IDS: readonly DreamCategoryId[] = DREAM_CATEGORIES.map(
  (category) => category.id,
)

export interface DreamTheme {
  id: DreamThemeId
  label: string
  description: string
  /** Full card background used by the illustration and dream card. */
  gradient: string
  accent: string
  glow: string
  border: string
}

export const DREAM_THEMES: readonly DreamTheme[] = [
  {
    id: 'midnight',
    label: 'Midnight gold',
    description: 'Classic MoneyLlama navy with a warm gold horizon.',
    gradient: 'linear-gradient(140deg, #1c3554 0%, #0a1c31 48%, #06101c 100%)',
    accent: '#f3d27a',
    glow: 'rgba(243,210,122,0.17)',
    border: 'rgba(243,210,122,0.22)',
  },
  {
    id: 'aurora',
    label: 'Aurora trail',
    description: 'A green-blue sky for journeys and fresh starts.',
    gradient: 'linear-gradient(140deg, #154b49 0%, #0a2d37 48%, #06151f 100%)',
    accent: '#6ee7b7',
    glow: 'rgba(110,231,183,0.17)',
    border: 'rgba(110,231,183,0.22)',
  },
  {
    id: 'sunset',
    label: 'Sunset ember',
    description: 'Orange horizons for personal goals with heat.',
    gradient: 'linear-gradient(140deg, #4a2a20 0%, #2a1620 48%, #120b16 100%)',
    accent: '#fb923c',
    glow: 'rgba(251,146,60,0.17)',
    border: 'rgba(251,146,60,0.22)',
  },
  {
    id: 'lagoon',
    label: 'Lagoon light',
    description: 'A clear blue palette for learning and possibility.',
    gradient: 'linear-gradient(140deg, #17445a 0%, #0b293e 48%, #061522 100%)',
    accent: '#7dd3fc',
    glow: 'rgba(125,211,252,0.17)',
    border: 'rgba(125,211,252,0.22)',
  },
  {
    id: 'lavender',
    label: 'Lavender dream',
    description: 'A soft violet sky for creative and tech ambitions.',
    gradient: 'linear-gradient(140deg, #352b58 0%, #1c1836 48%, #0c0a1b 100%)',
    accent: '#c4b5fd',
    glow: 'rgba(196,181,253,0.17)',
    border: 'rgba(196,181,253,0.22)',
  },
  {
    id: 'rose',
    label: 'Rose quartz',
    description: 'A warm rose glow for lifestyle dreams and treats.',
    gradient: 'linear-gradient(140deg, #4a2435 0%, #281624 48%, #120b15 100%)',
    accent: '#fda4af',
    glow: 'rgba(253,164,175,0.17)',
    border: 'rgba(253,164,175,0.22)',
  },
] as const

export const DREAM_THEME_BY_ID = Object.fromEntries(
  DREAM_THEMES.map((theme) => [theme.id, theme]),
) as Record<DreamThemeId, DreamTheme>

export const DREAM_MILESTONES = [
  {
    percent: 25,
    label: 'First spark',
    shortLabel: '25%',
    message: 'A quarter of the way there. The dream is officially in motion.',
    color: '#7dd3fc',
  },
  {
    percent: 50,
    label: 'Halfway hero',
    shortLabel: '50%',
    message: 'Halfway. Consistency is doing more than motivation ever could.',
    color: '#6ee7b7',
  },
  {
    percent: 75,
    label: 'Home stretch',
    shortLabel: '75%',
    message: 'Only a quarter left. Protect the habit that brought you here.',
    color: '#f3d27a',
  },
  {
    percent: 100,
    label: 'Dream achieved',
    shortLabel: '100%',
    message: 'You did it. Take a moment to feel exactly how far you came.',
    color: '#fda4af',
  },
] as const

export type DreamBadgeId =
  | 'first-wish'
  | 'first-deposit'
  | 'quarter-way'
  | 'halfway-there'
  | 'home-stretch'
  | 'dream-achieved'
  | 'week-warrior'
  | 'monthly-momentum'
  | 'dream-collector'
  | 'plan-maker'

export type DreamBadgeTone = 'gold' | 'mint' | 'sky' | 'violet' | 'rose' | 'silver'

export interface DreamBadge {
  id: DreamBadgeId
  name: string
  description: string
  rewardPoints: number
  tone: DreamBadgeTone
  icon:
    | 'sparkles'
    | 'piggy'
    | 'target'
    | 'flag'
    | 'flame'
    | 'trophy'
    | 'calendar'
    | 'layers'
    | 'compass'
    | 'mountain'
}

export const DREAM_BADGES: readonly DreamBadge[] = [
  {
    id: 'first-wish',
    name: 'First Wish',
    description: 'Create your first dream with a target and deadline.',
    rewardPoints: 2,
    tone: 'gold',
    icon: 'sparkles',
  },
  {
    id: 'first-deposit',
    name: 'First Deposit',
    description: 'Log your first savings contribution.',
    rewardPoints: 2,
    tone: 'mint',
    icon: 'piggy',
  },
  {
    id: 'quarter-way',
    name: 'Quarter Spark',
    description: 'Reach 25% of any dream target.',
    rewardPoints: 2,
    tone: 'sky',
    icon: 'target',
  },
  {
    id: 'halfway-there',
    name: 'Halfway Hero',
    description: 'Reach the halfway point of a dream.',
    rewardPoints: 2,
    tone: 'violet',
    icon: 'flag',
  },
  {
    id: 'home-stretch',
    name: 'Home Stretch',
    description: 'Reach 75% of a dream target.',
    rewardPoints: 2,
    tone: 'rose',
    icon: 'flame',
  },
  {
    id: 'dream-achieved',
    name: 'Dream Achieved',
    description: 'Fully fund a dream and reach 100%.',
    rewardPoints: 5,
    tone: 'gold',
    icon: 'trophy',
  },
  {
    id: 'week-warrior',
    name: 'Week Warrior',
    description: 'Complete a weekly savings challenge.',
    rewardPoints: 2,
    tone: 'mint',
    icon: 'calendar',
  },
  {
    id: 'monthly-momentum',
    name: 'Monthly Momentum',
    description: 'Complete a monthly savings challenge.',
    rewardPoints: 5,
    tone: 'sky',
    icon: 'compass',
  },
  {
    id: 'dream-collector',
    name: 'Dream Collector',
    description: 'Keep three dreams alive at the same time.',
    rewardPoints: 2,
    tone: 'violet',
    icon: 'layers',
  },
  {
    id: 'plan-maker',
    name: 'Plan Maker',
    description: 'Set a monthly savings capacity in the planner.',
    rewardPoints: 2,
    tone: 'silver',
    icon: 'mountain',
  },
] as const

export const DREAM_BADGE_BY_ID = Object.fromEntries(
  DREAM_BADGES.map((badge) => [badge.id, badge]),
) as Record<DreamBadgeId, DreamBadge>

/**
 * Deliberately tiny rewards: 2 LP for everyday actions and 5 LP for a major
 * milestone. No Dream Mode reward can exceed 5 LP.
 */
export const DREAM_REWARDS = {
  firstDream: 2,
  firstContribution: 2,
  milestone: 2,
  dreamComplete: 5,
  weeklyChallenge: 2,
  monthlyChallenge: 5,
  planMaker: 2,
  dreamCollector: 2,
} as const

export const DREAM_MAX_SINGLE_REWARD = Math.max(
  ...Object.values(DREAM_REWARDS),
)

export const DREAM_WEEKLY_CHALLENGE = {
  id: 'two-deposit-week',
  title: 'The two-deposit week',
  description:
    'Log at least two savings contributions this week and save at least 5% of your monthly capacity.',
  minimumContributions: 2,
  targetShare: 0.05,
  rewardPoints: DREAM_REWARDS.weeklyChallenge,
  badgeId: 'week-warrior' as DreamBadgeId,
} as const

export const DREAM_MONTHLY_CHALLENGE = {
  id: 'momentum-month',
  title: 'Momentum month',
  description:
    'Make at least four contributions this month and save 20% of your monthly capacity.',
  minimumContributions: 4,
  targetShare: 0.2,
  rewardPoints: DREAM_REWARDS.monthlyChallenge,
  badgeId: 'monthly-momentum' as DreamBadgeId,
} as const

export const DREAM_MOTIVATION_MESSAGES = [
  'A dream with a date becomes a decision.',
  'Small deposits are quiet proof that you mean it.',
  'You do not need a bigger income to start. You need a smaller first step.',
  'The plan can change. The direction matters more.',
  'Future you is watching this week with gratitude.',
] as const

export const DREAM_SAVING_TIPS = [
  'Save on the day money arrives, before it has a chance to become spending.',
  'Break a big target into a daily number. It feels much less mythical.',
  'When a month goes off-plan, adjust the deadline instead of abandoning the dream.',
  'Give each dream a priority so your savings capacity has a clear job.',
  'Celebrate 25% as loudly as 100%. The first quarter builds the habit.',
  'A smaller dream completed teaches more than a giant dream postponed forever.',
] as const

export const DREAM_CATEGORY_SUGGESTIONS: Record<DreamCategoryId, string[]> = {
  education: [
    'UI/UX design certification',
    'Master’s application fund',
    'Data science bootcamp',
  ],
  technology: ['MacBook for design work', 'Mirrorless camera', 'Home studio setup'],
  travel: ['Japan in cherry blossom season', 'Goa with friends', 'Euro trip'],
  business: ['First studio deposit', 'Launch my side hustle', 'Photography equipment'],
  lifestyle: ['A really good desk chair', 'Weekend pottery retreat', 'First scooter'],
  personal: ['Emergency freedom fund', 'Marathon travel fund', 'Move-out starter fund'],
}
