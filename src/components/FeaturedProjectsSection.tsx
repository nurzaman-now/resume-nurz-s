import { resumeData } from '../data/resumeData';
import { Divider } from './Divider';

export function FeaturedProjectsSection() {
  return (
    <section
      aria-labelledby="featured-projects-heading"
      className="mx-auto flex w-full max-w-[1000px] flex-col items-start gap-[40px] px-6 sm:px-10 lg:px-0"
    >
      <h2
        id="featured-projects-heading"
        className="text-[24px] font-bold leading-[36px] tracking-[-0.7px] text-[#16171d]"
      >
        Featured projects
      </h2>

      <div className="flex w-full flex-col items-start gap-[64px] md:gap-[80px]">
        {resumeData.projects.map((project) => {
          const rows = [
            { label: 'Industry:', value: project.industry, small: true },
            { label: 'Role:', value: project.role, small: false },
            { label: 'Technologies:', value: project.technologies, small: false },
          ];

          return (
            <article
              key={project.id}
              className="flex w-full flex-col items-start gap-8 md:flex-row md:gap-[144px]"
            >
              <div
                className={`flex w-[168px] shrink-0 items-center justify-center overflow-hidden rounded-[8px] bg-[#f4f4f5] ${
                  project.aspectRatio === '9:16'
                    ? 'aspect-[9/16]'
                    : 'h-[163px]'
                }`}
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.name}
                    className="size-full object-cover"
                  />
                ) : (
                  <span className="px-4 text-center text-[13px] font-bold leading-[18px] text-[#546878]">
                    {project.placeholderLabel ?? project.name}
                  </span>
                )}
              </div>

              <div className="flex w-full flex-1 flex-col items-start gap-[40px]">
                <div className="flex w-full flex-col items-start gap-[24px] text-[#16171d]">
                  <h3 className="text-[24px] font-bold leading-[36px] tracking-[-0.7px]">
                    {project.name}
                  </h3>
                  <p className="text-[15px] font-medium leading-[24px] tracking-[-0.2px]">
                    {project.description}
                  </p>
                </div>

                <div className="flex w-full flex-col items-start">
                  <Divider />
                  {rows.map((row) => (
                    <div
                      key={row.label}
                      className="flex w-full flex-col items-start gap-[11px] pt-[12px]"
                    >
                      <div
                        className={`flex w-full flex-col gap-1 leading-[24px] sm:flex-row sm:items-center sm:gap-[40px] ${
                          row.small
                            ? 'text-[13px] tracking-[-0.1px]'
                            : 'text-[15px] tracking-[-0.2px]'
                        }`}
                      >
                        <div className="w-full shrink-0 font-medium text-[#73828e] sm:w-[168px]">
                          {row.label}
                        </div>
                        <div className="flex-1 font-bold text-[#16171d]">
                          {row.value}
                        </div>
                      </div>
                      <Divider />
                    </div>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
