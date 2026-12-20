const lang=new URLSearchParams(location.search).get('lang')==='fi'?'fi':new URLSearchParams(location.search).get('lang')==='ne'?'ne':'en'
const fi=lang==='fi',en=lang==='en',select=document.querySelector('select')
select.value=lang;select.onchange=()=>location.search='?lang='+select.value
document.documentElement.lang=lang
const fallback=en?'':fi?'Tietoa ei löydy portfoliosta. Ota yhteyttä Sandeshiin.':'यो जानकारी पोर्टफोलियोमा छैन। सन्देशलाई सम्पर्क गर्नुहोस्।'
const viewLabel=en?'View work':fi?'Katso työ':'काम हेर्नुहोस्'
const ui=fi?`Työt|Kokemus|Tietoa|Yhteys ↗|✦ Kysy|Kuopio, Suomi|Tekoäly- ja ohjelmistokehittäjä|Rakennan tekoälyagentteja, tietoa hakevia RAG-järjestelmiä ja älykästä automaatiota. Yhdistän Pythonin, full-stack-kehityksen ja soveltavan tekoälytutkimuksen yritysten käytännön tarpeisiin.|Palvelut ↓|✦ Kysy minusta|01 / Palvelut|Näin autan yrityksiä|Somekampanjat ↗|Tutkimus|Lue opinnäytetyö ↗|02 / Ura|Työkokemus|03 / Tausta|Tietoa minusta|04 / Yhteys|Kasvatetaan yritystäsi|Kerro, missä asiakkaasi tarvitsevat apua tai mikä vie tiimiltäsi eniten aikaa.|Takaisin ylös ↑|✦ Kysy Sandeshista|Vastaukset perustuvat portfolioon. Mitä haluaisit tietää?|Mitä hän tekee nyt?|Kerro robotiikasta|Miten hän käytti RAG-tekniikkaa?|Kirjoita kysymys…`:`काम|अनुभव|परिचय|सम्पर्क ↗|✦ सोध्नुहोस्|कुओपियो, फिनल्यान्ड|एआई र सफ्टवेयर विकासकर्ता|म एआई एजेन्ट, स्रोतबाट जानकारी खोजेर जवाफ दिने RAG प्रणाली र बुद्धिमान स्वचालन बनाउँछु। पाइथन, फुल स्ट्याक विकास र एआई अनुसन्धानबाट व्यवसायका समस्या समाधान गर्छु।|सेवाहरू ↓|✦ मेरो बारेमा सोध्नुहोस्|०१ / व्यावसायिक सेवा|म व्यवसायलाई कसरी सघाउँछु|सामाजिक सञ्जाल अभियान ↗|अनुसन्धान|शोधपत्र पढ्नुहोस् ↗|०२ / करियर|कार्य अनुभव|०३ / पृष्ठभूमि|मेरो परिचय|०४ / सम्पर्क|तपाईंको व्यवसाय बढाऔँ|ग्राहक कहाँ अलमलिन्छन् वा टोलीको समय कुन काममा जान्छ, मलाई बताउनुहोस्।|माथि जानुहोस् ↑|✦ सन्देशको बारेमा सोध्नुहोस्|उत्तरहरू पोर्टफोलियोमा आधारित छन्। के जान्न चाहनुहुन्छ?|अहिले के काम गर्नुहुन्छ?|रोबोटिक्सको अनुभव बताउनुहोस्|RAG कसरी प्रयोग गर्नुभयो?|प्रश्न लेख्नुहोस्…`
const jobs=fi?`WordPress-kehittäjä ja verkkosuunnittelija|Uudistaa sivuja, lomakkeita ja uudelleenohjauksia sekä parantaa mobiilikäyttöä.
Digitaalisten alustojen ja markkinoinnin asiantuntija|Edisti Electric Sunsetin lipunmyyntiä somejulkaisuilla, verkkosivuilla ja kansainvälisillä kampanjoilla.
Data-analytiikan tutkimusharjoittelija|Toteutti TRON 1B -robotille ihmisten tunnistuksen ja etäisyyden arvioinnin YOLO11n-mallilla ja RealSense D435i -kameralla. Kolme ROS-solmua toimii Jetson Orin NX -laitteella. Rakensi myös Grafana-näkymät ja automaattiset palohälytykset sähköpostiin.
Tekoälyagenttien kehittäjä|Rakensi Microsoft Copilot Studiolla Savo Info Agentin, joka vastaa opiskelijoiden kysymyksiin kursseista ja palveluista.
Opinnäytetyön tekijä|Kehitti Figma-suunnitelmista WordPress-teemoja luovan järjestelmän. Python, LangChain, ChromaDB ja DeepSeek V3 tukevat 14 osiotyyppiä ja ACF-lohkoja.
Verkkokehityksen projektipäällikkö|Johti startup-alustan, hallintapaneelin, tapahtumatyökalujen ja Stripe-maksujen toteutusta.
WordPress-kehittäjä|Uudisti suomen- ja englanninkielisen sivuston TranslatePressin ja WPFormsin avulla.
Verkkoprojektipäällikkö|Koordinoi projektia ja suunnitteli verkkosivun ja hallintapaneelin rautalankamallit ja prototyypit.
WordPress-kehittäjä|Rakensi aurinkoenergiasivuston Elementorilla ja toteutti lomakkeet sekä Hostinger-ylläpidon.
Sisällöntuottaja|Suunnitteli kaupungin kampanjoita, tuotti visuaalista sisältöä ja hoiti sosiaalista mediaa.
WordPress-kehittäjä|Ylläpiti sivustoa ja yhdisti lomakkeet maksupalveluihin.
Verkkosuunnittelija|Suunnitteli logon, toteutti sivuston HTML-, CSS- ja JavaScript-koodilla ja hallinnoi verkkotunnusta ja palvelinta.
Graafinen suunnittelija|Suunnitteli visuaalisen ilmeen, somejulisteita, merkkejä ja markkinointimateriaaleja.
Johtava graafinen suunnittelija|Suunnitteli yrityksen palveluja ja töitä esittelevän verkkosivuston.
Vanhempi graafinen suunnittelija|Kehitti visuaalisia konsepteja ja yhtenäisti somekampanjoiden ilmettä.
Vanhempi graafinen suunnittelija|Suunnitteli kampanjoita ja infografiikkaa markkinointitiimin kanssa.
Graafinen suunnittelija|Suunnitteli asiakkaiden logoja, esitteitä ja verkkografiikkaa.`:`वर्डप्रेस विकासकर्ता र वेब डिजाइनर|वेबसाइटका पृष्ठ, फारम र रिडाइरेक्ट सुधार्दै मोबाइलमा प्रयोग सहज बनाउनुहुन्छ।
डिजिटल प्लेटफर्म र मार्केटिङ विशेषज्ञ|सामाजिक सञ्जाल, वेबसाइट र अन्तर्राष्ट्रिय अभियानमार्फत Electric Sunset को टिकट बिक्री प्रवर्द्धन गर्नुभयो।
डेटा विश्लेषण अनुसन्धान प्रशिक्षार्थी|TRON 1B रोबोटमा YOLO11n र RealSense D435i प्रयोग गरेर मानिस चिन्ने र दूरी नाप्ने प्रणाली बनाउनुभयो। तीन ROS नोड Jetson Orin NX मा चलाउनुभयो। Grafana ड्यासबोर्ड र आगलागीको स्वचालित इमेल सूचना बनाउनुभयो।
एआई एजेन्ट विकासकर्ता|Microsoft Copilot Studio मा विद्यार्थीलाई पाठ्यक्रम र सेवाबारे जानकारी दिने Savo Info Agent बनाउनुभयो।
स्नातक शोधकर्ता|Python, LangChain, ChromaDB र DeepSeek V3 बाट Figma डिजाइनलाई १४ प्रकारका खण्ड र ACF ब्लकसहित वर्डप्रेस थिममा बदल्ने प्रणाली बनाउनुभयो।
वेब विकास परियोजना प्रबन्धक|स्टार्टअप प्लेटफर्म, ड्यासबोर्ड, कार्यक्रम व्यवस्थापन र Stripe भुक्तानीको कामको नेतृत्व गर्नुभयो।
वर्डप्रेस विकासकर्ता|TranslatePress र WPForms प्रयोग गरेर फिनिस र अंग्रेजी भाषाको वेबसाइट सुधार्नुभयो।
वेब परियोजना प्रबन्धक|वेबसाइट र ड्यासबोर्डका नमुना बनाएर परियोजना समन्वय गर्नुभयो।
वर्डप्रेस विकासकर्ता|Elementor मा सौर्य ऊर्जाको वेबसाइट, सम्पर्क फारम र Hostinger होस्टिङ तयार गर्नुभयो।
सामग्री निर्माता|नगरका अभियानको योजना, दृश्य सामग्री र सामाजिक सञ्जाल व्यवस्थापन गर्नुभयो।
वर्डप्रेस विकासकर्ता|वेबसाइट मर्मत र फारममा भुक्तानी सेवा जोड्नुभयो।
वेब डिजाइनर|लोगो र HTML, CSS, JavaScript वेबसाइट बनाउनुभयो अनि डोमेन र होस्टिङ सम्हाल्नुभयो।
ग्राफिक डिजाइनर|ब्रान्ड पहिचान, पोस्टर, ब्याज र प्रचार सामग्री बनाउनुभयो।
प्रमुख ग्राफिक डिजाइनर|कम्पनीका सेवा र परियोजना देखाउने वेबसाइट डिजाइन गर्नुभयो।
वरिष्ठ ग्राफिक डिजाइनर|सामाजिक सञ्जाल अभियानमा एकरूप ब्रान्ड पहिचान बनाउनुभयो।
वरिष्ठ ग्राफिक डिजाइनर|मार्केटिङ टोलीसँग अभियान र इन्फोग्राफिक्स बनाउनुभयो।
ग्राफिक डिजाइनर|ग्राहकका लागि लोगो, ब्रोसर र वेब ग्राफिक्स बनाउनुभयो।`
function translatePage(){
if(en)return
const labels=ui.split('|').filter((_,i)=>![4,10,12,15,17,19].includes(i))
document.querySelectorAll('nav a:not(.brand),.hero small,.hero h3,.hero p,.hero .actions>*,h2,#research h3,#research a,footer p,footer a:last-child,.top b,#log>*').forEach((el,i)=>{el.firstChild.textContent=labels[i]})
$('input').placeholder=labels.at(-1)
const copy=(fi?'Vastaa ostajan kysymyksiin|Tekoälyavustaja auttaa vertailemaan tuotteita oppaiden ja ehtojen perusteella ja ohjaa tarvittaessa asiakaspalveluun.|Automatisoi rutiinit|Yhdistän suunnittelutyökalut ja yrityksen järjestelmät, jotta tiimi voi keskittyä tiedon kopioinnin sijaan tulosten tarkistamiseen.|Lisää yhteydenottoja|Suunnittelen mobiilisivuja, joilta asiakas pääsee helposti tarjouspyyntöön tai ajanvaraukseen.|Konenäkö käytäntöön|Rakennan laitteella toimivia prototyyppejä, jotka tunnistavat ihmisiä ja mittaavat etäisyyksiä.':'ग्राहकका प्रश्नको जवाफ|एआई सहायकले उत्पादनका विवरण र नीतिका आधारमा विकल्प तुलना गर्न र आवश्यक पर्दा टोलीसँग जोडिन सघाउँछ।|दोहोरिने काम स्वचालित बनाऔँ|डिजाइन र व्यावसायिक प्रणाली जोडेर विवरण सार्ने समय बचाउँछु।|ग्राहकको सोधपुछ बढाऔँ|मोबाइलबाटै मूल्य सोध्न वा भेटको समय लिन सहज हुने वेबसाइट बनाउँछु।|कम्प्युटर भिजन|उपकरणमै मानिस चिन्ने र दूरी नाप्ने प्रणालीका नमुना बनाउँछु।').split('|')
services.forEach((s,i)=>s.splice(0,2,...copy.slice(i*2,i*2+2)))
jobs.split('\n').forEach((line,i)=>{const r=roles[i];[r[1],r[4]]=line.split('|');r[2]=r[2].replace('Present',fi?'nykyhetki':'हाल').replace(/[A-Z][a-z]{2}\b/g,m=>String('Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ').indexOf(m)+1)+'.');r[3]=r[3].replace('Remote',fi?'etätyö':'रिमोट').replace('Finland',fi?'Suomi':'फिनल्यान्ड').replace('Germany',fi?'Saksa':'जर्मनी').replace('Netherlands',fi?'Alankomaat':'नेदरल्यान्ड्स').replace('Australia',fi?'Australia':'अस्ट्रेलिया').replace('Nepal',fi?'Nepal':'नेपाल')})
}
function localFacts(){
if(en)return
const lines=fi?`Profiili|Sandesh Neupane on Kuopiossa asuva Tekoäly- ja ohjelmistokehittäjä.
Koulutus|Tietotekniikan insinööri (AMK), Savonia 2023–2026. Tietojenkäsittely, Deep Boarding High School, Nepal 2019–2021.
Kielet|Nepali on äidinkieli, englanti työkieli ja suomi alkeistasolla.
Taidot|Python, FastAPI, LangChain, ChromaDB, OpenCV, ROS, Docker, JavaScript, WordPress, Figma ja Adobe Creative Suite.
Tutkimus|ICICA 2026 hyväksyi tutkimuksen ohjelmistosuunnittelun automatisoinnista tekoälyagenteilla ja RAG-menetelmällä. ICT4SD 2026 hyväksyi tutkimuksen ääniohjatusta INFOTRON-agentista.
Kurssit|Docker Foundations, Claude 101, Microsoft Copilot Studio, käyttöliittymäsuunnittelu ja tekoäly UX-suunnittelussa.
Yhteys|Sähköposti on sandeshneupane2055@gmail.com.
Nepsay Mart|Toteutti WooCommerce-kaupan ja somekampanjoita Australiassa.
Projektit|Robotiikka, Figma-muunnin ja Savo Info Agent.
Työkokemus|Graafista suunnittelua Nepalissa vuodesta 2021, verkkoprojekteja ja tekoälytutkimusta Suomessa.`:`परिचय|सन्देश न्यौपाने कुओपियो, फिनल्यान्डमा बस्ने एआई र सफ्टवेयर विकासकर्ता हुनुहुन्छ।
शिक्षा|साभोनियाबाट सूचना प्रविधिमा इन्जिनियरिङ स्नातक (२०२३–२०२६)। दीप बोर्डिङ हाई स्कुल, नेपालमा कम्प्युटर विज्ञान (२०१९–२०२१)।
भाषा|मातृभाषा नेपाली, कामकाजी अंग्रेजी र आधारभूत फिनिस।
सीप|Python, FastAPI, LangChain, ChromaDB, OpenCV, ROS, Docker, JavaScript, WordPress, Figma र Adobe Creative Suite।
अनुसन्धान|एआई एजेन्ट र RAG मार्फत सफ्टवेयर डिजाइन स्वचालित गर्ने शोध ICICA २०२६ मा र आवाजबाट चल्ने INFOTRON एजेन्टको शोध ICT4SD २०२६ मा स्वीकृत भयो।
तालिम|Docker Foundations, Claude 101, Microsoft Copilot Studio, UI/UX र UX डिजाइनमा एआई।
सम्पर्क|इमेल sandeshneupane2055@gmail.com
Nepsay Mart|अस्ट्रेलियामा WooCommerce पसल र सामाजिक सञ्जाल अभियान बनाउनुभयो।
परियोजना|रोबोटिक्स, Figma रूपान्तरण र Savo Info Agent।
अनुभव|सन् २०२१ देखि नेपालमा ग्राफिक डिजाइन, वेब परियोजना र फिनल्यान्डमा एआई अनुसन्धान।`
lines.split('\n').forEach((l,i)=>{[facts[i][0],facts[i][2]]=l.split('|')})
facts[14][0]=fi?'Yrityksen kasvu':'व्यवसाय वृद्धि'
facts[14][2]=$('.hero p').textContent
document.querySelectorAll('em,.a2 strong').forEach((el,i)=>el.textContent=(fi?['Mikä paketti sopii meille?','✦ Vertaillaan.','Pyydä tarjous ↗']:['कुन योजना ठीक होला?','✦ तुलना गरौँ।','मूल्य सोध्नुहोस् ↗'])[i])
}
function expand(q){
if(/nyt|अहिले|current|\bnow\b/i.test(q))return 'currently'
if(/roboti|रोबोट/i.test(q))return 'robotics turku'
if(/rag\b/i.test(q))return 'rag thesis ahooy'
if(/yrity|kasvu|व्यवसाय|business/i.test(q))return 'business grow'
if(/kuka|को हो|who is/i.test(q))return 'profile'
if(/opisk|koulutus|शिक्षा|पढ/i.test(q))return 'education'
if(/sähkö|yhtey|सम्पर्क|इमेल/i.test(q))return 'contact'
if(/kiel|भाषा/i.test(q))return 'languages';if(/taito|सीप/i.test(q))return 'skills';return q
}





