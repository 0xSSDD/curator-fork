import { Button, Select, StyledCombobox } from '@geo/design-system';
import { createFileRoute, Link } from '@tanstack/react-router';
import { BountiesTab } from '@/components/bounties-tab';
import EditorsDashboardCard from '@/components/editors-dashboard-card';
import SectionBody from '@/components/section-body';
import SectionTitle from '@/components/section-title';
import { spaceItems } from '@/data/spaces';
import { BountyFilledIcon, DifficultyStarIcon, EditorsIcon, PlusIcon, RecurringIcon } from '@/icons/icons';

export const Route = createFileRoute('/editors')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="flex flex-col gap-6">
      <SectionTitle
        icon={<EditorsIcon color="#6833FF" width={32} height={32} />}
        content={<span className="main-title">Editors</span>}
      />
      <div className="flex flex-col w-full items-start gap-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
          <EditorsDashboardCard
            icon={<BountyFilledIcon width={12} height={12} />}
            title="Space balance"
            counter="24,949,999"
          />

          <EditorsDashboardCard icon={<RecurringIcon />} title="Promised to bounties" counter="825,541" />

          <EditorsDashboardCard icon={<DifficultyStarIcon />} title="Active bounties" counter="14" />

          <EditorsDashboardCard
            icon={<BountyFilledIcon width={12} height={12} />}
            title="Total paid out"
            counter="375,000"
          />
        </div>

        <SectionBody title="Bounties">
          <div className="flex flex-col w-full gap-4">
            <div className="flex flex-row w-full gap-2">
              <div className="flex flex-row items-stretch sm:items-center gap-2 w-full">
                <StyledCombobox
                  multiple={true}
                  nameOfDropdown="space"
                  searchable={true}
                  items={spaceItems.map((c) => ({
                    image: c.imagePath,
                    value: c.id,
                    label: c.name,
                    isSelected: c.id === '0',
                    isAllOption: c.id === '0',
                  }))}
                  onChange={(v) => {
                    const selected = Array.isArray(v) ? v : [];
                    console.log('Selected Value: ', selected);
                  }}
                />
                <Select
                  nameOfDropdown="Status"
                  multiple={true}
                  items={[
                    { label: 'All', value: 'All', isAllOption: true, isSelected: true },
                    { label: 'Open', value: 'Open', isAllOption: false, isSelected: false },
                    { label: 'Close', value: 'Close', isAllOption: false, isSelected: false },
                    { label: 'Option01', value: '01', isAllOption: false, isSelected: false },
                    { label: 'Option02', value: '02', isAllOption: false, isSelected: false },
                    { label: 'Option03', value: '03', isAllOption: false, isSelected: false },
                  ]}
                />
                <Select
                  nameOfDropdown="Payout"
                  items={[
                    { label: 'Highest payout', value: 'Highest payout', isAllOption: false, isSelected: true },
                    { label: 'P0', value: 'P0', isAllOption: false, isSelected: false },
                    { label: 'P01', value: 'P01', isAllOption: false, isSelected: false },
                    { label: 'P02', value: 'P02', isAllOption: false, isSelected: false },
                    { label: 'P03', value: 'P03', isAllOption: false, isSelected: false },
                  ]}
                />
              </div>
              <Button
                as={Link}
                to="/bounty"
                variant="primary"
                className="flex flex-row justify-center items-center gap-2"
              >
                <PlusIcon />
                New
              </Button>
            </div>
            <div className="w-full">
              <BountiesTab />
            </div>
          </div>
        </SectionBody>
      </div>
    </div>
  );
}
