/*
  ملف المشاريع
  ------------
  لإضافة مشروع جديد: انسخ أي كتلة { ... } كاملة، الصقها داخل القائمة، وعدّل الحقول.
  - id: اسم قصير بالإنجليزي بدون مسافات (مثال: "pmo-dashboard")
  - sectors: القطاعات التي يظهر فيها المشروع: "consulting" | "tech"
  - size: حجم البطاقة: "wide" (عريضة) أو "regular" (عادية) أو "full" (صف كامل)
  - visual: نوع الصورة:
      { type: "image", src: "assets/اسم-الصورة.webp", alt: {...} }   ← ضع الصورة داخل مجلد assets
      { type: "audio", tracks: [...] }                                  ← عينات صوتية داخل assets/audio
      { type: "mock", name: "..." }                                     ← رسومات توضيحية جاهزة (للمشاريع الحالية فقط)
  - note: (اختياري) وسم صغير بجانب اسم الجهة، مثل "نسخة عرض ببيانات وهمية"
  - phases: (اختياري) مراحل العمل تظهر داخل نافذة المشروع
  - links: (اختياري) أزرار تفتح النظام أو الموقع
  كل نص له نسختان: ar (عربي) و en (إنجليزي).
  - own / roadmap / cta / labels: حقول خاصة بمشروع ذمة (منتجك الخاص)
*/

