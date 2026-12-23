# دليل استخراج ملف التطبيق بصيغة `.ipa` — JH Construction

لأن نظام بناء تطبيقات iOS (ملفات **`.ipa`**) يتطلب **macOS وXcode** من Apple، لا يمكن تجميع ملف `.ipa` مباشرةً على سيرفر Linux. لذلك جهّزت لك المشروع كاملاً بصيغة **Capacitor iOS** مع شعارك الرسمي (`icon-512.png`) وجميع الصور والواتساب جاهزة — وتستطيع استخراج ملف `.ipa` بثلاث طرق:

---

## الطريقة 1: الأسهل والأسرع (بدون Mac) عبر GitHub Actions
1. أنشئ مستودع (Repository) على GitHub وارفع داخله محتويات مجلد `jh-construction/`.
2. افتح تبويب **Actions** في المستودع → شغّل مهمة **Build iOS IPA (JH Construction)**.
3. بعد دقائق، يقوم سيرفر macOS السحابي من GitHub بتجميع التطبيق ويظهر لك ملف جاهز للتحميل باسم:
   `JHConstruction-unsigned.ipa`
4. ملاحظة حول التثبيت على iPhone:
   - لتثبيت ملف `.ipa` غير موقّع على جهازك الشخصي للتجربة: استخدم أدوات مثل **Sideloadly** أو **AltStore**.
   - للنشر الرسمي على **App Store / TestFlight**: يلزم حساب **Apple Developer Program** (بـ 99\$ سنوياً) لتوقيع التطبيق بشهادة التوزيع الرسمية.

---

## الطريقة 2: عبر جهاز Mac و Xcode
افتح Terminal داخل مجلد `jh-construction/` ونفّذ:

```bash
npm install
npm run ios:init
npm run ios:open
```

بعد فتح **Xcode**:
1. اختر **Signing & Capabilities** وحدّد حساب Apple Developer Team الخاص بك.
2. من القائمة العلوية اختر **Product → Archive**.
3. اضغط **Distribute App** لاستخراج ملف `.ipa` موقّع جاهز لـ TestFlight أو App Store أو التثبيت المباشر.

---

## الطريقة 3: تشغيله كتطبيق على iPhone فوراً (PWA — بدون انتظار)
ارفع ملفات الموقع على استضافة مجانية (مثل Netlify أو Vercel أو GitHub Pages)، ثم افتح الرابط من **Safari** على iPhone واضغط:
**مشاركة (Share) ← إضافة إلى الشاشة الرئيسية (Add to Home Screen)**.
سيظهر بشعار **Jaber Hassan Constructions & Sons** ويفتح بشاشة كاملة مثل التطبيق تماماً.

---

## معلومات التطبيق المُضمّنة
- **الاسم الرسمي:** Jaber Hassan Constructions & Sons (`JH Construction`)
- **App ID / Bundle ID:** `com.jhconstruction.jaberhassan`
- **الهاتف / واتساب:** `+961 3 104 044` (`https://wa.me/9613104044`)
- **البريد الإلكتروني:** `Jaberhassan2016@outlook.com`
- **المقر:** صيدا، لبنان
