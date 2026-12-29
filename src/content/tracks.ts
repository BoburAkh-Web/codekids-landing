export const trackIds = ["robototexnika", "junior", "pro"] as const;
export type TrackId = (typeof trackIds)[number];

export interface Month {
  title: string;
  /** Qisqa: shu oyda nima yasaladi */
  make: string;
  /** To‘liqroq izoh, yo‘nalish sahifasi uchun */
  detail: string;
}

export interface Track {
  id: TrackId;
  name: string;
  /** Saytda ko‘rinadigan yosh guruhi */
  audience: string;
  /** Saytda chiqmaydi: formada yosh tanlanganda yo‘nalishni topish uchun */
  ages: [number, number];
  short: string;
  summary: string;
  result: string;
  months: Month[];
  page: {
    title: string;
    description: string;
    h1: string;
    intro: string;
    programTitle: string;
    resultTitle: string;
    resultText: string;
    resultItems: string[];
    nextTitle: string;
    nextText: string;
    faqTitle: string;
    faq: { q: string; a: string }[];
  };
}

export const tracks: Record<TrackId, Track> = {
  robototexnika: {
    id: "robototexnika",
    name: "Robototexnika",
    audience: "Kichik yoshli bolalar uchun",
    ages: [7, 9],
    short: "Robot yig‘adi va uni o‘zi harakatga keltiradi.",
    summary:
      "Bola sim va batareyadan boshlaydi, to‘rtinchi oyda esa o‘z robotiga buyruq yozadi. Hammasi qo‘l bilan, ko‘z oldida.",
    result: "o‘zi dasturlagan robot",
    months: [
      {
        title: "Elektr va sxemalar",
        make: "Birinchi elektr sxemasini yig‘adi va uni ishga tushiradi.",
        detail: "Tok qayerdan kelib, qayerga borishini qo‘li bilan sinab ko‘radi. Sxema ishlamasa, xatoni o‘zi qidiradi.",
      },
      {
        title: "3D modellash",
        make: "Kompyuterda robot detalining 3D modelini chizadi.",
        detail: "Shaklni har tomondan aylantirib ko‘radi, o‘lchamini tanlaydi. Chizma va haqiqiy buyum orasidagi bog‘liqlikni tushunadi.",
      },
      {
        title: "Motorli robot",
        make: "Motor va g‘ildirakni ulab, yuradigan robot yig‘adi.",
        detail: "Birinchi ikki oyda o‘rgangani shu yerda birlashadi: sxema robotga kuch beradi, detallar esa uni ushlab turadi.",
      },
      {
        title: "Robotni dasturlash",
        make: "Robotga buyruqlar yozadi va uni o‘zi boshqaradi.",
        detail: "Oldinga, buril, to‘xta: har bir buyruq robotda darhol ko‘rinadi. Bola dastur nima ekanini ko‘zi bilan ko‘radi.",
      },
    ],
    page: {
      title: "Robototexnika to‘garagi Toshkentda, 4 oylik dastur",
      description:
        "Novza metro yaqinida bolalar uchun robototexnika to‘garagi: elektr va sxemalar, 3D modellash, motorli robot va uni dasturlash. Birinchi sinov darsi bepul.",
      h1: "Robototexnika: birinchi robotini o‘zi yig‘adi",
      intro:
        "Kichik yoshdagi bola ekranga uzoq qarab o‘tirmasin, qo‘li bilan yasasin. To‘rt oyda u oddiy sxemadan o‘zi dasturlagan robotgacha boradi.",
      programTitle: "To‘rt oy, to‘rtta qadam",
      resultTitle: "Kurs oxirida qo‘lida robot bo‘ladi",
      resultText: "Bu do‘kondan olingan o‘yinchoq emas. Bola uning har bir qismi nima qilishini aytib bera oladi.",
      resultItems: [
        "O‘zi yig‘gan va o‘zi dasturlagan robot",
        "Elektr sxemani tushunish va yig‘ish",
        "Oddiy 3D model chizish",
        "Xatoni topib, qayta urinib ko‘rish odati",
      ],
      nextTitle: "Keyin nima bo‘ladi?",
      nextText:
        "Bola tayyor bo‘lsa, Junior yo‘nalishiga o‘tadi: u yerda o‘yin, sayt va AI loyihasi kutadi. O‘tishni yosh emas, tayyorgarlik belgilaydi.",
      faqTitle: "Robototexnika haqida ko‘p so‘raladigan savollar",
      faq: [
        {
          q: "Bolam robotni birinchi marta ko‘radi. Qiynalmaydimi?",
          a: "Dastur noldan boshlanadi: birinchi oy faqat elektr va oddiy sxemalar. Guruhda 8–10 tadan ortiq bola bo‘lmaydi, shuning uchun ustoz har biriga yetib boradi.",
        },
        {
          q: "Bu yo‘nalishda AI ham o‘rgatiladimi?",
          a: "Yo‘q. Robototexnikada bola qo‘l bilan yasashni va buyruq berishni o‘rganadi. AI Junior va Pro dasturlarida bor.",
        },
        {
          q: "Haftasiga necha marta dars bor?",
          a: "Haftasiga 3 marta, har biri 1 soatdan. Har oy oxirida natija haqida sizga Telegram orqali xabar beramiz.",
        },
      ],
    },
  },
  junior: {
    id: "junior",
    name: "Junior",
    audience: "O‘rta yoshdagi bolalar uchun",
    ages: [10, 13],
    short: "O‘z o‘yini, birinchi sayti va AI loyihasini yasaydi.",
    summary:
      "Avval o‘yin yasaladi, keyin haqiqiy kod keladi. Scratch’dan boshlab, sayt va AI loyihasigacha boradi.",
    result: "o‘z o‘yini, sayti va AI loyihasi",
    months: [
      {
        title: "Kompyuter asoslari",
        make: "Kompyuterda ishonch bilan ishlaydi, fayllarini tartibga soladi.",
        detail: "Klaviatura, fayl va papkalar bilan erkin ishlashga o‘rganadi. Typing darslari platformamizda mashq qilinadi.",
      },
      {
        title: "Scratch: animatsiya va birinchi o‘yin",
        make: "Qahramonini harakatga keltirib, birinchi o‘yinini yasaydi.",
        detail: "Bloklarni ulab dastur tuzadi: qahramon yuradi, sakraydi, gapiradi. O‘yin qoidasini ham o‘zi o‘ylab topadi.",
      },
      {
        title: "Scratch’da katta o‘yin",
        make: "Bir necha bosqichli, ball hisoblaydigan o‘yin yasaydi.",
        detail: "Katta ishni kichik bo‘laklarga ajratishni o‘rganadi. O‘yinni boshqalar o‘ynab ko‘radi, muallif esa xatolarini tuzatadi.",
      },
      {
        title: "HTML va CSS",
        make: "O‘zi haqida birinchi saytini yozadi.",
        detail: "Bloklardan haqiqiy kodga o‘tadi. Matn, rang va joylashuvni o‘zi yozib, natijani brauzerda ko‘radi.",
      },
      {
        title: "AI ko‘radi",
        make: "Kamera orqali narsani taniydigan loyiha yasaydi.",
        detail: "AI rasmni qanday tanishini tajribada ko‘radi. Unga misollar beradi va qayerda adashishini tekshiradi.",
      },
      {
        title: "AI eshitadi",
        make: "Ovozga javob beradigan loyiha yasaydi.",
        detail: "AI’ga tovush va so‘zlarni o‘rgatadi. Nega u ba’zan noto‘g‘ri tushunishini o‘zi izohlay oladi.",
      },
      {
        title: "Figma dizayn",
        make: "O‘z loyihasi uchun chiroyli ekran chizadi.",
        detail: "Avval chizib, keyin yasashga o‘rganadi. Tugma qayerda tursa qulay, matn qanday o‘qiladi: shularni o‘ylaydi.",
      },
      {
        title: "Yakuniy loyiha",
        make: "O‘rganganlarini birlashtirib, o‘z loyihasini taqdim etadi.",
        detail: "Mavzuni o‘quvchining o‘zi tanlaydi. Oxirida loyihasini ko‘rsatib, qanday ishlashini tushuntirib beradi.",
      },
    ],
    page: {
      title: "Junior: Scratch, sayt va AI kursi bolalar uchun",
      description:
        "Toshkentda bolalar uchun dasturlash kursi: Scratch o‘yinlar, HTML va CSS, AI loyihalari va Figma. 8 oylik dastur, Novza metro yaqinida. Sinov darsi bepul.",
      h1: "Junior: o‘yin o‘ynashdan o‘yin yasashga",
      intro:
        "O‘yinlar ichida nima borligini bilish qiziqmi? Junior’da o‘quvchi avval o‘z o‘yinini, keyin birinchi saytini, so‘ng AI loyihasini yasaydi.",
      programTitle: "Sakkiz oylik dastur",
      resultTitle: "Sakkiz oyda uchta katta ish",
      resultText: "Har birini o‘quvchi boshidan oxirigacha o‘zi qiladi va qanday ishlashini tushuntirib beradi.",
      resultItems: [
        "Scratch’da yasalgan o‘z o‘yini",
        "HTML va CSS’da yozilgan birinchi sayti",
        "Ko‘radigan yoki eshitadigan AI loyihasi",
        "O‘zi tanlagan mavzudagi yakuniy loyiha",
      ],
      nextTitle: "Junior’dan keyin",
      nextText:
        "Navbatdagi bosqich Pro: haqiqiy web dasturlash, Telegram bot va AI mahsulot. Ustoz o‘quvchining tayyorligini ko‘rib, qachon o‘tishni aytadi.",
      faqTitle: "Junior haqida ota-onalar so‘raydi",
      faq: [
        {
          q: "Scratch o‘yinchoq emasmi?",
          a: "Scratch’da kod o‘rniga bloklar bor, lekin fikrlash xuddi haqiqiy dasturlashdagidek. To‘rtinchi oyda o‘quvchi HTML va CSS’da kodni o‘zi yozadi.",
        },
        {
          q: "AI o‘quvchini dangasa qilib qo‘ymaydimi?",
          a: "Junior’da o‘quvchi AI’dan tayyor javob so‘rab o‘tirmaydi. U AI qanday ko‘rishi va eshitishini o‘rganadi, qayerda adashishini tekshiradi.",
        },
        {
          q: "Robototexnikani o‘qimagan o‘quvchi kira oladimi?",
          a: "Ha. Junior kompyuter asoslaridan boshlanadi, oldindan tayyorgarlik shart emas. Sinov darsida uning darajasini birga ko‘ramiz.",
        },
      ],
    },
  },
  pro: {
    id: "pro",
    name: "Pro",
    audience: "Yuqori sinf o‘quvchilari uchun",
    ages: [14, 18],
    short: "Web dasturlash, Telegram bot va AI mahsulot.",
    summary: "Haqiqiy vositalar bilan ishlanadi: kod muharriri, GitHub, bot va AI. Oxirida ko‘rsatadigan portfolio bo‘ladi.",
    result: "portfolio, bot va AI mahsulot",
    months: [
      {
        title: "Birinchi sahifa",
        make: "Brauzerda ochiladigan birinchi web sahifa.",
        detail: "Ish joyingizni sozlaysiz va kod qanday qilib sahifaga aylanishini ko‘rasiz. Birinchi natija shu oyning o‘zida chiqadi.",
      },
      {
        title: "HTML va CSS",
        make: "Telefonga ham mos, bir necha bo‘limli sayt.",
        detail: "Sahifa tuzilishi, ranglar, shriftlar va moslashuvchan joylashuv. Tayyor dizaynni kodga o‘girishni mashq qilasiz.",
      },
      {
        title: "Zamonaviy sayt va GitHub",
        make: "GitHub’da turgan sayt va portfolio boshlanishi.",
        detail: "Kodni saqlash va o‘zgarishlarni kuzatishni o‘rganasiz. Dasturchilar jamoada shu usulda ishlaydi.",
      },
      {
        title: "Dasturlash asoslari",
        make: "Shart, takrorlash va funksiyalar bilan yechilgan masalalar.",
        detail: "Shoshilmasdan mustahkam poydevor qurasiz. Kodni yodlamaysiz, har qatori nima qilishini tushuntirib berasiz.",
      },
      {
        title: "Interaktiv sayt",
        make: "Bosilganda javob beradigan sayt.",
        detail: "Tugma, forma va hisob-kitoblar ishlay boshlaydi. Sayt rasmdan ilovaga aylanadi.",
      },
      {
        title: "Telegram bot",
        make: "Boshqalar ishlata oladigan o‘z boti.",
        detail: "Foydalanuvchi yozadi, botingiz javob beradi. Birinchi marta boshqalar ishlatadigan narsani yaratasiz.",
      },
      {
        title: "Prompt engineering",
        make: "Aniq so‘rov va tekshirilgan AI javobi.",
        detail: "Topshiriqni aniq berish, natijalarni solishtirish va xatosini topish. AI yordam beradi, qarorni siz qabul qilasiz.",
      },
      {
        title: "AI mahsulot",
        make: "AI ishlatadigan tayyor mahsulot va taqdimot.",
        detail: "G‘oyadan ishlaydigan mahsulotgacha bo‘lgan yo‘lni o‘zingiz bosib o‘tasiz. Bu portfoliongizning eng kuchli ishi bo‘ladi.",
      },
    ],
    page: {
      title: "Pro: o‘smirlar uchun web dasturlash va AI kursi",
      description:
        "O‘smirlar uchun web dasturlash, GitHub, Telegram bot va AI mahsulot. Toshkent, Novza metro yaqinidagi CodeKids’da 8 oylik amaliy kurs. Bepul sinov darsi.",
      h1: "Pro: gapirmaysiz, ko‘rsatasiz",
      intro: "Sakkiz oyda sayt, o‘z Telegram botingiz va AI mahsulotingizni yasaysiz. Hammasi GitHub’da, portfoliongizda turadi.",
      programTitle: "Birinchi sahifadan AI mahsulotgacha",
      resultTitle: "Oxirida portfoliongiz bo‘ladi",
      resultText: "«Dasturlashni bilaman» deyish o‘rniga havolani yuborasiz. Ichida o‘zingiz yozgan, ishlaydigan loyihalar turadi.",
      resultItems: [
        "GitHub’dagi portfolio va interaktiv sayt",
        "Ishlaydigan Telegram bot",
        "AI ishlatadigan o‘z mahsulotingiz",
        "AI javobini tekshirib ishlash ko‘nikmasi",
      ],
      nextTitle: "Boshlash uchun nima kerak?",
      nextText:
        "Oldindan kod yozgan bo‘lish shart emas, birinchi oy birinchi sahifadan boshlanadi. Avval o‘rgangan bo‘lsangiz, darajangizni sinov darsida aniqlaymiz.",
      faqTitle: "Pro haqida savollar",
      faq: [
        {
          q: "AI kodni o‘zi yozadi-ku, o‘rganish shartmi?",
          a: "AI yozgan kod to‘g‘ri yoki noto‘g‘riligini bilish uchun kodni tushunish kerak. Shuning uchun Pro’da avval dasturlash asoslari, keyin prompt engineering o‘tiladi.",
        },
        {
          q: "Yuqori sinfda boshlash kech emasmi?",
          a: "Yo‘q. Dastur noldan boshlanadi va sakkiz oyda AI mahsulotgacha boradi. Muhimi yosh emas, muntazam qatnashish: haftasiga 3 marta, 1 soatdan.",
        },
        {
          q: "Kurs oxirida qo‘limda nima qoladi?",
          a: "Portfolio, Telegram bot va AI mahsulot. Kodini o‘zingiz yozgan bo‘lasiz va qanday ishlashini tushuntirib bera olasiz.",
        },
      ],
    },
  },
};

