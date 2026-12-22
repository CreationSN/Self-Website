// The alternatives describe tools for similar work, not past employment claims.
const comparableTools={
 7:'Figma · Jira',9:'Canva · Adobe Premiere Pro',12:'Adobe Illustrator · Canva',
 13:'Figma · Adobe Photoshop',15:'Adobe InDesign · Adobe Illustrator',16:'Adobe Illustrator · Adobe Photoshop'
}
const peopleSkills=[
 ['Collaboration','He worked with the team to improve the mobile layout while the site was being redesigned.','Yhteistyö','Hän kehitti mobiilinäkymää yhdessä tiimin kanssa sivustouudistuksen aikana.'],
 ['Time management','He balanced daily social posts with website updates and international ticket campaigns.','Ajanhallinta','Hän sovitti päivittäiset somejulkaisut yhteen verkkosivupäivitysten ja kansainvälisten lippukampanjoiden kanssa.'],
 ['Attention to detail','He checked distance readings and tested whether fire and smoke alerts reached the inbox.','Huolellisuus','Hän tarkisti etäisyysmittauksia ja testasi, saapuivatko palo- ja savuhälytykset sähköpostiin.'],
 ['Empathy','He approached campus information from the perspective of students trying to find courses and services.','Empatia','Hän tarkasteli kampuksen tietoja kursseja ja palveluita etsivän opiskelijan näkökulmasta.'],
 ['Problem solving','He broke the handoff from design to code into smaller steps and checked the result against the Figma design.','Ongelmanratkaisu','Hän jakoi suunnitelman muuntamisen koodiksi vaiheisiin ja vertasi lopputulosta Figma-suunnitelmaan.'],
 ['Leadership','He coordinated the website and admin dashboard from planning through launch.','Johtaminen','Hän koordinoi sivuston ja hallintapaneelin toteutusta suunnittelusta julkaisuun.'],
 ['Adaptability','He adapted the site for visitors using two languages and different screen sizes.','Sopeutumiskyky','Hän mukautti sivuston kahdelle kielelle ja eri näyttökooille.'],
 ['Clear communication','He used prototypes to show the team how the website and dashboard would work.','Selkeä viestintä','Hän havainnollisti tiimille prototyypeillä, miten sivusto ja hallintapaneeli toimisivat.'],
 ['Customer focus','He organized the solar services and contact form on one page so visitors could easily get in touch.','Asiakaslähtöisyys','Hän kokosi aurinkoenergiapalvelut ja yhteydenottolomakkeen samalle sivulle yhteydenoton helpottamiseksi.'],
 ['Cultural awareness','He reviewed the city website from an international visitor’s perspective and suggested content changes.','Kulttuurien ymmärtäminen','Hän arvioi kaupungin sivustoa kansainvälisen kävijän näkökulmasta ja ehdotti sisältömuutoksia.'],
 ['Responsibility','He looked after site maintenance alongside work on forms and payments.','Vastuullisuus','Hän huolehti sivuston ylläpidosta lomakkeiden ja maksujen kehittämisen ohella.'],
 ['Initiative','He took the project from logo design to coding and managing the domain and hosting.','Oma-aloitteisuus','Hän vei työn logon suunnittelusta koodaukseen sekä verkkotunnuksen ja hostingin hallintaan.'],
 ['Creativity','He translated one visual identity into social posts, posters and patches.','Luovuus','Hän sovelsi samaa visuaalista ilmettä somejulkaisuihin, julisteisiin ja haalarimerkkeihin.'],
 ['Visual communication','He organized the company’s services and previous work so visitors could understand its offering.','Visuaalinen viestintä','Hän jäsensi yrityksen palvelut ja työnäytteet kävijöille selkeäksi kokonaisuudeksi.'],
 ['Consistency','He kept the visual identity recognizable across different campaigns.','Johdonmukaisuus','Hän piti visuaalisen ilmeen tunnistettavana kampanjasta toiseen.'],
 ['Teamwork','He developed campaign concepts with marketing colleagues for print and digital channels.','Tiimityö','Hän kehitti markkinointitiimin kanssa kampanjaideoita painettuihin ja digitaalisiin kanaviin.'],
 ['Listening','He worked directly with clients to turn their branding needs into logos and brochures.','Kuuntelu','Hän kuunteli asiakkaiden toiveita ja toteutti niiden pohjalta logoja ja esitteitä.']
]
function peopleExample(i,code){
 const offset=code==='fi'?2:0
 return peopleSkills[i][offset]+' — '+peopleSkills[i][offset+1]
}

