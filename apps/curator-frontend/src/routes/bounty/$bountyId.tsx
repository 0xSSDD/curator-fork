import { Tag } from '@geo/design-system';
import { createFileRoute } from '@tanstack/react-router';
import { DescriptionCard, InfoCard, SubmissionsTable } from '@/components/bounty-details';
import PageBody from '@/components/page-body';
import TagCard from '@/components/tag-card';
import { spaceItems } from '@/data/spaces';
import { statusItems } from '@/data/statusItems';
import {
  BountyFilledIcon,
  CalenderIcon,
  CreatorIcon,
  DifficultyStarIcon,
  EffortIcon,
  SkillIcon,
  SpaceIcon,
} from '@/icons/icons';

export const Route = createFileRoute('/bounty/$bountyId')({
  component: RouteComponent,
});

function RouteComponent() {
  const data = [
    {
      proposalName:
        'Added 30 unique crypto projects Added 30 unique crypto projects Added 30 unique crypto projects Added 30 unique crypto projects.',
      creator: 'Alice',
      status: statusItems[0],
      payout: '$5,000',
    },
    {
      proposalName: 'Added 19 projects',
      creator: 'Bob',
      status: statusItems[1],
      payout: '$3,200',
    },
    {
      proposalName: 'Added 1 project',
      creator: 'Charlie',
      status: statusItems[0],
      payout: '$0',
    },
    {
      proposalName: 'Added 1 project',
      creator: 'Charlie',
      status: statusItems[2],
      payout: '$11,000',
    },
  ];
  return (
    <div className="xl:px-22 2xl:px-44">
      <PageBody title={<span className="main-title">Publish unique crypto projects</span>}>
        <div className="flex flex-col gap-10">
          <Tag variant="active" text="Active" className="tag-text py-1.5" />
          <InfoCard
            editMode={false}
            items={[
              { label: 'Reward', value: '20,000', icon: <BountyFilledIcon width={12} height={12} /> },
              { label: 'Active until', value: 'Nov 30, 2025', icon: <CalenderIcon /> },
              { label: 'Difficulty', value: 'Medium', icon: <DifficultyStarIcon /> },
              { label: 'Effort', value: 'Moderate', icon: <EffortIcon /> },
              {
                label: 'Skills',
                value: (
                  <div className="flex flex-row flex-wrap gap-1 w-full justify-end">
                    <Tag variant="skill" text="Scraping" className="tag-text py-1.5" />
                    <Tag variant="skill" text="Publishing" className="tag-text py-1.5" />
                    <Tag variant="skill" text="Development" className="tag-text py-1.5" />
                    <Tag variant="skill" text="API Integrations" className="tag-text py-1.5" />
                    <Tag variant="skill" text="Interdisciplinarity" className="tag-text py-1.5" />
                    <Tag variant="skill" text="Organizational-leadership" className="tag-text py-1.5" />
                    <Tag variant="skill" text="Conflict-resolution-techniques" className="tag-text py-1.5" />
                    <Tag variant="skill" text="Publishing" className="tag-text py-1.5" />
                    <Tag variant="skill" text="Tooling" className="tag-text py-1.5" />
                    <Tag variant="skill" text="Publishing" className="tag-text py-1.5" />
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
                    imgSize={3}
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
                  <TagCard image={'/images/mini_profile.png'} imgSize={3} tag={'Nik'} action="" hasBackground={false} />
                ),
                icon: <CreatorIcon />,
              },
              { label: 'Max contributors', description: 'Max contributors description', value: '3' },
              { label: 'Interested', description: 'Interested description', value: '486' },
              { label: 'Allocated', description: 'Allocated description', value: '2' },
              { label: 'Submissions', description: 'Submissions description', value: '1' },
            ]}
          />
          <DescriptionCard
            editMode={false}
            title="Description"
            description="Document emerging crypto projects with descriptions, key features, and official links.

Help expand the Crypto space by contributing detailed entries for 500 projects. Each project should include its name, category (e.g., DeFi, NFT, Layer 1, Infrastructure), a short description of what it does, founding year, and any official links (website, GitHub, Twitter, etc.).

Where possible, include details like the team behind it, funding information, or notable milestones. The goal is to create a comprehensive, reliable, and interlinked dataset of crypto projects that users can explore like a living wiki.

This bounty is ideal for contributors who enjoy research, fact-checking, and building structured knowledge."
          />
          <SubmissionsTable submissions={data} />
        </div>
      </PageBody>
    </div>
  );
}
