"""Build the Terms of use pages (8 languages), add the SIREN to the privacy pages,
and give every page the same footer line: privacy note, terms of use, contact.

Run from the site root: python3 i18n/terms_build.py
"""
import os, re, glob, unicodedata

LI = "https://www.linkedin.com/in/lindangulopez"
FORM = "https://arcg.is/ej8ba1"
README = "https://github.com/lindangulopez/what-nature-teaches#licence-and-metadata"
SIREN = "SIREN 511 680 068"
LANGS = ["en", "fr", "es", "pt", "sw", "zu", "ar", "am"]
PRIV = {"en": "privacy.html", "fr": "fr/confidentialite.html"}
TERMS = {"en": "terms.html", "fr": "fr/conditions.html"}
for l in ["es", "pt", "sw", "zu", "ar", "am"]:
    PRIV[l] = f"{l}/privacy.html"; TERMS[l] = f"{l}/terms.html"

REFS = {"en": "References", "fr": "Références", "es": "Referencias", "pt": "Referências", "sw": "Marejeleo", "zu": "Imithombo", "ar": "المراجع", "am": "ዋቢ ምንጮች"}

# footer line: references, privacy, terms, "contact" sentence with {li} and {form} links
FOOT = {
    "en": ("Privacy note", "Terms of use", "Contact me on {li} or through {form}.", "LinkedIn", "the contact form"),
    "fr": ("Note de confidentialité", "Conditions d'utilisation", "Me contacter sur {li} ou via {form}.", "LinkedIn", "le formulaire de contact"),
    "es": ("Nota de privacidad", "Condiciones de uso", "Contacte conmigo en {li} o a través {form}.", "LinkedIn", "del formulario de contacto"),
    "pt": ("Nota de privacidade", "Termos de utilização", "Contacte-me no {li} ou através {form}.", "LinkedIn", "do formulário de contacto"),
    "sw": ("Taarifa ya faragha", "Masharti ya matumizi", "Wasiliana nami kupitia {li} au {form}.", "LinkedIn", "fomu ya mawasiliano"),
    "zu": ("Isaziso sobumfihlo", "Imigomo yokusebenzisa", "Xhumana nami ku-{li} noma {form}.", "LinkedIn", "ngefomu lokuxhumana"),
    "ar": ("ملاحظة الخصوصية", "شروط الاستخدام", "تواصل معي عبر {li} أو عبر {form}.", "LinkedIn", "نموذج التواصل"),
    "am": ("የግላዊነት ማስታወሻ", "የአጠቃቀም ውሎች", "በ{li} ወይም በ{form} ያግኙኝ።", "LinkedIn", "የመገናኛ ቅጹ"),
}

