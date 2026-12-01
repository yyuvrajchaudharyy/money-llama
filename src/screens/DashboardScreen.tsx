import { useEffect, useState } from 'react'
import { useApp } from '../app/AppContext'
import { DEMO_USER, type PillarId } from '../data/demo'
import { BottomNav, type DashboardTab } from '../components/dashboard/BottomNav'
import { DailyChallengeCard } from '../components/dashboard/DailyChallengeCard'
import { DemoSnapshot } from '../components/dashboard/DemoSnapshot'
import { DesktopHeader } from '../components/dashboard/DesktopHeader'
import { DreamCard } from '../components/dashboard/DreamCard'
import { GreetingCard } from '../components/dashboard/GreetingCard'
import { LearningCard } from '../components/dashboard/LearningCard'
import { MobileHeader } from '../components/dashboard/MobileHeader'
import { PillarGrid } from '../components/dashboard/PillarGrid'
import { PointsCard } from '../components/dashboard/PointsCard'
import { ProfileModal } from '../components/dashboard/ProfileModal'
import { VoucherModal } from '../components/rewards/VoucherModal'
import { RoadmapModal } from '../components/dashboard/RoadmapModal'
import { Sidebar } from '../components/dashboard/Sidebar'
import { WeeklyPulseCard } from '../components/dashboard/WeeklyPulseCard'
import { LessonScreen } from '../components/lesson/LessonScreen'
import { DreamModeScreen } from '../components/dream/DreamModeScreen'
import { InvestmentScreen } from './InvestmentScreen'
import { BudgetScreen } from './BudgetScreen'
import { getQuizSummary } from '../lib/quizProgress'

type DashboardSection = 'home' | 'lesson' | 'budget' | 'investment' | 'dream'

export function DashboardScreen() {
  const { session, points, challengeAwarded, quiz, isDemo } = useApp()
  const [previewId, setPreviewId] = useState<PillarId | null>(null)
  const [activeTab, setActiveTab] = useState<DashboardTab>('home')
  const [section, setSection] = useState<DashboardSection>('home')
  const [profileOpen, setProfileOpen] = useState(false)
  const [rewardsOpen, setRewardsOpen] = useState(false)
  const name = session?.name ?? DEMO_USER.name
  const quizSummary = getQuizSummary(quiz)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  function openHome() {
    setPreviewId(null)
    setActiveTab('home')
    setSection('home')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function openLesson() {
    setPreviewId(null)
    setActiveTab('lesson')
    setSection('lesson')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function openInvestment() {
    setPreviewId(null)
    setActiveTab('investment')
    setSection('investment')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function openDream() {
    setPreviewId(null)
    setActiveTab('lesson')
    setSection('dream')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function openBudget() {
    setPreviewId(null)
    setActiveTab('budget')
    setSection('budget')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function openPreview(id: PillarId) {
    if (id === 'lesson') {
      openLesson()
      return
    }
    if (id === 'budget') {
      openBudget()
      return
    }
    if (id === 'investment') {
      openInvestment()
      return
    }
    if (id === 'dream') {
      openDream()
      return
    }
    setSection('home')
    setPreviewId(id)
  }

  function closePreview() {
    setPreviewId(null)
    setActiveTab('home')
  }

  function handleBottomNav(tab: DashboardTab) {
    setActiveTab(tab)
    if (tab === 'home') {
      openHome()
      return
    }
    if (tab === 'lesson') {
      openLesson()
      return
    }
    if (tab === 'investment') {
      openInvestment()
      return
    }
    if (tab === 'budget') {
      openBudget()
      return
    }
    if (tab === 'dream') {
      openDream()
      return
    }
    setSection('home')
    setPreviewId(tab)
  }

  function scrollToChallenge() {
    document.getElementById('daily-challenge')?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    })
  }

  return (
    <div className="peaceful-grain relative min-h-svh bg-ink text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(900px_500px_at_70%_-10%,rgba(201,149,50,0.075),transparent_65%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(650px_520px_at_5%_90%,rgba(7,24,50,0.52),transparent_70%)]" />
        <div className="subtle-grid absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_64%)]" />
      </div>

      <Sidebar
        name={name}
        isDemo={isDemo}
        points={points}
        streak={isDemo ? DEMO_USER.streak : 0}
        challengeAwarded={challengeAwarded}
        activeSection={section}
        onHome={openHome}
        onLesson={openLesson}
        onBudget={openBudget}
        onInvest={openInvestment}
        onPreview={openPreview}
        onProfile={() => setProfileOpen(true)}
        onDream={openDream}
        onRewards={() => setRewardsOpen(true)}
      />

      <div className="relative lg:pl-[260px]">
        <MobileHeader
          name={name}
          points={points}
          streak={isDemo ? DEMO_USER.streak : 0}
          onProfile={() => setProfileOpen(true)}
          onRewards={() => setRewardsOpen(true)}
        />
        <DesktopHeader
          name={name}
          points={points}
          section={section}
          onProfile={() => setProfileOpen(true)}
          onRewards={() => setRewardsOpen(true)}
        />

        <main className="mx-auto w-full max-w-[1420px] px-4 pb-28 pt-4 sm:px-5 sm:pt-5 lg:px-6 lg:pb-7 xl:px-8">
          {section === 'lesson' ? (
            <LessonScreen onExit={openHome} />
          ) : section === 'budget' ? (
            <BudgetScreen onExit={openHome} />
          ) : section === 'investment' ? (
            <InvestmentScreen onExit={openHome} />
          ) : section === 'dream' ? (
            <DreamModeScreen onExit={openHome} />
          ) : (
            <>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-3">
                <GreetingCard
                  name={name}
                  onStartChallenge={scrollToChallenge}
                  challengeAwarded={challengeAwarded}
                  isDemo={isDemo}
                />
                <PointsCard
                  points={points}
                  streak={isDemo ? DEMO_USER.streak : 0}
                  challengeAwarded={challengeAwarded}
                  onOpenRewards={() => setRewardsOpen(true)}
                  isDemo={isDemo}
                />
                <PillarGrid
                  points={points}
                  levelsCompleted={quizSummary.levelsCompleted}
                  onSelect={openPreview}
                />
                <DailyChallengeCard />
                <DreamCard onPreview={() => openPreview('dream')} isDemo={isDemo} />
                <LearningCard onOpenLearn={openLesson} />
                <WeeklyPulseCard isDemo={isDemo} />
              </div>

              {isDemo ? <DemoSnapshot /> : null}
            </>
          )}

          {section === 'home' ? (
            <footer className="mt-4 flex flex-col gap-2 border-t border-white/[0.045] pb-1 pt-4 text-[8.5px] font-medium leading-relaxed text-silver/22 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[580px]">
                All balances, returns and progress shown are illustrative demo data. MoneyLlama is
                an educational experience and does not connect to bank, credit or brokerage accounts.
              </p>
              <p className="shrink-0 uppercase tracking-[0.14em]">MoneyLlama · Phase 1 demo</p>
            </footer>
          ) : null}
        </main>
      </div>

      <BottomNav activeTab={activeTab} onSelect={handleBottomNav} />
      <RoadmapModal pillarId={previewId} onClose={closePreview} />
      <ProfileModal open={profileOpen} onClose={() => setProfileOpen(false)} />
      <VoucherModal open={rewardsOpen} onClose={() => setRewardsOpen(false)} />
    </div>
  )
}
