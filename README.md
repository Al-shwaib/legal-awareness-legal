# مشروع الصفحات العامة لمنصة الوعي القانوني (`legal-awareness-legal`)
## Legal Awareness Platform — Public Web Pages

هذا المستودع مخصص لاستضافة الصفحات العامة الرسمية لـ **«منصة الوعي القانوني»** عبر **GitHub Pages**، والتي تُطلب إلزامياً من قبل متجر **Google Play** لسياسة الخصوصية وحذف الحساب والدعم والشروط.

تم تصميم الصفحات لتدعم **اللغتين (العربية والإنجليزية) بشكل كامل وتفاعلي**، مع زر تبديل سلس في ترويسة كل صفحة، ومراعاة اتجاه القراءة (`RTL` للعربية و `LTR` للإنجليزية).

---

## 📁 محتويات المشروع / Project Structure

```
legal-awareness-legal/
├── index.html            # الصفحة الرئيسية / بوابة الوثائق (Bilingual Landing Page)
├── privacy.html          # سياسة الخصوصية الرسمية (Google Play Privacy Policy - AR & EN)
├── terms.html            # شروط الاستخدام والأحكام الرسمية (Terms of Use - AR & EN)
├── delete-account.html   # نموذج طلب حذف الحساب (Google Play Data Deletion URL - AR & EN)
├── support.html          # مركز الدعم الفني والأسئلة الشائعة (Support Center & FAQ - AR & EN)
├── assets/
│   ├── style.css         # التصميم المتجاوب ودعم اللغتين وتنسيقات RTL/LTR
│   ├── lang-switch.js    # محرك التبديل الفوري وحفظ التفضيل في المتصفح ودعم ?lang=en
│   └── logo.svg          # الشعار الرسمي للمنصة بدقة متجهة (Vector SVG Logo)
└── README.md             # دليل النشر والتهيئة
```

---

## 🌐 ميزة اللغتين (العربية / English)
- **الافتراضي:** تفتح الصفحات باللغة العربية مع اتجاه `RTL` وخطوط `Cairo/Tajawal`.
- **التبديل الفوري:** زر `🌐 English` / `🌐 العربية` في أعلى كل صفحة يبدل اللغة فوراً دون إعادة تحميل.
- **الحفظ التلقائي:** يتم حفظ لغة المستخدم المختارة في المتصفح (`localStorage`).
- **دعم المعاملات بالرابط:** يمكنك إرسال الرابط مباشرة باللغة الإنجليزية لمراجعي Google عبر إضافة `?lang=en`:
  `https://Al-shwaib.github.io/legal-awareness-legal/privacy.html?lang=en`

---

## 🚀 خطوات النشر على GitHub Pages (للمالك)

### الخطوة 1: إنشاء مستودع جديد على GitHub
1. ادخل إلى حسابك على GitHub: [https://github.com/new](https://github.com/new)
2. اسم المستودع: `legal-awareness-legal`
3. اختر نوع المستودع: **Public** (عام) — *إلزامي ليعمل GitHub Pages مجاناً*.
4. اضغط **Create repository**.

### الخطوة 2: رفع الملفات إلى المستودع
يمكنك رفع الملفات عبر سطر الأوامر (PowerShell / Terminal):

```bash
cd legal-awareness-legal
git init
git add .
git commit -m "feat: initial release of bilingual legal awareness public web pages"
git branch -M main
git remote add origin https://github.com/Al-shwaib/legal-awareness-legal.git
git push -u origin main
```

*(أو بسحب الملفات وإفلاتها مباشرة في صفحة المستودع على موقع GitHub).*

### الخطوة 3: تفعيل GitHub Pages
1. ادخل إلى إعدادات المستودع: `Settings` ← `Pages`.
2. في قسم **Build and deployment**:
   - **Source:** اختر `Deploy from a branch`.
   - **Branch:** اختر فرع `main` والمجلد `/(root)`.
3. اضغط زر **Save**.
4. خلال دقيقة أو دقيقتين ستصبح صفحاتك منشورة على الرابط العام:
   `https://Al-shwaib.github.io/legal-awareness-legal/`

---

## 🔗 الروابط المعتمدة لـ Google Play Console

| المتطلب في Google Play Console | الرابط (يفتح بالعربية ويدعم التبديل للإنجليزية) | رابط إنجليزي مباشر للمراجعين |
|---|---|---|
| **Privacy policy** | `https://Al-shwaib.github.io/legal-awareness-legal/privacy.html` | `.../privacy.html?lang=en` |
| **Data deletion** | `https://Al-shwaib.github.io/legal-awareness-legal/delete-account.html` | `.../delete-account.html?lang=en` |
| **Terms of service** | `https://Al-shwaib.github.io/legal-awareness-legal/terms.html` | `.../terms.html?lang=en` |
| **Support website** | `https://Al-shwaib.github.io/legal-awareness-legal/support.html` | `.../support.html?lang=en` |

---

## 🛡️ كيف يعمل نموذج حذف الحساب في `delete-account.html`؟
- الصفحة تنادي دالة قاعدة البيانات الرسمية `submit_deletion_request(p_email, p_phone, p_note)` عبر واجهة PostgREST مباشرة بمفتاح `anon`.
- الدالة تعرض رسائل نجاح وخطأ موحدة ومترجمة باللغتين بحسب اللغة النشطة في الصفحة.
- الدالة تعيد رسالة موحدة سواء كان الحساب مسجلاً أم غير مسجل، لمنع محاولات استكشاف الحسابات (Enumeration Attacks).
- يتم إشعار المشرفين وتوثيق الطلب في جدول `deletion_requests` في Supabase لمراجعته وتأكيده خلال 7 أيام عمل.
