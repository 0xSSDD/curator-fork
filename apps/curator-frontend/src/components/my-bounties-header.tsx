import { Select, StyledCombobox } from '@geo/design-system';
import { availabilityStatusItems } from '@/data/availabilityStatusItems';
import { payoutStatusItems } from '@/data/payoutStatusItems';
import { spaceItems } from '@/data/spaces';
import SectionBody from './section-body';

export default function MyBountiesHeader() {
  return (
    <SectionBody title="My bounties">
      <div className="flex flex-col gap-4">
        <div className="flex flex-row items-center gap-2 w-full">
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
          <Select nameOfDropdown="Status" multiple={false} items={availabilityStatusItems} required={false} />
          <Select nameOfDropdown="Payout" multiple={false} items={payoutStatusItems} required={false} />
        </div>
        <p className="w-full flex items-center body-copy text-dark-text grow-0">
          {'Self-assigned or allocated bounties will appear here'}
        </p>
      </div>
    </SectionBody>
  );
}
