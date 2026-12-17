// Fußrückenmuskeln erscheinen in der Ansicht von dorsal (gespiegelter Fuß), Sohlenmuskeln bleiben plantar. Aufruf: node tests/foot-dorsal-check.js
const {chromium}=require('playwright'); const assert=require('assert');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+__dirname+'/../index.html'); await p.waitForTimeout(2000);
 const r=await p.evaluate(()=>{ useSubject('muscles'); const f=l=>skelFor(M.find(m=>m.lat===l)); return ['M. extensor digitorum brevis','M. extensor hallucis brevis','M. abductor hallucis'].map(l=>{ const x=f(l); return {note:x.note, flip:/class="flipd"/.test(x.svg)}; }); });
 assert.match(r[0].note,/von dorsal/); assert.ok(r[0].flip);
 assert.match(r[1].note,/von dorsal/); assert.ok(r[1].flip);
 assert.match(r[2].note,/von plantar/); assert.ok(!r[2].flip);
 assert.deepStrictEqual(errs,[]); console.log('OK'); await b.close(); })().catch(e=>{console.error('FAIL',e.message);process.exit(1);});
