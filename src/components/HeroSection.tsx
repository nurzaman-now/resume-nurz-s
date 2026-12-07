import { resumeData } from '../data/resumeData';

export function HeroSection() {
  const { photo, name, badge, intro } = resumeData.hero;

  return (
    <header className="mx-auto flex w-full max-w-[1000px] flex-col items-start gap-8 px-6 sm:px-10 md:flex-row md:gap-[144px] lg:px-0">
      <div className="w-[168px] aspect-[3/4] shrink-0 overflow-hidden rounded-[12px] bg-slate-100 ring-1 ring-slate-200/80 shadow-sm">
        <img
          src={photo}
          alt={name}
          className="size-full object-cover object-top"
        />
      </div>

      <div className="flex flex-1 flex-col items-start gap-[24px]">
        <div className="flex w-full flex-col items-start gap-[10px]">
          <h1 className="text-[36px] font-bold leading-[44px] tracking-[-1px] text-[#0f172a]">
            {name}
          </h1>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center rounded-[4px] bg-[#0f172a] px-[14px] py-[4px] text-[14px] font-bold leading-[22px] tracking-[-0.2px] text-white">
              {badge}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[12px] font-semibold text-emerald-700">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-emerald-500"
              />
              Open to opportunities
            </span>
          </div>
        </div>

        <p className="text-[15px] font-medium leading-[26px] tracking-[-0.2px] text-[#475569]">
          {intro}
        </p>
      </div>
    </header>
  );
}
