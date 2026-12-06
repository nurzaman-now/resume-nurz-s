import { HeroSection } from './components/HeroSection';
import { PersonalInfoAndSkills } from './components/PersonalInfoAndSkills';
import { ExperienceSection } from './components/ExperienceSection';
import { FeaturedProjectsSection } from './components/FeaturedProjectsSection';
import { EducationSection } from './components/EducationSection';
import { CallToActionFooter } from './components/CallToActionFooter';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-white py-[64px] md:py-[120px]">
      <main className="flex w-full flex-col gap-[64px] md:gap-[80px]">
        <HeroSection />
        <PersonalInfoAndSkills />
        <ExperienceSection />
        <FeaturedProjectsSection />
        <EducationSection />
        <CallToActionFooter />
      </main>
    </div>
  );
}
