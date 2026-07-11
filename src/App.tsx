import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'

import HomePage from '@/pages/home'
import AboutPage from '@/pages/about'
import ProjectsPage from '@/pages/projects'
import NotesPage from '@/pages/notes'
import PhotosPage from '@/pages/photos'
import ResearchPage from '@/pages/research'
import ProjectsLayout from '@/layouts/projects-layout'
import NotesLayout from '@/layouts/notes-layout'

const StonePosPage = lazy(() => import('@/pages/projects/stone-pos'))
const StoneLinkPage = lazy(() => import('@/pages/projects/stone-link'))
const LuminiPage = lazy(() => import('@/pages/projects/lumini'))
const PraiaPage = lazy(() => import('@/pages/projects/praia-design-system'))
const MeetsAIPage = lazy(() => import('@/pages/projects/meetsAI'))

const RedesigningPage = lazy(() => import('@/pages/notes/redesigning-my-portfolio'))
const HackingPage = lazy(() => import('@/pages/notes/hacking-payment-terminals-to-run-figma'))
const ZettelkastenPage = lazy(() => import('@/pages/notes/the-zettelkasten-method'))
const HowToStudyPage = lazy(() => import('@/pages/notes/how-to-study-and-learn'))
const ConversationalPage = lazy(() => import('@/pages/notes/conversational-interfaces'))
const PrivacyPage = lazy(() => import('@/pages/notes/privacy-and-web'))
const SoundEffectsPage = lazy(() => import('@/pages/notes/on-the-importance-of-sound-effects'))

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects" element={<ProjectsLayout />}>
          <Route path="stone-pos" element={<StonePosPage />} />
          <Route path="stone-link" element={<StoneLinkPage />} />
          <Route path="lumini" element={<LuminiPage />} />
          <Route path="praia-design-system" element={<PraiaPage />} />
          <Route path="meetsAI" element={<MeetsAIPage />} />
        </Route>
        <Route path="/notes" element={<NotesPage />} />
        <Route path="/notes" element={<NotesLayout />}>
          <Route path="redesigning-my-portfolio" element={<RedesigningPage />} />
          <Route path="hacking-payment-terminals-to-run-figma" element={<HackingPage />} />
          <Route path="the-zettelkasten-method" element={<ZettelkastenPage />} />
          <Route path="how-to-study-&-learn" element={<HowToStudyPage />} />
          <Route path="conversational-interfaces" element={<ConversationalPage />} />
          <Route path="privacy-and-web" element={<PrivacyPage />} />
          <Route path="on-the-importance-of-sound-effects" element={<SoundEffectsPage />} />
        </Route>
        <Route path="/photos" element={<PhotosPage />} />
        <Route path="/research" element={<ResearchPage />} />
      </Routes>
    </Suspense>
  )
}
