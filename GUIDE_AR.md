# الدليل الكامل لتشغيل معرض أعمال AHMED DG وفحصه على الجوال ورفعه على GitHub Pages

هذا الدليل يشرح لك خطوة بخطوة على **Windows 11**: من لحظة فك ضغط المجلد، إلى تشغيله محلياً، ثم فتحه وفحصه على جوالك الفعلي، وحتى رفعه على **GitHub** ونشره مجاناً عبر **GitHub Pages**.

---

## أولاً: فك الضغط وفهم هيكلة المشروع

1. عند استلام ملف المشروع المضغوط (`.zip`)، انقر عليه بالزر الأيمن واختر **Extract All (استخراج الكل)** في مسار واضح وخالٍ من الرموز المعقدة، مثل:
   `C:\Users\ahmed\Downloads\Ahmed-DG-Portfolio-CLEAN\Ahmed-DG-Portfolio-CLEAN`
2. أهم المجلدات داخل المشروع:
   - **`05-SITE/`**: هذا هو **قلب الموقع** (مبني بـ Astro ويخرج موقعاً ثابتاً بالكامل داخل `05-SITE/dist/`).
   - **`05-SITE/public/live-demos/`**: النسخ الحية التفاعلية لصفحات الهبوط الـ 6 الجاهزة للفحص المباشر.
   - **`02-WORK/`**: أصول الأعمال الأصلية المعتمدة (**للقراءة فقط — لا تعدّل ملفاتها يدوياً**).
   - **`04-DATA/` و `03-CONTENT/`**: قاعدة بيانات المشاريع الـ 27 والمحتوى العربي والإنجليزي.
   - **`.github/workflows/deploy.yml`**: ملف النشر التلقائي الذي يبني الموقع على خوادم GitHub وينشره على GitHub Pages فور رفع أي تحديث.
   - **`.gitignore`**: ملف يمنع رفع `node_modules/` و `dist/` وملفات الكاش إلى GitHub حتى يبقى المستودع خفيفاً ونظيفاً.

---

## ثانياً: المتطلبات الأساسية على جهازك (مرة واحدة فقط)

1. **Node.js (الإصدار 22 أو أحدث):**
   - للتحقق إن كان مثبتاً، افتح **PowerShell** واكتب:
     ```powershell
     node -v
     ```
   - إذا لم يكن مثبتاً، نزّله من الموقع الرسمي: https://nodejs.org (اختر نسخة **LTS**).
2. **Git (لرفع المشروع على GitHub):**
   - للتحقق اكتب:
     ```powershell
     git --version
     ```
   - إذا لم يكن مثبتاً، نزّله من: https://git-scm.com/download/win
3. **Python 3.10+ مع مكتبة `Pillow`** *(اختياري — تحتاجه فقط إذا أردت إعادة تشغيل سكربتات التحقق أو مزامنة صفحات الهبوط)*:
   ```powershell
   python --version
   ```

> **ملاحظة مهمة لمستخدمي Windows PowerShell:**
> في ويندوز أحياناً يمنع PowerShell تشغيل `npm` مباشرة بسبب سياسة التنفيذ (`ExecutionPolicy`)، لذلك استخدم دائماً **`npm.cmd`** بدلاً من `npm`.

---

## ثالثاً: تشغيل الموقع محلياً (الكمبيوتر + الجوال عبر Wi-Fi)

### 1) الدخول لمجلد الموقع وتثبيت الحزم (أول مرة أو بعد نقل المشروع)
افتح **PowerShell** ونفّذ:
```powershell
Set-Location "c:\Users\ahmed\Downloads\Ahmed-DG-Portfolio-CLEAN\Ahmed-DG-Portfolio-CLEAN\05-SITE"
npm.cmd install
```
*(إذا كان مجلد `node_modules` موجوداً مسبقاً ولم يتغير شيء، يمكنك تخطي `npm.cmd install`.)*

### 2) بناء النسخة النهائية وتشغيل المعاينة الحية
```powershell
Set-Location "c:\Users\ahmed\Downloads\Ahmed-DG-Portfolio-CLEAN\Ahmed-DG-Portfolio-CLEAN\05-SITE"
npm.cmd run build
npm.cmd run preview -- --host --open /ar/
```
سيفتح المتصفح تلقائياً على الرابط المحلي:
- **العربية:** `http://localhost:4321/ar/`
- **الإنجليزية:** `http://localhost:4321/en/`