# Terms of use: title, intro, then (heading, paragraph) pairs. {li} {form} {priv} {readme} are links.
T = {}
T["en"] = ("Terms of use", "These terms apply when you use this site, the Ground Truth game and the Tender Desk app.", [
 ("Who runs this site", f"Linda Angulo Lopez, Fontainebleau, France ({SIREN}). This is a personal project, not run by my employer."),
 ("Free tools, as they are", "The game and Tender Desk are free and come as they are, with no guarantee. Tender Desk helps you check a bid: it does not give legal advice, and the buyer's own documents and notices always come first. The example tenders are invented."),
 ("Reusing the content", "Texts, maps and the game board are under CC BY 4.0: reuse them with credit to Linda Angulo Lopez and a link to this site. The code is under the MIT licence. Videos, captions and the narration voice are not: you may link to them, but ask before you copy, edit or publish them elsewhere, and never use the voice to train or clone a voice. Photos and data by other people keep their own licences, listed {readme}."),
 ("Translations", "The Portuguese, Swahili, isiZulu, Arabic and Amharic pages were translated with AI and have not yet been checked by a fluent speaker. The Spanish pages were translated with AI too, and I still have to check them. If two versions differ, the English page applies."),
 ("Comments and forms", "Comments are moderated before they go on the site, and published only if you ask. I may decline comments that are abusive, off topic or advertising. How your details are used is in the {priv}."),
 ("Links to other sites", "This site links to sites I do not run. I am not responsible for their content."),
 ("Contact", "Write to me on {li} or through {form}."),
 ("Law", "French law applies to these terms."),
], "Last updated: 30 December 2026.", "in the README on GitHub", "privacy note", "the contact form")
T["fr"] = ("Conditions d'utilisation", "Ces conditions s'appliquent lorsque vous utilisez ce site, le jeu Ground Truth et l'application Tender Desk.", [
 ("Qui gère ce site", f"Linda Angulo Lopez, Fontainebleau, France ({SIREN}). Il s'agit d'un projet personnel, qui n'est pas géré par mon employeur."),
 ("Des outils gratuits, tels quels", "Le jeu et Tender Desk sont gratuits et fournis tels quels, sans garantie. Tender Desk aide à vérifier une offre : il ne donne pas de conseil juridique, et les documents et avis de l'acheteur priment toujours. Les appels d'offres d'exemple sont fictifs."),
 ("Réutiliser le contenu", "Les textes, les cartes et le plateau du jeu sont sous licence CC BY 4.0 : réutilisez-les en citant Linda Angulo Lopez, avec un lien vers ce site. Le code est sous licence MIT. Ce n'est pas le cas des vidéos, des sous-titres et de la voix de la narration : vous pouvez y faire un lien, mais demandez avant de les copier, de les modifier ou de les publier ailleurs, et n'utilisez jamais la voix pour entraîner ou cloner une voix. Les photos et les données d'autres personnes gardent leur propre licence, indiquée {readme}."),
 ("Traductions", "Les pages en portugais, swahili, isiZulu, arabe et amharique ont été traduites avec l'IA et n'ont pas encore été vérifiées par une personne qui parle couramment ces langues. Les pages en espagnol ont aussi été traduites avec l'IA, et je dois encore les vérifier. Si deux versions diffèrent, la page en anglais s'applique."),
 ("Commentaires et formulaires", "Les commentaires sont modérés avant d'être mis en ligne, et publiés seulement si vous le demandez. Je peux refuser les commentaires injurieux, hors sujet ou publicitaires. L'usage de vos données est décrit dans la {priv}."),
 ("Liens vers d'autres sites", "Ce site renvoie vers des sites que je ne gère pas. Je ne suis pas responsable de leur contenu."),
 ("Contact", "Écrivez-moi sur {li} ou via {form}."),
 ("Droit applicable", "Ces conditions sont soumises au droit français."),
], "Dernière mise à jour : 30 décembre 2026.", "dans le README sur GitHub", "note de confidentialité", "le formulaire de contact")
T["es"] = ("Condiciones de uso", "Estas condiciones se aplican cuando usa este sitio, el juego Ground Truth y la aplicación Tender Desk.", [
 ("Quién gestiona este sitio", f"Linda Angulo Lopez, Fontainebleau, Francia ({SIREN}). Es un proyecto personal, que no gestiona la entidad para la que trabajo."),
 ("Herramientas gratuitas, tal como están", "El juego y Tender Desk son gratuitos y se ofrecen tal como están, sin garantía. Tender Desk ayuda a comprobar una oferta: no da asesoramiento jurídico, y los documentos y avisos de la entidad contratante siempre prevalecen. Las licitaciones de ejemplo son inventadas."),
 ("Reutilizar el contenido", "Los textos, los mapas y el tablero del juego están bajo licencia CC BY 4.0: reutilícelos citando a Linda Angulo Lopez y con un enlace a este sitio. El código está bajo licencia MIT. Los vídeos, los subtítulos y la voz de la narración no lo están: puede enlazarlos, pero pregunte antes de copiarlos, editarlos o publicarlos en otro lugar, y nunca use la voz para entrenar o clonar una voz. Las fotos y los datos de otras personas conservan sus propias licencias, indicadas {readme}."),
 ("Traducciones", "Las páginas en portugués, suajili, isiZulu, árabe y amárico se tradujeron con IA y todavía no las ha revisado una persona con dominio de esos idiomas. Las páginas en español también se tradujeron con IA, y todavía tengo que revisarlas. Si dos versiones difieren, prevalece la página en inglés."),
 ("Comentarios y formularios", "Los comentarios se moderan antes de publicarse en el sitio, y solo se publican si usted lo pide. Puedo rechazar comentarios ofensivos, ajenos al tema o publicitarios. El uso que se hace de sus datos se explica en la {priv}."),
 ("Enlaces a otros sitios", "Este sitio enlaza a sitios que no gestiono. No soy responsable de su contenido."),
 ("Contacto", "Escríbame en {li} o a través {form}."),
 ("Ley aplicable", "Estas condiciones se rigen por la ley francesa."),
], "Última actualización: 30 de diciembre de 2026.", "en el README en GitHub", "nota de privacidad", "del formulario de contacto")
T["pt"] = ("Termos de utilização", "Estes termos aplicam-se quando utiliza este site, o jogo Ground Truth e a app Tender Desk.", [
 ("Quem gere este site", f"Linda Angulo Lopez, Fontainebleau, França ({SIREN}). Este é um projeto pessoal, não gerido pelo meu empregador."),
 ("Ferramentas gratuitas, tal como estão", "O jogo e o Tender Desk são gratuitos e fornecidos tal como estão, sem garantia. O Tender Desk ajuda a verificar uma proposta: não dá aconselhamento jurídico, e os documentos e avisos do comprador prevalecem sempre. Os concursos de exemplo são fictícios."),
 ("Reutilizar o conteúdo", "Os textos, os mapas e o tabuleiro do jogo estão sob CC BY 4.0: reutilize-os citando Linda Angulo Lopez, com uma ligação para este site. O código está sob a licença MIT. Os vídeos, as legendas e a voz da narração não: pode criar uma ligação para eles, mas peça antes de os copiar, editar ou publicar noutro lugar, e nunca use a voz para treinar ou clonar uma voz. As fotos e os dados de outras pessoas mantêm as suas próprias licenças, indicadas {readme}."),
 ("Traduções", "As páginas em português, suaíli, isiZulu, árabe e amárico foram traduzidas com IA e ainda não foram verificadas por um falante fluente. As páginas em espanhol também foram traduzidas com IA, e ainda tenho de as rever. Se duas versões forem diferentes, vale a página em inglês."),
 ("Comentários e formulários", "Os comentários são moderados antes de serem publicados no site, e só são publicados se o pedir. Posso recusar comentários ofensivos, fora do tema ou publicitários. A forma como os seus dados são usados está na {priv}."),
 ("Ligações para outros sites", "Este site tem ligações para sites que não giro. Não sou responsável pelo seu conteúdo."),
 ("Contacto", "Escreva-me no {li} ou através {form}."),
 ("Lei aplicável", "Estes termos regem-se pela lei francesa."),
], "Última atualização: 30 de dezembro de 2026.", "no README no GitHub", "nota de privacidade", "do formulário de contacto")
T["sw"] = ("Masharti ya matumizi", "Masharti haya yanatumika unapotumia tovuti hii, mchezo wa Ground Truth na programu ya Tender Desk.", [
 ("Nani anaendesha tovuti hii", f"Linda Angulo Lopez, Fontainebleau, Ufaransa ({SIREN}). Huu ni mradi binafsi, hauendeshwi na mwajiri wangu."),
 ("Zana za bure, kama zilivyo", "Mchezo na Tender Desk ni bure na vinatolewa kama vilivyo, bila dhamana. Tender Desk inakusaidia kukagua zabuni: haitoi ushauri wa kisheria, na nyaraka na matangazo ya mnunuzi hutangulia kila mara. Zabuni za mfano ni za kubuni."),
 ("Kutumia tena maudhui", "Maandishi, ramani na ubao wa mchezo yako chini ya CC BY 4.0: yatumie tena ukimtaja Linda Angulo Lopez na kuweka kiungo cha tovuti hii. Msimbo uko chini ya leseni ya MIT. Video, manukuu na sauti ya usimulizi hayako chini ya leseni hizo: unaweza kuweka kiungo kwake, lakini omba ruhusa kabla ya kunakili, kuhariri au kuchapisha mahali pengine, na usitumie kamwe sauti hiyo kufundisha au kuiga sauti. Picha na data za watu wengine zinabaki na leseni zao, zilizoorodheshwa {readme}."),
 ("Tafsiri", "Kurasa za Kireno, Kiswahili, isiZulu, Kiarabu na Kiamhari zilitafsiriwa kwa AI na bado hazijakaguliwa na mzungumzaji fasaha. Kurasa za Kihispania pia zilitafsiriwa kwa AI, na bado sijazikagua. Ikiwa matoleo mawili yanatofautiana, ukurasa wa Kiingereza ndio unaotumika."),
 ("Maoni na fomu", "Maoni hukaguliwa kabla ya kuwekwa kwenye tovuti, na huchapishwa tu ukiomba. Ninaweza kukataa maoni ya matusi, yasiyohusiana na mada au ya matangazo. Jinsi taarifa zako zinavyotumika iko kwenye {priv}."),
 ("Viungo vya tovuti nyingine", "Tovuti hii ina viungo vya tovuti ambazo siziendeshi. Sihusiki na maudhui yake."),
 ("Mawasiliano", "Niandikie kupitia {li} au {form}."),
 ("Sheria", "Sheria ya Ufaransa inatumika kwa masharti haya."),
], "Ilisasishwa mwisho: 30 Desemba 2026.", "kwenye README ya GitHub", "taarifa ya faragha", "fomu ya mawasiliano")
T["zu"] = ("Imigomo yokusebenzisa", "Le migomo isebenza uma usebenzisa le sayithi, umdlalo i-Ground Truth kanye ne-app i-Tender Desk.", [
 ("Ubani oqhuba le sayithi", f"ULinda Angulo Lopez, eFontainebleau, eFulansi ({SIREN}). Le yiphrojekthi yomuntu siqu, ayiqhutshwa umqashi wami."),
 ("Amathuluzi amahhala, njengoba enjalo", "Umdlalo ne-Tender Desk kumahhala futhi kunikezwa njengoba kunjalo, ngaphandle kwesiqinisekiso. I-Tender Desk ikusiza ukuhlola ithenda: ayinikezi iseluleko somthetho, futhi imibhalo nezaziso zomthengi kuhlala kuza kuqala. Amathenda ayizibonelo ayasungulwa."),
 ("Ukusebenzisa futhi okuqukethwe", "Imibhalo, amamephu nebhodi lomdlalo kungaphansi kwe-CC BY 4.0: kusebenzise futhi ubonga uLinda Angulo Lopez futhi ufake isixhumanisi sale sayithi. Ikhodi ingaphansi kwelayisensi ye-MIT. Amavidiyo, imibhalo engezansi nezwi lokulandisa akunjalo: ungafaka isixhumanisi kukho, kodwa cela ngaphambi kokukukopisha, ukukuhlela noma ukukushicilela kwenye indawo, futhi ungalokothi usebenzise izwi ukuqeqesha noma ukukopisha izwi. Izithombe nedatha yabanye abantu kugcina amalayisensi akho, abhalwe {readme}."),
 ("Ukuhumusha", "Amakhasi esiPutukezi, isiSwahili, isiZulu, isi-Arabhu nesi-Amharic ahunyushwe nge-AI futhi awakahlolwa umuntu okhuluma kahle lezo zilimi. Amakhasi eSpanishi nawo ahunyushwe nge-AI, futhi angikawahloli. Uma izinguqulo ezimbili zehlukile, kusebenza ikhasi lesiNgisi."),
 ("Imibono namafomu", "Imibono iyahlolwa ngaphambi kokuthi ifakwe kusayithi, futhi ishicilelwa kuphela uma ucela. Ngingenqaba imibono ehlambalazayo, engahambisani nesihloko noma ekhangisayo. Indlela imininingwane yakho esetshenziswa ngayo ichazwe {priv}."),
 ("Izixhumanisi zamanye amasayithi", "Le sayithi inezixhumanisi zamasayithi engingawaqhubi. Angibhekene nokuqukethwe kwawo."),
 ("Ukuxhumana", "Ngibhalele ku-{li} noma {form}."),
 ("Umthetho", "Umthetho waseFulansi usebenza kule migomo."),
], "Kugcine ukubuyekezwa: 30 Disemba 2026.", "ku-README ku-GitHub", "esazisweni sobumfihlo", "ngefomu lokuxhumana")
T["ar"] = ("شروط الاستخدام", "تنطبق هذه الشروط عند استخدامك هذا الموقع ولعبة Ground Truth وتطبيق Tender Desk.", [
 ("من يدير هذا الموقع", f"ليندا أنغولو لوبيز، فونتينبلو، فرنسا ({SIREN}). هذا مشروع شخصي لا تديره جهة عملي."),
 ("أدوات مجانية كما هي", "اللعبة وتطبيق Tender Desk مجانيان ويُقدَّمان كما هما، دون أي ضمان. يساعدك Tender Desk على مراجعة العرض، لكنه لا يقدم استشارة قانونية، وتبقى وثائق المشتري وإعلاناته هي المرجع دائمًا. المناقصات المستخدمة كأمثلة متخيَّلة."),
 ("إعادة استخدام المحتوى", "النصوص والخرائط ولوحة اللعبة مرخّصة بموجب CC BY 4.0: أعد استخدامها مع نسبتها إلى ليندا أنغولو لوبيز ووضع رابط لهذا الموقع. الشيفرة مرخّصة بموجب رخصة MIT. أما مقاطع الفيديو والترجمات المصاحبة وصوت السرد فليست كذلك: يمكنك وضع رابط إليها، لكن اطلب الإذن قبل نسخها أو تعديلها أو نشرها في مكان آخر، ولا تستخدم الصوت أبدًا لتدريب صوت أو استنساخه. تحتفظ الصور والبيانات التي أعدّها آخرون بتراخيصها الخاصة، المذكورة {readme}."),
 ("الترجمات", "تُرجمت الصفحات البرتغالية والسواحيلية والزولوية والعربية والأمهرية بالذكاء الاصطناعي ولم يراجعها بعد متحدث يتقن هذه اللغات. وتُرجمت الصفحات الإسبانية أيضًا بالذكاء الاصطناعي، ولم أراجعها بعد. في حال اختلاف نسختين، يُعتمد النص الإنجليزي."),
 ("التعليقات والنماذج", "تخضع التعليقات للمراجعة قبل نشرها على الموقع، ولا تُنشر إلا إذا طلبت ذلك. قد أرفض التعليقات المسيئة أو الخارجة عن الموضوع أو الإعلانية. طريقة استخدام بياناتك موضّحة في {priv}."),
 ("روابط إلى مواقع أخرى", "يحتوي هذا الموقع على روابط إلى مواقع لا أديرها، ولست مسؤولة عن محتواها."),
 ("التواصل", "راسلني عبر {li} أو عبر {form}."),
 ("القانون", "يسري القانون الفرنسي على هذه الشروط."),
], "آخر تحديث: 30 ديسمبر 2026.", "في ملف README على GitHub", "ملاحظة الخصوصية", "نموذج التواصل")
T["am"] = ("የአጠቃቀም ውሎች", "እነዚህ ውሎች ይህን ድረ ገጽ፣ Ground Truth ጨዋታን እና Tender Desk መተግበሪያን ሲጠቀሙ ተፈጻሚ ይሆናሉ።", [
 ("ይህን ድረ ገጽ የሚያስተዳድረው ማን ነው", f"ሊንዳ አንጉሎ ሎፔዝ፣ ፎንቴንብሎ፣ ፈረንሳይ ({SIREN})። ይህ የግል ፕሮጀክት ነው፣ በአሠሪዬ የሚመራ አይደለም።"),
 ("ነፃ መሣሪያዎች፣ እንዳሉ", "ጨዋታው እና Tender Desk ነፃ ናቸው፣ ያለ ምንም ዋስትና እንዳሉ ይቀርባሉ። Tender Desk ጨረታን ለመፈተሽ ይረዳዎታል፤ የሕግ ምክር አይሰጥም፣ የገዢው ሰነዶችና ማስታወቂያዎች ሁልጊዜ ቅድሚያ አላቸው። የምሳሌ ጨረታዎቹ ልብ ወለድ ናቸው።"),
 ("ይዘቱን እንደገና መጠቀም", "ጽሑፎቹ፣ ካርታዎቹ እና የጨዋታው ሰሌዳ በCC BY 4.0 ስር ናቸው፤ ሊንዳ አንጉሎ ሎፔዝን በመጥቀስ እና ወደዚህ ድረ ገጽ አገናኝ በማድረግ እንደገና ይጠቀሙባቸው። ኮዱ በMIT ፈቃድ ስር ነው። ቪዲዮዎቹ፣ የጽሑፍ ትርጉሞቹ እና የትረካው ድምፅ ግን አይደሉም፤ ወደእነሱ አገናኝ ማድረግ ይችላሉ፣ ነገር ግን ከመገልበጥ፣ ከማስተካከል ወይም ሌላ ቦታ ከማተም በፊት ይጠይቁ፣ ድምፁንም ድምፅ ለማሠልጠን ወይም ለመቅዳት በፍጹም አይጠቀሙበት። የሌሎች ሰዎች ፎቶዎችና መረጃዎች የራሳቸውን ፈቃድ ይዘው ይቆያሉ፣ {readme} ተዘርዝረዋል።"),
 ("ትርጉሞች", "የፖርቱጋልኛ፣ የስዋሂሊ፣ የኢሲዙሉ፣ የዓረብኛ እና የአማርኛ ገጾች በAI የተተረጎሙ ሲሆን ገና ቋንቋዎቹን አቀላጥፎ በሚናገር ሰው አልተፈተሹም። የስፓኒሽ ገጾችም በAI የተተረጎሙ ሲሆን እኔ ገና አልገመገምኳቸውም። ሁለት ቅጂዎች ቢለያዩ የእንግሊዝኛው ገጽ ተቀባይነት አለው።"),
 ("አስተያየቶችና ቅጾች", "አስተያየቶች በድረ ገጹ ላይ ከመውጣታቸው በፊት ይገመገማሉ፣ የሚታተሙትም እርስዎ ከጠየቁ ብቻ ነው። ስድብ ያለባቸውን፣ ከርዕሱ ውጪ የሆኑትን ወይም ማስታወቂያ የሆኑትን አስተያየቶች ልከለክል እችላለሁ። መረጃዎ እንዴት እንደሚያገለግል በ{priv} ውስጥ ተገልጿል።"),
 ("ወደ ሌሎች ድረ ገጾች የሚወስዱ አገናኞች", "ይህ ድረ ገጽ እኔ ወደማላስተዳድራቸው ድረ ገጾች አገናኞች አሉት። ለይዘታቸው ኃላፊነት የለብኝም።"),
 ("መገናኛ", "በ{li} ወይም በ{form} ይጻፉልኝ።"),
 ("ሕግ", "በእነዚህ ውሎች ላይ የፈረንሳይ ሕግ ተፈጻሚ ይሆናል።"),
], "ለመጨረሻ ጊዜ የተሻሻለው፦ 30 ዲሴምበር 2026።", "በGitHub ላይ ባለው README ውስጥ", "የግላዊነት ማስታወሻ", "የመገናኛ ቅጹ")

