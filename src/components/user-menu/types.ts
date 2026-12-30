export interface UserMenuProps {
  email: string
  /** Left out when Face ID is already set up or not supported on this device. */
  onSetUpPasskey?: () => void
  onSignOut: () => void
}
