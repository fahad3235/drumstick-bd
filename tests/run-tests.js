"use strict";
const assert=require("assert");
const C=require("../js/core.js");
let pass=0;const ok=(name,fn)=>{fn();pass++;console.log("ok",name);};

ok("8 facts, bilingual, sourced",()=>{
  assert.strictEqual(C.FACTS.length,8);
  for(const f of C.FACTS)for(const k of["title","body","src"]){
    assert.ok(f[k].en.length>10&&f[k].bn.length>5,f.id+" "+k);}
  assert.strictEqual(new Set(C.FACTS.map(f=>f.id)).size,8);
});
ok("identity facts present",()=>{
  const b=C.FACTS[0].body.en;
  assert.ok(b.includes("Moringa oleifera")&&b.includes("10–12 m")&&b.includes("20–45 cm"));
});
ok("yield disagreement kept apart",()=>{
  const b=C.FACTS.find(f=>f.id==="yieldgap").body.en;
  assert.ok(b.includes("45–62")&&b.includes("27–38")&&b.includes("60–100")&&b.includes("150"));
});
ok("no medicine claims",()=>{
  const all=JSON.stringify(C.FACTS).toLowerCase();
  for(const w of["cures","cure ","treats","prevents cancer","lowers blood"])assert.ok(!all.includes(w),w);
  assert.ok(C.FACTS.find(f=>f.id==="nutrition").body.en.includes("not medicine"));
});
ok("8 types incl. lajna and PKM-1 warning",()=>{
  assert.strictEqual(C.TYPES.length,8);
  assert.ok(C.TYPES.some(x=>x.id==="lajna"&&x.name.en.includes("stenopetala")));
  assert.ok(C.TYPES.find(x=>x.id==="pkm1").name.en.includes("NOT a verified BD release"));
  assert.ok(C.TYPES.find(x=>x.id==="odc3").note.en.includes("no BARI release record"));
  for(const x of C.TYPES)assert.ok(x.name.bn.length&&x.note.bn.length,x.id);
});
ok("planner seasonal 10 trees @80",()=>{
  const r=C.planTrees(10,"seasonal",80);
  assert.deepStrictEqual([r.lowKg,r.highKg,r.lowTk,r.highTk,r.olderLowKg,r.olderHighKg],
    [450,620,36000,49600,600,1000]);
});
ok("planner year-round 4 trees @100",()=>{
  const r=C.planTrees(4,"yearround",100);
  assert.deepStrictEqual([r.lowKg,r.highKg,r.lowTk,r.highTk],[108,152,10800,15200]);
});
ok("planner rejects bad input",()=>{
  for(const args of[[0,"seasonal",80],[-1,"seasonal",80],[10,"older",80],[10,"x",80],[10,"seasonal",-5],[NaN,"seasonal",80]])
    assert.throws(()=>C.planTrees(...args));
});
ok("trees fit 33 decimal at 5m",()=>{
  const r=C.treesFit(33,5);
  assert.strictEqual(r.areaM2,1335.46);assert.strictEqual(r.trees,53);
});
ok("trees fit rejects bad input",()=>{
  assert.throws(()=>C.treesFit(0,5));assert.throws(()=>C.treesFit(33,0));assert.throws(()=>C.treesFit(-2,3));
});
ok("nutrition leaves 100g",()=>{
  const rows=C.nutrition("leaves",100);
  assert.strictEqual(rows.length,9);
  assert.strictEqual(rows.find(r=>r.key==="protein").value,9.4);
  assert.strictEqual(rows.find(r=>r.key==="calcium").value,185);
});
ok("nutrition pods 250g scales",()=>{
  const rows=C.nutrition("pods",250);
  assert.strictEqual(rows.find(r=>r.key==="vitc").value,352.5);
  assert.strictEqual(rows.find(r=>r.key==="energy").value,92.5);
});
ok("nutrition rejects bad input",()=>{
  assert.throws(()=>C.nutrition("root",100));assert.throws(()=>C.nutrition("pods",0));assert.throws(()=>C.nutrition("pods",NaN));
});
ok("date validation",()=>{
  assert.ok(C.validDateStr("2026-12-24","2026-12-24"));
  assert.ok(!C.validDateStr("2026-12-25","2026-12-24"));
  assert.ok(!C.validDateStr("2026-02-30","2026-12-24"));
  assert.ok(!C.validDateStr("24-12-2026","2026-12-24"));
});
ok("entry validation",()=>{
  assert.ok(C.validateEntry({date:"2026-12-01",kg:12.5,part:"pods",note:""},  "2026-12-24"));
  assert.ok(!C.validateEntry({date:"2999-01-01",kg:5,part:"pods",note:""},"2026-12-24"));
  assert.ok(!C.validateEntry({date:"2026-12-01",kg:0,part:"pods",note:""},"2026-12-24"));
  assert.ok(!C.validateEntry({date:"2026-12-01",kg:5,part:"root",note:""},"2026-12-24"));
  assert.ok(!C.validateEntry({date:"2026-12-01",kg:5,part:"pods",note:"x".repeat(201)},"2026-12-24"));
  assert.ok(!C.validateEntry(null,"2026-12-24"));
});
ok("quiz shape and scoring",()=>{
  assert.strictEqual(C.QUIZ.length,8);
  for(const q of C.QUIZ){assert.strictEqual(q.opts.length,3);assert.ok(q.a>=0&&q.a<3);assert.ok(q.q.bn.length);}
  assert.strictEqual(C.scoreQuiz(C.QUIZ.map(q=>q.a)),8);
  assert.strictEqual(C.scoreQuiz(C.QUIZ.map(()=>-1)),0);
  assert.strictEqual(C.scoreQuiz([0,1]),-1);
});
ok("bengali digits",()=>{
  assert.strictEqual(C.bnNum("733"),"৭৩৩");
  assert.strictEqual(C.bnNum("45-62"),"৪৫-৬২");
});
console.log(`\n${pass}/${pass} passed`);
