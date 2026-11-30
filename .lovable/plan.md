# توجيه بوت واتساب إلى العنوان الحالي

## الهدف
يتوقف البوت النشط (ACTES WhatsApp Bot v35) عن إرسال طلباته إلى العنوان القديم conversation-compass-customer-trails.lovable.app، ويرسلها إلى العنوان الحالي conversation-compass-customer-trailssjjs.lovable.app، مع بقاء منطق البوت كما هو.

## الخطوات
1. قراءة البوت النشط من n8n وعدّ كل مواضع العنوان القديم.
2. استبدال كل موضع بالعنوان الحالي، ثم حفظ البوت مع إبقائه نشطًا.
3. التحقق: قراءة البوت مرة أخرى والتأكد أن العنوان القديم لم يبقَ فيه، وأن طلب الأصناف والأسعار من العنوان الحالي يرد بنجاح.
4. تحديث نسخة البوت المحفوظة في المشروع بالتغيير نفسه.

## Technical details
- GET/PUT /api/v1/workflows/{id} عبر اتصال n8n؛ استبدال نصي للمضيف القديم في كل العقد (URLs داخل HTTP nodes وأكواد State Machine).
- الحفاظ على الحقول المقبولة في PUT فقط (name, nodes, connections, settings).
- تحديث n8n/actes-whatsapp-bot-v35--0XTNcO8mFT8cXsEB.json بالاستبدال نفسه.
