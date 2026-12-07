import { resumeData } from '../data/resumeData';
import logoImg from '../assets/logo.jpg';

export function CallToActionFooter() {
  const { title, subtitle, buttons } = resumeData.cta;

  return (
    <footer className="mx-auto flex w-full max-w-[1000px] flex-col items-center gap-[64px] px-6 sm:px-10 lg:px-0">
      <div className="relative flex w-full flex-col items-center gap-[24px] overflow-hidden rounded-2xl bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] px-6 py-[44px] text-center shadow-lg sm:px-[120px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-[#0028ff]/25 blur-3xl"
        />

        <div className="relative flex flex-col items-center gap-[8px]">
          <h2 className="max-w-[500px] text-[24px] font-bold leading-[36px] tracking-[-0.7px] text-white">
            {title}
          </h2>
          <p className="max-w-[728px] text-[15px] font-medium leading-[24px] tracking-[-0.2px] text-slate-300">
            {subtitle}
          </p>
        </div>

        <div className="relative flex flex-wrap items-center justify-center gap-4">
          {buttons.map((button) => (
            <a
              key={button.id}
              href={button.href}
              download={button.downloadName}
              className={
                button.variant === 'primary'
                  ? 'inline-flex items-center justify-center rounded-md bg-[#0028ff] px-[28px] py-[12px] text-[15px] font-bold leading-[24px] tracking-[-0.2px] text-white shadow-sm transition-all hover:bg-blue-600'
                  : 'inline-flex items-center justify-center rounded-md border border-slate-600 bg-slate-800/80 px-[28px] py-[12px] text-[15px] font-bold leading-[24px] tracking-[-0.2px] text-white transition-all hover:border-slate-400 hover:bg-slate-800'
              }
            >
              {button.label}
            </a>
          ))}
        </div>
      </div>

      <div className="flex w-full items-center gap-3 border-t border-slate-200/80 pt-6">
        <img
          src={logoImg}
          alt="Iman Nurjaman logo"
          className="size-6 rounded-[4px] object-cover ring-1 ring-slate-200"
        />
        <p className="text-[12px] font-medium leading-[18px] text-[#64748b]">
          {resumeData.gdprConsent}
        </p>
      </div>
    </footer>
  );
}
