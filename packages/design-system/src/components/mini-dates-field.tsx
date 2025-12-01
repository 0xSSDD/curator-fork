// MiniDateFields: accepts value string "YYYY-MM-DD" and onChange callback
export function MiniDateFields({ value = '', onChange }: { value?: string; onChange?: (val: string) => void }) {
  const parts = value.split('-');
  const year = parts[0] || '';
  const month = parts[1] || '';
  const day = parts[2] || '';

  const updateValue = (newYear: string, newMonth: string, newDay: string) => {
    const y = newYear.slice(0, 4);
    const m = newMonth.slice(0, 2);
    const d = newDay.slice(0, 2);
    const newVal = [y, m, d].filter(Boolean).join('-');
    if (onChange) onChange(newVal);
  };

  // input handlers with validation and auto-advance/backspace
  // (similar to previous version, omitted here for brevity)
  // Just copy the full handlers from earlier examples, or I can provide if you want.

  // For demo, minimal handlers:
  const handleChange = (field: 'year' | 'month' | 'day') => (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '');
    if (field === 'year') updateValue(val.slice(0, 4), month, day);
    if (field === 'month') updateValue(year, val.slice(0, 2), day);
    if (field === 'day') updateValue(year, month, val.slice(0, 2));
  };

  const separator = <span className="tag-text text-grey-medium  select-none">/</span>;

  return (
    <div className="flex flex-row items-center  justify-end gap-0.5 w-[100px] h-[13px]">
      <input
        type="text"
        inputMode="numeric"
        maxLength={4}
        placeholder="YYYY"
        value={year}
        onChange={handleChange('year')}
        className="w-9 tag-text text-dark-text placeholder:text-grey-medium focus:outline-none"
      />
      {separator}
      <input
        type="text"
        inputMode="numeric"
        maxLength={2}
        placeholder="MM"
        value={month}
        onChange={handleChange('month')}
        className="w-6 tag-text text-dark-text placeholder:text-grey-medium focus:outline-none"
      />
      {separator}
      <input
        type="text"
        inputMode="numeric"
        maxLength={2}
        placeholder="DD"
        value={day}
        onChange={handleChange('day')}
        className="w-5 tag-text text-dark-text placeholder:text-grey-medium focus:outline-none"
      />
    </div>
  );
}
