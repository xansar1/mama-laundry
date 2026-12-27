/* Mama Laundry site content. The admin page edits a copy of this and saves it in the browser (demo mode). */
window.MAMA_DEFAULT = {
  business: {
    name: "Mama Laundry",
    phone: "+968 9060 9498",
    whatsapp: "96890609498",
    instagram: "mama.laundry.om",
    address_en: "Al Maha Street, Bawshar, Muscat",
    address_ar: "شارع المها، بوشر، مسقط",
    hours_en: "Opens 8 AM. Full hours to be added.",
    hours_ar: "نفتح 8 صباحاً. تُضاف الساعات الكاملة لاحقاً.",
    rating: "4.7",
    reviews: "13"
  },
  offers: [
    { id: "o1", active: true, tag_en: "Winter offer", tag_ar: "عرض الشتاء", title_en: "__% off blankets & duvets", title_ar: "خصم __٪ على البطانيات واللحف", desc_en: "Get your home winter-ready with soft, fresh, clean bedding.", desc_ar: "جهّزوا بيتكم للشتاء ببطانيات نظيفة وناعمة ومعطّرة.", until: "__ / __" },
    { id: "o2", active: true, tag_en: "Most loved", tag_ar: "الأكثر طلباً", title_en: "Abaya care: __ pieces for OMR __", title_ar: "باقة العبايات: __ قطع بسعر خاص", desc_en: "Gentle wash and careful pressing that protects fabric and embroidery.", desc_ar: "غسيل لطيف وكي دقيق يحافظ على القماش والتطريز.", until: "__ / __" },
    { id: "o3", active: true, tag_en: "Family deal", tag_ar: "للعائلات", title_en: "Free ironing on __ items", title_ar: "كي مجاني لـ __ قطع", desc_en: "With every wash order over OMR __.", desc_ar: "مع كل طلب غسيل فوق __ ريال.", until: "__ / __" }
  ],
  services: [
    { id: "s1", icon: "wash", name_en: "Wash & fold", name_ar: "غسيل وطي", desc_en: "Everyday clothes washed, dried and neatly folded.", desc_ar: "ملابس يومية تُغسل وتُجفف وتُطوى بعناية.", price: "OMR __" },
    { id: "s2", icon: "iron", name_en: "Ironing", name_ar: "كي", desc_en: "Crisp shirts and dishdashas, pressed and ready to wear.", desc_ar: "قمصان ودشاديش مكوية بإتقان وجاهزة للبس.", price: "OMR __" },
    { id: "s3", icon: "dry", name_en: "Dry cleaning", name_ar: "تنظيف جاف", desc_en: "Suits, dresses and delicate fabrics with special care.", desc_ar: "بدلات وفساتين وأقمشة حساسة بعناية خاصة.", price: "OMR __" },
    { id: "s4", icon: "abaya", name_en: "Abayas & dishdashas", name_ar: "عبايات ودشاديش", desc_en: "Gentle care that keeps colours and embroidery looking new.", desc_ar: "غسيل لطيف يحافظ على اللون والتطريز.", price: "OMR __" },
    { id: "s5", icon: "bed", name_en: "Bedding & curtains", name_ar: "مفارش وستائر", desc_en: "Blankets, duvets and curtains, deep cleaned and fresh.", desc_ar: "بطانيات ولحف وستائر نظيفة ومعطّرة.", price: "OMR __" },
    { id: "s6", icon: "fast", name_en: "Express service", name_ar: "خدمة سريعة", desc_en: "Need it today? Ask us about express turnaround.", desc_ar: "تحتاجونها اليوم؟ اسألونا عن الخدمة السريعة.", price: "Ask us" }
  ],
  items: [
    { id: "i1", icon: "shirt", name_en: "Shirts & T-shirts", name_ar: "قمصان وتيشيرتات", note_en: "Wash & iron", note_ar: "غسيل وكي" },
    { id: "i2", icon: "abaya", name_en: "Abayas & dishdashas", name_ar: "عبايات ودشاديش", note_en: "Gentle care", note_ar: "عناية لطيفة" },
    { id: "i3", icon: "suit", name_en: "Suits & dresses", name_ar: "بدلات وفساتين", note_en: "Dry cleaning", note_ar: "تنظيف جاف" },
    { id: "i4", icon: "bed", name_en: "Blankets & duvets", name_ar: "بطانيات ولحف", note_en: "Deep clean", note_ar: "تنظيف عميق" },
    { id: "i5", icon: "iron", name_en: "Ironing only", name_ar: "كي فقط", note_en: "Per piece", note_ar: "بالقطعة" },
    { id: "i6", icon: "bag", name_en: "Wash & fold (bag)", name_ar: "غسيل وطي (كيس)", note_en: "Everyday clothes", note_ar: "ملابس يومية" }
  ],
  pickup: {
    delivery: true,
    note_en: "We'll confirm the pickup time and price with you on WhatsApp.",
    note_ar: "سنؤكد وقت الاستلام والسعر معكم عبر واتساب.",
    slots: [
      { en: "Morning (8 AM - 12 PM)", ar: "الصباح (8 ص - 12 م)" },
      { en: "Afternoon (12 PM - 4 PM)", ar: "بعد الظهر (12 م - 4 م)" },
      { en: "Evening (4 PM - 9 PM)", ar: "المساء (4 م - 9 م)" }
    ],
    areas: [
      { en: "Bawshar", ar: "بوشر" }, { en: "Al Khuwair", ar: "الخوير" }, { en: "Al Ghubrah", ar: "الغبرة" },
      { en: "Al Azaiba", ar: "العذيبة" }, { en: "Qurum", ar: "القرم" }, { en: "Madinat Sultan Qaboos", ar: "مدينة السلطان قابوس" },
      { en: "Al Ansab", ar: "الأنصب" }
    ]
  },
  photos: {
    hero: "images/hero.jpg", heroSmall: "images/purple.jpg",
    why1: "images/stack.jpg", why2: "images/machines.jpg",
    gallery: ["images/hero.jpg", "images/ironing.jpg", "images/purple.jpg", "images/shop.jpg", "images/fresh.jpg"]
  }
};
window.MAMA_KEY = "mama_site_v1";
window.mamaLoad = function () {
  const def = JSON.parse(JSON.stringify(MAMA_DEFAULT));
  try { const s = localStorage.getItem(MAMA_KEY); if (s) { const d = JSON.parse(s); for (const k in def) if (!(k in d)) d[k] = def[k]; return d; } } catch (e) {}
  return def;
};
window.mamaSave = function (d) {
  try { localStorage.setItem(MAMA_KEY, JSON.stringify(d)); return true; } catch (e) { return false; }
};
window.MAMA_ICONS = {
  wash: '<rect x="4" y="3" width="16" height="18" rx="3"/><circle cx="12" cy="13" r="4.5"/>',
  iron: '<path d="M3 17h18l-2-7H9a6 6 0 0 0-6 6z"/><path d="M14 10V7"/>',
  dry: '<path d="M12 3v3M7 6l5 4 5-4M5 21l2-11h10l2 11z"/>',
  abaya: '<path d="M9 3h6l-1 5 5 13H5l5-13z"/>',
  bed: '<path d="M3 18v-6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6M3 18h18M7 9V6h10v3"/>',
  fast: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  shirt: '<path d="M8 3l4 3 4-3 4 3-2 5h-2v10H8V11H6L4 6z"/>',
  suit: '<path d="M8 3l4 5 4-5M6 21V8l6 5 6-5v13"/>',
  pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  truck: '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
  bag: '<rect x="4" y="7" width="16" height="13" rx="3"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>'
};
