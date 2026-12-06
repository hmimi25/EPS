// مولّد المذكرات والمقاطع + مولّد الوحدات من المخطط السنوي
(function(){
const E=window.ENG,esc=E.esc,L=()=>window.LIB;
const LV={1:'الأولى',2:'الثانية',3:'الثالثة',4:'الرابعة',5:'الخامسة'};
const DEFD={1:6,2:8,3:10,4:12,5:12};
const peq=s=>{const d={};(s||'').replace(/([a-z]+)(\d+)/g,(m,a,b)=>{d[a]=+b});return d};
const eqs=d=>L().ORDER.filter(c=>d[c]).map(c=>`${d[c]} × ${L().NAMES[c]}`).join('، ')||'—';
function tally(ws){const T={};ws.forEach(w=>{const d=peq(w.eq);for(const c in d)T[c]=(T[c]||0)+d[c]});return T}
const ALT={cl:'cs',cs:'cl',bs:'bl',bl:'bs',mr:'ms'};
function autofix(ws){const CAP=L().CAPS;for(let r=0;r<3;r++){const T=tally(ws);const bad=Object.keys(T).filter(c=>T[c]>CAP[c]);if(!bad.length)return;
 bad.forEach(c=>{const a=ALT[c];for(let i=ws.length-1;i>=0;i--){const w=ws[i],d=peq(w.eq);if(!d[c])continue;if(T[c]<=CAP[c])break;const n=d[c];
  if(a&&(T[a]||0)+n<=CAP[a]){d[a]=(d[a]||0)+n;delete d[c];T[c]-=n;T[a]=(T[a]||0)+n;w.eq=Object.entries(d).map(([k,v])=>k+v).join(' ');const P=w.p;
   const sw={cs:{conesm:'cone'},cl:{cone:'conesm'},bs:{ball:'ballbig'},bl:{ballbig:'ball'}}[c]||{};
   if(c==='cl'||c==='cs'){if(sw[P.g])P.g=sw[P.g];if(sw[P.end])P.end=sw[P.end]}
   if(c==='bs'||c==='bl'){if(sw[P.carry])P.carry=sw[P.carry];if(P.thr==='ballsm')P.thr='ball';else if(P.thr==='ball')P.thr='ballsm'}
   if(c==='mr')P.mc='#7a5c99';}}});}}
function violations(ws){const T=tally(ws),CAP=L().CAPS;return Object.keys(T).filter(c=>T[c]>CAP[c]).map(c=>`${L().NAMES[c]} ${T[c]}>${CAP[c]}`)}
const DEFC={line:'الجري أو المشي خارج المسار = إعادة المقطع.',pairs:'افتراق الزميلين = إعادة الجولة.',slalom:'لمس قمع أو إسقاطه = إعادة المقطع.',gates:'لمس البوابة = إعادة المقطع.',mats:'الخروج من البساط = إعادة المحاولة.',zones:'عدم احترام وتيرة المنطقة = إعادة المقطع.',circle:'عدم الدوران حول الهدف = إعادة.',throw:'الرمي من خلف الخط فقط.'};
function setup(w){const p=w.p,k=w.k||p.kind,d=p.d||8,A=E.AR,end=A[p.end||'cone']||'قمع كبير';let s=`مساران متوازيان طول كل منهما ${d} م وخط انطلاق ونهاية. `;
 if(k==='line'||k==='pairs')s+=`يوضع ${end} في نهاية كل مسار`+(p.marks?` وتُثبَّت ${p.marks} علامات صغيرة على جانبه.`:'.');
 else if(k==='slalom')s+=`توضع ${p.n||3} ${p.g==='conesm'?'أقماع صغيرة':'أقماع'} متباعدة بمترين بالتناوب يمينًا ويسارًا، وينتهي المسار بـ${end}.`;
 else if(k==='gates')s+=`توضع ${p.n||2} بوابات (كل بوابة من ${p.g==='chair'?'كرسيين':'قمعين'}) على كل مسار، وينتهي المسار بـ${end}.`;
 else if(k==='mats')s+=`توزَّع ${p.n||(p.poses||[]).length||3} أبسطة على كل مسار وتحمل كل واحدة الوضعية المرسومة، وينتهي المسار بـ${end}.`;
 else if(k==='zones')s+=`تُقسَّم المسافة بالأقماع إلى مناطق (${(p.zones||[]).join('، ')})، وينتهي المسار بـ${end}.`;
 else if(k==='circle')s+=`يوضع ${end} في وسط المسار ويدور حوله المتعلم.`;
 else if(k==='throw')s+=`يُرسم خط الرمي على بعد ${p.td||3} م من ${end}، وتوضع ${A[p.thr||'hoop']||'حلقة'} عند الخط.`;
 return s}
const SC='نقطة لكل متعلم يسبق منافسه ويؤدي الشرط صحيحًا، ونقطة إضافية لأول فريق يكمل جميع أفراده؛ وبعد {m} د يفوز الفريق الأكثر نقاطًا.';
function wtext(w,mins,rest){const cond=w.cond||DEFC[w.k||w.p.kind]||'';
 return `<div class="wt">${esc(w.t)} <span class="mn2">${mins} د</span></div><div><b>الوسائل :</b> ${esc(eqs(peq(w.eq)))}</div><div><b>الإعداد :</b> فريقان (أ) و(ب) على مسارين متوازيين. ${esc(setup(w))}</div><div><b>المهمة :</b> عند الصافرة ينطلق أول متعلم من كل فريق: ${esc(w.task)}؛ ثم يعود بسرعة إلى خط النهاية فينطلق زميله.</div><div><b>الشرط :</b> ${esc(cond)}</div><div><b>التنقيط :</b> ${esc(SC.replace('{m}',mins))}</div><div class="rs">⏱ بعد الورشة: راحة وشرب الماء وتغيير الأفواج (${rest} د)</div>`}
function mix(c,h,a){const m=(c.replace('#',''));const n=parseInt(m,16),r=n>>16,g=(n>>8)&255,b=n&255,f=x=>Math.round(x+(255-x)*a).toString(16).padStart(2,'0');return '#'+f(r)+f(g)+f(b)}
function css(theme,land){const c2=mix(theme,0,.88),c3=mix(theme,0,.94);
 return `@page{size:A4${land?' landscape':''};margin:6mm}*{box-sizing:border-box}body{font-family:'Amiri','Traditional Arabic','FreeSerif','DejaVu Sans',sans-serif;direction:rtl;margin:0;color:#111}
table{width:100%;border-collapse:collapse}.page,.pg{page-break-after:always;--fs:8pt;width:${land?'281mm':'198mm'}}.page:last-child,.pg:last-child{page-break-after:auto}
.box{border:1.5px solid ${theme};border-radius:6px;text-align:center;padding:1.5mm}.rep{font-size:calc(var(--fs)*.95);font-weight:bold}.ttl{font-size:calc(var(--fs)*1.7);font-weight:bold;color:${theme};margin-top:1mm}.lab{font-size:calc(var(--fs)*1.2);font-weight:bold;color:#b8860b;margin-top:.5mm}
.hd th{background:${theme};color:#fff;border:1px solid #fff;font-size:var(--fs);padding:.8mm}.hd td{border:1px solid ${theme};text-align:center;font-size:var(--fs);padding:.8mm}.hd{margin-top:1.5mm}
.lr,.eq{border:1px solid ${theme};border-top:0;padding:.8mm 2mm;font-size:var(--fs)}.lr b,.eq b{color:${theme}}.chip{display:inline-block;border:1px solid #b8860b;background:#fff8e6;border-radius:8px;padding:0 1.8mm;margin:0 .6mm;font-size:calc(var(--fs)*.95)}
.mn{margin-top:1.5mm}.mn th{background:${theme};color:#fff;border:1px solid #fff;font-size:var(--fs);padding:.8mm}.mn td{border:1px solid ${theme};vertical-align:middle;padding:.6mm 1mm;font-size:var(--fs);line-height:1.35}
.ph{background:${c2};text-align:center;font-weight:bold;color:${theme}}.ct{background:${c3};text-align:center}.tx div{margin-bottom:.4mm}.tx b{color:${theme}}.wt{font-weight:bold;color:#b8860b;font-size:calc(var(--fs)*1.1)}
.mn2{display:inline-block;border:1px solid #b8860b;border-radius:8px;padding:0 2mm;font-size:calc(var(--fs)*.9);background:#fff8e6}.rs{color:#555;font-size:calc(var(--fs)*.88)}
.dg{padding:.5mm!important;background:#fff}.dg svg{display:block;width:100%}.gd{font-size:calc(var(--fs)*.95)!important;text-align:right}
.key{font-size:calc(var(--fs)*.85);margin-top:1.5mm;margin-bottom:3mm;line-height:1.3;text-align:center;color:#444}.sg{margin-top:2mm}.sg td{text-align:center;font-size:var(--fs);font-weight:bold;color:${theme}}.sg td.dots{height:6mm;border-bottom:1px dotted #555}
.top td{border:1px solid ${theme};background:${c2};padding:1.5mm 2.5mm;font-size:var(--fs);line-height:1.5}.top .c{text-align:center;width:34%}.top .r,.top .l{width:33%}.top b{color:${theme}}
.cttl{font-weight:bold;font-size:calc(var(--fs)*1.8);color:#b8860b;border-bottom:1px solid #b8860b;display:inline-block;padding:0 6mm .4mm}
.comp td,.comp th{border:1px solid ${theme};padding:.8mm 2mm;font-size:var(--fs)}.comp th.cl{background:${theme};color:#fff;width:11%}
.main th{background:${theme};color:#fff;border:1px solid ${theme};font-size:var(--fs);padding:1mm}.main th.gold{background:#b8860b}
.main td{border:1px solid ${theme};padding:.7mm 1.2mm;vertical-align:middle;line-height:1.35;text-align:center;font-size:var(--fs)}.main td.typ{background:${c2};font-weight:bold;color:${theme}}.main td.cmp{background:${c3}}
.main td.know{background:#fff8e6;text-align:right;vertical-align:top}.main td.know b.k{color:${theme}}.sign td{text-align:center;font-size:var(--fs);font-weight:bold;color:${theme}}.sign td.dots{height:7mm;border-bottom:1px dotted #555}`}
function memoPage(dom,y,yd,row,i,st){const s=JSON.parse(JSON.stringify(row)),ws=s.ws,mins=y===4?15:10,learn=y===4?75:45,rests=y===4?[3,4,4,4]:[1,2,1,1];autofix(ws);
 const T=tally(ws),O=L().ORDER,NM=L().NAMES;const chips=O.filter(c=>T[c]).map(c=>`<span class="chip">${T[c]} × ${NM[c]}</span>`).join('')+'<span class="chip">صافرة</span><span class="chip">ساعة توقيت</span>';
 const warm=L().WARM[(i+y*5)%L().WARM.length],G=L().GU,GI=i*4,course=!!s.course;
 const prep=`<div><b>التنظيم :</b> أربعة أفواج: فوجان للبنات وفوجان للذكور؛ ${course?'يمر المتعلمون بالمسلك الفني بالتتابع.':`لكل فوج ورشة ثابتة ينقسم فيها إلى فريقين (أ) و(ب)، وبعد كل ${mins} د تتبدل الورشات بالصافرة.`}</div><div><b>التسخين :</b> ${esc(warm)}.</div>${course?`<div><b>${s.kd==='diag'?'المسلك':'الوضعية'} :</b> ${esc(s.story)}</div>`:''}<div><b>التعلم :</b> ${esc(s.lr)}.</div>`;
 let rows='';
 if(course){const Ls=ws.map((w,j)=>`<div><b>${j+1}) ${esc(w.t)} :</b> ${esc(w.task)}.</div>`).join('')+`<div><b>التنقيط :</b> نقطة لكل محطة ينجزها المتعلم صحيحًا دون سقوط أو لمس؛ ثم يجمع القائد نقاط فوجه ويُعلن الفوج الأعلى.</div><div><b>التوجيهات :</b> ${esc(G[GI%12])}؛ ${esc(G[(GI+5)%12])}؛ ${esc(G[(GI+8)%12])}.</div>`;
  rows=`<tr><td class="ph" rowspan="2">المرحلة التعليمية<br><b>${learn} د</b></td><td class="ct" rowspan="2">${esc(s.ct)}</td><td class="tx" colspan="3">${Ls}</td></tr><tr><td class="dg" colspan="3">${E.course(ws.map(w=>({t:w.t,task:w.task,p:w.p})))}</td></tr>`}
 else ws.forEach((w,j)=>{const first=j===0?`<td class="ph" rowspan="4">المرحلة التعليمية<br><b>${learn} د</b></td><td class="ct" rowspan="4">${esc(s.ct)}</td>`:'';
  rows+=`<tr>${first}<td class="tx">${wtext(w,mins,rests[j])}</td><td class="dg">${E.workshop(w.p)}</td><td class="gd">${esc(G[(GI+j)%12])}<br>${esc(G[(GI+j*3+5)%12])}${j===0?'<br>ركّز في ملاحظتك على '+esc(s.ct):''}</td></tr>`});
 const close=L().CLOSE[(i+y)%L().CLOSE.length].replace('{c}',s.ct);
 return `<div class="page"><div class="box"><div class="rep">الجمهورية الجزائرية الديمقراطية الشعبية — وزارة التربية الوطنية</div><div class="ttl">مذكرة تربوية — ميدان ${esc(dom.name)}</div><div class="lab">${esc(s.lab)}</div></div>
<table class="hd"><tr><th>الأستاذ(ة)</th><th>المؤسسة</th><th>المستوى</th><th>الميدان</th><th>نوع الحصة</th><th>الحجم الساعي</th></tr><tr><td>${esc(st.teacher)}</td><td>${esc(st.school)}</td><td>السنة ${LV[y]} ابتدائي</td><td>${esc(dom.name)}</td><td>${esc(s.lab.split(' (')[0])}</td><td>${y===4?90:60} د</td></tr></table>
<div class="lr"><b>التعلمات :</b> ${esc(s.lr)}</div><div class="eq"><b>الوسائل :</b> ${chips}</div>
<table class="mn"><tr><th style="width:6%">المراحل</th><th style="width:8%">محتوى التعلم</th><th style="width:37%">محتوى الإنجاز والمرافق التعليمية</th><th style="width:35%">التشكيلات</th><th style="width:14%">التوجيهات</th></tr>
<tr><td class="ph">المرحلة التمهيدية<br><b>10 د</b></td><td class="ct">تهيئة ومعالم</td><td class="tx">${prep}</td><td class="dg">${E.court()}</td><td class="gd">اضبط الأفواج قبل الصافرة<br>تحقق من الوسائل ومن سلامة الأرضية</td></tr>${rows}
<tr><td class="ph">المرحلة الختامية<br><b>5 د</b></td><td class="ct">تقويم المكتسبات</td><td class="tx">${esc(close)}.</td><td class="dg">${E.circ()}</td><td class="gd">العودة إلى الهدوء<br>تقويم ختامي قصير</td></tr></table>
<div class="key">مفتاح الرسوم: ▲ قمع — ▭ بساط (بوضعيته) — ◯ حلقة — ● كرة — ▣ سلة — ┃ كرسي — ★ قائد الفريق — سهم أخضر: الذهاب — سهم أحمر متقطع: العودة بسرعة</div>
<table class="sg"><tr><td>الأستاذ(ة)</td><td>المدير(ة)</td><td>المفتش</td></tr><tr><td class="dots"></td><td class="dots"></td><td class="dots"></td></tr></table></div>`}
function clipPage(dom,y,yd,st){const R=yd.rows,nu=R.filter(r=>r.kd==='unit').length;let k=0;const comp=R.map(r=>r.kd==='unit'?Math.floor(k++*3/nu):null);
 const FIX={diag:'تحديد المكتسبات القبلية',mom:'المركبات الغير مكتسبة',f:'مدى استيعاب مركبات الكفاءة الختامية',g:'توظيف مجموع موارد الميدان في وضعية مركبة دالة'};
 const cm={},skip=new Set();let i=0;while(i<R.length){if(R[i].kd==='unit'){let j=i;while(j+1<R.length&&R[j+1].kd==='unit'&&comp[j+1]===comp[i])j++;cm[i]=[j-i+1,'- '+(yd.comps[comp[i]]||'')];for(let q=i+1;q<=j;q++)skip.add(q);i=j+1}else{cm[i]=[1,R[i].kd==='i'?'دمج وتحسين مركبات الوحدات السابقة':FIX[R[i].kd]];i++}}
 const POOL=L().POOL;let body='';
 R.forEach((r,i)=>{const wk=r.course?esc(r.story):r.ws.map((w,j)=>`${j+1}) ${esc(w.t.split(' — ')[0]+': '+(w.task.length>46?w.task.slice(0,46).replace(/\s\S*$/,'')+'…':w.task))}`).join(' ● ');
  let tr=`<tr><td class="typ">${esc(r.lab.replace(' (','<br>(').replace('<br>','\u0001')).replace('\u0001','<br>')}</td>`;
  if(cm[i])tr+=`<td class="cmp" rowspan="${cm[i][0]}">${esc(cm[i][1])}</td>`;else if(!skip.has(i))tr+='<td class="cmp"></td>';
  tr+=`<td>${esc(r.lr)}</td><td>${esc(r.ct)}</td><td>${wk}</td>`;
  if(i===0)tr+=`<td class="know" rowspan="${R.length}">`+yd.kn.map(([a,b])=>`<p><b class="k">${esc(a)} :</b> ${esc(b)}</p>`).join('')+'</td>';
  tr+=`<td>${esc(i<2?'اترك المتعلمين يبحثون عن أفضل حل':i===R.length-1?'قارن النتائج بالوضعية الانطلاقية':POOL[(i*3+y)%POOL.length])}</td></tr>`;body+=tr});
 return `<div class="pg"><table class="top"><tr><td class="r"><b>الأستاذ(ة) :</b> ${esc(st.teacher)}<br><b>الميدان :</b> ${esc(dom.name)}</td><td class="c"><div class="cttl">مخطط الوحدة التعلمية</div></td><td class="l"><b>المؤسسة :</b> ${esc(st.school)}<br><b>المستوى :</b> السنة ${LV[y]} ابتدائي</td></tr></table>
<table class="comp"><tr><th class="cl">الكفاءة الشاملة</th><td>${esc(yd.glob)}</td></tr><tr><th class="cl">الكفاءة الختامية</th><td>${esc(yd.fin)}</td></tr></table>
<table class="main"><tr><th style="width:7%">نوع الحصة</th><th style="width:10%">مركبات الكفاءة</th><th style="width:19%">التعلمات</th><th style="width:10%">محتوى التعلم</th><th style="width:33%">محتوى الإنجاز</th><th class="gold" style="width:12%">المعارف المجندة</th><th style="width:9%">التوجيهات</th></tr>${body}</table>
<table class="sign"><tr><td>الأستاذ(ة)</td><td>المدير(ة)</td><td>المفتش</td></tr><tr><td class="dots"></td><td class="dots"></td><td class="dots"></td></tr></table></div>`}
const FIT=`<script>function fit(H,a0,b0){document.querySelectorAll('.page,.pg').forEach(p=>{let a=a0,b=b0;p.style.pageBreakAfter='auto';for(let i=0;i<14;i++){const m=(a+b)/2;p.style.setProperty('--fs',m+'pt');if(p.getBoundingClientRect().height<=H)a=m;else b=m}p.style.setProperty('--fs',a+'pt');p.style.pageBreakAfter='always'})}<\/script>`;
function buildDoc(kind,dom,years,st,only){window.THEME=dom.color;let pages='';
 years.forEach(y=>{const yd=dom.years[y];if(!yd)return;if(kind==='clips')pages+=clipPage(dom,y,yd,st);else yd.rows.forEach((r,i)=>{if(only!=null&&only!==i)return;pages+=memoPage(dom,y,yd,r,i,st)})});
 const land=kind==='clips';
 return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Amiri&display=swap" rel="stylesheet"><style>${css(dom.color,land)}</style></head><body>${pages}${FIT}<script>window.addEventListener('load',()=>{(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>fit(${land?740:1066},${land?4:5},${land?14:12}))})<\/script></body></html>`}
window.GEN={buildDoc,violations,autofix,tally,peq,LV,DEFD};
})();
