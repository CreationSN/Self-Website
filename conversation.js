// Page-local memory. Keep subject IDs only, never store visitor messages.
let currentSubject=null, priorSubject=null
function respond(raw,choice,restoreLanguage){
 const result=answerQuestion(raw,choice,restoreLanguage)
 const targets=[...new Set(result.map(r=>r[3]).filter(id=>/^(job\d+|case:\w+)$/.test(id)))]
 // The topic changes on a specific answer, not on a greeting or a list of suggestions.
 const subject=targets.length===1?targets[0]:null
 if(subject&&subject!==currentSubject){
  priorSubject=currentSubject
  currentSubject=subject
 }else if(!subject&&(targets.length>1||result.some(r=>['experience','work','what','soft'].includes(r[3])))){
  currentSubject=priorSubject=null
 }
 return result
}

function contextualTurn(q,soft,tools){
 if(/my business|our company|yritykseni|yritystäni|yrityksemme|kasv|help us|help me|hey\s?brighty|contact|yhteys|salary|palkka|password|secret/.test(q))return
 const previous=/previous (one|role|project|company)|one before|edellis/.test(q)
 const subject=previous?priorSubject:currentSubject
 const people=soft||/soft.?skill|teamwork|collaborat|communicat|yhteistyö|tiimissä|viestintä/.test(q)
 const technical=tools||/technolog|tech\b|software|programming language|libraries|database|^stack\b|technical skills|hard skills|skills did|skills were|taitoja|käytet|käyttikö|käytti|teknis|tietokant|ohjelmointi|tekniik/.test(q)
 const task=/what (did|does) (he|sandesh) (do|build|create|work on)|responsibilit|his role|his contribution|his tasks|what was (it|that)|mitä (hän|sandesh) (teki|rakensi|toteutti)|tehtäv|vastuu|rooli|tell me more about (it|that)|kerro lisää siitä/.test(q)
 const ref=/\b(there|it|that|this|those|then|here)\b|siellä|tuolla|siinä|siihen|siitä|kyseis|tuossa|tässä/.test(q)||previous
 const date=/when did|how long|milloin|kuinka kauan/.test(q)
 const outcome=/outcome|result|impact|lopputulos|tulok|tulos/.test(q)
 if(!people&&!technical&&!task&&!date&&!outcome)return
 if(!ref&&!/^(and |entä |what |which |how |his |did |tools|tech|stack|software|skills|mitä |mitkä |miten |työkalu|teknolog|millä |soft skills)/.test(q))return
 if(!subject)return ref?'clarify:':null
 if(subject.startsWith('job')){
  const id=subject.slice(3)
  return (people?'people:':date?'dates:':technical?'tools:':'role:')+id
 }
 const id=subject.slice(5)
 if(people||date){
  const role={tron:2,copilot:3,figma:4}[id]
  if(role!=null)return (people?'people:':'dates:')+role
  return 'unknown:'+id
 }
 return (technical?'stack:':outcome?'outcome:':'case:')+id
}


