import { Combobox as BaseCombobox } from '@base-ui-components/react/combobox';
import { Button, Divider } from '@geo/design-system';
import { AutoTooltipTruncate } from '@geo/design-system/components/auto-tooltip-truncate';
import React from 'react';
import { SkillIcon } from '@/icons/icons';

export interface SkillsComboboxItem {
  label: string;
  value: string;
  isSelected: boolean;
  isAllOption: boolean;
}

interface SkillsComboboxProps {
  nameOfDropdown: string;
  items: SkillsComboboxItem[];
  multiple?: boolean;
  searchable: boolean;
  required?: boolean;
  onChange?: (value: SkillsComboboxItem | SkillsComboboxItem[] | undefined) => void;
}

export function SkillsCombobox({
  items,
  multiple = false,
  onChange,
  nameOfDropdown = 'item',
  searchable = true,
  required = false,
}: SkillsComboboxProps) {
  const id = React.useId();
  const rootId = React.useId();
  const [query, setQuery] = React.useState('');
  const [open, setOpen] = React.useState(false);
  // ✅ Maintain internal selection state
  const [selectedItems, setSelectedItems] = React.useState<SkillsComboboxItem[]>(items.filter((i) => i.isSelected));
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  // Utility: convert item to string label
  const itemToStringLabel = (item: SkillsComboboxItem) => item.label;

  // Custom filter
  const customFilter = (
    itemValue: SkillsComboboxItem,
    query: string,
    itemToStringLabel?: (item: SkillsComboboxItem) => string,
  ): boolean => {
    const label = itemToStringLabel ? itemToStringLabel(itemValue) : '';
    return label.toLowerCase().includes(query.toLowerCase());
  };

  const onValueChange = (
    value: SkillsComboboxItem | SkillsComboboxItem[],
    eventDetails: BaseCombobox.Root.ChangeEventDetails,
  ) => {
    console.log('onValueChange', required, value, eventDetails);

    let normalized: SkillsComboboxItem[] = [];

    if (multiple && Array.isArray(value)) {
      const allOption = items.find((i) => i.isAllOption);

      if (allOption) {
        const hasAll = value.some((v) => v.value === allOption.value);
        const allIsLast = value?.[value.length - 1]?.value === allOption.value;

        if (hasAll && allIsLast) {
          console.log("✅ 'All' is last and selected — keeping only 'All'");
          normalized = [allOption];
        } else {
          normalized = value.filter((v) => v.value !== allOption.value);

          const allExceptAll = items.filter((i) => i.value !== allOption.value);
          if (normalized.length === allExceptAll.length) {
            console.log("✅ All items (except 'All') selected — replacing with 'All'");
            normalized = [allOption];
          }
        }
      } else {
        normalized = value;
      }

      // 🔄 Update each item's isSelected flag
      items.forEach((item) => {
        item.isSelected = normalized.some((selected) => selected.value === item.value);
      });

      setSelectedItems(normalized);
    } else if (!multiple && value) {
      normalized = [value as SkillsComboboxItem];

      // 🔄 Update single selection
      items.forEach((item) => {
        item.isSelected = item.value === (value as SkillsComboboxItem).value;
      });

      setSelectedItems(normalized);
    } else {
      // No selection
      items.forEach((item) => {
        item.isSelected = false;
      });
      setSelectedItems([]);
    }

    // Notify parent
    if (onChange) {
      onChange(multiple ? normalized : normalized[0]);
    }
  };

  return (
    <BaseCombobox.Root
      id={rootId}
      multiple={multiple}
      items={items}
      itemToStringLabel={itemToStringLabel}
      filter={customFilter}
      onValueChange={onValueChange}
      value={multiple ? selectedItems : selectedItems[0] || undefined}
      open={open}
      onOpenChange={(open, _e) => {
        setQuery('');
        setOpen(open);
      }}
    >
      {/* Trigger Button */}
      <div className="flex flex-col items-end justify-between gap-1.5 w-full">
        <div className="flex flex-row items-center justify-between w-full">
          <div className="flex flex-row items-center">
            <div className="flex items-center justify-center w-3 h-3">
              <SkillIcon />
            </div>
            <span className="tag-text ml-2 text-grey-light-text">{'Skills'}</span>
          </div>
          <BaseCombobox.Trigger className="custom-dropdown justify-items-center items-center h-6 w-6 border border-grey-light rounded-md bg-white">
            <PlusIcon />
          </BaseCombobox.Trigger>
        </div>

        {selectedItems.length > 0 && (
          <BaseCombobox.Chips
            className="flex flex-wrap items-center justify-end gap-1.5"
            aria-label="Selected entities"
            ref={containerRef}
          >
            <BaseCombobox.Value>
              {(value: SkillsComboboxItem[]) =>
                value.map((entity) => (
                  <BaseCombobox.Chip
                    key={entity.value}
                    className="flex flex-row items-center w-auto justify-between  h-6 rounded-md bg-white border border-grey-light p-1.5 gap-1.5"
                  >
                    <AutoTooltipTruncate text={entity.label} max={20} />
                    <BaseCombobox.ChipRemove
                      className="text-grey-light hover:text-dark-text cursor-pointer"
                      aria-label="Remove"
                    >
                      <XIcon />
                    </BaseCombobox.ChipRemove>
                  </BaseCombobox.Chip>
                ))
              }
            </BaseCombobox.Value>
          </BaseCombobox.Chips>
        )}
      </div>
      {/* Popup / Dropdown */}
      <BaseCombobox.Portal>
        <BaseCombobox.Positioner align="end" side="bottom" className="outline-none" sideOffset={4}>
          <BaseCombobox.Popup
            className="box-border flex flex-col items-start 
              w-full max-h-[300px] bg-white border border-grey-light 
              shadow-[0_4px_25px_rgba(0,0,0,0.25)] rounded-xl"
          >
            {/* Search box */}
            {searchable && (
              <div className="flex flex-row items-center gap-2 mx-3 my-2.5 bg-white ">
                <SearchIcon className="w-4 h-4 text-grey-light-text" />
                <BaseCombobox.Input
                  id={id}
                  value={query}
                  onChange={(val) => setQuery(val.target.value)}
                  className="flex-1 text-[16px]  font-medium text-gray-800 placeholder-gray-400 focus:outline-none bg-transparent"
                />
              </div>
            )}
            {searchable && <Divider />}
            {/* Empty State */}
            <BaseCombobox.Empty>
              <div className="flex flex-row justify-center items-center px-4 py-1 gap-2.5 w-[217px] h-[21px] bg-divider flex-none order-1 self-stretch grow-0">
                <div className="meta-title  h-[13px] flex items-center text-grey-light-text flex-none order-0 grow">
                  {`No ${nameOfDropdown}s found`}
                </div>
              </div>
              <div className="flex justify-end p-2">
                <Button
                  variant="secondary"
                  className="h-full w-full border-0 px-3 py-2.5 text-left text-grey-light-text"
                  onClick={() => {
                    if (query) {
                      //const id = IdUtils.generate();
                      //const name = query;
                      setQuery('');
                      setSelectedItems([
                        ...selectedItems,
                        { label: query, value: query, isSelected: true, isAllOption: false },
                      ]);
                      onChange?.([
                        ...selectedItems,
                        { label: query, value: query, isSelected: true, isAllOption: false },
                      ]);
                      setOpen(false);
                      // const { ops: createEntityOps } = Graph.createEntity({ id, name, types: [ContentIds.SKILL_TYPE] });
                      // const entityWithOps: EntityItem = { id, name, ops: createEntityOps };
                      // setSelected((prev) => {
                      //   const next = [...prev, entityWithOps];
                      //   onChange?.(next);
                      //   return next;
                      // });
                    }
                  }}
                >
                  {`Create ${query}`}
                </Button>
              </div>
            </BaseCombobox.Empty>

            {/* Item List */}
            <BaseCombobox.List
              className="flex flex-col overflow-y-auto rounded-lg gap-1 p-1 w-full
              scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent"
            >
              {(item: SkillsComboboxItem) => (
                <BaseCombobox.Item
                  key={item.value}
                  value={item}
                  aria-label={item.label}
                  className={`flex flex-row items-center justify-between px-3 py-2.5 w-full rounded-lg  hover:bg-accent-blue-grey-hover cursor-pointer
                    ${selectedItems.find((i) => i.value === item.value) ? 'bg-accent-blue-grey-bg' : ' bg-white'} 
                    transition-colors duration-150`}
                >
                  <span className="button-text text-dark-text">{item.label}</span>
                  <BaseCombobox.ItemIndicator>
                    <CheckIcon />
                  </BaseCombobox.ItemIndicator>
                </BaseCombobox.Item>
              )}
            </BaseCombobox.List>
          </BaseCombobox.Popup>
        </BaseCombobox.Positioner>
      </BaseCombobox.Portal>
    </BaseCombobox.Root>
  );
}
function SearchIcon(props: React.ComponentProps<'svg'>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <title>search</title>
      <rect x="0.5" y="0.5" width="12" height="12" rx="6" stroke="currentColor" />
      <path d="M15.33 15.33L11 11" stroke="currentColor" strokeLinecap="round" />
    </svg>
  );
}
function PlusIcon(props: React.ComponentProps<'svg'>) {
  return (
    <svg width="16" height="16" fill="none" {...props}>
      <title>Plus</title>
      <path d="M8 0V16" stroke="currentColor" />
      <path d="M0 8L16 8" stroke="currentColor" />
    </svg>
  );
}
function XIcon(props: React.ComponentProps<'svg'>) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <title>remove</title>
      <path d="M1.5 10.5L10.5 1.5" stroke="currentColor" strokeLinecap="round" />
      <path d="M1.5 1.5L10.5 10.5" stroke="currentColor" strokeLinecap="round" />
    </svg>
  );
}
function CheckIcon(props: React.ComponentProps<'svg'>) {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <title>check</title>
      <path d="M2.5 7.99674L6.16667 11.6634L13.5 4.33008" stroke="currentcolor" strokeLinecap="round" />
    </svg>
  );
}
