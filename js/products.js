// Gilamlar ro'yxati. Narx — 1 m² uchun (so'mda).
// colors: gilam rasmi shu ranglardan chiziladi; pattern: "medallion" | "geometric" | "stripes" | "kids".
window.CATEGORIES = ["all", "classic", "modern", "kids", "runner"];

window.PRODUCTS = [
  {
    id: 1, category: "classic", pattern: "medallion", price: 185000,
    colors: ["#7a1f2b", "#d9b26f", "#1f3a5f", "#f3e6cc"],
    name: { uz: "Samarqand naqshi", ru: "Самаркандский узор" },
    desc: { uz: "Markaziy medalyonli an'anaviy naqsh. Mehmonxona uchun ideal.", ru: "Традиционный узор с центральным медальоном. Идеален для гостиной." },
    material: { uz: "Jun aralash", ru: "Шерсть с примесью" }, sizes: "2×3, 3×4, 3×5"
  },
  {
    id: 2, category: "classic", pattern: "medallion", price: 210000,
    colors: ["#1f3a5f", "#c99a4b", "#8c2f39", "#efe3c8"],
    name: { uz: "Buxoro durdonasi", ru: "Бухарская жемчужина" },
    desc: { uz: "Zich to'qilgan, yorqin ranglar uzoq yillar saqlanadi.", ru: "Плотное плетение, яркие цвета сохраняются долгие годы." },
    material: { uz: "Tabiiy jun", ru: "Натуральная шерсть" }, sizes: "2×3, 2.5×3.5, 3×4"
  },
  {
    id: 3, category: "classic", pattern: "geometric", price: 160000,
    colors: ["#5b2a1e", "#e0a458", "#2e4a3f", "#f2e5cf"],
    name: { uz: "Xiva gullari", ru: "Хивинские цветы" },
    desc: { uz: "Geometrik gullar naqshi, issiq tuslar.", ru: "Геометрический цветочный узор в тёплых тонах." },
    material: { uz: "Polipropilen", ru: "Полипропилен" }, sizes: "1.5×2.3, 2×3, 3×4"
  },
  {
    id: 4, category: "modern", pattern: "stripes", price: 140000,
    colors: ["#3d3d3d", "#b8b2a7", "#e8e4dc", "#c47f5a"],
    name: { uz: "Skandinav", ru: "Скандинавия" },
    desc: { uz: "Minimalistik chiziqlar, zamonaviy interyer uchun.", ru: "Минималистичные линии для современного интерьера." },
    material: { uz: "Polyester", ru: "Полиэстер" }, sizes: "1.6×2.3, 2×3"
  },
  {
    id: 5, category: "modern", pattern: "geometric", price: 155000,
    colors: ["#24485c", "#e9c46a", "#f4efe6", "#2a9d8f"],
    name: { uz: "Romb", ru: "Ромб" },
    desc: { uz: "Yorqin geometrik shakllar, yotoqxona va zal uchun.", ru: "Яркие геометрические формы для спальни и зала." },
    material: { uz: "Polipropilen", ru: "Полипропилен" }, sizes: "2×3, 2.5×3.5"
  },
  {
    id: 6, category: "modern", pattern: "stripes", price: 175000,
    colors: ["#556b2f", "#d8cfb8", "#f5f1e8", "#8a6d3b"],
    name: { uz: "Zaytun", ru: "Оливка" },
    desc: { uz: "Tabiiy tuslar, yumshoq va qalin tuk.", ru: "Природные оттенки, мягкий и густой ворс." },
    material: { uz: "Shaggi", ru: "Шегги" }, sizes: "1.6×2.3, 2×2.9"
  },
  {
    id: 7, category: "kids", pattern: "kids", price: 120000,
    colors: ["#8ecae6", "#ffb703", "#fb8500", "#ffffff"],
    name: { uz: "Quvnoq bolalik", ru: "Весёлое детство" },
    desc: { uz: "Allergiyasiz material, oson yuviladi.", ru: "Гипоаллергенный материал, легко моется." },
    material: { uz: "Polyester", ru: "Полиэстер" }, sizes: "1.2×1.7, 1.6×2.3"
  },
  {
    id: 8, category: "kids", pattern: "kids", price: 125000,
    colors: ["#f4acb7", "#9d8189", "#ffe5d9", "#ffffff"],
    name: { uz: "Pushti orzu", ru: "Розовая мечта" },
    desc: { uz: "Qizlar xonasi uchun yumshoq gilam.", ru: "Мягкий ковёр для комнаты девочки." },
    material: { uz: "Polyester", ru: "Полиэстер" }, sizes: "1.2×1.7, 1.6×2.3"
  },
  {
    id: 9, category: "runner", pattern: "geometric", price: 95000,
    colors: ["#6b2737", "#d4a373", "#283d3b", "#f1e3c6"],
    name: { uz: "Yo'lak klassik", ru: "Дорожка классика" },
    desc: { uz: "Koridor va zinapoya uchun, metrlab sotiladi.", ru: "Для коридора и лестницы, продаётся на метраж." },
    material: { uz: "Polipropilen", ru: "Полипропилен" }, sizes: "0.8, 1.0, 1.2 m"
  },
  {
    id: 10, category: "runner", pattern: "stripes", price: 85000,
    colors: ["#4a4e69", "#c9ada7", "#f2e9e4", "#9a8c98"],
    name: { uz: "Yo'lak modern", ru: "Дорожка модерн" },
    desc: { uz: "Sirpanmaydigan asos, har kuni foydalanish uchun.", ru: "Нескользящая основа для ежедневного использования." },
    material: { uz: "Polyester", ru: "Полиэстер" }, sizes: "0.8, 1.0 m"
  }
];
