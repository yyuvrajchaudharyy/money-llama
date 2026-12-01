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
  headingHi: string
  summary: string
  summaryHi: string
  illustration: string
  readingTime: string
  readingTimeHi: string
}

export const TOPIC_INTRODUCTIONS: readonly TopicIntroduction[] = [
  {
    id: 'compound-interest',
    topicId: 'compound-interest',
    heading: 'Make Your Money Grow on Its Own',
    headingHi: 'अपने पैसे को अपने आप बढ़ाएं',
    summary:
      'Compound interest is the process of earning interest not only on your original investment but also on the interest you have already earned. This creates a snowball effect, allowing your money to grow faster over time. For example, if you invest ₹10,000 and earn 10% annually, you will have ₹11,000 after one year. In the next year, you earn interest on ₹11,000 instead of just ₹10,000. The longer you stay invested, the greater the potential benefit. Time, consistency, and reinvestment are the key ingredients of compounding. It is one of the most powerful concepts in long-term wealth creation.',
    summaryHi:
      'चक्रवर्ती ब्याज वह प्रक्रिया है जिसमें न केवल आपके मूल निवेश पर बल्कि आपके द्वारा पहले ही कमाए गए ब्याज पर भी ब्याज कमाया जाता है। इससे स्नोबॉल प्रभाव पैदा होता है, जिससे आपका पैसा समय के साथ तेजी से बढ़ता है। उदाहरण के लिए, यदि आप ₹10,000 का निवेश करते हैं और 10% वार्षिक ब्याज कमाते हैं, तो एक साल बाद आपके पास ₹11,000 होंगे। अगले वर्ष, आप केवल ₹10,000 पर नहीं बल्कि ₹11,000 पर ब्याज कमाते हैं। आप जितने अधिक समय तक निवेशित रहेंगे, संभावित लाभ उतना ही अधिक होगा। समय, निरंतरता और पुनर्निवेश चक्रवर्धन की मुख्य सामग्री हैं। यह दीर्घकालिक धन सृजन की सबसे शक्तिशाली अवधारणाओं में से एक है।',
    illustration: 'TrendingUp',
    readingTime: '~1 min read',
    readingTimeHi: '~1 मिनट पढ़ें',
  },
  {
    id: 'sips-mutual-funds',
    topicId: 'sips-mutual-funds',
    heading: 'Small Investments, Bigger Possibilities',
    headingHi: 'छोटे निवेश, बड़ी संभावनाएं',
    summary:
      'A Systematic Investment Plan (SIP) is a method of investing a fixed amount of money regularly in a mutual fund, usually monthly. Instead of investing a large amount at once, you can start with smaller contributions and build your investment over time. SIPs encourage financial discipline and help you invest consistently regardless of market conditions. They also benefit from rupee cost averaging, where you purchase more mutual fund units when prices are low and fewer when prices are high. SIPs do not guarantee profits or protect against market losses. However, they can help investors develop a long-term investment habit and work towards financial goals.',
    summaryHi:
      'एक व्यवस्थित निवेश योजना (एसआईपी) म्यूचुअल फंड में नियमित रूप से एक निश्चित राशि का निवेश करने की एक विधि है, आमतौर पर मासिक। एक बार में बड़ी राशि निवेश करने के बजाय, आप छोटे योगदान से शुरू कर सकते हैं और समय के साथ अपना निवेश बना सकते हैं। एसआईपी वित्तीय अनुशासन को प्रोत्साहित करते हैं और बाजार की स्थिति की परवाह किए बिना लगातार निवेश करने में मदद करते हैं। वे रुपया लागत औसतन से भी लाभान्वित होते हैं, जहां आप कीमतें कम होने पर अधिक म्यूचुअल फंड इकाइयां खरीदते हैं और कीमतें अधिक होने पर कम खरीदते हैं। एसआईपी मुनाफे की गारंटी नहीं देते या बाजार नुकसान से सुरक्षा प्रदान नहीं करते। हालांकि, वे निवेशकों को दीर्घकालिक निवेश की आदत विकसित करने और वित्तीय लक्ष्यों की ओर काम करने में मदद कर सकते हैं।',
    illustration: 'Clock',
    readingTime: '~1 min read',
    readingTimeHi: '~1 मिनट पढ़ें',
  },
  {
    id: 'mutual-funds',
    topicId: 'sips-mutual-funds',
    heading: 'Let Your Money Work Together',
    headingHi: 'अपने पैसे को एक साथ काम करने दें',
    summary:
      'A mutual fund is an investment option that collects money from multiple investors and invests it in assets such as stocks, bonds, or money market instruments. A professional fund manager manages the collected money according to the fund\'s investment objective. When you invest in a mutual fund, you receive units representing your share of the fund. Different mutual funds have different objectives, risks, and return potential. Equity funds generally invest in stocks, debt funds invest mainly in fixed-income securities, and hybrid funds combine different asset classes. Mutual funds make investing accessible and offer diversification, but their returns are not guaranteed and their value can fluctuate.',
    summaryHi:
      'म्यूचुअल फंड एक निवेश विकल्प है जो कई निवेशकों से धन एकत्र करता है और इसे शेयरों, बॉन्ड या मुद्रा बाजार उपकरण जैसी संपत्तियों में निवेश करता है। एक पेशेवर फंड मैनेजर फंड के निवेश उद्देश्य के अनुसार एकत्रित धन का प्रबंधन करता है। जब आप म्यूचुअल फंड में निवेश करते हैं, तो आपको फंड में अपने हिस्से का प्रतिनिधित्व करने वाली इकाइयां प्राप्त होती हैं। विभिन्न म्यूचुअल फंड के विभिन्न उद्देश्य, जोखिम और रिटर्न की संभावना होती है। इक्विटी फंड आमतौर पर शेयरों में निवेश करते हैं, डेट फंड मुख्य रूप से निश्चित-आय वाली प्रतिभूतियों में निवेश करते हैं, और हाइब्रिड फंड विभिन्न परिसंपत्ति वर्गों को संयोजित करते हैं। म्यूचुअल फंड निवेश को सुलभ बनाते हैं और विविधीकरण प्रदान करते हैं, लेकिन उनके रिटर्न की गारंटी नहीं है और उनका मूल्य उतार-चढ़ाव कर सकता है।',
    illustration: 'Share2',
    readingTime: '~1 min read',
    readingTimeHi: '~1 मिनट पढ़ें',
  },
  {
    id: 'smarter-funds',
    topicId: 'smarter-spending',
    heading: 'Choose Investments with Intelligence',
    headingHi: 'बुद्धिमानी से निवेश चुनें',
    summary:
      'Smarter fund selection means understanding what you are investing in instead of choosing a mutual fund simply because it has delivered high returns recently. A good investment decision considers your financial goals, investment time horizon, risk tolerance, fund category, expense ratio, and consistency of performance. It is also important to understand the fund manager\'s strategy, portfolio composition, and benchmark performance. Different funds serve different purposes, so the most popular or highest-returning fund is not automatically the right choice. Learning how to compare funds helps you make more informed decisions, avoid unnecessary risks, and select investments that align with your long-term financial objectives.',
    summaryHi:
      'स्मार्ट फंड चयन का अर्थ है यह समझना कि आप क्या निवेश कर रहे हैं, बजाय इसके कि आप केवल हाल ही में उच्च रिटर्न देने के कारण एक म्यूचुअल फंड चुन लें। एक अच्छा निवेश निर्णय आपके वित्तीय लक्ष्यों, निवेश समय क्षितिज, जोखिम सहनशीलता, फंड श्रेणी, व्यय अनुपात और प्रदर्शन की निरंतरता पर विचार करता है। फंड मैनेजर की रणनीति, पोर्टफोलियो संरचना और बेंचमार्क प्रदर्शन को समझना भी महत्वपूर्ण है। विभिन्न फंड विभिन्न उद्देश्यों की पूर्ति करते हैं, इसलिए सबसे लोकप्रिय या उच्चतम रिटर्न देने वाला फंड स्वचालित रूप से सही विकल्प नहीं है। फंडों की तुलना करना सीखने से आपको अधिक सूचित निर्णय लेने, अनावश्यक जोखिमों से बचने और अपने दीर्घकालिक वित्तीय उद्देश्यों के अनुरूप निवेश चुनने में मदद मिलती है।',
    illustration: 'Brain',
    readingTime: '~1 min read',
    readingTimeHi: '~1 मिनट पढ़ें',
  },
  {
    id: 'tax-basics',
    topicId: 'tax-basics',
    heading: 'Understand Taxes, Keep More of Your Money',
    headingHi: 'करों को समझें, अपने पैसे को अधिक रखें',
    summary:
      'Taxes are payments individuals and businesses make to the government to support public services and national development. Understanding basic taxation helps you manage your income, savings, and investments more effectively. In India, income tax depends on factors such as your taxable income, applicable tax regime, deductions, and exemptions. Investments can also have tax implications. For example, capital gains from mutual funds may be taxed differently depending on the type of fund and holding period. Certain investments may offer tax benefits under applicable provisions, subject to eligibility and prevailing laws. Understanding tax basics helps you plan your finances responsibly and avoid unexpected tax liabilities.',
    summaryHi:
      'कर भुगतान हैं जो व्यक्ति और व्यवसाय सार्वजनिक सेवाओं और राष्ट्रीय विकास का समर्थन करने के लिए सरकार को करते हैं। मूल कराधान को समझने से आप अपनी आय, बचत और निवेश को अधिक प्रभावी ढंग से प्रबंधित कर सकते हैं। भारत में, आयकर आपकी कर योग्य आय, लागू कर शासन, कटौती और छूट जैसे कारकों पर निर्भर करता है। निवेश के भी कर प्रभाव हो सकते हैं। उदाहरण के लिए, म्यूचुअल फंड से पूंजीगत लाभ पर फंड के प्रकार और धारण अवधि के आधार पर अलग-अलग कर लग सकता है। कुछ निवेश लागू प्रावधानों के तहत कर लाभ प्रदान कर सकते हैं, जो पात्रता और प्रचलित कानूनों के अधीन हैं। कर मूल बातों को समझने से आप जिम्मेदारी से अपनी वित्तीय योजना बना सकते हैं और अप्रत्याशित कर देनदारियों से बच सकते हैं।',
    illustration: 'FileText',
    readingTime: '~1 min read',
    readingTimeHi: '~1 मिनट पढ़ें',
  },
  {
    id: 'risk',
    topicId: 'risk-diversification',
    heading: 'Understand What You Could Lose Before You Invest',
    headingHi: 'निवेश करने से पहले समझें कि आप क्या खो सकते हैं',
    summary:
      'Investment risk refers to the possibility that an investment may lose value or deliver returns different from what you expected. Every investment carries some level of risk, although the type and degree vary. Equity investments can fluctuate significantly due to market conditions, economic changes, and company performance. Debt investments may face interest rate risk and credit risk. Your personal risk tolerance depends on factors such as financial goals, investment duration, income stability, and ability to handle losses. Understanding risk does not mean avoiding every risky investment. It means recognizing potential uncertainties, choosing investments carefully, and making decisions that match your financial situation.',
    summaryHi:
      'निवेश जोखिम उस संभावना को संदर्भित करता है कि कोई निवेश मूल्य खो सकता है या आपकी अपेक्षा से अलग रिटर्न दे सकता है। प्रत्येक निवेश में कुछ स्तर का जोखिम होता है, भले ही प्रकार और डिग्री भिन्न हो। इक्विटी निवेश बाजार की स्थितियों, आर्थिक परिवर्तनों और कंपनी के प्रदर्शन के कारण महत्वपूर्ण रूप से उतार-चढ़ाव कर सकते हैं। ऋण निवेश ब्याज दर जोखिम और क्रेडिट जोखिम का सामना कर सकते हैं। आपकी व्यक्तिगत जोखिम सहनशीलता वित्तीय लक्ष्यों, निवेश अवधि, आय स्थिरता और नुकसान को संभालने की क्षमता जैसे कारकों पर निर्भर करती है। जोखिम को समझने का अर्थ हर जोखिम भरे निवेश से बचना नहीं है। इसका अर्थ संभावित अनिश्चितताओं को पहचानना, ध्यान से निवेश चुनना और अपनी वित्तीय स्थिति से मेल खाने वाले निर्णय लेना है।',
    illustration: 'AlertTriangle',
    readingTime: '~1 min read',
    readingTimeHi: '~1 मिनट पढ़ें',
  },
  {
    id: 'diversification',
    topicId: 'risk-diversification',
    heading: "Don't Put All Your Eggs in One Basket",
    headingHi: 'अपने सभी अंडे एक टोकरी में न रखें',
    summary:
      'Diversification is an investment strategy that involves spreading your money across different assets, industries, companies, or investment categories instead of putting everything into one place. The main purpose is to reduce the impact of poor performance from any single investment on your overall portfolio. For example, an investor may distribute money across equity funds, debt funds, gold, and other assets. If one investment performs poorly, others may help balance the overall impact. Diversification does not eliminate market risk or guarantee profits, but it can help manage portfolio volatility. A well-diversified portfolio should reflect your financial goals, investment horizon, and risk tolerance.',
    summaryHi:
      'विविधीकरण एक निवेश रणनीति है जिसमें अपने पैसे को एक ही जगह रखने के बजाय विभिन्न परिसंपत्तियों, उद्योगों, कंपनियों या निवेश श्रेणियों में फैलाना शामिल है। इसका मुख्य उद्देश्य आपके समग्र पोर्टफोलियो पर किसी एकल निवेश के खराब प्रदर्शन के प्रभाव को कम करना है। उदाहरण के लिए, एक निवेशक इक्विटी फंड, ऋण फंड, सोने और अन्य परिसंपत्तियों में धन वितरित कर सकता है। यदि एक निवेश खराब प्रदर्शन करता है, तो अन्य समग्र प्रभाव को संतुलित करने में मदद कर सकते हैं। विविधीकरण बाजार जोखिम को समाप्त नहीं करता या मुनाफे की गारंटी नहीं देता, लेकिन यह पोर्टफोलियो अस्थिरता को प्रबंधित करने में मदद कर सकता है। एक अच्छी तरह से विविधीकृत पोर्टफोलियो आपके वित्तीय लक्ष्यों, निवेश क्षितिज और जोखिम सहनशीलता को दर्शाना चाहिए।',
    illustration: 'PieChart',
    readingTime: '~1 min read',
    readingTimeHi: '~1 मिनट पढ़ें',
  },
  {
    id: 'inflation',
    topicId: 'inflation',
    heading: 'Understand Why Money Loses Its Purchasing Power',
    headingHi: 'समझें कि पैसा अपनी क्रय शक्ति क्यों खोता है',
    summary:
      'Inflation refers to the general increase in the prices of goods and services over time. As inflation rises, the purchasing power of money decreases, meaning the same amount of money buys fewer things than before. For example, something that costs ₹100 today may cost ₹110 in the future if prices increase by 10%. Inflation affects everyday expenses, savings, and long-term financial goals. Keeping all your money in an account that earns less than the inflation rate can reduce its real value over time. Understanding inflation helps you make better financial decisions and recognize why long-term financial planning should consider both investment returns and rising living costs.',
    summaryHi:
      'मुद्रास्फीति समय के साथ वस्तुओं और सेवाओं की कीमतों में सामान्य वृद्धि को संदर्भित करती है। जैसे-जैसे मुद्रास्फीति बढ़ती है, पैसे की क्रय शक्ति कम हो जाती है, जिसका अर्थ है कि वही राशि पहले की तुलना में कम चीजें खरीदती है। उदाहरण के लिए, आज ₹100 में जो वस्तु मिलती है, वह भविष्य में ₹110 की हो सकती है यदि कीमतों में 10% की वृद्धि होती है। मुद्रास्फीति दैनिक खर्चों, बचत और दीर्घकालिक वित्तीय लक्ष्यों को प्रभावित करती है। यदि आप अपने सभी पैसे ऐसे खाते में रखते हैं जो मुद्रास्फीति दर से कम ब्याज कमाता है, तो समय के साथ इसका वास्तविक मूल्य कम हो सकता है। मुद्रास्फीति को समझने से आप बेहतर वित्तीय निर्णय ले सकते हैं और पहचान सकते हैं कि दीर्घकालिक वित्तीय योजना में निवेश रिटर्न और बढ़ती जीवनयापन लागत दोनों पर विचार किया जाना चाहिए।',
    illustration: 'Thermometer',
    readingTime: '~1 min read',
    readingTimeHi: '~1 मिनट पढ़ें',
  },
]

export function getTopicIntroduction(
  introductionId: TopicIntroductionId,
  language: 'en' | 'hi' = 'en',
): TopicIntroduction {
  const base = TOPIC_INTRODUCTIONS.find((t) => t.id === introductionId) ?? TOPIC_INTRODUCTIONS[0]
  if (language === 'hi') {
    return {
      ...base,
      heading: base.headingHi,
      summary: base.summaryHi,
      readingTime: base.readingTimeHi,
    }
  }
  return base
}
