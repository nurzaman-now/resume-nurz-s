import { resumeData } from '../data/resumeData';
import { CareerEducationListItem } from './CareerEducationListItem';

export function ExperienceSection() {
  return (
    <section
      aria-labelledby="experience-heading"
      className="mx-auto flex w-full max-w-[1000px] flex-col items-start gap-[40px] px-6 sm:px-10 lg:px-0"
    >
      <h2
        id="experience-heading"
        className="text-[24px] font-bold leading-[36px] tracking-[-0.7px] text-[#16171d]"
      >
        Experience
      </h2>

      <div className="flex w-full flex-col items-start gap-[40px] md:flex-row">
        <h3 className="w-full shrink-0 text-[15px] font-bold leading-[24px] tracking-[-0.2px] text-[#16171d] md:w-[272px]">
          Career
        </h3>

        <div className="flex w-full flex-1 flex-col items-start gap-[40px]">
          {resumeData.experience.map((item) => (
            <CareerEducationListItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
