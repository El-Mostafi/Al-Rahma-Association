# معهد الرحمة - Al Rahma Institute

مشروع موقع معهد الرحمة للقرآن والعلوم الشرعية

## 🏗️ هيكل المشروع

```
src/
├── components/          # المكونات القابلة لإعادة الاستخدام
│   ├── Header.tsx      # رأس الصفحة
│   ├── Footer.tsx      # تذييل الصفحة
│   ├── Hero.tsx        # قسم البطل
│   ├── News.tsx        # قسم الأخبار
│   ├── SheikhProfile.tsx    # ملف الشيخ
│   └── WeeklySchedule.tsx   # الجدول الأسبوعي
│
├── pages/              # صفحات الموقع
│   ├── HomePage.tsx    # الصفحة الرئيسية
│   ├── AboutPage.tsx   # صفحة من نحن
│   ├── NewsPage.tsx    # صفحة الأخبار
│   ├── SchedulePage.tsx     # صفحة البرنامج الأسبوعي
│   ├── ContactPage.tsx      # صفحة اتصل بنا
│   ├── NotFoundPage.tsx     # صفحة 404
│   └── index.ts        # تصدير جميع الصفحات
│
├── layouts/            # التخطيطات (Layouts)
│   └── MainLayout.tsx  # التخطيط الرئيسي
│
├── routes/             # إعدادات المسارات
│   └── index.tsx       # تعريف جميع المسارات
│
├── types/              # تعريفات TypeScript
│   └── index.ts        # الأنواع المشتركة
│
├── constants/          # الثوابت
│   └── index.ts        # الثوابت المشتركة
│
├── utils/              # دوال مساعدة
│   └── index.ts        # الدوال المساعدة
│
├── hooks/              # React Hooks مخصصة
│
├── services/           # خدمات API
│
├── images/             # الصور والوسائط
│
├── App.tsx             # المكون الرئيسي
├── main.tsx            # نقطة الدخول
└── index.css           # الأنماط العامة
```

## 🚀 البدء

### المتطلبات

- Node.js 16+
- npm أو yarn

### التثبيت

```bash
# تثبيت الاعتماديات
npm install

# تشغيل المشروع في وضع التطوير
npm run dev

# بناء المشروع للإنتاج
npm run build

# معاينة البناء
npm run preview
```

## 🛣️ المسارات (Routes)

| المسار      | الصفحة            | الوصف              |
| ----------- | ----------------- | ------------------ |
| `/`         | الرئيسية          | الصفحة الرئيسية    |
| `/about`    | من نحن            | التعريف بالمعهد |
| `/news`     | الأخبار           | الأخبار والفعاليات |
| `/schedule` | البرنامج الأسبوعي | الجدول الزمني      |
| `/contact`  | اتصل بنا          | معلومات التواصل    |

## 📦 التقنيات المستخدمة

- **React 18** - مكتبة واجهة المستخدم
- **TypeScript** - لغة البرمجة
- **Vite** - أداة البناء
- **React Router 7** - إدارة المسارات
- **Tailwind CSS** - إطار عمل CSS
- **Lucide React** - أيقونات

## 🎨 المعايير والممارسات

### بنية المكونات

- استخدام TypeScript لجميع المكونات
- توثيق المكونات باستخدام JSDoc
- فصل المنطق عن العرض

### التنظيم

- **components/**: مكونات قابلة لإعادة الاستخدام
- **pages/**: صفحات كاملة
- **layouts/**: تخطيطات مشتركة
- **routes/**: تعريف المسارات
- **types/**: أنواع TypeScript
- **constants/**: القيم الثابتة
- **utils/**: دوال مساعدة
- **hooks/**: React Hooks مخصصة
- **services/**: خدمات API

### التسمية

- PascalCase للمكونات والصفحات
- camelCase للدوال والمتغيرات
- UPPER_SNAKE_CASE للثوابت

## 🔄 إضافة صفحة جديدة

1. **إنشاء الصفحة**

```tsx
// src/pages/NewPage.tsx
function NewPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-[#2D5F3F] mb-8 text-center">
        عنوان الصفحة
      </h1>
      {/* محتوى الصفحة */}
    </div>
  );
}

export default NewPage;
```

2. **إضافة إلى index.ts**

```tsx
// src/pages/index.ts
export { default as NewPage } from "./NewPage";
```

3. **إضافة المسار**

```tsx
// src/routes/index.tsx
import { NewPage } from '../pages';

// في children
{
  path: 'new-page',
  element: <NewPage />,
}
```

4. **إضافة رابط التنقل (اختياري)**

```tsx
// src/constants/index.ts
export const NAV_LINKS: NavLink[] = [
  // ...
  { path: "/new-page", label: "الصفحة الجديدة" },
];
```

## 📝 التطوير

### إضافة مكون جديد

- ضع المكونات القابلة لإعادة الاستخدام في `src/components/`
- استخدم TypeScript props interfaces
- أضف توثيق JSDoc

### إضافة نوع TypeScript جديد

- أضف الأنواع في `src/types/index.ts`
- استخدم أسماء واضحة ووصفية

### إضافة دالة مساعدة

- أضف الدوال في `src/utils/index.ts`
- أضف توثيق JSDoc مع أمثلة

## 🎯 الميزات القادمة

- [ ] نظام المصادقة
- [ ] لوحة تحكم إدارية
- [ ] نظام إدارة المحتوى (CMS)
- [ ] التكامل مع قاعدة البيانات
- [ ] إدارة الدروس
- [ ] دعم اللغات المتعددة

## 📄 الترخيص

جميع الحقوق محفوظة © 2024 معهد الرحمة
