import { HeroSection } from './components/HeroSection';
import { PersonalInfoAndSkills } from './components/PersonalInfoAndSkills';
import { ExperienceSection } from './components/ExperienceSection';
import { FeaturedProjectsSection } from './components/FeaturedProjectsSection';
import { EducationSection } from './components/EducationSection';
import { CallToActionFooter } from './components/CallToActionFooter';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-slate-50/70 via-white to-white">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#0028ff] via-indigo-500 to-cyan-500"
      />
      <div className="py-[56px] md:py-[104px]">
        <main className="flex w-full flex-col gap-[64px] md:gap-[80px]">
          <HeroSection />
          <PersonalInfoAndSkills />
          <ExperienceSection />
          <FeaturedProjectsSection />
          <EducationSection />
          <CallToActionFooter />
        </main>
      </div>
    </div>
  );
}
