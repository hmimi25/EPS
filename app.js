(function(){
const $=id=>document.getElementById(id),KEY='eps_app_v2',COLS=['#1f4e79','#1b6b3a','#7a3b9a','#a8431b','#0e7490','#8a6d00'];
const DEFCAPS=Object.assign({},window.LIB.CAPS);
let S,Y=1,TAB='plan';
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const NEWYEAR=()=>({comps:['','',''],glob:'',fin:'',kn:[['فكري',''],['منهجي',''],['تواصلي',''],['شخصي واجتماعي','']],rows:[],res:''});
const normName=s=>String(s).replace(/[\s‏]/g,'').replace(/^ال/,'');
const defCfg=(first)=>({low:{n:12,k:2,diag:first?1:0,mom:1,g:1,f:1},high:first?{n:6,k:2,diag:1,mom:1,g:1,f:1}:{n:5,k:2,diag:0,mom:1,g:0,f:1}});
/* ---------- حفظ وتحميل ---------- */
function load(){try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
 if(!S||!S.domains){let old=null;try{old=JSON.parse(localStorage.getItem('eps_app_v1'))}catch(e){}
  S=old&&old.domains?old:{teacher:'حمومي عبدالنور',school:'اسماعيل بن عمرو - ندرومة',cur:'d1',domains:{d1:JSON.parse(JSON.stringify(window.BUILTIN))}}}
 S.equip=Object.assign({},DEFCAPS,S.equip||{});S.court=S.court||'ملعب كرة يد إسمنتي';
 Object.values(S.domains).forEach((d,i)=>{if(!d.cfg)d.cfg=d.preset==='P1'?defCfg(1):defCfg(i===0);if(!d.years)d.years={}});
 if(!S.domains[S.cur])S.cur=Object.keys(S.domains)[0];applyEquip()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast('تعذّر الحفظ في المتصفح (التخزين ممنوع)')}}
function applyEquip(){Object.assign(window.LIB.CAPS,S.equip)}
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600)}
function msg(id,t,cls){const e=$(id);e.hidden=!t;e.textContent=t||'';e.className='msg '+(cls||'')}
function arm(btn,label,fn){ // تأكيد بنقرتين بدل confirm()
 if(btn._arm){clearTimeout(btn._t);btn.textContent=btn._old;btn._arm=0;return fn()}
 btn._old=btn.textContent;btn.textContent=label;btn._arm=1;btn._t=setTimeout(()=>{btn.textContent=btn._old;btn._arm=0},3500)}
const dom=()=>S.domains[S.cur];
function yd(){const d=dom();if(!d.years[Y])d.years[Y]=NEWYEAR();return d.years[Y]}
function theme(){const c=dom().color;document.documentElement.style.setProperty('--c',c);const m=document.querySelector('meta[name=theme-color]');if(m)m.content=c}
/* ---------- النمط الليلي ---------- */
function setDark(on){document.documentElement.dataset.theme=on?'dark':'light';$('dark').textContent=on?'☀️':'🌙';try{localStorage.setItem('eps_dark',on?'1':'0')}catch(e){}}
function initDark(){let v=null;try{v=localStorage.getItem('eps_dark')}catch(e){}if(v===null)v=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'1':'0';setDark(v==='1');$('dark').onclick=()=>setDark(document.documentElement.dataset.theme!=='dark')}
/* ---------- التبويبات ---------- */
function go(t){TAB=t;document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x.id==='t-'+t));if(t==='out')fillOut();if(t==='dom'){fillDom();fillYear()}window.scrollTo(0,0)}
/* ---------- استيراد المخطط ---------- */
async function importPdf(file){
 msg('impMsg','⏳ جارٍ قراءة الملف…');$('impSum').innerHTML='';
 try{const U=t=>URL.createObjectURL(new Blob([t],{type:'text/javascript'}));const pdfjs=await import(U(window.__PDF_MAIN));pdfjs.GlobalWorkerOptions.workerSrc=U(window.__PDF_WORKER);
  const doc=await pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;const pages=[];
  for(let n=1;n<=doc.numPages;n++){const pg=await doc.getPage(n),f=841.89/pg.view[2],tc=await pg.getTextContent();
   pages.push(tc.items.filter(i=>i.str&&i.str.trim()).map(i=>({s:i.str,x:i.transform[4]*f,y:i.transform[5]*f,w:i.width*f})))}
  const r=PLAN.parseAll(pages);const ys=Object.keys(r.years).filter(y=>r.years[y].doms.length);
  if(!ys.length)throw new Error('لم أتعرّف على جدول المخطط السنوي. تأكد أن الملف بنفس النموذج (صفحة لكل سنة).');
  if(r.teacher)S.teacher=r.teacher;if(r.school)S.school=r.school;
  let nd=0;const sum=[];
  ys.forEach(y=>{const p=r.years[y];sum.push(`<div><b>السنة ${GEN.LV[y]}</b> — ${p.doms.length} ميادين: ${p.doms.map(d=>esc(d.name)).join('، ')}</div>`);
   p.doms.forEach(pd=>{const key=normName(pd.name);let id=Object.keys(S.domains).find(k=>normName(S.domains[k].name)===key);
    if(!id){id='d'+Date.now()+Math.floor(Math.random()*999);const i=Object.keys(S.domains).length;S.domains[id]={id,name:pd.name,color:COLS[i%COLS.length],cfg:defCfg(false),years:{}};nd++}
    const d=S.domains[id];const old=d.years[y]||NEWYEAR();
    d.years[y]=Object.assign(old,{glob:p.glob,fin:pd.fin,comps:pd.comps,kn:pd.kn,res:pd.res})})});
  save();msg('impMsg',`✔ تم استخراج ${ys.length} سنوات${nd?` وإنشاء ${nd} ميدان جديد`:''}. راجع النتيجة ثم انتقل إلى الخطوة التالية.`,'ok');$('impSum').innerHTML=sum.join('');
  fillDom();fillYear();fillOut();toast('تم استيراد المخطط السنوي')
 }catch(e){console.error(e);msg('impMsg','تعذّر الاستيراد: '+(e&&e.message||e)+(location.protocol==='file:'?' — افتح التطبيق من رابطه على GitHub Pages لا من الملف المحلي.':''),'err')}}