### 3) كيف تفتح الموقع وتفحصه على جوالك الحقيقي؟
بما أننا أضفنا `--host` في أمر المعاينة، السيرفر المحلي يستمع على شبكة الـ Wi-Fi المنزلية:
1. تأكد أن **الكمبيوتر والجوال متصلان بنفس شبكة الـ Wi-Fi**.
2. افتح نافذة PowerShell جديدة واكتب:
   ```powershell
   ipconfig
   ```
3. ابحث تحت **Wireless LAN adapter Wi-Fi** عن سطر **`IPv4 Address`** (مثلاً: `192.168.1.25`).
4. افتح متصفح الجوال (Safari أو Chrome) واكتب:
   ```text
   http://192.168.1.25:4321/ar/
   ```
   *(استبدل `192.168.1.25` برقم جهازك الحقيقي).*
5. إذا لم يفتح من الجوال، اسمح للمنفذ `4321` في جدار حماية ويندوز (Windows Defender Firewall) أو تأكد أن شبكة الـ Wi-Fi مضبوطة على **Private Network**.
6. لإيقاف السيرفر المحلي عند الانتهاء، اضغط داخل نافذة PowerShell على **`Ctrl + C`**.

---

## رابعاً: طريقة فحص صفحات الهبوط الـ 6 فحصاً حياً

أصبح بإمكانك فحص أي صفحة هبوط بطريقتين وأنت داخل الموقع:

1. **الفحص الفوري المباشر من البطاقات:**
   - من **الصفحة الرئيسية** (قسم الأعمال المختارة 3D) أو من صفحة **جميع الأعمال (`/ar/work/`)**، ستجد على بطاقات صفحات الهبوط زرين واضحين:
     - **`فحص الموقع الحي ↗`**: يفتح صفحة الهبوط التفاعلية كاملة في تبويب مستقل بكامل مؤثراتها.
     - **`كمبيوتر / جوال`**: ينقلك مباشرة إلى **منصة المعاينة الحية** داخل صفحة المشروع.
2. **منصة المعاينة الحية (`#live-inspector`) داخل صفحة دراسة الحالة:**
   - تتيح لك التبديل الفوري بين: **`سطح المكتب (1280px)`**، **`تابلت (768px)`**، **`الجوال (390px)`**، مع زر تبديل لغة صفحة الهبوط **`AR / EN`** — حتى لو كنت تتصفح من جوالك، سيصغّر النظام إطار سطح المكتب والتابلت تناسبياً لتعاين التخطيط الحقيقي لكل شاشة بدقة!
3. **شريط الاستوديو العائم داخل كل صفحة هبوط حية:**
   - عند فتح صفحة الهبوط في تبويب كامل، يظهر أسفل الشاشة شريط عائم يحتوي على:
     - **`العودة للمعرض · AHMED DG`** للرجوع لصفحة المشروع.
     - **`معاينة جوال 390px`** (على الكمبيوتر) لفتح نسخة الجوال الحقيقية فوراً داخل إطار هاتف.
     - **`EN / عربي`** لتبديل لغة صفحة الهبوط.
     - **`الموقع التالي ↻`** للتنقل السريع بين صفحات الهبوط الـ 6.

---

## خامساً: أوامر الفحص والتحقق قبل الرفع (للتأكد أن كل شيء سليم 100%)

من داخل `05-SITE`:
```powershell
# 1. إعادة مزامنة نسخ صفحات الهبوط الـ 6 (عند تعديل build-live-demos.py)
npm.cmd run sync:demos

# 2. بناء الموقع الثابت
npm.cmd run build

# 3. فحص سلامة البيانات والروابط والأكواد والبصمات الرقمية لملفات 02-WORK
npm.cmd run validate

# 4. تشغيل اختبارات المتصفح الفعلية (Chromium) على الجوال والكمبيوتر
npm.cmd run qa:browser
```

---

## سادساً: رفع المشروع على GitHub ونشره على GitHub Pages

المشروع مجهّز مسبقاً بملف نشر تلقائي في `.github/workflows/deploy.yml` يبني مجلد `05-SITE/` على خوادم GitHub وينشر `05-SITE/dist/` تلقائياً.

### الخطوة 1: إنشاء مستودع جديد على GitHub
1. سجّل الدخول في https://github.com واضغط **`New repository`**.
2. اختر اسم المستودع:
   - **للنشر على الرابط الرئيسي (`https://username.github.io/`):** سمِّ المستودع `username.github.io` (استبدل `username` باسم حسابك في GitHub).
   - **أو للنشر على مستودع فرعي (`https://username.github.io/ahmed-dg-portfolio/`):** سمِّه مثلاً `ahmed-dg-portfolio`.