# SIREN in the privacy pages: (old, new) per language
PRIV_SIREN = {
    "pt": ("Linda Angulo Lopez, Fontainebleau, França, a título pessoal.", f"Linda Angulo Lopez, Fontainebleau, França ({SIREN})."),
    "sw": ("Linda Angulo Lopez, Fontainebleau, Ufaransa, kama mtu binafsi.", f"Linda Angulo Lopez, Fontainebleau, Ufaransa ({SIREN})."),
    "zu": ("ULinda Angulo Lopez, eFontainebleau, eFulansi, njengomuntu ngamunye.", f"ULinda Angulo Lopez, eFontainebleau, eFulansi ({SIREN})."),
    "ar": ("ليندا أنغولو لوبيز، فونتينبلو، فرنسا، بصفتها الشخصية.", f"ليندا أنغولو لوبيز، فونتينبلو، فرنسا ({SIREN})."),
    "am": ("ሊንዳ አንጉሎ ሎፔዝ፣ ፎንቴንብሎ፣ ፈረንሳይ፣ እንደ ግለሰብ።", f"ሊንዳ አንጉሎ ሎፔዝ፣ ፎንቴንብሎ፣ ፈረንሳይ ({SIREN})።"),
}

def slug(s, lang):
    if lang in ("ar", "am"):
        return re.sub(r"\s+", "-", s.strip())
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")

