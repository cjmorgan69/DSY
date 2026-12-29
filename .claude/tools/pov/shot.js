const {chromium}=require('playwright');
// node shot.js from outprefix steps w h
(async()=>{const [,,from,pre,steps,w,h]=process.argv;const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:+(w||390),height:+(h||844)},hasTouch:true});p.on('console',m=>{if(!/GPU stall|ERR_FAILED|404/.test(m.text())&&/error|warn/i.test(m.type()))console.log(m.type(),m.text().slice(0,300))});p.on('pageerror',e=>console.log('PAGEERR',e.message,e.stack.split('\n')[1]));p.on('response',r=>{if(r.status()>399)console.log(r.status(),r.url())});p.on('requestfailed',r=>{if(!/font/.test(r.url()))console.log('FAIL',r.url())});
await p.route('**/shared/gate.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));await p.route('**/fonts.g*/**',r=>r.abort());
await p.goto('http://localhost:8123/pov/chest-pain/?from='+from);let n=0;const out='/tmp/claude-0/s/493378791705/scratchpad/work/'+pre;
await p.waitForSelector('#start:not([disabled])',{timeout:60000});await p.waitForTimeout(900);if(steps.includes('s'))await p.screenshot({path:out+(n++)+'.png'});await p.click('#start');
for(const s of steps.replace('s','').split(',').filter(Boolean)){ // number = wait ms, p=shot, c=continue, f=first spot, o=first option, A=all spots
 if(/^\d+$/.test(s))await p.waitForTimeout(+s);else if(s==='p')await p.screenshot({path:out+(n++)+'.png'});
 else if(s==='c'){await p.waitForSelector('#panel .go:not([disabled])',{timeout:12000});await p.$eval('#panel .go:not([disabled])',e=>e.click());}
 else if(s==='f'){await p.waitForSelector('.spot',{timeout:12000});if(await p.$('.spot:not(.done).edge')){await p.$eval('.spot:not(.done)',e=>e.click());await p.waitForTimeout(2500);}await p.$eval('.spot:not(.done)',e=>e.click());}
 else if(s[0]==='o'){const k=+s.slice(1)||0;await p.waitForSelector('#panel .opt:not([disabled])',{timeout:12000});await p.$$eval('#panel .opt:not([disabled])',(e,k)=>e[k].click(),k);}
 await p.waitForTimeout(60);}
await b.close();})().catch(e=>{console.log('ERR',e.message.slice(0,300));process.exit(1)});