export const trackList: Track[] = trackIds.map((id) => tracks[id]);

/** /robototexnika sahifasidagi 3D robot */
export const robotStage = {
  label: "Robotga salom bering",
  commandsLabel: "Robotga buyruq bering",
  commands: { wave: "Salom ber", jump: "Sakra", spin: "Aylan" },
};

/** /pro sahifasidagi kod muharriri */
export const proEditor = {
  label: "Kod namunalari",
  result: "Natija",
  tabs: [
    {
      file: "bot.js",
      code: 'import { Telegraf } from "telegraf";\n\nconst { TOKEN } = process.env;\nconst bot = new Telegraf(TOKEN);\n\nbot.command("vazifa", (ctx) => {\n  ctx.reply("Bugun: portfolio");\n});\n\nbot.launch();',
      output: ["/vazifa", "Bugun: portfolio"],
    },
    {
      file: "index.html",
      code: '<main>\n  <h1>Mening ishlarim</h1>\n  <a href="/bot">Telegram bot</a>\n  <a href="/ai">AI mahsulot</a>\n</main>',
      output: ["Mening ishlarim", "Telegram bot", "AI mahsulot"],
    },
    {
      file: "terminal",
      code: '$ git add .\n$ git commit -m "Bot qo‘shildi"\n$ git push',
      output: ["Kod GitHub’da saqlandi"],
    },
  ],
};