def lang_of(path):
    first = path.split("/")[0]
    return first if first in LANGS else "en"

def rel(frm, to):
    return os.path.relpath(to, os.path.dirname(frm) or ".").replace(os.sep, "/")

PERMA = {"en": "Permanent link", "fr": "Lien permanent", "es": "Enlace permanente", "pt": "Ligação permanente", "sw": "Kiungo cha kudumu",
         "zu": "Isixhumanisi esihlala njalo", "ar": "رابط دائم", "am": "ቋሚ አገናኝ"}

def build_terms(lang):
    src = PRIV[lang]; dst = TERMS[lang]
    t = open(src).read()
    title, intro, secs, updated, readme_txt, priv_txt, form_txt = T[lang]
    head, rest = t.split("<main>", 1)
    tail = rest.split("</main>", 1)[1]
    # privacy -> terms in alternates, language links, tr-note
    for l in LANGS:
        head = head.replace(PRIV[l], TERMS[l])
    old_title = re.search(r"<title>(.*?) · ", head).group(1)
    head = head.replace(f"<title>{old_title} · ", f"<title>{title} · ")
    pt_perm = PERMA[lang]
    links = {
        "li": f'<a href="{LI}">LinkedIn</a>',
        "form": f'<a href="{FORM}">{form_txt}</a>',
        "priv": f'<a href="{rel(dst, PRIV[lang])}">{priv_txt}</a>',
        "readme": f'<a href="{README}">{readme_txt}</a>',
    }
    body = [f"\n    <h1>{title}</h1>", f"    <p>{intro}</p>"]
    for h, p in secs:
        i = slug(h, lang)
        body.append(f'\n    <h2 id="{i}"><a class="headerlink" href="#{i}" title="{pt_perm}">¶</a>{h}</h2>')
        body.append("    <p>" + p.format(**links) + "</p>")
    body.append(f'\n    <p class="small">{updated}</p>\n  ')
    open(dst, "w").write(head + "<main>" + "\n".join(body) + "</main>" + tail)

