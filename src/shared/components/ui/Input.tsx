import * as React from 'react'
import { cn } from '@/shared/lib/utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  prefixIcon?: React.ReactNode
  prefixText?: string
  rightAlign?: boolean
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', label, error, helperText, prefixIcon, prefixText, rightAlign = false, disabled, ...props }, ref) => {
    const inputId = React.useId()
    const errorId = error ? `${inputId}-error` : undefined

    return (
      <div className="flex flex-col gap-1 w-full text-left">
        {label && (
          <label htmlFor={inputId} className="text-small font-medium text-neutral-700">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {prefixIcon && (
            <div className="absolute left-3 flex items-center pointer-events-none text-neutral-500">
              {prefixIcon}
            </div>
          )}
          {prefixText && (
            <div className="absolute left-4 flex items-center pointer-events-none text-neutral-500 font-medium text-body">
              {prefixText}
            </div>
          )}
          <input
            id={inputId}
            ref={ref}
            type={type}
            disabled={disabled}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={errorId}
            className={cn(
              // Base Input styles: 36px height, 16px horizontal padding, 1px border, radius-sm, tabular nums
              'h-[36px] w-full border bg-neutral-0 text-body text-neutral-900 transition-all placeholder:text-neutral-500 rounded-sm disabled:opacity-40 disabled:bg-neutral-100 tabular-nums focus:outline-none',
              
              // Padding based on prefixes
              prefixIcon ? 'pl-9 pr-4' : prefixText ? 'pl-8 pr-4' : 'px-4',
              
              // Right alignment for numbers/currencies
              rightAlign ? 'text-right' : 'text-left',
              
              // Standard border + focus states
              'border-neutral-300 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20',
              
              // Error styles
              error && 'border-danger focus:border-danger focus:ring-danger/20',
              
              className
            )}
            {...props}
          />
          {error && (
            <div className="absolute right-3 flex items-center pointer-events-none text-danger">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          )}
        </div>
        {error ? (
          <p id={errorId} className="text-small text-danger font-medium flex items-center gap-1 mt-0.5">
            {error}
          </p>
        ) : helperText ? (
          <p className="text-small text-neutral-500 mt-0.5">{helperText}</p>
        ) : null}
      </div>
    )
  }
)

Input.displayName = 'Input'
