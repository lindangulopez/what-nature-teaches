// The Arabic texts of the open positions page, ar/open-positions/. See open-text.mjs.
const COUNTRY={'South Africa':'جنوب أفريقيا',Ghana:'غانا','Democratic Republic of the Congo':'جمهورية الكونغو الديمقراطية',Kenya:'كينيا',Botswana:'بوتسوانا',Jamaica:'جامايكا',Senegal:'السنغال',Ethiopia:'إثيوبيا',Madagascar:'مدغشقر',Nigeria:'نيجيريا',Zambia:'زامبيا',Namibia:'ناميبيا',Zimbabwe:'زيمبابوي',Rwanda:'رواندا','Côte d’Ivoire':'كوت ديفوار',Guinea:'غينيا',Morocco:'المغرب',Algeria:'الجزائر',Egypt:'مصر',Mozambique:'موزمبيق',Angola:'أنغولا',
'Puerto Rico':"بورتوريكو",'Dominican Republic':"جمهورية الدومينيكان",Barbados:'بربادوس',Comoros:'جزر القمر','French Guiana':'غويانا الفرنسية',Guyana:'غيانا',Liberia:'ليبيريا',Malawi:'ملاوي','Sierra Leone':'سيراليون','Trinidad and Tobago':'ترينيداد وتوباغو',Uganda:'أوغندا',
'KwaZulu-Natal':'كوازولو ناتال',Limpopo:'ليمبوبو',Gauteng:'غاوتنغ',Mpumalanga:'مبومالانغا','North West':'الشمال الغربي'};
const TOWN={Adjuntas:'أدخونتاس',Content:'كونتنت','Cotuí':'كوتوي',Pedernales:'بيديرناليس',Barahona:'باراهونا',Johannesburg:'جوهانسبرغ',Accra:'أكرا',Kinshasa:'كينشاسا',Nairobi:'نيروبي',Gaborone:'غابورون',Kingston:'كينغستون',Dakar:'داكار','Addis Ababa':'أديس أبابا',Antananarivo:'أنتاناناريفو',Abuja:'أبوجا',Lusaka:'لوساكا',Windhoek:'ويندهوك',Harare:'هراري',Kigali:'كيغالي',Abidjan:'أبيدجان',Conakry:'كوناكري',Rabat:'الرباط',Algiers:'الجزائر العاصمة',Cairo:'القاهرة',Maputo:'مابوتو',Luanda:'لواندا',
'Richards Bay':'ريتشاردز باي',Phalaborwa:'فالابوروا',Krugersdorp:'كروغرسدورب',eMalahleni:'إيمالاهليني',Rustenburg:'روستنبرغ',Nkroful:'نكروفول',Kenyasi:'كينياسي',Keta:'كيتا',Tarkwa:'تاركوا',Obuasi:'أوبواسي',
'Saint Ann':'سانت آن',Nioumachioi:'نيوماشيوا','Saint-Laurent-du-Maroni':'سان لوران دو ماروني','Saint Andrew':'سانت أندرو',Karonga:'كارونغا','Moyamba District':'مقاطعة مويامبا',Guaico:'غوايكو',Kasese:'كاسيسي',Yekepa:'ييكيبا',Linden:'ليندن'};
const TOPIC={Trust:'الثقة',Land:'الأرض',Water:'الماء',Knowledge:'المعرفة','Local wealth':'الثروة المحلية'};
const SPOKE={'Listen first':'استمع أولًا','Pioneer grasses':'أعشاب رائدة','Wetland filter':'مرشّح الأرض الرطبة','Local knowledge':'المعرفة المحلية','Local processing':'المعالجة المحلية'};
const DUTY={'Meet people and listen':'لقاء الناس والاستماع إليهم','Run a village or neighbourhood meeting':'إدارة اجتماع في قرية أو حي','Write the consent note':'كتابة مذكرة الموافقة','Meet fishers and shellfish gatherers':'لقاء الصيادين وجامعي المحار',
'Collect native seed':'جمع البذور الأصلية','Start a nursery':'إنشاء مشتل','Plant and look after a site':'الغرس والعناية بموقع','Protect dunes and river banks':'حماية الكثبان وضفاف الأنهار',
'Walk and map a stream':'السير على طول جدول ماء ورسم خريطته','Test the water':'فحص الماء','Look after a wetland':'العناية بأرض رطبة','Follow the water to the sea':'تتبّع الماء حتى البحر',
'Record what elders agree to share':'تدوين ما يوافق كبار السن على مشاركته','Teach the lessons':'تقديم الدروس','Take photos from the same point each season':'التقاط صور من النقطة نفسها كل موسم','Map mangroves and beaches':'رسم خرائط لأشجار المانغروف والشواطئ',
'Help local firms read a tender':'مساعدة شركات محلية على قراءة مناقصة','Price a job':'تسعير عمل','Start or support a cooperative':'إنشاء تعاونية أو دعمها','Find work linked to the coast':'إيجاد عمل مرتبط بالساحل'};
const ROLE={Volunteer:'متطوع','Spoke leader':'قائد فرع','Co-leader':'قائد مشارك','Language checker':'مدقق اللغة','Co-facilitator':'ميسّر مشارك'};
const SHARE={'the five places, in English and Spanish':"الأماكن الخمسة، بالإنجليزية والإسبانية",'places in this country':'أماكن هذا البلد','places in the Caribbean and elsewhere in Africa':'أماكن الكاريبي وأماكن أخرى في أفريقيا'};
const LANGUAGE={Spanish:'الإسبانية',Arabic:'العربية',French:'الفرنسية',Portuguese:'البرتغالية',Swahili:'السواحيلية',isiZulu:'الزولو',Amharic:'الأمهرية',English:'الإنجليزية'};
const TEXT={...TOPIC,...SPOKE,...DUTY,
"See":"اطّلعوا على","the open tasks on the project board":"المهام المفتوحة على لوحة المشروع","and":"وعلى","the milestones to 2037":"المراحل حتى عام 2037",", on GitHub.":"، على GitHub (بالإنجليزية).",
'Open positions in the 21 hubs':'الأماكن المتاحة في المحاور الـ 21',
'Restoring land after mining':'استصلاح الأرض بعد التعدين','Vocational training':'التدريب المهني',Hubs:'المحاور',People:'الناس',Governance:'الحوكمة',
'Could this be you?':'هل يمكن أن تكون أنت؟',
'Volunteer to help people heal land after mining. Choose a place and a topic, then press the button.':'تطوّع لمساعدة الناس على شفاء الأرض بعد التعدين. اختر مكانًا وموضوعًا، ثم اضغط الزر.',
'1. Where?':'1. أين؟','Choose a place':'اختر مكانًا','2. Which topic?':'2. أي موضوع؟','Choose a topic':'اختر موضوعًا',
'Next, you choose how to send your request: a private form, or GitHub. Nothing is sent before that.':'بعد ذلك تختار كيف ترسل طلبك: نموذج خاص أو GitHub. لا يُرسل أي شيء قبل ذلك.',
'Choose a place and volunteer':'اختر مكانًا وتطوّع',
"You don't need a certificate or a diploma. You need to be 18 or over, to know the place or its people, and to have a little time. You can live anywhere in the country or region.":'لا تحتاج إلى شهادة أو دبلوم. يجب أن يكون عمرك 18 عامًا أو أكثر، وأن تعرف المكان أو أهله، وأن يكون لديك بعض الوقت. يمكنك أن تعيش في أي مكان في البلد أو المنطقة.',
'Would you like to lead a topic, co-lead a hub or check a language?':'هل تودّ قيادة موضوع، أو المشاركة في قيادة محور، أو تدقيق لغة؟','See all the roles, hub by hub':'اطّلع على كل الأدوار، محورًا محورًا',
'How it works':'كيف يعمل ذلك',
'Choose a place and a topic above, or find your hub below and click a task, a blank profile or a button. A window opens with two ways to send your request: the private form, or GitHub. A task or a volunteer profile asks for the role of volunteer in that topic.':'اختر مكانًا وموضوعًا أعلاه، أو ابحث عن محورك أدناه وانقر على مهمة أو ملف فارغ أو زر. تُفتح نافذة فيها طريقتان لإرسال طلبك: النموذج الخاص أو GitHub. النقر على مهمة أو على ملف متطوع يعني طلب دور متطوع في ذلك الموضوع.',
'Never used GitHub? Use the private form: your choice is already written in it. If you know GitHub, create an issue there. Everyone can see it, so leave out your phone number, address and email. To learn GitHub,':'لم تستخدم GitHub من قبل؟ استخدم النموذج الخاص: اختيارك مكتوب فيه مسبقًا. إذا كنت تعرف GitHub، فأنشئ فيه «issue»، أي طلبًا علنيًا. يمكن للجميع رؤيته، فلا تكتب رقم هاتفك ولا عنوانك ولا بريدك الإلكتروني. لتعلّم GitHub،','follow this guide':'اتبع هذا الدليل (بالإنجليزية)',
'I read your request, we talk, and I designate the roles. Your name then takes the place of a blank profile, if you agree.':'أقرأ طلبك، ونتحدث، ثم أحدد الأدوار. بعدها يحل اسمك محل ملف فارغ، إذا وافقت.',
'All the roles are voluntary for now, and nobody pays to join. The year shown is if I lead the hub; it can open earlier if someone else commits to leading it. You can volunteer today and help to prepare it. The':'كل الأدوار تطوعية حاليًا، ولا يدفع أحد مقابل الانضمام. السنة المذكورة هي إذا توليتُ أنا قيادة المحور، ويمكن افتتاحه قبل ذلك إذا التزم شخص آخر بقيادته. يمكنك التطوع اليوم والمساعدة في إعداده.','governance page':'صفحة الحوكمة','explains who decides what.':'تشرح من يقرر ماذا.',
'Choose your hub':'اختر محورك',
'Do you know one of the places planned for 2027? Choose it here, to volunteer there or to lead its topic:':'هل تعرف أحد الأماكن المخطط لها لعام 2027؟ اختره هنا، لتتطوع فيه أو لتقود موضوعه:',
'For another place, open the hub nearest to you:':'لمكان آخر، افتح المحور الأقرب إليك:',
'In Jamaica?':'هل أنت في جامايكا؟',
'Co-leaders':'القادة المشاركون','Co-leader':'قائد مشارك',Leader:'قائد',Volunteer:'متطوع',volunteer:'تطوّع','lead this topic':'قُد هذا الموضوع','Lead this topic':'قُد هذا الموضوع','all places are taken':'كل الأماكن مشغولة','All places are taken.':'كل الأماكن مشغولة.',
'Lead the hub with me: plan its sessions and support its spoke leaders.':'قُد المحور معي: التخطيط لجلساته ودعم قادة فروعه.',
"Lead the hub with me: plan its sessions and support its spoke leaders. One of the two co-leaders looks after the five places below, and speaks English and Spanish fluently.":"قُد المحور معي: التخطيط لجلساته ودعم قادة فروعه. يهتم أحد القائدين المشاركين بالأماكن الخمسة المذكورة أدناه، ويتحدث الإنجليزية والإسبانية بطلاقة.","Co-lead the five places":"شارك في قيادة الأماكن الخمسة","These five places are planned. No partner has joined there yet.":"هذه الأماكن الخمسة مخطط لها. لم ينضم إلينا أي شريك هناك بعد.","Why these five places? (PDF, in English and Spanish)":"لماذا هذه الأماكن الخمسة؟ (PDF، بالإنجليزية والإسبانية)",
'Lead the hub with me: plan its sessions and support its spoke leaders. The two co-leaders share the work: one for the places in this country, one for the places in the Caribbean and elsewhere in Africa.':'قُد المحور معي: التخطيط لجلساته ودعم قادة فروعه. يتقاسم القائدان المشاركان العمل: أحدهما لأماكن هذا البلد، والآخر لأماكن الكاريبي وأماكن أخرى في أفريقيا.',
'Co-lead this hub':'شارك في قيادة هذا المحور','Co-lead the places in this country':'شارك في قيادة أماكن هذا البلد','Co-lead the places in the Caribbean and elsewhere in Africa':'شارك في قيادة أماكن الكاريبي وأماكن أخرى في أفريقيا',
'Other tasks for the whole hub:':'مهام أخرى للمحور كله:','check a language':'تدقيق لغة','run sessions':'إدارة الجلسات',
'How would you like to ask?':'كيف تودّ إرسال طلبك؟','Your choice:':'اختيارك:',
'I have not used GitHub yet':'لم أستخدم GitHub بعد',
"Please use the form. It is private, and you don't need an account. Your choice is already in the message box: add your languages, your name and your email.":'يُرجى استخدام النموذج. إنه خاص ولا يحتاج إلى حساب. اختيارك موجود مسبقًا في خانة الرسالة: أضف لغاتك واسمك وبريدك الإلكتروني. الأسئلة بالإنجليزية، ويمكنك الإجابة بالعربية.','Use the form':'افتح النموذج',
'I know how to use GitHub':'أعرف استخدام GitHub',
'Create an issue to ask for this place. Your choice is already on its first line. Everyone can see an issue, so leave out your phone number, address and email.':'أنشئ «issue» لطلب هذا المكان. اختيارك موجود مسبقًا في السطر الأول. يمكن للجميع رؤيته، فلا تكتب رقم هاتفك ولا عنوانك ولا بريدك الإلكتروني. الأسئلة بالإنجليزية، ويمكنك الإجابة بالعربية.','Create an issue':'أنشئ issue',
'Contribute to the project too: fork it':'ساهم في المشروع أيضًا: أنشئ نسختك (fork)',
'An issue is enough to ask for a place. To correct a text, check a language or improve a page, work in your own copy, called a fork:':'يكفي issue واحد لطلب مكان. لتصحيح نص أو تدقيق لغة أو تحسين صفحة، اعمل في نسختك الخاصة، وتُسمى «fork»:',
'Fork the project':'انسخ المشروع (fork)','. You get your own copy on GitHub.':'. تحصل على نسختك الخاصة على GitHub.',
'In your copy, open the file to change and click the pencil icon.':'في نسختك، افتح الملف الذي تريد تغييره وانقر على رمز القلم.',
'Make your change, click':'أجرِ تعديلك، ثم انقر على','Commit changes':'Commit changes','and write a short message.':'واكتب رسالة قصيرة.',
Click:'انقر على',Contribute:'Contribute',', then':'، ثم على','Open pull request':'Open pull request','. Say what you changed and why, and add the number of your issue if you have one.':'. اذكر ما غيّرته ولماذا، وأضف رقم الـ issue الخاص بك إن وُجد.',
'I read it and reply. Once it is accepted, your change is on the site.':'أقرأه وأرد عليك. وبعد قبوله يظهر تعديلك على الموقع.',
The:'يوضح','contributing guide':'دليل المساهمة','says which files to edit.':'(بالإنجليزية) الملفات التي يمكن تعديلها.',
'A personal project by Linda Angulo Lopez. The views here are my own, not those of my employer.':'مشروع شخصي لليندا أنغولو لوبيز. الآراء الواردة هنا آرائي الخاصة، لا آراء جهة عملي.',
References:'المراجع','Privacy note':'ملاحظة الخصوصية','Terms of use':'شروط الاستخدام','· Contact me on':'· تواصل معي عبر',LinkedIn:'LinkedIn','or through':'أو عبر','the contact form':'نموذج التواصل','↑ Top':'↑ إلى الأعلى'};
const ATTR={'Volunteer to co-lead a hub, lead a topic or lend a hand in mine rehabilitation, in 21 hubs across Africa and the Caribbean.':'تطوّع للمشاركة في قيادة محور أو لقيادة موضوع أو للمساعدة في إعادة تأهيل المناجم، في 21 محورًا في أفريقيا ومنطقة الكاريبي.',
Main:'الرئيسية',Close:'إغلاق','Back to the top':'العودة إلى الأعلى','Places planned for 2027':'الأماكن المخطط لها لعام 2027','The 21 hubs':'المحاور الـ 21'};
const SAY={open:(n,h)=>`الأماكن المتاحة: ${n}، في ${h} محورًا.`,opens:(y,n)=>`يُفتتح في ${y} · الأماكن المتاحة: ${n}`,leader:n=>`قائدة المحاور الـ ${n} كلها. سأعمل معك، أيًّا كان المحور الذي تختاره.`,
near:(y,h)=>`مخطط لها لعام ${y}، مع محور ${h}. يمكنك التطوع الآن.`,places:y=>`أماكن عام ${y}:`,checker:(l,y)=>`مساهم لغوي: ${l}. يُفتتح هذا المحور في ${y}، ويمكننا أن نبدأ التعاون الآن.`,
more:'، والمزيد',avatar:'الصورة الرمزية:',place:'المكان: ',volunteer:'تطوّع',training:'تدريب مجاني لهذا المحور',notYet:' (غير متاح بالعربية بعد)',languages:'. لغاتي: ',oneTopic:'لهذا المكان موضوع واحد.',full:'كل أماكن المتطوعين هناك مشغولة. يُرجى اختيار مكان آخر أو موضوع آخر.'};
export default {lang:'ar',dir:'rtl',path:'ar/open-positions/',read:'اقرأ هذه الصفحة بالعربية',colon:':',comma:'، ',
note:'تُرجمت هذه الصفحة بالذكاء الاصطناعي ولم يراجعها بعد متحدث يتقن العربية. في حال وجود اختلاف، يُعتمد <a href="../../graduates/open/" hreflang="en">النص الإنجليزي</a>.',
links:[['governance/','governance/'],['vocational-training/','vocational-training/'],['privacy.html','privacy.html'],['terms.html','terms.html'],['','']],
COUNTRY,TOWN,TOPIC,SPOKE,DUTY,ROLE,SHARE,LANGUAGE,TEXT,ATTR,SAY};
