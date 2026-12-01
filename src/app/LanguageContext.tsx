import { createContext, useContext, useCallback, useState, useEffect, type ReactNode } from 'react'
import type { JSX } from 'react'

export type Language = 'en' | 'hi'

interface LanguageContextValue {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const STORAGE_KEY = 'moneylama.language'

const UI_TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    'profile.language': 'Language',
    'profile.language.subtitle': 'Choose the language for questions and summaries',
    'profile.reset.demo': 'Reset demo',
    'profile.reset.progress': 'Reset progress',
    'profile.signout': 'Return to welcome',
    'profile.back': 'Back to my dashboard',
    'profile.demo.label': 'Demo',
    'profile.local.label': 'Local',
    'nav.overview': 'Overview',
    'nav.lesson': 'Lesson',
    'nav.budget': 'Budget',
    'nav.invest': 'Invest',
    'nav.dream': 'Dream Mode',
    'nav.live': 'Live',
    'nav.soon': 'Soon',
    'nav.continue': 'Continue the journey',
    'nav.points': 'Llama Points',
    'nav.streak': '-day streak',
    'nav.today.complete': "Today's challenge complete",
    'nav.keep.fire': "Keep the fire alive",
    'nav.profile.title': 'Phase 1 · Foundation',
    'header.safe': 'Safe, simulated space',
    'header.vault': 'Vault',
    'topic.start': 'Start topic',
    'topic.start.learning': 'Start learning',
    'topic.back.topics': 'Back to topics',
    'topic.reading.time': 'Reading time',
    'topic.what.you.learn': 'What you will learn',
    'topic.revisit': 'You can revisit this introduction at any time from the topic list.',
    'topic.level.mastered': 'Level mastered',
    'topic.tap.start': 'Tap to start this level',
    'topic.best.of': 'Level mastered · best {{best}} of 6',
    'lesson.heading': 'Three levels. One sharper money mind.',
    'lesson.subtitle': 'Twenty questions across budgeting, banking, investing and risk. Lesson from instant feedback, earn Llama Points for first-time correct answers, and unlock the next level as you go.',
    'lesson.mastered': 'concepts mastered',
    'lesson.levels.cleared': 'Levels cleared',
    'lesson.accuracy': 'Quiz accuracy',
    'lesson.available.next': 'Available next',
    'lesson.full.cleared': 'Full path cleared',
    'lesson.start': 'Start {{title}}',
    'lesson.review': 'Review levels',
    'lesson.open.topics': 'Open topics',
    'lesson.pick.topic': 'Pick a topic, choose your level',
    'lesson.disclaimer': 'MoneyLlama is an educational demo. Quiz rewards are illustrative Llama Points, not cash or real financial returns. No banking credentials are requested.',
    'common.ok': 'OK',
    'common.cancel': 'Cancel',
    'common.yes': 'Yes',
    'common.no': 'No',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.close': 'Close',
    'profile.time.spent': 'Time spent',
    'quiz.topic.levels': 'Topic levels',
    'quiz.question.of': 'Question {{current}} of {{total}}',
    'quiz.explanation.unlocked': 'Explanation unlocked',
    'quiz.choose.answer': 'Choose one answer',
    'quiz.single.choice': 'Single choice',
    'quiz.correct': 'Correct — nicely done.',
    'quiz.incorrect': 'Not quite. Here is the key.',
    'quiz.correct.answer': 'Correct answer:',
    'quiz.pick.answer': 'Pick one answer to reveal the explanation. Your answer cannot be changed.',
    'quiz.lp.mastered': '+10 LP for a newly mastered correct answer',
    'quiz.finish.all': 'Finish all questions to complete the level.',
    'quiz.see.result': 'See my result',
    'quiz.next.question': 'Next question',
    'quiz.leave.title': 'Leave this quiz?',
    'quiz.leave.body': 'Your answers in this attempt are not saved until you reach the results screen. Points are awarded only after completing every question.',
    'quiz.keep.learning': 'Keep learning',
    'quiz.leave.quiz': 'Leave quiz',
    'quiz.level.completed': 'Level completed',
    'quiz.stat.correct': 'Correct',
    'quiz.stat.incorrect': 'Incorrect',
    'quiz.stat.accuracy': 'Accuracy',
    'quiz.lp.earned': 'Llama Points earned',
    'quiz.lp.new.correct': 'New correct answers added to your total',
    'quiz.lp.total': 'Total Llama Points',
    'quiz.level.record': 'Level record: {{earned}} of {{max}} LP earned',
    'quiz.retake': 'Retake this level',
    'quiz.back.levels': 'Back to levels',
    'quiz.points.note': 'Points are awarded once per question. Retaking a level can raise your accuracy and unlock new mastery, but already-earned LP will not be added again. All quiz rewards are illustrative demo points.',
  },
  hi: {
    'profile.language': 'भाषा',
    'profile.language.subtitle': 'प्रश्नों और सारांशों के लिए भाषा चुनें',
    'profile.reset.demo': 'डेमो रीसेट करें',
    'profile.reset.progress': 'प्रगति रीसेट करें',
    'profile.signout': 'वापसी पर लौटें',
    'profile.back': 'अपने डैशबोर्ड पर वापस जाएँ',
    'profile.time.spent': 'समय व्यतीत',
    'profile.demo.label': 'डेमो',
    'profile.local.label': 'स्थानीय',
    'nav.overview': 'अवलोकन',
    'nav.lesson': 'पाठ',
    'nav.budget': 'बजट',
    'nav.invest': 'निवेश',
    'nav.dream': 'सपना मोड',
    'nav.live': 'लाइव',
    'nav.soon': 'जल्द',
    'nav.continue': 'यात्रा जारी रखें',
    'nav.points': 'लामा पॉइंट्स',
    'nav.streak': '-दिन की स्ट्रीक',
    'nav.today.complete': "आज का चैलेंज पूरा",
    'nav.keep.fire': "आग जलाए रखें",
    'nav.profile.title': 'चरण 1 · आधार',
    'header.safe': 'सुरक्षित, सिम्युलेटेड स्थान',
    'header.vault': 'तिजोरी',
    'topic.start': 'विषय शुरू करें',
    'topic.start.learning': 'सीखना शुरू करें',
    'topic.back.topics': 'विषयों पर वापस जाएँ',
    'topic.reading.time': 'पढ़ने का समय',
    'topic.what.you.learn': 'आप क्या सीखेंगे',
    'topic.revisit': 'आप कभी भी विषय सूची से इस परिचय पर वापस जा सकते हैं।',
    'topic.level.mastered': 'स्तर पूरा हुआ',
    'topic.tap.start': 'इस स्तर को शुरू करने के लिए टैप करें',
    'topic.best.of': 'स्तर पूरा हुआ · सर्वश्रेष्ठ {{best}} 6 में से',
    'lesson.heading': 'तीन पाठ। एक अधिक तेज़ धन मन।',
    'lesson.subtitle': 'बजटिंग, बैंकिंग, निवेश और जोखिम में बीस प्रश्न। तत्काल प्रतिक्रिया से पाठ लें, पहले सही उत्तर के लिए लामा पॉइंट्स कमाएँ, और आगे बढ़ते हुए अगले स्तर को अनलॉक करें।',
    'lesson.mastered': 'अवधारणाओं में महारत हासिल',
    'lesson.levels.cleared': 'स्तर साफ़ किए गए',
    'lesson.accuracy': 'क्विज़ सटीकता',
    'lesson.available.next': 'अगला उपलब्ध',
    'lesson.full.cleared': 'पूरा रास्ता साफ़',
    'lesson.start': '{{title}} शुरू करें',
    'lesson.review': 'स्तरों की समीक्षा करें',
    'lesson.open.topics': 'विषय खोलें',
    'lesson.pick.topic': 'एक विषय चुनें, अपना स्तर चुनें',
    'lesson.disclaimer': 'मनीलामा एक शैक्षिक डेमो है। क्विज़ पुरस्कार illustrative लामा पॉइंट्स हैं, नकद या वास्तविक वित्तीय रिटर्न नहीं। कोई बैंकिंग क्रेडेंशियल अनुरोध नहीं किया गया है।',
    'quiz.topic.levels': 'विषय स्तर',
    'quiz.question.of': 'प्रश्न {{current}} {{total}} में से',
    'quiz.explanation.unlocked': 'व्याख्या अनलॉक',
    'quiz.choose.answer': 'एक उत्तर चुनें',
    'quiz.single.choice': 'एकल विकल्प',
    'quiz.correct': 'सही — बढ़िया किया।',
    'quiz.incorrect': 'बिल्कुल नहीं। यहां मुख्य बात है।',
    'quiz.correct.answer': 'सही उत्तर:',
    'quiz.pick.answer': 'व्याख्या प्रकट करने के लिए एक उत्तर चुनें। आपका उत्तर बदला नहीं जा सकता।',
    'quiz.lp.mastered': 'एक नए महारत हासिल सही उत्तर के लिए +10 एलपी',
    'quiz.finish.all': 'स्तर पूरा करने के लिए सभी प्रश्नों का उत्तर दें।',
    'quiz.see.result': 'मेरा परिणाम देखें',
    'quiz.next.question': 'अगला प्रश्न',
    'quiz.leave.title': 'क्विज़ छोड़ें?',
    'quiz.leave.body': 'परिणाम स्क्रीन तक पहुंचने तक इस प्रयास के आपके उत्तर सहेजे नहीं जाते। हर प्रश्न पूरा करने के बाद ही पॉइंट्स दिए जाते हैं।',
    'quiz.keep.learning': 'सीखते रहें',
    'quiz.leave.quiz': 'क्विज़ छोड़ें',
    'quiz.level.completed': 'स्तर पूरा हुआ',
    'quiz.stat.correct': 'सही',
    'quiz.stat.incorrect': 'गलत',
    'quiz.stat.accuracy': 'सटीकता',
    'quiz.lp.earned': 'कमाए गए लामा पॉइंट्स',
    'quiz.lp.new.correct': 'आपके कुल में जोड़े गए नए सही उत्तर',
    'quiz.lp.total': 'कुल लामा पॉइंट्स',
    'quiz.level.record': 'स्तर रिकॉर्ड: {{earned}} {{max}} में से एलपी कमाए गए',
    'quiz.retake': 'इस स्तर को दोबारा दें',
    'quiz.back.levels': 'स्तरों पर वापस जाएँ',
    'quiz.points.note': 'प्रति प्रश्न एक बार पॉइंट्स दिए जाते हैं। स्तर को दोबारा देने से आपकी सटीकता बढ़ सकती है और नई महारत अनलॉक हो सकती है, लेकिन पहले से कमाए गए एलपी फिर से नहीं जोड़े जाएंगे। सभी क्विज़ पुरस्कार illustrative डेमो पॉइंट्स हैं।',
  },
}

function defaultT(key: string): string {
  return key
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    return { language: 'en', setLanguage: () => {}, t: defaultT }
  }
  return ctx
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }): JSX.Element {
  const [language, setLanguageState] = useState<Language>('en')

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved === 'en' || saved === 'hi') {
        setLanguageState(saved)
      }
    } catch {
      // ignore storage errors
    }
  }, [])

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang)
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // ignore storage errors
    }
  }, [])

  const t = useCallback(
    (key: string): string => {
      return UI_TRANSLATIONS[language]?.[key] ?? key
    },
    [language],
  )

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}