window.PROJECTS = [
  {
    id: "content",
    sectors: ["consulting", "tech"],
    size: "full",
    client: { ar: "Google Sheets", en: "Google Sheets" },
    note: { ar: "نسخة عرض ببيانات وهمية", en: "Demo with sample data" },
    title: { ar: "نظام إدارة مشاريع إنتاج المحتوى الإسلامي", en: "Islamic content production management system" },
    summary: {
      ar: "ملف متكامل لإدارة إنتاج مقاطع الفيديو ومونتاجها وترجمتها إلى لغات العالم، بين عدة مديرين بصلاحيات متساوية. افتحه واستعرضه هنا مباشرة.",
      en: "A complete workbook for producing, editing and translating videos into world languages, shared by several managers with equal permissions. Open it and explore it right here."
    },
    problem: {
      ar: "إنتاج مقاطع بلغات كثيرة بين محررين ومقيّمين لغويين وعدة مديرين، يصعب معه معرفة حالة كل مقطع، وتوزيع المهام بعدل دون أن يتحمل محرر أكثر من طاقته.",
      en: "Producing clips in many languages across editors, language reviewers and several managers makes it hard to know each clip's status, or to share work fairly without overloading an editor."
    },
    solution: {
      ar: "تتبّع كامل لدورة الإنتاج عبر 5 حالات واضحة، من رفع الصوت والنص إلى تكليف المحرر فالمونتاج فالتقييم اللغوي فالاعتماد النهائي. معادلات تحسب المهام النشطة لكل محرر وتحوّل حالته إلى «مشغول» عند بلوغ 3 مشاريع فيُستبعد من التكليفات الجديدة، مع قوائم منسدلة تمنع الإدخال الخاطئ.",
      en: "Full tracking of the production cycle through 5 clear statuses, from uploading audio and script to assigning an editor, editing, language review and final approval. Formulas count each editor's active tasks and switch them to “Busy” at 3 projects so they drop out of new assignments, with dropdowns that prevent bad input."
    },
    result: {
      ar: "لوحة تحكم لحظية بإجمالي المقاطع ونسبة الإنجاز والمقاعد الشاغرة، وإحصائيات أداء لكل محرر، وأرشيف للمقاطع المعتمدة بمدة تنفيذ كل مقطع ومتوسطها.",
      en: "A live dashboard with total clips, completion rate and open seats, performance stats for every editor, and an archive of approved clips with each clip's turnaround and the average."
    },
    features: {
      ar: ["توزيع آلي للأحمال بحد 3 مشاريع", "لوحة تحكم لحظية", "إحصائيات أداء المحررين", "أرشيف بمدة التنفيذ ومتوسطها", "فلترة باللغة والحالة والمحرر معًا", "قوائم منسدلة تمنع الإدخال الخاطئ"],
      en: ["Automatic load balancing, 3 projects max", "Live dashboard", "Editor performance stats", "Archive with turnaround and average", "Filter by language, status and editor together", "Dropdowns that prevent bad input"]
    },
    visual: { type: "sheet" },
    links: [
      { label: { ar: "افتحه في Google Sheets", en: "Open in Google Sheets" }, href: "https://docs.google.com/spreadsheets/d/1KnVoMXSWj8kYffUcthuSxsKolu4Aml0K0Fh233zX89U/edit?usp=sharing" },
      { label: { ar: "حمّل نسخة العرض (Excel)", en: "Download the demo (Excel)" }, href: "assets/files/content-production-demo.xlsx", download: true }
    ]
  },

  {
    id: "dhimma",
    sectors: ["consulting", "tech"],
    size: "full",
    own: true,
    status: { ar: "قبل الإطلاق", en: "Pre-launch" },
    title: { ar: "ذِمّة", en: "Dhimma" },
    summary: {
      ar: "«مستحقاتك الآجلة تحت المتابعة، لا في الذاكرة». منصة SaaS أبنيها لمتابعة التحصيل، بينما تبقى فواتيرك في نظامك المحاسبي.",
      en: "“Your receivables under follow-up, not in memory.” A SaaS platform I'm building to run collection, while your invoices stay in your accounting system."
    },
    problem: {
      ar: "الديون الآجلة تُتابع غالبًا بالذاكرة والتقدير الشخصي: لا رسالة في وقتها، ولا وعد مسجّل، ولا رقم دقيق عند أحد، فيتحول المستحق إلى متأخر دون أن ينتبه له أحد.",
      en: "Credit sales are often followed up by memory and gut feeling: no timely message, no recorded promise, no exact number anywhere, so dues turn overdue without anyone noticing."
    },
    solution: {
      ar: "ثلاث خطوات: تُدخل مستحقاتك من فواتير PDF أو Excel أو إدخال يدوي، وتمر على طابور مراجعة لا يعتمدها إلا موظف مخوّل. ثم تتابع المنصة بدلًا منك بتذكير على واتساب والرسائل النصية والبريد وفق سياسة تضبطها أنت. وأخيرًا يُسجَّل السداد ويُطابق: الإيصال يُقرأ ويؤكده المحاسب، والمبلغ يُوزَّع على الأقدم أولًا، وأرقامك تطابق نظامك المحاسبي شهريًا.",
      en: "Three steps: you bring in dues from PDF invoices, Excel or manual entry, through a review queue only an authorized employee can approve. The platform then follows up for you with WhatsApp, SMS and email reminders under a policy you set. Finally, payments are recorded and reconciled: receipts are read and confirmed by the accountant, amounts are allocated oldest first, and your figures match your accounting system monthly."
    },
    result: {
      ar: "30 ميزة جاهزة لنسخة الإطلاق، منها التصنيف الائتماني لكل مدين وشريط أعمار الديون والتصعيد المتدرج للمتأخرين، مع حزم لكل قطاع تبدأ بالجملة والتوزيع.",
      en: "30 features ready for the launch version, including a credit rating per debtor, a debt-aging bar and graduated escalation for late payers, with sector packs starting with wholesale and distribution."
    },
    labels: { solution: "dh_solution", result: "dh_goal" },
    roadmap: true,
    cta: "early",
    features: {
      ar: ["تصنيف ائتماني لكل مدين", "شريط أعمار الدين وتقريره", "تذكير آلي على واتساب الأعمال", "تصعيد متدرج للمتأخرين", "عروض السداد المبكر", "مطابقة مع النظام المحاسبي", "سجل تدقيق لكل عملية", "عزل كامل بين الشركات"],
      en: ["Credit rating per debtor", "Debt-aging bar and report", "Automated WhatsApp Business reminders", "Graduated escalation for late payers", "Early-payment offers", "Reconciliation with the accounting system", "Audit log for every action", "Full isolation between companies"]
    },
    visual: {
      type: "gallery",
      cover: { src: "assets/dhimma/cover.webp", alt: { ar: "الصفحة التعريفية لمنصة ذمة", en: "Dhimma landing page" } },
      images: [
        { src: "assets/dhimma/landing.webp", thumb: "assets/dhimma/cover.webp", tall: true, alt: { ar: "الصفحة التعريفية لمنصة ذمة كاملة", en: "Full Dhimma landing page" }, caption: { ar: "الصفحة التعريفية: كيف تعمل المنصة، وحاسبة النقد المحتجز، وحزم القطاعات", en: "Landing page: how it works, the cash calculator and sector packs" } },
        { src: "assets/dhimma/features.webp", thumb: "assets/dhimma/features-top.webp", tall: true, alt: { ar: "صفحة مزايا منصة ذمة بحالة كل ميزة", en: "Dhimma features page with each feature's status" }, caption: { ar: "صفحة المزايا: كل ميزة بحالتها الصريحة، متوفرة أو قريبًا أو مخططة", en: "Features page: every feature with its honest status, available, soon or planned" } }
      ]
    },
    calculator: true,
    links: []
  },

  {
    id: "sakratir",
    sectors: ["tech"],
    size: "wide",
    own: true,
    status: { ar: "نسخة تجريبية", en: "Personal beta" },
    cta: "trial",
    title: { ar: "سكرتير: سكرتيرك الشخصي بالصوت", en: "Sakratir: a voice personal secretary" },
    summary: {
      ar: "تطبيق جوال باللهجة السعودية: تقول له ما جرى في يومك، فيرتّبه زيارات ومواعيد ومهام ويذكّرك بها.",
      en: "A mobile app in Saudi dialect: tell it what happened in your day, and it turns it into visits, appointments and tasks, then reminds you of them."
    },
    problem: {
      ar: "بعد يوم ميداني مليء بالزيارات والمواعيد، يبقى تدوينها وترتيبها عبئًا مؤجلًا، فتضيع التفاصيل وتُنسى المتابعات.",
      en: "After a field day full of visits and meetings, writing it all up is the chore that keeps getting postponed, so details get lost and follow-ups forgotten."
    },
    solution: {
      ar: "تطبيق Flutter يعمل بالصوت عبر Gemini Live: تضغط الميكروفون وتتحدث بلهجتك: «زرت مؤسسة النخبة وقابلت سعدًا، وعندي موعد معهم الثلاثاء»، فيفهم نوع الحدث ويسأل عن الناقص، وتمتلئ المسودة أمامك ولا يُحفظ شيء إلا بعد موافقتك. خلفه Supabase بصلاحيات على مستوى الصف، وتخزين محلي وطابور رفع للعمل دون إنترنت.",
      en: "A Flutter app that runs on voice through Gemini Live: press the mic and speak naturally \u2014 \u201cI visited Al-Nukhba and met Saad, and I have a meeting with them on Tuesday\u201d \u2014 and it understands the event type, asks for what is missing, and fills a draft in front of you; nothing is saved until you approve. Behind it: Supabase with row-level security, plus local storage and an upload queue for offline work."
    },
    result: {
      ar: "زياراتك ومواعيدك ومهامك تُسجَّل بالكلام في لحظتها، واليوم والتقويم والسجل في مكان واحد، مع تذكير في وقته يعمل حتى دون إنترنت.",
      en: "Visits, appointments and tasks captured by voice in the moment, with today, calendar and history in one place, and reminders that fire even offline."
    },
    phases: [
      { tag: { ar: "الآن", en: "Now" }, text: { ar: "نسخة تجريبية شخصية على أندرويد", en: "A personal beta on Android" } },
      { tag: { ar: "التالي", en: "Next" }, text: { ar: "النشر العام: السعودية أولًا، ثم iOS والويب، بالعربية والإنجليزية", en: "Public release: Saudi Arabia first, then iOS and web, in Arabic and English" } }
    ],
    features: {
      ar: ["محادثة صوتية باللهجة السعودية تسأل عن الناقص لكل نوع: زيارة أو موعد أو مهمة أو ملاحظة", "لا يُحفظ شيء إلا بعد موافقتك: المسودة أمامك وتعدّلها باللمس", "تذكيرات قبل كل موعد ومهمة، تعمل حتى دون إنترنت", "اليوم والتقويم والسجل في مكان واحد، مع بحث", "مرفقات: صورة أو ملف على المهمة أو الموعد أو الزيارة", "وضع تركيز بجولات (بومودورو) يرتبط بمهامك", "لا يُحفظ أي تسجيل صوتي: النص فقط، وبياناتك قابلة للتصدير كاملة"],
      en: ["A voice conversation in Saudi dialect that asks the right questions per type: visit, appointment, task or note", "Nothing saved without your approval: the draft fills in front of you and every field is editable by touch", "Reminders before every appointment and task, even offline", "Today, calendar and history in one place, with search", "Attachments: a photo or file on any task, appointment or visit", "A focus mode with rounds (Pomodoro) tied to your tasks", "No audio is ever stored: text only, and all your data is exportable"]
    },
    visual: {
      type: "gallery",
      cover: { src: "assets/sakratir/cover.webp", alt: { ar: "ثلاث شاشات من تطبيق سكرتير: اليوم والتقويم وتقدّمي", en: "Three Sakratir screens: today, calendar and progress" } },
      images: [
        { src: "assets/sakratir/s1.webp", thumb: "assets/sakratir/s1-t.webp", alt: { ar: "شاشة اليوم", en: "Today screen" }, caption: { ar: "اليوم: المهام والمواعيد والزيارات، والمسودات التي تنتظر موافقتك", en: "Today: tasks, appointments and visits, with drafts awaiting your approval" } },
        { src: "assets/sakratir/s2.webp", thumb: "assets/sakratir/s2-t.webp", alt: { ar: "اختيار مهمة لجولة تركيز", en: "Picking a task for a focus round" }, caption: { ar: "وضع التركيز: اختر مهمة وابدأ الجولة", en: "Focus mode: pick a task and start the round" } },
        { src: "assets/sakratir/s3.webp", thumb: "assets/sakratir/s3-t.webp", alt: { ar: "التقويم", en: "Calendar" }, caption: { ar: "التقويم: اليوم وغدًا في لمحة", en: "The calendar: today and tomorrow at a glance" } },
        { src: "assets/sakratir/s4.webp", thumb: "assets/sakratir/s4-t.webp", alt: { ar: "سجل الزيارات", en: "Visits log" }, caption: { ar: "السجل: كل ما سجّلته من زيارات ومواعيد ومهام وملاحظات", en: "History: every visit, appointment, task and note you logged" } },
        { src: "assets/sakratir/s5.webp", thumb: "assets/sakratir/s5-t.webp", alt: { ar: "شاشة تقدّمي", en: "Progress screen" }, caption: { ar: "تقدّمي: سلسلة الأيام ودقائق التركيز وما أنجزته", en: "Progress: your streak, focus minutes and what you got done" } }
      ]
    },
    links: []
  },

  {
    id: "law",
    sectors: ["consulting", "tech"],
    size: "wide",
    client: { ar: "مكتب ياسين خياط للمحاماة", en: "Yaseen K. Khayyat Law Office" },
    note: { ar: "نظام داخلي خاص", en: "Private internal system" },
    title: { ar: "نظام الإدارة المالية والقانونية للمكتب", en: "The office's financial and legal management system" },
    summary: {
      ar: "نظام بنيته لمكتب محاماة سعودي يجمع ماليته وعقوده وفواتيره وتقاريره في مكان واحد.",
      en: "A system I built for a Saudi law office, bringing its finances, contracts, invoices and reports into one place."
    },
    problem: {
      ar: "إيرادات المكتب ومصروفاته وعقوده وفواتيره موزعة بين ملفات منفصلة، فلا يظهر الموقف المالي الكامل إلا بجمع يدوي، وقد يقترب انتهاء عقد دون انتباه.",
      en: "The office's income, expenses, contracts and invoices lived in separate files, so the full financial picture took manual compiling, and a contract could near its expiry unnoticed."
    },
    solution: {
      ar: "نظام داخلي يجمعها كلها: كل إيراد ومصروف بتصنيفه ومرفقاته والضريبة محسوبة تلقائيًا، وكل عقد بمدته وقيمته ورقم توثيقه في ناجز، وكل فاتورة بما سُدد منها وما تبقى، مع لوحة تحكم تعرض الصورة كاملة لحظة بلحظة.",
      en: "An internal system that brings it all together: every income and expense with its category, attachments and automatic VAT, every contract with its term, value and Najiz documentation number, and every invoice with what has been paid and what remains, plus a dashboard showing the full picture in real time."
    },
    result: {
      ar: "المعاملات والعقود والفواتير والتقارير في نظام واحد، بالعربية والإنجليزية.",
      en: "Transactions, contracts, invoices and reports in one system, in Arabic and English."
    },
    features: {
      ar: ["ضريبة القيمة المضافة 15% تُحسب تلقائيًا في كل معاملة", "متابعة العقود ورقم توثيقها في ناجز، وتنبيه قبل انتهائها بـ30 و60 و90 يومًا", "إصدار الفواتير ومتابعة المحصّل والمتبقي لكل عميل", "تقارير قانونية ومالية تُصدَّر PDF وExcel، مع نسخ احتياطي", "اقتراح ذكي لوصف المعاملة"],
      en: ["15% VAT calculated automatically on every transaction", "Contract tracking with the Najiz documentation number, and alerts 30, 60 and 90 days before expiry", "Invoicing, with paid and outstanding amounts tracked per client", "Legal and financial reports exported to PDF and Excel, plus backups", "Smart suggestions for transaction descriptions"]
    },
    visual: {
      type: "gallery",
      images: [
        { src: "assets/law/law-1.webp", thumb: "assets/law/law-1-t.webp", alt: { ar: "لوحة التحكم", en: "Dashboard" }, caption: { ar: "لوحة التحكم: الموقف المالي لحظة بلحظة", en: "Dashboard: the financial picture in real time" } },
        { src: "assets/law/law-2.webp", thumb: "assets/law/law-2-t.webp", alt: { ar: "سجل المعاملات مع الضريبة", en: "Transactions with VAT" }, caption: { ar: "سجل المعاملات، والضريبة محسوبة تلقائيًا", en: "The transactions log, with VAT calculated automatically" } },
        { src: "assets/law/law-3.webp", thumb: "assets/law/law-3-t.webp", alt: { ar: "إضافة معاملة واقتراح ذكي للوصف", en: "Adding a transaction, with a smart description" }, caption: { ar: "إضافة معاملة، مع اقتراح ذكي للوصف", en: "Adding a transaction, with a smart description suggestion" } },
        { src: "assets/law/law-4.webp", thumb: "assets/law/law-4-t.webp", alt: { ar: "العقود: المدة والتجديد", en: "Contracts: term and renewal" }, caption: { ar: "العقود: المدة والقيمة والتجديد", en: "Contracts: term, value and renewal" } },
        { src: "assets/law/law-5.webp", thumb: "assets/law/law-5-t.webp", alt: { ar: "التقارير القانونية والتحليلات", en: "Legal reports and analytics" }, caption: { ar: "التقارير القانونية والتحليلات", en: "Legal reports and analytics" } }
      ]
    },
    links: []
  },

  {
    id: "ops",
    sectors: ["consulting", "tech"],
    size: "wide",
    client: { ar: "لمبارت للأخشاب والنجارة", en: "Lambart, wood and carpentry" },
    status: { ar: "قيد التنفيذ", en: "In progress" },
    title: { ar: "نظام تشغيل متكامل: من المقاسات حتى التحصيل", en: "End-to-end operations system: from measurements to collection" },
    summary: {
      ar: "نظام أبنيه حاليًا لشركة لمبارت يدير رحلة المشروع كاملة: المقاسات، فالتسعير، فالتنفيذ، حتى التسليم والتحصيل. اكتمل نحو 90% منه.",
      en: "A system I'm building for Lambart, running the whole project journey: measurements, quoting, execution, through to handover and collection. About 90% complete."
    },
    problem: {
      ar: "رحلة كل مشروع موزعة بين الأقسام: المقاسات في مكان، والتسعير في آخر، والتنفيذ والدفعات يُتابعان يدويًا، فيختل تسلسل الخطوات وتفوت المواعيد دون تنبيه.",
      en: "Each project's journey was split across departments: measurements in one place, quoting in another, and execution and payments tracked by hand, so steps fell out of sequence and deadlines slipped with no warning."
    },
    solution: {
      ar: "نظام على Google Sheets ولوحة إدارة مربوطة به تقرأ بياناته تلقائيًا. كل قسم يعمل في مرحلته، والنظام يفتح الخطوة التالية بنفسه: إصدار المقاسات يفتح التسعير، وإرسال العرض يفتح التفاوض، والاتفاق يفتح التنفيذ وجدول الدفعات، ثم يرسل المشاريع وحالاتها إلى حساب كل موظف حسب مهمته.",
      en: "A system on Google Sheets with a management dashboard that reads its data automatically. Each department works in its own stage, and the system opens the next step by itself: issued measurements open quoting, a sent quote opens negotiation, and an agreement opens execution and the payment schedule, then it sends projects and statuses to each employee's account by role."
    },
    result: {
      ar: "لوحة إدارة لحظية تعرض الإنجاز مقابل الجدول والتحصيل وما يحتاج الانتباه، وكل موظف يستلم مهامه في حسابه.",
      en: "A live management dashboard showing progress against schedule, collection and what needs attention, with every employee receiving their tasks in their own account."
    },
    labels: { solution: "dh_solution" },
    phases: [
      { tag: { ar: "الآن", en: "Now" }, text: { ar: "نظام يعمل على Google Sheets مع فريق الشركة", en: "A working system on Google Sheets with the company team" } },
      { tag: { ar: "التالي", en: "Next" }, text: { ar: "منصة ويب خاصة بالشركة", en: "A dedicated web platform for the company" } }
    ],
    features: {
      ar: ["فتح تلقائي للخطوة التالية بين الأقسام", "إرسال المشاريع والحالات إلى حساب كل موظف حسب مهمته", "مجلد على Google Drive لكل مشروع بثمانية أقسام يُنشأ تلقائيًا", "تنبيهات آلية للتأخير والدفعات المستحقة", "سجل لكل تغيير"],
      en: ["The next step opens automatically between departments", "Projects and statuses sent to each employee's account by role", "A Google Drive folder with eight sections created automatically per project", "Automatic alerts for delays and due payments", "A log of every change"]
    },
    visual: {
      type: "gallery",
      images: [
        { src: "assets/lambart/lambart-1.webp", thumb: "assets/lambart/lambart-1-t.webp", alt: { ar: "لوحة الإدارة", en: "Management dashboard" }, caption: { ar: "لوحة الإدارة: الإنجاز مقابل الجدول، والتحصيل", en: "The management dashboard: progress against schedule, and collection" } },
        { src: "assets/lambart/lambart-2.webp", thumb: "assets/lambart/lambart-2-t.webp", alt: { ar: "شيت المشاريع الذي تقرأ منه اللوحة", en: "The projects sheet the dashboard reads from" }, caption: { ar: "شيت المشاريع الذي تقرأ منه اللوحة", en: "The projects sheet the dashboard reads from" } },
        { src: "assets/lambart/lambart-3.webp", thumb: "assets/lambart/lambart-3-t.webp", alt: { ar: "شيت الدفعات وحالاتها", en: "The payments sheet and statuses" }, caption: { ar: "الدفعات وحالاتها وجدولها", en: "Payments, their statuses and schedule" } },
        { src: "assets/lambart/lambart-4.webp", thumb: "assets/lambart/lambart-4-t.webp", alt: { ar: "مجلد المشروع على Google Drive", en: "The project folder on Google Drive" }, caption: { ar: "مجلد المشروع على Google Drive: ثمانية أقسام تُنشأ تلقائيًا", en: "The project's Google Drive folder: eight sections created automatically" } }
      ]
    },
    links: []
  },

  {
    id: "mozn",
    sectors: ["consulting", "tech"],
    size: "wide",
    client: { ar: "مزن للمرطبات", en: "Mozn Beverages" },
    title: { ar: "نظام مزن المحاسبي والإداري", en: "Mozn accounting & management system" },
    summary: {
      ar: "نظام بنيته من الصفر لشركة ناشئة في قطاع المرطبات، يجمع الحسابات والمخزون والموظفين في مكان واحد.",
      en: "Built from scratch for a beverage startup, bringing accounts, inventory and staff into one place."
    },
    problem: {
      ar: "شركة جديدة تحتاج ضبط مبيعاتها ومشترياتها ومخزونها وموظفيها من اليوم الأول، دون أن تتوزع البيانات بين الجداول والدفاتر.",
      en: "A new company needed control over sales, purchasing, inventory and staff from day one, without data scattered across spreadsheets and notebooks."
    },
    solution: {
      ar: "صممت النظام حول طريقة عمل الشركة في 13 وحدة: العملاء والفواتير والمدفوعات، والموردون والمشتريات، والمنتجات والمخزون، والمصروفات والمحاسبة، والموظفون والحضور والإجازات، والتقارير.",
      en: "I designed it around how the company works, in 13 modules: customers, invoices and payments; suppliers and purchasing; products and inventory; expenses and accounting; staff, attendance and leave; and reports."
    },
    result: {
      ar: "لوحة تحكم واحدة تعرض المبيعات والمصروفات وصافي الربح ومستحقات العملاء، وتنبّه تلقائيًا عند وصول أي منتج إلى الحد الأدنى من المخزون.",
      en: "One dashboard showing sales, expenses, net profit and receivables, with automatic alerts when any product hits its minimum stock."
    },
    features: {
      ar: ["فواتير ومدفوعات مرتبطة بكل عميل", "تنبيهات المخزون المنخفض", "رسوم شهرية للمبيعات والمصروفات والأرباح", "الموظفون والحضور والإجازات"],
      en: ["Invoices and payments tied to each customer", "Low-stock alerts", "Monthly charts for sales, expenses and profit", "Staff, attendance and leave"]
    },
    visual: {
      type: "image",
      src: "assets/mozn.webp",
      alt: { ar: "لوحة تحكم نظام مزن: المبيعات والمصروفات والأرباح والمخزون المنخفض", en: "Mozn dashboard: sales, expenses, profit and low stock" }
    },
    links: [
      { label: { ar: "افتح النظام", en: "Open the system" }, href: "https://mozn-system.vercel.app/dashboard" }
    ]
  },

  {
    id: "mkya",
    sectors: ["tech", "consulting"],
    size: "wide",
    client: { ar: "حيدر وعليان للمراجعة والاستشارات", en: "Haider & Alyan Audit and Consulting" },
    title: { ar: "موقع تعريفي ونظام حجز مواعيد", en: "A company website with appointment booking" },
    summary: {
      ar: "موقع بنيته لمكتب محاسبين قانونيين بخبرة تتجاوز 20 عامًا ومكتبين في صنعاء وجدة، مع حجز موعد في ثلاث خطوات.",
      en: "A website I built for a CPA firm with 20+ years of experience and offices in Sana'a and Jeddah, with booking in three steps."
    },
    problem: {
      ar: "خدمات المكتب وخبرته لا تظهر في مكان واحد يوجَّه إليه العملاء، وطلب موعد يمر برسائل ومكالمات متفرقة.",
      en: "The firm's services and experience had no single place to point clients to, and requesting a meeting went through scattered calls and messages."
    },
    solution: {
      ar: "موقع يعرّف بخدمات المراجعة والزكاة والضرائب والاستشارات، ويقدّم الشريكين والمكتبين. يختار العميل نوع الموعد وطريقته واليوم بالتاريخين الميلادي والهجري، فيصل طلبه إلى المكتب مباشرة ويُضاف الموعد إلى تقويمه.",
      en: "A website presenting the firm's audit, zakat, tax and advisory services, its two partners and both offices. Clients choose the meeting type, format and day, in Gregorian and Hijri dates; the request goes straight to the firm and the meeting is added to its calendar."
    },
    result: {
      ar: "حجز موعد في ثلاث خطوات، بالعربية والإنجليزية.",
      en: "Booking in three steps, in Arabic and English."
    },
    features: {
      ar: ["حجز في ثلاث خطوات: نوع الموعد وطريقته واليوم", "التاريخان الميلادي والهجري", "واجهة بالعربية والإنجليزية", "الطلب يصل للمكتب مباشرة ويُضاف إلى التقويم"],
      en: ["Three-step booking: type, format and day", "Gregorian and Hijri dates", "Arabic and English interface", "Requests reach the firm directly and land on the calendar"]
    },
    visual: {
      type: "gallery",
      images: [
        { src: "assets/mkya/mkya-1.webp", thumb: "assets/mkya/mkya-1-t.webp", alt: { ar: "الصفحة الرئيسية", en: "Home page" }, caption: { ar: "الصفحة الرئيسية", en: "The home page" } },
        { src: "assets/mkya/mkya-2.webp", thumb: "assets/mkya/mkya-2-t.webp", alt: { ar: "الخدمات", en: "Services" }, caption: { ar: "خدمات المراجعة والزكاة والضرائب والاستشارات", en: "Audit, zakat, tax and advisory services" } },
        { src: "assets/mkya/mkya-3.webp", thumb: "assets/mkya/mkya-3-t.webp", alt: { ar: "حجز الموعد", en: "Booking" }, caption: { ar: "حجز الموعد بالتاريخين الميلادي والهجري", en: "Booking with Gregorian and Hijri dates" } },
        { src: "assets/mkya/mkya-4.webp", thumb: "assets/mkya/mkya-4-t.webp", alt: { ar: "تأكيد الموعد", en: "Confirmation" }, caption: { ar: "تأكيد الموعد", en: "The booking confirmation" } }
      ]
    },
    links: []
  },

  {
    id: "dub",
    sectors: ["consulting", "tech"],
    size: "regular",
    client: { ar: "رواد التراجم", en: "Rowwad Translation" },
    title: { ar: "لوحة متابعة المشروع اللحظية", en: "Live project dashboard" },
    summary: {
      ar: "شاشة واحدة تعرف منها الإدارة أين يقف كل مقطع في كل لغة.",
      en: "One screen that tells management where every clip stands in every language."
    },
    problem: {
      ar: "مشروع دبلجة بلغات متعددة أشرفتُ فيه على 5 محررين و5 مشرفي لغات، وكانت الإدارة لا ترى التقدم إلا بالسؤال والمتابعة اليدوية.",
      en: "A multilingual dubbing project where I supervised 5 editors and 5 language supervisors, and management could only see progress by asking around."
    },
    solution: {
      ar: "لوحة ويب بواجهة React مرتبطة مباشرة بواجهة نظام الدبلجة (API)، وتتحدث تلقائيًا دون إعادة تحميل: حالة كل مقطع في كل لغة، والاعتمادات الشهرية والتراكمية، وأحدث الاعتمادات، وتنبيه إذا بدأت الدبلجة قبل اكتمال الترجمة.",
      en: "A React web dashboard wired directly to the dubbing system's API, updating live without reloading: each clip's status in every language, monthly and cumulative approvals, the latest approvals, and an alert when dubbing starts before translation is complete."
    },
    result: {
      ar: "مع سير العمل المرحلي (Stage⁠-⁠Gate) الذي صممته، انخفضت مدة التسليم من أسبوعين إلى نحو 4 أيام، واعتُمد ونُشر أكثر من 40 فيديو. واللوحة ما زالت تعمل وتتحدث لحظيًا، وتتابع اليوم 189 نسخة دبلجة.",
      en: "Together with the stage-gate workflow I designed, delivery fell from two weeks to about four days, and 40+ videos were approved and published. The dashboard still runs and updates live, tracking 189 dubbing versions today."
    },
    features: {
      ar: ["تحديث لحظي من واجهة النظام", "عرض بالأعمدة أو بالجداول", "تنبيه على المراحل المتداخلة", "نسبة إنجاز كل مشروع حسب اللغات المعتمدة"],
      en: ["Live updates from the system API", "Bar or table views", "Alerts on overlapping stages", "Per-project progress by approved languages"]
    },
    visual: {
      type: "gallery",
      images: [
        { src: "assets/dub/pipeline.webp", alt: { ar: "لوحة مسار المحتوى: أين يقف كل مقطع في كل لغة", en: "Content pipeline: where every clip stands in every language" }, caption: { ar: "مسار المحتوى: حالة كل مقطع في كل لغة، من الترجمة حتى النشر", en: "Content pipeline: each clip's status in every language, from translation to publishing" } },
        { src: "assets/dub/stats.webp", alt: { ar: "إحصائيات نظام الدبلجة: الاعتمادات الشهرية والتراكمية", en: "Dubbing stats: monthly and cumulative approvals" }, caption: { ar: "الاعتمادات الشهرية والتراكمية لكل فترة", en: "Monthly and cumulative approvals per period" } }
      ]
    },
    links: [{ label: { ar: "افتح اللوحة", en: "Open the dashboard" }, href: "https://dub-dashboard.up.railway.app/" }]
  },

  {
    id: "qumair",
    sectors: ["tech"],
    size: "full",
    client: { ar: "نادي الذكاء الاصطناعي، الجامعة العربية المفتوحة", en: "AI Club, Arab Open University" },
    title: { ar: "قُمَير: رفيقك في عالم الفضاء", en: "Qumair: your companion in space" },
    summary: {
      ar: "مساعد تعليمي تفاعلي بشخصية ثلاثية الأبعاد، يحاورك بالصوت والكتابة عن الفضاء وإنجازات المملكة. جرّبه مباشرة.",
      en: "An interactive learning companion with a 3D character that talks with you by voice or text about space and Saudi achievements. Try it live."
    },
    problem: {
      ar: "معلومات الفضاء تُقدَّم غالبًا نصًا يُقرأ، فيصعب أن تشدّ الطلاب والزوار في المعارض والأنشطة الجامعية، أو تدفعهم إلى السؤال التالي.",
      en: "Space content is usually text to read, which rarely holds students and visitors at exhibitions and university events, or prompts their next question."
    },
    solution: {
      ar: "بنيت شخصيتين ثلاثيتي الأبعاد: قُمَير لقسم الطلاب، وقُمَيرة لقسم الطالبات، لكلٍّ منهما صوتها ومساعدها الصوتي المباشر عبر ElevenLabs. تضم المكتبة 110 أسئلة بإجابات تبدأ مختصرة وتتوسع عند الطلب، ورحلة سردية من ستة فصول عن المملكة والفضاء، والأسئلة الجديدة يجيب عنها المساعد مباشرة. والخدمات المدفوعة متوقفة افتراضيًا ولا تعمل إلا بتفعيل يدوي، حمايةً للرصيد.",
      en: "I built two 3D characters, Qumair for the male section and Qumaira for the female section, each with its own voice and live voice assistant on ElevenLabs. A library of 110 questions gives short answers that expand on request, a six-chapter story covers Saudi Arabia and space, and new questions go to the live assistant. Paid services are off by default and run only when switched on manually, to protect credit."
    },
    result: {
      ar: "تجربة جاهزة للمعارض والفصول: 110 أسئلة، وشخصيتان بصوتين مختلفين، وحوار بالصوت أو الكتابة، بمصادر موثقة من ناسا وصندوق الاستثمارات العامة.",
      en: "An experience ready for exhibitions and classrooms: 110 questions, two characters with distinct voices, and voice or text conversation, with sources from NASA and the Public Investment Fund."
    },
    features: {
      ar: ["شخصية ثلاثية الأبعاد متحركة", "حوار بالصوت أو الكتابة", "110 أسئلة في مكتبة المعرفة", "قسمان بشخصيتين وصوتين", "رحلة المملكة والفضاء في 6 فصول", "خدمات مدفوعة متوقفة افتراضيًا"],
      en: ["Animated 3D character", "Voice or text conversation", "110-question knowledge library", "Two sections, two characters and voices", "Six-chapter Saudi space journey", "Paid services off by default"]
    },
    visual: {
      type: "gallery",
      cover: { src: "assets/qumair/qumair.webp", alt: { ar: "قُمَير: شخصية ثلاثية الأبعاد في واجهة المشروع", en: "Qumair: a 3D character on the project's home screen" } },
      images: [
        { src: "assets/qumair/qumair.webp", alt: { ar: "قسم الطلاب مع قُمَير", en: "The male section with Qumair" }, caption: { ar: "قسم الطلاب: قُمَير وصوته ومساعده المباشر", en: "Male section: Qumair, his voice and live assistant" } },
        { src: "assets/qumair/qumaira.webp", alt: { ar: "قسم الطالبات مع قُمَيرة", en: "The female section with Qumaira" }, caption: { ar: "قسم الطالبات: قُمَيرة بهويتها وصوتها المستقل", en: "Female section: Qumaira with her own look and voice" } }
      ]
    },
    links: [
      { label: { ar: "جرّب قُمَير", en: "Try Qumair" }, href: "https://al-shuaibi.github.io/qumair/" },
      { label: { ar: "جرّب قُمَيرة", en: "Try Qumaira" }, href: "https://al-shuaibi.github.io/qumair/?section=female" }
    ]
  },

  {
    id: "voice",
    sectors: ["consulting", "tech"],
    size: "full",
    client: { ar: "رواد التراجم", en: "Rowwad Translation" },
    title: { ar: "وكيل التعليق الصوتي العربي", en: "Arabic voice-over AI agent" },
    summary: {
      ar: "وكيل ذكاء اصطناعي درّبته وربطت أدواته حتى صار ينتج تعليقًا صوتيًا عربيًا معتمدًا بالجملة. استمع إلى عينات من إنتاجه.",
      en: "An AI agent I trained and wired to its tools until it produced approved Arabic voice-over at scale. Listen to samples it produced."
    },
    problem: {
      ar: "مئات المقاطع تحتاج تعليقًا صوتيًا عربيًا دقيق النطق، والتسجيل اليدوي بطيء ويصعب معه توحيد الجودة.",
      en: "Hundreds of clips needed accurate Arabic voice-over, and manual recording was slow and hard to keep consistent."
    },
    solution: {
      ar: "ربطت عدة أدوات في سلسلة واحدة عبر واجهات البرمجة: نموذج Claude يدقق النص، ثم منصة ElevenLabs تولّد الصوت، ثم نموذج Gemini يتحقق من الناتج، بينما يدير Google Apps Script الدفعات. بعدها أمضيت أسبوعين في تدريب الوكيل ومراجعة مخرجاته وتصحيحها حتى اعتُمدت الجودة.",
      en: "I chained several tools through APIs: Claude to proofread scripts, ElevenLabs to generate the voice, Gemini to verify the output, and Google Apps Script to manage batches. Then I spent two weeks training the agent and reviewing and correcting its output until the quality was approved."
    },
    result: {
      ar: "بعد اعتماد الجودة، صار الوكيل ينتج أكثر من 200 مقطع صوتي في يوم واحد.",
      en: "Once quality was approved, the agent produced 200+ audio clips in a single day."
    },
    phases: [
      { tag: { ar: "أسبوعان", en: "2 weeks" }, text: { ar: "تدريب الوكيل ومراجعة مخرجاته وتصحيحها", en: "Training the agent, reviewing and correcting its output" } },
      { tag: { ar: "اعتماد", en: "Approval" }, text: { ar: "اعتماد جودة المقاطع قبل التوسع", en: "Clip quality approved before scaling" } },
      { tag: { ar: "يوم واحد", en: "1 day" }, text: { ar: "إنتاج أكثر من 200 مقطع", en: "200+ clips produced" } }
    ],
    features: {
      ar: ["ربط عدة أدوات ذكاء اصطناعي عبر API", "دورة تدريب ومراجعة قبل الإنتاج", "تحقق آلي من كل مقطع", "إدارة الدفعات من جدول واحد"],
      en: ["Several AI tools connected via API", "A training and review cycle before production", "Automatic check on every clip", "Batches managed from one sheet"]
    },
    visual: {
      type: "audio",
      tracks: [
        { src: "assets/audio/voice-1.mp3", title: { ar: "ربي الله الذي رباني", en: "“My Lord is Allah” (answer)" } },
        { src: "assets/audio/voice-2.mp3", title: { ar: "تعريف الطهارة", en: "Defining purification" } },
        { src: "assets/audio/voice-3.mp3", title: { ar: "المسح على الخفين", en: "Wiping over leather socks" } }
      ]
    },
    links: []
  },

  {
    id: "leads",
    sectors: ["consulting"],
    size: "regular",
    client: { ar: "مصنع مزن", en: "Mozzn Factory" },
    title: { ar: "قاعدة عملاء محتملين لفريق المبيعات", en: "Sales lead database" },
    summary: {
      ar: "من 7,000 سجل خام إلى 3,000 عميل مؤهل جاهز للتواصل.",
      en: "From 7,000 raw records to 3,000 qualified, ready-to-contact leads."
    },
    problem: {
      ar: "فريق المبيعات يحتاج قائمة واضحة بالعملاء المستهدفين في المدن الرئيسية بدل البحث العشوائي.",
      en: "The sales team needed a clear target list across major cities instead of searching at random."
    },
    solution: {
      ar: "جمعت أكثر من 7,000 سجل من 8 مدن سعودية رئيسية، ثم نظفتها من التكرار والنواقص وصنفتها حسب النشاط: المقاهي والمحامص والأسواق.",
      en: "I collected 7,000+ records from 8 major Saudi cities, removed duplicates and gaps, and segmented them by type: cafés, roasteries and markets."
    },
    result: {
      ar: "3,000 عميل مؤهل سلّمتهم لفريق المبيعات خلال شهرين.",
      en: "3,000 qualified leads handed to the sales team within two months."
    },
    features: {
      ar: ["8 مدن رئيسية", "إزالة التكرار والسجلات الناقصة", "تصنيف حسب نوع النشاط"],
      en: ["8 major cities", "Duplicates and incomplete records removed", "Segmented by business type"]
    },
    visual: { type: "mock", name: "leads" },
    links: []
  },

  {
    id: "hr",
    sectors: ["tech"],
    size: "regular",
    own: true,
    status: { ar: "قيد الدراسة", en: "Under study" },
    title: { ar: "منصة موارد بشرية مع استشارات HR", en: "HR platform with on-demand HR consulting" },
    summary: {
      ar: "منصة سحابية أدرسها للمنشآت الصغيرة والمتوسطة: الموظفون والعقود والحضور والرواتب في مكان واحد، مع قسم «استشر خبير HR».",
      en: "A cloud platform I'm studying for small and mid-sized businesses: employees, contracts, attendance and payroll in one place, with an \u201cAsk an HR expert\u201d section."
    },
    problem: {
      ar: "المنشأة الصغيرة توزّع شؤون موظفيها بين ملفات وجداول، وحين يظهر سؤال في نظام العمل لا تجد من تسأله إلا بعقد استشاري منفصل.",
      en: "Small businesses scatter employee affairs across files and spreadsheets, and when a labor-law question comes up, the only way to ask is a separate consulting contract."
    },
    solution: {
      ar: "منصة واحدة على الويب والجوال تجمع إدارة الموظفين والعقود والحضور والإجازات والرواتب، مع مساعد ذكاء اصطناعي يجيب عن أسئلة نظام العمل أو يحيلها إلى مستشار متخصص.",
      en: "One platform on web and mobile bringing together employees, contracts, attendance, leave and payroll, with an AI assistant that answers labor-law questions or routes them to a specialist consultant."
    },
    result: {
      ar: "منصة تغني المنشأة الصغيرة عن نظامِ موارد بشرية ومستشارٍ منفصلَين، وتكون قابلة للربط مع مدد وقوى والتأمينات.",
      en: "A platform that replaces a separate HR system and a separate consultant for small businesses, ready to connect with Mudad, Qiwa and GOSI."
    },
    labels: { solution: "dh_solution", result: "dh_goal" },
    phases: [
      { tag: { ar: "الآن", en: "Now" }, text: { ar: "التصور التقني والمعمارية", en: "Technical concept and architecture" } },
      { tag: { ar: "التالي", en: "Next" }, text: { ar: "النسخة الأولى", en: "First version" } }
    ],
    features: {
      ar: ["ويب وتطبيق جوال", "قابلة للربط مع مدد وقوى والتأمينات", "مساعد ذكاء اصطناعي لأسئلة نظام العمل", "إحالة إلى مستشار HR متخصص"],
      en: ["Web and mobile app", "Ready to connect with Mudad, Qiwa and GOSI", "An AI assistant for labor-law questions", "Referral to a specialist HR consultant"]
    },
    visual: {
      type: "image",
      src: "assets/hr-concept.webp",
      alt: { ar: "تصوّر لواجهة منصة الموارد البشرية مع نافذة «استشر خبير HR»", en: "Concept of the HR platform with the \u201cAsk an HR expert\u201d window" }
    },
    note: { ar: "تصوّر توضيحي", en: "Concept" },
    links: []
  },

  {
    id: "elite",
    sectors: ["tech"],
    size: "regular",
    own: true,
    status: { ar: "قيد الدراسة", en: "Under study" },
    title: { ar: "منصة ربط للزواج بين النخبة والمتعلمين", en: "A marriage-matching platform for accomplished, educated people" },
    summary: {
      ar: "منصة رقمية أدرس جدواها، تربط بين النخبة والمتعلمين بهدف الزواج انطلاقًا من الاهتمامات المهنية والدراسية المشتركة.",
      en: "A digital platform I'm studying: it connects accomplished, educated people for marriage, starting from shared professional and academic interests."
    },
    problem: {
      ar: "منصات التعارف العامة لا تناسب من يبحث عن شريك يشاركه مستواه التعليمي واهتماماته الجادة، فيضيع وقته في ترشيحات بعيدة عنه.",
      en: "General matching platforms don't suit people looking for a partner who shares their education and serious interests, so their time goes to matches far from what they want."
    },
    solution: {
      ar: "منصة يُبنى الترشيح فيها على الاهتمامات المشتركة المهنية أو الدراسية، فيلتقي الطرفان على أرضية حقيقية من البداية.",
      en: "A platform where matching is built on shared professional or academic interests, so both sides start from real common ground."
    },
    result: {
      ar: "ترشيحات أقل وأدق، تقود إلى تواصل جاد بهدف الزواج.",
      en: "Fewer, more accurate matches that lead to serious contact aimed at marriage."
    },
    labels: { solution: "dh_solution", result: "dh_goal" },
    phases: [
      { tag: { ar: "الآن", en: "Now" }, text: { ar: "دراسة الجدوى", en: "Feasibility study" } },
      { tag: { ar: "التالي", en: "Next" }, text: { ar: "بناء النسخة الأولى", en: "Building the first version" } }
    ],
    visual: {
      type: "image",
      src: "assets/match-concept.webp",
      alt: { ar: "تصوّر لفكرة المطابقة: ملفان مهنيان بينهما اهتمامات مشتركة", en: "Concept of the matching idea: two professional profiles with shared interests" }
    },
    note: { ar: "تصوّر توضيحي", en: "Concept" },
    links: []
  },

  {
    id: "tea",
    sectors: ["tech"],
    size: "regular",
    client: { ar: "عالم الشاي", en: "Tea World" },
    title: { ar: "موقع عالم الشاي", en: "Tea World website" },
    summary: {
      ar: "موقع تعريفي لعلامة شاي سريلانكي، يروي رحلة المنتج من الورقة إلى الكوب.",
      en: "A brand site for a Sri Lankan tea label, telling the product's journey from leaf to cup."
    },
    problem: {
      ar: "علامة جديدة تحتاج حضورًا رقميًا يعرّف بالمنتج وأصله ويبني الثقة قبل الشراء.",
      en: "A new brand needed a web presence that introduces the product and its origin and builds trust before purchase."
    },
    solution: {
      ar: "موقع عربي متجاوب مع الجوال، بنيته بأداة تطوير بالذكاء الاصطناعي في وقت قصير.",
      en: "A mobile-friendly Arabic site, built quickly with an AI development tool."
    },
    result: {
      ar: "حضور رقمي جاهز تشاركه العلامة مع عملائها برابط واحد.",
      en: "A ready web presence the brand shares with customers in one link."
    },
    features: {
      ar: ["تصميم عربي متجاوب", "قصة المنتج من مصدره", "جاهز للمشاركة برابط واحد"],
      en: ["Responsive Arabic design", "The product story from its source", "Shareable in one link"]
    },
    visual: { type: "mock", name: "tea" },
    links: [
      { label: { ar: "افتح الموقع", en: "Open the site" }, href: "https://pure-leaf-origin.base44.app/" }
    ]
  }
];
