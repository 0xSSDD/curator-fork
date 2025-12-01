import { Button, Tag, Textarea, Tooltip } from '@geo/design-system';
import { useState } from 'react';
import type { StatusItem } from '@/data/statusItems';
import { useIsTablet } from '@/hooks/use-mobile';
import { BountyFilledIcon, QuestionMarckCircleIcon } from '@/icons/icons';
import SectionBody from './section-body';
import { useSidebar } from './sidebar';
import TagCard from './tag-card';

interface InfoItem {
  icon?: React.ReactNode;
  label: React.ReactNode;
  value: React.ReactNode;
  description?: React.ReactNode;
  spanRows?: number; // optional, for items that take multiple rows
}

interface InfoGridProps {
  items: InfoItem[];
  editMode: boolean;
}

export function InfoCard({ items, editMode }: InfoGridProps) {
  return (
    <SectionBody title={'Details'}>
      <div className="grid grid-cols-1 gap-x-0 gap-y-0 sm:gap-x-4 sm:gap-y-4 sm:grid-cols-[1fr_1px_1fr] border-t border-b border-grey-light w-full">
        <div className="flex flex-col justify-start gap-0">
          {items
            .filter((c) => {
              return c.icon;
            })
            .map((item, i) => {
              // handle "Skills" specially (renders value wrapped for badges/tags), otherwise default row
              if (item.label === 'Skills' && editMode) {
                return (
                  <div
                    key={`info_${i + 1}`}
                    className={`grid grid-cols-[auto] justify-self-stretch  items-stretch  self-stretch
                      border-b border-grey-light
                      sm:last:border-b-0 gap-1
                      min-h-12.5
                      py-3           
                    `}
                  >
                    {item.value}
                  </div>
                );
              }

              return (
                <div
                  key={`info_${i + 1}`}
                  className={`
                    grid grid-cols-[auto_1fr] 
                    justify-between
                    ${(item.spanRows ?? 0) > 1 ? 'items-start' : 'items-center'}
                    border-b border-grey-light
                    sm:last:border-b-0 gap-1
                    min-h-12.5
                    py-3           
                  `}
                >
                  <div className={'flex flex-row items-center'}>
                    <div className="flex items-center justify-center w-3 h-3">
                      {item.icon ?? <div className="w-3 h-3 rounded-full bg-primary-purple" />}
                    </div>
                    <div className="tag-text ml-2 text-grey-light-text">{item.label}</div>
                  </div>
                  <div className="tag-text justify-self-end text-dark-text">{item.value}</div>
                </div>
              );
            })}
        </div>

        {/* Vertical divider, hidden on mobile */}
        <div className="hidden sm:block bg-grey-light sm:my-4" />

        <div className="flex flex-col justify-start gap-0">
          {items
            .filter((c) => {
              return !c.icon;
            })
            .map((item, i) => (
              <div
                key={`info_${i + 1}`}
                className={`
            grid grid-cols-[auto_1fr] 
            justify-between
            items-center
            border-b border-grey-light
            last:border-b-0 gap-8
            min-h-12.5
            py-3             
          `}
              >
                <div className="flex flex-row items-center">
                  <div className="flex flex-row items-center">
                    <div className="tag-text  justify-start  text-grey-light-text">{item.label}</div>
                  </div>
                  <div className="flex items-center ml-2 justify-center w-3 h-3">
                    {item.description && (
                      <Tooltip content={item.description}>
                        <QuestionMarckCircleIcon />
                      </Tooltip>
                    )}
                  </div>
                </div>
                <div className="tag-text justify-self-end text-dark-text">{item.value}</div>
              </div>
            ))}
          <div
            className={`
            grid grid-cols-[auto]       
            justify-self-stretch
            items-stretch
            self-stretch
            border-b border-grey-light
            last:border-b-0  
            py-3
            h-full 
          `}
          >
            <AssignCard disabled={editMode} />
          </div>
        </div>
      </div>
    </SectionBody>
  );
}

interface DescriptionCardProps {
  title: string;
  description: string;
  editMode?: boolean;
  onChangeDescription?: (newDescription: string) => void;
}

