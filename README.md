# Günlük limit

Xərclik pulu maaşdan maaşa qədər olan günlərə bölür və hər gün nə qədər qaldığını hesablayır.

- **Günün qalığı** = günlük limit − xərc + gəlir (limit aşılanda mənfi olur)
- **Toplam qalıq** = dövrün əvvəlindən bu günə qədər günlük qalıqların cəmi
- Qeyd olmayan gün 0 xərc sayılır

## Kompüterdə işə salmaq

```
npm install
npm run dev
```

`.env.local` faylı yoxdursa, tətbiq sınaq rejimində işləyir: məlumat yalnız həmin brauzerdə qalır
və sonradan Supabase-ə köçürülmür.

## Supabase (sinxronizasiya)

1. [supabase.com](https://supabase.com) saytında hesab və yeni layihə yarat.
2. **SQL Editor** bölməsində [supabase/schema.sql](supabase/schema.sql) faylının məzmununu yapışdırıb **Run** düyməsini bas.
3. **Authentication → Users → Add user** ilə özünə email və şifrə yarat (**Auto Confirm User** seçili olsun).
4. **Authentication** ayarlarında yeni istifadəçi qeydiyyatını (sign up) söndür.
5. `.env.example` faylını `.env.local` adı ilə kopyala, layihənin URL-ni və **publishable** açarını yaz.
   **Secret** açarı heç vaxt bura yazma.
6. `npm run dev` əmrini yenidən başlat. Giriş ekranı açılmalıdır.

## Yeni istifadəçi

Supabase-də **Authentication → Users → Add user → Create new user**: email, müvəqqəti şifrə,
**Auto Confirm User** seçili. Hər istifadəçi tətbiqdə yalnız öz qeydlərini görür.
Şifrəni tətbiqdən dəyişmək hələ mümkün deyil.

## Telefonda istifadə

1. Layihəni Vercel və ya Netlify kimi xidmətdə yerləşdir (build: `npm run build`, qovluq: `dist`).
   `.env.local` faylındakı iki dəyişəni orada da əlavə et.
2. iPhone-da saytı Safari ilə aç: **Paylaş → Ana ekrana əlavə et**.

## Face ID ilə giriş (passkey)

1. Supabase: **Authentication → Passkeys** bölməsində **Enable Passkey authentication** seç.
2. **Relying Party ID**: saytın ünvanı `https://` olmadan, məsələn `ad.vercel.app`.
   Sonradan dəyişsən, qoşulmuş Face ID-lər işləməyəcək.
3. **Relying Party Origins**: tam ünvan, məsələn `https://ad.vercel.app`.
4. Telefonda bir dəfə şifrə ilə daxil ol və **Face ID ilə girişi qoş** düyməsini bas.

Supabase bu funksiyanı hələ eksperimental sayır, ona görə şifrə ilə giriş də qalır.

## Kodun quruluşu

| Qovluq | Nə var |
|---|---|
| `src/lib/budget.ts` | bütün hesablamalar (testlər: `budget.test.ts`) |
| `src/lib/store/` | məlumatın saxlanması: Supabase və ya brauzer |
| `src/hooks/` | məlumatın yüklənməsi və dəyişdirilməsi |
| `src/components/` | ekranlar; `ui/` içində shadcn komponentləri |

Hər komponentin öz qovluğu var, lazım olmayan fayl yaradılmır:

```
period-form/
  index.tsx    komponentin özü
  styles.ts    Tailwind sinifləri
  types.ts     props tipləri
  schema.ts    formanın yoxlanması
```

`npx shadcn add` yeni komponenti tək fayl kimi əlavə edir (`ui/ad.tsx`). Onu da qovluğa köçürmək lazımdır.

## Budaqlar və deploy

| Budaq | Mühit |
|---|---|
| `main` | development: yeni işlər burada görülür |
| `preprod` | test: sayta çıxmazdan əvvəl yoxlanır |
| `prod` | real mühit: push və ya merge edəndə sayt avtomatik yenilənir |

Dəyişiklik bu ardıcıllıqla gedir: `main` → `preprod` → `prod`. Hər keçid üçün GitHub-da pull request aç və
**Merge** et. `main` və `preprod` üçün Vercel ayrıca sınaq (Preview) ünvanı yaradır.

Yoxlamalar: `npm test`, `npm run lint`, `npm run build`
