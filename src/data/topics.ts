export type TopicId =
  | 'compound-interest'
  | 'sips-mutual-funds'
  | 'smarter-spending'
  | 'tax-basics'
  | 'risk-diversification'
  | 'inflation'

export type LearnLevelId = 'beginner' | 'intermediate' | 'pro'

export interface TopicQuestion {
  id: string
  prompt: string
  options: readonly [string, string, string, string]
  correctIndex: number
  explanation: string
}

export interface TopicLevel {
  level: LearnLevelId
  title: string
  subtitle: string
  questions: readonly TopicQuestion[]
}

export interface Topic {
  id: TopicId
  title: string
  subtitle: string
  description: string
  levels: readonly TopicLevel[]
}

const LEVEL_TITLES: Record<LearnLevelId, { title: string; subtitle: string }> = {
  beginner: { title: 'Beginner', subtitle: 'The core idea in plain terms' },
  intermediate: { title: 'Intermediate', subtitle: 'How it works in practice' },
  pro: { title: 'Pro', subtitle: 'Nuance, trade-offs and strategy' },
}

export const TOPICS: readonly Topic[] = [
  {
    id: 'compound-interest',
    title: 'Compound interest',
    subtitle: 'Interest on interest',
    description: 'Learn how earnings generate their own earnings over time, and why starting early matters.',
    levels: [
      {
        level: 'beginner',
        ...LEVEL_TITLES.beginner,
        questions: [
          {
            id: 'ci-b-1',
            prompt: 'What does compound interest mean in simple terms?',
            options: [
              'Interest paid only once at the end',
              'Interest earned on both the original money and earlier interest',
              'A fixed discount on loans',
              'A type of bank fee',
            ],
            correctIndex: 1,
            explanation:
              'Compound interest is interest calculated on the original principal plus all interest already earned, so your money grows faster over time.',
          },
          {
            id: 'ci-b-2',
            prompt: 'If you save ₹1,000 and earn 10% interest in year one, what earns interest in year two under compounding?',
            options: ['Only the original ₹1,000', '₹1,000 plus the year-one interest', 'Only the year-one interest', 'Nothing until year three'],
            correctIndex: 1,
            explanation:
              'With compounding, year two interest applies to ₹1,100 (the original ₹1,000 plus the ₹100 earned in year one), not just ₹1,000.',
          },
          {
            id: 'ci-b-3',
            prompt: 'What happens to compound interest if you leave the money untouched for longer?',
            options: ['It stays the same every year', 'It grows faster over time', 'It disappears after five years', 'It becomes simple interest'],
            correctIndex: 1,
            explanation:
              'The longer money compounds, the more interest earns interest, so growth accelerates the longer you stay invested.',
          },
          {
            id: 'ci-b-4',
            prompt: 'Which of these benefits most from compound interest?',
            options: ['Money kept as cash at home', 'Money left invested for many years', 'Money spent immediately', 'Money borrowed for shopping'],
            correctIndex: 1,
            explanation:
              'Compound interest needs time and an invested balance. Money left untouched for years benefits the most.',
          },
          {
            id: 'ci-b-5',
            prompt: 'What is the opposite of compound interest in everyday saving?',
            options: ['Earning interest on interest', 'Simple interest on only the original amount', 'Paying a bank fee', 'Withdrawing money daily'],
            correctIndex: 1,
            explanation:
              'Simple interest pays only on the original principal, while compound interest pays on principal plus accumulated interest.',
          },
          {
            id: 'ci-b-6',
            prompt: 'Why is it better to start saving early rather than later?',
            options: ['Banks pay more to young people', 'More time for interest to compound', 'Early savers pay less tax', 'There is no difference'],
            correctIndex: 1,
            explanation:
              'Starting early gives compound interest more time to work, so even small regular savings can grow into a large sum.',
          },
        ],
      },
      {
        level: 'intermediate',
        ...LEVEL_TITLES.intermediate,
        questions: [
          {
            id: 'ci-i-1',
            prompt: 'You invest ₹10,000 at 8% annual compound interest. Roughly how much will it be worth after 10 years if you make no withdrawals?',
            options: ['₹18,000', '₹21,589', '₹10,800', '₹8,000'],
            correctIndex: 1,
            explanation:
              '₹10,000 × (1.08)^10 ≈ ₹21,589. Compounding over 10 years more than doubles the money without adding anything new.',
          },
          {
            id: 'ci-i-2',
            prompt: 'Which frequency usually makes compound interest grow fastest, assuming the same annual rate?',
            options: ['Compounded once a year', 'Compounded monthly', 'Compounded only at maturity', 'Simple interest yearly'],
            correctIndex: 1,
            explanation:
              'More frequent compounding means interest starts earning interest sooner, so monthly compounding typically beats annual compounding.',
          },
          {
            id: 'ci-i-3',
            prompt: 'What does the "rule of 72" help you estimate?',
            options: ['The exact tax on interest', 'How many years it takes money to double at a given rate', 'The best mutual fund to pick', 'Your monthly EMI'],
            correctIndex: 1,
            explanation:
              'Divide 72 by the annual interest rate to estimate the years needed for money to double. At 8%, money doubles in about 9 years.',
          },
          {
            id: 'ci-i-4',
            prompt: 'If you withdraw your interest every year instead of reinvesting it, what happens to compounding?',
            options: ['It becomes stronger', 'Compounding is weakened or stops', 'The rate increases automatically', 'It has no effect'],
            correctIndex: 1,
            explanation:
              'Compounding needs interest to stay invested so it can earn more interest. Withdrawing it breaks the cycle.',
          },
          {
            id: 'ci-i-5',
            prompt: 'Two people invest the same monthly amount. One starts at age 25, the other at 35. Who likely has more at age 60, all else equal?',
            options: ['The person who started at 35', 'The person who started at 25', 'They have the same amount', 'Cannot be determined'],
            correctIndex: 1,
            explanation:
              'The person who started at 25 gets ten extra years of compounding, which usually outweighs contributing the same amount for fewer years.',
          },
          {
            id: 'ci-i-6',
            prompt: 'Compound interest can work against you when:',
            options: ['You save regularly in a bank', 'You carry a high-interest loan balance', 'You invest in a fixed deposit', 'You hold cash in a locker'],
            correctIndex: 1,
            explanation:
              'Just as investments compound, unpaid loan interest compounds too, making debt grow faster the longer it stays unpaid.',
          },
        ],
      },
      {
        level: 'pro',
        ...LEVEL_TITLES.pro,
        questions: [
          {
            id: 'ci-p-1',
            prompt: 'Which factor has the biggest impact on the final value of a compounding investment?',
            options: ['The brand of the bank', 'The time horizon and consistency', 'The color of the passbook', 'The day of the month you deposit'],
            correctIndex: 1,
            explanation:
              'Time and consistency drive compounding more than small differences in institution or deposit timing. Longer horizons create exponential growth.',
          },
          {
            id: 'ci-p-2',
            prompt: 'Inflation reduces the real value of compounded returns. What should an investor focus on?',
            options: ['Only the advertised nominal rate', 'The real (inflation-adjusted) return', 'The shortest possible tenure', 'Avoiding all interest'],
            correctIndex: 1,
            explanation:
              'Nominal returns can be misleading. The real return after inflation tells you how much purchasing power your money actually gains.',
          },
          {
            id: 'ci-p-3',
            prompt: 'You have ₹1 lakh. Option A earns 7% compounded annually. Option B earns 6.8% compounded monthly. Which generally yields more after several years?',
            options: ['Option A always', 'Option B usually, due to more frequent compounding', 'They are identical', 'Neither earns anything'],
            correctIndex: 1,
            explanation:
              'More frequent compounding can offset a slightly lower nominal rate. Monthly compounding at 6.8% often edges out annual compounding at 7% over time.',
          },
          {
            id: 'ci-p-4',
            prompt: 'What is a downside of compound interest for a borrower who only pays the minimum on a credit card?',
            options: ['The balance can grow even with regular payments', 'The bank pays the borrower', 'The interest rate resets to zero', 'The debt disappears'],
            correctIndex: 1,
            explanation:
              'Minimum payments may cover less than the accrued interest, so unpaid interest compounds and the balance can keep rising.',
          },
          {
            id: 'ci-p-5',
            prompt: 'Why do financial planners often say "time in the market beats timing the market" in the context of compounding?',
            options: ['Missing a few good periods sharply cuts compounded gains', 'Timing always works better', 'Cash earns the most compound interest', 'It is irrelevant'],
            correctIndex: 1,
            explanation:
              'Compounding gains depend on staying invested through cycles. Missing key growth periods can significantly reduce final wealth.',
          },
          {
            id: 'ci-p-6',
            prompt: 'If you begin investing ₹5,000 monthly at age 20 versus age 30, both earning 8% compounded annually until 60, the age-20 starter typically ends with:',
            options: ['About the same amount', 'Substantially more due to extra compounding years', 'Less because they contributed longer', 'Exactly double'],
            correctIndex: 1,
            explanation:
              'The extra decade of compounding produces disproportionately larger growth, often far more than just the additional contributions.',
          },
        ],
      },
    ],
  },
  {
    id: 'sips-mutual-funds',
    title: 'SIPs and mutual funds',
    subtitle: 'Regular investing made simple',
    description: 'Understand systematic investment plans and how mutual funds pool money to invest across assets.',
    levels: [
      {
        level: 'beginner',
        ...LEVEL_TITLES.beginner,
        questions: [
          {
            id: 'sip-b-1',
            prompt: 'What is a Systematic Investment Plan (SIP)?',
            options: [
              'A one-time large deposit in a bank',
              'Investing a fixed amount at regular intervals in a mutual fund',
              'A loan scheme for buying gold',
              'A savings account with a lock-in',
            ],
            correctIndex: 1,
            explanation:
              'A SIP lets you invest a fixed sum regularly (for example monthly) into a mutual fund, building investments gradually.',
          },
          {
            id: 'sip-b-2',
            prompt: 'What is a mutual fund?',
            options: [
              'A single company stock',
              'A pool of money from many investors managed by a professional',
              'A government bond only',
              'A fixed deposit in post office',
            ],
            correctIndex: 1,
            explanation:
              'A mutual fund collects money from many investors and invests it in stocks, bonds, or other assets under a professional fund manager.',
          },
          {
            id: 'sip-b-3',
            prompt: 'Which of these is a common benefit of SIPs?',
            options: ['You must time the market perfectly', 'You invest small amounts regularly without timing the market', 'Only large lump sums are accepted', 'Returns are guaranteed'],
            correctIndex: 1,
            explanation:
              'SPIs remove the need to time the market because you invest fixed amounts regularly regardless of market level.',
          },
          {
            id: 'sip-b-4',
            prompt: 'Can you start a SIP with a small amount?',
            options: ['No, only lakhs are accepted', 'Yes, many funds allow small monthly amounts', 'Only in multiples of ₹1 lakh', 'Only once a year'],
            correctIndex: 1,
            explanation:
              'Many mutual funds allow SIPs starting from modest monthly amounts, making them accessible to beginners.',
          },
          {
            id: 'sip-b-5',
            prompt: 'Who manages the investments inside a mutual fund?',
            options: ['The account holder daily', 'A professional fund manager', 'The stock exchange automatically', 'A group of friends'],
            correctIndex: 1,
            explanation:
              'A professional fund manager decides where the pooled money is invested based on the fund’s objective.',
          },
          {
            id: 'sip-b-6',
            prompt: 'What happens if you miss one monthly SIP instalment?',
            options: ['The entire investment is lost', 'That instalment is skipped; future instalments continue unless you stop', 'You are fined heavily', 'The fund closes'],
            correctIndex: 1,
            explanation:
              'Missing one instalment typically just skips that month; your existing investment stays intact and future instalments can continue.',
          },
        ],
      },
      {
        level: 'intermediate',
        ...LEVEL_TITLES.intermediate,
        questions: [
          {
            id: 'sip-i-1',
            prompt: 'What is rupee cost averaging in SIPs?',
            options: [
              'Buying more units when prices are low and fewer when prices are high',
              'Always buying the same number of units',
              'Selling all units at once',
              'Investing only when markets fall',
            ],
            correctIndex: 0,
            explanation:
              'A fixed SIP amount buys more units when the NAV is low and fewer when it is high, lowering the average cost per unit over time.',
          },
          {
            id: 'sip-i-2',
            prompt: 'NAV in a mutual fund stands for:',
            options: ['Net Asset Value', 'National Average Yield', 'New Annual Venture', 'Non-traded Asset Volume'],
            correctIndex: 0,
            explanation:
              'NAV is the per-unit market value of a mutual fund’s assets minus liabilities, used to buy and sell units.',
          },
          {
            id: 'sip-i-3',
            prompt: 'An equity mutual fund primarily invests in:',
            options: ['Government treasury bills only', 'Shares of companies', 'Fixed deposits only', 'Physical gold only'],
            correctIndex: 1,
            explanation:
              'Equity mutual funds invest mainly in company shares, aiming for long-term growth with higher risk than debt funds.',
          },
          {
            id: 'sip-i-4',
            prompt: 'What is an exit load?',
            options: ['A fee for entering a fund', 'A charge when you redeem units within a specified period', 'A tax on profits only', 'A monthly management charge'],
            correctIndex: 1,
            explanation:
              'An exit load is a fee charged by some funds if you withdraw your money before a set period, discouraging short-term exits.',
          },
          {
            id: 'sip-i-5',
            prompt: 'Which SIP type increases the instalment amount periodically?',
            options: ['Top-up SIP', 'One-time SIP', 'Zero SIP', 'Fixed SIP only'],
            correctIndex: 0,
            explanation:
              'A top-up SIP lets you raise the instalment amount at fixed intervals, for example annually, as your income grows.',
          },
          {
            id: 'sip-i-6',
            prompt: 'What is the key difference between a mutual fund and a fixed deposit?',
            options: ['Mutual funds are riskier and returns are market-linked; FDs offer fixed, guaranteed interest', 'Mutual funds always give higher returns', 'FDs invest in shares', 'There is no difference'],
            correctIndex: 0,
            explanation:
              'Mutual fund returns depend on market performance and carry risk, while fixed deposits offer a fixed, typically guaranteed interest rate.',
          },
        ],
      },
      {
        level: 'pro',
        ...LEVEL_TITLES.pro,
        questions: [
          {
            id: 'sip-p-1',
            prompt: 'Which mutual fund category generally carries the highest risk and potential return?',
            options: ['Overnight funds', 'Small-cap equity funds', 'Liquid funds', 'Government securities funds'],
            correctIndex: 1,
            explanation:
              'Small-cap equity funds invest in smaller companies and tend to be more volatile, with higher risk and higher return potential.',
          },
          {
            id: 'sip-p-2',
            prompt: 'What is the expense ratio of a mutual fund?',
            options: ['The tax on dividends', 'The annual fee charged by the fund for management, expressed as a percentage of assets', 'The entry charge for new investors', 'The exit penalty'],
            correctIndex: 1,
            explanation:
              'The expense ratio is the annual cost of running the fund, deducted from assets; lower ratios leave more returns for investors.',
          },
          {
            id: 'sip-p-3',
            prompt: 'SIPs are most effective when continued:',
            options: ['Only during market rallies', 'Through market ups and downs over the long term', 'For a single month', 'Only when NAV is at its peak'],
            correctIndex: 1,
            explanation:
              'Continuing SIPs through market cycles lets rupee cost averaging work and avoids the risk of stopping at the wrong time.',
          },
          {
            id: 'sip-p-4',
            prompt: 'A debt mutual fund mainly invests in:',
            options: ['Company equity shares', 'Fixed-income instruments like bonds and treasury bills', 'Real estate directly', 'Cryptocurrency'],
            correctIndex: 1,
            explanation:
              'Debt mutual funds invest in fixed-income instruments such as government and corporate bonds, generally with lower risk than equity funds.',
          },
          {
            id: 'sip-p-5',
            prompt: 'What does "direct plan" mean in mutual funds?',
            options: ['A plan sold only through agents', 'A plan bought directly from the fund house, usually with a lower expense ratio', 'A plan with no risk', 'A plan only for senior citizens'],
            correctIndex: 1,
            explanation:
              'Direct plans are purchased directly from the asset management company and typically have lower expense ratios than regular plans sold through distributors.',
          },
          {
            id: 'sip-p-6',
            prompt: 'Which metric helps compare a fund’s return against its benchmark over time?',
            options: ['Alpha and beta relative to a benchmark', 'The fund manager’s age', 'The number of offices', 'The fund’s logo'],
            correctIndex: 0,
            explanation:
              'Alpha measures excess return versus a benchmark, and beta measures volatility relative to the market; both help evaluate performance.',
          },
        ],
      },
    ],
  },
  {
    id: 'smarter-spending',
    title: 'Smarter spending',
    subtitle: 'Spend with purpose',
    description: 'Make conscious spending choices, distinguish needs from wants, and avoid impulse purchases.',
    levels: [
      {
        level: 'beginner',
        ...LEVEL_TITLES.beginner,
        questions: [
          {
            id: 'ss-b-1',
            prompt: 'Which is an example of a "need"?',
            options: ['A designer handbag', 'Basic groceries', 'A concert ticket', 'A premium smartphone'],
            correctIndex: 1,
            explanation:
              'Needs are essentials for daily life such as food, housing, and basic clothing. Designer goods and concerts are wants.',
          },
          {
            id: 'ss-b-2',
            prompt: 'What is impulse buying?',
            options: ['Planning a purchase for weeks', 'Buying something unplanned on the spot', 'Comparing prices before buying', 'Using a shopping list'],
            correctIndex: 1,
            explanation:
              'Impulse buying is purchasing without planning, often driven by emotion or a sales pitch, and can lead to regret.',
          },
          {
            id: 'ss-b-3',
            prompt: 'A shopping list helps you spend smarter by:',
            options: ['Encouraging impulse buys', 'Keeping you focused on what you actually need', 'Making everything cost more', 'Requiring a credit card'],
            correctIndex: 1,
            explanation:
              'A list keeps your spending aligned with planned needs and reduces unplanned purchases.',
          },
          {
            id: 'ss-b-4',
            prompt: 'Before buying something non-essential, a useful habit is to:',
            options: ['Buy it immediately', 'Wait a day or two and reconsider', 'Borrow money to buy it', 'Buy two instead of one'],
            correctIndex: 1,
            explanation:
              'Waiting helps you decide whether you truly want the item or just felt a momentary urge.',
          },
          {
            id: 'ss-b-5',
            prompt: 'Which payment method can make it easier to overspend?',
            options: ['A fixed monthly budget with cash', 'Using credit without tracking', 'Writing down every expense', 'Using a shopping list'],
            correctIndex: 1,
            explanation:
              'Credit cards make spending feel painless in the moment, which can lead to spending more than planned.',
          },
          {
            id: 'ss-b-6',
            prompt: 'What is a simple way to know if a purchase fits your budget?',
            options: ['Ignore your bank balance', 'Check if the money is available after essentials and savings', 'Buy now and pay later', 'Ask the shopkeeper'],
            correctIndex: 1,
            explanation:
              'Only spend what remains after covering essentials and setting aside savings; otherwise the purchase may strain your finances.',
          },
        ],
      },
      {
        level: 'intermediate',
        ...LEVEL_TITLES.intermediate,
        questions: [
          {
            id: 'ss-i-1',
            prompt: 'The 50/30/20 rule suggests spending roughly:',
            options: ['50% needs, 30% wants, 20% savings', '20% needs, 50% wants, 30% savings', '100% wants, 0% savings', '50% savings, 50% wants'],
            correctIndex: 0,
            explanation:
              'A common guideline is 50% of income for needs, 30% for wants, and 20% for savings or debt repayment.',
          },
          {
            id: 'ss-i-2',
            prompt: "Tracking expenses helps you:",
            options: ['Spend more without noticing', 'See where your money goes and adjust', 'Avoid saving altogether', 'Forget your budget'],
            correctIndex: 1,
            explanation:
              'Recording spending reveals patterns, such as small recurring purchases that add up, so you can cut back deliberately.',
          },
          {
            id: 'ss-i-3',
            prompt: 'Subscription creep means:',
            options: ['Saving automatically every month', 'Small recurring subscriptions adding up unnoticed', 'Buying one expensive item', 'Investing in stocks'],
            correctIndex: 1,
            explanation:
              'Multiple small monthly subscriptions can quietly consume a large part of your budget if you do not review them.',
          },
          {
            id: 'ss-i-4',
            prompt: 'A good reason to comparison-shop before a large purchase is:',
            options: ['It always lowers the price to zero', 'You may find the same product for less or better terms', 'It wastes time', 'You must buy the first option'],
            correctIndex: 1,
            explanation:
              'Comparing prices, features, and return policies can save money and prevent a poor purchase.',
          },
          {
            id: 'ss-i-5',
            prompt: "What is 'lifestyle creep'?",
            options: ['Saving more as income rises', 'Spending more as income rises without increasing savings', 'Keeping spending flat forever', 'Investing all income'],
            correctIndex: 1,
            explanation:
              'Lifestyle creep is when rising income leads to higher spending, often leaving little extra for saving or goals.',
          },
          {
            id: 'ss-i-6',
            prompt: 'Waiting for a sale before buying a non-essential item is an example of:',
            options: ['Impulse buying', 'Planned, patient spending', 'Borrowing to spend', 'Ignoring the budget'],
            correctIndex: 1,
            explanation:
              'Timing a purchase around a sale is deliberate spending that can reduce cost without sacrificing the item.',
          },
        ],
      },
      {
        level: 'pro',
        ...LEVEL_TITLES.pro,
        questions: [
          {
            id: 'ss-p-1',
            prompt: 'Opportunity cost of spending means:',
            options: ['The price tag of the item', 'What you give up by spending money instead of saving or investing it', 'The sales tax', 'The warranty period'],
            correctIndex: 1,
            explanation:
              'Every rupee spent is a rupee not saved or invested, so spending carries the cost of the future growth you forgo.',
          },
          {
            id: 'ss-p-2',
            prompt: 'Which spending habit most undermines long-term goals?',
            options: ['Reviewing expenses monthly', 'Frequent small unplanned purchases', 'Automating savings', 'Using a budget'],
            correctIndex: 1,
            explanation:
              'Small frequent unplanned purchases add up and silently divert money from goals such as a home, education, or retirement.',
          },
          {
            id: 'ss-p-3',
            prompt: 'Before upgrading your phone annually, a smarter question is:',
            options: ['Does everyone else have it?', 'Does the new model meaningfully improve my life versus the cost?', 'Is it the most expensive option?', 'Can I buy two?'],
            correctIndex: 1,
            explanation:
              'Weighing real benefit against cost prevents spending on marginal upgrades that do not improve your finances.',
          },
          {
            id: 'ss-p-4',
            prompt: 'Buying in bulk is smarter only when:',
            options: ['You will use everything before it expires', 'It is the largest package regardless of need', 'You borrow money to buy it', 'It is on display'],
            correctIndex: 0,
            explanation:
              'Bulk buying saves money only if you actually consume the items; otherwise it is waste.',
          },
          {
            id: 'ss-p-5',
            prompt: 'A cooling-off period before a large purchase reduces:',
            options: ['The chance of buying', 'Impulse-driven regretful spending', 'The product quality', 'The warranty'],
            correctIndex: 1,
            explanation:
              'Pausing before a big purchase lets emotion settle and helps you decide if the purchase is truly worthwhile.',
          },
          {
            id: 'ss-p-6',
            prompt: 'Which tool best reveals whether your spending matches your priorities?',
            options: ['A monthly expense log compared against your goals', 'Only your bank balance', 'The number of shopping apps', 'Ignoring receipts'],
            correctIndex: 0,
            explanation:
              'Comparing actual spending to your stated goals shows whether your money is going where you intend.',
          },
        ],
      },
    ],
  },
  {
    id: 'tax-basics',
    title: 'Tax basics',
    subtitle: 'Understand tax and filing',
    description: 'Learn what income tax is, why filing matters, and common deductions and exemptions.',
    levels: [
      {
        level: 'beginner',
        ...LEVEL_TITLES.beginner,
        questions: [
          {
            id: 'tb-b-1',
            prompt: 'What is income tax?',
            options: [
              'A fee for using an ATM',
              'A tax the government levies on your income',
              'A refund for shopping',
              'A bank interest rate',
            ],
            correctIndex: 1,
            explanation:
              'Income tax is a direct tax paid to the government on the money you earn, such as salary or business income.',
          },
          {
            id: 'tb-b-2',
            prompt: 'Why do people file an income tax return?',
            options: ['To report income and claim refunds or deductions', 'To get a loan automatically', 'To avoid all tax forever', 'To open a locker'],
            correctIndex: 0,
            explanation:
              'Filing a return tells the government your income, taxes paid, and lets you claim refunds or carry forward losses.',
          },
          {
            id: 'tb-b-3',
            prompt: 'TDS stands for:',
            options: ['Tax Deducted at Source', 'Total Deposit Scheme', 'Transaction Duty System', 'Tax-free Deposit Slab'],
            correctIndex: 0,
            explanation:
              'TDS is tax deducted by the payer (for example an employer or bank) before paying you, and deposited with the government.',
          },
          {
            id: 'tb-b-4',
            prompt: 'Which of these is a common tax-saving investment under Indian law?',
            options: ['Buying a luxury car', 'ELSS mutual funds or PPF', 'Spending on foreign travel', 'Keeping cash at home'],
            correctIndex: 1,
            explanation:
              'Investments such as ELSS mutual funds and PPF can qualify for tax deductions under specified sections.',
          },
          {
            id: 'tb-b-5',
            prompt: 'A tax refund means:',
            options: ['The government returns excess tax you paid', 'You must pay extra tax', 'Your income doubles', 'No tax applies'],
            correctIndex: 0,
            explanation:
              'If more tax was deducted than you actually owe, the government refunds the excess after you file.',
          },
          {
            id: 'tb-b-6',
            prompt: 'What is a PAN card used for in taxation?',
            options: ['It is a shopping membership card', 'A unique identity for tracking tax and financial transactions', 'It guarantees a tax refund', 'It is only for businesses'],
            correctIndex: 1,
            explanation:
              'PAN (Permanent Account Number) is a unique ID used to link tax payments, filings, and major financial transactions.',
          },
        ],
      },
      {
        level: 'intermediate',
        ...LEVEL_TITLES.intermediate,
        questions: [
          {
            id: 'tb-i-1',
            prompt: 'A tax deduction reduces:',
            options: ['The tax rate directly', 'Your taxable income', 'The number of family members', 'The price of goods'],
            correctIndex: 1,
            explanation:
              'A deduction lowers the income on which tax is calculated, which can reduce the tax you owe.',
          },
          {
            id: 'tb-i-2',
            prompt: 'Which of the following is generally taxable income for a salaried person?',
            options: ['Basic salary', 'Money borrowed from a friend', 'A gift of ₹50 from a relative', 'Found cash on the street'],
            correctIndex: 0,
            explanation:
              'Basic salary is taxable income. Personal loans and small personal gifts are generally not treated as your taxable income.',
          },
          {
            id: 'tb-i-3',
            prompt: 'What is the benefit of filing tax returns even if your income is below the taxable limit?',
            options: ['You can claim a refund of TDS and create a documented income record', 'You pay more tax', 'You get a free credit card', 'You avoid banks'],
            correctIndex: 0,
            explanation:
              'Filing lets you claim TDS refunds and establishes a formal income record useful for loans and visas.',
          },
          {
            id: 'tb-i-4',
            prompt: 'Section 80C is commonly associated with:',
            options: ['Tax deductions for specified investments and expenses', 'A penalty for late filing', 'A tax on gifts', 'A refund for cinema tickets'],
            correctIndex: 0,
            explanation:
              'Section 80C allows deductions for specified investments such as PPF, ELSS, life insurance premium, and tuition fees.',
          },
          {
            id: 'tb-i-5',
            prompt: 'Capital gains tax applies when you:',
            options: ['Save cash in a piggy bank', 'Sell an asset such as shares or property at a profit', 'Deposit money in a savings account', 'Pay your electricity bill'],
            correctIndex: 1,
            explanation:
              'Capital gains tax is levied on profit earned from selling capital assets like shares, mutual funds, or property.',
          },
          {
            id: 'tb-i-6',
            prompt: 'Form 16 is typically issued by:',
            options: ['An employer to a salaried employee', 'A shopkeeper', 'A cinema hall', 'A mobile app store'],
            correctIndex: 0,
            explanation:
              'Form 16 is a TDS certificate issued by an employer showing salary and tax deducted, used while filing returns.',
          },
        ],
      },
      {
        level: 'pro',
        ...LEVEL_TITLES.pro,
        questions: [
          {
            id: 'tb-p-1',
            prompt: 'The choice between old and new tax regimes mainly affects:',
            options: ['Which deductions and exemptions you can claim', 'The color of your PAN card', 'Whether you can have a bank account', 'Your salary amount'],
            correctIndex: 0,
            explanation:
              'The old regime allows more deductions/exemptions; the new regime offers lower rates with fewer deductions. The better choice depends on your situation.',
          },
          {
            id: 'tb-p-2',
            prompt: 'Tax-loss harvesting means:',
            options: ['Buying more of a losing investment', 'Selling an investment at a loss to offset gains and reduce tax', 'Ignoring losses', 'Paying tax in cash'],
            correctIndex: 1,
            explanation:
              'Realizing a loss on an investment can be used to offset capital gains, lowering your taxable gains.',
          },
          {
            id: 'tb-p-3',
            prompt: 'Carry forward of losses allows you to:',
            options: ['Delete losses permanently', 'Use current-year losses to reduce tax in future years within limits', 'Avoid filing forever', 'Get double refunds'],
            correctIndex: 1,
            explanation:
              'Certain losses, such as capital or business losses, can be carried forward to offset future gains under rules and time limits.',
          },
          {
            id: 'tb-p-4',
            prompt: 'Which income is generally exempt from tax up to specified limits in India?',
            options: ['Agricultural income within prescribed limits', 'All salary without limit', 'Gambling winnings without limit', 'All cash gifts'],
            correctIndex: 0,
            explanation:
              'Agricultural income up to specified limits is generally exempt from central income tax, though state rules may apply.',
          },
          {
            id: 'tb-p-5',
            prompt: 'Advance tax is:',
            options: ['Tax paid in instalments during the year if you have significant non-salary income', 'A refund before you earn', 'A shopping voucher', 'A one-time penalty'],
            correctIndex: 0,
            explanation:
              'Taxpayers with substantial income besides salary pay advance tax in quarterly instalments instead of a lump sum at year-end.',
          },
          {
            id: 'tb-p-6',
            prompt: 'Why is it important to keep tax documents for several years?',
            options: ['They are needed as proof if the tax department asks or for future filings', 'They expire after one day', 'Only banks need them once', 'They have no use after filing'],
            correctIndex: 0,
            explanation:
              'Records such as Form 16, investment proofs, and bank statements may be needed for scrutiny, refunds, or future filings.',
          },
        ],
      },
    ],
  },
  {
    id: 'risk-diversification',
    title: 'Risk and diversification',
    subtitle: 'Don’t put all eggs in one basket',
    description: 'Understand investment risk, asset allocation, and why spreading money across assets matters.',
    levels: [
      {
        level: 'beginner',
        ...LEVEL_TITLES.beginner,
        questions: [
          {
            id: 'rd-b-1',
            prompt: 'What is investment risk?',
            options: [
              'The chance that your investment loses value or earns less than expected',
              'A guarantee of profit',
              'A bank fee',
              'A type of tax',
            ],
            correctIndex: 0,
            explanation:
              'Investment risk is the possibility that your money will fall in value or earn less than you hoped.',
          },
          {
            id: 'rd-b-2',
            prompt: 'What does diversification mean?',
            options: ['Putting all money in one company', 'Spreading money across different investments', 'Keeping all money as cash', 'Never selling'],
            correctIndex: 1,
            explanation:
              'Diversification means spreading your money across different assets so one poor investment does not hurt your whole portfolio.',
          },
          {
            id: 'rd-b-3',
            prompt: 'If you invest all your money in a single stock and that company does poorly, what happens?',
            options: ['You are completely safe', 'You could lose a large part or all of that money', 'The price automatically rises', 'The government pays you'],
            correctIndex: 1,
            explanation:
              'Concentrating in one stock is risky because that company’s troubles directly affect your entire investment.',
          },
          {
            id: 'rd-b-4',
            prompt: 'Which of these is generally considered lower risk?',
            options: ['A new startup’s shares', 'A government savings scheme', 'An unverified crypto scheme', 'A single speculative stock'],
            correctIndex: 1,
            explanation:
              'Government-backed savings schemes are generally low risk compared with startups, crypto, or single stocks.',
          },
          {
            id: 'rd-b-5',
            prompt: 'High potential returns usually come with:',
            options: ['No risk at all', 'Higher risk', 'Guaranteed profit', 'Lower liquidity only'],
            correctIndex: 1,
            explanation:
              'Generally, investments offering higher potential returns carry a higher chance of loss or volatility.',
          },
          {
            id: 'rd-b-6',
            prompt: 'A savings account is mostly used for:',
            options: ['High-risk speculation', 'Safe, accessible money for short-term needs', 'Guaranteed doubling every year', 'Buying real estate'],
            correctIndex: 1,
            explanation:
              'Savings accounts keep money safe and accessible, though they usually pay modest interest.',
          },
        ],
      },
      {
        level: 'intermediate',
        ...LEVEL_TITLES.intermediate,
        questions: [
          {
            id: 'rd-i-1',
            prompt: 'Asset allocation means:',
            options: ['Picking one stock forever', 'Dividing investments among asset classes such as equity, debt, and cash', 'Keeping all money in cash', 'Buying only gold'],
            correctIndex: 1,
            explanation:
              'Asset allocation is how you split your money across different asset types based on goals, time horizon, and risk appetite.',
          },
          {
            id: 'rd-i-2',
            prompt: 'Why does diversification reduce risk?',
            options: ['All assets always rise together', 'Different assets often react differently to the same event', 'It guarantees profits', 'It removes all risk'],
            correctIndex: 1,
            explanation:
              'When one asset falls, another may hold steady or rise, smoothing overall portfolio performance.',
          },
          {
            id: 'rd-i-3',
            prompt: 'Volatility means:',
            options: ['How much and how quickly an investment’s value moves up and down', 'A guaranteed return', 'A fixed monthly income', 'The number of shares owned'],
            correctIndex: 0,
            explanation:
              'Volatility measures the degree and speed of price swings; higher volatility means bigger ups and downs.',
          },
          {
            id: 'rd-i-4',
            prompt: 'An emergency fund helps manage risk by:',
            options: ['Paying for unexpected expenses without selling investments', 'Guaranteeing stock profits', 'Replacing insurance completely', 'Locking money away for ten years'],
            correctIndex: 0,
            explanation:
              'An emergency fund lets you handle surprises without forcing you to sell investments at a bad time.',
          },
          {
            id: 'rd-i-5',
            prompt: 'Risk appetite refers to:',
            options: ['How much investment risk you are comfortable taking', 'The number of bank accounts', 'Your monthly salary', 'The inflation rate'],
            correctIndex: 0,
            explanation:
              'Risk appetite is your willingness and ability to tolerate losses in pursuit of returns.',
          },
          {
            id: 'rd-i-6',
            prompt: 'Rebalancing a portfolio means:',
            options: ['Selling everything every day', 'Adjusting holdings back to your target mix after values drift', 'Ignoring your portfolio', 'Buying only the top performer'],
            correctIndex: 1,
            explanation:
              'As investments grow at different rates, rebalancing restores your intended asset mix and controls risk.',
          },
        ],
      },
      {
        level: 'pro',
        ...LEVEL_TITLES.pro,
        questions: [
          {
            id: 'rd-p-1',
            prompt: 'Systematic risk:',
            options: ['Affects only one company', 'Affects the entire market and cannot be diversified away', 'Is the same as business risk', 'Can be eliminated by holding one stock'],
            correctIndex: 1,
            explanation:
              'Systematic risk (market risk) impacts the whole market, such as during a recession, and diversification cannot remove it.',
          },
          {
            id: 'rd-p-2',
            prompt: 'Unsystematic risk:',
            options: ['Affects the whole economy', 'Affects a specific company or industry and can be reduced through diversification', 'Is always zero', 'Only applies to cash'],
            correctIndex: 1,
            explanation:
              'Unsystematic risk is specific to one company or sector and can be lowered by holding many different investments.',
          },
          {
            id: 'rd-p-3',
            prompt: 'Correlation between two assets:',
            options: ['Measures how they move in relation to each other', 'Is always 100%', 'Only applies to bonds', 'Guarantees profit'],
            correctIndex: 0,
            explanation:
              'Low or negative correlation between assets helps diversification because they do not all move together.',
          },
          {
            id: 'rd-p-4',
            prompt: 'Over-diversification can be a problem because:',
            options: ['It guarantees higher returns', 'Too many holdings can dilute returns and add complexity without much extra safety', 'It removes all risk', 'It is not allowed'],
            correctIndex: 1,
            explanation:
              'Holding too many assets can make the portfolio track the market closely with added fees and complexity, limiting outperformance.',
          },
          {
            id: 'rd-p-5',
            prompt: 'Time horizon affects risk because:',
            options: ['Longer horizons generally allow more risk since there is time to recover', 'Only short horizons matter', 'Time has no effect', 'Longer horizons always mean zero risk'],
            correctIndex: 0,
            explanation:
              'With a longer time horizon, short-term market dips matter less because you have time to recover.',
          },
          {
            id: 'rd-p-6',
            prompt: 'An aggressive investor typically:',
            options: ['Prefers only cash', 'Accepts higher volatility for higher potential long-term returns', 'Avoids all investment', 'Keels money under a mattress'],
            correctIndex: 1,
            explanation:
              'Aggressive investors take more risk, usually through equity-heavy portfolios, seeking higher long-term growth.',
          },
        ],
      },
    ],
  },
  {
    id: 'inflation',
    title: 'Inflation',
    subtitle: 'When prices rise',
    description: 'Understand how inflation erodes purchasing power and how to protect your money.',
    levels: [
      {
        level: 'beginner',
        ...LEVEL_TITLES.beginner,
        questions: [
          {
            id: 'inf-b-1',
            prompt: 'What is inflation?',
            options: [
              'A general increase in prices over time',
              'A decrease in all prices',
              'A fixed salary',
              'A bank account type',
            ],
            correctIndex: 0,
            explanation:
              'Inflation is the sustained rise in the general price level of goods and services over time.',
          },
          {
            id: 'inf-b-2',
            prompt: 'If inflation is high, what generally happens to the purchasing money of ₹100?',
            options: ['It buys more', 'It buys less', 'It stays exactly the same', 'It doubles'],
            correctIndex: 1,
            explanation:
              'As prices rise, ₹100 buys fewer goods and services than before, so its purchasing power falls.',
          },
          {
            id: 'inf-b-3',
            prompt: 'Which of these is likely to become more expensive during inflation?',
            options: ['Most everyday goods and services', 'Nothing at all', 'Only luxury items', 'Only imported items'],
            correctIndex: 0,
            explanation:
              'Inflation generally pushes up prices across a broad range of everyday goods and services.',
          },
          {
            id: 'inf-b-4',
            prompt: 'If your income stays the same while prices rise, what happens to your standard of living?',
            options: ['It improves', 'It generally declines', 'It stays exactly the same', 'It doubles'],
            correctIndex: 1,
            explanation:
              'The same income buys less, so your ability to maintain your usual standard of living falls.',
          },
          {
            id: 'inf-b-5',
            prompt: 'Inflation is commonly measured using:',
            options: ['A price index such as CPI', 'The number of shops', 'The length of queues', 'A single product’s price'],
            correctIndex: 0,
            explanation:
              'Indices like the Consumer Price Index track changes in the cost of a basket of goods and services.',
          },
          {
            id: 'inf-b-6',
            prompt: 'Which group is often hurt most by unexpected inflation?',
            options: ['People holding large amounts of cash with no interest', 'People with no expenses', 'People who own only real estate', 'Everyone equally'],
            correctIndex: 0,
            explanation:
              'Cash loses purchasing power when prices rise, so people with idle cash are especially affected.',
          },
        ],
      },
      {
        level: 'intermediate',
        ...LEVEL_TITLES.intermediate,
        questions: [
          {
            id: 'inf-i-1',
            prompt: 'Real return means:',
            options: ['The return before inflation', 'The return after adjusting for inflation', 'A guaranteed return', 'The return on cash only'],
            correctIndex: 1,
            explanation:
              'Real return is your investment return minus inflation, showing actual growth in purchasing power.',
          },
          {
            id: 'inf-i-2',
            prompt: 'If an investment earns 7% and inflation is 5%, the approximate real return is:',
            options: ['12%', '2%', '0%', '7%'],
            correctIndex: 1,
            explanation:
              'Approximately 7% minus 5% equals 2% real return; purchasing power grows by about 2%.',
          },
          {
            id: 'inf-i-3',
            prompt: 'Which asset is commonly used as a hedge against inflation?',
            options: ['Only idle cash', 'Real estate or inflation-indexed bonds', 'A single speculative stock', 'Money under a mattress'],
            correctIndex: 1,
            explanation:
              'Assets like real estate or inflation-indexed bonds often hold or grow value alongside inflation.',
          },
          {
            id: 'inf-i-4',
            prompt: 'Demand-pull inflation happens when:',
            options: ['Demand for goods exceeds supply', 'Supply exceeds demand', 'Prices fall everywhere', 'Nobody spends money'],
            correctIndex: 0,
            explanation:
              'When demand outpaces supply, sellers can raise prices, creating demand-pull inflation.',
          },
          {
            id: 'inf-i-5',
            prompt: 'Cost-push inflation happens when:',
            options: ['Production costs rise and are passed to prices', 'Prices fall due to competition', 'Demand disappears', 'Only wages fall'],
            correctIndex: 0,
            explanation:
              'Higher input costs (such as oil or wages) lead producers to raise prices, creating cost-push inflation.',
          },
          {
            id: 'inf-i-6',
            prompt: 'Why might keeping all long-term savings in a low-interest account be risky during inflation?',
            options: ['The interest may be lower than inflation, eroding real value', 'The balance doubles automatically', 'The bank closes', 'There is no risk'],
            correctIndex: 0,
            explanation:
              'If interest is below inflation, the money’s purchasing power declines even though the nominal balance grows.',
          },
        ],
      },
      {
        level: 'pro',
        ...LEVEL_TITLES.pro,
        questions: [
          {
            id: 'inf-p-1',
            prompt: 'Which measure best reflects the cost of living for urban households in India?',
            options: ['CPI (Consumer Price Index)', 'Only gold prices', 'Only stock prices', 'The number of ATMs'],
            correctIndex: 0,
            explanation:
              'CPI tracks the price changes of a basket of goods and services typically bought by households.',
          },
          {
            id: 'inf-p-2',
            prompt: 'Inflation-indexed bonds are designed to:',
            options: ['Ignore inflation entirely', 'Adjust returns with inflation to protect purchasing power', 'Guarantee double-digit returns', 'Only pay in foreign currency'],
            correctIndex: 1,
            explanation:
              'These bonds adjust principal or interest with inflation so the investor’s real value is preserved.',
          },
          {
            id: 'inf-p-3',
            prompt: 'Stagflation refers to:',
            options: ['High inflation combined with slow growth and high unemployment', 'Falling prices and fast growth', 'Stable prices only', 'No inflation at all'],
            correctIndex: 0,
            explanation:
              'Stagflation is the difficult combination of rising inflation, weak economic growth, and high unemployment.',
          },
          {
            id: 'inf-p-4',
            prompt: 'To protect long-term goals from inflation, investments should generally:',
            options: ['Earn returns above inflation after taxes', 'Stay only in cash', 'Always chase the highest advertised rate', 'Ignore inflation'],
            correctIndex: 0,
            explanation:
              'Your post-tax returns should outpace inflation so your savings keep their real value.',
          },
          {
            id: 'inf-p-5',
            prompt: 'Hyperinflation is:',
            options: ['Extremely rapid and out-of-control inflation', 'A brief price drop', 'Zero inflation', 'A type of tax'],
            correctIndex: 0,
            explanation:
              'Hyperinflation is extremely rapid inflation that erodes money’s value very quickly and can destabilize an economy.',
          },
          {
            id: 'inf-p-6',
            prompt: 'Why do lenders care about expected inflation when setting interest rates?',
            options: ['They want rates to cover expected inflation and still earn real return', 'Inflation does not matter to lenders', 'They always charge zero', 'They prefer cash only'],
            correctIndex: 0,
            explanation:
              'Lenders set interest rates to compensate for expected inflation and still earn a real return on the money lent.',
          },
        ],
      },
    ],
  },
]

export function getTopic(topicId: TopicId): Topic {
  return TOPICS.find((t) => t.id === topicId) ?? TOPICS[0]
}

export function getTopicLevel(
  topicId: TopicId,
  levelId: LearnLevelId,
): { topic: Topic; level: TopicLevel } {
  const topic = getTopic(topicId)
  const level = topic.levels.find((l) => l.level === levelId) ?? topic.levels[0]
  return { topic, level }
}

export const TOPIC_LEVEL_COUNT = TOPICS.length * 3
