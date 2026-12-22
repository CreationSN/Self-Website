// Persist only this tab's conversation. Never inject saved markup or rerun a model.
const historyKey='portfolio.chat.v1'
const clearChat=document.querySelector('#clearChat')
clearChat.textContent=fi?'Tyhjennä':'Clear chat'
clearChat.setAttribute('aria-label',fi?'Tyhjennä keskustelu':'Clear chat')
const welcome=[...log.children]
let transcript=[]
function saveChat(){
 try{
  if(transcript.length)sessionStorage.setItem(historyKey,JSON.stringify({turns:transcript,open:box.open,lang,reply:replyLang}))
  else sessionStorage.removeItem(historyKey)
 }catch{/* Private browsing or a full storage quota: continue in memory. */}
}
function resetChat(){
 transcript=[]
 currentSubject=priorSubject=lastCase=nextTurn=pendingChoice=null
 replyLang=lang
 customAnswer=false
 input.value=''
 log.replaceChildren(...welcome)
 log.scrollTop=0
 saveChat()
}
clearChat.onclick=()=>{resetChat();input.focus()}
function restoreChat(){
 try{
  const saved=JSON.parse(sessionStorage.getItem(historyKey)||'null')
  if(!saved)return
  if(!Array.isArray(saved.turns))throw Error()
  for(const entry of saved.turns){
   if(typeof entry.q!=='string'||entry.q.length>400||typeof entry.a!=='string')throw Error()
   const options=nextTurn?[nextTurn,...nextTurn.others||[]]:[]
   const choice=options[entry.index]
   // Rebuild references and suggestions from the trusted portfolio data.
   const matches=respond(entry.q,choice,lang)
   message(entry.q,'user')
   message(entry.a)
   appendSources(matches)
   transcript.push(entry)
  }
  appendChoices()
  if(saved.lang===lang&&['en','fi'].includes(saved.reply))replyLang=saved.reply
  if(saved.open&&transcript.length){
   opener=launcher
   box.show()
   launcher.setAttribute('aria-expanded','true')
   log.scrollTop=log.scrollHeight
  }
 }catch{resetChat()}
}
restoreChat()
window.addEventListener('pagehide',saveChat)
window.addEventListener('pageshow',e=>{
 if(e.persisted){
  transcript=[]
  currentSubject=priorSubject=lastCase=nextTurn=pendingChoice=null
  replyLang=lang
  log.replaceChildren(...welcome)
  if(box.open)box.close()
  restoreChat()
 }
})


// The intro can temporarily hide the dialog during a normal refresh.
if(box.open && document.body.classList.contains('loading')){
 const introObserver=new MutationObserver(()=>{
  if(!document.body.classList.contains('loading')){
   introObserver.disconnect()
   if(box.open)log.scrollTop=log.scrollHeight
  }
 })
 introObserver.observe(document.body,{attributes:true,attributeFilter:['class']})
}
