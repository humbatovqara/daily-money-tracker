import { useState } from 'react'
import { EyeIcon, EyeOffIcon } from 'lucide-react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { styles } from './styles'
import type { PasswordInputProps } from './types'

export function PasswordInput({ className, ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(false)

  return (
    <div className={styles.root}>
      <Input
        {...props}
        type={visible ? 'text' : 'password'}
        className={cn(className, styles.input)}
      />
      <Button
        type="button"
        variant="ghost"
        className={styles.toggle}
        aria-label={visible ? 'Şifrəni gizlət' : 'Şifrəni göstər'}
        onClick={() => setVisible(!visible)}
      >
        {visible ? <EyeOffIcon /> : <EyeIcon />}
      </Button>
    </div>
  )
}
