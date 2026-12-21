import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { ProjectsSection } from './components/ProjectsSection'
import { ExperienceSection } from './components/ExperienceSection'
import { SkillsSection } from './components/SkillsSection'
import { ContactFooter } from './components/ContactFooter'

export default function App() {
  return (
    <div id="top" className="min-h-screen">
      <div className="layout-shell mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 py-6 sm:py-10 flex flex-col lg:flex-row gap-8 items-start">
        <Navbar />
        <main className="w-full min-w-0 flex-1 space-y-12">
          <Hero />
          <ProjectsSection />
          <ExperienceSection />
          <SkillsSection />
          <ContactFooter />
        </main>
      </div>
    </div>
  )
}
