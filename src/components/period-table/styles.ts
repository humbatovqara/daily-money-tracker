export const styles = {
  empty: 'py-12 text-center text-sm text-muted-foreground',
  // On wide screens the table scrolls inside its own box, under a fixed header.
  root: 'lg:*:data-[slot=table-container]:max-h-96',
  header: 'lg:sticky lg:top-0 lg:z-10 lg:bg-background',
  row: 'h-11 cursor-pointer',
  dayCell: 'px-1',
  amountCell: 'px-1 text-right',
  totalCell: 'px-1 text-right font-medium',
  zero: 'text-muted-foreground',
}
