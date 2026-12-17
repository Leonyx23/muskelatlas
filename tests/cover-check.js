// Aufdecken auf Organseiten: steht in einem Reiter nur ein Feld, ist es offen; bei mehreren Feldern bleibt es verdeckt. Aufruf: node tests/cover-check.js
const {chromium}=require('playwright'); const assert=require('assert');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+__dirname+'/../index.html'); await p.waitForTimeout(2000);
 const r=await p.evaluate(()=>{ delete store.cov; const out={single:0,multi:0,bad:[]};
   for(const o of Object.keys(ORGAN_MAP)) for(const t of ['l','b','v','f','m','k']){ demoOrganLook(o,t); if(OPG.tab!==t) continue;
     const secs=[...document.querySelectorAll('#opg .ofld')], cov=secs.filter(s=>s.hasAttribute('data-cov')).length;
     if(secs.length===1){ out.single++; if(cov) out.bad.push(o+'/'+t+' einzeln verdeckt'); }
     if(secs.length>1){ out.multi++; if(!cov) out.bad.push(o+'/'+t+' mehrere, nichts verdeckt'); } }
   return out; });
 console.log(JSON.stringify({single:r.single,multi:r.multi}));
 assert.ok(r.single>0 && r.multi>0,'beide Fälle kommen vor');
 assert.deepStrictEqual(r.bad,[]); assert.deepStrictEqual(errs,[]); console.log('OK'); await b.close(); })().catch(e=>{console.error('FAIL',e.message);process.exit(1);});
