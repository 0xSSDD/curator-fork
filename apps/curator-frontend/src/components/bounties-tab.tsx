import { cn, Tag } from '@geo/design-system';
import { Link } from '@tanstack/react-router';
import { type BountyItem, bounties } from '@/data/bounties';
import { BountyFilledIcon, BountyFilledWhiteIcon, DifficultyStarIcon } from '@/icons/icons';
import TagCard from './tag-card';

export function BountiesTab({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'grid gap-5 items-stretch justify-stretch grid-cols-[repeat(auto-fit,minmax(280px,auto))]',
        className,
      )}
    >
      {bounties.map((item, index) => (
        <BountyCard key={`card_${index + 1}`} item={item} />
      ))}
    </div>
  );
}

interface BountyCardProps {
  item: BountyItem;
}

export function BountyCard({ item }: BountyCardProps) {
  return (
    <Link
      to="/bounty/$bountyId"
      params={{ bountyId: item.title }}
      className="group flex flex-col justify-between items-start 
                 bg-white border border-grey-light rounded-2xl
                 p-5 gap-5
                 w-full h-full
                 box-border relative
                 hover:shadow-[0px_12px_16px_0px_rgba(127,132,159,0.1)]
                 "
    >
      <div className="flex flex-col items-start gap-5 w-full">
        <div className="flex flex-row justify-between items-center gap-6 w-full">
          <TagCard imgSize={3} image={item.category.image} tag={item.category.name} action="" hasBackground={false} />
          <Tag
            variant="points"
            icon={
              <>
                <BountyFilledIcon width={12} height={12} className="block group-hover:hidden" />
                <BountyFilledWhiteIcon width={12} height={12} className="hidden group-hover:block" />
              </>
            }
            text={item.points}
            className="tag-text py-1.5 group-hover:bg-primary-purple group-hover:text-secondary-white"
            textClassName="tag-text"
          />
        </div>

        <div className="flex flex-col items-start gap-2">
          <div className="w-full small-title">{item.title}</div>
          <div className="w-full body-copy text-grey-light-text">{item.description}</div>
        </div>
      </div>

      <div className="flex flex-col items-end gap-2 w-full">
        <div className="flex flex-row justify-between items-end w-full">
          <div className="tag-text flex items-center text-dark-text">Max contributors</div>
          <div className="flex flex-row items-center gap-1.5 tag-text text-dark-text">{item.maxContributors}</div>
        </div>

        <div className="flex flex-row justify-between items-end w-full">
          <div className="tag-text text-dark-text">Difficulty</div>
          <div className="flex flex-row items-end gap-1.5">
            <DifficultyStarIcon />
            <div className="tag-text text-dark-text"> {item.difficulty}</div>
          </div>
        </div>
      </div>
    </Link>
  );
}
