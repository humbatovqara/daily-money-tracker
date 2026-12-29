export function LoadingMessage() {
  return <p className="py-12 text-center text-sm text-muted-foreground">Yüklənir…</p>
}

export function ErrorMessage({ children }: { children: string }) {
  return (
    <p role="alert" className="text-center text-sm text-destructive">
      {children}
    </p>
  )
}

export const LOAD_ERROR = 'Məlumat yüklənmədi. İnterneti yoxla və tətbiqi yenidən aç.'
export const SAVE_ERROR = 'Yadda saxlanmadı. İnterneti yoxla və yenidən cəhd et.'
