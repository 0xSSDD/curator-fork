import { Button, Select, StyledCombobox } from '@geo/design-system';
import { createFileRoute, Link } from '@tanstack/react-router';
import { BountiesTab } from '@/components/bounties-tab';
import EditorsDashboardCard from '@/components/editors-dashboard-card';
import PageBody from '@/components/page-body';
import SectionBody from '@/components/section-body';
import { availabilityStatusItems } from '@/data/availabilityStatusItems';
import { payoutStatusItems } from '@/data/payoutStatusItems';
import { spaceItems } from '@/data/spaces';
import { BountyFilledIcon, DifficultyStarIcon, EditorsIcon, PlusIcon, RecurringIcon } from '@/icons/icons';

export const Route = createFileRoute('/editors')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PageBody
      icon={<EditorsIcon className="w-8 h-8 text-primary-purple" />}
      title={<span className="main-title">Editors</span>}
      rightHeaderContent={
        <StyledCombobox
          multiple={false}
          nameOfDropdown="space"
          searchable={true}
          required={true}
          items={spaceItems
            .filter((c) => c.id !== '0')
            .map((c) => ({
              image: c.imagePath,
              value: c.id,
              label: c.name,
              isSelected: c.id === '1',
              isAllOption: c.id === '0',
            }))}
          onChange={(v) => {
            const selected = Array.isArray(v) ? v : [];
            console.log('Selected Value: ', selected);
          }}
        />
      }
    >
      <div className="flex flex-col w-full items-start gap-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-5 w-full">
          <EditorsDashboardCard
            icon={<BountyFilledIcon className="w-3 h-3" />}
            title="Space balance"
            counter="24,949,999"
          />

          <EditorsDashboardCard
            icon={<RecurringIcon className="w-3 h-3" />}
            title="Promised to bounties"
            counter="825,541"
          />

          <EditorsDashboardCard
            icon={<DifficultyStarIcon className="w-3 h-3" />}
            title="Active bounties"
            counter="14"
          />

          <EditorsDashboardCard
            icon={<BountyFilledIcon className="w-3 h-3" />}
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
                <Select nameOfDropdown="Status" required={false} multiple={false} items={availabilityStatusItems} />
                <Select nameOfDropdown="Payout" required={false} multiple={false} items={payoutStatusItems} />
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
    </PageBody>
  );
}
