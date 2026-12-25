# Gilam Dokoni

Gilam do'koni uchun vitrina sayt (o'zbekcha va ruscha). Bu namuna loyiha: do'kon, narxlar va manzil o'ylab topilgan.

## Imkoniyatlar

- Gilamlar katalogi, turkum bo'yicha filtr (klassik, zamonaviy, bolalar, yo'laklar)
- Har bir gilam uchun batafsil oyna va Telegram orqali buyurtma
- Narx kalkulyatori: eni × bo'yi × 1 m² narxi
- Qayta qo'ng'iroq formasi (Telegram'ga yuboriladi)
- UZ / RU tillari, tanlangan til eslab qolinadi
- Telefonda ham to'g'ri ko'rinadi
- Gilam rasmlari SVG'da chiziladi, shuning uchun rasm fayllari shart emas

Faqat HTML, CSS va JavaScript. Hech narsa o'rnatish yoki build qilish shart emas.

## Ishga tushirish

`index.html` faylini brauzerda oching. Yoki:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Sozlash

| Fayl | Nima o'zgaradi |
|------|----------------|
| `js/config.js` | Telefon raqami, Telegram username, valyuta |
| `js/products.js` | Gilamlar: nomi, narxi, tavsifi, ranglari, o'lchamlari |
| `js/i18n.js` | Saytdagi barcha matnlar (uz / ru) |
| `css/style.css` | Ranglar va dizayn (`:root` ichidagi o'zgaruvchilar) |

Gilamga haqiqiy rasm qo'yish uchun rasmni `images/` papkasiga qo'shing va `products.js` da o'sha gilamga `image: "images/fayl.jpg"` yozing.

## GitHub Pages'da joylash

1. Repozitoriyda **Settings → Pages** bo'limini oching
2. **Source**: `Deploy from a branch`, **Branch**: `main` / `(root)` ni tanlang
3. Sayt `https://abduaziz2004.github.io/gilam-dokoni/` manzilida ochiladi
