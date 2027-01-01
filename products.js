/* Storefront data — edit this file to update products, tiers, wallet and contact. */
window.STORE = {
  brand: "ALPHA GOLD",
  tagline: "أدوات جاهزة توفّر وقتك وتشغّل أرباحك",
  wallet: "TFDFQGEGA9X4ta16zTnikWSfK6pKQZXFkm",
  network: "TRON (TRC-20)",
  contract: "TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t",
  supportTelegram: "@gt1_v",
  supportUrl: "https://t.me/gt1_v",
  botTelegram: "@AlphaGoldKitsBot",
  botUrl: "https://t.me/AlphaGoldKitsBot",
  sellhubUrl: "https://sellhub.fr/s/alphagold",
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
    },
    {
      id: "cryptopay-gateway",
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
    },
    {
      id: "license-server",
      name: "KeyForge License Server",
      nameAr: "خادم تراخيص مستقل لمفاتيح منتجاتك",
      summary: "خادم تراخيص جاهز لأي كيت أو برنامج: مفاتيح لكل منتج، حد أجهزة، انتهاء صلاحية، إلغاء/استرجاع، وتوكنات موقّعة HMAC للتحقق.",
      features: [
        "Python خالص + SQLite — بدون مكتبات خارجية",
        "مفاتيح PREFIX-XXXX-XXXX-XXXX-XXXX بلا التباس",
        "حد تفعيلات لكل مفتاح + إلغاء تفعيل الجهاز",
        "توكنات موقّعة HMAC-SHA256 مع صلاحية",
        "API إدارة + API عام + CLI (manage.py)",
        "اختبارات + دليل نشر systemd/Nginx"
      ],
      badge: "جديد",
      tiers: [
        { id: "starter", label: "Starter", price: 29, desc: "الكود الكامل + دليل التشغيل" },
        { id: "pro", label: "Pro", price: 59, desc: "Starter + نشر على VPS + إعداد المنتجات + 30 يوم إصلاحات" },
        { id: "white", label: "White-label", price: 99, desc: "Pro + دمج مخصص لتطبيقك + تعليمات إعادة البيع" }
      ]
    },
    {
      id: "link-shortener",
      name: "SnipLink — Link Shortener",
      nameAr: "مختصر روابط مع إحصائيات نقرات",
      summary: "امتلك روابطك القصيرة وبياناتك: أكواد مخصصة، تحويل 302، تتبّع نقرات إجمالي/فريد/يومي/مصادر، وتعطيل وحذف عبر API.",
      features: [
        "Python خالص + SQLite — بدون اشتراكات",
        "أكواد قصيرة تلقائية أو مخصصة 3-32 حرفاً",
        "إحصائيات: إجمالي، آخر 30 يوم، زوار فريدون، مصادر",
        "إيقاف/تفعيل/حذف الروابط فوراً",
        "API إدارة محمي بـ Bearer + robots.txt",
        "اختبارات + دليل نشر VPS/Nginx"
      ],
      badge: "جديد",
      tiers: [
        { id: "starter", label: "Starter", price: 19, desc: "الكود الكامل + دليل التشغيل" },
        { id: "pro", label: "Pro", price: 39, desc: "Starter + نشر على VPS + دومين/TLS + 30 يوم إصلاحات" },
        { id: "white", label: "White-label", price: 79, desc: "Pro + ميزة مخصصة (QR/UTM) + تعليمات إعادة البيع" }
      ]
    },
    {
      id: "pulsewatch",
      name: "PulseWatch — Uptime Monitor",
      nameAr: "مراقب مواقع وخدمات مع صفحة حالة عامة",
      summary: "راقب مواقعك وAPI: فحص دوري، زمن استجابة، نسبة تشغيل، حوادث تُفتح وتُغلق تلقائياً، تنبيهات Webhook، وصفحة حالة عامة.",
      features: [
        "Python خالص + SQLite — بدون مكتبات",
        "فاصل فحص مخصص لكل مراقب (15ث–24س)",
        "إحصائيات uptime 24 ساعة و7 أيام + متوسط الزمن",
        "حوادث تلقائية + تنبيهات Webhook عند down/up",
        "صفحة حالة HTML عامة + API JSON",
        "اختبارات + دليل نشر VPS/systemd"
      ],
      badge: "جديد",
      tiers: [
        { id: "starter", label: "Starter", price: 24, desc: "الكود الكامل + دليل التشغيل" },
        { id: "pro", label: "Pro", price: 49, desc: "Starter + نشر VPS + دومين/TLS + 30 يوم إصلاحات" },
        { id: "white", label: "White-label", price: 89, desc: "Pro + ميزة مخصصة (SSL/تيليجرام) + تعليمات إعادة البيع" }
      ]
    },
    {
      id: "webhook-inbox",
      name: "Webhook Inbox",
      nameAr: "استقبل وافحص وأعد إرسال الـ Webhooks",
      summary: "صندوق Webhooks خاص بك: رابط استقبال لكل Inbox، حفظ كامل للطلب، استعراض، وإعادة إرسال مع ترويسات التوقيع.",
      features: [
        "Python خالص + SQLite — بدون اشتراكات",
        "Inbox متعدد بروابط سرية عشوائية",
        "حفظ headers + body + query + الوقت",
        "Replay لأي endpoint مع الحفاظ على التوقيعات",
        "إدارة كاملة عبر Admin API",
        "اختبارات + دليل نشر VPS/Nginx"
      ],
      badge: "جديد",
      tiers: [
        { id: "starter", label: "Starter", price: 19, desc: "الكود الكامل + دليل التشغيل" },
        { id: "pro", label: "Pro", price: 39, desc: "Starter + نشر VPS + دومين/TLS + 30 يوم إصلاحات" },
        { id: "white", label: "White-label", price: 79, desc: "Pro + ميزة مخصصة (تحويل تلقائي/واجهة) + تعليمات إعادة البيع" }
      ]
    }
  ]
};