def footer_line(path):
    lang = lang_of(path)
    priv, terms, contact, li, form = FOOT[lang]
    c = contact.format(li=f'<a href="{LI}">{li}</a>', form=f'<a href="{FORM}">{form}</a>')
    return (f'<p class="foot-links"><a href="{rel(path, "references")}/"' + (' hreflang="en"' if lang == 'fr' else '') + f'>{REFS[lang]}</a> · '
            f'<a href="{rel(path, PRIV[lang])}">{priv}</a> · '
            f'<a href="{rel(path, TERMS[lang])}">{terms}</a> · {c}</p>')

def fix_footer(path):
    t = open(path).read()
    m = re.search(r"<footer[^>]*>.*?</footer>", t, re.S)
    if not m:
        return False
    f = m.group(0)
    f = re.sub(r'\s*<p class="foot-links">.*?</p>', "", f, flags=re.S)
    # drop a footer paragraph that only holds the privacy link
    f = re.sub(r'\s*<p><a href="[^"]*(privacy|confidentialite)\.html">[^<]*</a></p>', "", f)
    line = footer_line(path)
    if f.startswith("<footer>"):
        f = f.replace("\n  </footer>", f"\n    {line}\n  </footer>").replace("</p></footer>", f"</p>\n    {line}\n  </footer>")
        if line not in f:
            f = f.replace("</footer>", f"  {line}\n  </footer>")
    else:  # Tender Desk: one-line footer of plain text
        f = f.replace("</footer>", f" {line}</footer>")
    open(path, "w").write(t[:m.start()] + f + t[m.end():])
    return True

if __name__ == "__main__":
    for l, (o, n) in PRIV_SIREN.items():
        p = PRIV[l]; t = open(p).read()
        if o in t:
            open(p, "w").write(t.replace(o, n))
    for l in LANGS:
        build_terms(l)
    pages = sorted(p[2:] for p in glob.glob("./**/*.html", recursive=True)
                   if not p.startswith(("./playbook/", "./requests/", "./.git/", "./references/")))
    done = [p for p in pages if fix_footer(p)]
    print(len(done), "footers of", len(pages), "pages; no footer:", [p for p in pages if p not in done])
