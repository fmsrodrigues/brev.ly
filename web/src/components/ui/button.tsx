import { Slot } from '@radix-ui/react-slot';
import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const buttonVariants = tv({
  base: "text-center disabled:opacity-50 disabled:pointer-events-none aria-disabled:opacity-50 aria-disabled:pointer-events-none",

  variants: {
    variant: {
      primary: 'rounded-lg px-5 py-3 typography-md text-white bg-blue-base hover:bg-blue-dark',
      secondary: 'rounded-sm flex items-center justify-center p-1 typography-xs font-semibold text-gray-500 bg-gray-200 border hover:border-blue-base border-1 border-transparent gap-1',
      icon: 'rounded-sm p-1 text-gray-500 bg-gray-200 transition-colors p-2 border-1 border-transparent'
    },
  },

  defaultVariants: {
    variant: 'primary'
  }
})

type ButtonProps = ComponentProps<'button'> & VariantProps<typeof buttonVariants> & {
  asChild?: boolean
}

export function Button({ variant, className, asChild, ...props }: ButtonProps) {
  const Component = asChild ? Slot : 'button';

  return (
    <Component
      className={buttonVariants({ variant, className })}
      {...props}
    />
  )
}