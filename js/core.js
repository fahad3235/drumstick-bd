"use strict";
/* Drumstick BD — pure data + logic. No DOM, no network. Works in browser and Node. */
const FACTS=[
{id:"identity",src:{en:"Flora of Bangladesh; Asian J. Med. Biol. Res. 2017",bn:"Flora of Bangladesh; Asian J. Med. Biol. Res. ২০১৭"},
 title:{en:"What sajna is",bn:"সজনে কী"},
 body:{en:"Sajna / sajne / shojne (সজনে) is Moringa oleifera, family Moringaceae — a fast-growing, drought-resistant tree of 10–12 m, very common in Bangladesh and native to South Asia. Leaves are tripinnate, 30–60 cm long; fragrant greenish-white flowers bloom mainly in January–February; the fruit is a long three-sided capsule (pod) of 20–45 cm with triangular seeds. It is propagated by big branch cuttings as well as seed.",
 bn:"সজনে / সাজনা (Moringa oleifera, পরিবার Moringaceae) দক্ষিণ এশিয়ার native, দ্রুতবর্ধনশীল ও খরাসহিষ্ণু ১০–১২ মিটার উঁচু গাছ, বাংলাদেশে খুবই সাধারণ। পাতা ত্রিপক্ষল, ৩০–৬০ সেমি লম্বা; সুগন্ধি সবুজ-সাদা ফুল প্রধানত জানুয়ারি–ফেব্রুয়ারিতে ফোটে; ফল ২০–৪৫ সেমি লম্বা ত্রিকোণ ক্যাপসুল (শুঁটি), বীজ ত্রিভুজাকার। বড় ডালের কাটিং ও বীজ — দুইভাবেই বংশবিস্তার হয়।"}},
{id:"twokinds",src:{en:"SEAVEG 2014, Bangladesh Agricultural University (BAU)",bn:"SEAVEG ২০১৪, বাংলাদেশ কৃষি বিশ্ববিদ্যালয় (বাকৃবি)"},
 title:{en:"Two kinds in Bangladesh: sajna and lajna",bn:"বাংলাদেশে দুই ধরন: সজনে ও লাজনা"},
 body:{en:"BAU research describes two moringa species widely cultivated here: M. oleifera (sajna, fruiting in one season) and M. stenopetala (lajna, fruiting year-round). Both suit the north-west; in the southern saline and eastern wet areas only M. oleifera grows well. Seasonal sajna is harvested in the March–May lean period, while year-round types also cover the August–October lean period, when other vegetables are scarce.",
 bn:"বাকৃবির গবেষণায় বাংলাদেশে ব্যাপক চাষ হওয়া দুই প্রজাতি: M. oleifera (সজনে, বছরে এক মৌসুমে ফল) ও M. stenopetala (লাজনা, সারা বছর ফল)। দুটোই উত্তর-পশ্চিমে ভালো; দক্ষিণের লবণাক্ত ও পূর্বের ভেজা এলাকায় শুধু M. oleifera ভালো হয়। মৌসুমি সজনে মার্চ–মে-র সবজি-সংকটে ওঠে, বারোমাসি ধরন আগস্ট–অক্টোবরের সংকটও পূরণ করে।"}},
{id:"bari1",src:{en:"The Daily Observer report on BARI Drumstick-1, Dumuria (Khulna)",bn:"ডুমুরিয়া (খুলনা) থেকে BARI Drumstick-1 নিয়ে Daily Observer-এর প্রতিবেদন"},
 title:{en:"BARI Drumstick-1, the baromasi variety",bn:"বারি সজনে-১, বারোমাসি জাত"},
 body:{en:"BARI Drumstick-1 is the baromasi (year-round) variety developed by the Bangladesh Agricultural Research Institute (BARI) and approved by the National Seed Board. As reported: fruiting starts in January, flowering continues to October, fruit is available most of the year except roughly December–February, with 3–6 harvests a year; a five-year-old tree gives about 1,450 fruits on average. Sapling planting time is Falgun–Jaishtha (March–May). Treat the fruit count as a reported average, not a guarantee for your tree.",
 bn:"বারি সজনে-১ হলো বাংলাদেশ কৃষি গবেষণা ইনস্টিটিউট (বারি) উদ্ভাবিত ও জাতীয় বীজ বোর্ড অনুমোদিত বারোমাসি জাত। প্রতিবেদন অনুযায়ী: জানুয়ারিতে ফল ধরা শুরু, অক্টোবর পর্যন্ত ফুল, ডিসেম্বর–ফেব্রুয়ারি ছাড়া প্রায় সারা বছর ফল, বছরে ৩–৬ বার সংগ্রহ; পাঁচ বছর বয়সী গাছে গড়ে প্রায় ১,৪৫০টি ফল। চারা রোপণের সময় ফাল্গুন–জ্যৈষ্ঠ (মার্চ–মে)। ফলের সংখ্যাটি প্রতিবেদিত গড় — আপনার গাছের জন্য নিশ্চয়তা নয়।"}},
{id:"yieldgap",src:{en:"2020 cultivar study (Indian J. Sci. Technol.); Rahim et al. 2013 via BAU; DAE Chapainawabganj via press report",bn:"২০২০ সালের জাত-গবেষণা (Indian J. Sci. Technol.); রহিম ও অন্যান্য ২০১৩ (বাকৃবি হয়ে); চাঁপাইনবাবগঞ্জ কৃষি সম্প্রসারণ, সংবাদ প্রতিবেদন হয়ে"},
 title:{en:"Yield figures disagree — kept apart",bn:"ফলনের হিসাব মেলে না — আলাদা রাখা হয়েছে"},
 body:{en:"Per-tree pod yield depends heavily on type, age and care, and published figures differ. A 2020 study of cultivars from Chapainawabganj and Pabna found the seasonal type yields 45–62 kg of pods per plant a year, the year-round type 27–38 kg (fruiting three times a year). An older BAU-cited figure (Rahim et al. 2013) says 60–100 kg per tree a year. A Chapainawabganj DAE official is reported saying a large tree can yield up to 150 kg. This app's planner uses the 2020 ranges and shows the older figure separately — never averaged.",
 bn:"গাছপ্রতি শুঁটির ফলন ধরন, বয়স ও যত্নের ওপর অনেকটা নির্ভর করে, আর প্রকাশিত হিসাবও ভিন্ন। চাঁপাইনবাবগঞ্জ ও পাবনার জাত নিয়ে ২০২০ সালের গবেষণায় মৌসুমি ধরনে বছরে গাছপ্রতি ৪৫–৬২ কেজি, বারোমাসি ধরনে ২৭–৩৮ কেজি (বছরে তিনবার ফল)। বাকৃবি-উদ্ধৃত পুরনো হিসাব (রহিম ও অন্যান্য, ২০১৩) বলে গাছপ্রতি বছরে ৬০–১০০ কেজি। চাঁপাইনবাবগঞ্জের এক কৃষি কর্মকর্তার বরাতে বড় গাছে সর্বোচ্চ ১৫০ কেজি পর্যন্ত বলা হয়েছে। এই অ্যাপের প্ল্যানার ২০২০-এর পরিসর ব্যবহার করে, পুরনো হিসাব আলাদা দেখায় — গড় করা হয় না।"}},
{id:"where",src:{en:"DAE district figures via press reports, 2024–25 (regional, not a national total)",bn:"জেলা কৃষি সম্প্রসারণের হিসাব, সংবাদ প্রতিবেদন হয়ে, ২০২৪–২৫ (আঞ্চলিক, জাতীয় মোট নয়)"},
 title:{en:"Where it is grown: Barind north and saline south-west",bn:"কোথায় চাষ হয়: বরেন্দ্র উত্তর ও লবণাক্ত দক্ষিণ-পশ্চিম"},
 body:{en:"Two reported strongholds. North-west (Barind): Rajshahi district DAE figures put moringa on 321 hectares producing 3,755 tonnes in 2024–25; in Tanore upazila most homesteads reportedly keep two to four trees. South-west coast: cultivation across Khulna, Bagerhat, Satkhira and Narail reportedly rose from 338 hectares in 2020–21 to 602 hectares in 2024–25 with 8,227 tonnes produced — notable because salinity limits many other crops there. These are district-level reported figures, not an official national total; this app does not invent one.",
 bn:"প্রতিবেদিত দুই প্রধান এলাকা। উত্তর-পশ্চিম (বরেন্দ্র): রাজশাহী জেলার কৃষি সম্প্রসারণের হিসাবে ২০২৪–২৫-এ ৩২১ হেক্টরে ৩,৭৫৫ টন; তানোর উপজেলায় বেশিরভাগ বাড়িতে দুই–চারটি গাছ থাকার কথা বলা হয়েছে। দক্ষিণ-পশ্চিম উপকূল: খুলনা, বাগেরহাট, সাতক্ষীরা ও নড়াইলে চাষ ২০২০–২১-এর ৩৩৮ হেক্টর থেকে ২০২৪–২৫-এ ৬০২ হেক্টর ও উৎপাদন ৮,২২৭ টন বলে জানানো হয়েছে — লবণাক্ততায় অনেক ফসল না হওয়ায় এটি উল্লেখযোগ্য। এগুলো জেলাপর্যায়ের প্রতিবেদিত হিসাব, সরকারি জাতীয় মোট নয়; এই অ্যাপ জাতীয় মোট বানায় না।"}},
{id:"growing",src:{en:"Daily Observer (BARI guidance as reported); BAU SEAVEG 2014",bn:"Daily Observer (প্রতিবেদিত বারি নির্দেশনা); বাকৃবি SEAVEG ২০১৪"},
 title:{en:"Growing basics",bn:"চাষের মূল কথা"},
 body:{en:"Sandy loam suits it best; it also grows in hilly areas but does not tolerate water stagnation, so plant on high, drained ground — homestead corners, pond banks and roadsides are the classic spots. Reported BARI practice: 80 × 80 cm pits, organic fertiliser in the pit, planting in Falgun–Jaishtha (March–May), fertiliser three times a year (May–June, September–October, February), and not keeping fruit on the tree for the first two years. Exact doses change with tree age and soil — confirm current doses with your Upazila agriculture office before spending money.",
 bn:"বেলে দোআঁশ মাটি সবচেয়ে উপযোগী; পাহাড়ি এলাকাতেও হয়, তবে জলাবদ্ধতা সহ্য করে না — তাই উঁচু, পানি-নিষ্কাশন ভালো জমিতে লাগান; বাড়ির কোণ, পুকুরপাড় ও রাস্তার ধারই চিরায়ত জায়গা। প্রতিবেদিত বারি পদ্ধতি: ৮০ × ৮০ সেমি গর্ত, গর্তে জৈব সার, ফাল্গুন–জ্যৈষ্ঠে (মার্চ–মে) রোপণ, বছরে তিনবার সার (মে–জুন, সেপ্টেম্বর–অক্টোবর, ফেব্রুয়ারি), আর প্রথম দুই বছর গাছে ফল না রাখা। সঠিক মাত্রা বয়স ও মাটি অনুযায়ী বদলায় — টাকা খরচের আগে উপজেলা কৃষি অফিসে বর্তমান মাত্রা নিশ্চিত করুন।"}},
{id:"nutrition",src:{en:"USDA FoodData Central, raw leaves and raw pods (per 100 g); IFCT 2017 for the differing leaf values",bn:"USDA FoodData Central, কাঁচা পাতা ও কাঁচা শুঁটি (প্রতি ১০০ গ্রাম); ভিন্ন পাতার মানের জন্য IFCT ২০১৭"},
 title:{en:"Leaves vs pods: two different foods",bn:"পাতা বনাম শুঁটি: দুটি আলাদা খাবার"},
 body:{en:"Per 100 g raw, USDA lists leaves at 64 kcal, 9.4 g protein, 185 mg calcium, 4.0 mg iron and 51.7 mg vitamin C; pods at 37 kcal, 2.1 g protein, 30 mg calcium, 0.36 mg iron and 141 mg vitamin C. So leaves lead on protein, calcium and iron; pods lead on vitamin C. India's IFCT 2017 gives different leaf values (6.41 g protein, 314 mg calcium, 108 mg vitamin C) — different samples and methods, shown apart in the Nutrition tab note. This is food information, not medicine: no disease claim is made or implied.",
 bn:"প্রতি ১০০ গ্রাম কাঁচায় USDA অনুযায়ী পাতায় ৬৪ কিলোক্যালরি, ৯.৪ গ্রাম প্রোটিন, ১৮৫ মিগ্রা ক্যালসিয়াম, ৪.০ মিগ্রা আয়রন ও ৫১.৭ মিগ্রা ভিটামিন সি; শুঁটিতে ৩৭ কিলোক্যালরি, ২.১ গ্রাম প্রোটিন, ৩০ মিগ্রা ক্যালসিয়াম, ০.৩৬ মিগ্রা আয়রন ও ১৪১ মিগ্রা ভিটামিন সি। অর্থাৎ প্রোটিন, ক্যালসিয়াম ও আয়রনে পাতা এগিয়ে; ভিটামিন সি-তে শুঁটি। ভারতের IFCT ২০১৭ পাতার ভিন্ন মান দেয় (৬.৪১ গ্রাম প্রোটিন, ৩১৪ মিগ্রা ক্যালসিয়াম, ১০৮ মিগ্রা ভিটামিন সি) — ভিন্ন নমুনা ও পদ্ধতি, পুষ্টি ট্যাবের নোটে আলাদা দেখানো হয়েছে। এটি খাবারের তথ্য, ওষুধ নয়: কোনো রোগ সারানোর দাবি করা হয়নি।"}},
{id:"kitchen",src:{en:"The Daily Star, 23 March 2015; district price reports (dated, not live prices)",bn:"The Daily Star, ২৩ মার্চ ২০১৫; জেলার দামের প্রতিবেদন (তারিখসহ, লাইভ দাম নয়)"},
 title:{en:"In the kitchen and the market",bn:"রান্নাঘরে ও বাজারে"},
 body:{en:"In Bangladesh sajna goes into dal (sajna daal with red lentil), fish stew, mustard-seed curry and curries with grated coconut or poppy seed; leaves are made into bhorta and flowers into omelette. Reported prices are seasonal and dated, never live: Tanore pods were reported at Tk 80–100 per kg through the season, and wholesale around Tk 5,000–6,000 per maund (about 37 kg) in Barind reporting. Check today's price at your own market before planning income.",
 bn:"বাংলাদেশে সজনে যায় ডালে (মসুর ডালের সঙ্গে সজনে ডাল), মাছের ঝোলে, সরষে দিয়ে তরকারিতে, নারকেল বা পোস্ত বাটার তরকারিতে; পাতা দিয়ে ভর্তা, ফুল দিয়ে ওমলেট হয়। দামের হিসাব মৌসুমি ও তারিখসহ, লাইভ নয়: তানোরে মৌসুমজুড়ে কেজি ৮০–১০০ টাকা, বরেন্দ্রের প্রতিবেদনে পাইকারি মণপ্রতি (প্রায় ৩৭ কেজি) ৫,০০০–৬,০০০ টাকা বলা হয়েছে। আয়ের হিসাবের আগে নিজের বাজারে আজকের দাম যাচাই করুন।"}}
];
const TYPES=[
{id:"seasonal",kind:"type",name:{en:"Seasonal sajna (M. oleifera)",bn:"মৌসুমি সজনে (M. oleifera)"},note:{en:"Fruits once a year, harvested in the March–May lean period. 2020 study: 45–62 kg pods per plant a year — the higher per-tree yield of the two types.",bn:"বছরে একবার ফল, মার্চ–মে-র সংকটকালে সংগ্রহ। ২০২০-এর গবেষণায় বছরে গাছপ্রতি ৪৫–৬২ কেজি শুঁটি — দুই ধরনের মধ্যে গাছপ্রতি ফলন বেশি।"}},
{id:"bari1",kind:"variety",name:{en:"BARI Drumstick-1 (baromasi)",bn:"বারি সজনে-১ (বারোমাসি)"},note:{en:"BARI-developed, National Seed Board approved. Fruit most of the year except roughly December–February; 3–6 harvests a year as reported. Plant Falgun–Jaishtha (March–May).",bn:"বারি উদ্ভাবিত, জাতীয় বীজ বোর্ড অনুমোদিত। ডিসেম্বর–ফেব্রুয়ারি ছাড়া প্রায় সারা বছর ফল; প্রতিবেদন অনুযায়ী বছরে ৩–৬ বার সংগ্রহ। রোপণ ফাল্গুন–জ্যৈষ্ঠে (মার্চ–মে)।"}},
{id:"lajna",kind:"type",name:{en:"Lajna (M. stenopetala)",bn:"লাজনা (M. stenopetala)"},note:{en:"The year-round-fruiting species in BAU research; well adapted to the north-west, but in southern saline and eastern wet areas only M. oleifera grows well.",bn:"বাকৃবির গবেষণায় সারা বছর ফল দেওয়া প্রজাতি; উত্তর-পশ্চিমে ভালো মানায়, তবে দক্ষিণের লবণাক্ত ও পূর্বের ভেজা এলাকায় শুধু M. oleifera ভালো হয়।"}},
{id:"yearround",kind:"type",name:{en:"Year-round local type",bn:"বারোমাসি স্থানীয় ধরন"},note:{en:"Fruits three times a year in the 2020 Chapainawabganj–Pabna study, yielding 27–38 kg per plant a year — less per year than seasonal, but spread across lean periods.",bn:"২০২০-এর চাঁপাইনবাবগঞ্জ–পাবনা গবেষণায় বছরে তিনবার ফল, গাছপ্রতি বছরে ২৭–৩৮ কেজি — মৌসুমির চেয়ে বছরে কম, তবে সংকটকাল জুড়ে ছড়ানো।"}},
{id:"odc3",kind:"variety",name:{en:"ODC-3 (reported, verify locally)",bn:"ODC-3 (প্রতিবেদিত, স্থানীয়ভাবে যাচাই করুন)"},note:{en:"Reported by a Chapainawabganj DAE official as becoming popular there. This app found no BARI release record for it — ask your Upazila agriculture office before buying planting material under this name.",bn:"চাঁপাইনবাবগঞ্জের এক কৃষি কর্মকর্তার বরাতে সেখানে জনপ্রিয় হচ্ছে বলে জানানো হয়েছে। এই অ্যাপ এর কোনো বারি অবমুক্তির রেকর্ড পায়নি — এই নামে চারা কেনার আগে উপজেলা কৃষি অফিসে জিজ্ঞেস করুন।"}},
{id:"homestead",kind:"type",name:{en:"Homestead cutting tree",bn:"বাড়ির কাটিং গাছ"},note:{en:"The classic Bangladeshi sajna: a big branch cutting pushed into the ground by the house, pond bank or roadside, rooting with little input. Two to four such trees per homestead are reported in Tanore.",bn:"চিরায়ত বাংলাদেশি সজনে: বাড়ির পাশে, পুকুরপাড়ে বা রাস্তার ধারে বড় ডালের কাটিং মাটিতে পুঁতে দেওয়া, অল্প যত্নেই শিকড় ধরে। তানোরে বাড়িপ্রতি এমন দুই–চারটি গাছের কথা বলা হয়েছে।"}},
{id:"leaf",kind:"use",name:{en:"Leaf and leaf-powder use",bn:"পাতা ও পাতার গুঁড়ার ব্যবহার"},note:{en:"Leaves are eaten fresh (bhorta, dal) and increasingly dried and powdered for city shops and tea, as reported from Natore. The 2020 study found leaf protein concentration more than double that of pods in its samples.",bn:"পাতা তাজা খাওয়া হয় (ভর্তা, ডাল), আর নাটোরের প্রতিবেদন অনুযায়ী শহরের দোকান ও চায়ের জন্য শুকিয়ে গুঁড়া করার চল বাড়ছে। ২০২০-এর গবেষণায় নমুনায় পাতার প্রোটিনের ঘনত্ব শুঁটির দ্বিগুণের বেশি পাওয়া গেছে।"}},
{id:"pkm1",kind:"variety",name:{en:"PKM-1 (Indian-bred — NOT a verified BD release)",bn:"PKM-1 (ভারতে উদ্ভাবিত — যাচাইকৃত বাংলাদেশি জাত নয়)"},note:{en:"A well-known Indian drumstick variety listed in Indian cultivation guides. It is included only so you recognise the name; this app found no verified Bangladeshi release or DAE recommendation for it.",bn:"ভারতীয় চাষ-নির্দেশিকায় থাকা পরিচিত ভারতীয় জাত। নামটি চেনার জন্যই রাখা হয়েছে; এই অ্যাপ এর যাচাইকৃত বাংলাদেশি অবমুক্তি বা কৃষি সম্প্রসারণের সুপারিশ পায়নি।"}}
];
/* USDA FoodData Central, raw, per 100 g */
const NUTRIENTS=[
{key:"energy",unit:"kcal",leaves:64,pods:37,label:{en:"Energy",bn:"শক্তি"}},
{key:"protein",unit:"g",leaves:9.4,pods:2.1,label:{en:"Protein",bn:"প্রোটিন"}},
{key:"carbs",unit:"g",leaves:8.28,pods:8.53,label:{en:"Carbohydrate",bn:"শর্করা"}},
{key:"fibre",unit:"g",leaves:2.0,pods:3.2,label:{en:"Fibre",bn:"আঁশ"}},
{key:"fat",unit:"g",leaves:1.4,pods:0.2,label:{en:"Fat",bn:"চর্বি"}},
{key:"vitc",unit:"mg",leaves:51.7,pods:141,label:{en:"Vitamin C",bn:"ভিটামিন সি"}},
{key:"calcium",unit:"mg",leaves:185,pods:30,label:{en:"Calcium",bn:"ক্যালসিয়াম"}},
{key:"iron",unit:"mg",leaves:4.0,pods:0.36,label:{en:"Iron",bn:"আয়রন"}},
{key:"potassium",unit:"mg",leaves:337,pods:461,label:{en:"Potassium",bn:"পটাশিয়াম"}}
];
/* kg pods per plant per year, 2020 study ranges; older figure kept apart */
const YIELD={seasonal:{low:45,high:62},yearround:{low:27,high:38},older:{low:60,high:100}};
const DECIMAL_M2=40.4686;
function planTrees(trees,type,price){
  if(!Number.isFinite(trees)||trees<=0||trees>100000)throw new Error("trees");
  if(!YIELD[type]||type==="older")throw new Error("type");
  if(!Number.isFinite(price)||price<0||price>100000)throw new Error("price");
  const y=YIELD[type],o=YIELD.older;
  const r2=n=>Math.round(n*100)/100;
  return{lowKg:r2(trees*y.low),highKg:r2(trees*y.high),
    lowTk:r2(trees*y.low*price),highTk:r2(trees*y.high*price),
    olderLowKg:r2(trees*o.low),olderHighKg:r2(trees*o.high)};
}
function treesFit(decimal,spacingM){
  if(!Number.isFinite(decimal)||decimal<=0||decimal>100000)throw new Error("decimal");
  if(!Number.isFinite(spacingM)||spacingM<1||spacingM>20)throw new Error("spacing");
  const area=decimal*DECIMAL_M2;
  return{areaM2:Math.round(area*100)/100,trees:Math.floor(area/(spacingM*spacingM))};
}
function nutrition(part,grams){
  if(part!=="leaves"&&part!=="pods")throw new Error("part");
  if(!Number.isFinite(grams)||grams<=0||grams>10000)throw new Error("grams");
  return NUTRIENTS.map(n=>({key:n.key,unit:n.unit,label:n.label,
    value:Math.round(n[part]*grams/100*100)/100}));
}
function validDateStr(s,todayStr){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;
  const d=new Date(s+"T00:00:00Z");
  if(isNaN(d)||d.toISOString().slice(0,10)!==s)return false;
  return s<=todayStr;
}
function validateEntry(e,todayStr){
  if(!e||typeof e!=="object")return false;
  if(!validDateStr(e.date,todayStr))return false;
  if(!Number.isFinite(e.kg)||e.kg<=0||e.kg>100000)return false;
  if(e.part!=="pods"&&e.part!=="leaves")return false;
  if(typeof e.note!=="string"||e.note.length>200)return false;
  return true;
}
const QUIZ=[
{q:{en:"Sajna's scientific name is…",bn:"সজনের বৈজ্ঞানিক নাম…"},opts:[{en:"Moringa oleifera",bn:"Moringa oleifera"},{en:"Moringa stenopetala",bn:"Moringa stenopetala"},{en:"Azadirachta indica",bn:"Azadirachta indica"}],a:0},
{q:{en:"In BAU research, the year-round-fruiting species called lajna is…",bn:"বাকৃবির গবেষণায় সারা বছর ফল দেওয়া লাজনা কোন প্রজাতি?"},opts:[{en:"M. oleifera",bn:"M. oleifera"},{en:"M. stenopetala",bn:"M. stenopetala"},{en:"M. peregrina",bn:"M. peregrina"}],a:1},
{q:{en:"BARI Drumstick-1 is best described as…",bn:"বারি সজনে-১-এর সেরা বর্ণনা…"},opts:[{en:"A seasonal variety, fruit only in winter",bn:"মৌসুমি জাত, শুধু শীতে ফল"},{en:"A baromasi (year-round) variety approved by the National Seed Board",bn:"জাতীয় বীজ বোর্ড অনুমোদিত বারোমাসি জাত"},{en:"An Indian variety with no BD approval",bn:"বাংলাদেশে অনুমোদনহীন ভারতীয় জাত"}],a:1},
{q:{en:"In the 2020 study, which type yielded more pods per plant per year?",bn:"২০২০-এর গবেষণায় বছরে গাছপ্রতি কোন ধরনে শুঁটি বেশি?"},opts:[{en:"Year-round type (27–38 kg)",bn:"বারোমাসি ধরন (২৭–৩৮ কেজি)"},{en:"Seasonal type (45–62 kg)",bn:"মৌসুমি ধরন (৪৫–৬২ কেজি)"},{en:"Exactly equal",bn:"হুবহু সমান"}],a:1},
{q:{en:"Per 100 g raw (USDA), which part has more protein?",bn:"প্রতি ১০০ গ্রাম কাঁচায় (USDA) কোন অংশে প্রোটিন বেশি?"},opts:[{en:"Pods (2.1 g)",bn:"শুঁটি (২.১ গ্রাম)"},{en:"Leaves (9.4 g)",bn:"পাতা (৯.৪ গ্রাম)"},{en:"Equal",bn:"সমান"}],a:1},
{q:{en:"Per 100 g raw (USDA), which part has more vitamin C?",bn:"প্রতি ১০০ গ্রাম কাঁচায় (USDA) কোন অংশে ভিটামিন সি বেশি?"},opts:[{en:"Pods (141 mg)",bn:"শুঁটি (১৪১ মিগ্রা)"},{en:"Leaves (51.7 mg)",bn:"পাতা (৫১.৭ মিগ্রা)"},{en:"Neither has any",bn:"কোনোটিতেই নেই"}],a:0},
{q:{en:"Sajna does NOT tolerate…",bn:"সজনে সহ্য করে না…"},opts:[{en:"Drought",bn:"খরা"},{en:"Sandy loam",bn:"বেলে দোআঁশ"},{en:"Water stagnation",bn:"জলাবদ্ধতা"}],a:2},
{q:{en:"Reported sapling planting time for BARI Drumstick-1 is…",bn:"বারি সজনে-১-এর চারা রোপণের প্রতিবেদিত সময়…"},opts:[{en:"Falgun–Jaishtha (March–May)",bn:"ফাল্গুন–জ্যৈষ্ঠ (মার্চ–মে)"},{en:"Poush–Magh (December–January)",bn:"পৌষ–মাঘ (ডিসেম্বর–জানুয়ারি)"},{en:"Asharh–Shrabon (June–July) only",bn:"শুধু আষাঢ়–শ্রাবণ (জুন–জুলাই)"}],a:0}
];
function scoreQuiz(answers){
  if(!Array.isArray(answers)||answers.length!==QUIZ.length)return -1;
  let s=0;QUIZ.forEach((q,i)=>{if(answers[i]===q.a)s++;});return s;
}
const BN_DIGITS="০১২৩৪৫৬৭৮৯";
function bnNum(v){return String(v).replace(/[0-9]/g,d=>BN_DIGITS[+d]);}
if(typeof module!=="undefined")module.exports={FACTS,TYPES,NUTRIENTS,YIELD,DECIMAL_M2,planTrees,treesFit,nutrition,validDateStr,validateEntry,QUIZ,scoreQuiz,bnNum};
