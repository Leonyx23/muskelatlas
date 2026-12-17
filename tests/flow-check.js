// Prüft die Ablauf-Animation und lädt alle Organseiten ohne JS-Fehler. Aufruf: node tests/flow-check.js
const {chromium}=require('playwright'); const assert=require('assert');
(async()=>{
 const b=await chromium.launch(); const p=await b.newPage({viewport:{width:430,height:900}}); const errs=[];
 p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+__dirname+'/../index.html'); await p.waitForTimeout(2000);
 await p.evaluate(()=>demoOrganLook('Ren','f')); await p.waitForTimeout(300);
 await p.locator('section.ofld.olg').first().click(); await p.waitForTimeout(300);
 const fig=p.locator('section.ofld.olg figure.ofl').first();
 await fig.evaluate(f=>f.scrollIntoView());
 await fig.locator('.oflp').click();
 await p.waitForTimeout(150);
 assert.strictEqual(await fig.locator('.ofls').nth(0).evaluate(e=>e.classList.contains('on')),true,'Schritt 1 leuchtet');
 await p.waitForTimeout(2500);
 assert.strictEqual(await fig.locator('.ofls').nth(2).evaluate(e=>e.classList.contains('on')),true,'Schritt 3 leuchtet nach 2,5 s');
 assert.strictEqual(await fig.locator('.ofls.on').count(),1,'nur ein Schritt aktiv');
 await fig.locator('.oflp').click(); // Pause
 const n=await fig.locator('.ofls').count(); await fig.locator('.ofls').nth(n-1).click(); // springen
 assert.strictEqual(await fig.locator('.ofls').nth(n-1).evaluate(e=>e.classList.contains('on')),true,'Antippen springt');
 // horizontale Kette (ofh) hat auch Schritte
 const hz=await p.evaluate(()=>{ for(const o of Object.keys(ORGAN_MAP)){ for(const t of ['l','b','f','m']){ demoOrganLook(o,t); const h=document.querySelector('figure.ofh'); if(h) return h.querySelectorAll('.ofls').length; } } return -1; });
 assert.ok(hz>1,'horizontale Kette hat Schritte: '+hz);
 for(const o of await p.evaluate(()=>Object.keys(ORGAN_MAP))) for(const t of ['l','b','f','m']) await p.evaluate(([o,t])=>demoOrganLook(o,t),[o,t]);
 assert.deepStrictEqual(errs,[],'keine Fehler');
 console.log('OK'); await b.close();
})().catch(e=>{console.error('FAIL',e.message);process.exit(1);});
