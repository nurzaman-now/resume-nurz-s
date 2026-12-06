import { resumeData } from '../data/resumeData';
import { CareerEducationListItem } from './CareerEducationListItem';

export function EducationSection() {
  return (
    <section
      aria-labelledby="education-heading"
      className="mx-auto flex w-full max-w-[1000px] flex-col items-start gap-[40px] px-6 sm:px-10 lg:px-0"
    >
      <h2
        id="education-heading"
        className="text-[24px] font-bold leading-[36px] tracking-[-0.7px] text-[#16171d]"
      >
        Education
      </h2>

      <div className="flex w-full flex-col items-start gap-[40px] md:flex-row">
        <h3 className="w-full shrink-0 text-[15px] font-bold leading-[24px] tracking-[-0.2px] text-[#16171d] md:w-[272px]">
          Schools &amp; universities
        </h3>

        <div className="flex w-full flex-1 flex-col items-start gap-[40px]">
          {resumeData.education.map((item) => (
            <CareerEducationListItem key={item.id} item={item} />
          ))}
        </div>
      </div>

      <div className="flex w-full flex-col items-start gap-[40px] text-[15px] leading-[24px] tracking-[-0.2px] text-[#16171d] md:flex-row">
        <h3 className="w-full shrink-0 font-bold md:w-[272px]">
          Awards &amp;
          <br />
          achievements
        </h3>

        <ul className="w-full flex-1 font-medium">
          {resumeData.awards.map((award) => (
            <li key={award}>{award}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
