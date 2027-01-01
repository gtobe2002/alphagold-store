/* Storefront data — edit this file to update products, tiers, wallet and contact. */
window.STORE = {
  brand: "ALPHA GOLD",
  tagline: "أدوات جاهزة توفّر وقتك وتشغّل أرباحك",
  wallet: "TFDFQGEGA9X4ta16zTnikWSfK6pKQZXFkm",
  network: "TRON (TRC-20)",
  contract: "TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t",
  supportTelegram: "@gt1_v",
  supportUrl: "https://t.me/gt1_v",
  products: [
    {
      id: "tg-usdt-store",
      itchUrl: "https://drmujtaba.itch.io/telegram-usdt-store-bot",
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
      itchUrl: "https://drmujtaba.itch.io/telegram-channel-autoposter",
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
    },
    {
      id: "cryptopay-gateway",
      itchUrl: "https://drmujtaba.itch.io/cryptopay-gateway",
      name: "CryptoPay Gateway",
      nameAr: "بوابة دفع USDT (TRC-20) تستضيفها بنفسك",
      summary: "بوابة دفع مستقلة لأي موقع أو متجر: أنشئ فاتورة عبر API، أرسل للعميل صفحة دفع عربية، تحقق تلقائي من التحويل على TRON، واستلم Webhook موقّعاً.",
      features: [
        "Python خالص — stdlib فقط + SQLite",
        "REST API: إنشاء / تحقق / إلغاء / تأكيد يدوي / إحصائيات",
        "صفحة دفع عربية RTL مع QR وعدّاد وتحديث تلقائي",
        "مطابقة تحويلات TRC-20 بمبلغ ميكروي فريد لكل فاتورة",
        "Webhooks موقّعة HMAC-SHA256 مع 5 إعادة محاولات",
        "دليل نشر VPS + Nginx/HTTPS + اختبارات HTTP كاملة"
      ],
      badge: "غير تيليجرام",
      tiers: [
        { id: "starter", label: "Starter", price: 39, desc: "الكود الكامل + دليل التشغيل" },
        { id: "pro", label: "Pro", price: 79, desc: "Starter + نشر على VPS + ربط الدومين/TLS + 30 يوم إصلاحات" },
        { id: "white", label: "White-label", price: 139, desc: "Pro + ربط مخصص (Webhook/تصميم صفحة الدفع) + تعليمات إعادة البيع" }
      ]
    }
  ]
};
