# إزالة «منصة الكتالوجات» من الـ CRM

## ما سيتغير
- حذف زر «منصة الكتالوجات» من شريط التبويبات في الـ CRM، فلا تُفتح نافذتها بعد الآن.

## ما لن يتغير
- تبويب «الكتالوجات PDF» داخل قائمة الأصناف يبقى كما هو بكل ملفاته.
- ملفات الكتالوجات التي يرسلها بوت واتساب تبقى كما هي.
- لن تُحذف أي بيانات من قاعدة البيانات.

## Technical details
- `src/routes/index.tsx`: remove the `catalogs` tab entry (line 294), the `showCatalogs` state, the `FloatingAppWindow` for `/catalogs`, and the `catalogs` branch in the tab click handler.
- Keep `src/routes/catalogs.tsx`, `catalogs`/`catalog_chunks` tables and `catalogs.functions.ts` untouched (the bot may use catalog search); only the CRM entry point goes.
