import { resumeData } from '../data/resumeData';
import logoImg from '../assets/logo.jpg';

export function CallToActionFooter() {
  const { title, subtitle, buttons } = resumeData.cta;

  return (
    <footer className="mx-auto flex w-full max-w-[1000px] flex-col items-center gap-[80px] px-6 sm:px-10 lg:px-0">
      <div className="flex w-full flex-col items-center gap-[24px] rounded-[8px] bg-[#f4f4f5] px-6 py-[39px] text-center sm:px-[136px]">
        <div className="flex flex-col items-center gap-[8px]">
          <h2 className="max-w-[500px] text-[24px] font-bold leading-[36px] tracking-[-0.7px] text-[#16171d]">
            {title}
          </h2>
          <p className="max-w-[728px] text-[15px] font-medium leading-[24px] tracking-[-0.2px] text-[#546878]">
            {subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {buttons.map((button) => (
            <a
              key={button.id}
              href={button.href}
              download={button.downloadName}
              className={
                button.variant === 'primary'
                  ? 'inline-flex items-center justify-center rounded-[2px] bg-[#0028ff] px-[32px] py-[12px] text-[16px] font-bold leading-[28px] tracking-[-0.3px] text-white transition-opacity hover:opacity-90'
                  : 'inline-flex items-center justify-center rounded-[2px] border border-[#0028ff] bg-white px-[32px] py-[12px] text-[16px] font-bold leading-[28px] tracking-[-0.3px] text-[#0028ff] transition-colors hover:bg-[#0028ff]/5'
              }
            >
              {button.label}
            </a>
          ))}
        </div>
      </div>

      <div className="flex w-full items-center gap-3">
        <img
          src={logoImg}
          alt="Iman Nurjaman logo"
          className="size-6 rounded-[4px] object-cover"
        />
        <p className="text-[10px] font-medium leading-[16px] text-[#546878]">
          {resumeData.gdprConsent}
        </p>
      </div>
    </footer>
  );
}
