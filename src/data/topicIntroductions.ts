import type { TopicId } from './topics'

export type TopicIntroductionId =
  | 'compound-interest'
  | 'sips-mutual-funds'
  | 'mutual-funds'
  | 'smarter-funds'
  | 'tax-basics'
  | 'risk'
  | 'diversification'
  | 'inflation'

export interface TopicIntroduction {
  id: TopicIntroductionId
  topicId: TopicId
  heading: string
  summary: string
  illustration: string
  readingTime: string
}

export const TOPIC_INTRODUCTIONS: readonly TopicIntroduction[] = [
  {
    id: 'compound-interest',
    topicId: 'compound-interest',
    heading: 'Make Your Money Grow on Its Own',
    summary:
      'Compound interest is the process of earning interest not only on your original investment but also on the interest you have already earned. This creates a snowball effect, allowing your money to grow faster over time. For example, if you invest ₹10,000 and earn 10% annually, you will have ₹11,000 after one year. In the next year, you earn interest on ₹11,000 instead of just ₹10,000. The longer you stay invested, the greater the potential benefit. Time, consistency, and reinvestment are the key ingredients of compounding. It is one of the most powerful concepts in long-term wealth creation.',
    illustration: 'TrendingUp',
    readingTime: '~1 min read',
  },
  {
    id: 'sips-mutual-funds',
    topicId: 'sips-mutual-funds',
    heading: 'Small Investments, Bigger Possibilities',
    summary:
      'A Systematic Investment Plan (SIP) is a method of investing a fixed amount of money regularly in a mutual fund, usually monthly. Instead of investing a large amount at once, you can start with smaller contributions and build your investment over time. SIPs encourage financial discipline and help you invest consistently regardless of market conditions. They also benefit from rupee cost averaging, where you purchase more mutual fund units when prices are low and fewer when prices are high. SIPs do not guarantee profits or protect against market losses. However, they can help investors develop a long-term investment habit and work towards financial goals.',
    illustration: 'Clock',
    readingTime: '~1 min read',
  },
  {
    id: 'mutual-funds',
    topicId: 'sips-mutual-funds',
    heading: 'Let Your Money Work Together',
    summary:
      'A mutual fund is an investment option that collects money from multiple investors and invests it in assets such as stocks, bonds, or money market instruments. A professional fund manager manages the collected money according to the fund\'s investment objective. When you invest in a mutual fund, you receive units representing your share of the fund. Different mutual funds have different objectives, risks, and return potential. Equity funds generally invest in stocks, debt funds invest mainly in fixed-income securities, and hybrid funds combine different asset classes. Mutual funds make investing accessible and offer diversification, but their returns are not guaranteed and their value can fluctuate.',
    illustration: 'Share2',
    readingTime: '~1 min read',
  },
  {
    id: 'smarter-funds',
    topicId: 'smarter-spending',
    heading: 'Choose Investments with Intelligence',
    summary:
      'Smarter fund selection means understanding what you are investing in instead of choosing a mutual fund simply because it has delivered high returns recently. A good investment decision considers your financial goals, investment time horizon, risk tolerance, fund category, expense ratio, and consistency of performance. It is also important to understand the fund manager\'s strategy, portfolio composition, and benchmark performance. Different funds serve different purposes, so the most popular or highest-returning fund is not automatically the right choice. Learning how to compare funds helps you make more informed decisions, avoid unnecessary risks, and select investments that align with your long-term financial objectives.',
    illustration: 'Brain',
    readingTime: '~1 min read',
  },
  {
    id: 'tax-basics',
    topicId: 'tax-basics',
    heading: 'Understand Taxes, Keep More of Your Money',
    summary:
      'Taxes are payments individuals and businesses make to the government to support public services and national development. Understanding basic taxation helps you manage your income, savings, and investments more effectively. In India, income tax depends on factors such as your taxable income, applicable tax regime, deductions, and exemptions. Investments can also have tax implications. For example, capital gains from mutual funds may be taxed differently depending on the type of fund and holding period. Certain investments may offer tax benefits under applicable provisions, subject to eligibility and prevailing laws. Understanding tax basics helps you plan your finances responsibly and avoid unexpected tax liabilities.',
    illustration: 'FileText',
    readingTime: '~1 min read',
  },
  {
    id: 'risk',
    topicId: 'risk-diversification',
    heading: 'Understand What You Could Lose Before You Invest',
    summary:
      'Investment risk refers to the possibility that an investment may lose value or deliver returns different from what you expected. Every investment carries some level of risk, although the type and degree vary. Equity investments can fluctuate significantly due to market conditions, economic changes, and company performance. Debt investments may face interest rate risk and credit risk. Your personal risk tolerance depends on factors such as financial goals, investment duration, income stability, and ability to handle losses. Understanding risk does not mean avoiding every risky investment. It means recognizing potential uncertainties, choosing investments carefully, and making decisions that match your financial situation.',
    illustration: 'AlertTriangle',
    readingTime: '~1 min read',
  },
  {
    id: 'diversification',
    topicId: 'risk-diversification',
    heading: "Don't Put All Your Eggs in One Basket",
    summary:
      'Diversification is an investment strategy that involves spreading your money across different assets, industries, companies, or investment categories instead of putting everything into one place. The main purpose is to reduce the impact of poor performance from any single investment on your overall portfolio. For example, an investor may distribute money across equity funds, debt funds, gold, and other assets. If one investment performs poorly, others may help balance the overall impact. Diversification does not eliminate market risk or guarantee profits, but it can help manage portfolio volatility. A well-diversified portfolio should reflect your financial goals, investment horizon, and risk tolerance.',
    illustration: 'PieChart',
    readingTime: '~1 min read',
  },
  {
    id: 'inflation',
    topicId: 'inflation',
    heading: 'Understand Why Money Loses Its Purchasing Power',
    summary:
      'Inflation refers to the general increase in the prices of goods and services over time. As inflation rises, the purchasing power of money decreases, meaning the same amount of money buys fewer things than before. For example, something that costs ₹100 today may cost ₹110 in the future if prices increase by 10%. Inflation affects everyday expenses, savings, and long-term financial goals. Keeping all your money in an account that earns less than the inflation rate can reduce its real value over time. Understanding inflation helps you make better financial decisions and recognize why long-term financial planning should consider both investment returns and rising living costs.',
    illustration: 'Thermometer',
    readingTime: '~1 min read',
  },
]

export function getTopicIntroduction(
  introductionId: TopicIntroductionId,
): TopicIntroduction {
  return (
    TOPIC_INTRODUCTIONS.find((t) => t.id === introductionId) ?? TOPIC_INTRODUCTIONS[0]
  )
}
