import { WarningIcon } from '@phosphor-icons/react';
import { forwardRef, type ComponentProps } from 'react';
import { tv } from 'tailwind-variants';

const labelVariants = tv({
  base: 'typography-xs uppercase tracking-wide transition-colors',
  variants: {
    variant: {
      default: 'text-gray-600 group-focus-within:text-blue-base',
      error: 'text-danger'
    }
  }
});

const inputFieldVariants = tv({
  base: [
    'w-full px-3 py-2 rounded-lg border-2 transition-colors duration-200',
    'typography-md placeholder:text-gray-400',
    'focus:outline-none focus:ring-0',
  ],
  variants: {
    variant: {
      default: 'border-gray-300 focus:border-blue-base',
      error: 'border-danger focus:border-danger'
    }
  }
});

type InputProps = ComponentProps<'input'> & {
  label?: string;
  error?: string;
  setValue?: (value: string) => void;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({
    className,
    label,
    error,
    ...props
  }, ref) => {
    const currentVariant = error ? 'error' : 'default';

    return (
      <div className="group w-full flex flex-col gap-2">
        {label && (
          <label className={labelVariants({ variant: currentVariant })}>
            {label}
          </label>
        )}

        <input
          ref={ref}
          className={inputFieldVariants({
            variant: currentVariant,
            class: className
          })}
          {...props}
        />

        {error && (
          <div className="flex items-center gap-2">
            <WarningIcon className="w-4 h-4 text-danger flex-shrink-0" />
            <span className="typography-sm text-gray-500">{error}</span>
          </div>
        )}
      </div>
    );
  }
);