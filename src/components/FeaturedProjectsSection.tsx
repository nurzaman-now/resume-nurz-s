import { resumeData } from '../data/resumeData';
import { Divider } from './Divider';

export function FeaturedProjectsSection() {
  return (
    <section
      aria-labelledby="featured-projects-heading"
      className="mx-auto flex w-full max-w-[1000px] flex-col items-start gap-[40px] px-6 sm:px-10 lg:px-0"
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="h-6 w-1 rounded-full bg-[#0028ff]"
        />
        <h2
          id="featured-projects-heading"
          className="text-[24px] font-bold leading-[36px] tracking-[-0.7px] text-[#0f172a]"
        >
          Featured projects
        </h2>
      </div>

      <div className="flex w-full flex-col items-start gap-8">
        {resumeData.projects.map((project) => {
          const techList = project.technologies
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean);

          return (
            <article
              key={project.id}
              className="flex w-full flex-col items-start gap-8 rounded-2xl border border-slate-200/80 bg-white p-6 transition-all hover:border-blue-200 hover:shadow-md hover:shadow-blue-950/5 md:flex-row md:gap-[112px] md:p-8"
            >
              <div
                className={`flex w-[168px] shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-slate-200/80 ${
                  project.image
                    ? 'bg-slate-50'
                    : 'bg-gradient-to-br from-slate-100 via-blue-50/70 to-indigo-50'
                } ${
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
                  <span className="px-4 text-center text-[13px] font-bold leading-[18px] text-[#334155]">
                    {project.placeholderLabel ?? project.name}
                  </span>
                )}
              </div>

              <div className="flex w-full flex-1 flex-col items-start gap-[28px]">
                <div className="flex w-full flex-col items-start gap-[12px]">
                  <h3 className="text-[22px] font-bold leading-[32px] tracking-[-0.6px] text-[#0f172a]">
                    {project.name}
                  </h3>
                  <p className="text-[15px] font-medium leading-[24px] tracking-[-0.2px] text-[#475569]">
                    {project.description}
                  </p>
                </div>

                <div className="flex w-full flex-col items-start">
                  <Divider />

                  <div className="flex w-full flex-col gap-1 py-[11px] text-[14px] leading-[22px] sm:flex-row sm:items-center sm:gap-[32px]">
                    <div className="w-full shrink-0 font-medium text-[#64748b] sm:w-[140px]">
                      Industry:
                    </div>
                    <div className="flex-1 font-bold text-[#0f172a]">
                      {project.industry}
                    </div>
                  </div>
                  <Divider />

                  <div className="flex w-full flex-col gap-1 py-[11px] text-[14px] leading-[22px] sm:flex-row sm:items-center sm:gap-[32px]">
                    <div className="w-full shrink-0 font-medium text-[#64748b] sm:w-[140px]">
                      Role:
                    </div>
                    <div className="flex-1 font-bold text-[#0f172a]">
                      {project.role}
                    </div>
                  </div>
                  <Divider />

                  <div className="flex w-full flex-col gap-2 pt-[11px] text-[14px] leading-[22px] sm:flex-row sm:items-start sm:gap-[32px]">
                    <div className="w-full shrink-0 font-medium text-[#64748b] sm:w-[140px]">
                      Technologies:
                    </div>
                    <div className="flex flex-1 flex-wrap gap-1.5">
                      {techList.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center rounded-md border border-blue-100 bg-blue-50/80 px-2.5 py-0.5 text-[12px] font-semibold text-[#0028ff]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
