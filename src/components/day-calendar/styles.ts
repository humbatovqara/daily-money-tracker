export const styles = {
  calendar: '[--cell-size:--spacing(10)]',
  // Red number with a dot under it; on the selected day only the dot is red.
  overspent: [
    '[&_button:not([data-selected-single=true])]:text-destructive',
    'after:pointer-events-none after:absolute after:bottom-1 after:left-1/2 after:z-20',
    'after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-destructive',
  ].join(' '),
}
