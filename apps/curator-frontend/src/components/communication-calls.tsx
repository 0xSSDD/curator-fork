import { Select, StyledCombobox } from '@geo/design-system';
import { availabilityStatusItems } from '@/data/availabilityStatusItems';
import { spaceItems } from '@/data/spaces';
import { CommunicationCallCard } from './communication-call';
import SectionBody from './section-body';

export function CommunicationCalls() {
  return (
    <SectionBody title="Community calls">
      <div className="flex flex-col items-start  gap-3 w-full grow-0 shrink-0">
        <div className="flex flex-row items-center gap-2">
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
        </div>

        <div className="flex flex-col items-start gap-10 w-full ">
          <CommunicationCallCard displayDate="Tuesday, October 27" />

          <CommunicationCallCard displayDate="Thursday, October 29" />
        </div>
      </div>
    </SectionBody>
  );
}
