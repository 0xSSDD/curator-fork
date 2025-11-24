import { Select, StyledCombobox } from '@geo/design-system';
import { createFileRoute } from '@tanstack/react-router';
import { BountiesTab } from '@/components/bounties-tab';
import PageBody from '@/components/page-body';
import { availabilityStatusItems } from '@/data/availabilityStatusItems';
import { payoutStatusItems } from '@/data/payoutStatusItems';
import { spaceItems } from '@/data/spaces';
import { DashboardIcon } from '@/icons/icons';

export const Route = createFileRoute('/bounties')({
  component: RouteComponent,
});
function RouteComponent() {
  return (
    <PageBody
      icon={<DashboardIcon className="w-8 h-8 text-primary-purple" />}
      title={<span className="main-title">Bounties</span>}
    >
      <div className="flex flex-col w-full items-start gap-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full">
          <StyledCombobox
            multiple={true}
            required={false}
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
          <Select nameOfDropdown="Status" multiple={false} items={availabilityStatusItems} required={false} />
          <Select nameOfDropdown="Payout" multiple={false} items={payoutStatusItems} required={false} />
        </div>
        <div className="w-full">
          <BountiesTab />
        </div>
      </div>
    </PageBody>
  );
}