// Same order as roles. Each row has two contributions and the skills they demonstrate.
const roleTools=[
 'WordPress','WordPress · Meta · Microsoft Teams','Python · YOLO11n · ByteTrack · OpenCV · RealSense D435i · ROS Noetic · Jetson Orin NX · InfluxDB · Grafana',
 'Microsoft Copilot Studio','Python · Figma API · LangChain · ChromaDB · DeepSeek V3 · Streamlit · WordPress · ACF',
 'Stripe','WordPress · TranslatePress · WPForms','','WordPress · Elementor · Hostinger','',
 'WordPress · Contact Form 7','Illustrator · HTML · CSS · JavaScript · PHP','','','Adobe Creative Suite','',''
]
const contributions={
en:`Build pages and forms for the WordPress redesign.|Set up redirects and improve mobile layouts with the team.|Responsive design · Website migration
Published daily social content and updated the Electric Sunset website.|Promoted ticket sales through international campaigns.|Content planning · Digital marketing
Enabled a TRON 1B robot to detect people and estimate their distance using three ROS nodes.|Built monitoring dashboards and automated fire alerts by email.|Computer vision · Edge deployment · Data visualization
Built Savo Info Agent using university resources.|Helped students find answers about courses and campus services.|Conversational design · Knowledge retrieval
Converted Figma layouts into WordPress themes with editable Gutenberg blocks.|Used retrieved documentation to generate code for 14 section types.|RAG · Code generation · API integration
Led the launch of a startup website and an admin dashboard.|Connected event applications, tracking and ticket payments.|Project management · Payment integration
Redesigned a website for mobile and desktop.|Delivered Finnish and English pages with contact forms.|Localization · Responsive design
Coordinated delivery of a website and dashboard.|Mapped dashboard interactions with wireframes and clickable prototypes.|Project coordination · UX design
Built a single-page site explaining solar services.|Created enquiry forms and configured the domain and hosting.|Web development · Hosting
Reviewed city web content from an international reader’s perspective.|Wrote stories in English and created social posts, images and videos.|Storytelling · Content strategy
Maintained two sites and updated layouts for search visibility.|Customized forms and connected payment gateways.|SEO · Payment integration
Designed a logo and coded a single-page website.|Managed the domain and hosting.|Visual identity · Front-end development
Created a visual identity for the science club.|Applied it to social posters, patches and promotional materials.|Branding · Print design
Designed a website to explain the company’s services.|Organized portfolio work so visitors could browse past projects.|Web design · Visual hierarchy
Led designers working on client campaigns.|Worked with clients to align visuals with brand guidelines and audience needs.|Team leadership · Art direction
Planned print and digital campaigns with the marketing team.|Created infographics and revised social graphics after feedback.|Campaign design · Information design
Worked directly with clients on logos and brand concepts.|Produced brochures, flyers and graphics for websites.|Client communication · Graphic design`,
fi:`Rakennan uudistetun sivuston sivuja ja lomakkeita.|Teen uudelleenohjauksia ja parannan mobiilinäkymiä tiimin kanssa.|Responsiivinen suunnittelu · Sivuston uudistus
Julkaisin päivittäin somesisältöä ja päivitin Electric Sunsetin verkkosivuja.|Edistin lipunmyyntiä kansainvälisillä kampanjoilla.|Sisältösuunnittelu · Digimarkkinointi
Toteutin TRON 1B -robotille henkilöntunnistuksen ja etäisyyden mittauksen kolmella ROS-solmulla.|Rakensin seurantanäkymiä ja automatisoin palohälytykset sähköpostiin.|Konenäkö · Reunalaskenta · Visualisointi
Rakensin Savo Info Agentin oppilaitoksen aineistojen pohjalta.|Autoin opiskelijoita löytämään tietoa kursseista ja palveluista.|Keskustelusuunnittelu · Tiedonhaku
Muun­sin Figma-mallit WordPress-teemoiksi, joissa on muokattavia Gutenberg-lohkoja.|Hyödynsin dokumentaatiota koodin luomisessa 14 osiotyypille.|RAG · Koodin generointi · Rajapinnat
Johdin startup-sivuston ja hallintapaneelin julkaisua.|Yhdistin tapahtumahakemukset, seurannan ja lippumaksut.|Projektinhallinta · Maksuintegraatiot
Uudistin sivuston mobiili- ja tietokonekäyttöön.|Toteutin suomen- ja englanninkieliset sivut yhteydenottolomakkeineen.|Lokalisointi · Responsiivinen suunnittelu
Koordinoin sivuston ja hallintapaneelin toteutusta.|Mallinsin käyttöliittymää rautalankamalleilla ja prototyypeillä.|Projektinhallinta · Käyttökokemus
Rakensin aurinkoenergiapalveluille yksisivuisen verkkosivuston.|Toteutin lomakkeet ja määritin verkkotunnuksen sekä ylläpidon.|Verkkokehitys · Palvelinhallinta
Arvioin kaupungin sivustoa kansainvälisen lukijan näkökulmasta.|Kirjoitin englanniksi ja tuotin somejulkaisuja, kuvia ja videoita.|Tarinankerronta · Sisältöstrategia
Ylläpidin kahta sivustoa ja paransin hakunäkyvyyttä.|Mukautin lomakkeita ja liitin niihin maksupalveluja.|Hakukoneoptimointi · Maksuintegraatiot
Suunnittelin logon ja ohjelmoin yksisivuisen sivuston.|Hallinnoin verkkotunnusta ja palvelinta.|Visuaalinen ilme · Frontend-kehitys
Suunnittelin tiedekerhon visuaalisen ilmeen.|Toteutin somejulisteita, merkkejä ja markkinointimateriaaleja.|Brändäys · Painotuotteet
Suunnittelin yrityksen palveluja esittelevän sivuston.|Järjestin aiemmat työt selattavaksi portfolioksi.|Verkkosuunnittelu · Visuaalinen hierarkia
Johdin asiakaskampanjoiden suunnittelutiimiä.|Sovitin ilmeen asiakkaiden brändiohjeisiin ja kohderyhmään.|Tiimin johtaminen · Visuaalinen suunnittelu
Suunnittelin painettuja ja digitaalisia kampanjoita markkinointitiimin kanssa.|Tein infografiikkaa ja muokkasin somekuvia palautteen perusteella.|Kampanjasuunnittelu · Tiedon visualisointi
Suunnittelin logoja ja brändejä yhdessä asiakkaiden kanssa.|Tein esitteitä, mainoslehtisiä ja verkkografiikkaa.|Asiakasviestintä · Graafinen suunnittelu`,
ne:`वर्डप्रेसमा नयाँ पृष्ठ र फारम बनाउँछु।|रिडाइरेक्ट मिलाउँछु र टोलीसँग मोबाइलको लेआउट सुधार्छु।|रेस्पोन्सिभ डिजाइन · वेबसाइट सुधार
Electric Sunset का लागि दैनिक पोस्ट बनाएँ र वेबसाइट अद्यावधिक गरेँ।|अन्तर्राष्ट्रिय अभियानमार्फत टिकट बिक्री प्रवर्द्धन गरेँ।|सामग्री योजना · डिजिटल मार्केटिङ
तीन ROS नोडबाट TRON 1B रोबोटमा मानिस चिन्ने र दूरी नाप्ने प्रणाली बनाएँ।|निगरानी ड्यासबोर्ड र आगलागीमा स्वतः इमेल जाने व्यवस्था बनाएँ।|कम्प्युटर भिजन · एज कम्प्युटिङ · डेटा प्रस्तुति
कलेजका स्रोत प्रयोग गरेर Savo Info Agent बनाएँ।|विद्यार्थीलाई पाठ्यक्रम र सेवाबारे उत्तर खोज्न सघाएँ।|संवाद डिजाइन · सूचना खोज
फिग्मा डिजाइनलाई सम्पादन गर्न मिल्ने Gutenberg ब्लकसहित वर्डप्रेस थिममा बदलेँ।|प्राविधिक दस्तावेजबाट १४ प्रकारका खण्डका लागि कोड तयार गरेँ।|RAG · कोड निर्माण · एपीआई एकीकरण
स्टार्टअप वेबसाइट र व्यवस्थापन ड्यासबोर्डको कामको नेतृत्व गरेँ।|कार्यक्रमका आवेदन, अनुगमन र टिकट भुक्तानी जोडेँ।|परियोजना व्यवस्थापन · भुक्तानी एकीकरण
मोबाइल र कम्प्युटरका लागि वेबसाइट पुनः डिजाइन गरेँ।|फिनिस र अंग्रेजीमा सम्पर्क फारमसहित पृष्ठ बनाएँ।|स्थानीयकरण · रेस्पोन्सिभ डिजाइन
वेबसाइट र ड्यासबोर्डको काम समन्वय गरेँ।|वायरफ्रेम र क्लिक गर्न मिल्ने नमुना बनाएँ।|समन्वय · प्रयोगकर्ता अनुभव
सौर्य ऊर्जा सेवाका लागि एक पृष्ठको वेबसाइट बनाएँ।|सम्पर्क फारम बनाएँ र डोमेन तथा होस्टिङ मिलाएँ।|वेब विकास · होस्टिङ
अन्तर्राष्ट्रिय पाठकको दृष्टिले नगरको वेबसाइट समीक्षा गरेँ।|अंग्रेजीमा कथा लेखेँ र सामाजिक सञ्जालका लागि पोस्ट, चित्र र भिडियो बनाएँ।|कथा लेखन · सामग्री रणनीति
दुई वेबसाइट मर्मत गरेँ र खोजमा देखिने गरी सामग्री सुधारेँ।|फारम परिमार्जन गरी भुक्तानी सेवा जोडेँ।|एसईओ · भुक्तानी एकीकरण
लोगो र एक पृष्ठको वेबसाइट बनाएँ।|डोमेन र होस्टिङ सम्हालेँ।|दृश्य पहिचान · फ्रन्टएन्ड विकास
विज्ञान क्लबको दृश्य पहिचान बनाएँ।|पोस्टर, ब्याज र प्रचार सामग्रीमा प्रयोग गरेँ।|ब्रान्डिङ · प्रिन्ट डिजाइन
कम्पनीका सेवा देखाउने वेबसाइट डिजाइन गरेँ।|पुराना परियोजना सजिलै हेर्न मिल्ने गरी राखेँ।|वेब डिजाइन · दृश्य संरचना
डिजाइन टोलीको नेतृत्व गरेँ।|ग्राहकसँग मिलेर ब्रान्ड र लक्षित समूहअनुसार डिजाइन बनाएँ।|नेतृत्व · कला निर्देशन
मार्केटिङ टोलीसँग प्रिन्ट र डिजिटल अभियानको योजना बनाएँ।|इन्फोग्राफिक्स बनाएँ र प्रतिक्रियाअनुसार चित्र सुधारेँ।|अभियान डिजाइन · सूचना डिजाइन
ग्राहकसँग मिलेर लोगो र ब्रान्ड अवधारणा बनाएँ।|ब्रोसर, पर्चा र वेबसाइटका ग्राफिक्स बनाएँ।|ग्राहक संवाद · ग्राफिक डिजाइन`
}
for(const code in contributions) contributions[code]=contributions[code].split('\n').map(line=>line.split('|'))
const profileCopy={
 en:{
 story:'I started in Nepal designing logos and brochures for clients. At Savonia in Finland, I moved from designing screens to building the software behind them. My thesis brought the two together by turning Figma designs into editable WordPress blocks. Today I build AI tools and websites in Kuopio.',
 soft:'Soft skills',intro:'I like to start with a conversation and bring something tangible to the next one. A sketch or a working prototype gives everyone a way to shape the result.',
 points:['Listening — At Infocyst, I worked with clients to understand their audience before choosing a visual direction.','Collaboration — At Rolacon, I revised campaign designs with the marketing team.','Leadership — At Bato, I led the website and dashboard project from concept to launch.'],
 lead:'I help teams answer questions faster, reduce manual work and turn website visits into enquiries.',
 projects:['Savo Info Agent · Student support','Figma to WordPress · 14 section types','True North Solar Power · Enquiry forms','TRON 1B · Person detection'],
 tools:'Tools',skills:'Skills',project:'View project',email:'Email me',footer:'Have a project in mind?',pitch:'Tell me what takes up your team’s time and what you’d like to change.'
 },
 fi:{
 story:'Aloitin Nepalissa suunnittelemalla asiakkaille logoja ja esitteitä. Savoniassa siirryin käyttöliittymistä ohjelmistokehitykseen. Opinnäytetyössäni yhdistin molemmat ja muunsin Figma-malleja muokattaviksi WordPress-lohkoiksi. Nykyään rakennan Kuopiossa tekoälytyökaluja ja verkkosivustoja.',
 soft:'Yhteistyötaidot',intro:'Aloitan keskustelulla ja tuon seuraavaan tapaamiseen jotain konkreettista. Luonnoksen tai toimivan prototyypin avulla jokainen voi vaikuttaa lopputulokseen.',
 points:['Kuuntelu — Infocystillä selvitin asiakkaan kohderyhmän ennen visuaalisen ilmeen valintaa.','Yhteistyö — Rolaconilla muokkasin kampanjoita markkinointitiimin kanssa.','Johtaminen — Batolla johdin sivuston ja hallintapaneelin toteutusta ideasta julkaisuun.'],
 lead:'Autan tiimejä vastaamaan nopeammin, vähentämään käsityötä ja saamaan verkosta enemmän yhteydenottoja.',
 projects:['Savo Info Agent · Opiskelijaneuvonta','Figmasta WordPressiin · 14 osiotyyppiä','True North Solar Power · Yhteydenotto','TRON 1B · Henkilöntunnistus'],
 tools:'Työkalut',skills:'Taidot',project:'Katso projekti',email:'Lähetä sähköpostia',footer:'Onko sinulla projekti mielessä?',pitch:'Kerro, mikä vie tiimiltäsi aikaa ja mitä haluaisit muuttaa.'
 },
 ne:{
 story:'मैले नेपालमा ग्राहकका लागि लोगो र ब्रोसर डिजाइन गरेर काम सुरु गरेँ। फिनल्यान्डको साभोनियामा डिजाइनसँगै सफ्टवेयर बनाउन सिकेँ। स्नातक शोधमा फिग्मा डिजाइनलाई सम्पादन गर्न मिल्ने वर्डप्रेस ब्लकमा बदल्दै यी दुई क्षेत्र जोडेँ। अहिले म कुओपियोमा एआई उपकरण र वेबसाइट बनाउँछु।',
 soft:'व्यक्तिगत र सहकार्यका सीप',intro:'म कुराकानीबाट सुरु गर्छु र अर्को भेटमा नमुना देखाउँछु। प्रारम्भिक खाका वा चल्ने नमुनाले सबैलाई सुधारको सुझाव दिन सजिलो बनाउँछ।',
 points:['सुनाइ — Infocyst मा डिजाइन थाल्नुअघि ग्राहकसँग लक्षित समूहबारे छलफल गरेँ।','सहकार्य — Rolacon मा मार्केटिङ टोलीसँग मिलेर अभियानका डिजाइन सुधारेँ।','नेतृत्व — Bato मा वेबसाइट र ड्यासबोर्डको काम सुरुदेखि सार्वजनिक हुँदासम्म सम्हालेँ।'],
 lead:'म टोलीलाई छिटो उत्तर दिन, दोहोरिने काम घटाउन र वेबसाइटबाट ग्राहकका सोधपुछ बढाउन सघाउँछु।',
 projects:['Savo Info Agent · विद्यार्थी सहयोग','फिग्माबाट वर्डप्रेस · १४ प्रकारका खण्ड','True North Solar Power · सम्पर्क फारम','TRON 1B · मानिस पहिचान'],
 tools:'उपकरण',skills:'सीप',project:'परियोजना हेर्नुहोस्',email:'इमेल गर्नुहोस्',footer:'कुनै परियोजना सोच्नुभएको छ?',pitch:'तपाईंको टोलीको समय केमा खर्च हुन्छ र के परिवर्तन गर्न चाहनुहुन्छ, बताउनुहोस्।'
 }
}
const copyForPage=profileCopy[lang]
function renderCareer(){
 const c=copyForPage
 const add=(parent,tag,text)=>{const el=document.createElement(tag);el.textContent=text;parent.append(el);return el}
 const soft=$('#soft')
 add(soft,'h2',c.soft)
 add(soft,'p',c.intro)
 const list=add(soft,'ul','')
 c.points.forEach(point=>{const [key,example]=point.split(' — ');const li=add(list,'li','');add(li,'b',key);add(li,'p',example)})
 for(const [i,[org,job,date,place,,url]] of roles.entries()){
  const [first,second,skills]=contributions[lang][i]
  const row=add($('#jobs'),'details','')
  row.id='job'+i
  row.open=false
  const head=add(row,'summary','')
  add(head,'time',date);add(head,'b',org);add(head,'span',job)
  const body=add(row,'div','')
  add(body,'small',place)
  const ul=add(body,'ul','')
  add(ul,'li',first);add(ul,'li',second)
  const field=(label,value)=>{const p=add(body,'p','');add(p,'b',label);p.append(' '+value)}
  if(roleTools[i])field(c.tools,roleTools[i]+(i===1?(fi?' · Sosiaalinen media':' · Social media'):''))
  else {
   const methods={
    7:['Wireframes · Interactive prototypes','Rautalankamallit · Interaktiiviset prototyypit'],
    9:['Social media · Image and video editing','Sosiaalinen media · Kuvien ja videoiden muokkaus'],
    12:['Visual identity · Posters · Patches','Visuaalinen ilme · Julisteet · Haalarimerkit'],
    13:['Service pages · Online portfolio','Palvelusivut · Verkkoportfolio'],
    15:['Print campaigns · Infographics · Social media','Painokampanjat · Infografiikka · Sosiaalinen media'],
    16:['Logos · Brochures · Web graphics','Logot · Esitteet · Verkkografiikka']
   }
   field(fi?'Työn sisältö':'Deliverables',methods[i][fi?1:0])
  }
  field(c.skills,skills)
  field(fi?'Työelämätaito':'Soft skill',peopleExample(i,lang))
  if(comparableTools[i])field(fi?'Työkaluvinkkejä vastaavaan työhön':'Suggested tools for similar work',comparableTools[i])
  if(url && url.startsWith('https://'))add(body,'a',c.project+' ↗').href=url
 }
}

