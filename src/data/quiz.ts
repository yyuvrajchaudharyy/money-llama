export type QuizLevelId = 'beginner' | 'intermediate' | 'pro'

export interface QuizQuestion {
  id: string
  prompt: string
  options: readonly [string, string, string, string]
  correctIndex: number
  explanation: string
}

export interface QuizLevel {
  id: QuizLevelId
  index: string
  title: string
  subtitle: string
  description: string
  pointsPerCorrect: number
  maxPoints: number
  unlockAfter: QuizLevelId | null
  questions: readonly QuizQuestion[]
}

export const QUIZ_LEVELS: readonly QuizLevel[] = [
  {
    id: 'beginner',
    index: '01',
    title: 'Beginner',
    subtitle: 'Basic Financial Literacy',
    description: 'Build the everyday money habits every smart decision starts with.',
    pointsPerCorrect: 10,
    maxPoints: 80,
    unlockAfter: null,
    questions: [
      {
        id: 'beginner-1',
        prompt: 'What is the main purpose of creating a budget?',
        options: [
          'To spend all your income',
          'To plan income and expenses',
          'To increase your salary',
          'To avoid paying bills',
        ],
        correctIndex: 1,
        explanation:
          'A budget matches the money coming in with the money going out, so you can plan spending and saving on purpose.',
      },
      {
        id: 'beginner-2',
        prompt: 'Which of the following is an example of a need?',
        options: ['A new gaming console', 'Designer shoes', 'Basic groceries', 'A luxury watch'],
        correctIndex: 2,
        explanation:
          'Needs are the essentials required for daily life. Wants make life more enjoyable, but you can usually delay them.',
      },
      {
        id: 'beginner-3',
        prompt: 'What does saving money mean?',
        options: [
          'Spending money immediately',
          'Keeping aside a portion of income for future use',
          'Borrowing money from friends',
          'Buying expensive products',
        ],
        correctIndex: 1,
        explanation:
          'Saving means deliberately setting part of your income aside instead of spending all of it now.',
      },
      {
        id: 'beginner-4',
        prompt: 'What is an emergency fund?',
        options: [
          'Money reserved for unexpected expenses',
          'Money used only for shopping',
          'A loan from a bank',
          'Money invested in luxury items',
        ],
        correctIndex: 0,
        explanation:
          'An emergency fund is accessible money kept aside for surprises such as a medical bill, urgent repair, or a sudden loss of income.',
      },
      {
        id: 'beginner-5',
        prompt: 'If your monthly income is ₹20,000 and your expenses are ₹15,000, how much remains?',
        options: ['₹3,000', '₹4,000', '₹5,000', '₹6,000'],
        correctIndex: 2,
        explanation: '₹20,000 minus ₹15,000 leaves ₹5,000. That remainder can fund savings or future goals.',
      },
      {
        id: 'beginner-6',
        prompt: 'What is inflation?',
        options: [
          'A decrease in the price of all goods',
          'A general increase in prices over time',
          'An increase in salary every month',
          'A type of bank account',
        ],
        correctIndex: 1,
        explanation:
          'Inflation is the general rise in prices over time. As it rises, the same amount of money buys fewer goods and services.',
      },
      {
        id: 'beginner-7',
        prompt: 'What does UPI stand for?',
        options: [
          'Unified Payments Interface',
          'Universal Payment Investment',
          'United Purchase Information',
          'Unified Personal Income',
        ],
        correctIndex: 0,
        explanation:
          'UPI stands for Unified Payments Interface, India’s system for instant bank-to-bank payments through a mobile app.',
      },
      {
        id: 'beginner-8',
        prompt: 'What is the safest practice when making a digital payment?',
        options: [
          'Sharing your UPI PIN with the receiver',
          'Clicking every payment link',
          'Keeping your UPI PIN private',
          'Sharing your OTP with callers',
        ],
        correctIndex: 2,
        explanation:
          'Your UPI PIN is like a password. Keep it private — no bank, receiver, or caller needs it to receive money.',
      },
    ],
  },
  {
    id: 'intermediate',
    index: '02',
    title: 'Intermediate',
    subtitle: 'Practical Money Management',
    description: 'Go from knowing the basics to making confident borrowing, saving, and investing choices.',
    pointsPerCorrect: 20,
    maxPoints: 120,
    unlockAfter: 'beginner',
    questions: [
      {
        id: 'intermediate-1',
        prompt: 'What is the meaning of interest in banking?',
        options: [
          'A fee or return calculated on money borrowed or deposited',
          'A shopping discount',
          'A type of tax',
          'A monthly salary',
        ],
        correctIndex: 0,
        explanation:
          'Interest is the cost of borrowing money or the return earned for depositing it. It is usually calculated as a percentage over time.',
      },
      {
        id: 'intermediate-2',
        prompt: 'What is a Fixed Deposit (FD)?',
        options: [
          'An account used only for shopping',
          'A deposit kept with a bank for a chosen period at an agreed interest rate',
          'A type of digital wallet',
          'A method of borrowing money',
        ],
        correctIndex: 1,
        explanation:
          'In a fixed deposit, you keep a sum with a bank for a set period at an agreed interest rate. Withdrawing early can carry a penalty.',
      },
      {
        id: 'intermediate-3',
        prompt: 'What does diversification mean in investing?',
        options: [
          'Investing all money in one company',
          'Spreading investments across different assets',
          'Keeping all money as cash',
          'Avoiding financial planning',
        ],
        correctIndex: 1,
        explanation:
          'Diversification spreads money across different assets, so one poor-performing investment does not decide the outcome of your entire portfolio.',
      },
      {
        id: 'intermediate-4',
        prompt: 'Which statement about investments is correct?',
        options: [
          'All investments guarantee profits',
          'Higher returns always mean zero risk',
          'Investments involve different levels of risk',
          'Investing is the same as saving',
        ],
        correctIndex: 2,
        explanation:
          'Every investment carries some level of risk. Higher potential returns usually come with a greater chance of loss or volatility.',
      },
      {
        id: 'intermediate-5',
        prompt: 'What is a credit score generally used for?',
        options: [
          "Measuring a person's height",
          'Assessing creditworthiness',
          'Calculating monthly electricity bills',
          'Checking school grades',
        ],
        correctIndex: 1,
        explanation:
          'Lenders use credit scores to estimate how reliably a borrower is likely to repay. A stronger score can improve access to credit and its terms.',
      },
      {
        id: 'intermediate-6',
        prompt: 'What is the best first step before taking a loan?',
        options: [
          'Borrow the maximum amount available',
          'Understand the interest rate, fees and repayment terms',
          'Ignore the repayment schedule',
          'Choose the first lender you find',
        ],
        correctIndex: 1,
        explanation:
          'Understand the full cost before signing: interest, processing fees, tenure, and what happens if a repayment is late.',
      },
    ],
  },
  {
    id: 'pro',
    index: '03',
    title: 'Pro',
    subtitle: 'Advanced Financial Decision-Making',
    description: 'Apply risk, inflation, and goal-based thinking to the money decisions that matter most.',
    pointsPerCorrect: 30,
    maxPoints: 180,
    unlockAfter: 'intermediate',
    questions: [
      {
        id: 'pro-1',
        prompt:
          'You want to buy an item worth ₹12,000 but have only ₹4,000 saved. What is the most sensible approach?',
        options: [
          'Take an unnecessary loan immediately',
          'Use all your emergency savings',
          'Make a saving plan and buy it when affordable',
          'Ignore your other expenses',
        ],
        correctIndex: 2,
        explanation:
          'With ₹4,000 of ₹12,000 saved, plan how to save the remaining amount. Avoid unnecessary borrowing or draining the safety net you already have.',
      },
      {
        id: 'pro-2',
        prompt:
          'Suppose your monthly income is ₹40,000. Your essential expenses are ₹20,000, lifestyle expenses are ₹10,000 and savings are ₹5,000. What should you consider doing with the remaining ₹5,000?',
        options: [
          'Spend it without planning',
          'Review your financial goals and allocate it wisely',
          'Borrow another ₹5,000',
          'Ignore it completely',
        ],
        correctIndex: 1,
        explanation:
          'After essentials and existing savings are covered, the remaining ₹5,000 can be directed toward your goals or an extra buffer through a deliberate plan.',
      },
      {
        id: 'pro-3',
        prompt:
          'If inflation increases but your savings earn no interest, what happens to the purchasing power of your money over time?',
        options: ['It increases', 'It remains exactly the same', 'It decreases', 'It doubles'],
        correctIndex: 2,
        explanation:
          'If prices rise while your savings earn nothing, each rupee buys less. That means the purchasing power of your money falls over time.',
      },
      {
        id: 'pro-4',
        prompt: 'What is compound interest?',
        options: [
          'Interest calculated only on the original amount',
          'Interest calculated on the principal and accumulated interest',
          'A fixed shopping discount',
          'Interest charged only on loans',
        ],
        correctIndex: 1,
        explanation:
          'Compound interest is interest on both the original principal and the interest already earned. Over time, that can accelerate growth.',
      },
      {
        id: 'pro-5',
        prompt: 'Why is maintaining an emergency fund important even if you have investments?',
        options: [
          'Because all investments can be withdrawn instantly without any risk',
          'Because an emergency fund provides accessible money for unexpected expenses',
          'Because it guarantees higher investment returns',
          'Because it eliminates all financial risks',
        ],
        correctIndex: 1,
        explanation:
          'Investments may need time to sell or may lose value during a downturn. An emergency fund gives you accessible money without disturbing long-term plans.',
      },
      {
        id: 'pro-6',
        prompt:
          'Two investment options offer different potential returns and risks. What should an informed investor consider before choosing?',
        options: [
          'Only the highest advertised return',
          "Friends' recommendations alone",
          'Risk, time horizon, financial goals and personal circumstances',
          'The most popular investment option',
        ],
        correctIndex: 2,
        explanation:
          'An informed choice weighs risk, time horizon, goals, and personal circumstances — not just the highest advertised return or what is popular.',
      },
    ],
  },
] as const

export const QUIZ_TOTAL_POINTS = QUIZ_LEVELS.reduce((total, level) => total + level.maxPoints, 0)
export const QUIZ_TOTAL_QUESTIONS = QUIZ_LEVELS.reduce(
  (total, level) => total + level.questions.length,
  0,
)

export function getQuizLevel(levelId: QuizLevelId): QuizLevel {
  return QUIZ_LEVELS.find((level) => level.id === levelId) ?? QUIZ_LEVELS[0]
}
