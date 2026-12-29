import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PeriodForm } from '@/components/period-form'
import { PeriodsView } from '@/components/periods-view'
import { ErrorMessage, LOAD_ERROR, LoadingMessage } from '@/components/status-message'
import { TodayView } from '@/components/today-view'
import { useClock } from '@/hooks/use-clock'
import { usePeriods } from '@/hooks/use-periods'
import { findPeriod } from '@/lib/budget'
import type { Store } from '@/lib/store/types'

export function BudgetApp({ store }: { store: Store }) {
  const { today, refreshKey } = useClock()
  const { periods, failed, savePeriod } = usePeriods(store, refreshKey)
  if (!periods) return failed ? <ErrorMessage>{LOAD_ERROR}</ErrorMessage> : <LoadingMessage />

  const current = findPeriod(periods, today)

  return (
    <Tabs defaultValue="today" className="gap-4">
      <TabsList className="w-full group-data-horizontal/tabs:h-11">
        <TabsTrigger value="today">Bu gün</TabsTrigger>
        <TabsTrigger value="periods" disabled={periods.length === 0}>
          Cədvəl
        </TabsTrigger>
      </TabsList>

      <TabsContent value="today">
        {current ? (
          <TodayView
            key={current.id}
            store={store}
            period={current}
            today={today}
            refreshKey={refreshKey}
          />
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Yeni dövr başlat</CardTitle>
            </CardHeader>
            <CardContent>
              <PeriodForm periods={periods} defaultStart={today} onSave={savePeriod} />
            </CardContent>
          </Card>
        )}
      </TabsContent>

      <TabsContent value="periods">
        {periods.length > 0 && (
          <PeriodsView
            store={store}
            periods={periods}
            today={today}
            refreshKey={refreshKey}
            onSavePeriod={savePeriod}
          />
        )}
      </TabsContent>
    </Tabs>
  )
}
