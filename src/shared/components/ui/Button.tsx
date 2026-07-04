import * as React from 'react'
import { cn } from '@/shared/lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading = false, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          // Base styles
          'relative inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 disabled:opacity-40 disabled:pointer-events-none active:scale-[0.98]',
          
          // Variants
          {
            // Primary: brand-primary bg, white text, brand-primary-hover on hover
            'bg-brand-primary text-neutral-0 hover:bg-brand-primary-hover shadow-sm': variant === 'primary',
            // Secondary: neutral-100 bg, neutral-900 text, neutral-300 border
            'bg-neutral-100 text-neutral-900 border border-neutral-300 hover:bg-neutral-300/50 shadow-sm': variant === 'secondary',
            // Ghost: transparent bg, neutral-700 text, neutral-100 on hover
            'bg-transparent text-neutral-700 hover:bg-neutral-100': variant === 'ghost',
            // Danger: danger bg, white text, dark danger on hover
            'bg-danger text-neutral-0 hover:bg-danger/95 shadow-sm': variant === 'danger',
          },

          // Sizes (height + horizontal padding + radius)
          {
            'h-[28px] px-3 text-small rounded-sm': size === 'sm',
            'h-[36px] px-4 text-body rounded-sm': size === 'md',
            'h-[44px] px-6 text-h3 rounded-sm': size === 'lg',
          },
          className
        )}
        {...props}
      >
        {isLoading && (
          <span className="absolute inset-0 flex items-center justify-center">
            <svg
              className="animate-spin h-4 w-4 text-current"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          </span>
        )}
        <span className={cn('flex items-center gap-2', isLoading && 'opacity-0')}>
          {children}
        </span>
      </button>
    )
  }
)

Button.displayName = 'Button'