/* ---------- العتاد ---------- */
function fillEquip(){const L=window.LIB;$('eq').innerHTML=L.ORDER.map(c=>`<div><span>${L.NAMES[c]}</span><button data-c="${c}" data-d="-1">−</button><input type="number" min="0" max="99" data-c="${c}" value="${S.equip[c]}"><button data-c="${c}" data-d="1">+</button></div>`).join('');
 $('eq').querySelectorAll('button').forEach(b=>b.onclick=()=>setEq(b.dataset.c,S.equip[b.dataset.c]+ +b.dataset.d));
 $('eq').querySelectorAll('input').forEach(i=>i.onchange=()=>setEq(i.dataset.c,+i.value));$('court').value=S.court}
function setEq(c,v){v=Math.max(0,Math.min(99,Math.round(+v||0)));S.equip[c]=v;applyEquip();save();fillEquip()}
/* ---------- الميادين ---------- */
function cfgHtml(k){const c=dom().cfg[k];return `<div class="cfg"><div><label>الوحدات التعليمية</label><input type="number" min="0" max="40" data-k="${k}" data-f="n" value="${c.n}"></div><div><label>حصص الإدماج</label><input type="number" min="0" max="8" data-k="${k}" data-f="k" value="${c.k}"></div></div>`+
 [['diag','تقويم تشخيصي'],['mom','وضعية مشكلة انطلاقية (أم)'],['g','إدماج كلي'],['f','تقويم تحصيلي']].map(([f,t])=>`<label class="ck"><input type="checkbox" data-k="${k}" data-f="${f}" ${c[f]?'checked':''}>${t}</label>`).join('')+`<div class="tot" id="tot_${k}"></div>`}
function fillDom(){const ids=Object.keys(S.domains);$('domChips').innerHTML=ids.map(k=>`<button data-id="${k}" class="${k===S.cur?'on':''}" style="${k===S.cur?'':`border-color:${S.domains[k].color}`}">${esc(S.domains[k].name)}</button>`).join('');
 $('domChips').querySelectorAll('button').forEach(b=>b.onclick=()=>{readPlan();S.cur=b.dataset.id;save();fillDom();fillYear()});
 $('domName').value=dom().name;$('domColor').value=dom().color;theme();
 ['low','high'].forEach(k=>{$(k==='low'?'cfgLow':'cfgHigh').innerHTML=cfgHtml(k);totals(k)});
 document.querySelectorAll('#cfgLow [data-f],#cfgHigh [data-f]').forEach(i=>i.onchange=()=>{const c=dom().cfg[i.dataset.k];c[i.dataset.f]=i.type==='checkbox'?(i.checked?1:0):Math.max(0,+i.value||0);save();totals(i.dataset.k)})}