let portfolioProjects={}
// Read the same role, skill and project data as the visible portfolio.
const employers=[
 /nubedian|current (job|role)|work.*(?:now|currently)|tällä hetkellä|nykyinen työ|tekee nyt/,
 /target events|electric sunset/,/university of turku|turun yliop|turku/,/savonia uas|savonia university|savonia-ammattikorkea|\bsavonia\b(?! science| tiedekerho)/,
 /ahooy/,/\bbato/,/we\s?are solution/,/nordes/,/true north/,/city of kuopio|kuopion kaupung|kuopion kaupun/,/o\s?foundation/,/quadrum/,/science club|tiedekerho/,/somarjun/,/infocyst/,/rolacon/,/softech/
]
const projectNames={figma:/figma.{0,12}wordpress|figma project|figma-projek/,infotron:/infotron/,webfitlab:/web\s*fit\s*lab/,tron:/\btron\b/,telegram:/telegram/,pielispakari:/pielispakari/,copilot:/savo info|copilot studio[ -]+agent/}
const growthPlans=[
 [3,/support|customer service|faq|asiakaspalvel|tukipyy|chatbot/,
 'Reduce support work','Kevennä asiakaspalvelua',
 'Sandesh could build an assistant that answers frequent questions from your help articles and hands uncertain cases to a person. Start with ten common questions and compare response times and repeat requests.',
 'Sandesh voisi rakentaa avustajan, joka vastaa ohjeidenne perusteella ja siirtää epäselvät kysymykset ihmiselle. Aloittakaa kymmenestä yleisestä kysymyksestä ja seuratkaa vastausaikoja sekä uusintayhteydenottoja.'],
 [4,/automat|manual|repetitive|save time|käsityö|rutiin|sääst/,
 'Automate repetitive tasks','Automatisoi rutiineja',
 'Sandesh could turn incoming requests into structured drafts using your own instructions. Your team would approve each one. Try it on one workflow and compare time spent and corrections per request.',
 'Sandesh voisi tehdä saapuvista pyynnöistä luonnoksia ohjeidenne perusteella. Tiiminne tarkistaisi ne ennen käyttöä. Kokeilkaa yhtä työvaihetta ja mitatkaa siihen kuluvaa aikaa ja korjausten määrää.'],
 [5,/book|hotel|clinic|salon|restaurant|varau|hotell|ravintol/,
 'Get more bookings','Lisää varauksia',
 'Sandesh could connect a multilingual assistant to your service list and booking page. It could explain options and guide visitors to an available slot. Compare completed bookings per visitor before and after the pilot.',
 'Sandesh voisi yhdistää monikielisen avustajan palvelulistaanne ja ajanvaraukseenne. Avustaja auttaisi valitsemaan palvelun ja löytämään vapaan ajan. Verratkaa varausten osuutta käynneistä ennen kokeilua ja sen jälkeen.'],
 [3,/shop|store|e-?commerce|retail|kaup/,
 'Help shoppers choose','Auta ostajaa valitsemaan',
 'Sandesh could build a shopping assistant that compares products using your catalog and explains delivery and returns. Test it on one category and track completed purchases and returns.',
 'Sandesh voisi rakentaa ostoavustajan, joka vertailee tuotteita tuotetietojenne perusteella ja kertoo toimituksista ja palautuksista. Kokeilkaa yhtä tuoteryhmää ja seuratkaa ostoja sekä palautuksia.'],
 [8,/lead|sale|conversion|enquir|myynt|liid|tarjous/,
 'Find more customers','Hanki lisää asiakkaita',
 'Sandesh could add an AI guide to your service page. It would answer questions from your pricing and service guides, then help interested visitors request a quote. Track qualified enquiries per 100 visits.',
 'Sandesh voisi lisätä palvelusivullenne tekoälyavustajan. Se vastaisi hinnaston ja palvelukuvausten pohjalta ja auttaisi tekemään tarjouspyynnön. Seuratkaa sopivien tarjouspyyntöjen määrää sataa käyntiä kohti.']
]
function portfolioReply(q,choice,previous){
 if(replyLang==='ne'||/password|secret|salasana|private address|salary|palkka/.test(q))return
 const fi=replyLang==='fi', say=(a,b)=>fi?b:a
 const row=(text,title='',id='')=>[[title,'',text,id]]
 const action=(id,label)=>({id,label,language:replyLang})
 function offer(...items){nextTurn={...items[0],others:items.slice(1)}}
 const job=i=>action('role:'+i,roles[i][0])
 const demo=k=>action('case:'+k,portfolioProjects[k].title[replyLang])
 const start=action('start:',say('How would we get started?','Miten pääsisimme alkuun?'))
 const grow=action('growth:',say('How could AI help my business grow?','Miten tekoäly voisi auttaa yritystäni kasvamaan?'))
 const plan=i=>action('plan:'+i,growthPlans[i][fi?3:2])
 const org=/ahooy/.test(q)?4:employers.findIndex(re=>re.test(q))
 const key=Object.keys(projectNames).find(k=>projectNames[k].test(q))
 const soft=/soft skill|people skill|interpersonal|pehme|työelämätai|vuorovaikutustai|tiimityö/.test(q)
 const tools=/built with|tech stack|technologies|what did he use|mill[äa] h[äa]n|mitä hän käytti|tool|stack|technolog|software used|framework|työkalu|tekniik|teknolog|väline|ohjelmisto|skills used|taitoja/.test(q)
 const options=previous?[previous,...previous.others||[]]:[]
 const typed=options.find(o=>o.label.toLowerCase().replace(/[?.!]$/,'')===q.replace(/[?.!]$/,''))
 let cmd=choice||typed
 // Resolve typed follow-ups even when the previous answer offered no matching button.
 const namedTopic=topics.some(t=>t[1].test(q))||/wordpress|stripe|docker|fastapi|javascript|php|html|figma|thesis|opinnäyt|hey\s?brighty/.test(q)
 if(!cmd&&org<0&&!key&&!namedTopic){
  const follow=contextualTurn(q,soft,tools)
  if(follow)cmd=action(follow,q)
 }
 if(!cmd&&previous?.id.includes(':')&&org<0&&!key){
  if(/^(yes|sure|yes please|please|show me|tell me more|kyllä|joo|kerro lisää|näytä)[.!? ]*$/.test(q))cmd=previous
  else if(soft)cmd=options.find(o=>o.id.startsWith('people:'))
  else if(tools)cmd=options.find(o=>/^(tools|stack):/.test(o.id))
  else if(/^(which project|what project|example|show an example|missä projektissa|esimerkki|näytä esimerkki)/.test(q))cmd=options.find(o=>/^(case|role):/.test(o.id))
  else if(/how (do|can|would) we start|miten aloit/.test(q))cmd=options.find(o=>o.id==='start:')
 }
 if(cmd&&!cmd.id.includes(':'))return
 if(/^(what is his|how much|what does he charge|mikä on hänen).*(price|rate|charge|salary|hinta|palkka)/.test(q))return
 let [intent,value]=(cmd?.id||'').split(':')
 if(!intent&&/heys?brighty/.test(q)){
  offer(grow)
  return row(say('Sandesh is developing HeyBrighty, an AI platform for customer loyalty and business growth. His profile doesn’t list its technology stack yet.','Sandesh kehittää HeyBrighty-nimistä tekoälyalustaa asiakasuskollisuuden ja liiketoiminnan kasvun tueksi. Hänen profiilissaan ei vielä kerrota sen teknologioista.'),'Sandesh · LinkedIn','contact')
 }
 const business=/business|my company|our company|help us|help me|grow|our (team|shop|store)|my (shop|store|restaurant)|yrity|kasv|liiketoim|kauppaani|meidän|meitä/.test(q)
 const sector=growthPlans.findIndex(p=>p[1].test(q))
 if(!intent&&org<0&&!key&&(business||sector>=0&&/could|can he help|can you help|voisi|auttaa|our |my |^more |^more$|^lisää |^automate|^sales|^support|^marketing|^myynti|^asiakaspalvelu|^automaatio/.test(q))){
  intent=sector<0?'growth':'plan';value=sector
 }
 if(intent==='clarify'){
  offer(action('projects:',say('Show projects','Näytä projektit')))
  return row(say('Which company or project do you mean? You can type its name.','Mitä yritystä tai projektia tarkoitat? Voit kirjoittaa sen nimen.'),say('Experience','Työkokemus'),'experience')
 }
 if(intent==='growth'){
  offer(plan(4),plan(0),plan(1))
  return row(say('Where are you losing time or customers? Sandesh could help visitors choose a service, answer routine questions from your own guides or automate follow-up work. Which goal matters most to you?','Missä aikaa kuluu tai asiakkaita jää matkan varrelle? Sandesh voisi auttaa kävijöitä valitsemaan palvelun, vastata kysymyksiin ohjeidenne pohjalta tai automatisoida rutiineja. Mikä on teille tärkeintä?'),say('Explore services','Tutustu palveluihin'),'what')
 }
 if(intent==='plan'){
  const p=growthPlans[value],i=p[0]
  offer(action('role:'+i,say('What did he do at ','Mitä hän teki organisaatiossa ')+roles[i][0]+'?'),start)
  return row(p[fi?5:4],say('Related experience','Aiempi kokemus')+' · '+roles[i][0],'job'+i)
 }
 if(intent==='start')return row(say('Send Sandesh one example of a task, how long it takes and what a good result would look like. He can help you choose a small pilot and a way to measure it.','Kerro Sandeshille yhdestä tehtävästä, siihen kuluvasta ajasta ja toivotusta tuloksesta. Hän voi auttaa valitsemaan pienen kokeilun ja sopivan mittarin.'),'Sandesh · '+say('Contact','Yhteystiedot'),'contact')
 if(!intent&&org>=0&&(!key||/what did he do at|organisaatiossa/.test(q))){intent=soft?'people':tools?'tools':'role';value=org}
 if(!intent&&key){intent=tools?'stack':'case';value=key}
 if(['role','tools','people','dates'].includes(intent)){
  const i=Number(value),name=roles[i][0],entry=localized[replyLang][15+i][2]
  const detail=entry.replace(/^.*?\)\. /,'')
  const skills=contributions[replyLang][i][2]
  const what=fi?'Sandesh '+detail[0].toLowerCase()+detail.slice(1):detail.replace(/^He /,'Sandesh ').replace(/^His /,'Sandesh’s ')
  const stack=(roleTools[i]?say('He used ','Hän käytti seuraavia työkaluja ja tekniikoita: ')+roleTools[i].replaceAll(' · ',', ')+(i===1?say(' and social media platforms',', sosiaalinen media'):'')+'.':say('His portfolio doesn’t name the software for this role.','Tämän tehtävän ohjelmistoja ei nimetä portfoliossa.'))+'\n\n'+say('Skills he applied','Työssä käytetyt taidot')+' · '+skills
  const alt=intent==='role'?action('tools:'+i,say('What tools and technical skills did he use?','Mitä työkaluja ja taitoja hän käytti?')):action('role:'+i,say('What did he do there?','Mitä hän teki siellä?'))
  const related={2:'tron',3:'copilot',4:'figma'}[i]
  const toolQuestion=action('tools:'+i,say('Which tools did he use?','Mitä työkaluja hän käytti?'))
  const peopleQuestion=action('people:'+i,say('Which soft skill did he use here?','Mitä työelämätaitoa hän käytti tässä työssä?'))
  offer(alt,intent==='people'?toolQuestion:peopleQuestion,related?demo(related):grow)
  return row(name+'\n'+(intent==='dates'?entry.slice(entry.indexOf('(')+1,entry.indexOf('). ')):intent==='tools'?stack:intent==='people'?peopleExample(i,replyLang):what),say('View experience','Katso työkokemus')+' · '+name,'job'+i)
 }
 if(['case','stack','outcome','unknown'].includes(intent)){
  const p=portfolioProjects[value],title=p.title[replyLang]
  const brief=p.brief[replyLang].replace('I made myself','Sandesh created').replace('I built','Sandesh built').replace('itse tekemäni','Sandeshin tekemä').replace('jonka rakensin ja jota hioin','jonka Sandesh rakensi ja jota hän kehitti')
  const description=intent==='unknown'?say('That detail isn’t documented for this project.','Tätä tietoa ei ole mainittu projektin kuvauksessa.'):
   intent==='outcome'?p.outcome[replyLang].replace(/^My /,'Sandesh’s ').replace(/^I tested/,'Sandesh tested'):
   intent==='stack'?p.tools[replyLang].join(value==='webfitlab'?'\n':' · ')+'\n\n'+say('Skills','Taidot')+' · '+p.skills[replyLang].join(' · '):brief
  offer(intent==='case'?action('stack:'+value,say('What tools did he use?','Mitä työkaluja hän käytti?')):action('case:'+value,say('What did he build?','Mitä hän rakensi?')),grow)
  return row(title+'\n'+description,say('Open project','Avaa projekti')+' · '+title,'case:'+value)
 }
 if(intent==='projects'||/what projects|which projects|show.*projects|mitä projekteja|millaisia projekteja/.test(q)&&!topics.some(t=>t[1].test(q))&&!/\b(wordpress|stripe|javascript|php|html|fastapi)\b/.test(q)||/^(show |show me |what are |tell me about |näytä |kerro )?(his |sandesh.s |sandeshin |hänen )?(projects?|portfolio|projektit|projekteista)[?.! ]*$/.test(q)){
  offer(...Object.keys(portfolioProjects).map(demo))
  return row(say('Which project would you like to explore?','Mihin projektiin haluat tutustua?'),say('All projects','Kaikki projektit'),'work')
 }
 if(soft||/soft skills?|teamwork|leadership|listening|collaboration|pehmeät taidot|kuuntelu|yhteistyö|johtaminen/.test(q)){
  offer(job(14),job(15),job(5))
  return row(say('Sandesh listened to clients at Infocyst, refined campaign designs with the marketing team at Rolacon and led the website and dashboard project at Bato. Which example interests you?','Sandesh kuunteli asiakkaita Infocystillä, kehitti kampanjoita markkinointitiimin kanssa Rolaconilla ja johti Baton verkkosivuston ja hallintapaneelin toteutusta. Mikä esimerkki kiinnostaa?'),say('Soft skills','Yhteistyötaidot'),'soft')
 }
 if(choice||topics.some(t=>t[1].test(q))||previous&&!previous.id.includes(':')&&/^(yes|kyllä|joo|which project|missä projektissa|sure|please)/.test(q))return
 const matches=[]
 const includes=word=>{
  const normalized=word.toLowerCase()
  const query=' '+q.replace(/[?!.,]/g,' ')+' '
  return ['','a','ä','ia','iä','in',':tä',':ta','ista','istä'].some(end=>query.includes(' '+normalized+end+' '))
 }
 for(let i=0;i<roles.length;i++){
  const people=peopleSkills[i][fi?2:0]
  if(includes(people)){offer(job(i),grow);return row(peopleExample(i,replyLang),roles[i][0],'job'+i)}
  const tags=[roleTools[i],contributions.en[i][2],contributions.fi[i][2]].join(' · ').split(' · ').filter(Boolean)
  const hit=tags.find(includes)
  if(hit)matches.push([hit,job(i)])
 }
 for(const [k,p] of Object.entries(portfolioProjects)){
  const hit=[...p.tools.en,...p.tools.fi,...p.tools.en.flatMap(t=>t.split(/ · |, /)),...p.skills.en,...p.skills.fi].find(includes)
  if(hit)matches.push([hit,demo(k)])
 }
 if(!matches.length&&/teams|social media|sosiaalinen media/.test(q))matches.push(['Microsoft Teams · Meta',job(1)])
 if(!matches.length&&/\bros\b|jetson|bytetra|realsense/.test(q))matches.push(['ROS Noetic · Jetson Orin NX',job(2)])
 if(!matches.length&&/figma|gutenberg|deepseek|streamlit/.test(q))matches.push(['Figma · WordPress',job(4)])
 if(!matches.length&&/docker/.test(q)){
  offer(action('projects:',say('Show his projects','Näytä hänen projektinsa')))
  return row(say('Yes. Sandesh lists Docker among his tools, but his profile doesn’t identify a specific deployment.','Kyllä. Sandesh mainitsee Dockerin työkalujensa joukossa, mutta profiilissa ei nimetä tiettyä käyttökohdetta.'),say('About Sandesh','Tietoa Sandeshista'),'about')
 }
 if(!matches.length&&/photoshop|indesign|illustrator|adobe/.test(q)){
  offer(job(14),job(11))
  return row(say('Sandesh’s CV lists Photoshop, Illustrator and InDesign. The portfolio names Illustrator for Quadrum and Adobe Creative Suite for Infocyst.','Sandesh mainitsee ansioluettelossaan Photoshopin, Illustratorin ja InDesignin. Hän käytti Illustratoria Quadrumilla ja Adobe Creative Suitea Infocystillä.'),say('Experience','Työkokemus'),'experience')
 }
 if(matches.length){
  offer(...matches.slice(0,5).map(m=>m[1]))
  return row(say('Yes. Here’s where Sandesh has used ','Kyllä. Sandeshin osaamisesta löytyy esimerkkejä aiheesta ')+matches[0][0]+'. '+say('Choose an example to see his contribution.','Valitse esimerkki, niin kerron hänen osuudestaan.'))
 }
 if(/^(does he know|does sandesh know|has he used|osaako hän käyttää|tunteeko hän|onko hän käyttänyt)/.test(q)){
  offer(action('projects:',say('Show his projects','Näytä hänen projektinsa')))
  return row(say('I couldn’t verify that skill in Sandesh’s portfolio. You can ask him directly or explore his projects.','En löytänyt tästä taidosta tietoa Sandeshin portfoliosta. Voit kysyä häneltä suoraan tai tutustua projekteihin.'),say('Contact Sandesh','Ota yhteyttä'),'contact')
 }
 if(/skills?|tools?|experience|career|expertise|taido|taidot|työkalu|osaami|osaa|kokemu|työhist|projects|projekte/.test(q)){
  offer(action('projects:',say('Which projects has he built?','Mitä projekteja hän on tehnyt?')),job(2),job(4),job(5))
  return row(say('Sandesh has worked across AI, web development, project management and visual design. He built a robot vision system in Turku and turned Figma designs into WordPress blocks for his thesis. Which part interests you?','Sandeshilla on kokemusta tekoälystä, verkkokehityksestä, projektinhallinnasta ja visuaalisesta suunnittelusta. Turussa hän kehitti robotin konenäköä ja opinnäytetyössään hän muunsi Figma-suunnitelmia WordPress-lohkoiksi. Mikä sinua kiinnostaa?'),say('Explore all 17 roles','Tutustu kaikkiin 17 tehtävään'),'experience')
 }
}
