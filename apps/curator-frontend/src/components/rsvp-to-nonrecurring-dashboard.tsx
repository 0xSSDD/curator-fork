import { Tabs } from '@geo/design-system';
import { BountyFilledIcon } from '@/icons/icons';
import { BountiesTab } from './bounties-tab';
import { CommunicationCalls } from './communication-calls';
import MyBountiesHeader from './my-bounties-header';
import SectionBody from './section-body';
import SectionTitle from './section-title';
import { SpacesTab } from './spaces-tab';

export default function RsvpToNonRecurringDashboard() {
  const tabs = [
    { value: 'Bounties', label: 'Bounties' },
    { value: 'Spaces', label: 'Spaces' },
  ];

  const panels = {
    Bounties: <BountiesTab className="my-5" />,
    Spaces: <SpacesTab />,
  };

  return (
    <div>
      <div className="flex flex-col gap-8">
        <SectionTitle
          icon={<BountyFilledIcon width={32} height={32} />}
          content={<span className="main-title">0</span>}
        />
        <div className="flex flex-row gap-8">
          <div className="flex flex-col gap-10 flex-[3]">
            <MyBountiesHeader />
            <SectionBody title="Recommended for you">
              <Tabs tabs={tabs} panels={panels} defaultValue="Bounties" />
            </SectionBody>
          </div>
          <div className="w-full flex-[1] flex-shrink-0">
            <CommunicationCalls />
          </div>
        </div>
      </div>
    </div>
  );
}