3. اجعل المستودع **Public** (مطلوب لحسابات GitHub المجانية لتفعيل GitHub Pages)، ولا تُضف README أو .gitignore من الموقع لأنها موجودة مسبقاً في مجلدك.
4. انسخ رابط المستودع، مثلاً: `https://github.com/USERNAME/REPO_NAME.git`

### الخطوة 2: تهيئة Git ورفع الملفات من جهازك
افتح **PowerShell** في المجلد الرئيسي للمشروع (المجلد الذي يحتوي على `05-SITE` و `.github`):
```powershell
Set-Location "c:\Users\ahmed\Downloads\Ahmed-DG-Portfolio-CLEAN\Ahmed-DG-Portfolio-CLEAN"

# تهيئة Git وتحديد الفرع الرئيسي main
git init -b main

# التحقق من الملفات التي ستُرفع (تأكد أن node_modules و dist غير ظاهرين لأن .gitignore يستبعدهما)
git status

# إضافة جميع ملفات المشروع وعمل أول حفظ (Commit)
git add .
git commit -m "Initial release: Ahmed DG Portfolio with live landing page inspector"

# ربط مجلدك بمستودع GitHub والرفع
git remote add origin https://github.com/USERNAME/REPO_NAME.git
git push -u origin main
```
*(ملاحظة: تأكد أن الـ 14 ملف فيديو `.mp4` داخل `05-SITE/public/media/` كل ملف منها أقل من `25 MB` — وأكبرها `24.86 MB` — لذا ستُرفع لـ GitHub بشكل طبيعي دون تخطي حد الـ `100 MB` للملف الواحد. وفي المرة الأولى قد يطلب منك Git تسجيل الدخول بحساب GitHub عبر نافذة المتصفح).*

### الخطوة 3: تفعيل GitHub Pages
1. افتح صفحة مستودعك على GitHub وانتقل إلى تبويب **Settings** (الإعدادات).
2. من القائمة الجانبية اختر **Pages**.
3. تحت قسم **Build and deployment → Source**، غيّر الخيار من *Deploy from a branch* إلى:
   **`GitHub Actions`**
4. انتقل إلى تبويب **Actions** في أعلى المستودع؛ ستجد مهمة باسم **Deploy Ahmed DG Portfolio to GitHub Pages** تعمل تلقائياً (تستغرق عادةً ~1–2 دقيقة).
   - إذا لم تبدأ تلقائياً، افتحها واضغط **Run workflow**.
5. عند ظهور علامة الصح الخضراء (✓)، سيظهر رابط موقعك المنشور مباشرة!

### الخطوة 4: اختبار البناء الفرعي محلياً قبل الرفع *(اختياري)*
إذا كان اسم مستودعك فرعياً (وليس `username.github.io`)، فسيكون رابط موقعك:
`https://username.github.io/REPO_NAME/`
لتجربة هذا المسار محلياً على جهازك قبل الرفع:
```powershell
Set-Location "c:\Users\ahmed\Downloads\Ahmed-DG-Portfolio-CLEAN\Ahmed-DG-Portfolio-CLEAN\05-SITE"
$env:SITE_URL = "https://USERNAME.github.io"
$env:BASE_PATH = "/REPO_NAME/"
npm.cmd run build
npm.cmd run preview -- --host
```
*(وبعد الانتهاء من التجربة، أعد المسار للوضع الافتراضي بكتابة: `Remove-Item Env:BASE_PATH; Remove-Item Env:SITE_URL`).*

### الخطوة 5: تحديث الموقع مستقبلاً بعد أي تعديل
في أي وقت تعدّل فيه شيئاً داخل المشروع، نفّذ فقط هذه الأوامر الثلاثة من المجلد الرئيسي وسيحدّث GitHub Pages موقعك تلقائياً:
```powershell
Set-Location "c:\Users\ahmed\Downloads\Ahmed-DG-Portfolio-CLEAN\Ahmed-DG-Portfolio-CLEAN"
git add .
git commit -m "Update portfolio content"
git push
```

### ربط دومين مخصص (مثل `ahmed-smail.me`) *(اختياري)*
1. من إعدادات **Settings → Pages → Custom domain** في GitHub، اكتب اسم النطاق الخاص بك واضغط **Save** (أو أضف ملف `CNAME` داخل `05-SITE/public/CNAME` يحتوي على اسم النطاق فقط).
2. من لوحة تحكم النطاق (DNS)، أضف سجلات `A` الرسمية لـ GitHub Pages (`185.199.108.153` إلى `185.199.111.153`) وسجل `CNAME` لـ `www` يشير إلى `USERNAME.github.io`.
3. فعّل خيار **Enforce HTTPS** في صفحة إعدادات Pages.
