# CodeKids sayti

Next.js (App Router), TypeScript, Tailwind CSS v4, Motion, GSAP va React Three Fiber.

## Ishga tushirish

Node.js 22 yoki yangiroq kerak.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Sayt `http://localhost:3000` da ochiladi. Boshqa buyruqlar:

| Buyruq | Vazifasi |
| --- | --- |
| `npm run build` | Tayyor saytni yig‘adi |
| `npm start` | Yig‘ilgan saytni ishga tushiradi |
| `npm run lint` | Kodni tekshiradi |
| `npm run typecheck` | TypeScript turlarini tekshiradi |

## Ma’lumotni o‘zgartirish

- **Narx, manzil, telefon, Telegram:** [src/config/site.ts](src/config/site.ts). Bo‘sh (`""`) yoki `show...: false` bo‘lgan narsa saytda ko‘rinmaydi.
- **Matnlar:** [src/content](src/content) papkasi. Komponentlarda matn yo‘q, shuning uchun rus tilini shu papkaning nusxasidan boshlash mumkin.

Ko‘p kerak bo‘ladiganlari:

| Maydon | Nima bo‘ladi |
| --- | --- |
| `openingDate: "2027-yil mart"` | Ochilish sanasi bosh sahifada chiqadi |
| `address` | Aniq manzil footer’da va «Darslar qayerda?» javobida chiqadi |
| `showPromo: true` | Birinchi oy aksiyasi narx bo‘limida chiqadi |
| `founderName` | Ustoz ismi chiqadi |
| `showPhone: true` | Telefon raqami footer’da chiqadi |

## Telegram’ga ariza kelishi

1. Telegram’da [@BotFather](https://t.me/BotFather) ga `/newbot` yozing, nom bering. U bergan token `TELEGRAM_BOT_TOKEN` bo‘ladi.
2. Yangi botingizga o‘zingiz bir marta `/start` yozing. Arizalar guruhga kelsin desangiz, botni guruhga qo‘shib, u yerda biror xabar yozing.
3. Brauzerda `https://api.telegram.org/bot<TOKEN>/getUpdates` ni oching. `"chat":{"id":...}` ichidagi son `TELEGRAM_CHAT_ID` bo‘ladi (guruhda minus bilan boshlanadi).
4. Ikkalasini `.env.local` ga yozing va serverni qayta ishga tushiring.

Token parolga o‘xshaydi: uni hech kimga bermang va git’ga qo‘shmang. Token bo‘lmasa, `npm run dev` da forma test rejimida ishlaydi (ariza terminalda chiqadi), tayyor saytda esa xato ko‘rsatadi.

## Vercel’ga qo‘yish

1. Loyihani GitHub’ga yuklang va [vercel.com/new](https://vercel.com/new) da import qiling.
2. **Environment Variables** bo‘limiga uchta qiymat kiriting: `NEXT_PUBLIC_SITE_URL` (masalan `https://codekids.uz`, oxirida `/` siz), `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`.
3. **Deploy** ni bosing. Domenni **Settings → Domains** da ulang.
4. Saytdan bitta sinov arizasi yuboring va Telegram’ga kelganini tekshiring.

`NEXT_PUBLIC_SITE_URL` o‘zgarsa, qayta deploy qiling: u sitemap va canonical havolalarga yoziladi.

## Google Search Console

1. [search.google.com/search-console](https://search.google.com/search-console) da **Domain** turini tanlab, domeningizni kiriting.
2. Google bergan TXT yozuvni domen sozlamalariga (DNS) qo‘shing va **Verify** ni bosing.
3. **Sitemaps** bo‘limiga `sitemap.xml` ni yuboring.
4. **URL Inspection** da bosh sahifani tekshirib, **Request indexing** ni bosing.
