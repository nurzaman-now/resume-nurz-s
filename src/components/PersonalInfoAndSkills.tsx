import { resumeData } from '../data/resumeData';
import { Divider } from './Divider';

export function PersonalInfoAndSkills() {
  const { personalInfo, skills } = resumeData;

  return (
    <section
      aria-label="Personal info and skills"
      className="mx-auto flex w-full max-w-[1000px] flex-col items-start gap-[40px] px-6 sm:px-10 md:flex-row lg:px-0"
    >
      <div className="flex w-full shrink-0 flex-col items-start gap-[20px] md:w-[272px]">
        <h2 className="text-[15px] font-bold leading-[24px] tracking-[-0.2px] text-[#0f172a]">
          Personal info
        </h2>

        <div className="flex w-full flex-col items-start rounded-xl border border-slate-200/80 bg-white px-4 py-1 shadow-xs">
          {personalInfo.map((item, idx) => {
            const isExternal = item.href?.startsWith('http');
            const isWebsiteOrSocial =
              item.id === 'github' || item.id === 'linkedin';

            return (
              <div key={item.id} className="flex w-full flex-col items-start">
                <div className="flex w-full items-center gap-[10px] py-[11px]">
                  <img
                    src={item.icon}
                    alt=""
                    aria-hidden="true"
                    width={20}
                    height={20}
                    className="size-[20px] shrink-0 opacity-75"
                  />
                  {item.href ? (
                    <a
                      href={item.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className={
                        isWebsiteOrSocial
                          ? 'text-[14px] font-medium leading-[22px] tracking-[-0.2px] text-[#0028ff] underline decoration-blue-300 underline-offset-4 transition-colors hover:text-blue-700'
                          : 'text-[14px] font-medium leading-[22px] tracking-[-0.2px] text-[#0f172a] transition-colors hover:text-[#0028ff]'
                      }
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span className="text-[14px] font-medium leading-[22px] tracking-[-0.2px] text-[#0f172a]">
                      {item.label}
                    </span>
                  )}
                </div>
                {idx < personalInfo.length - 1 && <Divider />}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex w-full flex-1 flex-col items-start gap-[20px]">
        <h2 className="text-[15px] font-bold leading-[24px] tracking-[-0.2px] text-[#0f172a]">
          My skills
        </h2>

        <div className="flex w-full flex-col items-start rounded-xl border border-slate-200/80 bg-white px-5 py-1 shadow-xs">
          {skills.map((skill, idx) => {
            const tags = skill.lines
              .join(', ')
              .split(',')
              .map((t) => t.trim())
              .filter(Boolean);

            return (
              <div
                key={skill.id}
                className="flex w-full flex-col items-start"
              >
                <div className="flex w-full flex-col items-start gap-2 py-[14px] sm:flex-row sm:items-center sm:gap-[32px]">
                  <div className="w-full shrink-0 text-[14px] font-medium leading-[22px] tracking-[-0.2px] text-[#64748b] sm:w-[140px]">
                    {skill.label}
                  </div>
                  <div className="flex flex-1 flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-md border border-slate-200/90 bg-slate-50 px-2.5 py-0.5 text-[13px] font-semibold leading-[20px] text-[#0f172a]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                {idx < skills.length - 1 && <Divider />}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
