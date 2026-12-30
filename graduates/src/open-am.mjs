// The Amharic texts of the open positions page, am/open-positions/. See open-text.mjs.
const COUNTRY={'South Africa':'ደቡብ አፍሪካ',Ghana:'ጋና','Democratic Republic of the Congo':'ዴሞክራሲያዊ ሪፐብሊክ ኮንጎ',Kenya:'ኬንያ',Botswana:'ቦትስዋና',Jamaica:'ጃማይካ',Senegal:'ሴኔጋል',Ethiopia:'ኢትዮጵያ',Madagascar:'ማዳጋስካር',Nigeria:'ናይጄሪያ',Zambia:'ዛምቢያ',Namibia:'ናሚቢያ',Zimbabwe:'ዚምባብዌ',Rwanda:'ሩዋንዳ','Côte d’Ivoire':'ኮት ዲቯር',Guinea:'ጊኒ',Morocco:'ሞሮኮ',Algeria:'አልጄሪያ',Egypt:'ግብፅ',Mozambique:'ሞዛምቢክ',Angola:'አንጎላ',
'Haiti':'ሄይቲ','Suriname':'ሱሪናም','Grenada':'ግሬናዳ','Martinique':'ማርቲኒክ','Saint Lucia':'ሴንት ሉሲያ','Puerto Rico':"ፖርቶ ሪኮ",'Dominican Republic':"ዶሚኒካን ሪፐብሊክ",Barbados:'ባርቤዶስ',Comoros:'ኮሞሮስ','French Guiana':'የፈረንሳይ ጉያና',Guyana:'ጉያና',Liberia:'ላይቤሪያ',Malawi:'ማላዊ','Sierra Leone':'ሴራሊዮን','Trinidad and Tobago':'ትሪኒዳድና ቶቤጎ',Uganda:'ኡጋንዳ',
'KwaZulu-Natal':'ክዋዙሉ-ናታል',Limpopo:'ሊምፖፖ',Gauteng:'ጋውቴንግ',Mpumalanga:'ምፑማላንጋ','North West':'ሰሜን ምዕራብ'};
const TOWN={'Cape Coast':'ኬፕ ኮስት','Mossel Bay':'ሞሰል ቤይ','Nain':'ናይን','Kirkvine':'ከርክቫይን','Ewarton':'ኢዋርተን','Lydford':'ሊድፎርድ','Mocho':'ሞቾ','Speightstown':'ስፔትስታውን','Paillant':'ፓያን','Taluen':'ታሉወን','Nieuw Aurora':'ኒው ኦሮራ','Chalky Mount':'ቾኪ ማውንት','Bull Bay':'ቡል ቤይ','Petit Carenage':'ፕቲ ካሬናዥ','Le Robert':'ለ ሮበር','Folkestone':'ፎክስተን','Praslin':'ፕራላን',Adjuntas:'አድሁንታስ',Content:'ኮንተንት','Cotuí':'ኮቱዪ',Pedernales:'ፔዴርናሌስ',Barahona:'ባራኦና',Johannesburg:'ጆሃንስበርግ',Accra:'አክራ',Kinshasa:'ኪንሻሳ',Nairobi:'ናይሮቢ',Gaborone:'ጋቦሮኔ',Kingston:'ኪንግስተን',Dakar:'ዳካር','Addis Ababa':'አዲስ አበባ',Antananarivo:'አንታናናሪቮ',Abuja:'አቡጃ',Lusaka:'ሉሳካ',Windhoek:'ዊንድሁክ',Harare:'ሐራሬ',Kigali:'ኪጋሊ',Abidjan:'አቢጃን',Conakry:'ኮናክሪ',Rabat:'ራባት',Algiers:'አልጀርስ',Cairo:'ካይሮ',Maputo:'ማፑቶ',Luanda:'ሉዋንዳ',
'Richards Bay':'ሪቻርድስ ቤይ',Phalaborwa:'ፋላቦርዋ',Krugersdorp:'ክሩገርስዶርፕ',eMalahleni:'ኢማላህሌኒ',Rustenburg:'ሩስተንበርግ',Nkroful:'ንክሮፉል',Kenyasi:'ኬንያሲ',Keta:'ኬታ',Tarkwa:'ታርክዋ',Obuasi:'ኦቡዋሲ',
'Saint Ann':'ሴንት አን',Nioumachioi:'ኒዩማሺዋ','Saint-Laurent-du-Maroni':'ሳን-ሎራን-ዱ-ማሮኒ','Saint Andrew':'ሴንት አንድሩ',Karonga:'ካሮንጋ','Moyamba District':'የሞያምባ አውራጃ',Guaico:'ጓይኮ',Kasese:'ካሴሴ',Yekepa:'ዬኬፓ',Linden:'ሊንደን'};
const TOPIC={Trust:'እምነት',Land:'መሬት',Water:'ውሃ',Knowledge:'ዕውቀት','Local wealth':'የአካባቢ ሀብት'};
const SPOKE={'Listen first':'መጀመሪያ ያዳምጡ','Pioneer grasses':'ቀዳሚ ሣሮች','Wetland filter':'የረግረግ ማጣሪያ','Local knowledge':'የአካባቢ ዕውቀት','Local processing':'የአካባቢ ማቀነባበሪያ'};
const DUTY={'Meet people and listen':'ከሰዎች ጋር መገናኘትና ማዳመጥ','Run a village or neighbourhood meeting':'የመንደር ወይም የሰፈር ስብሰባ መምራት','Write the consent note':'የፈቃድ ማስታወሻ መጻፍ','Meet fishers and shellfish gatherers':'ከዓሣ አጥማጆችና ከዛጎል ዓሣ ሰብሳቢዎች ጋር መገናኘት',
'Collect native seed':'አገር በቀል ዘር መሰብሰብ','Start a nursery':'የችግኝ ጣቢያ መጀመር','Plant and look after a site':'መትከልና ቦታውን መንከባከብ','Protect dunes and river banks':'የአሸዋ ክምሮችንና የወንዝ ዳርቻዎችን መጠበቅ',
'Walk and map a stream':'በጅረት ዳር መጓዝና ካርታውን መሥራት','Test the water':'ውሃውን መመርመር','Look after a wetland':'ረግረግ መሬትን መንከባከብ','Follow the water to the sea':'ውሃውን እስከ ባሕር መከተል',
'Record what elders agree to share':'ሽማግሌዎች ለማካፈል የፈቀዱትን መመዝገብ','Teach the lessons':'ትምህርቶቹን ማስተማር','Take photos from the same point each season':'በየወቅቱ ከአንድ ቦታ ፎቶ ማንሳት','Map mangroves and beaches':'የማንግሮቭ ደኖችንና የባሕር ዳርቻዎችን ካርታ መሥራት',
'Help local firms read a tender':'የአካባቢ ድርጅቶች ጨረታ እንዲያነቡ መርዳት','Price a job':'የሥራ ዋጋ መተመን','Start or support a cooperative':'የኅብረት ሥራ ማኅበር መጀመር ወይም መደገፍ','Find work linked to the coast':'ከባሕር ዳርቻ ጋር የተያያዘ ሥራ ማግኘት'};
const ROLE={Volunteer:'በጎ ፈቃደኛ','Spoke leader':'የቅርንጫፍ መሪ','Co-leader':'ተባባሪ መሪ','Language checker':'የቋንቋ መርማሪ','Co-facilitator':'ተባባሪ አመቻች'};
const SHARE={'the five places, in English and Spanish':"አምስቱ ቦታዎች፣ በእንግሊዝኛና በስፓኒሽ",'places in this country':'የዚህ አገር ቦታዎች','places in the Caribbean and elsewhere in Africa':'በካሪቢያንና በሌሎች የአፍሪካ አገሮች ያሉ ቦታዎች'};
const LANGUAGE={Spanish:'ስፓኒሽ',Arabic:'አረብኛ',French:'ፈረንሳይኛ',Portuguese:'ፖርቱጋልኛ',Swahili:'ስዋሂሊ',isiZulu:'ዙሉ',Amharic:'አማርኛ',English:'እንግሊዝኛ'};
const TEXT={...TOPIC,...SPOKE,...DUTY,
"See":"","the open tasks on the project board":"ክፍት ሥራዎችን በፕሮጀክቱ ሰሌዳ ላይ","and":"እና","the milestones to 2037":"እስከ 2037 ያሉትን ዋና ዋና ምዕራፎች",", on GitHub.":" በGitHub ላይ ይመልከቱ (በእንግሊዝኛ)።",
'Open positions in the 21 hubs':'በ21 ማዕከላት ክፍት ቦታዎች',
'Restoring land after mining':'ከማዕድን ቁፋሮ በኋላ መሬትን መመለስ','Vocational training':'የሙያ ሥልጠና',Hubs:'ማዕከላት',People:'ሰዎች',Governance:'አስተዳደር',
'Could this be you?':'ይህ እርስዎ ሊሆኑ ይችላሉ?',
'Volunteer to help people heal land after mining. Choose a place and a topic, then press the button.':'ከማዕድን ቁፋሮ በኋላ ሰዎች መሬትን እንዲፈውሱ ለመርዳት በጎ ፈቃደኛ ይሁኑ። ቦታና ርዕስ ይምረጡ፣ ከዚያም ቁልፉን ይጫኑ።',
'1. Where?':'1. የት?','Choose a place':'ቦታ ይምረጡ','2. Which topic?':'2. የትኛው ርዕስ?','Choose a topic':'ርዕስ ይምረጡ',
'Next, you choose how to send your request: a private form, or GitHub. Nothing is sent before that.':'ቀጥሎ ጥያቄዎን እንዴት እንደሚልኩ ይመርጣሉ፦ በግል ቅጽ ወይም በGitHub። ከዚያ በፊት ምንም አይላክም።',
'Choose a place and volunteer':'ቦታ ይምረጡና በጎ ፈቃደኛ ይሁኑ',
"You don't need a certificate or a diploma. You need to be 18 or over, to know the place or its people, and to have a little time. You can live anywhere in the country or region.":'የምስክር ወረቀት ወይም ዲፕሎማ አያስፈልግዎትም። ዕድሜዎ 18 ወይም ከዚያ በላይ መሆን፣ ቦታውን ወይም ሰዎቹን ማወቅና ጥቂት ጊዜ ማግኘት ያስፈልግዎታል። በአገሩ ወይም በአካባቢው የትም ቦታ መኖር ይችላሉ።',
'Would you like to lead a topic, co-lead a hub or check a language?':'ርዕስ መምራት፣ ማዕከል በጋራ መምራት ወይም ቋንቋ መመርመር ይፈልጋሉ?','See all the roles, hub by hub':'ሁሉንም ኃላፊነቶች በየማዕከሉ ይመልከቱ',
'How it works':'እንዴት እንደሚሠራ',
'Choose a place and a topic above, or find your hub below and click a task, a blank profile or a button. A window opens with two ways to send your request: the private form, or GitHub. A task or a volunteer profile asks for the role of volunteer in that topic.':'ከላይ ቦታና ርዕስ ይምረጡ፣ ወይም ከታች ማዕከልዎን ያግኙና ተግባር፣ ባዶ መገለጫ ወይም ቁልፍ ይጫኑ። ጥያቄዎን ለመላክ ሁለት መንገዶች ያሉት መስኮት ይከፈታል፦ የግል ቅጹ ወይም GitHub። ተግባር ወይም የበጎ ፈቃደኛ መገለጫ ሲጫኑ በዚያ ርዕስ የበጎ ፈቃደኛ ኃላፊነት ይጠይቃሉ።',
'Never used GitHub? Use the private form: your choice is already written in it. If you know GitHub, create an issue there. Everyone can see it, so leave out your phone number, address and email. To learn GitHub,':'GitHubን ተጠቅመው አያውቁም? የግል ቅጹን ይጠቀሙ፦ ምርጫዎ አስቀድሞ ተጽፎበታል። GitHubን የሚያውቁ ከሆነ እዚያ «issue» ይክፈቱ፣ ይህም ይፋዊ ጥያቄ ነው። ሁሉም ሰው ሊያየው ስለሚችል ስልክ ቁጥርዎን፣ አድራሻዎንና ኢሜይልዎን አይጻፉ። GitHubን ለመማር','follow this guide':'ይህን መመሪያ ይከተሉ (በእንግሊዝኛ)',
'I read your request, we talk, and I designate the roles. Your name then takes the place of a blank profile, if you agree.':'ጥያቄዎን አነባለሁ፣ እንነጋገራለን፣ ከዚያም ኃላፊነቶቹን እሰጣለሁ። ከተስማሙ ስምዎ በባዶው መገለጫ ቦታ ይገባል።',
'All the roles are voluntary for now, and nobody pays to join. The year shown is if I lead the hub; it can open earlier if someone else commits to leading it. You can volunteer today and help to prepare it. The':'ለጊዜው ሁሉም ኃላፊነቶች የበጎ ፈቃድ ናቸው፣ ለመቀላቀልም ማንም አይከፍልም። የሚታየው ዓመት ማዕከሉን እኔ የምመራ ከሆነ ነው፤ ሌላ ሰው ለመምራት ቃል ከገባ ቀደም ብሎ ሊከፈት ይችላል። ዛሬውኑ በጎ ፈቃደኛ ሆነው ዝግጅቱን መርዳት ይችላሉ።','governance page':'የአስተዳደር ገጹ','explains who decides what.':'ማን ምን እንደሚወስን ያብራራል።',
'Choose your hub':'ማዕከልዎን ይምረጡ',
'Do you know one of the places planned for 2027? Choose it here, to volunteer there or to lead its topic:':'ለ2027 ከታቀዱት ቦታዎች አንዱን ያውቃሉ? እዚያ በጎ ፈቃደኛ ለመሆን ወይም ርዕሱን ለመምራት እዚህ ይምረጡት፦',
'For another place, open the hub nearest to you:':'ለሌላ ቦታ፣ ለእርስዎ ቅርብ የሆነውን ማዕከል ይክፈቱ፦',
'In Jamaica?':'ጃማይካ ውስጥ ነዎት?',
'Co-leaders':'ተባባሪ መሪዎች','Co-leader':'ተባባሪ መሪ',Leader:'መሪ',Volunteer:'በጎ ፈቃደኛ',volunteer:'በጎ ፈቃደኛ ይሁኑ','lead this topic':'ይህን ርዕስ ይምሩ','Lead this topic':'ይህን ርዕስ ይምሩ','all places are taken':'ሁሉም ቦታዎች ተይዘዋል','All places are taken.':'ሁሉም ቦታዎች ተይዘዋል።',
'Lead the hub with me: plan its sessions and support its spoke leaders.':'ማዕከሉን ከእኔ ጋር ይምሩ፦ ስብሰባዎቹን ያቅዱ፣ የቅርንጫፍ መሪዎቹንም ይደግፉ።',
"Lead the hub with me: plan its sessions and support its spoke leaders. One of the two co-leaders looks after five of the places, in Puerto Rico, Jamaica and the Dominican Republic, and speaks English and Spanish fluently.":"ማዕከሉን ከእኔ ጋር ይምሩ፦ ስብሰባዎቹን ያቅዱ፣ የቅርንጫፍ መሪዎቹንም ይደግፉ። ከሁለቱ ተባባሪ መሪዎች አንዱ በፖርቶ ሪኮ፣ በጃማይካና በዶሚኒካን ሪፐብሊክ ያሉ አምስት ቦታዎችን ይከታተላል፣ እንግሊዝኛና ስፓኒሽም አቀላጥፎ ይናገራል።","Co-lead the five places":"አምስቱን ቦታዎች በጋራ ይምሩ","Some of them are linked to places in Africa: Cape Coast, Conakry and Mossel Bay, in the list below, and Obuasi and Tarkwa, with the Accra hub.":"አንዳንዶቹ በአፍሪካ ካሉ ቦታዎች ጋር የተገናኙ ናቸው፦ ኬፕ ኮስት፣ ኮናክሪና ሞሰል ቤይ ከታች ባለው ዝርዝር ውስጥ፣ ኦቡዋሲና ታርክዋ ደግሞ ከአክራ ማዕከል ጋር።","This hub has 20 planned places, four for each topic. No partner has joined there yet.":"ይህ ማዕከል 20 የታቀዱ ቦታዎች አሉት፣ ለእያንዳንዱ ርዕስ አራት። እስካሁን እዚያ የተቀላቀለ አጋር የለም።","See the map of the 20 places":"የ20ዎቹን ቦታዎች ካርታ ይመልከቱ (በእንግሊዝኛ)","Why these five places? (PDF, in English and Spanish)":"ለምን እነዚህ አምስት ቦታዎች? (PDF፣ በእንግሊዝኛና በስፓኒሽ)",
'Lead the hub with me: plan its sessions and support its spoke leaders. The two co-leaders share the work: one for the places in this country, one for the places in the Caribbean and elsewhere in Africa.':'ማዕከሉን ከእኔ ጋር ይምሩ፦ ስብሰባዎቹን ያቅዱ፣ የቅርንጫፍ መሪዎቹንም ይደግፉ። ሁለቱ ተባባሪ መሪዎች ሥራውን ይከፋፈላሉ፦ አንዱ ለዚህ አገር ቦታዎች፣ ሌላው በካሪቢያንና በሌሎች የአፍሪካ አገሮች ላሉ ቦታዎች።',
'Co-lead this hub':'ይህን ማዕከል በጋራ ይምሩ','Co-lead the places in this country':'የዚህን አገር ቦታዎች በጋራ ይምሩ','Co-lead the places in the Caribbean and elsewhere in Africa':'በካሪቢያንና በሌሎች የአፍሪካ አገሮች ያሉ ቦታዎችን በጋራ ይምሩ',
'Other tasks for the whole hub:':'ለመላው ማዕከል ሌሎች ተግባራት፦','check a language':'ቋንቋ ይመርምሩ','run sessions':'ስብሰባዎችን ያካሂዱ',
'How would you like to ask?':'ጥያቄዎን እንዴት መላክ ይፈልጋሉ?','Your choice:':'ምርጫዎ፦',
'I have not used GitHub yet':'GitHubን ገና አልተጠቀምኩም',
"Please use the form. It is private, and you don't need an account. Your choice is already in the message box: add your languages, your name and your email.":'እባክዎ ቅጹን ይጠቀሙ። የግል ነው፣ መለያም አያስፈልግዎትም። ምርጫዎ አስቀድሞ በመልእክት ሳጥኑ ውስጥ አለ፦ ቋንቋዎችዎን፣ ስምዎንና ኢሜይልዎን ይጨምሩ። ጥያቄዎቹ በእንግሊዝኛ ናቸው፣ ግን በአማርኛ መመለስ ይችላሉ።','Use the form':'ቅጹን ይክፈቱ',
'I know how to use GitHub':'GitHubን መጠቀም እችላለሁ',
'Create an issue to ask for this place. Your choice is already on its first line. Everyone can see an issue, so leave out your phone number, address and email.':'ይህን ቦታ ለመጠየቅ «issue» ይክፈቱ። ምርጫዎ አስቀድሞ በመጀመሪያው መስመር ላይ አለ። ሁሉም ሰው ሊያየው ስለሚችል ስልክ ቁጥርዎን፣ አድራሻዎንና ኢሜይልዎን አይጻፉ። ጥያቄዎቹ በእንግሊዝኛ ናቸው፣ ግን በአማርኛ መመለስ ይችላሉ።','Create an issue':'issue ይክፈቱ',
'Contribute to the project too: fork it':'ለፕሮጀክቱም አስተዋጽዖ ያድርጉ፦ የራስዎን ቅጂ (fork) ይፍጠሩ',
'An issue is enough to ask for a place. To correct a text, check a language or improve a page, work in your own copy, called a fork:':'ቦታ ለመጠየቅ issue በቂ ነው። ጽሑፍ ለማረም፣ ቋንቋ ለመመርመር ወይም ገጽ ለማሻሻል «fork» በሚባለው በራስዎ ቅጂ ውስጥ ይሥሩ፦',
'Fork the project':'ፕሮጀክቱን fork ያድርጉ','. You get your own copy on GitHub.':'። በGitHub ላይ የራስዎን ቅጂ ያገኛሉ።',
'In your copy, open the file to change and click the pencil icon.':'በቅጂዎ ውስጥ የሚቀየረውን ፋይል ይክፈቱና የእርሳስ ምልክቱን ይጫኑ።',
'Make your change, click':'ለውጥዎን ያድርጉ፣ ከዚያም','Commit changes':'Commit changes','and write a short message.':'የሚለውን ይጫኑና አጭር መልእክት ይጻፉ።',
Click:'መጀመሪያ',Contribute:'Contribute',', then':' የሚለውን፣ ከዚያም','Open pull request':'Open pull request','. Say what you changed and why, and add the number of your issue if you have one.':' የሚለውን ይጫኑ። ምን እንደቀየሩና ለምን እንደሆነ ይግለጹ፣ issue ካለዎት ቁጥሩን ይጨምሩ።',
'I read it and reply. Once it is accepted, your change is on the site.':'አንብቤ እመልሳለሁ። ተቀባይነት ካገኘ በኋላ ለውጥዎ በድረ ገጹ ላይ ይታያል።',
The:'በእንግሊዝኛ የተጻፈው','contributing guide':'የአበርካቾች መመሪያ','says which files to edit.':'የትኞቹን ፋይሎች ማረም እንደሚቻል ያብራራል።',
'A personal project by Linda Angulo Lopez. The views here are my own, not those of my employer.':'የሊንዳ አንጉሎ ሎፔዝ የግል ፕሮጀክት። እዚህ ያሉት አመለካከቶች የእኔ ናቸው እንጂ የአሠሪዬ አይደሉም።',
References:'ዋቢ ምንጮች','Privacy note':'የግላዊነት ማስታወሻ','Terms of use':'የአጠቃቀም ውሎች','· Contact me on':'· ያግኙኝ፦',LinkedIn:'LinkedIn','or through':'ወይም','the contact form':'የመገናኛ ቅጹ','↑ Top':'↑ ወደ ላይ'};
const ATTR={'Volunteer to co-lead a hub, lead a topic or lend a hand in mine rehabilitation, in 21 hubs across Africa and the Caribbean.':'በአፍሪካና በካሪቢያን ባሉ 21 ማዕከላት ማዕከል በጋራ ለመምራት፣ ርዕስ ለመምራት ወይም በማዕድን ቦታዎች መልሶ ማቋቋም ለመርዳት በጎ ፈቃደኛ ይሁኑ።',
Main:'ዋና',Close:'ዝጋ','Back to the top':'ወደ ላይ ይመለሱ','Places planned for 2027':'ለ2027 የታቀዱ ቦታዎች','The 21 hubs':'21ዱ ማዕከላት'};
const SAY={open:(n,h)=>`በ${h} ማዕከላት ${n} ቦታዎች ክፍት ናቸው።`,opens:(y,n)=>`በ${y} ይከፈታል · ${n} ክፍት ቦታዎች`,leader:n=>`የሁሉም ${n} ማዕከላት መሪ። የትኛውንም ማዕከል ቢመርጡ ከእርስዎ ጋር እሠራለሁ።`,
near:(y,h)=>`ለ${y} ከ${h} ማዕከል ጋር ታቅዷል። አሁኑኑ በጎ ፈቃደኛ መሆን ይችላሉ።`,places:y=>`የ${y} ቦታዎች፦`,checker:(l,y)=>`የቋንቋ አስተዋጽዖ አድራጊ፦ ${l}። ይህ ማዕከል በ${y} ይከፈታል፣ አሁንም መተባበር መጀመር እንችላለን።`,
more:'፣ እና ሌሎችም',avatar:'ምስል፦',place:'ቦታ፦ ',volunteer:'በጎ ፈቃደኛ ይሁኑ',training:'የዚህ ማዕከል ነፃ ሥልጠና',notYet:' (ገና በአማርኛ የለም)',languages:'. ቋንቋዎቼ፦ ',oneTopic:'ይህ ቦታ አንድ ርዕስ አለው።',full:'እዚያ ያሉት የበጎ ፈቃደኛ ቦታዎች ሁሉ ተይዘዋል። እባክዎ ሌላ ቦታ ወይም ሌላ ርዕስ ይምረጡ።'};
export default {lang:'am',path:'am/open-positions/',read:'ይህን ገጽ በአማርኛ ያንብቡ',colon:'፦',comma:'፣ ',stop:'።',
note:'ይህ ገጽ በAI የተተረጎመ ሲሆን ገና አማርኛን አቀላጥፎ በሚናገር ሰው አልተፈተሸም። ልዩነት ካለ <a href="../../graduates/open/" hreflang="en">የእንግሊዝኛው ገጽ</a> ተቀባይነት አለው።',
links:[['governance/','governance/'],['vocational-training/','vocational-training/'],['privacy.html','privacy.html'],['terms.html','terms.html'],['','']],
COUNTRY,TOWN,TOPIC,SPOKE,DUTY,ROLE,SHARE,LANGUAGE,TEXT,ATTR,SAY};
