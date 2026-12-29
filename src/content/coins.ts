import { coins } from "@/config/coins";
import type { TrackId } from "@/content/tracks";
import { keepNumber, maxMonthlyCoins } from "@/lib/coins";
import { formatSum } from "@/lib/tracks";

const every = coins.marketEveryMonths;
const discount = coins.gifts.find((gift) => gift.id === "discount");
const earnList = coins.earn.map((item) => item.label.toLowerCase()).join(", ");

export const coinText = {
  // \u00a0: qator ibora o‘rtasidan bo‘linmaydi
  title: "Mehnat\u00a0qiladi, coin\u00a0yig‘adi, sovg‘a\u00a0oladi",
  text: `Darsga kelgani, vazifasini bajargani va loyihasini ko‘rsatgani uchun o‘quvchi CodeKids coin yig‘adi. Har ${every} oyda uni Coin bozorida sovg‘aga almashtiradi. Muntazam o‘qigani ham, mehnati ham ko‘rinib turadi.`,
  spin: "Tangani aylantirish",
  calc: {
    title: "Bir oyda qancha yig‘iladi?",
    text: "Sonlarni suring, qolganini belgilang. Hamyon o‘zi hisoblaydi.",
    each: (n: number) => `har biri ${n} coin`,
    eachLesson: (n: number) => `har darsda ${n} coin`,
    once: (n: number) => `${n} coin`,
    count: "ta",
    lessonLimit: "Vazifa soni darslar sonidan oshmaydi.",
    wallet: "Hamyon",
    month: "Bir oyda",
    market: `${every} oyda taxminan`,
    unit: "coin",
    summary: (month: number, market: number) => `Bir oyda ${formatSum(month)} coin, ${every} oyda taxminan ${formatSum(market)} coin`,
  },
  market: {
    title: "Coin bozori",
    text: `Har ${every} oyda bo‘ladi. Yonib turgan sovg‘aga yig‘ilgan coin yetadi.`,
    enough: "Yetadi",
    notEnough: "Hozircha yetmaydi",
    more: (n: number) => `yana ${formatSum(n)} coin`,
    price: (n: number) => `${formatSum(n)} coin`,
  },
  rulesTitle: "Qoidalar",
  rules: [
    "Coin faqat mehnat uchun beriladi.",
    "Coin jazo uchun olib qo‘yilmaydi.",
    "Sarflanmagan coin keyingi bozorga o‘tadi.",
    "Uzrli sabab bilan qoldirilgan darsning topshirig‘ini bajarsa, coin qaytadi.",
    ...(discount ? ["Chegirma ota-ona bilan kelishiladi."] : []),
  ],
  note: "Coin pul emas va naqdga almashtirilmaydi. Sovg‘alar ro‘yxati o‘zgarishi mumkin.",
  /** Yo‘nalish sahifalaridagi bir qatorli eslatma */
  notes: {
    robototexnika: { text: `Darsga kelgani va vazifasi uchun bola coin yig‘adi, har ${every} oyda sovg‘aga almashtiradi.`, link: "Coin tizimi" },
    junior: { text: `Dars, vazifa va loyihalar uchun o‘quvchi coin yig‘adi, har ${every} oyda sovg‘aga almashtiradi.`, link: "Coin tizimi" },
    pro: { text: `Dars, vazifa va loyihalaringiz uchun coin olasiz, har ${every} oyda sovg‘aga almashtirasiz.`, link: "Mukofot tizimi" },
  } satisfies Record<TrackId, { text: string; link: string }>,
};

export const coinFaq: { q: string; a: string }[] = coins.enabled
  ? [
      {
        q: "Coin tizimi qanday ishlaydi?",
        a: `O‘quvchi mehnati uchun coin oladi: ${earnList}. Bir oyda ko‘pi bilan ${formatSum(maxMonthlyCoins)} coin yig‘iladi. Har ${every} oyda Coin bozorida uni sovg‘aga almashtiradi. Coin jazo uchun olib qo‘yilmaydi, sarflanmagani keyingi bozorga o‘tadi.`,
      },
      ...(discount
        ? [
            {
              q: "Coinni kurs to‘loviga ishlatsa bo‘ladimi?",
              a: `Ha, chegirma ko‘rinishida. Coin bozoridagi sovg‘alardan biri: «${keepNumber(discount.label)}»${coins.showGiftPrices ? `, u ${formatSum(discount.price)} coin turadi` : ""}. Chegirma ota-ona bilan kelishiladi. Coinning o‘zi pul emas va naqdga almashtirilmaydi.`,
            },
          ]
        : []),
    ]
  : [];
