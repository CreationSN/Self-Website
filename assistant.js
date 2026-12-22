// Match a visitor's goal to a proposal, a verifiable reference and a discovery question.
let replyLang=lang;const pick=(enText,fiText,neText)=>replyLang==='fi'?fiText:replyLang==='ne'?neText:enText
const windowFacts=facts;const cases=[
[/shop|store|e-?commerce|woo|retail|kaup|myymäl|पसल|स्टोर|व्यापारिक/,7,
'For an online shop, start with the questions that delay a purchase. Sandesh could connect a WooCommerce assistant to product descriptions and shipping policies, then track how many shoppers reach checkout.',
'Verkkokaupassa kannattaa aloittaa ostopäätöstä hidastavista kysymyksistä. Sandesh voi yhdistää WooCommerce-avustajan tuotetietoihin ja toimitusehtoihin ja seurata kassalle siirtymistä.',
'अनलाइन पसलमा खरिद रोक्ने प्रश्नबाट सुरु गरौँ। सन्देशले WooCommerce सहायकलाई उत्पादन विवरण र ढुवानी नीतिसँग जोडेर कति ग्राहक भुक्तानीसम्म पुग्छन् हेर्न सक्नुहुन्छ।'],
[/restaurant|hotel|bookings?|appointment|salon|clinic|ravintol|varau|hotell|रेस्टुर|रेष्टुर|होटल|बुकिङ|क्लिनिक/,20,
'For bookings, Sandesh could put services, prices and available times on one mobile page. An assistant could answer routine questions and pass the visitor to your booking system. Measure completed reservations.',
'Varauksia varten Sandesh voi koota hinnat, palvelut ja vapaat ajat yhdelle mobiilisivulle. Avustaja voi vastata kysymyksiin ja ohjata ajanvaraukseen. Seuratkaa vahvistettujen varausten määrää.',
'बुकिङका लागि सन्देशले सेवा, मूल्य र उपलब्ध समय एउटै मोबाइल पृष्ठमा राख्न सक्नुहुन्छ। सहायकले प्रश्नको जवाफ दिएर बुकिङ प्रणालीमा पठाउन सक्छ। पूरा भएका बुकिङको संख्या हेर्नुहोस्।'],
[/support|faq|chatbot|customer service|assistant|asiakaspalvel|avustaj|बोट|सहायक|ग्राहक सेवा/,18,
'Sandesh could build a multilingual assistant that cites your approved guides and routes unanswered questions to a person. Start with your ten most common support requests and check the replies with your team.',
'Sandesh voi rakentaa monikielisen avustajan, joka viittaa ohjeisiinne ja siirtää epäselvät kysymykset ihmiselle. Testatkaa ensin kymmenen yleisintä kysymystä tukitiimin kanssa.',
'सन्देशले तपाईंका स्वीकृत निर्देशिका उद्धृत गर्ने बहुभाषी सहायक बनाउन सक्नुहुन्छ। जवाफ नभए टोलीसँग जोड्ने व्यवस्था राखेर पहिले दसवटा सामान्य प्रश्न परीक्षण गर्नुहोस्।'],
[/automat|repetitive|manual|efficien|save time|automa|rutiin|sääst|समय|स्वचालित|दोहोर/,19,
'Sandesh could map one repetitive task, connect the tools involved and keep a human review step. Compare time per task and corrections before expanding the automation.',
'Sandesh voi kartoittaa yhden rutiinityön, yhdistää työkalut ja jättää tarkistuksen ihmiselle. Verratkaa työaikaa ja korjausten määrää ennen laajentamista.',
'सन्देशले एउटा दोहोरिने काम छानेर उपकरणहरू जोड्न र अन्तिम जाँच मानिसले गर्ने व्यवस्था राख्न सक्नुहुन्छ। विस्तार गर्नुअघि समय र त्रुटि तुलना गर्नुहोस्।'],
[/lead|enquir|conversion|website|traffic|sales|myynt|liid|verkkosivu|kotisivu|वेबसाइट|बिक्री|ग्राहक बढ/,23,
'Sandesh could redesign one service page around a clear quote request, shorten the form and connect it to your team. Compare qualified enquiries per 100 visits before changing the rest of the site.',
'Sandesh voi selkeyttää palvelusivun tarjouspyyntöä, lyhentää lomaketta ja ohjata tiedot tiimille. Verratkaa laadukkaita yhteydenottoja sataa käyntiä kohti.',
'सन्देशले सेवाको पृष्ठमा मूल्य सोध्ने छोटो फारम राखेर टोलीसँग जोड्न सक्नुहुन्छ। परिवर्तनअघि र पछि हरेक सय भ्रमणमा आएका उपयोगी सोधपुछ तुलना गर्नुहोस्।'],
[/business|grow|company|startup|help me|help us|yrity|kasv|liiketoim|व्यवसाय|बिजनेस|कारोबार/,20,
'Sandesh builds websites, AI assistants and payment flows. Which would help most right now — more enquiries, fewer support emails or less manual work?',
'Sandesh toteuttaa verkkosivuja, tekoälyavustajia ja maksuratkaisuja. Tarvitsetteko lisää yhteydenottoja, vähemmän tukiviestejä vai vähemmän käsityötä?',
'सन्देश वेबसाइट, एआई सहायक र भुक्तानी प्रणाली बनाउनुहुन्छ। अहिले तपाईंलाई बढी सोधपुछ, कम ग्राहक सेवा इमेल वा कम दोहोरिने काममध्ये के चाहिएको छ?']
]
const intents=[
[/price|cost|budget|\brates?\b|salary|available|hinta|maksaa|palkka|मूल्य|शुल्क|तलब|खर्च/,6],
[/contact|email|phone|reach|hire|linkedin|yhteys|yhteyt|puhel|sähkö|सम्पर्क|इमेल|फोन/,6],
[/currently|\bnow\b|current job|current role|working at|working for|currently employed|today|nyt|tällä hetkellä|अहिले|हाल/,15],
[/turku|robot|yolo|jetson|perception|रोबोट|टुर्कु/,17],
[/figma|thesis|ahooy|opinnäy|शोधपत्र|फिग्मा/,19],
[/research|paper|publication|infotron|tutkim|julkais|अनुसन्धान|प्रकाशन/,4],
[/sav[o] info|copilot|agentti|एजेन्ट/,18],
[/education|stud|degree|graduat|college|opisk|koulutus|tutkinto|शिक्षा|पढ|अध्ययन/,1],
[/languages?|speak|kiel|puhu|भाषा|बोल/,2],
[/skill|tools|technolog|stack|expertise|osaa|taido|taito|työkal|सीप|प्रविधि|दक्षता/,3],
[/career|experience|kokemu|työhist|अनुभव|करियर/,9,15,17],
[/who|about (him|you|sandesh)|based|located|kuka|missä|asuu|को हु|को हो|परिचय|बस्नु/,0],
[/\brag\b|langchain|deepseek|chroma/,19,4],
[/wordpress|वर्डप्रेस/,15,19],
[/projects?|portfolio|projekt|परियोजना/,8],
[/\bai\b|tekoäly|एआई/,18,19]]
for(const [code,rows] of Object.entries(localized)){
 rows[3][0]=skillCopy[code][2]
 rows[7][3]='work'
}
let lastCase=null,customAnswer=false
function answerQuestion(raw,choice,restoreLanguage){const facts=localized[replyLang=restoreLanguage||detect(raw)]||windowFacts;
 const q=raw.toLowerCase().trim()
 customAnswer=true
 const previous=nextTurn
 nextTurn=null
 const info=(id,content)=>[[facts[id][0], '',content,facts[id][3]]]
 const reference=(id,facts)=>pick('Relevant work','Esimerkki','सम्बन्धित काम')+' — '+facts[id][2]
 if(/icica|ict4sd|publication|papers|julkaisu|प्रकाशन/.test(q))return [facts[4]];if(!q||/password|private address|secret|salasana|पासवर्ड/.test(q))return []
 if(choice?.language)replyLang=choice.language
 const conversation=portfolioReply(q,choice,previous)||projectReply(q,choice,previous)
 if(conversation){lastCase=null;if(nextTurn)nextTurn.language=replyLang;return conversation}
 if(/^(hi|hello|hey|moi|hei|नमस्ते)[!. ]*$/.test(q))return info(0,facts[0][2]+' '+pick('What would you like to build?','Mitä haluaisit rakentaa?','तपाईं के बनाउन चाहनुहुन्छ?'))
 if(intents[0][0].test(q))return info(6,pick('Rates and availability are not listed. Send your goal, budget and timeline to ','Hintoja tai saatavuutta ei ole ilmoitettu. Lähetä tavoite, budjetti ja aikataulu osoitteeseen ','शुल्क र उपलब्धता यहाँ उल्लेख छैन। लक्ष्य, बजेट र समयसीमा पठाउनुहोस् — ')+'sandeshneupane2055@gmail.com')
 if(intents[1][0].test(q))return [facts[6]]
 if(/how (?:does he|do you|does sandesh) (?:work|approach|manage|start|run)|project (?:steps|process|workflow)|how (?:would|will) we start|työvaihe|työskente|projektin vaiheet|कसरी काम|कामका चरण/.test(q)){
  return [[pick('How I work','Näin työskentelen','म कसरी काम गर्छु'),'',pick(
   'First, agree on one outcome. Then Sandesh builds a small prototype, tests it with your team and connects it to your tools. Feedback guides the next improvements.',
   'Ensin sovitaan tavoite. Sandesh rakentaa prototyypin, testaa sen tiiminne kanssa ja liittää ratkaisun työkaluihinne. Palaute ohjaa parannuksia.',
   'पहिले लक्ष्य तय गरिन्छ। त्यसपछि सन्देशले नमुना बनाएर तपाईंको टोलीसँग परीक्षण गर्नुहुन्छ, उपकरणसँग जोड्नुहुन्छ र प्रतिक्रियाका आधारमा सुधार गर्नुहुन्छ।'),'process']]
 }
 const copy=profileCopy[replyLang]
 if(/soft skills?|teamwork|leadership|yhteistyö|vuorovaikutus|सहकार्य|नेतृत्व/.test(q))return [[copy.soft,'',copy.intro+'\n\n'+copy.points.join('\n'),'soft']]
 if(/\bstory\b|journey|tarina|कथा|यात्रा/.test(q))return [[facts[0][0],'',copy.story,'about']]
 const roleIndex=roles.findIndex(([org])=>q.includes(org.toLowerCase().split(' ')[0])&&!/^(city|university)/i.test(org))
 const roleId=/electric sunset/.test(q)?1:/figma|thesis|opinnäyte|शोध/.test(q)?4:/turku|tron 1b/.test(q)?2:/kuopio city|city of kuopio/.test(q)?9:/science club/.test(q)?12:roleIndex
 if(roleId>=0 && /skills?|tools?|stack|technolog|työkal|taito|सीप|उपकरण/.test(q)){
  const [a,b,skills]=contributions[replyLang][roleId]
  return info(15+roleId,[a,b,roleTools[roleId],skills].filter(Boolean).join('\n'))
 }
 const skills=/skill|expertise|osaa|taido|taito|सीप|दक्षता|what can (he|you|sandesh) do\??$/.test(q)
 const tools=/tools?|technolog|stack|työkal|teknolog|उपकरण|प्रविधि/.test(q)
 if(skills||tools){
  lastCase=null
  const capability=[skillCopy[replyLang][0],'',pick(
   'Sandesh builds AI assistants that answer questions from company documents, automates design workflows and develops computer vision systems. His thesis turned Figma designs into WordPress blocks.',
   'Sandesh rakentaa tekoälyavustajia, automatisoi suunnittelutyötä ja kehittää konenäköä. Opinnäytetyössään hän muunsi Figma-suunnitelmia WordPress-lohkoiksi.',
   'सन्देशले एआई सहायक र कम्प्युटर भिजन प्रणाली बनाउनुहुन्छ। उहाँले शोधमा फिग्मा डिजाइनलाई वर्डप्रेस ब्लकमा बदल्ने काम स्वचालित गर्नुभयो।'),'about']
  return skills?(tools?[capability,facts[3]]:[capability]):[facts[3]]
 }
 if(lastCase && /example|proof|similar|project|esimerk|näyttö|उदाहरण|प्रमाण/.test(q))return [facts[lastCase[1]]]
 if(lastCase && /start|next|begin|aloit|seuraav|सुरु|अब के/.test(q))return info(6,pick('Send one example of your current process and the outcome you want.','Lähetä esimerkki nykyisestä prosessista ja toivottu tulos.','अहिलेको प्रक्रियाको उदाहरण र चाहेको नतिजा पठाउनुहोस्।')+' '+facts[6][2])
 if(/electric sunset|target events|festival|festivaali|महोत्सव/.test(q))return [facts[16]];const org=roles.findIndex(([name])=>q.includes(name.toLowerCase().split(/ |-/)[0])&&!/^(city|savonia|university)/i.test(name))
 if(org>=0)return [facts[15+org]]
 const goal=cases.find(c=>c[0].test(q))
 if(goal && !/did |built|experience|teki|अनुभव/.test(q)){
 lastCase=goal
 return info(goal[1],pick(...goal.slice(2))+'\n\n'+reference(goal[1],facts))
 }
 lastCase=null
 const intent=intents.find(([pattern])=>pattern.test(q))
 if(intent)return intent.slice(1).map(i=>facts[i])
 customAnswer=false
 return retrieve(raw).map(row=>facts[windowFacts.indexOf(row)])
}
const suggestion=document.createElement('button')
suggestion.textContent=pick('How can AI help my business grow?','Miten tekoäly voi auttaa yritystäni kasvamaan?','एआईले मेरो व्यवसायलाई कसरी सघाउँछ?')
log.insertBefore(suggestion,log.querySelector('button'))

