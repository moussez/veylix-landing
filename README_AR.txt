VEYLIX — نشر الموقع على Netlify

الملفات:
- index.html: صفحة الهبوط.
- netlify/functions/order.js: إرسال الطلبات إلى Telegram من الخادم.
- netlify.toml: إعدادات الدالة.

مهم: لا تنشر الصفحة كملفات ثابتة فقط إذا كنت تريد Telegram. يجب نشر المشروع مع Netlify Function.

الطريقة الموصى بها:
1) ارفع مجلد المشروع إلى مستودع GitHub (أو ارفع الملفات إلى GitHub).
2) في Netlify اختر Add new project > Import an existing project ثم اربط مستودع GitHub.
3) اترك Build command فارغاً و Publish directory = "." إذا طلبها.
4) بعد النشر افتح Site configuration > Environment variables وأضف:
   TELEGRAM_BOT_TOKEN = رمز البوت من BotFather (Secret)
   TELEGRAM_CHAT_ID = 2120807540
5) أعد تشغيل Deploy حتى تقرأ الدالة المتغيرات.
6) اختبر الطلب بعد النشر.

لا تضع Telegram token في index.html ولا ترسله في المحادثة.
تأكد من الضغط على Start في البوت @VeylixOrdersDZ_bot.
أضف صور الهودي الأصلية قبل الإعلان؛ صورة الهيرو الحالية موضع توضيحي.
