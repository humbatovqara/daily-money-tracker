export type AppView = 'day' | 'calendar' | 'table'

export interface BottomNavProps {
  view: AppView
  onChange: (view: AppView) => void
}