// Each language has a stable URL, independent of tracking parameters.
const canonical=document.createElement('link')
canonical.rel='canonical'
canonical.href=document.querySelector('[hreflang="'+lang+'"]').href
document.head.append(canonical)
if(!en){
 document.title=fi?'Sandesh Neupane | Tekoäly- ja ohjelmistokehittäjä Kuopiossa':'सन्देश न्यौपाने | एआई र सफ्टवेयर विकासकर्ता, फिनल्यान्ड'
 document.querySelector('meta[name="description"]').content=fi?
 'Kehitän tekoälyagentteja, RAG-järjestelmiä ja Python-automaatioita asiakaspalveluun ja rutiinitöihin. Tutustu projekteihini ja tutkimukseeni.':
 'म ग्राहकका प्रश्नको जवाफ दिन र दोहोरिने काम घटाउन एआई एजेन्ट, RAG प्रणाली र पाइथनमा आधारित स्वचालन बनाउँछु। मेरा परियोजना र अनुसन्धान हेर्नुहोस्।'
}
document.querySelector('[property="og:title"]').content=document.title
document.querySelector('[property="og:description"]').content=document.querySelector('meta[name="description"]').content

const processCopy={
 fi:['Näin työskentelen','Tavoite','Käymme läpi yhden työtehtävän ja sovimme, mitä parannamme. Tavoite voi olla esimerkiksi käsin tehtävien korjausten vähentäminen.',
 'Prototyyppi','Rakennan tiiminne esimerkin pohjalta pienen toimivan version, jota pääsette kokeilemaan.',
 'Yhteinen testaus','Vertaamme tuloksia nykyiseen työtapaan ja selvitämme, missä tarvitaan ihmisen tarkistusta.',
 'Käyttöönotto','Liitän ratkaisun työkaluihinne, opastan tiimiä ja parannan toteutusta palautteen perusteella.'],
 ne:['म कसरी काम गर्छु','लक्ष्य तय गर्ने','हामी एउटा कामको प्रक्रिया हेर्छौँ र सफलता कसरी मापन गर्ने तय गर्छौँ। उदाहरणका लागि, हातैले गर्नुपर्ने सुधार घटाउने।',
 'नमुना बनाउने','तपाईंको टोलीको वास्तविक उदाहरण लिएर म परीक्षण गर्न मिल्ने सानो नमुना बनाउँछु।',
 'सँगै परीक्षण गर्ने','हामी नतिजालाई हालको कामसँग तुलना गर्छौँ र कहाँ मानवीय जाँच चाहिन्छ भनेर हेर्छौँ।',
 'प्रयोग र सुधार','म समाधानलाई तपाईंका उपकरणसँग जोड्छु, टोलीलाई चलाउन सिकाउँछु र प्रतिक्रियाका आधारमा सुधार गर्छु।']
}
if(!en)document.querySelectorAll('#process h3,#process h4,#process p').forEach((el,i)=>el.textContent=processCopy[lang][i])
