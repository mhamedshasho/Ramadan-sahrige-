# رافعات المرحوم الحاج محمد زهير صهريج وأولاده

صفحة هبوط عربية RTL لشركة تأجير وتشغيل الرافعات والمعدات الثقيلة، مبنية بـ React وVite وTailwind CSS وlucide-react.

## التشغيل

```bash
npm install
npm run dev
```

لبناء نسخة الإنتاج:

```bash
npm run build
npm run preview
```

## هيكل المشروع

```text
maroom-cranes/
├── public/images/       # الصور المرفقة المستخدمة في الصفحة
├── src/
│   ├── data/services.js # بيانات الخدمات والأسطول
│   ├── components/      # مكان مكونات إضافية عند توسعة المشروع
│   ├── App.jsx          # مكونات الصفحة والأقسام والتفاعلات
│   ├── main.jsx         # نقطة دخول React
│   └── styles.css       # Tailwind والتنسيقات المخصصة
├── index.html           # lang=ar وdir=rtl وخط Cairo
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## التخصيص

- عدّل اسم الشركة والأرقام والمدينة في `src/App.jsx`.
- أضف أو احذف الخدمات من مصفوفة `services` في `src/data/services.js`.
- غيّر صور الأسطول من مصفوفة `fleet` أو استبدل الملفات داخل `public/images`.
- الألوان الرئيسية معرفة في `tailwind.config.js`، بينما التدرجات والظلال التفصيلية في `src/styles.css`.
- نموذج التواصل يعمل بتحقق أمامي ويعرض رسالة نجاح. اربطه لاحقًا بخدمة API أو واتساب عند الحاجة.
