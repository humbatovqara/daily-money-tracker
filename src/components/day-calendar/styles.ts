export const styles = {
  root: 'flex flex-col gap-3',
  calendar: 'p-0 [--cell-size:--spacing(10)]',
  fullWidth: 'w-full',
  balance: 'text-[0.625rem]! tabular-nums',
  overspent: '[&_button:not([data-selected-single=true])]:text-destructive',
  legend: 'text-center text-xs text-muted-foreground',
  legendOverspent: 'text-destructive',
}
