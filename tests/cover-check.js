// Aufdecken: standardmäßig nichts verdeckt; auch bei „Alle verdecken“ bleiben Felder mit nur einem Eintrag offen. Aufruf: node tests/cover-check.js
const {chromium}=require('playwright'); const assert=require('assert');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+__dirname+'/../index.html'); await p.waitForTimeout(2000);
 await p.evaluate(()=>{ delete store.cov; demoOrganLook('Ren','l'); }); await p.waitForTimeout(200);
 assert.strictEqual(await p.locator('.ofld[data-cov]').count(),0,'standardmäßig nichts verdeckt');
 await p.evaluate(()=>{ store.cov={...(store.cov||{}),organs:covKeys().map(x=>x[0])}; demoOrganLook('Ren','l'); }); await p.waitForTimeout(200);
 const r=await p.evaluate(()=>[...document.querySelectorAll('.ofld')].map(s=>({cov:s.hasAttribute('data-cov'),single:!!s.querySelector('.obody > p.ocore1:only-child')||s.querySelectorAll('.obody .plink').length===1})));
 assert.ok(r.some(x=>x.cov),'mehrteilige Felder lassen sich verdecken');
 assert.ok(r.every(x=>!(x.single&&x.cov)),'einteilige Felder nie verdeckt: '+JSON.stringify(r));
 assert.deepStrictEqual(errs,[]); console.log('OK'); await b.close(); })().catch(e=>{console.error('FAIL',e.message);process.exit(1);});
