import { resumeData } from '../data/resumeData';
import { Divider } from './Divider';

export function PersonalInfoAndSkills() {
  const { personalInfo, skills } = resumeData;

  return (
    <section
      aria-label="Personal info and skills"
      className="mx-auto flex w-full max-w-[1000px] flex-col items-start gap-[40px] px-6 sm:px-10 md:flex-row lg:px-0"
    >
      <div className="flex w-full shrink-0 flex-col items-start gap-[24px] md:w-[272px]">
        <h2 className="text-[15px] font-bold leading-[24px] tracking-[-0.2px] text-[#16171d]">
          Personal info
        </h2>

        <div className="flex w-full flex-col items-start">
          <Divider />
          {personalInfo.map((item) => {
            const isExternal = item.href?.startsWith('http');
            return (
              <div
                key={item.id}
                className="flex w-full flex-col items-start gap-[8px] pt-[12px]"
              >
                <div className="flex items-center gap-[10px]">
                  <img
                    src={item.icon}
                    alt=""
                    aria-hidden="true"
                    width={24}
                    height={24}
                    className="size-[24px] shrink-0"
                  />
                  {item.href ? (
                    <a
                      href={item.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className={
                        isExternal
                          ? 'text-[15px] font-medium leading-[24px] tracking-[-0.2px] text-[#0028ff] underline decoration-solid [text-decoration-skip-ink:none] [text-underline-position:from-font] hover:opacity-80'
                          : 'text-[15px] font-medium leading-[24px] tracking-[-0.2px] text-[#16171d] hover:text-[#0028ff]'
                      }
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span className="text-[15px] font-medium leading-[24px] tracking-[-0.2px] text-[#16171d]">
                      {item.label}
                    </span>
                  )}
                </div>
                <Divider />
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex w-full flex-1 flex-col items-start gap-[24px]">
        <h2 className="text-[15px] font-bold leading-[24px] tracking-[-0.2px] text-[#16171d]">
          My skills
        </h2>

        <div className="flex w-full flex-col items-start">
          <Divider />
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="flex w-full flex-col items-start gap-[11px] bg-white pt-[12px]"
            >
              <div className="flex w-full flex-col items-start gap-1 text-[15px] leading-[24px] tracking-[-0.2px] sm:flex-row sm:gap-[40px]">
                <div className="w-full shrink-0 font-medium text-[#73828e] sm:w-[168px]">
                  {skill.label}
                </div>
                <div className="flex-1 font-bold text-[#16171d]">
                  {skill.lines.map((line, index) => (
                    <p key={index}>{line}</p>
                  ))}
                </div>
              </div>
              <Divider />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
