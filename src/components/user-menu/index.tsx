import { ChevronsUpDownIcon, LogOutIcon, ScanFaceIcon } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { styles } from './styles'
import type { UserMenuProps } from './types'

export function UserMenu({ email, onSetUpPasskey, onSignOut }: UserMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" className={styles.trigger} aria-label={`Hesab: ${email}`} />}
      >
        <Avatar size="sm">
          <AvatarFallback>{email.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
        <span className={styles.name}>{email.split('@')[0]}</span>
        <ChevronsUpDownIcon className={styles.chevron} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className={styles.content}>
        <DropdownMenuGroup>
          <DropdownMenuLabel className={styles.label}>
            Daxil olan hesab
            <span className={styles.email}>{email}</span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        {onSetUpPasskey && (
          <DropdownMenuItem className={styles.item} onClick={onSetUpPasskey}>
            <ScanFaceIcon /> Face ID ilə girişi qoş
          </DropdownMenuItem>
        )}
        <DropdownMenuItem className={styles.item} onClick={onSignOut}>
          <LogOutIcon /> Çıxış
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
