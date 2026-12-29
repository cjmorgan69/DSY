// plays straight through; mode right|wrong. Reports progress and errors.
const {chromium}=require('playwright');
(async()=>{const [,,from,mode,w,h,stop]=process.argv;const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const c=await b.newContext({viewport:{width:+w,height:+h},reducedMotion:'reduce'});const p=await c.newPage();let bad=0;p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED/.test(m.text())){bad++;console.log(m.text().slice(0,200));}});p.on('pageerror',e=>{bad++;console.log('PAGEERR',e.message,e.stack.split('\n')[1])});p.on('response',r=>{if(r.status()>399)console.log(r.status(),r.url())});
await p.route('**/shared/gate.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));await p.route('**/fonts.g*/**',r=>r.abort());
await p.goto('http://localhost:8123/pov/chest-pain/?from='+from);await p.waitForSelector('#start:not([disabled])',{timeout:60000});await p.click('#start');
const seen=[];let idle=0,shots=0;const t0=Date.now();
while(Date.now()-t0<95000){
 const r=await p.evaluate(([mode])=>{const s=document.querySelector('#sheet');if(!s.hidden)return 'DEBRIEF '+s.querySelector('.score').textContent+' links:'+[...s.querySelectorAll('a')].map(a=>a.getAttribute('href')).join(' ');
  if(!document.querySelector('#fade').classList.contains('clear'))return 'fade';const P=document.querySelector('#panel');if(P.classList.contains('away'))return 'away';
  const over=P.scrollWidth>P.clientWidth+1?' HOVERFLOW':'';const h=(P.querySelector('h2')||P.querySelector('.line')||P.querySelector('.sub')||{}).textContent||'';const T=h.slice(0,60)+over;
  const seg=[...P.querySelectorAll('.swap li')].filter(l=>!l.querySelector('button[aria-pressed=true]'));if(seg.length&&!seg[0].querySelector('button').disabled){seg.forEach(l=>l.querySelectorAll('button')[mode==='wrong'?1:/Corpuls/.test(l.textContent)?1:0].click());return 'sort '+T;}
  const go=[...P.querySelectorAll('.go')].find(x=>!x.disabled);const opts=[...P.querySelectorAll('.opt:not([disabled])')];
  if(/history$/.test(h)&&opts.length&&(mode==='right'||!go)){opts[0].click();return 'interview';}
  const un=opts.filter(o=>o.getAttribute('aria-pressed')==='false');if(un.length){const want=un.filter(o=>mode==='wrong'&&/picks up/.test(h)?/dinner/.test(o.textContent):!/dinner|footy/.test(o.textContent));if(want.length){want.forEach(o=>o.click());return 'ticks '+T;}}
  if(go){go.click();return 'go '+T;}
  if(/Give your handover/.test(h)){const n=/Next: (\w)/.exec(P.textContent);const m={I:/^.I'm|I'm your/,S:/chest p/i,B:/angina/i,A:/On arrival/,W:/Two sprays/}[n[1]];const o=opts.find(x=>m.test(x.textContent)&&!(n[1]==='S'&&/^On arr|^Two/.test(x.textContent)))||opts[0];if(window.__l===n[1]+opts.length)return (window.__k=(window.__k||0)+1,opts[window.__k%opts.length].click(),'order retry');window.__l=n[1]+opts.length;o.click();return 'order '+n[1];}
  if(opts.length){const M=POV;let d;MODULE.panels.forEach(p=>p.blocks.forEach(b=>((b.breakpoint&&b.breakpoint.decisions)||[]).forEach(x=>{if(x.q===h)d=x;})));const right=d?d.options[d.answer]:null;const o=right?opts.find(x=>(x.textContent===right)===(mode==='right')):mode==='right'?opts.find(x=>/Chew it|Green carry/.test(x.textContent)):opts[opts.length-1];(o||opts[0]).click();return 'ask '+T;}
  const s1=document.querySelector('#spots .spot:not(.done)');if(s1){s1.click();return 'spot '+T;}return 'wait '+T;},[mode]).catch(e=>'EVAL '+e.message.slice(0,200));
 if(!/^(fade|away|wait)/.test(r)){if(seen[seen.length-1]!==r)seen.push(r);idle=0;}else if(++idle===120)console.log('STUCK',r);
 if(/^DEBRIEF/.test(r)){await p.waitForTimeout(500);await p.screenshot({path:'work/debrief_'+mode+'.png'});break;}if(stop&&r.includes(stop))break;
 await p.waitForTimeout(idle?250:130);}
console.log(from,mode,w+'x'+h,Math.round((Date.now()-t0)/1000)+'s errors',bad);console.log(seen.join(' | ').slice(0,+process.env.L||2600));await b.close();})().catch(e=>{console.log('ERR',e.message.slice(0,300));process.exit(1)});
