import { resumeData } from '../data/resumeData';
import { CareerEducationListItem } from './CareerEducationListItem';

export function ExperienceSection() {
  return (
    <section
      aria-labelledby="experience-heading"
      className="mx-auto flex w-full max-w-[1000px] flex-col items-start gap-[40px] px-6 sm:px-10 lg:px-0"
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="h-6 w-1 rounded-full bg-[#0028ff]"
        />
        <h2
          id="experience-heading"
          className="text-[24px] font-bold leading-[36px] tracking-[-0.7px] text-[#0f172a]"
        >
          Experience
        </h2>
      </div>

      <div className="flex w-full flex-col items-start gap-[40px] md:flex-row">
        <h3 className="w-full shrink-0 text-[15px] font-bold leading-[24px] tracking-[-0.2px] text-[#0f172a] md:w-[272px]">
          Career
        </h3>

        <div className="flex w-full flex-1 flex-col items-start">
          {resumeData.experience.map((item, index) => (
            <CareerEducationListItem
              key={item.id}
              item={item}
              isCurrent={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