function detect(raw){
 const q=raw.toLowerCase()
 if(/[ऀ-ॿ]/.test(q))return 'ne'
 if(/[äö]|\b(moi|hei|oliko|milloin|mitka|entä|siinä|siellä|kerro|työkalut|projektit|taidot|osaa|osaako|tunteeko|vektoritieto|miten|mita|kuka|missä|mitka|kuinka|onko|kerro|voiko|voisitko|haluan|anna|yrity|paljon|osaaminen|taidot|taito|opinnot|koulutus|yhteys|kokemus|suomi|hinta|tarvitsen|osaat|miten)/.test(q))return 'fi'
 if(/\b(hi|hello|when|did|and|there|do|has|who|what|how|where|why|can|does|tell|which|business|example|contact|help|i|my|his|skills|tools|about|experience|pricing|projects)\b/.test(q))return 'en'
 return lastCase||nextTurn||currentSubject?replyLang:lang
}




// Only associate a tool with projects documented in the portfolio.
let nextTurn=null, pendingChoice=null
const topics=[
 ['vector',/vector\s*(data\s*base|db|store|search)|vektori(tieto|kanta|haku|hakuun)|chroma\s*db/,'ChromaDB','ChromaDB:tä'],
 ['rag',/\brag(?:ia|in|illa|issa|ista)?\b|retrieval[ -]augmented|hakua hyödyntäv/,'RAG','RAG-menetelmää'],
 ['python',/\bpython/,'Python','Pythonia'],
 ['langchain',/langchain/,'LangChain','LangChainia'],
 ['vision',/computer vision|konenä|yolo|opencv|realsense|grafana|roboti|tietokonenä/,'computer vision','konenäköä'],
 ['copilot',/copilot|savo info/,'Copilot Studio','Copilot Studiota']
]
function projectReply(q,choice,previous){
 if(replyLang==='ne'||/my business|my company|our team|for us|yrityks|meille|my shop|our business|salary|years|vuotta|certifi|pinecone|weaviate|milvus|qdrant|pgvector/.test(q))return
 const t=(a,b)=>replyLang==='fi'?b:a
 const topic=topics.find(row=>row[1].test(q))
 const continuing=previous&&!topic&&/^(yes|yeah|yep|sure|please|show me|tell me more|which projects?( did he use it in)?|where( did he use it)?|what project|how did he use it|kyllä|joo|näytä|kerro lisää|missä( projektissa)?|millä|miten hän käytti sitä)([?.!\s,]|please|kiitos)*$/.test(q)
 let id=choice?.id||(continuing?previous.id:topic?.[0])
 if(!id)return
 const ask=(id,en,fi)=>{nextTurn={id,label:t(en,fi)}}
 const answer=(text,link,target)=>[[link,'',text,target]]
 const thesis=t('Explore the Figma-to-WordPress project','Tutustu Figma–WordPress-projektiin')
 const project=text=>answer(text,thesis,'job4')
 if(!choice&&!continuing&&topic&&/^(do(es)? |has |is |can |did |osaako|tunteeko|onko|käyttikö|käyttääkö|hallitseeko)/.test(q)&&!/which|where|how |project|projekti|missä|miten/.test(q)){
  ask(id,'Which project did he use '+topic[2]+' in?','Missä projektissa hän käytti '+topic[3]+'?')
  const intro=id==='vector'?t('Yes. Sandesh has worked with ChromaDB, a vector database that helps find relevant text even when the wording is different.','Kyllä. Sandesh on käyttänyt ChromaDB-vektoritietokantaa. Sen avulla voi löytää aiheeseen liittyvää tekstiä, vaikka hakusanat olisivat erilaisia.'):t('Yes. Sandesh has hands-on experience with '+topic[2]+'.','Kyllä. Sandesh on käyttänyt työssään '+topic[3]+'.')
  return [['','',intro,'']]
 }
 if(id==='vector'){
  ask('rag','How did he use RAG?','Miten hän käytti RAG-menetelmää?')
  return project(t('He used ChromaDB in his thesis project for Ahooy Creative Oy. When the system needed to turn a Figma design into WordPress blocks, it searched ChromaDB for relevant documentation. The AI then used those passages to write the code.','Sandesh käytti ChromaDB:tä Ahooy Creative Oy:lle tekemässään opinnäytetyössä. Kun järjestelmä muunsi Figma-suunnitelman WordPress-lohkoiksi, se haki ChromaDB:stä työhön sopivat ohjeet. Tekoäly kirjoitti koodin niiden pohjalta.'))
 }
 if(id==='rag'){
  ask('result','What did the system produce?','Mitä järjestelmä tuotti?')
  return [...project(t('Sandesh used RAG to give the AI the right instructions before it wrote code. In his Figma-to-WordPress project, LangChain retrieved relevant documentation from ChromaDB. The AI used it to generate editable WordPress blocks.\n\nHe also explored how AI agents can use RAG to automate software design in his ICICA 2026 research.','Sandesh käytti RAG-menetelmää, jotta tekoäly sai tarvittavat ohjeet ennen koodin kirjoittamista. Figma–WordPress-projektissa LangChain haki ohjeet ChromaDB:stä. Niiden avulla tekoäly loi muokattavia WordPress-lohkoja.\n\nICICA 2026 -tutkimuksessaan hän tarkasteli myös sitä, miten tekoälyagentit voivat hyödyntää RAG-menetelmää ohjelmistosuunnittelun automatisoinnissa.')), [t('Read about the research','Tutustu tutkimukseen'),'','','research']]
 }
 if(id==='result')return project(t('It generated code for 14 types of page sections. Editors could then update the content in WordPress using Gutenberg blocks.','Järjestelmä tuotti koodia 14 erilaiselle sivuosiolle. Sisällöntuottajat pystyivät muokkaamaan niitä WordPressin Gutenberg-editorissa.'))
 if(id==='vision'){
  ask('alerts','How did the alerts work?','Miten hälytykset toimivat?')
  return answer(t('At the University of Turku, Sandesh helped a TRON robot detect people and estimate how far away they were. He combined YOLO11n with an Intel RealSense depth camera and displayed readings in Grafana.','Turun yliopistossa Sandesh kehitti TRON-robotille kyvyn havaita ihmisiä ja arvioida etäisyyksiä. Hän yhdisti YOLO11n-mallin Intel RealSense -syvyyskameraan ja näytti mittaustulokset Grafanassa.'),'TRON · '+t('University of Turku','Turun yliopisto'),'job2')
 }
 if(id==='alerts')return answer(t('When the system detected fire or smoke, it sent an email alert automatically. Sandesh tested the alerts in the lab.','Kun järjestelmä havaitsi tulta tai savua, se lähetti automaattisesti sähköpostihälytyksen. Sandesh testasi hälytyksiä laboratoriossa.'),'TRON','job2')
 if(id==='copilot')return answer(t('He built Savo Info Agent in Microsoft Copilot Studio. It uses Savonia’s own resources to answer students’ questions about courses and campus services.','Hän rakensi Savo Info Agentin Microsoft Copilot Studiolla. Se vastaa opiskelijoiden kysymyksiin kursseista ja kampuksen palveluista Savonian omien aineistojen pohjalta.'),'Savo Info Agent','job3')
 ask('rag','How did he use RAG?','Miten hän käytti RAG-menetelmää?')
 return project(t('Sandesh built his Figma-to-WordPress pipeline in Python. He used LangChain to connect the AI agents to documentation in ChromaDB so they could generate WordPress code.','Sandesh toteutti Figma–WordPress-työkalun Pythonilla. LangChainin avulla tekoälyagentit hakivat ChromaDB:stä ohjeita WordPress-koodin tuottamiseen.'))
}