function totals(k){const c=dom().cfg[k];$('tot_'+k).textContent='المجموع: '+BANK.total(c)+' حصة'}
function fillYear(){const t=$('yTabs');t.innerHTML=[1,2,3,4,5].map(y=>{const has=dom().years[y]&&dom().years[y].rows.length;return `<button class="${y===Y?'on':''}" data-y="${y}">السنة ${GEN.LV[y]}${has?' ✓':''}</button>`}).join('');
 t.querySelectorAll('button').forEach(b=>b.onclick=()=>{readPlan();Y=+b.dataset.y;fillYear()});const y=yd();
 $('pGlob').value=y.glob||'';$('pFin').value=y.fin||'';[0,1,2].forEach(i=>$('pC'+i).value=(y.comps||[])[i]||'');[0,1,2,3].forEach(i=>$('pK'+i).value=((y.kn||[])[i]||[])[1]||'');$('pRes').value=y.res||'';
 fillRows();msg('genMsg',y.rows.length?`لهذه السنة ${y.rows.length} حصة جاهزة.`:(y.res?'لم تُولَّد حصص هذه السنة بعد — اضغط «توليد».':'لا يوجد مخطط لهذه السنة: ارفع ملف المخطط السنوي في الخطوة 1.'))}
function readPlan(){const y=yd();y.glob=$('pGlob').value;y.fin=$('pFin').value;y.comps=[0,1,2].map(i=>$('pC'+i).value);y.kn=['فكري','منهجي','تواصلي','شخصي واجتماعي'].map((n,i)=>[n,$('pK'+i).value]);y.res=$('pRes').value;save()}
function genYear(y,d){const p=d.years[y];if(!p||!p.res||!p.res.trim())return 0;const cfg=y<=3?d.cfg.low:d.cfg.high;
 const g=BANK.generateYear(BANK.seqFrom(cfg),y,{comps:p.comps,glob:p.glob,fin:p.fin,kn:p.kn,res:p.res});d.years[y]=Object.assign(g,{res:p.res});return g.rows.length}
function fillRows(){const y=yd();$('rows').innerHTML=y.rows.length?y.rows.map((r,i)=>`<div class="rowbox"><b>${esc(r.lab)}</b><label>التعلم</label><input data-i="${i}" data-f="lr" value="${esc(r.lr)}"><label>محتوى التعلم</label><input data-i="${i}" data-f="ct" value="${esc(r.ct)}">`+
 (r.course?`<label>نص المسلك</label><textarea data-i="${i}" data-f="story">${esc(r.story)}</textarea>`:'')+r.ws.map((w,j)=>`<div class="ws"><label>ورشة ${j+1} — الاسم</label><input data-i="${i}" data-j="${j}" data-f="t" value="${esc(w.t)}"><label>المهمة</label><input data-i="${i}" data-j="${j}" data-f="task" value="${esc(w.task)}"><label>الشرط</label><input data-i="${i}" data-j="${j}" data-f="cond" value="${esc(w.cond)}"></div>`).join('')+'</div>').join(''):'<p style="color:var(--mu)">لا توجد حصص بعد.</p>';
 $('rows').querySelectorAll('[data-f]').forEach(el=>el.oninput=()=>{const r=yd().rows[+el.dataset.i];if(el.dataset.j!==undefined)r.ws[+el.dataset.j][el.dataset.f]=el.value;else r[el.dataset.f]=el.value;save()})}
/* ---------- الطباعة ---------- */
function fillOut(){const sel=$('oDom'),cur=sel.value||S.cur;sel.innerHTML=Object.keys(S.domains).map(k=>`<option value="${k}">${esc(S.domains[k].name)}</option>`).join('');sel.value=S.domains[cur]?cur:S.cur;
 const d=S.domains[sel.value],ys=[1,2,3,4,5].filter(y=>d.years[y]&&d.years[y].rows.length),yo=$('oYear'),pv=yo.value;
 yo.innerHTML=(ys.length?'<option value="all">كل السنوات الجاهزة</option>':'')+ys.map(y=>`<option value="${y}">السنة ${GEN.LV[y]}</option>`).join('')||'<option value="">— لا توجد حصص جاهزة —</option>';if(pv&&[...yo.options].some(o=>o.value===pv))yo.value=pv}
