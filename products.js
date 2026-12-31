/* Storefront data — edit this file to update products, tiers, wallet and contact. */
window.STORE = {
  brand: "ALPHA GOLD",
  tagline: "أدوات جاهزة توفّر وقتك وتشغّل أرباحك",
  wallet: "TFDFQGEGA9X4ta16zTnikWSfK6pKQZXFkm",
  network: "TRON (TRC-20)",
  contract: "TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t",
  supportTelegram: "@YourSupportUsername",
  supportUrl: "https://t.me/YourSupportUsername",
  products: [
    {
      id: "tg-usdt-store",
      name: "Telegram USDT Store Bot",
      nameAr: "بوت متجر تيليجرام مع دفع USDT",
      summary: "متجر كامل داخل تيليجرام: كتالوج، دفع USDT على TRON، تحقق تلقائي من التحويل، وتسليم فوري للمنتج مع مفتاح ترخيص.",
      features: [
        "بدون أي مكتبات خارجية — Python 3.10+ فقط",
        "تحقق تلقائي من تحويلات TRC-20 عبر TronGrid",
        "مبلغ فريد لكل طلب (ميكرو-كسور) لتمييز الدفع",
        "تسليم فوري للملفات + مفاتيح ترخيص فريدة",
        "لوحة مشرف: /admin /orders /mark /broadcast",
        "SQLite + تسجيل كامل + دليل نشر VPS"
      ],
      badge: "الأكثر طلباً",
      tiers: [
        { id: "starter", label: "Starter", price: 29, desc: "الكود الكامل + دليل التشغيل" },
        { id: "pro", label: "Pro", price: 59, desc: "Starter + نشر على VPS + تخصيص + 30 يوم إصلاحات" },
        { id: "white", label: "White-label", price: 99, desc: "Pro + ميزة مخصصة + تعليمات إعادة البيع" }
      ]
    },
    {
      id: "tg-autoposter",
      name: "Telegram Channel Auto-Poster",
      nameAr: "بوت النشر التلقائي في قنوات تيليجرام",
      summary: "قنواتك تنشر 24/7: جدولة، تكرار يومي/أسبوعي/كل فترة، سحب تلقائي من RSS، أزرار CTA، ومنع تكرار.",
      features: [
        "Python خالص — بدون pip وبدون اشتراكات",
        "نشر فوري + جدولة بتاريخ ووقت محلي",
        "تكرار: daily / weekly / interval",
        "RSS 2.0 + Atom مع قالب {title} {link} {summary}",
        "أزرار شراء على أي منشور: --btn",
        "SQLite + اختبارات + دليل نشر VPS"
      ],
      badge: "جديد",
      tiers: [
        { id: "starter", label: "Starter", price: 29, desc: "الكود الكامل + دليل التشغيل" },
        { id: "pro", label: "Pro", price: 59, desc: "Starter + نشر على VPS + إعداد القنوات + 30 يوم إصلاحات" },
        { id: "white", label: "White-label", price: 99, desc: "Pro + ميزة مخصصة + تعليمات إعادة البيع" }
      ]
    }
  ]
};
