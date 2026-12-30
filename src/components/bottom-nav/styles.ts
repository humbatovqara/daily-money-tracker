export const styles = {
  root: 'fixed inset-x-0 bottom-0 z-40 border-t bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden',
  items: 'mx-auto grid h-16 max-w-md grid-cols-3',
  item: 'flex flex-col items-center justify-center gap-1 text-xs font-medium text-muted-foreground outline-none transition-colors focus-visible:text-foreground focus-visible:underline',
  active: 'text-foreground',
  icon: 'size-5',
}
