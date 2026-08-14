import { forwardRef, type InputHTMLAttributes } from 'react'
import { Check } from 'lucide-react'
import { cn } from '@/utils/cn'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, id, checked, ...props }, ref) => (
    <label className="flex items-start gap-3 cursor-pointer group">
      <div className="relative flex items-center justify-center mt-0.5">
        <input
          type="checkbox"
          id={id}
          ref={ref}
          checked={checked}
          className="peer sr-only"
          {...props}
        />
        <div
          className={cn(
            'h-5 w-5 rounded border-2 border-border bg-white transition-all peer-focus-visible:ring-2 peer-focus-visible:ring-primary/30 peer-checked:bg-primary peer-checked:border-primary',
            className
          )}
        >
          {checked && <Check className="h-4 w-4 text-white absolute top-0.5 left-0.5" strokeWidth={3} />}
        </div>
      </div>
      {label && (
        <span className="text-sm text-foreground group-hover:text-primary transition-colors">
          {label}
        </span>
      )}
    </label>
  )
)
Checkbox.displayName = 'Checkbox'

export { Checkbox }
