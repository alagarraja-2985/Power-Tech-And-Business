// All wording. Each pair is [English, Arabic].
const T = {
  home:["Home","الرئيسية"], about:["About","من نحن"], services:["Services","خدماتنا"], gallery:["Gallery","المعرض"], contact:["Contact","اتصل بنا"], privacy:["Privacy policy","سياسة الخصوصية"],
  hero:["Vehicles built for Oman’s hardest jobs","مركبات مجهزة لأصعب الأعمال في عُمان"],
  intro:["Vehicle modification, cargo bodies, fabrication, denting and painting for pickups and commercial trucks in Muscat.","تعديل المركبات وصناديق الشحن والتصنيع المعدني والسمكرة والدهان للبيك أب والشاحنات التجارية في مسقط."],
  quote:["Request a quote","اطلب عرض سعر"], wa:["WhatsApp us","راسلنا على واتساب"],
  aboutText:["Power Tech is a vehicle modification workshop serving oil and gas, construction, logistics and fleet customers. We handle double cabin pickups, single cabin pickups and commercial trucks, and prepare vehicles for customer inspection against applicable requirements.","باور تك ورشة لتعديل المركبات تخدم عملاء النفط والغاز والإنشاءات والنقل وأساطيل الشركات. نعمل على البيك أب ذي الكابينتين والكابينة الواحدة والشاحنات التجارية، ونجهّز المركبات لفحص العميل وفق المتطلبات المعمول بها."],
  values:["Our commitment","التزامنا"],
  v:[["Safety-focused work","عمل يراعي السلامة"],["Suitable materials and careful finishing","مواد مناسبة وتشطيب متقن"],["Clear quotations and realistic delivery","عروض أسعار واضحة ومواعيد واقعية"],["Final inspection before handover","فحص نهائي قبل التسليم"]],
  how:["How a job runs","مراحل العمل"],
  steps:[["Enquiry","الاستفسار"],["Vehicle assessment","فحص المركبة"],["Quotation and your approval","عرض السعر وموافقتك"],["Permits and work","التصاريح والتنفيذ"],["Inspection and delivery","الفحص والتسليم"]],
  s:{
    pdo:[["PDO / OPAL vehicle preparation","ROPS, cargo partitions, safety equipment, spare wheel carriers and reflective markings, planned around applicable requirements."],["تجهيز مركبات PDO / OPAL","هياكل الحماية من الانقلاب ROPS وحواجز الحمولة ومعدات السلامة وحوامل الإطار الاحتياطي والعلامات العاكسة وفق المتطلبات المعمول بها."]],
    truck:[["Truck modification","Utility and service body conversions, equipment carriers and fleet-specific changes."],["تعديل الشاحنات","تحويل هياكل الخدمة وحوامل المعدات وتعديلات خاصة بالأساطيل."]],
    cargo:[["Cargo bodies","Steel and aluminium dropside, flatbed, enclosed and service bodies."],["صناديق الشحن","صناديق فولاذية وألمنيوم: جوانب قابلة للفتح ومسطحة ومغلقة وصناديق خدمة."]],
    dent:[["Denting","Dent removal, panel reshaping, alignment and tailgate repair."],["السمكرة","إزالة الصدمات وتشكيل الألواح وضبطها وإصلاح الباب الخلفي."]],
    paint:[["Painting","Full, partial and fleet painting with primer, colour and clear coat."],["الدهان","دهان كامل أو جزئي وللأساطيل مع أساس ولون وطبقة شفافة."]],
    fab:[["Steel and aluminium fabrication","Frames, brackets, storage, steps and welded structures."],["تصنيع الفولاذ والألمنيوم","إطارات وحوامل ووحدات تخزين ودرجات وهياكل ملحومة."]],
    ivms:[["IVMS and speed limiters","Installation, wiring and functional checks."],["أنظمة المراقبة ومحددات السرعة","التركيب والتمديدات وفحص التشغيل."]],
    accident:[["Accident repair","Damage assessment, panel replacement and refinishing."],["إصلاح الحوادث","تقييم الضرر واستبدال الألواح وإعادة التشطيب."]]
  },
  law:["Changes to a vehicle’s body, colour or engine need a modification permit in Oman. Confirm the permit before work starts. PDO requirements depend on vehicle category and contract. Power Tech does not issue PDO approval or RAS certification.","تتطلب تغييرات هيكل المركبة أو لونها أو محركها تصريح تعديل في سلطنة عُمان، ويجب التأكد منه قبل بدء العمل. تعتمد متطلبات PDO على فئة المركبة والعقد. لا تصدر باور تك اعتماد PDO أو شهادة RAS."],
  name:["Name or company","الاسم أو الشركة"], tel:["Phone","الهاتف"], mail:["Email","البريد الإلكتروني"], vehicle:["Vehicle make, model, year","نوع المركبة وطرازها وسنة الصنع"], need:["What do you need?","ما الذي تحتاجه؟"],
  consent:["I agree that Power Tech may use these details to reply to my enquiry, as described in the privacy policy.","أوافق على استخدام باور تك لهذه البيانات للرد على استفساري وفق سياسة الخصوصية."],
  send:["Send on WhatsApp","أرسل عبر واتساب"], byMail:["Send by email","أرسل بالبريد"], photos:["Attach vehicle photos in the chat or email after it opens.","أرفق صور المركبة في المحادثة أو البريد بعد فتحه."],
  map:["Open map","افتح الخريطة"], cr:["Commercial Registration","السجل التجاري"],
  pp:[["We collect only what you type in the enquiry form: name, phone, email, vehicle details and your message.","نجمع فقط ما تكتبه في نموذج الاستفسار: الاسم والهاتف والبريد وبيانات المركبة ورسالتك."],["We use it to answer your enquiry and prepare a quotation. We do not sell it or send marketing without your consent.","نستخدمها للرد على استفسارك وإعداد عرض السعر. لا نبيعها ولا نرسل تسويقاً دون موافقتك."],["The website does not store the form. It opens WhatsApp or your email app, and those providers may process data outside Oman.","لا يخزّن الموقع النموذج، بل يفتح واتساب أو تطبيق بريدك، وقد يعالج هؤلاء المزودون البيانات خارج عُمان."],["To see, correct or delete your data, or withdraw consent, email us.","للاطلاع على بياناتك أو تصحيحها أو حذفها أو سحب موافقتك، راسلنا بالبريد."]]
};
