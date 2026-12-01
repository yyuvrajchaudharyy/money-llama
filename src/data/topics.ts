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
  promptHi: string
  options: readonly [string, string, string, string]
  optionsHi: readonly [string, string, string, string]
  correctIndex: number
  explanation: string
  explanationHi: string
}

export interface TopicLevel {
  level: LearnLevelId
  title: string
  titleHi: string
  subtitle: string
  subtitleHi: string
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
        titleHi: 'शुरुआती',
        subtitleHi: 'मुख्य अवधारणा सरल शब्दों में',
        questions: [
          {
            id: 'ci-b-1',
            prompt: 'What does compound interest mean in simple terms?',
            promptHi: 'सरल शब्दों में चक्रवर्ती ब्याज का क्या अर्थ है?',
            options: [
              'Interest paid only once at the end',
              'Interest earned on both the original money and earlier interest',
              'A fixed discount on loans',
              'A type of bank fee',
            ],
            optionsHi: [
              'के अंत में केवल एक बार ब्याज भुगतान',
              'मूल पैसे और पहले के ब्याज दोनों पर कमाया गया ब्याज',
              'ऋण पर एक निश्चित छूट',
              'बैंक शुल्क का एक प्रकार',
            ],
            correctIndex: 1,
            explanation:
              'Compound interest is interest calculated on the original principal plus all interest already earned, so your money grows faster over time.',
            explanationHi:
              'चक्रवर्ती ब्याज मूलधन और पहले से अर्जित सभी ब्याज पर गणना किया गया ब्याज है, जिससे आपका पैसा समय के साथ तेजी से बढ़ता है।',
          },
          {
            id: 'ci-b-2',
            prompt: 'If you save ₹1,000 and earn 10% interest in year one, what earns interest in year two under compounding?',
            promptHi: 'यदि आप ₹1,000 बचाते हैं और पहले वर्ष में 10% ब्याज कमाते हैं, तो चक्रवर्धन के तहत दूसरे वर्ष में ब्याज किस पर कमाया जाता है?',
            options: ['Only the original ₹1,000', '₹1,000 plus the year-one interest', 'Only the year-one interest', 'Nothing until year three'],
            optionsHi: ['केवल मूल ₹1,000', '₹1,000 प्लस पहले वर्ष का ब्याज', 'केवल पहले वर्ष का ब्याज', 'तीसरे वर्ष तक कुछ नहीं'],
            correctIndex: 1,
            explanation:
              'With compounding, year two interest applies to ₹1,100 (the original ₹1,000 plus the ₹100 earned in year one), not just ₹1,000.',
            explanationHi:
              'चक्रवर्धन के साथ, दूसरे वर्ष का ब्याज ₹1,100 पर लागू होता है (मूल ₹1,000 प्लस पहले वर्ष में कमाए गए ₹100), न कि केवल ₹1,000 पर।',
          },
          {
            id: 'ci-b-3',
            prompt: 'What happens to compound interest if you leave the money untouched for longer?',
            promptHi: 'यदि आप लंबे समय तक पैसे को अनछुआ छोड़ देते हैं तो चक्रवर्ती ब्याज का क्या होता है?',
            options: ['It stays the same every year', 'It grows faster over time', 'It disappears after five years', 'It becomes simple interest'],
            optionsHi: ['यह हर वर्ष समान रहता है', 'यह समय के साथ तेजी से बढ़ता है', 'यह पांच साल बाद गायब हो जाता है', 'यह साधारण ब्याज बन जाता है'],
            correctIndex: 1,
            explanation:
              'The longer money compounds, the more interest earns interest, so growth accelerates the longer you stay invested.',
            explanationHi:
              'पैसा जितने अधिक समय तक चक्रवर्धित होता है, उतना ही अधिक ब्याज ब्याज कमाता है, इसलिए आप जितने अधिक समय तक निवेशित रहते हैं, वृद्धि उतनी ही तेज होती है।',
          },
          {
            id: 'ci-b-4',
            prompt: 'Which of these benefits most from compound interest?',
            promptHi: 'इनमें से किसे चक्रवर्ती ब्याज से सबसे अधिक लाभ होता है?',
            options: ['Money kept as cash at home', 'Money left invested for many years', 'Money spent immediately', 'Money borrowed for shopping'],
            optionsHi: ['घर पर नकद के रूप में रखा गया पैसा', 'कई वर्षों तक निवेश के रूप में छोड़ा गया पैसा', 'तुरंत खर्च किया गया पैसा', 'खरीदारी के लिए उधार लिया गया पैसा'],
            correctIndex: 1,
            explanation:
              'Compound interest needs time and an invested balance. Money left untouched for years benefits the most.',
            explanationHi:
              'चक्रवर्ती ब्याज को समय और एक निवेशित शेष राशि की आवश्यकता होती है। वर्षों तक अनछुआ छोड़ा गया पैसा सबसे अधिक लाभान्वित होता है।',
          },
          {
            id: 'ci-b-5',
            prompt: 'What is the opposite of compound interest in everyday saving?',
            promptHi: 'रोज़ाना की बचत में चक्रवर्ती ब्याज का विपरीत क्या है?',
            options: ['Earning interest on interest', 'Simple interest on only the original amount', 'Paying a bank fee', 'Withdrawing money daily'],
            optionsHi: ['ब्याज पर ब्याज कमाना', 'केवल मूल राशि पर साधारण ब्याज', 'बैंक शुल्क का भुगतान करना', 'रोज़ाना पैसे निकालना'],
            correctIndex: 1,
            explanation:
              'Simple interest pays only on the original principal, while compound interest pays on principal plus accumulated interest.',
            explanationHi:
              'साधारण ब्याज केवल मूलधन पर भुगतान करता है, जबकि चक्रवर्ती ब्याज मूलधन के साथ संचित ब्याज पर भुगतान करता है।',
          },
          {
            id: 'ci-b-6',
            prompt: 'Why is it better to start saving early rather than later?',
            promptHi: 'बचत जल्दी शुरू करना देर से शुरू करने से बेहतर क्यों है?',
            options: ['Banks pay more to young people', 'More time for interest to compound', 'Early savers pay less tax', 'There is no difference'],
            optionsHi: ['बैंक युवाओं को अधिक भुगतान करते हैं', 'ब्याज के चक्रवर्धन के लिए अधिक समय', 'शुरुआती बचतकर्ता कम कर चुकाते हैं', 'कोई अंतर नहीं है'],
            correctIndex: 1,
            explanation:
              'Starting early gives compound interest more time to work, so even small regular savings can grow into a large sum.',
            explanationHi:
              'जल्दी शुरू करने से चक्रवर्ती ब्याज को काम करने के लिए अधिक समय मिलता है, इसलिए छोटी नियमित बचत भी एक बड़ी राशि में बदल सकती है।',
          },
        ],
      },
      {
        level: 'intermediate',
        ...LEVEL_TITLES.intermediate,
        titleHi: 'मध्यम',
        subtitleHi: 'यह व्यवहार में कैसे काम करता है',
        questions: [
          {
            id: 'ci-i-1',
            prompt: 'You invest ₹10,000 at 8% annual compound interest. Roughly how much will it be worth after 10 years if you make no withdrawals?',
            promptHi: 'आप 8% वार्षिक चक्रवर्ती ब्याज पर ₹10,000 का निवेश करते हैं। यदि कोई निकासी नहीं की जाती है तो 10 साल बाद इसका मूल्य लगभग कितना होगा?',
            options: ['₹18,000', '₹21,589', '₹10,800', '₹8,000'],
            optionsHi: ['₹18,000', '₹21,589', '₹10,800', '₹8,000'],
            correctIndex: 1,
            explanation:
              '₹10,000 × (1.08)^10 ≈ ₹21,589. Compounding over 10 years more than doubles the money without adding anything new.',
            explanationHi:
              '₹10,000 × (1.08)^10 ≈ ₹21,589. 10 वर्षों तक चक्रवर्धन बिना कुछ नए जोड़े पैसे को दोगुने से अधिक कर देता है।',
          },
          {
            id: 'ci-i-2',
            prompt: 'Which frequency usually makes compound interest grow fastest, assuming the same annual rate?',
            promptHi: 'मान लीजिए समान वार्षिक दर है, तो किस आवृत्ति से चक्रवर्ती ब्याज आमतौर पर सबसे तेज़ी से बढ़ता है?',
            options: ['Compounded once a year', 'Compounded monthly', 'Compounded only at maturity', 'Simple interest yearly'],
            optionsHi: ['वर्ष में एक बार चक्रवर्धित', 'मासिक रूप से चक्रवर्धित', 'केवल परिपक्वता पर चक्रवर्धित', 'वार्षिक साधारण ब्याज'],
            correctIndex: 1,
            explanation:
              'More frequent compounding means interest starts earning interest sooner, so monthly compounding typically beats annual compounding.',
            explanationHi:
              'अधिक बार चक्रवर्धन का अर्थ है कि ब्याज जल्द ही ब्याज कमाना शुरू कर देता है, इसलिए मासिक चक्रवर्धन आमतौर पर वार्षिक चक्रवर्धन को मात देता है।',
          },
          {
            id: 'ci-i-3',
            prompt: 'What does the "rule of 72" help you estimate?',
            promptHi: "‘72 का नियम’ आपको क्या अनुमान लगाने में मदद करता है?",
            options: ['The exact tax on interest', 'How many years it takes money to double at a given rate', 'The best mutual fund to pick', 'Your monthly EMI'],
            optionsHi: ['ब्याज पर सटीक कर', 'किसी दी गई दर पर पैसे को दोगुना होने में कितने वर्ष लगते हैं', 'चुनने के लिए सर्वश्रेष्ठ म्यूचुअल फंड', 'आपकी मासिक EMI'],
            correctIndex: 1,
            explanation:
              'Divide 72 by the annual interest rate to estimate the years needed for money to double. At 8%, money doubles in about 9 years.',
            explanationHi:
              'पैसे को दोगुना होने में लगने वाले वर्षों का अनुमान लगाने के लिए 72 को वार्षिक ब्याज दर से विभाजित करें। 8% पर, पैसे को दोगुना होने में लगभग 9 वर्ष लगते हैं।',
          },
          {
            id: 'ci-i-4',
            prompt: 'If you withdraw your interest every year instead of reinvesting it, what happens to compounding?',
            promptHi: 'यदि आप हर साल अपना ब्याज निकालते हैं बजाय इसे पुनर्निवेश करने के, तो चक्रवर्धन का क्या होता है?',
            options: ['It becomes stronger', 'Compounding is weakened or stops', 'The rate increases automatically', 'It has no effect'],
            optionsHi: ['यह मजबूत हो जाता है', 'चक्रवर्धन कमजोर हो जाता है या रुक जाता है', 'दर स्वचालित रूप से बढ़ जाती है', 'इसका कोई प्रभाव नहीं पड़ता'],
            correctIndex: 1,
            explanation:
              'Compounding needs interest to stay invested so it can earn more interest. Withdrawing it breaks the cycle.',
            explanationHi:
              'चक्रवर्धन को ब्याज के निवेशित रहने की आवश्यकता होती है ताकि वह और ब्याज कमा सके। इसे निकालने से चक्र टूट जाता है।',
          },
          {
            id: 'ci-i-5',
            prompt: 'Two people invest the same monthly amount. One starts at age 25, the other at 35. Who likely has more at age 60, all else equal?',
            promptHi: 'दो लोग समान मासिक राशि का निवेश करते हैं। एक 25 वर्ष की आयु में शुरू करता है, दूसरा 35 वर्ष की आयु में। अन्य सभी समान होने पर, 60 वर्ष की आयु में किसके पास अधिक होगा?',
            options: ['The person who started at 35', 'The person who started at 25', 'They have the same amount', 'Cannot be determined'],
            optionsHi: ['जिसने 35 वर्ष की आयु में शुरू किया', 'जिसने 25 वर्ष की आयु में शुरू किया', 'उनके पास समान राशि है', 'निर्धारित नहीं किया जा सकता'],
            correctIndex: 1,
            explanation:
              'The person who started at 25 gets ten extra years of compounding, which usually outweighs contributing the same amount for fewer years.',
            explanationHi:
              'जिसने 25 वर्ष की आयु में शुरू किया, उसे चक्रवर्धन के दस अतिरिक्त वर्ष मिलते हैं, जो आमतौर पर कम वर्षों के लिए समान राशि योगदान करने से अधिक होता है।',
          },
          {
            id: 'ci-i-6',
            prompt: 'Compound interest can work against you when:',
            promptHi: 'चक्रवर्ती ब्याज आपके खिलाफ कब काम कर सकता है:',
            options: ['You save regularly in a bank', 'You carry a high-interest loan balance', 'You invest in a fixed deposit', 'You hold cash in a locker'],
            optionsHi: ['आप बैंक में नियमित रूप से बचत करते हैं', 'आप उच्च ब्याज ऋण शेष रखते हैं', 'आप फिक्स्ड डिपॉजिट में निवेश करते हैं', 'आप लॉकर में नकद रखते हैं'],
            correctIndex: 1,
            explanation:
              'Just as investments compound, unpaid loan interest compounds too, making debt grow faster the longer it stays unpaid.',
            explanationHi:
              'जिस प्रकार निवेश चक्रवर्धित होते हैं, उसी प्रकार बकाया ऋण ब्याज भी चक्रवर्धित होता है, जिससे कर्ज जितना अधिक समय तक बकाया रहता है, उतना ही तेजी से बढ़ता है।',
          },
        ],
      },
      {
        level: 'pro',
        ...LEVEL_TITLES.pro,
        titleHi: 'प्रो',
        subtitleHi: 'बारीकियां, व्यापार-बंद और रणनीति',
        questions: [
          {
            id: 'ci-p-1',
            prompt: 'Which factor has the biggest impact on the final value of a compounding investment?',
            promptHi: 'एक चक्रवर्धित निवेश के अंतिम मूल्य पर सबसे बड़ा प्रभाव किस कारक का होता है?',
            options: ['The brand of the bank', 'The time horizon and consistency', 'The color of the passbook', 'The day of the month you deposit'],
            optionsHi: ['बैंक का ब्रांड', 'समय क्षितिज और निरंतरता', 'पासबुक का रंग', 'जिस दिन आप जमा करते हैं'],
            correctIndex: 1,
            explanation:
              'Time and consistency drive compounding more than small differences in institution or deposit timing. Longer horizons create exponential growth.',
            explanationHi:
              'समय और निरंतरता संस्थान या जमा समय में छोटे अंतरों की तुलना में चक्रवर्धन को अधिक चलाते हैं। लंबे क्षितिज घातीय वृद्धि बनाते हैं।',
          },
          {
            id: 'ci-p-2',
            prompt: 'Inflation reduces the real value of compounded returns. What should an investor focus on?',
            promptHi: 'मुद्रास्फीति चक्रवर्धित रिटर्न के वास्तविक मूल्य को कम करती है। एक निवेशक को किस पर ध्यान केंद्रित करना चाहिए?',
            options: ['Only the advertised nominal rate', 'The real (inflation-adjusted) return', 'The shortest possible tenure', 'Avoiding all interest'],
            optionsHi: ['केवल विज्ञापित नाममात्र दर', 'वास्तविक (मुद्रास्फीति-समायोजित) रिटर्न', 'सबसे छोटी संभव अवधि', 'सभी ब्याज से बचना'],
            correctIndex: 1,
            explanation:
              'Nominal returns can be misleading. The real return after inflation tells you how much purchasing power your money actually gains.',
            explanationHi:
              'नाममात्र रिटर्न भ्रामक हो सकते हैं। मुद्रास्फीति के बाद वास्तविक रिटर्न बताता है कि आपके पैसे की क्रय शक्ति वास्तव में कितनी बढ़ती है।',
          },
          {
            id: 'ci-p-3',
            prompt: 'You have ₹1 lakh. Option A earns 7% compounded annually. Option B earns 6.8% compounded monthly. Which generally yields more after several years?',
            promptHi: 'आपके पास ₹1 लाख है। विकल्प A पर 7% वार्षिक रूप से चक्रवर्धित ब्याज मिलता है। विकल्प B पर 6.8% मासिक रूप से चक्रवर्धित ब्याज मिलता है। कई वर्षों बाद कौन अधिक उपज देता है?',
            options: ['Option A always', 'Option B usually, due to more frequent compounding', 'They are identical', 'Neither earns anything'],
            optionsHi: ['विकल्प A हमेशा', 'विकल्प B आमतौर पर, अधिक बार चक्रवर्धन के कारण', 'वे समान हैं', 'दोनों में से कोई कुछ नहीं कमाता'],
            correctIndex: 1,
            explanation:
              'More frequent compounding can offset a slightly lower nominal rate. Monthly compounding at 6.8% often edges out annual compounding at 7% over time.',
            explanationHi:
              'अधिक बार चक्रवर्धन थोड़ी कम नाममात्र दर की भरपाई कर सकता है। समय के साथ 6.8% पर मासिक चक्रवर्धन अक्सर 7% पर वार्षिक चक्रवर्धन को मात देता है।',
          },
          {
            id: 'ci-p-4',
            prompt: 'What is a downside of compound interest for a borrower who only pays the minimum on a credit card?',
            promptHi: 'एक क्रेडिट कार्ड पर केवल न्यूनतम भुगतान करने वाले उधारकर्ता के लिए चक्रवर्ती ब्याज का नुकसान क्या है?',
            options: ['The balance can grow even with regular payments', 'The bank pays the borrower', 'The interest rate resets to zero', 'The debt disappears'],
            optionsHi: ['नियमित भुगतान के साथ भी शेष राशि बढ़ सकती है', 'बैंक उधारकर्ता को भुगतान करता है', 'ब्याज दर शून्य पर रीसेट हो जाती है', 'कर्ज गायब हो जाता है'],
            correctIndex: 1,
            explanation:
              'Minimum payments may cover less than the accrued interest, so unpaid interest compounds and the balance can keep rising.',
            explanationHi:
              'न्यूनतम भुगतान अर्जित ब्याज से कम को कवर कर सकता है, इसलिए बकाया ब्याज चक्रवर्धित होता है और शेष राशि बढ़ती रह सकती है।',
          },
          {
            id: 'ci-p-5',
            prompt: 'Why do financial planners often say "time in the market beats timing the market" in the context of compounding?',
            promptHi: 'चक्रवर्धन के संदर्भ में वित्तीय योजनाकार अक्सर क्यों कहते हैं "बाजार में समय, बाजार के समय को मात देता है"?',
            options: ['Missing a few good periods sharply cuts compounded gains', 'Timing always works better', 'Cash earns the most compound interest', 'It is irrelevant'],
            optionsHi: ['कुछ अच्छी अवधियों को चूकने से चक्रवर्धित लाभ तेजी से कम हो जाता है', 'टाइमिंग हमेशा बेहतर काम करती है', 'नकद सबसे अधिक चक्रवर्ती ब्याज कमाता है', 'यह अप्रासंगिक है'],
            correctIndex: 1,
            explanation:
              'Compounding gains depend on staying invested through cycles. Missing key growth periods can significantly reduce final wealth.',
            explanationHi:
              'चक्रवर्धित लाभ चक्रों के माध्यम से निवेशित रहने पर निर्भर करते हैं। प्रमुख वृद्धि अवधियों को चूकने से अंतिम धन में महत्वपूर्ण कमी आ सकती है।',
          },
          {
            id: 'ci-p-6',
            prompt: 'If you begin investing ₹5,000 monthly at age 20 versus age 30, both earning 8% compounded annually until 60, the age-20 starter typically ends with:',
            promptHi: 'यदि आप 20 वर्ष की आयु में बनाम 30 वर्ष की आयु में ₹5,000 मासिक निवेश शुरू करते हैं, दोनों 8% वार्षिक चक्रवर्धित ब्याज कमाते हैं 60 वर्ष की आयु तक, तो 20 वर्ष का शुरुआत करने वाला आमतौर पर किसके साथ समाप्त होता है:',
            options: ['About the same amount', 'Substantially more due to extra compounding years', 'Less because they contributed longer', 'Exactly double'],
            optionsHi: ['लगभग समान राशि', 'अतिरिक्त चक्रवर्धन वर्षों के कारण काफी अधिक', 'कम क्योंकि उन्होंने अधिक समय तक योगदान दिया', 'बिल्कुल दोगुना'],
            correctIndex: 1,
            explanation:
              'The extra decade of compounding produces disproportionately larger growth, often far more than just the additional contributions.',
            explanationHi:
              'चक्रवर्धन का अतिरिक्त दशक असमान रूप से बड़ी वृद्धि पैदा करता है, जो अक्सर केवल अतिरिक्त योगदान से कहीं अधिक होता है।',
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
        titleHi: 'शुरुआती',
        subtitleHi: 'मुख्य अवधारणा सरल शब्दों में',
        questions: [
          {
            id: 'sip-b-1',
            prompt: 'What is a Systematic Investment Plan (SIP)?',
            promptHi: 'व्यवस्थित निवेश योजना (एसआईपी) क्या है?',
            options: [
              'A one-time large deposit in a bank',
              'Investing a fixed amount at regular intervals in a mutual fund',
              'A loan scheme for buying gold',
              'A savings account with a lock-in',
            ],
            optionsHi: [
              'बैंक में एकमुश्त बड़ी राशि जमा करना',
          'म्यूचुअल फंड में नियमित अंतराल पर एक निश्चित राशि का निवेश करना',
          'सोनाखरीदने की एक ऋण योजना',
          'लॉक-इन वाला एक बचत खाता',
            ],
            correctIndex: 1,
            explanation:
              'A SIP lets you invest a fixed sum regularly (for example monthly) into a mutual fund, building investments gradually.',
            explanationHi:
              'एक एसआईपी आपको म्यूचुअल फंड में नियमित रूप से एक निश्चित राशि (उदाहरण के लिए मासिक) निवेश करने देती है, धीरे-धीरे निवेश बनाती है।',
          },
          {
            id: 'sip-b-2',
            prompt: 'What is a mutual fund?',
            promptHi: 'म्यूचुअल फंड क्या है?',
            options: [
              'A single company stock',
              'A pool of money from many investors managed by a professional',
              'A government bond only',
              'A fixed deposit in post office',
            ],
            optionsHi: [
              'एक एकल कंपनी का शेयर',
          'कई निवेशकों से धन का एक समूह जिसे एक पेशेवर द्वारा प्रबंधित किया जाता है',
          'केवल एक सरकारी बॉन्ड',
          'डाकघर में एक निश्चित जमा',
            ],
            correctIndex: 1,
            explanation:
              'A mutual fund collects money from many investors and invests it in stocks, bonds, or other assets under a professional fund manager.',
            explanationHi:
              'एक म्यूचुअल फंड कई निवेशकों से धन एकत्र करता है और इसे शेयरों, बॉन्ड या अन्य परिसंपत्तियों में एक पेशेवर फंड प्रबंधक के तहत निवेश करता है।',
          },
          {
            id: 'sip-b-3',
            prompt: 'Which of these is a common benefit of SIPs?',
            promptHi: 'इनमें से एसआईपी का एक सामान्य लाभ कौन सा है?',
            options: [
              'You must time the market perfectly',
              'You invest small amounts regularly without timing the market',
              'Only large lump sums are accepted',
              'Returns are guaranteed',
            ],
            optionsHi: [
              'आपको बाजार को पूरी तरह से समय देना होगा',
          'आप बाजार का समय लिए बिना नियमित रूप से छोटी राशि निवेश करते हैं',
          'केवल बड़ी एकमुश्त राशियां स्वीकार की जाती हैं',
          'रिटर्न की गारंटी है',
            ],
            correctIndex: 1,
            explanation:
              'SPIs remove the need to time the market because you invest fixed amounts regularly regardless of market level.',
            explanationHi:
              'एसआईपी बाजार का समय देने की आवश्यकता को समाप्त करती है क्योंकि आप बाजार के स्तर की परवाह किए बिना नियमित रूप से निश्चित राशि निवेश करते हैं।',
          },
          {
            id: 'sip-b-4',
            prompt: 'Can you start a SIP with a small amount?',
            promptHi: 'क्या आप एक छोटी राशि से एसआईपी शुरू कर सकते हैं?',
            options: [
              'No, only lakhs are accepted',
              'Yes, many funds allow small monthly amounts',
              'Only in multiples of ₹1 lakh',
              'Only once a year',
            ],
            optionsHi: [
              'नहीं, केवल लाख स्वीकार किए जाते हैं',
          'हां, कई फंड छोटी मासिक राशि की अनुमति देते हैं',
          'केवल ₹1 लाख के गुणकों में',
          'वर्ष में केवल एक बार',
            ],
            correctIndex: 1,
            explanation:
              'Many mutual funds allow SIPs starting from modest monthly amounts, making them accessible to beginners.',
            explanationHi:
              'कई म्यूचुअल फंड मामूली मासिक राशि से एसआईपी शुरू करने की अनुमति देते हैं, जिससे वे शुरुआती लोगों के लिए सुलभ हो जाते हैं।',
          },
          {
            id: 'sip-b-5',
            prompt: 'Who manages the investments inside a mutual fund?',
            promptHi: 'म्यूचुअल फंड के अंदर निवेश का प्रबंधन कौन करता है?',
            options: [
              'The account holder daily',
              'A professional fund manager',
              'The stock exchange automatically',
              'A group of friends',
            ],
            optionsHi: [
              'खाता धारक दैनिक रूप से',
          'एक पेशेवर फंड प्रबंधक',
          'स्टॉक एक्सचेंज स्वचालित रूप से',
          'दोस्तों का एक समूह',
            ],
            correctIndex: 1,
            explanation:
              'A professional fund manager decides where the pooled money is invested based on the fund’s objective.',
            explanationHi:
              'एक पेशेवर फंड प्रबंधक तय करता है कि फंड के उद्देश्य के आधार पर एकत्रित धन कहां निवेश किया जाए।',
          },
          {
            id: 'sip-b-6',
            prompt: 'What happens if you miss one monthly SIP instalment?',
            promptHi: 'यदि आप एक मासिक एसआईपी किश्त चूक जाते हैं तो क्या होता है?',
            options: [
              'The entire investment is lost',
              'That instalment is skipped; future instalments continue unless you stop',
              'You are fined heavily',
              'The fund closes',
            ],
            optionsHi: [
              'पूरा निवेश खो जाता है',
          'वह किश्त छोड़ दी जाती है; भविष्य की किश्तें जारी रहती हैं जब तक कि आप रोक नहीं देते',
          'आप पर भारी जुर्माना लगाया जाता है',
          'फंड बंद हो जाता है',
            ],
            correctIndex: 1,
            explanation:
              'Missing one instalment typically just skips that month; your existing investment stays intact and future instalments can continue.',
            explanationHi:
              'एक किश्त चूकने से आमतौर पर केवल वह महीना छोड़ दिया जाता है; आपका मौजूदा निवेश बरकरार रहता है और भविष्य की किश्तें जारी रह सकती हैं।',
          },
        ],
      },
      {
        level: 'intermediate',
        ...LEVEL_TITLES.intermediate,
        titleHi: 'मध्यम',
        subtitleHi: 'यह व्यवहार में कैसे काम करता है',
        questions: [
          {
            id: 'sip-i-1',
            prompt: 'What is rupee cost averaging in SIPs?',
            promptHi: 'एसआईपी में रुपया लागत औसत क्या है?',
            options: [
              'Buying more units when prices are low and fewer when prices are high',
              'Always buying the same number of units',
              'Selling all units at once',
              'Investing only when markets fall',
            ],
            optionsHi: [
              'कीमतें कम होने पर अधिक इकाइयां खरीदना और कीमतें अधिक होने पर कम खरीदना',
          'हमेशा समान संख्या में इकाइयां खरीदना',
          'सभी इकाइयां एक साथ बेचना',
          'केवल बाजार गिरने पर निवेश करना',
            ],
            correctIndex: 0,
            explanation:
              'A fixed SIP amount buys more units when the NAV is low and fewer when it is high, lowering the average cost per unit over time.',
            explanationHi:
              'एक निश्चित एसआईपी राशि NAV कम होने पर अधिक इकाइयां खरीदती है और NAV अधिक होने पर कम इकाइयां खरीदती है, समय के साथ प्रति इकाई औसत लागत को कम करती है।',
          },
          {
            id: 'sip-i-2',
            prompt: 'NAV in a mutual fund stands for:',
            promptHi: 'म्यूचुअल फंड में NAV का क्या अर्थ है?',
            options: [
              'Net Asset Value',
              'National Average Yield',
              'New Annual Venture',
              'Non-traded Asset Volume',
            ],
            optionsHi: [
              'शुद्ध परिसंपत्ति मूल्य',
          'राष्ट्रीय औसत उपज',
          'नया वार्षिक उद्यम',
          'गैर-व्यापारिक परिसंपत्ति मात्रा',
            ],
            correctIndex: 0,
            explanation:
              'NAV is the per-unit market value of a mutual fund’s assets minus liabilities, used to buy and sell units.',
            explanationHi:
              'NAV एक म्यूचुअल फंड की परिसंपत्तियों का प्रति-इकाई बाजार मूल्य है जिसमें देनदारियां घटाई जाती हैं, इसका उपयोग इकाइयां खरीदने और बेचने के लिए किया जाता है।',
          },
          {
            id: 'sip-i-3',
            prompt: 'An equity mutual fund primarily invests in:',
            promptHi: 'एक इक्विटी म्यूचुअल फंड मुख्य रूप से किसमें निवेश करता है:',
            options: [
              'Government treasury bills only',
              'Shares of companies',
              'Fixed deposits only',
              'Physical gold only',
            ],
            optionsHi: [
              'केवल सरकारी ट्रेजरी बिल',
          'कंपनियों के शेयर',
          'केवल निश्चित जमा',
          'केवल भौतिक सोना',
            ],
            correctIndex: 1,
            explanation:
              'Equity mutual funds invest mainly in company shares, aiming for long-term growth with higher risk than debt funds.',
            explanationHi:
              'इक्विटी म्यूचुअल फंड मुख्य रूप से कंपनी के शेयरों में निवेश करते हैं, ऋण फंडों की तुलना में उच्च जोखिम के साथ दीर्घकालिक वृद्धि का लक्ष्य रखते हैं।',
          },
          {
            id: 'sip-i-4',
            prompt: 'What is an exit load?',
            promptHi: 'एग्जिट लोड क्या है?',
            options: [
              'A fee for entering a fund',
              'A charge when you redeem units within a specified period',
              'A tax on profits only',
              'A monthly management charge',
            ],
            optionsHi: [
              'एक फंड में प्रवेश करने के लिए शुल्क',
          'एक निर्दिष्ट अवधि के भीतर इकाइयां भुनाने पर एक शुल्क',
          'केवल मुनाफे पर कर',
          'मासिक प्रबंधन शुल्क',
            ],
            correctIndex: 1,
            explanation:
              'An exit load is a fee charged by some funds if you withdraw your money before a set period, discouraging short-term exits.',
            explanationHi:
              'एक एग्जिट लोड कुछ फंडों द्वारा लगाया जाने वाला शुल्क है यदि आप एक निर्धारित अवधि से पहले अपना पैसा निकालते हैं, जो अल्पकालिक निकास को निरुत्साहित करता है।',
          },
          {
            id: 'sip-i-5',
            prompt: 'Which SIP type increases the instalment amount periodically?',
            promptHi: 'किस प्रकार का एसआईपी समय-समय पर किश्त राशि बढ़ाता है?',
            options: [
              'Top-up SIP',
              'One-time SIP',
              'Zero SIP',
              'Fixed SIP only',
            ],
            optionsHi: [
              'टॉप-अप एसआईपी',
          'वन-टाइम एसआईपी',
          'ज़ीरो एसआईपी',
          'केवल निश्चित एसआईपी',
            ],
            correctIndex: 0,
            explanation:
              'A top-up SIP lets you raise the instalment amount at fixed intervals, for example annually, as your income grows.',
            explanationHi:
              'एक टॉप-अप एसआईपी आपको अपनी आय बढ़ने के साथ निश्चित अंतराल पर, उदाहरण के लिए वार्षिक, किश्त राशि बढ़ाने देता है।',
          },
          {
            id: 'sip-i-6',
            prompt: 'What is the key difference between a mutual fund and a fixed deposit?',
            promptHi: 'एक म्यूचुअल फंड और एक निश्चित जमा के बीच मुख्य अंतर क्या है?',
            options: [
              'Mutual funds are riskier and returns are market-linked; FDs offer fixed, guaranteed interest',
              'Mutual funds always give higher returns',
              'FDs invest in shares',
              'There is no difference',
            ],
            optionsHi: [
              'म्यूचुअल फंड अधिक जोखिम भरे होते हैं और रिटर्न बाजार से जुड़े होते हैं; एफडी निश्चित, गारंटीकृत ब्याज प्रदान करते हैं',
          'म्यूचुअल फंड हमेशा उच्च रिटर्न देते हैं',
          'एफडी शेयरों में निवेश करते हैं',
          'कोई अंतर नहीं है',
            ],
            correctIndex: 0,
            explanation:
              'Mutual fund returns depend on market performance and carry risk, while fixed deposits offer a fixed, typically guaranteed interest rate.',
            explanationHi:
              'म्यूचुअल फंड रिटर्न बाजार प्रदर्शन पर निर्भर करते हैं और जोखिम उठाते हैं, जबकि निश्चित जमा एक निश्चित, आमतौर पर गारंटीकृत ब्याज दर प्रदान करते हैं।',
          },
        ],
      },
      {
        level: 'pro',
        ...LEVEL_TITLES.pro,
        titleHi: 'प्रो',
        subtitleHi: 'बारीकियां, व्यापार-बंद और रणनीति',
        questions: [
          {
            id: 'sip-p-1',
            prompt: 'Which mutual fund category generally carries the highest risk and potential return?',
            promptHi: 'कौन सी म्यूचुअल फंड श्रेणी आमतौर पर उच्चतम जोखिम और संभावित रिटर्न ले जाती है?',
            options: [
              'Overnight funds',
              'Small-cap equity funds',
              'Liquid funds',
              'Government securities funds',
            ],
            optionsHi: [
              'ओवरनाइट फंड',
          'स्मॉल-कैप इक्विटी फंड',
          'लिक्विड फंड',
          'सरकारी प्रतिभूति फंड',
            ],
            correctIndex: 1,
            explanation:
              'Small-cap equity funds invest in smaller companies and tend to be more volatile, with higher risk and higher return potential.',
            explanationHi:
              'स्मॉल-कैप इक्विटी फंड छोटी कंपनियों में निवेश करते हैं और अधिक अस्थिर होते हैं, जिनमें उच्च जोखिम और उच्च रिटर्न क्षमता होती है।',
          },
          {
            id: 'sip-p-2',
            prompt: 'What is the expense ratio of a mutual fund?',
            promptHi: 'म्यूचुअल फंड का व्यय अनुपात क्या है?',
            options: [
              'The tax on dividends',
              'The annual fee charged by the fund for management, expressed as a percentage of assets',
              'The entry charge for new investors',
              'The exit penalty',
            ],
            optionsHi: [
              'डिविडेंड पर कर',
          'फंड द्वारा प्रबंधन के लिए लगाया जाने वाला वार्षिक शुल्क, परिसंपत्तियों के प्रतिशत के रूप में व्यक्त',
          'नए निवेशकों के लिए प्रवेश शुल्क',
          'निकास दंड',
            ],
            correctIndex: 1,
            explanation:
              'The expense ratio is the annual cost of running the fund, deducted from assets; lower ratios leave more returns for investors.',
            explanationHi:
              'व्यय अनुपात फंड चलाने की वार्षिक लागत है, जो परिसंपत्तियों से काट ली जाती है; कम अनुपात निवेशकों के लिए अधिक रिटर्न छोड़ता है।',
          },
          {
            id: 'sip-p-3',
            prompt: 'SIPs are most effective when continued:',
            promptHi: 'एसआईपी सबसे अधिक प्रभावी तब होते हैं जब जारी रखे जाते हैं:',
            options: [
              'Only during market rallies',
              'Through market ups and downs over the long term',
              'For a single month',
              'Only when NAV is at its peak',
            ],
            optionsHi: [
              'केवल बाजार रैलियों के दौरान',
          'दीर्घकालिक रूप से बाजार के उतार-चढ़ाव के माध्यम से',
          'एक महीने के लिए',
          'केवल जब NAV अपने चरम पर हो',
            ],
            correctIndex: 1,
            explanation:
              'Continuing SIPs through market cycles lets rupee cost averaging work and avoids the risk of stopping at the wrong time.',
            explanationHi:
              'बाजार चक्रों के माध्यम से एसआईपी जारी रखने से रुपया लागत औसत काम करता है और गलत समय पर रोकने के जोखिम से बचा जाता है।',
          },
          {
            id: 'sip-p-4',
            prompt: 'A debt mutual fund mainly invests in:',
            promptHi: 'एक ऋण म्यूचुअल फंड मुख्य रूप से किसमें निवेश करता है:',
            options: [
              'Company equity shares',
              'Fixed-income instruments like bonds and treasury bills',
              'Real estate directly',
              'Cryptocurrency',
            ],
            optionsHi: [
              'कंपनी के इक्विटी शेयर',
          'बॉन्ड और ट्रेजरी बिल जैसे निश्चित-आय वाले उपकरण',
          'सीधे रियल एस्टेट में',
          'क्रिप्टोकरेंसी में',
            ],
            correctIndex: 1,
            explanation:
              'Debt mutual funds invest in fixed-income instruments such as government and corporate bonds, generally with lower risk than equity funds.',
            explanationHi:
              'ऋण म्यूचुअल फंड निश्चित-आय वाले उपकरणों जैसे सरकारी और कॉर्पोरेट बॉन्ड में निवेश करते हैं, आमतौर पर इक्विटी फंडों की तुलना में कम जोखिम के साथ।',
          },
          {
            id: 'sip-p-5',
            prompt: 'What does "direct plan" mean in mutual funds?',
            promptHi: 'म्यूचुअल फंड में "डायरेक्ट प्लान" का क्या अर्थ है?',
            options: [
              'A plan sold only through agents',
              'A plan bought directly from the fund house, usually with a lower expense ratio',
              'A plan with no risk',
              'A plan only for senior citizens',
            ],
            optionsHi: [
              'केवल एजेंटों के माध्यम से बेची जाने वाली योजना',
          'फंड हाउस से सीधे खरीदी जाने वाली योजना, आमतौर पर कम व्यय अनुपात के साथ',
          'बिना जोखिम वाली योजना',
          'केवर वरिष्ठ नागरिकों के लिए योजना',
            ],
            correctIndex: 1,
            explanation:
              'Direct plans are purchased directly from the asset management company and typically have lower expense ratios than regular plans sold through distributors.',
            explanationHi:
              'डायरेक्ट प्लान सीधे परिसंपत्ति प्रबंधन कंपनी से खरीदे जाते हैं और आमतौर पर वितरकों के माध्यम से बेची जाने वाली नियमित योजनाओं की तुलना में कम व्यय अनुपात रखते हैं।',
          },
          {
            id: 'sip-p-6',
            prompt: 'Which metric helps compare a fund’s return against its benchmark over time?',
            promptHi: 'कौन सा मेट्रिक समय के साथ फंड के रिटर्न की इसकी बेंचमार्क से तुलना करने में मदद करता है?',
            options: [
              'Alpha and beta relative to a benchmark',
              'The fund manager’s age',
              'The number of offices',
              'The fund’s logo',
            ],
            optionsHi: [
              'एक बेंचमार्क के सापेक्ष अल्फा और बीटा',
          'फंड प्रबंधक की आयु',
          'कार्यालयों की संख्या',
          'फंड का लोगो',
            ],
            correctIndex: 0,
            explanation:
              'Alpha measures excess return versus a benchmark, and beta measures volatility relative to the market; both help evaluate performance.',
            explanationHi:
              'अल्फा एक बेंचमार्क के सापेक्ष अतिरिक्त रिटर्न को मापता है, और बीटा बाजार के सापेक्ष अस्थिरता को मापता है; दोनों प्रदर्शन का मूल्यांकन करने में मदद करते हैं।',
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
        titleHi: 'शुरुआती',
        subtitleHi: 'मुख्य अवधारणा सरल शब्दों में',
        questions: [
          {
            id: 'ss-b-1',
            prompt: 'Which is an example of a "need"?',
            promptHi: 'निम्नलिखित में से कौन सा एक "ज़रूरत" का उदाहरण है?',
            options: [
              'A designer handbag',
              'Basic groceries',
              'A concert ticket',
              'A premium smartphone',
            ],
            optionsHi: [
              'एक डिज़ाइनर हैंडबैग',
          'बुनियादी किराने का सामान',
          'एक संगीत कार्यक्रम का टिकट',
          'एक प्रीमियम स्मार्टफोन',
            ],
            correctIndex: 1,
            explanation:
              'Needs are essentials for daily life such as food, housing, and basic clothing. Designer goods and concerts are wants.',
            explanationHi:
              'ज़रूरतें दैनिक जीवन के लिए आवश्यक चीज़ें हैं जैसे भोजन, आवास और बुनियादी कपड़े। डिज़ाइनर वस्तुएं और संगीत कार्यक्रम इच्छाएं हैं।',
          },
          {
            id: 'ss-b-2',
            prompt: 'What is impulse buying?',
            promptHi: 'आवेगपूर्ण खरीदारी क्या है?',
            options: [
              'Planning a purchase for weeks',
              'Buying something unplanned on the spot',
              'Comparing prices before buying',
              'Using a shopping list',
            ],
            optionsHi: [
              'सप्ताहों तक खरीदारी की योजना बनाना',
          'फौरन बिना योजना के कुछ खरीदना',
          'खरीदने से पहले कीमतों की तुलना करना',
          'खरीदारी सूची का उपयोग करना',
            ],
            correctIndex: 1,
            explanation:
              'Impulse buying is purchasing without planning, often driven by emotion or a sales pitch, and can lead to regret.',
            explanationHi:
              'आवेगपूर्ण खरीदारी बिना योजना के खरीदारी है, अक्सर भावनाओं या बिक्री प्रस्ताव से प्रेरित, और पश्चात्ताप का कारण बन सकती है।',
          },
          {
            id: 'ss-b-3',
            prompt: 'A shopping list helps you spend smarter by:',
            promptHi: 'एक खरीदारी सूची आपको स्मार्ट तरीके से खर्च करने में कैसे मदद करती है:',
            options: [
              'Encouraging impulse buys',
              'Keeping you focused on what you actually need',
              'Making everything cost more',
              'Requiring a credit card',
            ],
            optionsHi: [
              'आवेगपूर्ण खरीदारी को प्रोत्साहित करना',
          'आपको वास्तव में जिस चीज़ की ज़रूरत है उस पर केंद्रित रखना',
          'सब कुछ महंगा बनाना',
          'क्रेडिट कार्ड की आवश्यकता होना',
            ],
            correctIndex: 1,
            explanation:
              'A list keeps your spending aligned with planned needs and reduces unplanned purchases.',
            explanationHi:
              'एक सूची आपके खर्च को नियोजित ज़रूरतों के अनुरूप रखती है और अनियोजित खरीदारी को कम करती है।',
          },
          {
            id: 'ss-b-4',
            prompt: 'Before buying something non-essential, a useful habit is to:',
            promptHi: 'किसी गैर-ज़रूरी चीज़ को खरीदने से पहले, एक उपयोगी आदत है:',
            options: [
              'Buy it immediately',
              'Wait a day or two and reconsider',
              'Borrow money to buy it',
              'Buy two instead of one',
            ],
            optionsHi: [
              'इसे तुरंत खरीदें',
          'एक या दो दिन प्रतीक्षा करें और पुनर्विचार करें',
          'इसे खरीदने के लिए पैसे उधार लें',
          'एक के बजाय दो खरीदें',
            ],
            correctIndex: 1,
            explanation:
              'Waiting helps you decide whether you truly want the item or just felt a momentary urge.',
            explanationHi:
              'प्रतीक्षा करने से आपको तय करने में मदद मिलती है कि आप वास्तव में वस्तु चाहते हैं या केवल एक पल का आवेश महसूस किया।',
          },
          {
            id: 'ss-b-5',
            prompt: 'Which payment method can make it easier to overspend?',
            promptHi: 'कौन सी भुगतान विधि अधिक खर्च करना आसान बना सकती है?',
            options: [
              'A fixed monthly budget with cash',
              'Using credit without tracking',
              'Writing down every expense',
              'Using a shopping list',
            ],
            optionsHi: [
              'नकद के साथ एक निश्चित मासिक बजट',
          'बिना ट्रैक किए क्रेडिट का उपयोग करना',
          'हर खर्च को लिखना',
          'खरीदारी सूची का उपयोग करना',
            ],
            correctIndex: 1,
            explanation:
              'Credit cards make spending feel painless in the moment, which can lead to spending more than planned.',
            explanationHi:
              'क्रेडिट कार्ड पल में खर्च को दर्द रहित महसूस कराते हैं, जो योजनाबद्ध से अधिक खर्च करने का कारण बन सकता है।',
          },
          {
            id: 'ss-b-6',
            prompt: 'What is a simple way to know if a purchase fits your budget?',
            promptHi: 'यह जानने का एक आसान तरीका क्या है कि कोई खरीदारी आपके बजट में फिट बैठती है या नहीं?',
            options: [
              'Ignore your bank balance',
              'Check if the money is available after essentials and savings',
              'Buy now and pay later',
              'Ask the shopkeeper',
            ],
            optionsHi: [
              'अपने बैंक शेष को अनदेखा करें',
          'ज़रूरतों और बचत के बाद पैसे उपलब्ध होने की जांच करें',
          'अभी खरीदें बाद में भुगतान करें',
          'दुकानदार से पूछें',
            ],
            correctIndex: 1,
            explanation:
              'Only spend what remains after covering essentials and setting aside savings; otherwise the purchase may strain your finances.',
            explanationHi:
              'ज़रूरतों को पूरा करने और बचत अलग रखने के बाद जो शेष बचता है केवल उसी पर खर्च करें; अन्यथा खरीदारी आपके वित्त पर दबाव डाल सकती है।',
          },
        ],
      },
      {
        level: 'intermediate',
        ...LEVEL_TITLES.intermediate,
        titleHi: 'मध्यम',
        subtitleHi: 'यह व्यवहार में कैसे काम करता है',
        questions: [
          {
            id: 'ss-i-1',
            prompt: 'The 50/30/20 rule suggests spending roughly:',
            promptHi: '50/30/20 नियम मोटे तौर पर कितना खर्च करने का सुझाव देता है:',
            options: [
              '50% needs, 30% wants, 20% savings',
              '20% needs, 50% wants, 30% savings',
              '100% wants, 0% savings',
              '50% savings, 50% wants',
            ],
            optionsHi: [
              '50% ज़रूरतें, 30% इच्छाएं, 20% बचत',
          '20% ज़रूरतें, 50% इच्छाएं, 30% बचत',
          '100% इच्छाएं, 0% बचत',
          '50% बचत, 50% इच्छाएं',
            ],
            correctIndex: 0,
            explanation:
              'A common guideline is 50% of income for needs, 30% for wants, and 20% for savings or debt repayment.',
            explanationHi:
              'एक सामान्य दिशानिर्देश है 50% आय ज़रूरतों के लिए, 30% इच्छाओं के लिए, और 20% बचत या ऋण चुकौती के लिए।',
          },
          {
            id: 'ss-i-2',
            prompt: "Tracking expenses helps you:",
            promptHi: 'खर्चों को ट्रैक करने से आपको कैसे मदद मिलती है:',
            options: [
              'Spend more without noticing',
              'See where your money goes and adjust',
              'Avoid saving altogether',
              'Forget your budget',
            ],
            optionsHi: [
              'बिना ध्यान दिए अधिक खर्च करना',
          'यह देखना कि आपका पैसा कहां जाता है और समायोजन करना',
          'बिल्कुल बचत से बचना',
          'अपने बजट को भूल जाना',
            ],
            correctIndex: 1,
            explanation:
              'Recording spending reveals patterns, such as small recurring purchases that add up, so you can cut back deliberately.',
            explanationHi:
              'खर्च रिकॉर्ड करने से पैटर्न प्रकट होते हैं, जैसे छोटे आवर्ती खरीदारी जो जुड़ जाते हैं, ताकि आप जानबूझकर कटौती कर सकें।',
          },
          {
            id: 'ss-i-3',
            prompt: 'Subscription creep means:',
            promptHi: 'सबस्क्रिप्शन क्रीप का क्या अर्थ है:',
            options: [
              'Saving automatically every month',
              'Small recurring subscriptions adding up unnoticed',
              'Buying one expensive item',
              'Investing in stocks',
            ],
            optionsHi: [
              'हर महीने स्वचालित रूप से बचत करना',
          'छोटे आवर्ती सदस्यताएं अनजाने में जुड़ जाना',
          'एक महंगी वस्तु खरीदना',
          'शेयरों में निवेश करना',
            ],
            correctIndex: 1,
            explanation:
              'Multiple small monthly subscriptions can quietly consume a large part of your budget if you do not review them.',
            explanationHi:
              'कई छोटी मासिक सदस्यताएं यदि आप समीक्षा नहीं करते तो आपके बजट का एक बड़ा हिस्सा चुपचाप खपत कर सकती हैं।',
          },
          {
            id: 'ss-i-4',
            prompt: 'A good reason to comparison-shop before a large purchase is:',
            promptHi: 'बड़ी खरीदारी से पहले तुलना खरीदारी करने का एक अच्छा कारण क्या है:',
            options: [
              'It always lowers the price to zero',
              'You may find the same product for less or better terms',
              'It wastes time',
              'You must buy the first option',
            ],
            optionsHi: [
              'यह हमेशा कीमत को शून्य पर लाता है',
          'आप समान उत्पाद कम कीमत या बेहतर शर्तों पर पा सकते हैं',
          'यह समय बर्बाद करता है',
          'आपको पहला विकल्प खरीदना होगा',
            ],
            correctIndex: 1,
            explanation:
              'Comparing prices, features, and return policies can save money and prevent a poor purchase.',
            explanationHi:
              'कीमतों, विशेषताओं और वापसी नीतियों की तुलना करने से पैसे बच सकते हैं और खराब खरीदारी को रोका जा सकता है।',
          },
          {
            id: 'ss-i-5',
            prompt: "What is 'lifestyle creep'?",
            promptHi: "'लाइफस्टाइल क्रीप' क्या है?",
            options: [
              'Saving more as income rises',
              'Spending more as income rises without increasing savings',
              'Keeping spending flat forever',
              'Investing all income',
            ],
            optionsHi: [
              'आय बढ़ने पर अधिक बचत करना',
          'आय बढ़ने पर बचत बढ़ाए बिना अधिक खर्च करना',
          'खर्च को हमेशा समतल रखना',
          'सभी आय का निवेश करना',
            ],
            correctIndex: 1,
            explanation:
              'Lifestyle creep is when rising income leads to higher spending, often leaving little extra for saving or goals.',
            explanationHi:
              'लाइफस्टाइल क्रीप तब होता है जब बढ़ती आय उच्च खर्च की ओर ले जाती है, अक्सर बचत या लक्ष्यों के लिए बहुत कम अतिरिक्त बचता है।',
          },
          {
            id: 'ss-i-6',
            prompt: 'Waiting for a sale before buying a non-essential item is an example of:',
            promptHi: 'किसी गैर-ज़रूरी वस्तु को खरीदने से पहले बिक्री का इंतजार करना एक उदाहरण है:',
            options: [
              'Impulse buying',
              'Planned, patient spending',
              'Borrowing to spend',
              'Ignoring the budget',
            ],
            optionsHi: [
              'आवेगपूर्ण खरीदारी',
          'योजनाबद्ध, धैर्यवान खर्च',
          'खर्च करने के लिए उधार लेना',
          'बजट को अनदेखा करना',
            ],
            correctIndex: 1,
            explanation:
              'Timing a purchase around a sale is deliberate spending that can reduce cost without sacrificing the item.',
            explanationHi:
              'बिक्री के आसपास खरीदारी का समय निर्धारित करना जानबूझकर खर्च है जो वस्तु का बलिदान किए बिना लागत को कम कर सकता है।',
          },
        ],
      },
      {
        level: 'pro',
        ...LEVEL_TITLES.pro,
        titleHi: 'प्रो',
        subtitleHi: 'बारीकियां, व्यापार-बंद और रणनीति',
        questions: [
          {
            id: 'ss-p-1',
            prompt: 'Opportunity cost of spending means:',
            promptHi: 'खर्च करने का अवसर लागत का क्या अर्थ है:',
            options: [
              'The price tag of the item',
              'What you give up by spending money instead of saving or investing it',
              'The sales tax',
              'The warranty period',
            ],
            optionsHi: [
              'वस्तु का मूल्य टैग',
          'पैसे को बचाने या निवेश करने के बजाय खर्च करने से आप क्या छोड़ देते हैं',
          'बिक्री कर',
          'वारंटी अवधि',
            ],
            correctIndex: 1,
            explanation:
              'Every rupee spent is a rupee not saved or invested, so spending carries the cost of the future growth you forgo.',
            explanationHi:
              'खर्च किया गया प्रत्येक रुपया वह रुपया नहीं है जो बचाया या निवेश किया गया है, इसलिए खर्च करने की लागत वह भविष्य की वृद्धि है जिसे आप छोड़ देते हैं।',
          },
          {
            id: 'ss-p-2',
            prompt: 'Which spending habit most undermines long-term goals?',
            promptHi: 'कौन सी खर्च करने की आदत दीर्घकालिक लक्ष्यों को सबसे अधिक कमजोर करती है?',
            options: [
              'Reviewing expenses monthly',
              'Frequent small unplanned purchases',
              'Automating savings',
              'Using a budget',
            ],
            optionsHi: [
              'मासिक खर्चों की समीक्षा करना',
          'बार-बार छोटी अनियोजित खरीदारी',
          'बचत को स्वचालित करना',
          'बजट का उपयोग करना',
            ],
            correctIndex: 1,
            explanation:
              'Small frequent unplanned purchases add up and silently divert money from goals such as a home, education, or retirement.',
            explanationHi:
              'छोटे बार-बार अनियोजित खरीदारी जुड़ जाते हैं और घर, शिक्षा या सेवानिवृत्ति जैसे लक्ष्यों से पैसे को चुपचाप मोड़ देते हैं।',
          },
          {
            id: 'ss-p-3',
            prompt: 'Before upgrading your phone annually, a smarter question is:',
            promptHi: 'वार्षिक रूप से अपने फोन को अपग्रेड करने से पहले, एक स्मार्ट प्रश्न है:',
            options: [
              'Does everyone else have it?',
              'Does the new model meaningfully improve my life versus the cost?',
              'Is it the most expensive option?',
              'Can I buy two?',
            ],
            optionsHi: [
              'क्या हर किसी के पास यह है?',
          'क्या नया मॉडल लागत के मुकाबले मेरे जीवन में सार्थक सुधार करता है?',
          'क्या यह सबसे महंगा विकल्प है?',
          'क्या मैं दो खरीद सकता हूं?',
            ],
            correctIndex: 1,
            explanation:
              'Weighing real benefit against cost prevents spending on marginal upgrades that do not improve your finances.',
            explanationHi:
              'वास्तविक लाभ को लागत के मुकाबले तौलने से सीमांत अपग्रेड पर खर्च करना रुकता है जो आपके वित्त में सुधार नहीं करते हैं।',
          },
          {
            id: 'ss-p-4',
            prompt: 'Buying in bulk is smarter only when:',
            promptHi: 'थोक में खरीदारी केवल तभी स्मार्ट है जब:',
            options: [
              'You will use everything before it expires',
              'It is the largest package regardless of need',
              'You borrow money to buy it',
              'It is on display',
            ],
            optionsHi: [
              'आप समाप्त होने से पहले सब कुछ उपयोग करेंगे',
          'यह सबसे बड़ा पैकेज है चाहे ज़रूरत हो या न हो',
          'इसे खरीदने के लिए आप पैसे उधार लेते हैं',
          'यह प्रदर्शित है',
            ],
            correctIndex: 0,
            explanation:
              'Bulk buying saves money only if you actually consume the items; otherwise it is waste.',
            explanationHi:
              'थोक खरीदारी पैसे बचाती है केवल यदि आप वास्तव में वस्तुओं का उपभोग करते हैं; अन्यथा यह बर्बादी है।',
          },
          {
            id: 'ss-p-5',
            prompt: 'A cooling-off period before a large purchase reduces:',
            promptHi: 'बड़ी खरीदारी से पहले एक कूलिंग-ऑफ अवधि क्या कम करती है:',
            options: [
              'The chance of buying',
              'Impulse-driven regretful spending',
              'The product quality',
              'The warranty',
            ],
            optionsHi: [
              'खरीदने का मौका',
          'आवेग-प्रेरित पश्चात्तापपूर्ण खर्च',
          'उत्पाद की गुणवत्ता',
          'वारंटी',
            ],
            correctIndex: 1,
            explanation:
              'Pausing before a big purchase lets emotion settle and helps you decide if the purchase is truly worthwhile.',
            explanationHi:
              'बड़ी खरीदारी से पहले रुकने से भावनाएं शांत होती हैं और आपको तय करने में मदद मिलती है कि खरीदारी वास्तव में सार्थक है या नहीं।',
          },
          {
            id: 'ss-p-6',
            prompt: 'Which tool best reveals whether your spending matches your priorities?',
            promptHi: 'कौन सा उपकरण सबसे अच्छी तरह से प्रकट करता है कि आपका खर्च आपकी प्राथमिकताओं से मेल खाता है या नहीं?',
            options: [
              'A monthly expense log compared against your goals',
              'Only your bank balance',
              'The number of shopping apps',
              'Ignoring receipts',
            ],
            optionsHi: [
              'अपने लक्ष्यों के विरुद्ध तुलना किया गया मासिक खर्च लॉग',
          'केवल आपका बैंक शेष',
          'खरीदारी ऐप्स की संख्या',
          'रसीदों को अनदेखा करना',
            ],
            correctIndex: 0,
            explanation:
              'Comparing actual spending to your stated goals shows whether your money is going where you intend.',
            explanationHi:
              'अपने बताए गए लक्ष्यों के विरुद्ध वास्तविक खर्च की तुलना करने से पता चलता है कि आपका पैसा जहां आप इरादा करते हैं जा रहा है या नहीं।',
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
        titleHi: 'शुरुआती',
        subtitleHi: 'मुख्य अवधारणा सरल शब्दों में',
        questions: [
          {
            id: 'tb-b-1',
            prompt: 'What is income tax?',
            promptHi: 'आयकर क्या है?',
            options: [
              'A fee for using an ATM',
              'A tax the government levies on your income',
              'A refund for shopping',
              'A bank interest rate',
            ],
            optionsHi: [
              'एटीएम का उपयोग करने के लिए शुल्क',
          'सरकार द्वारा आपकी आय पर लगाया जाने वाला कर',
          'खरीदारी के लिए रिफंड',
          'बैंक ब्याज दर',
            ],
            correctIndex: 1,
            explanation:
              'Income tax is a direct tax paid to the government on the money you earn, such as salary or business income.',
            explanationHi:
              'आयकर एक प्रत्यक्ष कर है जो सरकार को कमाए गए पैसे पर भुगतान किया जाता है, जैसे वेतन या व्यवसाय आय।',
          },
          {
            id: 'tb-b-2',
            prompt: 'Why do people file an income tax return?',
            promptHi: 'लोग आयकर रिटर्न क्यों दाखिल करते हैं?',
            options: [
              'To report income and claim refunds or deductions',
              'To get a loan automatically',
              'To avoid all tax forever',
              'To open a locker',
            ],
            optionsHi: [
              'आय की रिपोर्ट करने और रिफंड या कटौती का दावा करने के लिए',
          'स्वचालित रूप से ऋण प्राप्त करने के लिए',
          'हमेशा के लिए सभी कर से बचने के लिए',
          'लॉकर खोलने के लिए',
            ],
            correctIndex: 0,
            explanation:
              'Filing a return tells the government your income, taxes paid, and lets you claim refunds or carry forward losses.',
            explanationHi:
              'एक रिटर्न दाखिल करने से सरकार को आपकी आय, भुगतान किए गए करों के बारे में पता चलता है, और आपको रिफंड का दावा करने या नुकसान को आगे ले जाने देता है।',
          },
          {
            id: 'tb-b-3',
            prompt: 'TDS stands for:',
            promptHi: 'टीडीएस का क्या अर्थ है:',
            options: [
              'Tax Deducted at Source',
              'Total Deposit Scheme',
              'Transaction Duty System',
              'Tax-free Deposit Slab',
            ],
            optionsHi: [
              'स्रोत पर कर कटौती',
          'कुल जमा योजना',
          'लेनदेन शुल्क प्रणाली',
          'कर-मुक्त जमा स्लैब',
            ],
            correctIndex: 0,
            explanation:
              'TDS is tax deducted by the payer (for example an employer or bank) before paying you, and deposited with the government.',
            explanationHi:
              'टीडीएस भुगतानकर्ता (उदाहरण के लिए नियोक्ता या बैंक) द्वारा आपको भुगतान करने से पहले काटा गया कर है, और सरकार को जमा किया जाता है।',
          },
          {
            id: 'tb-b-4',
            prompt: 'Which of these is a common tax-saving investment under Indian law?',
            promptHi: 'इनमें से कौन सा भारतीय कानून के तहत एक सामान्य कर-बचत निवेश है?',
            options: [
              'Buying a luxury car',
              'ELSS mutual funds or PPF',
              'Spending on foreign travel',
              'Keeping cash at home',
            ],
            optionsHi: [
              'एक लक्ज़री कार खरीदना',
          'ELSS म्यूचुअल फंड या पीपीएफ',
          'विदेश यात्रा पर खर्च करना',
          'घर पर नकद रखना',
            ],
            correctIndex: 1,
            explanation:
              'Investments such as ELSS mutual funds and PPF can qualify for tax deductions under specified sections.',
            explanationHi:
              'ELSS म्यूचुअल फंड और पीपीएफ जैसे निवेश निर्दिष्ट धाराओं के तहत कर कटौती के लिए योग्य हो सकते हैं।',
          },
          {
            id: 'tb-b-5',
            prompt: 'A tax refund means:',
            promptHi: 'कर रिफंड का क्या अर्थ है:',
            options: [
              'The government returns excess tax you paid',
              'You must pay extra tax',
              'Your income doubles',
              'No tax applies',
            ],
            optionsHi: [
              'सरकार आपके द्वारा भुगतान किया गया अतिरिक्त कर वापस करती है',
          'आपको अतिरिक्त कर चुकाना होगा',
          'आपकी आय दोगुनी हो जाती है',
          'कोई कर लागू नहीं होता',
            ],
            correctIndex: 0,
            explanation:
              'If more tax was deducted than you actually owe, the government refunds the excess after you file.',
            explanationHi:
              'यदि आपके वास्तविक बकाया से अधिक कर काटा गया था, तो सरकार फाइल करने के बाद अतिरिक्त राशि वापस कर देती है।',
          },
          {
            id: 'tb-b-6',
            prompt: 'What is a PAN card used for in taxation?',
            promptHi: 'कराधान में PAN कार्ड का उपयोग किस लिए किया जाता है?',
            options: [
              'It is a shopping membership card',
              'A unique identity for tracking tax and financial transactions',
              'It guarantees a tax refund',
              'It is only for businesses',
            ],
            optionsHi: [
              'यह एक खरीदारी सदस्यता कार्ड है',
          'कर और वित्तीय लेनदेन को ट्रैक करने के लिए एक विशिष्ट पहचान',
          'यह कर रिफंड की गारंटी देता है',
          'यह केवल व्यवसायों के लिए है',
            ],
            correctIndex: 1,
            explanation:
              'PAN (Permanent Account Number) is a unique ID used to link tax payments, filings, and major financial transactions.',
            explanationHi:
              'PAN (स्थायी खाता संख्या) कर भुगतान, फाइलिंग और प्रमुख वित्तीय लेनदेन को जोड़ने के लिए उपयोग किया जाने वाला एक विशिष्ट आईडी है।',
          },
        ],
      },
      {
        level: 'intermediate',
        ...LEVEL_TITLES.intermediate,
        titleHi: 'मध्यम',
        subtitleHi: 'यह व्यवहार में कैसे काम करता है',
        questions: [
          {
            id: 'tb-i-1',
            prompt: 'A tax deduction reduces:',
            promptHi: 'एक कर कटौती क्या कम करती है:',
            options: [
              'The tax rate directly',
              'Your taxable income',
              'The number of family members',
              'The price of goods',
            ],
            optionsHi: [
              'कर दर सीधे',
          'आपकी कर योग्य आय',
          'परिवार के सदस्यों की संख्या',
          'वस्तुओं की कीमत',
            ],
            correctIndex: 1,
            explanation:
              'A deduction lowers the income on which tax is calculated, which can reduce the tax you owe.',
            explanationHi:
              'एक कटौती उस आय को कम करती है जिस पर कर की गणना की जाती है, जो आपके बकाया कर को कम कर सकती है।',
          },
          {
            id: 'tb-i-2',
            prompt: 'Which of the following is generally taxable income for a salaried person?',
            promptHi: 'निम्नलिखित में से कौन सा आमतौर पर एक वेतनभोगी व्यक्ति के लिए कर योग्य आय है?',
            options: [
              'Basic salary',
              'Money borrowed from a friend',
              'A gift of ₹50 from a relative',
              'Found cash on the street',
            ],
            optionsHi: [
              'बुनियादी वेतन',
          'एक दोस्त से उधार लिया गया पैसा',
          'एक रिश्तेदार से ₹50 का उपहार',
          'सड़क पर नकद मिला',
            ],
            correctIndex: 0,
            explanation:
              'Basic salary is taxable income. Personal loans and small personal gifts are generally not treated as your taxable income.',
            explanationHi:
              'बुनियादी वेतन कर योग्य आय है। व्यक्तिगत ऋण और छोटे व्यक्तिगत उपहार आमतौर पर आपकी कर योग्य आय के रूप में माना नहीं जाता है।',
          },
          {
            id: 'tb-i-3',
            prompt: 'What is the benefit of filing tax returns even if your income is below the taxable limit?',
            promptHi: 'भले ही आपकी आय कर योग्य सीमा से नीचे हो, कर रिटर्न दाखिल करने का क्या लाभ है?',
            options: [
              'You can claim a refund of TDS and create a documented income record',
              'You pay more tax',
              'You get a free credit card',
              'You avoid banks',
            ],
            optionsHi: [
              'आप टीडीएस का रिफंड का दावा कर सकते हैं और एक प्रलेखित आय रिकॉर्ड बना सकते हैं',
          'आप अधिक कर चुकाते हैं',
          'आपको एक मुफ्त क्रेडिट कार्ड मिलता है',
          'आप बैंकों से बचते हैं',
            ],
            correctIndex: 0,
            explanation:
              'Filing lets you claim TDS refunds and establishes a formal income record useful for loans and visas.',
            explanationHi:
              'फाइल करने से आप टीडीएस रिफंड का दावा कर सकते हैं और एक औपचारिक आय रिकॉर्ड स्थापित करते हैं जो ऋण और वीजा के लिए उपयोगी है।',
          },
          {
            id: 'tb-i-4',
            prompt: 'Section 80C is commonly associated with:',
            promptHi: 'धारा 80C आमतौर पर किससे जुड़ा है:',
            options: [
              'Tax deductions for specified investments and expenses',
              'A penalty for late filing',
              'A tax on gifts',
              'A refund for cinema tickets',
            ],
            optionsHi: [
              'निर्दिष्ट निवेश और खर्चों के लिए कर कटौती',
          'देर से फाइलिंग के लिए जुर्माना',
          'उपहार पर कर',
          'सिनेमा टिकटों के लिए रिफंड',
            ],
            correctIndex: 0,
            explanation:
              'Section 80C allows deductions for specified investments such as PPF, ELSS, life insurance premium, and tuition fees.',
            explanationHi:
              'धारा 80C निर्दिष्ट निवेशों जैसे पीपीएफ, ईएलएसएस, जीवन बीमा प्रीमियम और ट्यूशन फीस के लिए कटौती की अनुमति देती है।',
          },
          {
            id: 'tb-i-5',
            prompt: 'Capital gains tax applies when you:',
            promptHi: 'पूंजीगत लाभ कर तब लागू होता है जब आप:',
            options: [
              'Save cash in a piggy bank',
              'Sell an asset such as shares or property at a profit',
              'Deposit money in a savings account',
              'Pay your electricity bill',
            ],
            optionsHi: [
              'गुल्लक में नकद बचाएं',
          'शेयरों या संपत्ति जैसी संपत्ति को लाभ पर बेचें',
          'बचत खाते में पैसे जमा करें',
          'अपना बिजली का बिल चुकाएं',
            ],
            correctIndex: 1,
            explanation:
              'Capital gains tax is levied on profit earned from selling capital assets like shares, mutual funds, or property.',
            explanationHi:
              'पूंजीगत लाभ कर शेयरों, म्यूचुअल फंड या संपत्ति जैसी पूंजीगत परिसंपत्तियों को बेचने से अर्जित लाभ पर लगाया जाता है।',
          },
          {
            id: 'tb-i-6',
            prompt: 'Form 16 is typically issued by:',
            promptHi: 'फॉर्म 16 आमतौर पर किसके द्वारा जारी किया जाता है:',
            options: [
              'An employer to a salaried employee',
              'A shopkeeper',
              'A cinema hall',
              'A mobile app store',
            ],
            optionsHi: [
              'एक नियोक्ता एक वेतनभोगी कर्मचारी को',
          'एक दुकानदार',
          'एक सिनेमा हॉल',
          'एक मोबाइल ऐप स्टोर',
            ],
            correctIndex: 0,
            explanation:
              'Form 16 is a TDS certificate issued by an employer showing salary and tax deducted, used while filing returns.',
            explanationHi:
              'फॉर्म 16 एक टीडीएस प्रमाण पत्र है जो नियोक्ता द्वारा जारी किया जाता है जिसमें वेतन और कटौत किया गया कर दिखाया जाता है, रिटर्न दाखिल करने के दौरान उपयोग किया जाता है।',
          },
        ],
      },
      {
        level: 'pro',
        ...LEVEL_TITLES.pro,
        titleHi: 'प्रो',
        subtitleHi: 'बारीकियां, व्यापार-बंद और रणनीति',
        questions: [
          {
            id: 'tb-p-1',
            prompt: 'The choice between old and new tax regimes mainly affects:',
            promptHi: 'पुराने और नए कर शासन के बीच विकल्प मुख्य रूप से किसे प्रभावित करता है:',
            options: [
              'Which deductions and exemptions you can claim',
              'The color of your PAN card',
              'Whether you can have a bank account',
              'Your salary amount',
            ],
            optionsHi: [
              'आप कौन सी कटौती और छूट का दावा कर सकते हैं',
          'आपके पैन कार्ड का रंग',
          'क्या आप बैंक खाता रख सकते हैं',
          'आपका वेतन',
            ],
            correctIndex: 0,
            explanation:
              'The old regime allows more deductions/exemptions; the new regime offers lower rates with fewer deductions. The better choice depends on your situation.',
            explanationHi:
              'पुराना शासन अधिक कटौती/छूट की अनुमति देता है; नया शासन कम कटौती के साथ कम दरें प्रदान करता है। बेहतर विकल्प आपकी स्थिति पर निर्भर करता है।',
          },
          {
            id: 'tb-p-2',
            prompt: 'Tax-loss harvesting means:',
            promptHi: 'कर-नुकसान कटाई का क्या अर्थ है:',
            options: [
              'Buying more of a losing investment',
              'Selling an investment at a loss to offset gains and reduce tax',
              'Ignoring losses',
              'Paying tax in cash',
            ],
            optionsHi: [
              'एक घाटे वाले निवेश का अधिक खरीदना',
          'लाभ को ऑफसेट करने और कर कम करने के लिए एक निवेश को घाटे पर बेचना',
          'नुकसान को अनदेखा करना',
          'नकद में कर चुकाना',
            ],
            correctIndex: 1,
            explanation:
              'Realizing a loss on an investment can be used to offset capital gains, lowering your taxable gains.',
            explanationHi:
              'एक निवेश पर नुकसान को महसूस करना पूंजीगत लाभ को ऑफसेट करने और आपके कर योग्य लाभ को कम करने के लिए उपयोग किया जा सकता है।',
          },
          {
            id: 'tb-p-3',
            prompt: 'Carry forward of losses allows you to:',
            promptHi: 'नुकसान को आगे ले जाने से आपको क्या करने की अनुमति मिलती है:',
            options: [
              'Delete losses permanently',
              'Use current-year losses to reduce tax in future years within limits',
              'Avoid filing forever',
              'Get double refunds',
            ],
            optionsHi: [
              'स्थायी रूप से नुकसान हटाएं',
          'वर्तमान वर्ष के नुकसान का उपयोग सीमा के भीतर भविष्य के वर्षों में कर कम करने के लिए करें',
          'हमेशा के लिए फाइलिंग से बचें',
          'दोहरा रिफंड प्राप्त करें',
            ],
            correctIndex: 1,
            explanation:
              'Certain losses, such as capital or business losses, can be carried forward to offset future gains under rules and time limits.',
            explanationHi:
              'कुछ नुकसान, जैसे पूंजीगत या व्यावसायिक नुकसान, नियमों और समय सीमा के तहत भविष्य के लाभ को ऑफसेट करने के लिए आगे ले जाया जा सकता है।',
          },
          {
            id: 'tb-p-4',
            prompt: 'Which income is generally exempt from tax up to specified limits in India?',
            promptHi: 'भारत में निर्दिष्ट सीमा तक किस आय पर आमतौर पर कर से छूट है?',
            options: [
              'Agricultural income within prescribed limits',
              'All salary without limit',
              'Gambling winnings without limit',
              'All cash gifts',
            ],
            optionsHi: [
              'निर्धारित सीमा के भीतर कृषि आय',
          'बिना सीमा के सभी वेतन',
          'बिना सीमा के जुआ जीत',
          'सभी नकद उपहार',
            ],
            correctIndex: 0,
            explanation:
              'Agricultural income up to specified limits is generally exempt from central income tax, though state rules may apply.',
            explanationHi:
              'निर्दिष्ट सीमा तक कृषि आय आमतौर पर केंद्रीय आयकर से मुक्त है, हालांकि राज्य के नियम लागू हो सकते हैं।',
          },
          {
            id: 'tb-p-5',
            prompt: 'Advance tax is:',
            promptHi: 'एडवांस टैक्स क्या है:',
            options: [
              'Tax paid in instalments during the year if you have significant non-salary income',
              'A refund before you earn',
              'A shopping voucher',
              'A one-time penalty',
            ],
            optionsHi: [
              'वर्ष के दौरान किश्तों में भुगतान किया गया कर यदि आपका महत्वपूर्ण गैर-वेतन आय है',
          'कमाई से पहले एक रिफंड',
          'एक खरीदारी वाउचर',
          'एक बार का जुर्माना',
            ],
            correctIndex: 0,
            explanation:
              'Taxpayers with substantial income besides salary pay advance tax in quarterly instalments instead of a lump sum at year-end.',
            explanationHi:
              'वेतन के अलावा पर्याप्त आय वाले करदाता वर्ष के अंत में एकमुश्त राशि के बजाय त्रैमासिक किश्तों में अग्रिम कर का भुगतान करते हैं।',
          },
          {
            id: 'tb-p-6',
            prompt: 'Why is it important to keep tax documents for several years?',
            promptHi: 'कई वर्षों तक कर दस्तावेज़ रखना क्यों महत्वपूर्ण है?',
            options: [
              'They are needed as proof if the tax department asks or for future filings',
              'They expire after one day',
              'Only banks need them once',
              'They have no use after filing',
            ],
            optionsHi: [
              'यदि कर विभाग पूछता है या भविष्य की फाइलिंग के लिए प्रमाण के रूप में आवश्यक हैं',
          'वे एक दिन बाद समाप्त हो जाते हैं',
          'केवल बैंकों को एक बार उनकी आवश्यकता होती है',
          'फाइलिंग के बाद उनका कोई उपयोग नहीं है',
            ],
            correctIndex: 0,
            explanation:
              'Records such as Form 16, investment proofs, and bank statements may be needed for scrutiny, refunds, or future filings.',
            explanationHi:
              'फॉर्म 16, निवेश प्रमाण और बैंक स्टेटमेंट जैसे रिकॉर्ड जांच, रिफंड या भविष्य की फाइलिंग के लिए आवश्यक हो सकते हैं।',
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
        titleHi: 'शुरुआती',
        subtitleHi: 'मुख्य अवधारणा सरल शब्दों में',
        questions: [
          {
            id: 'rd-b-1',
            prompt: 'What is investment risk?',
            promptHi: 'निवेश जोखिम क्या है?',
            options: [
              'The chance that your investment may lose value or earns less than expected',
              'A guarantee of profit',
              'A bank fee',
              'A type of tax',
            ],
            optionsHi: [
              'यह संभावना कि आपका निवेश मूल्य खो सकता है या अपेक्षा से कम कमाता है',
          'लाभ की गारंटी',
          'एक बैंक शुल्क',
          'कर का एक प्रकार',
            ],
            correctIndex: 0,
            explanation:
              'Investment risk is the possibility that your money will fall in value or earn less than you hoped.',
            explanationHi:
              'निवेश जोखिम उस संभावना को संदर्भित करता है कि आपके पैसे का मूल्य गिर सकता है या आपकी उम्मीद से कम कमाई कर सकता है।',
          },
          {
            id: 'rd-b-2',
            prompt: 'What does diversification mean?',
            promptHi: 'विविधीकरण का क्या अर्थ है?',
            options: [
              'Putting all money in one company',
              'Spreading money across different investments',
              'Keeping all money as cash',
              'Never selling',
            ],
            optionsHi: [
              'सारा पैसा एक कंपनी में रखना',
          'पैसे को विभिन्न निवेशों में फैलाना',
          'सारा पैसा नकद के रूप में रखना',
          'कभी नहीं बेचना',
            ],
            correctIndex: 1,
            explanation:
              'Diversification means spreading your money across different assets so one poor investment does not hurt your whole portfolio.',
            explanationHi:
              'विविधीकरण का अर्थ है अपने पैसे को विभिन्न परिसंपत्तियों में फैलाना ताकि एक खराब निवेश आपके पूरे पोर्टफोलियो को नुकसान न पहुंचाए।',
          },
          {
            id: 'rd-b-3',
            prompt: 'If you invest all your money in a single stock and that company does poorly, what happens?',
            promptHi: 'यदि आप अपना सारा पैसा एक एकल शेयर में निवेश करते हैं और वह कंपनी खराब प्रदर्शन करती है, तो क्या होता है?',
            options: [
              'You are completely safe',
              'You could lose a large part or all of that money',
              'The price automatically rises',
              'The government pays you',
            ],
            optionsHi: [
              'आप पूरी तरह से सुरक्षित हैं',
          'आप उस पैसे का एक बड़ा हिस्सा या全部 गंवा सकते हैं',
          'कीमत स्वचालित रूप से बढ़ जाती है',
          'सरकार आपको भुगतान करती है',
            ],
            correctIndex: 1,
            explanation:
              'Concentrating in one stock is risky because that company’s troubles directly affect your entire investment.',
            explanationHi:
              'एक ही स्टॉक में ध्यान केंद्रित करना जोखिम भरा है क्योंकि उस कंपनी की समस्याएं सीधे आपके पूरे निवेश को प्रभावित करती हैं।',
          },
          {
            id: 'rd-b-4',
            prompt: 'Which of these is generally considered lower risk?',
            promptHi: 'इनमें से किसे आमतौर पर कम जोखिम माना जाता है?',
            options: [
              'A new startup’s shares',
              'A government savings scheme',
              'An unverified crypto scheme',
              'A single speculative stock',
            ],
            optionsHi: [
              'एक नए स्टार्टअप के शेयर',
          'एक सरकारी बचत योजना',
          'एक असत्यापित क्रिप्टो योजना',
          'एक एकल सट्टा शेयर',
            ],
            correctIndex: 1,
            explanation:
              'Government-backed savings schemes are generally low risk compared with startups, crypto, or single stocks.',
            explanationHi:
              'सरकार द्वारा समर्थित बचत योजनाएं आमतौर पर स्टार्टअप, क्रिप्टो या एकल शेयरों की तुलना में कम जोखिम वाली होती हैं।',
          },
          {
            id: 'rd-b-5',
            prompt: 'High potential returns usually come with:',
            promptHi: 'उच्च संभावित रिटर्न आमतौर पर किसके साथ आते हैं:',
            options: [
              'No risk at all',
              'Higher risk',
              'Guaranteed profit',
              'Lower liquidity only',
            ],
            optionsHi: [
              'बिल्कुल कोई जोखिम नहीं',
          'उच्च जोखिम',
          'गारंटीकृत लाभ',
          'केवल कम तरलता',
            ],
            correctIndex: 1,
            explanation:
              'Generally, investments offering higher potential returns carry a higher chance of loss or volatility.',
            explanationHi:
              'आम तौर पर, उच्च संभावित रिटर्न देने वाले निवेशों में नुकसान या अस्थिरता की अधिक संभावना होती है।',
          },
          {
            id: 'rd-b-6',
            prompt: 'A savings account is mostly used for:',
            promptHi: 'एक बचत खाते का अधिकतर उपयोग किस लिए किया जाता है:',
            options: [
              'High-risk speculation',
              'Safe, accessible money for short-term needs',
              'Guaranteed doubling every year',
              'Buying real estate',
            ],
            optionsHi: [
              'उच्च-जोखिम वाली सट्टेबाजी',
          'अल्पकालिक ज़रूरतों के लिए सुरक्षित, सुलभ पैसा',
          'हर साल दोगुना होने की गारंटी',
          'रियल एस्टेट खरीदना',
            ],
            correctIndex: 1,
            explanation:
              'Savings accounts keep money safe and accessible, though they usually pay modest interest.',
            explanationHi:
              'बचत खाते पैसे को सुरक्षित और सुलभ रखते हैं, हालांकि वे आमतौर पर मामूली ब्याज देते हैं।',
          },
        ],
      },
      {
        level: 'intermediate',
        ...LEVEL_TITLES.intermediate,
        titleHi: 'मध्यम',
        subtitleHi: 'यह व्यवहार में कैसे काम करता है',
        questions: [
          {
            id: 'rd-i-1',
            prompt: 'Asset allocation means:',
            promptHi: 'परिसंपत्ति आवंटन का क्या अर्थ है:',
            options: [
              'Picking one stock forever',
              'Dividing investments among asset classes such as equity, debt, and cash',
              'Keeping all money in cash',
              'Buying only gold',
            ],
            optionsHi: [
              'हमेशा के लिए एक शेयर चुनना',
          'इक्विटी, ऋण और नकद जैसी परिसंपत्ति वर्गों के बीच निवेश विभाजित करना',
          'सारा पैसा नकद में रखना',
          'केवल सोना खरीदना',
            ],
            correctIndex: 1,
            explanation:
              'Asset allocation is how you split your money across different asset types based on goals, time horizon, and risk appetite.',
            explanationHi:
              'परिसंपत्ति आवंटन यह है कि आप अपने पैसे को लक्ष्यों, समय क्षितिज और जोखिम भूख के आधार पर विभिन्न परिसंपत्ति प्रकारों में कैसे विभाजित करते हैं।',
          },
          {
            id: 'rd-i-2',
            prompt: 'Why does diversification reduce risk?',
            promptHi: 'विविधीकरण जोखिम को कैसे कम करता है?',
            options: [
              'All assets always rise together',
              'Different assets often react differently to the same event',
              'It guarantees profits',
              'It removes all risk',
            ],
            optionsHi: [
              'सभी परिसंपत्तियां हमेशा एक साथ बढ़ती हैं',
          'विभिन्न परिसंपत्तियां अक्सर एक ही घटना के लिए अलग-अलग प्रतिक्रिया देती हैं',
          'यह लाभ की गारंटी देता है',
          'यह सभी जोखिमों को हटा देता है',
            ],
            correctIndex: 1,
            explanation:
              'When one asset falls, another may hold steady or rise, smoothing overall portfolio performance.',
            explanationHi:
              'जब एक परिसंपत्ति गिरती है, तो दूसरी स्थिर रह सकती है या बढ़ सकती है, समग्र पोर्टफोलियो प्रदर्शन को सुचारू बनाती है।',
          },
          {
            id: 'rd-i-3',
            prompt: 'Volatility means:',
            promptHi: 'अस्थिरता का क्या अर्थ है:',
            options: [
              'How much and how quickly an investment’s value moves up and down',
              'A guaranteed return',
              'A fixed monthly income',
              'The number of shares owned',
            ],
            optionsHi: [
              'एक निवेश का मूल्य कितना और कितनी तेजी से ऊपर और नीचे जाता है',
          'एक गारंटीकृत रिटर्न',
          'एक निश्चित मासिक आय',
          'स्वामित्व वाले शेयरों की संख्या',
            ],
            correctIndex: 0,
            explanation:
              'Volatility measures the degree and speed of price swings; higher volatility means bigger ups and downs.',
            explanationHi:
              'अस्थिरता मूल्य के उतार-चढ़ाव की डिग्री और गति को मापती है; उच्च अस्थिरता का अर्थ है बड़े उतार-चढ़ाव।',
          },
          {
            id: 'rd-i-4',
            prompt: 'An emergency fund helps manage risk by:',
            promptHi: 'एक आपातकालीन निधि जोखिम को कैसे प्रबंधित करने में मदद करती है:',
            options: [
              'Paying for unexpected expenses without selling investments',
              'Guaranteeing stock profits',
              'Replacing insurance completely',
              'Locking money away for ten years',
            ],
            optionsHi: [
              'निवेश बेचे बिना अप्रत्याशित खर्चों का भुगतान करना',
          'स्टॉक लाभ की गारंटी देना',
          'बीमा को पूरी तरह से बदलना',
          'दस वर्षों के लिए पैसे को लॉक करना',
            ],
            correctIndex: 0,
            explanation:
              'An emergency fund lets you handle surprises without forcing you to sell investments at a bad time.',
            explanationHi:
              'एक आपातकालीन निधि आपको बुरे समय पर निवेश बेचने के लिए मजबूर किए बिना आश्चर्यों से निपटने देती है।',
          },
          {
            id: 'rd-i-5',
            prompt: 'Risk appetite refers to:',
            promptHi: 'जोखिम भूख किसे संदर्भित करता है:',
            options: [
              'How much investment risk you are comfortable taking',
              'The number of bank accounts',
              'Your monthly salary',
              'The inflation rate',
            ],
            optionsHi: [
              'आप कितना निवेश जोखिम लेने में सहज हैं',
          'बैंक खातों की संख्या',
          'आपका मासिक वेतन',
          'मुद्रास्फीति दर',
            ],
            correctIndex: 0,
            explanation:
              'Risk appetite is your willingness and ability to tolerate losses in pursuit of returns.',
            explanationHi:
              'जोखिम भूख रिटर्न की खोज में नुकसान को सहन करने की आपकी इच्छा और क्षमता है।',
          },
          {
            id: 'rd-i-6',
            prompt: 'Rebalancing a portfolio means:',
            promptHi: 'पोर्टफोलियो को पुनर्संतुलित करने का क्या अर्थ है:',
            options: [
              'Selling everything every day',
              'Adjusting holdings back to your target mix after values drift',
              'Ignoring your portfolio',
              'Buying only the top performer',
            ],
            optionsHi: [
              'हर दिन सब कुछ बेचना',
          'मूल्यों के drifting के बाद अपने लक्षित मिश्रण में होल्डिंग्स को समायोजित करना',
          'अपने पोर्टफोलियो को अनदेखा करना',
          'केवल शीर्ष प्रदर्शन करने वाला खरीदना',
            ],
            correctIndex: 1,
            explanation:
              'As investments grow at different rates, rebalancing restores your intended asset mix and controls risk.',
            explanationHi:
              'जैसे-जैसे निवेश अलग-अलग दरों पर बढ़ते हैं, पुनर्संतुलन आपके इच्छित परिसंपत्ति मिश्रण को बहाल करता है और जोखिम को नियंत्रित करता है।',
          },
        ],
      },
      {
        level: 'pro',
        ...LEVEL_TITLES.pro,
        titleHi: 'प्रो',
        subtitleHi: 'बारीकियां, व्यापार-बंद और रणनीति',
        questions: [
          {
            id: 'rd-p-1',
            prompt: 'Systematic risk:',
            promptHi: 'व्यवस्थित जोखिम:',
            options: [
              'Affects only one company',
              'Affects the entire market and cannot be diversified away',
              'Is the same as business risk',
              'Can be eliminated by holding one stock',
            ],
            optionsHi: [
              'केवल एक कंपनी को प्रभावित करता है',
          'पूरे बाजार को प्रभावित करता है और विविधीकरण के द्वारा हटाया नहीं जा सकता',
          'यह व्यावसायिक जोखिम के समान है',
          'एक शेयर रखकर समाप्त किया जा सकता है',
            ],
            correctIndex: 1,
            explanation:
              'Systematic risk (market risk) impacts the whole market, such as during a recession, and diversification cannot remove it.',
            explanationHi:
              'व्यवस्थित जोखिम (बाजार जोखिम) पूरे बाजार को प्रभावित करता है, जैसे मंदी के दौरान, और विविधीकरण इसे हटा नहीं सकता।',
          },
          {
            id: 'rd-p-2',
            prompt: 'Unsystematic risk:',
            promptHi: 'अव्यवस्थित जोखिम:',
            options: [
              'Affects the whole economy',
              'Affects a specific company or industry and can be reduced through diversification',
              'Is always zero',
              'Only applies to cash',
            ],
            optionsHi: [
              'पूरी अर्थव्यवस्था को प्रभावित करता है',
          'एक विशिष्ट कंपनी या उद्योग को प्रभावित करता है और विविधीकरण के माध्यम से कम किया जा सकता है',
          'हमेशा शून्य होता है',
          'केवल नकद पर लागू होता है',
            ],
            correctIndex: 1,
            explanation:
              'Unsystematic risk is specific to one company or sector and can be lowered by holding many different investments.',
            explanationHi:
              'अव्यवस्थित जोखिम एक विशिष्ट कंपनी या क्षेत्र के लिए विशिष्ट होता है और कई अलग-अलग निवेश रखकर कम किया जा सकता है।',
          },
          {
            id: 'rd-p-3',
            prompt: 'Correlation between two assets:',
            promptHi: 'दो परिसंपत्तियों के बीच सहसंबंध:',
            options: [
              'Measures how they move in relation to each other',
              'Is always 100%',
              'Only applies to bonds',
              'Guarantees profit',
            ],
            optionsHi: [
              'यह मापता है कि वे एक दूसरे के संबंध में कैसे चलते हैं',
          'हमेशा 100% होता है',
          'केवल बॉन्ड पर लागू होता है',
          'लाभ की गारंटी देता है',
            ],
            correctIndex: 0,
            explanation:
              'Low or negative correlation between assets helps diversification because they do not all move together.',
            explanationHi:
              'परिसंपत्तियों के बीच कम या नकारात्मक सहसंबंध विविधीकरण में मदद करता है क्योंकि वे सभी एक साथ नहीं चलते हैं।',
          },
          {
            id: 'rd-p-4',
            prompt: 'Over-diversification can be a problem because:',
            promptHi: 'अति-विविधीकरण एक समस्या हो सकती है क्योंकि:',
            options: [
              'It guarantees higher returns',
              'Too many holdings can dilute returns and add complexity without much extra safety',
              'It removes all risk',
              'It is not allowed',
            ],
            optionsHi: [
              'यह उच्च रिटर्न की गारंटी देता है',
          'बहुत अधिक होल्डिंग्स रिटर्न को पतला कर सकती हैं और बहुत अधिक अतिरिक्त सुरक्षा के बिना जटिलता जोड़ सकती हैं',
          'यह सभी जोखिमों को हटा देता है',
          'यह अनुमति नहीं है',
            ],
            correctIndex: 1,
            explanation:
              'Holding too many assets can make the portfolio track the market closely with added fees and complexity, limiting outperformance.',
            explanationHi:
              'बहुत अधिक परिसंपत्तियां रखने से पोर्टफोलियो बाजार का बारीकी से अनुसरण कर सकता है जिसमें अतिरिक्त शुल्क और जटिलता शामिल होती है, जो अतिरिक्त प्रदर्शन को सीमित करती है।',
          },
          {
            id: 'rd-p-5',
            prompt: 'Time horizon affects risk because:',
            promptHi: 'समय क्षितिज जोखिम को कैसे प्रभावित करता है क्योंकि:',
            options: [
              'Longer horizons generally allow more risk since there is time to recover',
              'Only short horizons matter',
              'Time has no effect',
              'Longer horizons always mean zero risk',
            ],
            optionsHi: [
              'लंबे क्षितिज आमतौर पर अधिक जोखिम की अनुमति देते हैं क्योंकि बरामदगी का समय होता है',
          'केवल छोटे क्षितिज मायने रखते हैं',
          'समय का कोई प्रभाव नहीं पड़ता',
          'लंबे क्षितिज का हमेशा अर्थ शून्य जोखिम होता है',
            ],
            correctIndex: 0,
            explanation:
              'With a longer time horizon, short-term market dips matter less because you have time to recover.',
            explanationHi:
              'लंबे समय क्षितिज के साथ, अल्पकालिक बाजार में गिरावट कम मायने रखती है क्योंकि आपके पास बरामदगी का समय होता है।',
          },
          {
            id: 'rd-p-6',
            prompt: 'An aggressive investor typically:',
            promptHi: 'एक आक्रामक निवेशक आमतौर पर:',
            options: [
              'Prefers only cash',
              'Accepts higher volatility for higher potential long-term returns',
              'Avoids all investment',
              'Keels money under a mattress',
            ],
            optionsHi: [
              'केवल नकद को प्राथमिकता देता है',
          'उच्च संभावित दीर्घकालिक रिटर्न के लिए उच्च अस्थिरता को स्वीकार करता है',
          'सभी निवेश से बचता है',
          'गद्दे के नीचे पैसे रखता है',
            ],
            correctIndex: 1,
            explanation:
              'Aggressive investors take more risk, usually through equity-heavy portfolios, seeking higher long-term growth.',
            explanationHi:
              'आक्रामक निवेशक अधिक जोखिम लेते हैं, आमतौर पर इक्विटी-भारी पोर्टफोलियो के माध्यम से, उच्च दीर्घकालिक वृद्धि की मांग करते हैं।',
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
        titleHi: 'शुरुआती',
        subtitleHi: 'मुख्य अवधारणा सरल शब्दों में',
        questions: [
          {
            id: 'inf-b-1',
            prompt: 'What is inflation?',
            promptHi: 'मुद्रास्फीति क्या है?',
            options: [
              'A general increase in prices over time',
              'A decrease in all prices',
              'A fixed salary',
              'A bank account type',
            ],
            optionsHi: [
              'समय के साथ कीमतों में सामान्य वृद्धि',
          'सभी कीमतों में कमी',
          'एक निश्चित वेतन',
          'बैंक खाते का एक प्रकार',
            ],
            correctIndex: 0,
            explanation:
              'Inflation is the sustained rise in the general price level of goods and services over time.',
            explanationHi:
              'मुद्रास्फीति समय के साथ वस्तुओं और सेवाओं के सामान्य मूल्य स्तर में निरंतर वृद्धि है।',
          },
          {
            id: 'inf-b-2',
            prompt: 'If inflation is high, what generally happens to the purchasing money of ₹100?',
            promptHi: 'यदि मुद्रास्फीति अधिक है, तो ₹100 के क्रय पैसे का आमतौर पर क्या होता है?',
            options: ['It buys more', 'It buys less', 'It stays exactly the same', 'It doubles'],
            optionsHi: ['यह अधिक खरीदता है', 'यह कम खरीदता है', 'यह बिल्कुल समान रहता है', 'यह दोगुना हो जाता है'],
            correctIndex: 1,
            explanation:
              'As prices rise, ₹100 buys fewer goods and services than before, so its purchasing power falls.',
            explanationHi:
              'जैसे-जैसे कीमतें बढ़ती हैं, ₹100 पहले से कम वस्तुएं और सेवाएं खरीदता है, इसलिए इसकी क्रय शक्ति घट जाती है।',
          },
          {
            id: 'inf-b-3',
            prompt: 'Which of these is likely to become more expensive during inflation?',
            promptHi: 'इनमें से क्या मुद्रास्फीति के दौरान अधिक महंगा होने की संभावना है?',
            options: ['Most everyday goods and services', 'Nothing at all', 'Only luxury items', 'Only imported items'],
            optionsHi: ['अधिकांश दैनिक वस्तुएं और सेवाएं', 'कुछ भी नहीं', 'केवल लक्जरी वस्तुएं', 'केवल आयातित वस्तुएं'],
            correctIndex: 0,
            explanation:
              'Inflation generally pushes up prices across a broad range of everyday goods and services.',
            explanationHi:
              'मुद्रास्फीति आमतौर पर दैनिक वस्तुओं और सेवाओं की एक विस्तृत श्रृंखला में कीमतों को बढ़ाती है।',
          },
          {
            id: 'inf-b-4',
            prompt: 'If your income stays the same while prices rise, what happens to your standard of living?',
            promptHi: 'यदि आपकी आय समान रहती है जबकि कीमतें बढ़ती हैं, तो आपके जीवन स्तर का क्या होता है?',
            options: ['It improves', 'It generally declines', 'It stays exactly the same', 'It doubles'],
            optionsHi: ['यह सुधरता है', 'यह आमतौर पर गिरता है', 'यह बिल्कुल समान रहता है', 'यह दोगुना हो जाता है'],
            correctIndex: 1,
            explanation:
              'The same income buys less, so your ability to maintain your usual standard of living falls.',
            explanationHi:
              'समान आय कम खरीदती है, इसलिए आपके सामान्य जीवन स्तर को बनाए रखने की क्षमता गिर जाती है।',
          },
          {
            id: 'inf-b-5',
            prompt: 'Inflation is commonly measured using:',
            promptHi: 'मुद्रास्फीति आमतौर पर किसका उपयोग करके मापी जाती है:',
            options: ['A price index such as CPI', 'The number of shops', 'The length of queues', 'A single product’s price'],
            optionsHi: ['सीपीआई जैसा एक मूल्य सूचकांक', 'दुकानों की संख्या', 'कतारों की लंबाई', 'एकल उत्पाद की कीमत'],
            correctIndex: 0,
            explanation:
              'Indices like the Consumer Price Index track changes in the cost of a basket of goods and services.',
            explanationHi:
              'उपभोक्ता मूल्य सूचकांक जैसे सूचकांक वस्तुओं और सेवाओं की एक टोकरी की लागत में परिवर्तन को ट्रैक करते हैं।',
          },
          {
            id: 'inf-b-6',
            prompt: 'Which group is often hurt most by unexpected inflation?',
            promptHi: 'अप्रत्याशित मुद्रास्फीति से किस समूह को सबसे अधिक नुकसान होता है?',
            options: ['People holding large amounts of cash with no interest', 'People with no expenses', 'People who own only real estate', 'Everyone equally'],
            optionsHi: ['बिना ब्याज के बड़ी मात्रा में नकद रखने वाले लोग', 'जिनका कोई खर्च नहीं है', 'जो केवल रियल एस्टेट के मालिक हैं', 'सभी समान रूप से'],
            correctIndex: 0,
            explanation:
              'Cash loses purchasing power when prices rise, so people with idle cash are especially affected.',
            explanationHi:
              'कीमतें बढ़ने पर नकद की क्रय शक्ति कम हो जाती है, इसलिए निष्क्रिय नकद वाले लोग विशेष रूप से प्रभावित होते हैं।',
          },
        ],
      },
      {
        level: 'intermediate',
        ...LEVEL_TITLES.intermediate,
        titleHi: 'मध्यम',
        subtitleHi: 'यह व्यवहार में कैसे काम करता है',
        questions: [
          {
            id: 'inf-i-1',
            prompt: 'Real return means:',
            promptHi: 'वास्तविक रिटर्न का क्या अर्थ है:',
            options: [
              'The return before inflation',
              'The return after adjusting for inflation',
              'A guaranteed return',
              'The return on cash only',
            ],
            optionsHi: [
              'मुद्रास्फीति से पहले रिटर्न',
          'मुद्रास्फीति समायोजन के बाद रिटर्न',
          'एक गारंटीकृत रिटर्न',
          'केवल नकद पर रिटर्न',
            ],
            correctIndex: 1,
            explanation:
              'Real return is your investment return minus inflation, showing actual growth in purchasing power.',
            explanationHi:
              'वास्तविक रिटर्न आपके निवेश रिटर्न में से मुद्रास्फीति घटाकर प्राप्त होता है, जो क्रय शक्ति में वास्तविक वृद्धि दिखाता है।',
          },
          {
            id: 'inf-i-2',
            prompt: 'If an investment earns 7% and inflation is 5%, the approximate real return is:',
            promptHi: 'यदि एक निवेश 7% कमाता है और मुद्रास्फीति 5% है, तो अनुमानित वास्तविक रिटर्न है:',
            options: ['12%', '2%', '0%', '7%'],
            optionsHi: ['12%', '2%', '0%', '7%'],
            correctIndex: 1,
            explanation:
              'Approximately 7% minus 5% equals 2% real return; purchasing power grows by about 2%.',
            explanationHi:
              'लगभग 7% माइनस 5% बराबर 2% वास्तविक रिटर्न; क्रय शक्ति लगभग 2% बढ़ती है।',
          },
          {
            id: 'inf-i-3',
            prompt: 'Which asset is commonly used as a hedge against inflation?',
            promptHi: 'मुद्रास्फीति के खिलाफ बचाव के रूप में आमतौर पर किस परिसंपत्ति का उपयोग किया जाता है?',
            options: ['Only idle cash', 'Real estate or inflation-indexed bonds', 'A single speculative stock', 'Money under a mattress'],
            optionsHi: ['केवल निष्क्रिय नकद', 'रियल एस्टेट या मुद्रास्फीति-सूचकांकित बॉन्ड', 'एक एकल सट्टा शेयर', 'गद्दे के नीचे पैसा'],
            correctIndex: 1,
            explanation:
              'Assets like real estate or inflation-indexed bonds often hold or grow value alongside inflation.',
            explanationHi:
              'रियल एस्टेट या मुद्रास्फीति-सूचकांकित बॉन्ड जैसी परिसंपत्तियां अक्सर मुद्रास्फीति के साथ मूल्य रखती हैं या बढ़ाती हैं।',
          },
          {
            id: 'inf-i-4',
            prompt: 'Demand-pull inflation happens when:',
            promptHi: 'मांग-खिंचाव मुद्रास्फीति कब होती है:',
            options: ['Demand for goods exceeds supply', 'Supply exceeds demand', 'Prices fall everywhere', 'Nobody spends money'],
            optionsHi: ['वस्तुओं की मांग आपूर्ति से अधिक होती है', 'आपूर्ति मांग से अधिक होती है', 'कीमतें हर जगह गिरती हैं', 'कोई पैसे खर्च नहीं करता'],
            correctIndex: 0,
            explanation:
              'When demand outpaces supply, sellers can raise prices, creating demand-pull inflation.',
            explanationHi:
              'जब मांग आपूर्ति से आगे निकल जाती है, तो विक्रेता कीमतें बढ़ा सकते हैं, जिससे मांग-खिंचाव मुद्रास्फीति पैदा होती है।',
          },
          {
            id: 'inf-i-5',
            prompt: 'Cost-push inflation happens when:',
            promptHi: 'लागत-धक्का मुद्रास्फीति कब होती है:',
            options: ['Production costs rise and are passed to prices', 'Prices fall due to competition', 'Demand disappears', 'Only wages fall'],
            optionsHi: ['उत्पादन लागत बढ़ती है और कीमतों पर स्थानांतरित की जाती है', 'प्रतिस्पर्धा के कारण कीमतें गिरती हैं', 'मांग गायब हो जाती है', 'केवल मजदूरी गिरती है'],
            correctIndex: 0,
            explanation:
              'Higher input costs (such as oil or wages) lead producers to raise prices, creating cost-push inflation.',
            explanationHi:
              'उच्च इनपुट लागत (जैसे तेल या मजदूरी) उत्पादकों को कीमतें बढ़ाने के लिए प्रेरित करती है, जिससे लागत-धक्का मुद्रास्फीति पैदा होती है।',
          },
          {
            id: 'inf-i-6',
            prompt: 'Why might keeping all long-term savings in a low-interest account be risky during inflation?',
            promptHi: 'मुद्रास्फीति के दौरान सभी दीर्घकालिक बचत को कम-ब्याज वाले खाते में रखना जोखिम भरा क्यों हो सकता है?',
            options: ['The interest may be lower than inflation, eroding real value', 'The balance doubles automatically', 'The bank closes', 'There is no risk'],
            optionsHi: ['ब्याज मुद्रास्फीति से कम हो सकता है, वास्तविक मूल्य को खराब कर सकता है', 'शेष राशि स्वचालित रूप से दोगुनी हो जाती है', 'बैंक बंद हो जाता है', 'कोई जोखिम नहीं है'],
            correctIndex: 0,
            explanation:
              'If interest is below inflation, the money’s purchasing power declines even though the nominal balance grows.',
            explanationHi:
              'यदि ब्याज मुद्रास्फीति से कम है, तो पैसा की क्रय शक्ति गिरती है भले ही नाममात्र शेष राशि बढ़ती है।',
          },
        ],
      },
      {
        level: 'pro',
        ...LEVEL_TITLES.pro,
        titleHi: 'प्रो',
        subtitleHi: 'बारीकियां, व्यापार-बंद और रणनीति',
        questions: [
          {
            id: 'inf-p-1',
            prompt: 'Which measure best reflects the cost of living for urban households in India?',
            promptHi: 'भारत में शहरी परिवारों के रहने की लागत को सबसे अच्छा कौन सा माप दर्शाता है?',
            options: ['CPI (Consumer Price Index)', 'Only gold prices', 'Only stock prices', 'The number of ATMs'],
            optionsHi: ['सीपीआई (उपभोक्ता मूल्य सूचकांक)', 'केवल सोने की कीमतें', 'केवल शेयर की कीमतें', 'एटीएम की संख्या'],
            correctIndex: 0,
            explanation:
              'CPI tracks the price changes of a basket of goods and services typically bought by households.',
            explanationHi:
              'सीपीआई उन वस्तुओं और सेवाओं की मूल्य परिवर्तनों को ट्रैक करता है जो आमतौर पर परिवारों द्वारा खरीदी जाती हैं।',
          },
          {
            id: 'inf-p-2',
            prompt: 'Inflation-indexed bonds are designed to:',
            promptHi: 'मुद्रास्फीति-सूचकांकित बॉन्ड किसके लिए डिज़ाइन किए गए हैं:',
            options: ['Ignore inflation entirely', 'Adjust returns with inflation to protect purchasing power', 'Guarantee double-digit returns', 'Only pay in foreign currency'],
            optionsHi: ['मुद्रास्फीति को पूरी तरह से अनदेखा करना', 'क्रय शक्ति की रक्षा के लिए मुद्रास्फीति के साथ रिटर्न को समायोजित करना', 'दो अंकों के रिटर्न की गारंटी देना', 'केवल विदेशी मुद्रा में भुगतान करना'],
            correctIndex: 1,
            explanation:
              'These bonds adjust principal or interest with inflation so the investor’s real value is preserved.',
            explanationHi:
              'ये बॉन्ड मूलधन या ब्याज को मुद्रास्फीति के साथ समायोजित करते हैं ताकि निवेशक का वास्तविक मूल्य संरक्षित रहे।',
          },
          {
            id: 'inf-p-3',
            prompt: 'Stagflation refers to:',
            promptHi: 'स्टैगफ्लेशन किसे संदर्भित करता है:',
            options: ['High inflation combined with slow growth and high unemployment', 'Falling prices and fast growth', 'Stable prices only', 'No inflation at all'],
            optionsHi: ['धीमी वृद्धि और उच्च बेरोजगारी के साथ उच्च मुद्रास्फीति', 'गिरती कीमतें और तेज वृद्धि', 'केवल स्थिर कीमतें', 'बिल्कुल कोई मुद्रास्फीति नहीं'],
            correctIndex: 0,
            explanation:
              'Stagflation is the difficult combination of rising inflation, weak economic growth, and high unemployment.',
            explanationHi:
              'स्टैगफ्लेशन बढ़ती मुद्रास्फीति, कमजोर आर्थिक वृद्धि और उच्च बेरोजगारी का कठिन संयोजन है।',
          },
          {
            id: 'inf-p-4',
            prompt: 'To protect long-term goals from inflation, investments should generally:',
            promptHi: 'दीर्घकालिक लक्ष्यों को मुद्रास्फीति से बचाने के लिए, निवेश को आमतौर पर चाहिए:',
            options: ['Earn returns above inflation after taxes', 'Stay only in cash', 'Always chase the highest advertised rate', 'Ignore inflation'],
            optionsHi: ['कर के बाद मुद्रास्फीति से ऊपर रिटर्न कमाएं', 'केवल नकद में रहें', 'हमेशा सबसे अधिक विज्ञापित दर का पीछा करें', 'मुद्रास्फीति को अनदेखा करें'],
            correctIndex: 0,
            explanation:
              'Your post-tax returns should outpace inflation so your savings keep their real value.',
            explanationHi:
              'आपके कर-पश्चात रिटर्न मुद्रास्फीति से आगे निकलने चाहिए ताकि आपकी बचत अपना वास्तविक मूल्य बनाए रखे।',
          },
          {
            id: 'inf-p-5',
            prompt: 'Hyperinflation is:',
            promptHi: 'अतिमुद्रास्फीति क्या है:',
            options: ['Extremely rapid and out-of-control inflation', 'A brief price drop', 'Zero inflation', 'A type of tax'],
            optionsHi: ['अत्यधिक तेज और नियंत्रण से बाहर मुद्रास्फीति', 'कीमतों में संक्षिप्त गिरावट', 'शून्य मुद्रास्फीति', 'कर का एक प्रकार'],
            correctIndex: 0,
            explanation:
              'Hyperinflation is extremely rapid inflation that erodes money’s value very quickly and can destabilize an economy.',
            explanationHi:
              'अतिमुद्रास्फीति अत्यधिक तेज मुद्रास्फीति है जो बहुत जल्दी पैसे के मूल्य को खत्म कर देती है और एक अर्थव्यवस्था को अस्थिर कर सकती है।',
          },
          {
            id: 'inf-p-6',
            prompt: 'Why do lenders care about expected inflation when setting interest rates?',
            promptHi: 'ब्याज दरें निर्धारित करते समय ऋणदाता अपेक्षित मुद्रास्फीति की परवाह क्यों करते हैं?',
            options: ['They want rates to cover expected inflation and still earn real return', 'Inflation does not matter to lenders', 'They always charge zero', 'They prefer cash only'],
            optionsHi: ['वे दरें चाहते हैं जो अपेक्षित मुद्रास्फीति को कवर करें और फिर भी वास्तविक रिटर्न अर्जित करें', 'मुद्रास्फीति ऋणदाताओं के लिए मायने नहीं रखती', 'वे हमेशा शून्य शुल्क लेते हैं', 'वे केवल नकद पसंद करते हैं'],
            correctIndex: 0,
            explanation:
              'Lenders set interest rates to compensate for expected inflation and still earn a real return on the money lent.',
            explanationHi:
              'ऋणदाता अपेक्षित मुद्रास्फीति की भरपाई करने और उधार दी गई राशि पर वास्तविक रिटर्न अर्जित करने के लिए ब्याज दरें निर्धारित करते हैं।',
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
