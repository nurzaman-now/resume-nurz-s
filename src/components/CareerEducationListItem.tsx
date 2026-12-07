import type { CareerEducationItem } from '../data/resumeData';

interface CareerEducationListItemProps {
  item: CareerEducationItem;
  isCurrent?: boolean;
}

export function CareerEducationListItem({
  item,
  isCurrent = false,
}: CareerEducationListItemProps) {
  return (
    <article className="relative flex w-full flex-col items-start gap-[14px] border-l-2 border-slate-200 pl-6 pb-8 last:pb-0">
      <span
        aria-hidden="true"
        className={`absolute -left-[7px] top-[10px] size-3 rounded-full ring-4 ring-white ${
          isCurrent ? 'bg-[#0028ff]' : 'bg-slate-300'
        }`}
      />

      <div className="flex w-full flex-col items-start gap-[12px]">
        <div className="flex w-full flex-col items-start gap-1">
          <h3 className="text-[22px] font-bold leading-[32px] tracking-[-0.6px] text-[#0f172a]">
            {item.title}
          </h3>

          {item.company && (
            <div className="flex flex-wrap items-center gap-[8px] text-[15px] font-semibold leading-[24px] tracking-[-0.2px] text-[#0f172a]">
              <span>{item.company}</span>
              {item.employmentType && (
                <>
                  <span aria-hidden="true" className="text-slate-400">
                    •
                  </span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[12px] font-semibold text-[#475569]">
                    {item.employmentType}
                  </span>
                </>
              )}
            </div>
          )}

          {item.period && (
            <p className="text-[14px] font-medium leading-[22px] tracking-[-0.2px] text-[#64748b]">
              {item.period}
            </p>
          )}
        </div>

        <ul className="w-full space-y-1.5 text-[15px] font-medium leading-[24px] tracking-[-0.2px] text-[#475569]">
          {item.descriptions.map((line, index) => (
            <li key={index} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-[9px] size-1.5 shrink-0 rounded-full bg-slate-400"
              />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
