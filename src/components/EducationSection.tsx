import { resumeData } from '../data/resumeData';
import { CareerEducationListItem } from './CareerEducationListItem';

export function EducationSection() {
  return (
    <section
      aria-labelledby="education-heading"
      className="mx-auto flex w-full max-w-[1000px] flex-col items-start gap-[40px] px-6 sm:px-10 lg:px-0"
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="h-6 w-1 rounded-full bg-[#0028ff]"
        />
        <h2
          id="education-heading"
          className="text-[24px] font-bold leading-[36px] tracking-[-0.7px] text-[#0f172a]"
        >
          Education
        </h2>
      </div>

      <div className="flex w-full flex-col items-start gap-[40px] md:flex-row">
        <h3 className="w-full shrink-0 text-[15px] font-bold leading-[24px] tracking-[-0.2px] text-[#0f172a] md:w-[272px]">
          Schools &amp; universities
        </h3>

        <div className="flex w-full flex-1 flex-col items-start">
          {resumeData.education.map((item) => (
            <CareerEducationListItem key={item.id} item={item} />
          ))}
        </div>
      </div>

      <div className="flex w-full flex-col items-start gap-[40px] text-[15px] leading-[24px] tracking-[-0.2px] text-[#0f172a] md:flex-row">
        <h3 className="w-full shrink-0 font-bold md:w-[272px]">
          Awards &amp;
          <br />
          achievements
        </h3>

        <ul className="w-full flex-1 space-y-2">
          {resumeData.awards.map((award) => (
            <li
              key={award}
              className="rounded-xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 font-medium text-[#0f172a]"
            >
              {award}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
