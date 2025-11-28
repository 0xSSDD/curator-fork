import { Form } from '@base-ui-components/react/form';
import { Button, Field, Input, IntegerInput, MiniDateFields, Select, type SelectItem } from '@geo/design-system';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import React from 'react';
import { DescriptionCard, InfoCard } from '@/components/bounty-details';
import PageBody from '@/components/page-body';
import { SkillsCombobox } from '@/components/skills-combobox';
import TagCard from '@/components/tag-card';
import { contributorsTypeItems } from '@/data/contributorsTypeItems';
import { difficultyStatusItems } from '@/data/difficultyStatusItems';
import { effortStatusItems } from '@/data/effortStatusItems';
import { skillItems } from '@/data/skillsItems';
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
  const navigate = useNavigate();
  const formRef = React.useRef<HTMLFormElement>(null);
  const [isValid, setIsValid] = React.useState(false);
  const [errors, _setErrors] = React.useState({});
  const [_loading, setLoading] = React.useState(false);
  const [activeUntilDate, setActiveUntilDate] = React.useState('');
  const [skills, setSkills] = React.useState<string[]>([]);
  const skillItemsCopy = React.useMemo(() => skillItems, []);
  const [difficultyValue, setDifficultyValue] = React.useState('');
  const [effortValue, setEffortValue] = React.useState('');
  const [contributersValue, setContributersValue] = React.useState('');
  React.useEffect(() => {
    // read validity directly here so we can depend on the backing state
    console.log(
      'Validating form due to state change...',
      formRef.current?.checkValidity(),
      activeUntilDate,
      contributersValue,
      effortValue,
      difficultyValue,
    );
    if (
      activeUntilDate === '' ||
      skills.length === 0 ||
      contributersValue === '' ||
      effortValue === '' ||
      difficultyValue === ''
    ) {
      console.log('Form is invalid due to missing required fields');
      setIsValid(false);
      return;
    }
    const valid = formRef.current?.checkValidity() ?? false;
    setIsValid(valid);
  }, [activeUntilDate, skills, contributersValue, effortValue, difficultyValue]);

  const onChange = (_e?: React.FormEvent<HTMLFormElement>) => {
    // prefer using the real form element validity, but keep the handler signature for Form's onChange
    if (
      activeUntilDate === '' ||
      skills.length === 0 ||
      contributersValue === '' ||
      effortValue === '' ||
      difficultyValue === ''
    ) {
      console.log('Form is invalid due to missing required fields');
      setIsValid(false);
      return;
    }
    const valid = formRef.current?.checkValidity() ?? false;
    console.log('Validating form...', valid);
    setIsValid(valid);
  };

  return (
    <Form
      errors={errors}
      onSubmit={async (event) => {
        event.preventDefault();
        // use the event target validity (the real form element)
        if (event.currentTarget.checkValidity() === false) {
          formRef.current?.reportValidity();
          return;
        }
        const formData = new FormData(event.currentTarget);
        console.log('Form Data:', Object.fromEntries(formData.entries()));
        setLoading(true);
        alert('Bounty published!');
      }}
      className="max-w-2xl"
      onChange={onChange}
      ref={formRef}
    >
      <PageBody
        title={
          <Field.Root name="name">
            <Input required={true} type="text" placeholder="Bounty name..." className="main-title" />
            <Field.Error className="meta-title text-accent-error" match="valueMissing">
              Required
            </Field.Error>
          </Field.Root>
        }
      >
        <div className="flex flex-col gap-10">
          <InfoCard
            editMode={true}
            items={[
              {
                label: 'Reward',
                value: (
                  <Field.Root name="reward">
                    <IntegerInput name="reward" required={true} min={1} placeholder="0" className="text-right" />
                    <Field.Error className="meta-title text-accent-error" match="valueMissing">
                      Required
                    </Field.Error>
                  </Field.Root>
                ),
                icon: <BountyFilledIcon width={12} height={12} />,
              },
              {
                label: 'Active until',
                value: (
                  <Field.Root name="activeUntilDate">
                    <MiniDateFields
                      value={activeUntilDate}
                      onChange={(val) => {
                        // update the backing state; validation will run via useEffect
                        setActiveUntilDate(val);
                        onChange();
                      }}
                    />
                    {/* Hidden input synced to MiniDateFields value */}
                    <input type="hidden" name="activeUntilDate" value={activeUntilDate} required />
                    <Field.Error className="meta-title text-accent-error" match="valueMissing">
                      Required
                    </Field.Error>
                  </Field.Root>
                ),
                icon: <CalenderIcon />,
              },
              {
                label: 'Difficulty',
                value: (
                  <Field.Root name="difficulty">
                    <Select
                      key={'difficulty'}
                      placeholder="Select..."
                      nameOfDropdown="difficulty"
                      required={true}
                      multiple={false}
                      items={difficultyStatusItems}
                      onChange={(value: SelectItem | SelectItem[] | undefined) => {
                        if (!value) return;
                        console.log('difficulty changed', value);
                        const selected = Array.isArray(value) ? value[0] : value;
                        setDifficultyValue(selected.value);
                        onChange();
                      }}
                    />
                    <input type="hidden" name="difficulty" value={difficultyValue} required />
                    <Field.Error className="meta-title text-accent-error" match="valueMissing">
                      Required
                    </Field.Error>
                  </Field.Root>
                ),
                icon: <DifficultyStarIcon />,
              },
              {
                label: 'Effort',
                value: (
                  <Field.Root name="effort">
                    <Select
                      key={'effort'}
                      placeholder="Select..."
                      nameOfDropdown="effort"
                      required={true}
                      multiple={false}
                      items={effortStatusItems}
                      onChange={(value: SelectItem | SelectItem[] | undefined) => {
                        if (!value) return;
                        console.log('effort changed', value);
                        const selected = Array.isArray(value) ? value[0] : value;
                        setEffortValue(selected.value);
                        onChange();
                      }}
                    />
                    <input type="hidden" name="effort" value={effortValue} required />
                    <Field.Error className="meta-title text-accent-error" match="valueMissing">
                      Required
                    </Field.Error>
                  </Field.Root>
                ),
                icon: <EffortIcon />,
              },
              {
                label: 'Skills',
                value: (
                  <Field.Root name="skills" className={'w-full'}>
                    <SkillsCombobox
                      items={skillItemsCopy}
                      nameOfDropdown="skill"
                      searchable={true}
                      multiple={true}
                      required={true}
                      onChange={(value) => {
                        if (!value) return;
                        if (Array.isArray(value)) {
                          const values = value.map((v) => v.value);
                          setSkills(values);
                        } else {
                          setSkills([value.value]);
                        }
                        onChange();
                      }}
                    />
                    <input type="hidden" name="skills" value={skills.map((s) => s).join(',')} required />
                    <Field.Error className="meta-title text-accent-error" match="valueMissing">
                      Required
                    </Field.Error>
                  </Field.Root>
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
                    radius={4}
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
                  <TagCard
                    image={'/images/mini_profile.png'}
                    imgSize={3}
                    radius={1000}
                    tag={'Nik'}
                    action=""
                    hasBackground={false}
                  />
                ),
                icon: <CreatorIcon />,
              },
              {
                label: (
                  <Field.Root name="contributorType">
                    <Select
                      key={'contributorType'}
                      placeholder="Max contributors..."
                      nameOfDropdown=""
                      required={true}
                      multiple={false}
                      items={contributorsTypeItems}
                      onChange={(value: SelectItem | SelectItem[] | undefined) => {
                        if (!value) return;
                        console.log('contributor type changed', value);
                        const selected = Array.isArray(value) ? value[0] : value;
                        setContributersValue(selected.value);
                      }}
                    />
                    <input type="hidden" name="contributorType" value={contributersValue} required />
                    <Field.Error className="meta-title text-accent-error" match="valueMissing">
                      Required
                    </Field.Error>
                  </Field.Root>
                ),
                description: '',
                value:
                  contributersValue === 'Unlimited contributors' ? (
                    'Unlimited'
                  ) : (
                    <Field.Root name="contributors">
                      <IntegerInput
                        name="contributors"
                        required={true}
                        min={1}
                        placeholder="0"
                        className="text-right"
                      />
                      <Field.Error className="meta-title text-accent-error" match="valueMissing">
                        Required
                      </Field.Error>
                    </Field.Root>
                  ),
              },
              ...(contributersValue === 'Unlimited contributors'
                ? [
                    {
                      label: 'Self-assigned',
                      description: 'Self-assigned description',
                      value: '0',
                    },
                  ]
                : [
                    {
                      label: 'Interested',
                      description: '',
                      value: '0',
                    },
                    {
                      label: 'Allocated',
                      description: '',
                      value: '0',
                    },
                  ]),
              {
                label: 'Submissions',
                description: '',
                value: '0',
              },
            ]}
          />

          <DescriptionCard editMode={true} title="Description" description="" />

          <div className="flex flex-row justify-between items-center w-full">
            <Button variant="secondary" className="button-text" onClick={() => navigate({ to: '/editors' })}>
              {'Cancel'}
            </Button>
            <Button variant="primary" disabled={!isValid} type="submit" className="button-text  ">
              {'Publish bounty'}
            </Button>
          </div>
        </div>
      </PageBody>
    </Form>
  );
}
