const {chromium}=require('playwright-core')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 const page=await b.newPage({reducedMotion:'reduce'})
 const url=require('url').pathToFileURL(require('path').join(__dirname,'index.html')).href
 const data={}
 for(const lang of ['en','fi','ne']){
 await page.goto(url+'?lang='+lang)
 data[lang]=await page.evaluate(()=>facts.map(([n,,t,id])=>[n,'',t,id]))
 }
 require('fs').writeFileSync(require('path').join(__dirname,'translations.js'),'const localized='+JSON.stringify(data))
 }finally{await b.close()}
})()