export function DescriptionCard({ title, description, editMode = false, onChangeDescription }: DescriptionCardProps) {
  const [draft, setDraft] = useState(description);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDraft(e.target.value);
    onChangeDescription?.(e.target.value);
  };

  // Split description by double newlines for paragraphs
  const paragraphs = description.split('\n\n');

  return (
    <SectionBody title={title}>
      <div className="body-copy text-dark-text w-full">
        {editMode ? (
          <Textarea
            name="description"
            placeholder="Add a description of your bounty..."
            onChange={handleChange}
            value={draft}
          />
        ) : (
          paragraphs.map((para, i) => (
            <p key={`paragraph_${i + 1}`} className="mb-2 last:mb-0 whitespace-pre-line">
              {para}
            </p>
          ))
        )}
      </div>
    </SectionBody>
  );
}

interface AssignCardProps {
  disabled?: boolean;
  className?: string;
}

export default function AssignCard({ disabled = false, className = '' }: AssignCardProps) {
  return (
    <div
      aria-disabled={disabled}
      className={`
        flex flex-col justify-center items-center gap-3 
        rounded-xl w-full h-full min-h-[100px]
        ${disabled ? 'bg-disabled-area pointer-events-none cursor-not-allowed' : 'bg-accent-blue-grey-bg'}
        ${className}
      `}
    >
      <span className={`text-dark-text tag-text ${disabled ? 'text-grey-medium' : ''}`}>
        {'Want to take on this bounty?'}
      </span>

      <Button variant="primary" disabled={disabled} className="button-text" onClick={() => alert('clicked')}>
        {'I’m interested'}
      </Button>
    </div>
  );
}

type Submission = {
  proposalName: string;
  creator: string;
  status: StatusItem;
  payout: string;
};

type Props = {
  submissions: Submission[];
};

export function SubmissionsTable({ submissions }: Props) {
  const { state, isMobile } = useSidebar(); // get "expanded" | "collapsed"
  const isTablet = useIsTablet();
  const isExpanded = state === 'expanded';
  return (
    <div className="p-0 flex flex-col gap-3 w-full mb-5">
      <h2 className="small-title text-dark-text">Submissions and payouts</h2>
      {/* Table */}
      <div
        className={`overflow-x-auto overflow-y-visible ${isMobile ? 'w-[90vw]' : isTablet && isExpanded ? 'w-[70vw]' : 'w-full'}`}
      >
        <table className="min-w-[600px] w-full table-auto border-collapse whitespace-nowrap">
          <thead>
            <tr className="border-t border-b border-grey-light">
              <th className="text-left py-2 tag-text text-grey-light-text whitespace-nowrap max-w-25">Proposal name</th>
              <th className="text-left py-2 tag-text text-grey-light-text whitespace-nowrap">Creator</th>
              <th className="text-left py-2 tag-text text-grey-light-text whitespace-nowrap">Status</th>
              <th className="text-left py-2 tag-text text-grey-light-text whitespace-nowrap lg:min-w-11 lg:max-w-11">
                Payout
              </th>
            </tr>
          </thead>

          <tbody>
            {submissions.map((item, idx) => (
              <tr key={`${idx + 1}`} className="border-b border-grey-light">
                <td className="py-4 pr-4 tag-text text-dark-text truncate whitespace-nowrap max-w-80">
                  {item.proposalName}
                </td>
                <td className="py-4 pr-4 tag-text text-dark-text truncate whitespace-nowrap">
                  <TagCard
                    tag={item.creator}
                    image="/images/mini_profile.png"
                    hasBackground={false}
                    action=""
                    imgSize={3}
                  />
                </td>
                <td className="py-4 pr-4 tag-text text-dark-text truncate whitespace-nowrap">
                  <StatusTag name={item.status.name} icon={item.status.icon} id={item.status.id} />
                </td>
                <td className="py-4 pr-4 tag-text text-dark-text truncate whitespace-nowrap lg:min-w-11 lg:max-w-11 ">
                  <Tag
                    variant="payouts"
                    icon={<BountyFilledIcon width={12} height={12} />}
                    hasBackground={false}
                    text={item.payout}
                    className="tag-text"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export function StatusTag({ name, icon }: StatusItem) {
  return (
    <div className="relative flex flex-row items-center gap-1.5">
      <div className="order-0 w-3 h-3">{icon}</div>

      <div className="order-1 items-center tag-text">{name}</div>
    </div>
  );
}
