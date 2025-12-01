import { Input } from './input.js';

function IntegerInput(props: React.ComponentProps<'input'>) {
  const { onKeyDown, onInput, ...rest } = props;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (['e', 'E', '+', '-', '.', ','].includes(e.key)) {
      e.preventDefault();
    }
    if (onKeyDown) {
      onKeyDown(e);
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.currentTarget;
    const sanitized = input.value.replace(/\D+/g, '');
    if (sanitized !== input.value) {
      input.value = sanitized;
    }
    if (onInput) {
      onInput(e);
    }
  };

  return <Input type="number" step={1} inputMode="numeric" onKeyDown={handleKeyDown} onInput={handleInput} {...rest} />;
}

export { IntegerInput };
