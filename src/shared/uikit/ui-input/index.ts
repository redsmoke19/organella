import { cva } from 'class-variance-authority'
import type { VariantProps } from 'class-variance-authority'

export const inputVariants = cva(
  [
    'input w-full rounded-md! transition-all border-none bg-quaternary/4 resize-none ring-primary ring-offset-0 outline-0 focus:outline-0 focus:ring-2 hover:ring-2 leading-none! placeholder:text-quaternary/60'
  ],
  {
    variants: {
      size: {
        sm: 'text-xs py-1 px-2',
        md: 'text-base p-3 leading-none!',
        lg: 'text-lg p-4'
      },
      disabled: {
        true: 'bg-disabled/50 text-disabled-content cursor-not-allowed',
        false: null
      },
      readonly: {
        true: 'cursor-default focus:ring-0 focus:outline-0 focus:border-quaternary hover:ring-0',
        false: 'focus:outline-0 focus:ring-2 focus:border-quaternary hover:ring-2'
      },
      hasIcon: {
        true: null,
        false: null
      },
      iconPosition: {
        before: null,
        after: null
      }
    },
    compoundVariants: [
      {
        hasIcon: true,
        iconPosition: 'before',
        size: 'md',
        class: 'pl-9'
      },
      {
        hasIcon: true,
        iconPosition: 'after',
        size: 'md',
        class: 'pr-9'
      }
    ]
  }
)

export type InputVariants = VariantProps<typeof inputVariants>
