import * as React from 'react'
import { cn } from '@/shared/lib/utils'

interface SkeletonBlockProps {
  className?: string
  width?: string | number
  height?: string | number
  circle?: boolean
}

export const SkeletonBlock: React.FC<SkeletonBlockProps> = ({
  className,
  width,
  height,
  circle = false,
}) => {
  return (
    <div
      className={cn(
        'bg-neutral-300/60 animate-pulse',
        circle ? 'rounded-full' : 'rounded-sm',
        className
      )}
      style={{
        width: width ?? undefined,
        height: height ?? undefined,
      }}
    />
  )
}
export default SkeletonBlock
