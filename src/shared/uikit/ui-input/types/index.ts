import type { InputVariants } from '..'

export interface Props {
  size?: InputVariants['size']
  className?: string
  hasIcon?: boolean
  iconPosition?: 'before' | 'after'
  label?: string
  placeholder?: string
  attributes?: Record<string, string>
  isTextarea?: boolean
}
