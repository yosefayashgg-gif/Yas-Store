window.YAS_PRODUCTS = [
  {
    id: "speedcam",
    name: "YAS SpeedCam",
    category: "scripts",
    categoryLabel: "سكربت",
    price: 10,
    oldPrice: null,
    badge: "متوفر",
    featured: 1,
    color: "#62a0ff",
    glow: "rgba(47, 116, 255, .36)",
    rating: null,
    reviews: 0,
    description: "سكربت كاميرات سرعة ذكي بمناطق رصد مرنة ومخالفات تلقائية.",
    longDescription: "نظام متكامل لإدارة كاميرات السرعة داخل المدينة وعلى الطرق السريعة، مع حدود سرعة مستقلة وحساسات متعددة وخصم المخالفات من البنك.",
    features: ["حد سرعة مستقل لكل حساس", "دعم أكثر من حساس", "خصم المخالفة من البنك", "استثناء مركبات الطوارئ", "إشعارات عربية مرتبة", "إعدادات واضحة وسهلة"],
    requirements: { "Framework": "QBCore", "قاعدة البيانات": "oxmysql", "نوع المنتج": "سكربت FiveM", "التسليم": "عبر Discord" },
    code: "speed = 160\nsensor = active",
    icon: '<svg viewBox="0 0 24 24"><path d="M4 17a8 8 0 1 1 16 0M12 13l4-4M7 19h10"/><circle cx="12" cy="13" r="1"/></svg>'
  },
  {
    id: "yas-files",
    name: "YAS Files",
    category: "files",
    categoryLabel: "حزمة ملفات",
    price: 35,
    oldPrice: null,
    badge: "حزمة",
    featured: 2,
    color: "#8a7dff",
    glow: "rgba(99, 80, 235, .33)",
    rating: null,
    reviews: 0,
    description: "حزمة ملفات FiveM مختارة من Yas Store بسعر موحّد.",
    longDescription: "حزمة رقمية من ملفات Yas Store مخصصة لسيرفرات FiveM، تُسلّم للعميل عبر تذكرة Discord بعد تأكيد الطلب.",
    features: ["حزمة ملفات رقمية", "تسليم عبر Discord", "دعم باللغة العربية", "تعليمات تركيب", "تحديثات حسب الملفات", "مناسبة لسيرفرات FiveM"],
    requirements: { "المنصة": "FiveM", "نوع المنتج": "حزمة ملفات", "الدعم": "عبر Discord", "التسليم": "رقمي" },
    code: "pack = yas_files\nstatus = ready",
    icon: '<svg viewBox="0 0 24 24"><path d="M4 7h6l2 2h8v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z"/><path d="M4 7V5a2 2 0 0 1 2-2h4l2 2h4a2 2 0 0 1 2 2v2"/></svg>'
  }
];

window.YAS_CATEGORY_LABELS = {
  scripts: "سكربتات",
  files: "حزم ملفات"
};