function docFor(){const d=S.domains[$('oDom').value],v=$('oYear').value;if(!v)return null;const ys=v==='all'?[1,2,3,4,5].filter(y=>d.years[y]&&d.years[y].rows.length):[+v];return GEN.buildDoc($('kind').value,d,ys,{teacher:S.teacher,school:S.school})}
function viol(d){const out=[];Object.entries(d.years).forEach(([y,v])=>(v.rows||[]).forEach(r=>{const w=JSON.parse(JSON.stringify(r.ws));GEN.autofix(w);const x=GEN.violations(w);if(x.length)out.push(`السنة ${y} — ${r.lab}: ${x.join('، ')}`)}));msg('viol',out.length?'⚠ العتاد لا يكفي لحصص: '+out.slice(0,4).join(' | ')+(out.length>4?` … (+${out.length-4})`:'')+' — زد الكمية في الخطوة 2 أو عدّل ورشاتها.':'', 'err')}
function html(){const h=docFor();if(!h){toast('لا توجد حصص جاهزة: ولّد الحصص في الخطوة 3');return null}viol(S.domains[$('oDom').value]);return h}
/* ---------- طلب Claude (متقدم) ---------- */
function mkPrompt(){readPlan();const d=dom(),y=yd(),L=window.LIB,cfg=Y<=3?d.cfg.low:d.cfg.high,n=cfg.n;
 const eq=L.ORDER.map(c=>`${L.NAMES[c]} (${c}) ${S.equip[c]}`).join('، ');
 return `أنت أستاذ تربية بدنية بالمدرسة الابتدائية الجزائرية. اكتب حصص الميدان «${d.name}» للسنة ${GEN.LV[Y]} ابتدائي (الحصة ${Y===4?90:60} د).\nالكفاءة الشاملة: ${y.glob}\nالكفاءة الختامية: ${y.fin}\nمركبات الكفاءة: ${y.comps.join(' / ')}\nالمعارف المجندة: ${y.kn.map(k=>k.join(': ')).join(' | ')}\nالموارد المعرفية (* تعلم، - محتوى):\n${y.res}\n\nالقواعد: 4 ورشات ثابتة في كل حصة، كل ورشة سباق بين فريقين (أ) و(ب) على مسارين متوازيين بمهمة وحافز، ولا يشترط لمس اليد. عند المشي يُفرض شرط (قمع على الرأس، كرة موازنة). ألعاب ممتعة ومنوعة غير مكررة؛ ممنوع الوثب على الحلقات أو فيها ("الحلقات للرمي فقط") وممنوع «الجري ثم الوثب». العتاد المتاح فقط وبحد أقصى للوحدة: ${eq}. المكان: ${S.court}.\nالهيكل: ${BANK.seqFrom(cfg).join(' ← ')} (U = وحدات تعليمية، i = إدماج، g = إدماج كلي، f = تقويم تحصيلي، mom = الوضعية الأم، diag = تشخيصي) بمجموع ${BANK.total(cfg)} حصة، منها ${n} وحدة تعليمية.\nأجبني بـ JSON فقط: {"rows":[{"lab":"وحدة تعليمية (1 أ)","kd":"unit|i|g|diag|mom|f","lr":"التعلم","ct":"محتوى التعلم","course":true,"story":"نص المسلك","ws":[{"t":"اسم","k":"line|pairs|slalom|gates|mats|zones|circle|throw","eq":"cl2 bs2","task":"المهمة","cond":"الشرط","p":{"kind":"نفس k","d":6,"end":"cone|conesm|chair|bin|hoop|ball|mat","mode":"نص","n":4}}]}]}`}
