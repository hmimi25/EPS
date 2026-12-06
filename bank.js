// توليد الحصص من المخطط السنوي: بنك ورشات + قواعد التوزيع
(function(){
const D=window.GEN.DEFD;
// قوالب الورشات: {c} = محتوى التعلم
const B=[
['سباق الكنز','line','cl2 bs2','ينفّذ {c} وكرة صغيرة على الكف حتى القمع','سقوط الكرة = إعادة من مكان السقوط',{end:'cone',carry:'ball'}],
['حامل القمع','line','ch2 cs2','ينفّذ {c} وقمع صغير على الرأس حتى الكرسي','سقوط القمع = إعادة',{end:'chair',carry:'cone'}],
['ممر البوابات','gates','cs8 cl2','يعبر البوابتين بـ{c} دون لمس القمعين','لمس قمع = إعادة البوابة',{n:2,g:'conesm',end:'cone'}],
['تعرج الأفعى','slalom','cs6 cl2','ينفّذ {c} متعرجًا بين الأقماع','لمس قمع = إعادة المقطع',{n:3,g:'conesm',end:'cone'}],
['جسور الأبسطة','mats','mr6 cl2','يمر على الأبسطة ويؤدي {c} على كل بساط مع ثبات ثانيتين','الخروج من البساط = إعادة المحاولة',{n:3,poses:['stand','walk','kneel'],end:'cone'}],
['رمية الكنز','throw','ch2 hl4','ينفّذ {c} ثم يرمي حلقة نحو الكرسي من خلف الخط','الرمي من خلف الخط فقط',{end:'chair',thr:'hoop',td:3}],
['سلة الأبطال','throw','bn2 bs4','ينفّذ {c} ثم يرمي كرة صغيرة نحو السلة','الرمي من خلف الخط فقط',{end:'bin',thr:'ballsm',td:3}],
['هدف القمع','throw','cl2 bl2','ينفّذ {c} ثم يسقط القمع بالكرة الكبيرة','الرمي من خلف الخط فقط',{end:'cone',thr:'ball',td:4}],
['دارة السباق','circle','ch2','ينفّذ {c} حول الكرسي دورة كاملة','عدم الدوران حول الكرسي = إعادة',{end:'chair'}],
['القاطرة','pairs','cl2','ينفّذ مع زميله {c} متجاورين حتى القمع','افتراق الزميلين = إعادة',{end:'cone',carry:'pair'}],
['مناطق السرعة','zones','cs4 cl2','ينفّذ {c} بتدرج عبر المناطق الثلاث','عدم احترام وتيرة المنطقة = إعادة',{zones:['هادئة','متوسطة','سريعة'],end:'cone'}],
['نفق الكراسي','gates','ch4 cl2','ينفّذ {c} عبر ممر الكراسي دون لمسها','لمس كرسي = إعادة',{n:2,g:'chair',end:'cone'}],
['بريد السلة','line','bn2 bs2','ينفّذ {c} وكرة صغيرة في اليد ثم يضعها في السلة','سقوط الكرة = إعادة',{end:'bin',carry:'ball'}],
['ظل الزميل','pairs','cl2','يقلّد زميله في {c} حتى القمع','عدم التقليد الصحيح = إعادة',{end:'cone',carry:'pair'}],
['تحدي الكرة الكبيرة','line','cl2 bl2','ينفّذ {c} وكرة كبيرة بين اليدين','سقوط الكرة = إعادة',{end:'cone',carry:'ballbig'}],
['منعرج الكراسي','slalom','ch4 cl2','ينفّذ {c} متعرجًا بين الكراسي','لمس كرسي = إعادة',{n:2,g:'chair',end:'cone'}],
['رماة الأقماع','throw','cs2 bs2','ينفّذ {c} ثم يسقط القمع الصغير بكرة صغيرة','الرمي من خلف الخط فقط',{end:'conesm',thr:'ballsm',td:3}],
['عبور الأبسطة','mats','mr4 cl2','ينفّذ {c} فوق بساطين متتاليين دون الخروج منهما','الخروج من البساط = إعادة',{n:2,poses:['walk','stand'],end:'cone'}],
['رمي الحلقات الصغيرة','throw','ch2 hs4','ينفّذ {c} ثم يرمي حلقة صغيرة نحو الكرسي','الرمي من خلف الخط فقط',{end:'chair',thr:'hoopsm',td:3}],
['مسلك الإيقاع','zones','cs2 cl2','ينفّذ {c} بإيقاع يتغير عند كل منطقة','عدم تغيير الإيقاع = إعادة',{zones:['بطيء','سريع'],end:'cone'}],
['دارة السلة','circle','bn2 bs2','ينفّذ {c} حول السلة ثم يضع الكرة الصغيرة فيها','سقوط الكرة = إعادة',{end:'bin',carry:'ball'}]];
const ST=[['محطة الوضعية','mats','mr3 cl1',{n:3,poses:['stand','wide','walk'],end:'cone'}],['محطة التنقل','zones','cs3 cl1',{zones:['بطيء','متوسط','سريع'],end:'cone'}],['محطة التعرج','slalom','cs4 cl1',{n:4,g:'conesm',end:'cone'}],['محطة الرمي','throw','ch1 hs2',{end:'chair',thr:'hoopsm',td:4}]];
const VERB=[['يتعرف على','يكتشف','يتبين'],['يحافظ على','يضبط','يتحكم في','يوظف'],['يحترم','يلتزم بـ','يراعي','يتقيد بـ']];
const PRESETS={P1:{name:'مع تقويم تشخيصي (مثل الميدان الأول)',low:['diag','mom','U6','i1','U6','i2','g','f'],high:['diag','mom','U3','i1','U3','i2','g','f']},
 P2:{name:'بلا تقويم تشخيصي (مثل الميدان الثاني)',low:['mom','U6','i1','U6','i2','g','f'],high:['mom','U3','i1','U2','i2','f']}};
function parseRes(t){const it=[];let cur=null;(t||'').split(/\n/).map(s=>s.trim()).filter(Boolean).forEach(l=>{if(l[0]==='*'||l[0]==='✱'){cur={lrn:l.replace(/^[*✱]\s*/,''),cs:[]};it.push(cur)}else{if(!cur){cur={lrn:'',cs:[]};it.push(cur)}cur.cs.push(l.replace(/^[-–—•]\s*/,''))}});
 return it.map(x=>x.cs.length?x:{lrn:x.lrn,cs:[x.lrn]}).filter(x=>x.cs.length)}
const clean=s=>String(s).replace(/[:：]/g,' ').replace(/\s+/g,' ').trim();
function caps(w){return window.GEN.violations([w])}
function pickWS(y,ptr,unitC,used){const out=[],kinds=new Set(),start=ptr.v,short=clean(unitC).split(' ').slice(0,3).join(' ');let tries=0;
 while(out.length<4&&tries<60){const b=B[(start+ptr.k++)%B.length];tries++;if(kinds.has(b[1])&&tries<30)continue;
  const w={t:b[0]+' — '+short,k:b[1],eq:b[2],task:b[3].replace('{c}',clean(unitC)),cond:b[4],p:Object.assign({kind:b[1],d:D[y],mode:short.slice(0,10)},b[5])};
  const T=window.GEN.tally(out.concat([w])),CAP=window.LIB.CAPS;if(Object.keys(T).some(c=>T[c]>CAP[c]*1.0&&!['cl','cs','bl','bs','mr'].includes(c)))continue;kinds.add(b[1]);out.push(w)}
 ptr.v=start+3;window.GEN.autofix(out);return out}
function course(y,cs){return ST.map((s,i)=>({t:s[0]+' '+(i+1),k:s[1],eq:s[2],task:'ينفّذ '+clean(cs[i%cs.length]||'المطلوب')+' ضمن المحطة',cond:'',p:Object.assign({kind:s[1],d:D[y],mode:''},s[3])}))}
function generateYear(preset,y,plan){const seq=Array.isArray(preset)?preset:((PRESETS[preset]||PRESETS.P1)[y<=3?'low':'high']),items=parseRes(plan.res);const flat=[];items.forEach(it=>it.cs.forEach(c=>flat.push({c,l:it.lrn})));
 const nU=seq.reduce((a,s)=>a+(/^U(\d+)$/.test(s)?+/^U(\d+)$/.exec(s)[1]:0),0);let uk=0,ik=0;const rows=[],ptr={v:0,k:0},allC=flat.map(f=>f.c);
 const FIXT={diag:['تقويم تشخيصي (مسلك فني)','يشخص مكتسباته القبلية في وضعيات الميدان'],mom:['وضعية مشكلة انطلاقية (أم)','يضع المتعلم أمام وضعية مشكلة تتطلب توظيف مكتسباته والبحث عن حل لتعلم جديد'],g:['حصة الإدماج الكلي','يوظف مجموع موارد الميدان في وضعية مركبة دالة'],f:['التقويم التحصيلي','يبرهن على مدى تحكمه في مركبات الكفاءة الختامية']};
 seq.forEach(s=>{const m=/^U(\d+)$/.exec(s);
  if(m){for(let q=0;q<+m[1];q++,uk++){const comp=Math.floor(uk*3/nU),per=flat.length/nU,a=Math.floor(uk*per),b=Math.max(a+1,Math.floor((uk+1)*per)),sl=flat.slice(a,b).map(f=>f.c);let ct=(sl.length?sl:[flat[Math.min(a,flat.length-1)]&&flat[Math.min(a,flat.length-1)].c||plan.fin||'']).map(clean).join('، ');
   if(!sl.length)ct+=' (تعمّق)';const vs=VERB[comp],lr=vs[(uk)%vs.length]+' '+clean(sl[0]||ct);
   const lab=y<=3?`وحدة تعليمية (${Math.floor(uk/2)+1} ${uk%2?'ب':'أ'})`:`وحدة تعليمية (${uk+1})`;rows.push({lab,kd:'unit',lr,ct,ws:pickWS(y,ptr,ct,0)})}}
  else if(s==='i1'||s==='i2'){ik++;const us=rows.filter(r=>r.kd==='unit'),sel=us.slice(-4).map((r,j)=>Object.assign({},r.ws[j%4],{t:'إدماج — '+r.ws[j%4].t.split(' — ')[0]}));rows.push({lab:`حصة إدماجية (${ik})`,kd:'i',lr:'يدمج مكتسبات الوحدات السابقة',ct:'دمج '+us.slice(-4).map(r=>r.ct.split('،')[0]).join(' و'),ws:JSON.parse(JSON.stringify(sel))})}
  else{const f=FIXT[s];const isC=s!=='g';rows.push(Object.assign({lab:f[0],kd:s,lr:f[1],ct:s==='diag'?'مسلك فني':s==='mom'?'الوضعية المشكلة الأم':s==='f'?'تقويم تحصيلي':'إدماج كلي'},
   isC?{course:true,story:(s==='diag'?'مسلك فني واحد بأربع محطات يمر به كل متعلم وحده بالتتابع ويغطي ما في السنة':s==='mom'?'وضعية مشكلة تضع المتعلم أمام مسار من أربع محطات ثم يبحث الفوج عن أنجع حل':'نسخة محسّنة من الوضعية الأم بمسار أطول وشروط إضافية')+'. عدّل النص ليناسب ميدانك.',ws:course(y,allC)}:{ws:JSON.parse(JSON.stringify(rows.filter(r=>r.kd==='unit').slice(-4).map((r,j)=>Object.assign({},r.ws[(j+1)%4],{t:'إدماج كلي — '+r.ws[(j+1)%4].t.split(' — ')[0]}))))}))}});
 return {comps:plan.comps.slice(),glob:plan.glob,fin:plan.fin,kn:plan.kn.map(x=>x.slice()),rows}}
function seqFrom(c){c=c||{};const n=Math.max(0,+c.n||0),k=Math.max(0,+c.k||0),q=[];if(c.diag)q.push('diag');if(c.mom)q.push('mom');
 if(k===0){if(n)q.push('U'+n)}else{const base=Math.floor(n/k);let rem=n-base*k;for(let i=0;i<k;i++){const m=base+(i<rem?1:0);if(m)q.push('U'+m);q.push('i'+(i%2?2:1))}}
 if(c.g)q.push('g');if(c.f)q.push('f');return q}
const total=c=>seqFrom(c).reduce((a,s)=>a+(/^U(\d+)$/.test(s)?+s.slice(1):1),0);
const DEFCFG=(low)=>low?{n:12,k:2,diag:1,mom:1,g:1,f:1}:{n:6,k:2,diag:1,mom:1,g:1,f:1};
window.BANK={PRESETS,generateYear,parseRes,seqFrom,total,DEFCFG};
})();
