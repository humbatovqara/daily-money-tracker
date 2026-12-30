import { cn } from 'cn'
import { styles } from './styles'

/** A month at a glance, in percent of the chart height. Decorative, not real data. */
const PAST_DAYS = [46, 62, 38, 70, 54, 28, 66, 80, 58, 42, 74, 50, 64, 34, 78, 60, 72]
const TODAY = 100
const FUTURE_DAYS = Array<number>(12).fill(22)

export function LoginHero() {
  return (
    <header className={styles.root}>
      <div aria-hidden className={styles.chart}>
        {[...PAST_DAYS, TODAY, ...FUTURE_DAYS].map((height, day) => (
          <span
            key={day}
            className={cn(
              styles.bar,
              day < PAST_DAYS.length && styles.past,
              day === PAST_DAYS.length && styles.today,
              day > PAST_DAYS.length && styles.future,
            )}
            style={{ height: `${height}%`, animationDelay: `${day * 18}ms` }}
          />
        ))}
      </div>
      <div className={styles.text}>
        <h1 className={styles.title}>Günlük limit</h1>
        <p className={styles.tagline}>Bu gün nə qədər xərcləyə biləcəyini bil.</p>
      </div>
    </header>
  )
}
