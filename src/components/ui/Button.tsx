import { ButtonHTMLAttributes } from 'react'
import { clsx } from 'clsx'

export function Button({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary'|'ghost' }) {
  const variant = (props as any).variant ?? 'primary'
  return (
    <button
      {...props}
      className={clsx(
        'px-4 py-2 rounded-lg text-sm',
        variant === 'primary' && 'bg-brand-500 hover:bg-brand-400 text-white',
        variant === 'ghost' && 'bg-white/10 hover:bg-white/20',
        className,
      )}
    />
  )
}


