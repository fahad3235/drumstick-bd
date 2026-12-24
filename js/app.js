"use strict";
const $=id=>document.getElementById(id);
let lang=localStorage.getItem("drumstick-lang")==="bn"?"bn":"en";
let tab="guide";
const T={
 subtitle:{en:"Sajna / moringa (Moringa oleifera) in Bangladesh — offline, source-labelled, disagreeing figures kept apart.",bn:"বাংলাদেশে সজনে / মরিঙ্গা (Moringa oleifera) — অফলাইন, উৎস-চিহ্নিত, অমিল হিসাব আলাদা রাখা।"},
 foot:{en:"Drumstick BD · MUSE Project Factory run #733 · Works fully offline; your log and favourites stay in this browser only. Food and farming information only — not medical advice; confirm doses and prices locally.",bn:"Drumstick BD · MUSE Project Factory রান #৭৩৩ · সম্পূর্ণ অফলাইনে চলে; আপনার লগ ও পছন্দ শুধু এই ব্রাউজারেই থাকে। শুধু খাবার ও চাষের তথ্য — চিকিৎসা পরামর্শ নয়; মাত্রা ও দাম স্থানীয়ভাবে নিশ্চিত করুন।"},
 tabs:{guide:{en:"Guide",bn:"গাইড"},types:{en:"Types & varieties",bn:"ধরন ও জাত"},planner:{en:"Planner",bn:"প্ল্যানার"},nutrition:{en:"Nutrition",bn:"পুষ্টি"},log:{en:"Harvest log",bn:"সংগ্রহ লগ"},quiz:{en:"Quiz",bn:"কুইজ"}},
 source:{en:"Source: ",bn:"উৎস: "},
 search:{en:"Search types and varieties",bn:"ধরন ও জাত খুঁজুন"},
 favOnly:{en:"Favourites only",bn:"শুধু পছন্দের"},
 noMatch:{en:"No type or variety matches. Try another word.",bn:"কোনো ধরন বা জাত মেলেনি। অন্য শব্দ চেষ্টা করুন।"},
 kind:{type:{en:"Type",bn:"ধরন"},variety:{en:"Variety",bn:"জাত"},use:{en:"Use",bn:"ব্যবহার"}},
 trees:{en:"Number of bearing trees",bn:"ফলধরা গাছের সংখ্যা"},
 treeType:{en:"Tree type (2020 study ranges)",bn:"গাছের ধরন (২০২০-এর গবেষণার পরিসর)"},
 seasonal:{en:"Seasonal sajna — 45–62 kg/tree/year",bn:"মৌসুমি সজনে — বছরে গাছপ্রতি ৪৫–৬২ কেজি"},
 yearround:{en:"Year-round type — 27–38 kg/tree/year",bn:"বারোমাসি ধরন — বছরে গাছপ্রতি ২৭–৩৮ কেজি"},
 price:{en:"Your expected price (Tk per kg pods)",bn:"আপনার প্রত্যাশিত দাম (টাকা/কেজি শুঁটি)"},
 calc:{en:"Calculate",bn:"হিসাব করুন"},
 invalid:{en:"Please enter valid numbers (trees above 0, price 0 or more).",bn:"সঠিক সংখ্যা দিন (গাছ ০-এর বেশি, দাম ০ বা বেশি)।"},
 land:{en:"Land (decimal / shatak)",bn:"জমি (শতাংশ / ডেসিমাল)"},
 spacing:{en:"Spacing (metre × metre, square)",bn:"দূরত্ব (মিটার × মিটার, বর্গাকার)"},
 fitBtn:{en:"How many trees fit?",bn:"কয়টি গাছ ধরবে?"},
 part:{en:"Part",bn:"অংশ"},leaves:{en:"Raw leaves",bn:"কাঁচা পাতা"},pods:{en:"Raw pods",bn:"কাঁচা শুঁটি"},
 grams:{en:"Amount (grams)",bn:"পরিমাণ (গ্রাম)"},
 nutNote:{en:"USDA FoodData Central, raw, per 100 g, scaled to your amount. India's IFCT 2017 gives different leaf values (protein 6.41 g, calcium 314 mg, vitamin C 108 mg per 100 g) — different samples and methods. Food information only, not medical advice.",bn:"USDA FoodData Central, কাঁচা, প্রতি ১০০ গ্রাম, আপনার পরিমাণ অনুযায়ী বাড়ানো। ভারতের IFCT ২০১৭ পাতার ভিন্ন মান দেয় (প্রোটিন ৬.৪১ গ্রাম, ক্যালসিয়াম ৩১৪ মিগ্রা, ভিটামিন সি ১০৮ মিগ্রা প্রতি ১০০ গ্রাম) — ভিন্ন নমুনা ও পদ্ধতি। শুধু খাবারের তথ্য, চিকিৎসা পরামর্শ নয়।"},
 logDate:{en:"Date",bn:"তারিখ"},logKg:{en:"Harvest (kg)",bn:"সংগ্রহ (কেজি)"},logPart:{en:"Part",bn:"অংশ"},
 logNote:{en:"Note (optional, max 200 characters)",bn:"নোট (ঐচ্ছিক, সর্বোচ্চ ২০০ অক্ষর)"},
 logAdd:{en:"Add entry",bn:"যোগ করুন"},
 logEmpty:{en:"No harvest entries yet. Add your first picking above.",bn:"এখনো কোনো সংগ্রহের এন্ট্রি নেই। ওপরে প্রথম সংগ্রহ যোগ করুন।"},
 logBad:{en:"Entry rejected: use a real date not in the future and kg above 0.",bn:"এন্ট্রি বাতিল: ভবিষ্যতের নয় এমন আসল তারিখ ও ০-এর বেশি কেজি দিন।"},
 logTotal:{en:"Total logged",bn:"মোট লগ করা"},
 exportBtn:{en:"Export JSON",bn:"JSON রপ্তানি"},importBtn:{en:"Import JSON",bn:"JSON আমদানি"},
 eraseLabel:{en:"Type DELETE to erase the whole log",bn:"পুরো লগ মুছতে DELETE লিখুন"},
 eraseBtn:{en:"Erase log",bn:"লগ মুছুন"},
 importBad:{en:"Import failed: not a valid Drumstick BD log file.",bn:"আমদানি ব্যর্থ: বৈধ Drumstick BD লগ ফাইল নয়।"},
 quizBtn:{en:"Check answers",bn:"উত্তর যাচাই করুন"},
 quizBest:{en:"Best score saved on this device",bn:"এই ডিভাইসে সংরক্ষিত সেরা স্কোর"}
};
const t=k=>T[k][lang];
const num=v=>{const s=Number(v).toLocaleString("en-US",{maximumFractionDigits:2});return lang==="bn"?bnNum(s):s;};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderTabs(){
  $("tabs").innerHTML=Object.keys(T.tabs).map(k=>`<button type="button" role="tab" data-tab="${k}" aria-selected="${tab===k}">${T.tabs[k][lang]}</button>`).join("");
  document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
  $("subtitle").textContent=t("subtitle");$("foot").textContent=t("foot");
  $("langBtn").textContent=lang==="en"?"বাংলা":"English";
  document.documentElement.lang=lang==="bn"?"bn":"en";
}
function viewGuide(){
  $("app").innerHTML=`<div class="grid">${FACTS.map(f=>`<article class="card"><h3>${esc(f.title[lang])}</h3><p>${esc(f.body[lang])}</p><p class="src">${t("source")}${esc(f.src[lang])}</p></article>`).join("")}</div>`;
}
function getFavs(){try{return JSON.parse(localStorage.getItem("drumstick-favs"))||[];}catch{return[];}}
function viewTypes(){
  $("app").innerHTML=`<div class="searchbar"><div><label for="q">${t("search")}</label><input id="q" type="search"></div>
  <label class="check"><input id="favOnly" type="checkbox"> ${t("favOnly")}</label></div><div id="list" class="grid" style="margin-top:1rem"></div>`;
  const draw=()=>{
    const q=$("q").value.trim().toLowerCase(),favOnly=$("favOnly").checked,favs=getFavs();
    const rows=TYPES.filter(x=>(!favOnly||favs.includes(x.id))&&
      (x.name.en+" "+x.name.bn+" "+x.note.en+" "+x.note.bn).toLowerCase().includes(q));
    $("list").innerHTML=rows.length?rows.map(x=>`<article class="card"><button class="fav" data-fav="${x.id}" aria-label="favourite">${favs.includes(x.id)?"★":"☆"}</button><span class="tag">${T.kind[x.kind][lang]}</span><h3>${esc(x.name[lang])}</h3><p>${esc(x.note[lang])}</p></article>`).join("")
      :`<p class="empty">${t("noMatch")}</p>`;
    document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{
      let f=getFavs();f=f.includes(b.dataset.fav)?f.filter(i=>i!==b.dataset.fav):[...f,b.dataset.fav];
      localStorage.setItem("drumstick-favs",JSON.stringify(f));draw();});
  };
  $("q").oninput=draw;$("favOnly").onchange=draw;draw();
}
function viewPlanner(){
  $("app").innerHTML=`<div class="card"><div class="row">
  <div><label for="trees">${t("trees")}</label><input id="trees" type="number" min="1" value="10"></div>
  <div><label for="ttype">${t("treeType")}</label><select id="ttype"><option value="seasonal">${t("seasonal")}</option><option value="yearround">${t("yearround")}</option></select></div>
  <div><label for="price">${t("price")}</label><input id="price" type="number" min="0" value="80"></div></div>
  <button class="btn" id="pBtn" type="button">${t("calc")}</button><div id="pOut"></div></div>
  <div class="card" style="margin-top:1rem"><div class="row">
  <div><label for="dec">${t("land")}</label><input id="dec" type="number" min="0" step="any" value="33"></div>
  <div><label for="spacing">${t("spacing")}</label><select id="spacing">
    <option value="3">3 × 3 m</option><option value="4">4 × 4 m</option><option value="5" selected>5 × 5 m</option></select></div></div>
  <button class="btn" id="fBtn" type="button">${t("fitBtn")}</button><div id="fOut"></div></div>`;
  $("pBtn").onclick=()=>{
    try{
      const r=planTrees(Number($("trees").value),$("ttype").value,Number($("price").value));
      $("pOut").innerHTML=`<div class="out"><p><strong>${num(r.lowKg)}–${num(r.highKg)} kg</strong> ${lang==="bn"?"শুঁটি/বছর (২০২০-এর গবেষণার পরিসর)":"pods/year (2020 study range)"} · <strong>Tk ${num(r.lowTk)}–${num(r.highTk)}</strong> ${lang==="bn"?"আপনার দামে, খরচ বাদে নয়":"at your price, before costs"}</p>
      <p>${lang==="bn"?`আলাদা রাখা পুরনো হিসাব (রহিম ও অন্যান্য, ২০১৩: গাছপ্রতি ৬০–১০০ কেজি) অনুযায়ী হতো ${num(r.olderLowKg)}–${num(r.olderHighKg)} কেজি — গড় করা হয়নি। বয়স, জাত ও যত্নে ফলন অনেক বদলায়।`:`The older figure kept apart (Rahim et al. 2013: 60–100 kg/tree) would give ${num(r.olderLowKg)}–${num(r.olderHighKg)} kg — not averaged. Yield varies greatly with age, variety and care.`}</p></div>`;
    }catch{$("pOut").innerHTML=`<p class="err">${t("invalid")}</p>`;}
  };
  $("fBtn").onclick=()=>{
    try{
      const r=treesFit(Number($("dec").value),Number($("spacing").value));
      $("fOut").innerHTML=`<div class="out"><p><strong>${num(r.trees)}</strong> ${lang==="bn"?`টি গাছ ধরবে (${num(r.areaM2)} বর্গমিটার জমিতে, বর্গাকার দূরত্বে; সীমানা ও পথের জায়গা বাদ দিন)। ৩ × ৩ মিটার নিবিড় রোপণের হিসাব ভারতীয় নির্দেশিকায় পাওয়া যায়; বাড়ির গাছে সাধারণত আরও ফাঁক রাখা হয়।`:`trees fit (${num(r.areaM2)} m², square spacing; allow extra room for boundaries and paths). 3 × 3 m appears in Indian intensive-planting guides; homestead trees usually get wider spacing.`}</p></div>`;
    }catch{$("fOut").innerHTML=`<p class="err">${t("invalid")}</p>`;}
  };
}
function viewNutrition(){
  $("app").innerHTML=`<div class="card"><div class="row">
  <div><label for="npart">${t("part")}</label><select id="npart"><option value="leaves">${t("leaves")}</option><option value="pods">${t("pods")}</option></select></div>
  <div><label for="grams">${t("grams")}</label><input id="grams" type="number" min="1" value="100"></div></div>
  <button class="btn" id="nBtn" type="button">${t("calc")}</button><div id="nOut"></div>
  <p class="src">${t("nutNote")}</p></div>`;
  $("nBtn").onclick=()=>{
    try{
      const rows=nutrition($("npart").value,Number($("grams").value));
      $("nOut").innerHTML=`<div class="out"><table>${rows.map(r=>`<tr><td>${esc(r.label[lang])}</td><td><strong>${num(r.value)} ${r.unit}</strong></td></tr>`).join("")}</table></div>`;
    }catch{$("nOut").innerHTML=`<p class="err">${t("invalid")}</p>`;}
  };
}
function getLog(){try{const v=JSON.parse(localStorage.getItem("drumstick-log"));return Array.isArray(v)?v:[];}catch{return[];}}
function viewLog(){
  const today=new Date().toISOString().slice(0,10);
  $("app").innerHTML=`<div class="card"><div class="row">
  <div><label for="lDate">${t("logDate")}</label><input id="lDate" type="date" max="${today}"></div>
  <div><label for="lKg">${t("logKg")}</label><input id="lKg" type="number" min="0" step="any"></div>
  <div><label for="lPart">${t("logPart")}</label><select id="lPart"><option value="pods">${t("pods")}</option><option value="leaves">${t("leaves")}</option></select></div>
  <div><label for="lNote">${t("logNote")}</label><input id="lNote" maxlength="200"></div></div>
  <button class="btn" id="lAdd" type="button">${t("logAdd")}</button>
  <p id="lMsg" class="err" role="alert"></p><div id="lList"></div>
  <div class="row" style="margin-top:1rem">
  <div><button class="btn alt" id="lExport" type="button">${t("exportBtn")}</button>
  <label for="lImportFile">${t("importBtn")}</label><input id="lImportFile" type="file" accept="application/json"></div>
  <div><label for="lDel">${t("eraseLabel")}</label><input id="lDel">
  <button class="btn alt" id="lErase" type="button">${t("eraseBtn")}</button></div></div></div>`;
  const draw=()=>{
    const log=getLog();
    if(!log.length){$("lList").innerHTML=`<p class="empty">${t("logEmpty")}</p>`;return;}
    const total=log.reduce((s,e)=>s+e.kg,0);
    $("lList").innerHTML=`<table>${log.map(e=>`<tr><td>${esc(lang==="bn"?bnNum(e.date):e.date)}</td><td>${num(e.kg)} kg</td><td>${e.part==="pods"?t("pods"):t("leaves")}</td><td>${esc(e.note)}</td></tr>`).join("")}</table><p><strong>${t("logTotal")}: ${num(Math.round(total*100)/100)} kg</strong></p>`;
  };
  $("lAdd").onclick=()=>{
    const e={date:$("lDate").value,kg:Number($("lKg").value),part:$("lPart").value,note:$("lNote").value.trim()};
    if(!validateEntry(e,today)){$("lMsg").textContent=t("logBad");return;}
    $("lMsg").textContent="";const log=getLog();log.push(e);
    localStorage.setItem("drumstick-log",JSON.stringify(log));draw();
  };
  $("lExport").onclick=()=>{
    const blob=new Blob([JSON.stringify(getLog(),null,2)],{type:"application/json"});
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);
    a.download="drumstick-bd-harvest-log.json";a.click();URL.revokeObjectURL(a.href);
  };
  $("lImportFile").onchange=async ev=>{
    try{
      const data=JSON.parse(await ev.target.files[0].text());
      if(!Array.isArray(data)||!data.every(e=>validateEntry(e,today)))throw new Error("bad");
      localStorage.setItem("drumstick-log",JSON.stringify(data));$("lMsg").textContent="";draw();
    }catch{$("lMsg").textContent=t("importBad");}
  };
  $("lErase").onclick=()=>{
    if($("lDel").value!=="DELETE")return;
    localStorage.removeItem("drumstick-log");$("lDel").value="";draw();
  };
  draw();
}
function viewQuiz(){
  const best=localStorage.getItem("drumstick-quiz-best");
  $("app").innerHTML=QUIZ.map((q,i)=>`<fieldset><legend>${num(i+1)}. ${esc(q.q[lang])}</legend>${
    q.opts.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"> ${esc(o[lang])}</label>`).join("")}</fieldset>`).join("")+
    `<button class="btn" id="quizBtn" type="button">${t("quizBtn")}</button><div id="quizOut"></div>`+
    (best!==null?`<p class="src">${t("quizBest")}: ${num(best)}/${num(QUIZ.length)}</p>`:"");
  $("quizBtn").onclick=()=>{
    const ans=QUIZ.map((_,i)=>{const s=document.querySelector(`input[name="q${i}"]:checked`);return s?Number(s.value):-1;});
    const score=scoreQuiz(ans);
    const prev=Number(localStorage.getItem("drumstick-quiz-best")||0);
    if(score>prev)localStorage.setItem("drumstick-quiz-best",String(score));
    $("quizOut").innerHTML=`<div class="out"><strong>${num(score)}/${num(QUIZ.length)}</strong></div>`;
  };
}
function render(){
  renderTabs();
  ({guide:viewGuide,types:viewTypes,planner:viewPlanner,nutrition:viewNutrition,log:viewLog,quiz:viewQuiz})[tab]();
}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("drumstick-lang",lang);render();};
render();