/* ---------- ربط الأزرار ---------- */
function wire(){
 initDark();document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>{if(TAB==='dom')readPlan();go(b.dataset.t)});
 const drop=$('drop'),pdf=$('pdf');drop.onclick=()=>pdf.click();pdf.onchange=()=>{if(pdf.files[0])importPdf(pdf.files[0]);pdf.value=''};
 ['dragover','dragenter'].forEach(e=>drop.addEventListener(e,ev=>{ev.preventDefault();drop.classList.add('over')}));['dragleave','drop'].forEach(e=>drop.addEventListener(e,ev=>{ev.preventDefault();drop.classList.remove('over')}));
 drop.addEventListener('drop',ev=>{const f=ev.dataTransfer.files[0];if(f)importPdf(f)});
 $('teacher').value=S.teacher;$('school').value=S.school;$('teacher').oninput=e=>{S.teacher=e.target.value;save()};$('school').oninput=e=>{S.school=e.target.value;save()};
 $('court').oninput=e=>{S.court=e.target.value;save()};
 $('eqReset').onclick=()=>{S.equip=Object.assign({},DEFCAPS);applyEquip();save();fillEquip();toast('أُعيدت الكميات الأصلية')};
 $('eqFit').onclick=()=>{let fixed=0,left=0;Object.values(S.domains).forEach(d=>Object.values(d.years).forEach(y=>(y.rows||[]).forEach(r=>{if(GEN.violations(r.ws).length){GEN.autofix(r.ws);fixed++}if(GEN.violations(r.ws).length)left++})));save();
  msg('eqMsg',fixed?`عُدّلت ${fixed} حصة لتناسب العتاد${left?`، وتبقى ${left} حصة لا يكفيها العتاد (عدّل ورشاتها يدويًا أو زد الكمية)`:''}.`:'كل الحصص تناسب العتاد الحالي ✔','ok')};
 $('domName').oninput=e=>{dom().name=e.target.value;save();const b=$('domChips').querySelector(`[data-id="${S.cur}"]`);if(b)b.textContent=e.target.value};
 $('domColor').oninput=e=>{dom().color=e.target.value;save();theme()};
 $('addDom').onclick=()=>{const n=$('newDom').value.trim();if(!n)return toast('اكتب اسم الميدان أولًا');readPlan();const id='d'+Date.now(),i=Object.keys(S.domains).length;S.domains[id]={id,name:n,color:COLS[i%COLS.length],cfg:defCfg(false),years:{}};S.cur=id;$('newDom').value='';save();fillDom();fillYear();toast('أُضيف الميدان «'+n+'»')};
 $('delDom').onclick=function(){if(Object.keys(S.domains).length<2)return toast('لا يمكن حذف آخر ميدان');arm(this,'اضغط مرة أخرى للتأكيد',()=>{delete S.domains[S.cur];S.cur=Object.keys(S.domains)[0];save();fillDom();fillYear();toast('حُذف الميدان')})};
 ['pGlob','pFin','pC0','pC1','pC2','pK0','pK1','pK2','pK3','pRes'].forEach(i=>$(i).onchange=readPlan);
 const run=()=>{readPlan();const n=genYear(Y,dom());if(!n)return msg('genMsg','أدخل «الموارد المعرفية» أولًا (أو ارفع المخطط السنوي).','err');save();fillYear();msg('genMsg','تم توليد '+n+' حصة. انتقل إلى «المعاينة والطباعة».','ok')};
 $('gen').onclick=function(){if(yd().rows.length)arm(this,'سيُستبدل ما لديك — اضغط للتأكيد',run);else run()};
 $('genAll').onclick=()=>{readPlan();let c=0,s=0;[1,2,3,4,5].forEach(y=>{const p=dom().years[y];if(p&&!p.rows.length&&p.res&&p.res.trim()){s+=genYear(y,dom());c++}});save();fillYear();msg('genMsg',c?`ولّدتُ ${c} سنوات (${s} حصة).`:'لا توجد سنوات فارغة جاهزة للتوليد.',c?'ok':'err')};
 $('oDom').onchange=fillOut;
 $('prev').onclick=()=>{const h=html();if(h)$('frame').srcdoc=h};
 $('print').onclick=()=>{const h=html();if(!h)return;const f=$('frame');f.srcdoc=h;f.onload=()=>{setTimeout(()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(e){toast('افتحه في نافذة جديدة ثم اطبع')}},900);f.onload=null}};
 $('openW').onclick=()=>{const h=html();if(!h)return;const u=URL.createObjectURL(new Blob([h],{type:'text/html'}));const w=window.open(u,'_blank');if(!w)toast('المتصفح منع النافذة الجديدة')};
 $('exp').onclick=()=>{readPlan();const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='eps-data.json';document.body.appendChild(a);a.click();a.remove()};
 $('impBtn').onclick=()=>$('impFile').click();$('impFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(!o.domains)throw 0;S=o;load2();toast('تم الاستيراد')}catch(x){toast('ملف غير صالح')}};r.readAsText(f)};
 $('mkPrompt').onclick=()=>{const p=mkPrompt();$('prm').value=p;$('prm').select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}try{navigator.clipboard&&navigator.clipboard.writeText(p)}catch(e){}toast(ok?'تم نسخ الطلب — الصقه في Claude':'حدّد النص في الخانة وانسخه')};
 $('impJson').onclick=()=>{try{const o=JSON.parse($('ans').value.replace(/^\s*```(json)?|```\s*$/g,'').trim());if(!o.rows)throw 0;yd().rows=o.rows;save();fillYear();toast('تم استيراد الحصص')}catch(e){toast('الجواب ليس JSON صالحًا بصيغة {"rows":[...]}')}};
}
function load2(){S.equip=Object.assign({},DEFCAPS,S.equip||{});Object.values(S.domains).forEach((d,i)=>{if(!d.cfg)d.cfg=defCfg(i===0);if(!d.years)d.years={}});if(!S.domains[S.cur])S.cur=Object.keys(S.domains)[0];applyEquip();save();$('teacher').value=S.teacher||'';$('school').value=S.school||'';fillEquip();fillDom();fillYear()}
load();wire();fillEquip();fillDom();fillYear();go('plan');
window.__eps={importPdf,get S(){return S}};
})();
