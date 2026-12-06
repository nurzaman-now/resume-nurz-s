import type { CareerEducationItem } from '../data/resumeData';
import { Divider } from './Divider';

interface CareerEducationListItemProps {
  item: CareerEducationItem;
}

export function CareerEducationListItem({ item }: CareerEducationListItemProps) {
  return (
    <article className="flex w-full flex-col items-start gap-[24px]">
      <div className="flex w-full flex-col items-start gap-[16px]">
        <div className="flex w-full flex-col items-start">
          <h3 className="text-[24px] font-bold leading-[36px] tracking-[-0.7px] text-[#16171d]">
            {item.title}
          </h3>

          {item.company && (
            <div className="flex flex-wrap items-center gap-[8px] text-[15px] font-medium leading-[24px] tracking-[-0.2px] text-[#16171d]">
              <span>{item.company}</span>
              {item.employmentType && (
                <>
                  <span aria-hidden="true">•</span>
                  <span>{item.employmentType}</span>
                </>
              )}
            </div>
          )}

          {item.period && (
            <p className="text-[15px] font-medium leading-[24px] tracking-[-0.2px] text-[#73828e]">
              {item.period}
            </p>
          )}
        </div>

        <div className="w-full text-[15px] font-medium leading-[24px] tracking-[-0.2px] text-[#16171d]">
          {item.descriptions.map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>
      </div>

      <Divider />
    </article>
  );
}
