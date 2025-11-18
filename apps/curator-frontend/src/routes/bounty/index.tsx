import { Input, Select, Tag } from '@geo/design-system';
import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { DescriptionCard, InfoCard } from '@/components/bounty-details';
import TagCard from '@/components/tag-card';
import { spaceItems } from '@/data/spaces';
import {
  BountyFilledIcon,
  CalenderIcon,
  CreatorIcon,
  DifficultyStarIcon,
  EffortIcon,
  SkillIcon,
  SpaceIcon,
} from '@/icons/icons';

export const Route = createFileRoute('/bounty/')({
  component: RouteComponent,
});

function RouteComponent() {
  const [name, setName] = useState<string>('');
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
      }}
      className="flex flex-col gap-6 lg:px-44"
    >
      <div className="flex flex-row gap-4 items-center mb-3">
        <Input
          type="text"
          name="name"
          placeholder="Bounty name..."
          className="main-title"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <InfoCard
        editMode={true}
        items={[
          {
            label: 'Reward',
            value: <Input type="number" placeholder="0" name="reward" />,
            icon: <BountyFilledIcon width={12} height={12} />,
          },
          { label: 'Active until', value: <Input type="date" name="activeUntilDate" />, icon: <CalenderIcon /> },
          {
            label: 'Difficulty',
            value: (
              <Select
                multiple={false}
                nameOfDropdown="difficulty"
                items={[
                  {
                    label: 'Hard',
                    value: 'Hard',
                    isAllOption: false,
                    isSelected: false,
                  },
                  {
                    label: 'Easy',
                    value: 'Easy',
                    isAllOption: false,
                    isSelected: false,
                  },
                ]}
              />
            ),
            icon: <DifficultyStarIcon />,
          },
          {
            label: 'Effort',
            value: (
              <Select
                multiple={false}
                nameOfDropdown="effort"
                items={[
                  {
                    label: 'Hard',
                    value: 'Hard',
                    isAllOption: false,
                    isSelected: false,
                  },
                  {
                    label: 'Easy',
                    value: 'Easy',
                    isAllOption: false,
                    isSelected: false,
                  },
                ]}
              />
            ),
            icon: <EffortIcon />,
          },
          {
            label: 'Skills',
            value: (
              <div className="flex flex-row gap-1">
                <Tag variant="skill" text="+" className="tag-text py-[6px]" />
              </div>
            ),
            spanRows: 3,
            icon: <SkillIcon />,
          },
          {
            label: 'Space',
            value: (
              <TagCard
                image={spaceItems?.[1]?.imagePath}
                imgSize={4}
                tag={spaceItems?.[1]?.name}
                action=""
                hasBackground={false}
              />
            ),
            icon: <SpaceIcon />,
          },
          {
            label: 'Created by',
            value: (
              <TagCard image={'/images/mini_profile.png'} imgSize={4} tag={'Nik'} action="" hasBackground={false} />
            ),
            icon: <CreatorIcon />,
          },
          {
            label: 'Max contributors',
            description: 'Max contributors description',
            value: <Input type="number" placeholder="0" name="contributors" />,
          },
          {
            label: 'Interested',
            description: 'Interested description',
            value: <Input type="number" placeholder="0" name="interested" />,
          },
          {
            label: 'Allocated',
            description: 'Allocated description',
            value: <Input type="number" placeholder="0" name="allocated" />,
          },
          {
            label: 'Submissions',
            description: 'Submissions description',
            value: <Input type="number" placeholder="0" name="submissions" />,
          },
        ]}
      />

      <DescriptionCard editMode={true} title="Description" description="" />
    </form>
  );
}
