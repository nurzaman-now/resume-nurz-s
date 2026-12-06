import { resumeData } from '../data/resumeData';

export function HeroSection() {
  const { photo, name, badge, intro } = resumeData.hero;

  return (
    <header className="mx-auto flex w-full max-w-[1000px] flex-col items-start gap-8 px-6 sm:px-10 md:flex-row md:gap-[144px] lg:px-0">
      <div className="w-[168px] aspect-[3/4] shrink-0 overflow-hidden rounded-[8px]">
        <img
          src={photo}
          alt={name}
          className="size-full object-cover object-top"
        />
      </div>

      <div className="flex flex-1 flex-col items-start gap-[24px]">
        <div className="flex w-full flex-col items-start gap-[4px]">
          <h1 className="text-[36px] font-bold leading-[48px] tracking-[-1px] text-[#16171d]">
            {name}
          </h1>
          <div className="inline-flex items-start rounded-[3px] bg-[#16171d] px-[16px] py-[2px]">
            <p className="text-[15px] font-bold leading-[24px] tracking-[-0.2px] text-white">
              {badge}
            </p>
          </div>
        </div>

        <p className="text-[15px] font-medium leading-[24px] tracking-[-0.2px] text-[#16171d]">
          {intro}
        </p>
      </div>
    </header>
  );
}
