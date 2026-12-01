export type QuizLevelId = 'beginner' | 'intermediate' | 'pro'

export interface QuizQuestion {
  id: string
  prompt: string
  promptHi: string
  options: readonly [string, string, string, string]
  optionsHi: readonly [string, string, string, string]
  correctIndex: number
  explanation: string
  explanationHi: string
}

export interface QuizLevel {
  id: QuizLevelId
  index: string
  title: string
  titleHi: string
  subtitle: string
  subtitleHi: string
  description: string
  descriptionHi: string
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
    titleHi: 'शुरुआती',
    subtitle: 'Basic Financial Literacy',
    subtitleHi: 'मूल वित्तीय साक्षरता',
    description: 'Build the everyday money habits every smart decision starts with.',
    descriptionHi: 'हर स्मार्ट निर्णय की शुरुआत रोज़ाना की पैसे की आदतों से होती है।',
    pointsPerCorrect: 10,
    maxPoints: 80,
    unlockAfter: null,
    questions: [
      {
        id: 'beginner-1',
        prompt: 'What is the main purpose of creating a budget?',
        promptHi: 'बजट बनाने का मुख्य उद्देश्य क्या है?',
        options: [
          'To spend all your income',
          'To plan income and expenses',
          'To increase your salary',
          'To avoid paying bills',
        ],
        optionsHi: [
          'अपनी सारी आय खर्च करना',
          'आय और खर्चों की योजना बनाना',
          'अपने वेतन को बढ़ाना',
          'बिलों के भुगतान से बचना',
        ],
        correctIndex: 1,
        explanation:
          'A budget matches the money coming in with the money going out, so you can plan spending and saving on purpose.',
        explanationHi:
          'बजट आने वाले पैसे को बाहर जाने वाले पैसे से मेल खाता है, ताकि आप उद्देश्यपूर्वक खर्च और बचत की योजना बना सकें।',
      },
      {
        id: 'beginner-2',
        prompt: 'Which of the following is an example of a need?',
        promptHi: 'निम्नलिखित में से कौन सी एक ज़रूरत का उदाहरण है?',
        options: ['A new gaming console', 'Designer shoes', 'Basic groceries', 'A luxury watch'],
        optionsHi: ['एक नया गेमिंग कंसोल', 'डिज़ाइनर जूते', 'बुनियादी किराने का सामान', 'एक लक्ज़री घड़ी'],
        correctIndex: 2,
        explanation:
          'Needs are the essentials required for daily life. Wants make life more enjoyable, but you can usually delay them.',
        explanationHi:
          'ज़रूरतें दैनिक जीवन के लिए आवश्यक चीज़ें हैं। इच्छाएं जीवन को अधिक सुखद बनाती हैं, लेकिन आप आमतौर पर उन्हें स्थगित कर सकते हैं।',
      },
      {
        id: 'beginner-3',
        prompt: 'What does saving money mean?',
        promptHi: 'पैसे की बचत करने का क्या मतलब है?',
        options: [
          'Spending money immediately',
          'Keeping aside a portion of income for future use',
          'Borrowing money from friends',
          'Buying expensive products',
        ],
        optionsHi: [
          'पैसे को तुरंत खर्च करना',
          'भविष्य के उपयोग के लिए आय का एक हिस्सा अलग रखना',
          'दोस्तों से पैसे उधार लेना',
          'महंगे उत्पाद खरीदना',
        ],
        correctIndex: 1,
        explanation:
          'Saving means deliberately setting part of your income aside instead of spending all of it now.',
        explanationHi:
          'बचत का अर्थ है अब सारा पैसा खर्च करने के बजाय जानबूझकर अपनी आय का कुछ हिस्सा अलग रखना।',
      },
      {
        id: 'beginner-4',
        prompt: 'What is an emergency fund?',
        promptHi: 'आपातकालीन निधि क्या है?',
        options: [
          'Money reserved for unexpected expenses',
          'Money used only for shopping',
          'A loan from a bank',
          'Money invested in luxury items',
        ],
        optionsHi: [
          'अप्रत्याशित खर्चों के लिए आरक्षित पैसा',
          'केवल खरीदारी के लिए उपयोग किया जाने वाला पैसा',
          'बैंक से एक ऋण',
          'लक्ज़री वस्तुओं में निवेश किया गया पैसा',
        ],
        correctIndex: 0,
        explanation:
          'An emergency fund is accessible money kept aside for surprises such as a medical bill, urgent repair, or a sudden loss of income.',
        explanationHi:
          'आपातकालीन निधि आसानी से उपलब्ध वह पैसा है जो अप्रत्याशित आश्चर्यों जैसे चिकित्सा बिल, तत्काल मरम्मत, या आय के अचानक नुकसान के लिए अलग रखा जाता है।',
      },
      {
        id: 'beginner-5',
        prompt: 'If your monthly income is ₹20,000 and your expenses are ₹15,000, how much remains?',
        promptHi: 'यदि आपकी मासिक आय ₹20,000 है और आपके खर्च ₹15,000 हैं, तो कितना शेष बचता है?',
        options: ['₹3,000', '₹4,000', '₹5,000', '₹6,000'],
        optionsHi: ['₹3,000', '₹4,000', '₹5,000', '₹6,000'],
        correctIndex: 2,
        explanation: '₹20,000 minus ₹15,000 leaves ₹5,000. That remainder can fund savings or future goals.',
        explanationHi: '₹20,000 में से ₹15,000 घटाने पर ₹5,000 शेष बचते हैं। यह शेष राशि बचत या भविष्य के लक्ष्यों के लिए उपयोग की जा सकती है।',
      },
      {
        id: 'beginner-6',
        prompt: 'What is inflation?',
        promptHi: 'मुद्रास्फीति क्या है?',
        options: [
          'A decrease in the price of all goods',
          'A general increase in prices over time',
          'An increase in salary every month',
          'A type of bank account',
        ],
        optionsHi: [
          'सभी वस्तुओं की कीमतों में कमी',
          'समय के साथ कीमतों में सामान्य वृद्धि',
          'हर महीने वेतन में वृद्धि',
          'बैंक खाते का एक प्रकार',
        ],
        correctIndex: 1,
        explanation:
          'Inflation is the general rise in prices over time. As it rises, the same amount of money buys fewer goods and services.',
        explanationHi:
          'मुद्रास्फीति समय के साथ कीमतों में सामान्य वृद्धि है। जैसे-जैसे यह बढ़ती है, समान राशि कम वस्तुएं और सेवाएं खरीदती है।',
      },
      {
        id: 'beginner-7',
        prompt: 'What does UPI stand for?',
        promptHi: 'UPI का फुल फॉर्म क्या है?',
        options: [
          'Unified Payments Interface',
          'Universal Payment Investment',
          'United Purchase Information',
          'Unified Personal Income',
        ],
        optionsHi: [
          'यूनिफाइड पेमेंट्स इंटरफेस',
          'यूनिवर्सल पेमेंट इन्वेस्टमेंट',
          'यूनाइटेड परचेज इंफॉर्मेशन',
          'यूनिफाइड पर्सनल इनकम',
        ],
        correctIndex: 0,
        explanation:
          'UPI stands for Unified Payments Interface, India’s system for instant bank-to-bank payments through a mobile app.',
        explanationHi:
          'UPI का अर्थ यूनिफाइड पेमेंट्स इंटरफेस है, जो भारत की मोबाइल ऐप के माध्यम से तत्काल बैंक-से-बैंक भुगतान की प्रणाली है।',
      },
      {
        id: 'beginner-8',
        prompt: 'What is the safest practice when making a digital payment?',
        promptHi: 'डिजिटल भुगतान करते समय सबसे सुरक्षित अभ्यास क्या है?',
        options: [
          'Sharing your UPI PIN with the receiver',
          'Clicking every payment link',
          'Keeping your UPI PIN private',
          'Sharing your OTP with callers',
        ],
        optionsHi: [
          'रिसीवर के साथ अपना UPI PIN साझा करना',
          'हर भुगतान लिंक पर क्लिक करना',
          'अपना UPI PIN निजी रखना',
          'कॉल करने वालों के साथ अपना OTP साझा करना',
        ],
        correctIndex: 2,
        explanation:
          'Your UPI PIN is like a password. Keep it private — no bank, receiver, or caller needs it to receive money.',
        explanationHi:
          'आपका UPI PIN एक पासवर्ड की तरह है। इसे निजी रखें — पैसे प्राप्त करने के लिए किसी बैंक, रिसीवर या कॉल करने वाले को इसकी आवश्यकता नहीं है।',
      },
    ],
  },
  {
    id: 'intermediate',
    index: '02',
    title: 'Intermediate',
    titleHi: 'मध्यम',
    subtitle: 'Practical Money Management',
    subtitleHi: 'व्यावहारिक धन प्रबंधन',
    description: 'Go from knowing the basics to making confident borrowing, saving, and investing choices.',
    descriptionHi: 'बुनियादी बातों को जानने से लेकर उधार लेने, बचत करने और निवेश के आत्मविश्वास भरे विकल्प चुनने तक।',
    pointsPerCorrect: 20,
    maxPoints: 120,
    unlockAfter: 'beginner',
    questions: [
      {
        id: 'intermediate-1',
        prompt: 'What is the meaning of interest in banking?',
        promptHi: 'बैंकिंग में ब्याज का क्या अर्थ है?',
        options: [
          'A fee or return calculated on money borrowed or deposited',
          'A shopping discount',
          'A type of tax',
          'A monthly salary',
        ],
        optionsHi: [
          'उधार लिए गए या जमा किए गए पैसे पर गणना किया गया शुल्क या रिटर्न',
          'खरीदारी पर छूट',
          'कर का एक प्रकार',
          'मासिक वेतन',
        ],
        correctIndex: 0,
        explanation:
          'Interest is the cost of borrowing money or the return earned for depositing it. It is usually calculated as a percentage over time.',
        explanationHi:
          'ब्याज पैसे उधार लेने की लागत या इसे जमा करने पर अर्जित रिटर्न है। यह आमतौर पर समय के प्रतिशत के रूप में गणना की जाती है।',
      },
      {
        id: 'intermediate-2',
        prompt: 'What is a Fixed Deposit (FD)?',
        promptHi: 'फिक्स्ड डिपॉजिट (एफडी) क्या है?',
        options: [
          'An account used only for shopping',
          'A deposit kept with a bank for a chosen period at an agreed interest rate',
          'A type of digital wallet',
          'A method of borrowing money',
        ],
        optionsHi: [
          'केवल खरीदारी के लिए उपयोग किया जाने वाला खाता',
          'एक सहमत ब्याज दर पर एक निश्चित अवधि के लिए बैंक में रखा गया जमा',
          'एक डिजिटल वॉलेट का प्रकार',
          'पैसे उधार लेने की एक विधि',
        ],
        correctIndex: 1,
        explanation:
          'In a fixed deposit, you keep a sum with a bank for a set period at an agreed interest rate. Withdrawing early can carry a penalty.',
        explanationHi:
          'फिक्स्ड डिपॉजिट में, आप एक सहमत ब्याज दर पर एक निश्चित अवधि के लिए बैंक में एक राशि रखते हैं। समय से पहले निकासी पर जुर्माना लग सकता है।',
      },
      {
        id: 'intermediate-3',
        prompt: 'What does diversification mean in investing?',
        promptHi: 'निवेश में विविधीकरण का क्या अर्थ है?',
        options: [
          'Investing all money in one company',
          'Spreading investments across different assets',
          'Keeping all money as cash',
          'Avoiding financial planning',
        ],
        optionsHi: [
          'सारा पैसा एक कंपनी में निवेश करना',
          'विभिन्न परिसंपत्तियों में निवेश फैलाना',
          'सारा पैसा नकद के रूप में रखना',
          'वित्तीय योजना से बचना',
        ],
        correctIndex: 1,
        explanation:
          'Diversification spreads money across different assets, so one poor-performing investment does not decide the outcome of your entire portfolio.',
        explanationHi:
          'विविधीकरण पैसे को विभिन्न परिसंपत्तियों में फैलाता है, ताकि एक खराब प्रदर्शन करने वाला निवेश आपके पूरे पोर्टफोलियो के परिणाम का निर्णय न करे।',
      },
      {
        id: 'intermediate-4',
        prompt: 'Which statement about investments is correct?',
        promptHi: 'निवेश के बारे में कौन सा कथन सही है?',
        options: [
          'All investments guarantee profits',
          'Higher returns always mean zero risk',
          'Investments involve different levels of risk',
          'Investing is the same as saving',
        ],
        optionsHi: [
          'सभी निवेश लाभ की गारंटी देते हैं',
          'उच्च रिटर्न का हमेशा अर्थ शून्य जोखिम होता है',
          'निवेश में जोखिम के विभिन्न स्तर शामिल होते हैं',
          'निवेश बचत के समान है',
        ],
        correctIndex: 2,
        explanation:
          'Every investment carries some level of risk. Higher potential returns usually come with a greater chance of loss or volatility.',
        explanationHi:
          'हर निवेश में कुछ स्तर का जोखिम होता है। उच्च संभावित रिटर्न आमतौर पर नुकसान या अस्थिरता की अधिक संभावना के साथ आते हैं।',
      },
      {
        id: 'intermediate-5',
        prompt: 'What is a credit score generally used for?',
        promptHi: 'क्रेडिट स्कोर आमतौर पर किसके लिए उपयोग किया जाता है?',
        options: [
          "Measuring a person's height",
          'Assessing creditworthiness',
          'Calculating monthly electricity bills',
          'Checking school grades',
        ],
        optionsHi: [
          'किसी व्यक्ति की लंबाई मापना',
          'ऋण योग्यता का आकलन करना',
          'मासिक बिजली के बिलों की गणना करना',
          'स्कूल ग्रेड जांचना',
        ],
        correctIndex: 1,
        explanation:
          'Lenders use credit scores to estimate how reliably a borrower is likely to repay. A stronger score can improve access to credit and its terms.',
        explanationHi:
          'ऋणदाता यह अनुमान लगाने के लिए क्रेडिट स्कोर का उपयोग करते हैं कि उधारकर्ता कितनी विश्वसनीयता से भुगतान करेगा। एक मजबूत स्कोर क्रेडिट तक पहुंच और उसकी शर्तों में सुधार कर सकता है।',
      },
      {
        id: 'intermediate-6',
        prompt: 'What is the best first step before taking a loan?',
        promptHi: 'ऋण लेने से पहले पहला सबसे अच्छा कदम क्या है?',
        options: [
          'Borrow the maximum amount available',
          'Understand the interest rate, fees and repayment terms',
          'Ignore the repayment schedule',
          'Choose the first lender you find',
        ],
        optionsHi: [
          'उपलब्ध अधिकतम राशि उधार लेना',
          'ब्याज दर, शुल्क और पुनर्भुगतान शर्तों को समझना',
          'पुनर्भुगतान अनुसूची को अनदेखा करना',
          'मिले पहले ऋणदाता को चुनना',
        ],
        correctIndex: 1,
        explanation:
          'Understand the full cost before signing: interest, processing fees, tenure, and what happens if a repayment is late.',
        explanationHi:
          'हस्ताक्षर करने से पहले पूरी लागत समझें: ब्याज, प्रसंस्करण शुल्क, अवधि, और यदि पुनर्भुगतान देर से होता है तो क्या होता है।',
      },
    ],
  },
  {
    id: 'pro',
    index: '03',
    title: 'Pro',
    titleHi: 'प्रो',
    subtitle: 'Advanced Financial Decision-Making',
    subtitleHi: 'उन्नत वित्तीय निर्णय लेना',
    description: 'Apply risk, inflation, and goal-based thinking to the money decisions that matter most.',
    descriptionHi: 'सबसे महत्वपूर्ण धन निर्णयों पर जोखिम, मुद्रास्फीति और लक्ष्य-आधारित सोच लागू करें।',
    pointsPerCorrect: 30,
    maxPoints: 180,
    unlockAfter: 'intermediate',
    questions: [
      {
        id: 'pro-1',
        prompt:
          'You want to buy an item worth ₹12,000 but have only ₹4,000 saved. What is the most sensible approach?',
        promptHi:
          'आप ₹12,000 मूल्य की एक वस्तु खरीदना चाहते हैं लेकिन आपके पास केवल ₹4,000 बचत है। सबसे समझदारी भरा दृष्टिकोण क्या है?',
        options: [
          'Take an unnecessary loan immediately',
          'Use all your emergency savings',
          'Make a saving plan and buy it when affordable',
          'Ignore your other expenses',
        ],
        optionsHi: [
          'तुरंत अनावश्यक ऋण लें',
          'अपनी सारी आपातकालीन बचत का उपयोग करें',
          'बचत योजना बनाएं और जब वहनीय हो तब खरीदें',
          'अपने अन्य खर्चों को अनदेखा करें',
        ],
        correctIndex: 2,
        explanation:
          'With ₹4,000 of ₹12,000 saved, plan how to save the remaining amount. Avoid unnecessary borrowing or draining the safety net you already have.',
        explanationHi:
          '₹12,000 में से ₹4,000 बचत के साथ, शेष राशि कैसे बचाई जाए इसकी योजना बनाएं। अनावश्यक उधार लेना या आपके पास पहले से मौजूद सुरक्षा काल को खत्म करने से बचें।',
      },
      {
        id: 'pro-2',
        prompt:
          'Suppose your monthly income is ₹40,000. Your essential expenses are ₹20,000, lifestyle expenses are ₹10,000 and savings are ₹5,000. What should you consider doing with the remaining ₹5,000?',
        promptHi:
          'मान लें आपकी मासिक आय ₹40,000 है। आपके आवश्यक खर्च ₹20,000, जीवनशैली खर्च ₹10,000 और बचत ₹5,000 है। शेष ₹5,000 का आप क्या करने पर विचार करेंगे?',
        options: [
          'Spend it without planning',
          'Review your financial goals and allocate it wisely',
          'Borrow another ₹5,000',
          'Ignore it completely',
        ],
        optionsHi: [
          'इसके बिना योजना बनाए खर्च करें',
          'अपने वित्तीय लक्ष्यों की समीक्षा करें और इसे बुद्धिमानी से आवंटित करें',
          'और ₹5,000 उधार लें',
          'इसे पूरी तरह अनदेखा करें',
        ],
        correctIndex: 1,
        explanation:
          'After essentials and existing savings are covered, the remaining ₹5,000 can be directed toward your goals or an extra buffer through a deliberate plan.',
        explanationHi:
          'ज़रूरतों और मौजूदा बचत को कवर करने के बाद, शेष ₹5,000 को एक जानबूझकर बनाई गई योजना के माध्यम से आपके लक्ष्यों या एक अतिरिक्त बफर की ओर निर्देशित किया जा सकता है।',
      },
      {
        id: 'pro-3',
        prompt:
          'If inflation increases but your savings earn no interest, what happens to the purchasing power of your money over time?',
        promptHi:
          'यदि मुद्रास्फीति बढ़ती है लेकिन आपकी बचत पर कोई ब्याज नहीं मिलता, तो समय के साथ आपके पैसे की क्रय शक्ति क्या होती है?',
        options: ['It increases', 'It remains exactly the same', 'It decreases', 'It doubles'],
        optionsHi: ['यह बढ़ती है', 'यह बिल्कुल समान रहती है', 'यह घटती है', 'यह दोगुनी हो जाती है'],
        correctIndex: 2,
        explanation:
          'If prices rise while your savings earn nothing, each rupee buys less. That means the purchasing power of your money falls over time.',
        explanationHi:
          'यदि कीमतें बढ़ती हैं जबकि आपकी बचत कुछ भी नहीं कमाती, तो प्रत्येक रुपया कम खरीदता है। इसका मतलब है कि समय के साथ आपके पैसे की क्रय शक्ति गिरती है।',
      },
      {
        id: 'pro-4',
        prompt: 'What is compound interest?',
        promptHi: 'चक्रवर्ती ब्याज क्या है?',
        options: [
          'Interest calculated only on the original amount',
          'Interest calculated on the principal and accumulated interest',
          'A fixed shopping discount',
          'Interest charged only on loans',
        ],
        optionsHi: [
          'केवल मूल राशि पर गणना किया गया ब्याज',
          'मूलधन और अर्जित ब्याज दोनों पर गणना किया गया ब्याज',
          'एक निश्चित खरीदारी छूट',
          'केवल ऋणों पर लगाया जाने वाला ब्याज',
        ],
        correctIndex: 1,
        explanation:
          'Compound interest is interest on both the original principal and the interest already earned. Over time, that can accelerate growth.',
        explanationHi:
          'चक्रवर्ती ब्याज मूलधन और पहले से अर्जित ब्याज दोनों पर ब्याज है। समय के साथ, यह वृद्धि को तेज कर सकता है।',
      },
      {
        id: 'pro-5',
        prompt: 'Why is maintaining an emergency fund important even if you have investments?',
        promptHi: 'यदि आपके पास निवेश हैं तब भी आपातकालीन निधि बनाए रखना क्यों महत्वपूर्ण है?',
        options: [
          'Because all investments can be withdrawn instantly without any risk',
          'Because an emergency fund provides accessible money for unexpected expenses',
          'Because it guarantees higher investment returns',
          'Because it eliminates all financial risks',
        ],
        optionsHi: [
          'क्योंकि सभी निवेशों को बिना किसी जोखिम के तुरंत निकाला जा सकता है',
          'क्योंकि एक आपातकालीन निधि अप्रत्याशित खर्चों के लिए सुलभ पैसा प्रदान करती है',
          'क्योंकि यह उच्च निवेश रिटर्न की गारंटी देती है',
          'क्योंकि यह सभी वित्तीय जोखिमों को खत्म कर देती है',
        ],
        correctIndex: 1,
        explanation:
          'Investments may need time to sell or may lose value during a downturn. An emergency fund gives you accessible money without disturbing long-term plans.',
        explanationHi:
          'निवेश बेचने में समय ले सकते हैं या मंदी के दौरान मूल्य खो सकते हैं। एक आपातकालीन निधि दीर्घकालिक योजनाओं को परेशान किए बिना सुलभ पैसा देती है।',
      },
      {
        id: 'pro-6',
        prompt:
          'Two investment options offer different potential returns and risks. What should an informed investor consider before choosing?',
        promptHi:
          'दो निवेश विकल्प अलग-अलग संभावित रिटर्न और जोखिम प्रदान करते हैं। चुनने से पहले एक सूचित निवेशक को क्या विचार करना चाहिए?',
        options: [
          'Only the highest advertised return',
          "Friends' recommendations alone",
          'Risk, time horizon, financial goals and personal circumstances',
          'The most popular investment option',
        ],
        optionsHi: [
          'केवल सबसे अधिक विज्ञापित रिटर्न',
          'केवल दोस्तों की सिफारिशें',
          'जोखिम, समय क्षितिज, वित्तीय लक्ष्य और व्यक्तिगत परिस्थितियां',
          'सबसे लोकप्रिय निवेश विकल्प',
        ],
        correctIndex: 2,
        explanation:
          'An informed choice weighs risk, time horizon, goals, and personal circumstances — not just the highest advertised return or what is popular.',
        explanationHi:
          'एक सूचित विकल्प जोखिम, समय क्षितिज, लक्ष्यों और व्यक्तिगत परिस्थितियों का वजन रखता है — न कि केवल सबसे अधिक विज्ञापित रिटर्न या जो लोकप्रिय है।',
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
