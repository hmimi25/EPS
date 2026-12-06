/* محلل المخطط السنوي: يحوّل عناصر pdf.js (نص + إحداثيات) إلى ميادين */
(function(){
const LV={'أولى':1,'اولى':1,'الأولى':1,'ثانية':2,'الثانية':2,'ثالثة':3,'الثالثة':3,'رابعة':4,'الرابعة':4,'خامسة':5,'الخامسة':5};
const clean=s=>String(s).replace(/[‎‏‪-‮⁦-⁩؜]/g,'').replace(/[\u0000-\u001f]/g,'').replace(/[A-Za-z@]/g,'').replace(/\s+/g,' ').trim();
const glue=s=>s.replace(/(^|\s)و\s+(?=[ء-ي])/g,'$1و').replace(/\s+([،.:])/g,'$1').replace(/\s+/g,' ').trim();
function lines(items){ // يجمع عناصر عمود في أسطر
 const L=[];[...items].sort((a,b)=>b.y-a.y).forEach(it=>{let l=L.find(l=>Math.abs(l.y-it.y)<=2.5);if(!l){l={y:it.y,a:[]};L.push(l)}l.a.push(it)});
 return L.sort((a,b)=>b.y-a.y).map(l=>{const a=l.a.sort((p,q)=>q.x-p.x);let s='',prev=null;a.forEach(it=>{const t=it.s;if(prev&&(prev.x-(it.x+it.w))>1.3)s+=' ';s+=t;prev=it});return glue(clean(s))}).filter(Boolean)}
function bullets(ls){const b=[];ls.forEach(l=>{if(/^[-–•*]/.test(l)||/^(فكري|منهجي|تواصلي|شخصي)/.test(l)&&/[:：]/.test(l.slice(0,22))||!b.length)b.push(l.replace(/^[-–•*]\s*/,''));else b[b.length-1]+=' '+l});return b.map(glue)}
function col(it){const r=it.x+it.w;return r>775?0:r>675?1:r>550?2:r>385?3:r>228?4:5}
function parsePage(items,idx){
 items=items.map(i=>({s:i.s,x:i.x,y:i.y,w:i.w}));
 let level=idx+1;const head=items.filter(i=>i.y>480).map(i=>i.s).join(' ');
 const m=/سنة\s+(\S+)/.exec(clean(items.find(i=>/سنة/.test(i.s)&&/ابتدائي/.test(i.s))?.s||''));if(m&&LV[m[1]])level=LV[m[1]];
 const gl=items.find(i=>/الشاملة/.test(i.s));let glob='';
 if(gl){glob=lines(items.filter(i=>Math.abs(i.y-gl.y)<=2.5&&i!==gl&&i.x<gl.x-1)).join(' ')}
 const hdr=items.find(i=>/^المعايير/.test(i.s));const hy=hdr?hdr.y:440;
 const body=items.filter(i=>i.y<hy-3&&!(i.y<110&&/^(المفتش|المدير\(ة\)|الأستاذ\(ة\))$/.test(i.s.trim())));
 const marks=lines0(body.filter(i=>col(i)===5)).filter(l=>/المعيار\s*0?1(\D|$)/.test(l.t)).map(l=>l.y);
 const doms=[];
 marks.forEach((y0,k)=>{const lo=k+1<marks.length?marks[k+1]:-1;const band=body.filter(i=>i.y<=y0+4&&i.y>lo+4);
  const c=n=>band.filter(i=>col(i)===n);
  const name=glue(lines(c(0)).join(' '));
  const fin=lines(c(1)).join(' ');
  const comps=bullets(lines(c(2)));
  const kl=bullets(lines(c(3)));
  // الموارد المعرفية: سطر ينتهي بنقطتين = تعلم (*) وما بعده محتواه
  let res=[],open=false;kl.forEach(t=>{if(/[:：]$/.test(t)){res.push('* '+t.replace(/[:：]$/,''));open=true}else{res.push('- '+t)}});
  const cr=bullets(lines(c(4)).join('\n').replace(/(فكري|منهجي|تواصلي|شخصي\s*\/\s*اجتماعي)\s*:/g,'\n$1:').split('\n').map(x=>x.trim()).filter(Boolean));const kn=[];const NM=['فكري','منهجي','تواصلي','شخصي'];
  let cur=null;cr.forEach(t=>{const mm=/^(فكري|منهجي|تواصلي|شخصي\s*\/?\s*اجتماعي|شخصي)\s*[:：]\s*(.*)$/.exec(t);if(mm){cur=[mm[1].replace(/\s*\/\s*/,' و').replace(/^شخصي$/,'شخصي واجتماعي').replace('شخصي و','شخصي و'),[]];kn.push(cur);if(mm[2].replace(/^[-*\s]+/,''))cur[1].push(mm[2])}else if(cur)cur[1].push(t)});
  const knn=['فكري','منهجي','تواصلي','شخصي واجتماعي'].map(n=>{const f=kn.find(k=>k[0].replace(/\s/g,'').startsWith(n.slice(0,4)));return [n,f?f[1].map(x=>x.replace(/^[-–•*]\s*/,'')).join('. ').replace(/\.\s*\./g,'.'):'']});
  doms.push({name,fin,comps:[0,1,2].map(i=>comps[i]||''),res:res.join('\n'),kn:knn})});
 return {level,glob,doms}}
function lines0(items){const L=[];[...items].sort((a,b)=>b.y-a.y).forEach(it=>{let l=L.find(l=>Math.abs(l.y-it.y)<=2.5);if(!l){l={y:it.y,a:[]};L.push(l)}l.a.push(it)});return L.map(l=>({y:l.y,t:l.a.sort((p,q)=>q.x-p.x).map(i=>i.s).join(' ')}))}
function parseAll(pages){const out={teacher:'',school:'',years:{}};
 pages.forEach((items,i)=>{const r=parsePage(items,i);out.years[r.level]=r;
  const below=lab=>{const h=items.find(x=>x.s.includes(lab));if(!h)return '';const c=h.x+h.w/2;const cand=items.filter(x=>x.y<h.y-3&&x.y>h.y-25).sort((a,b)=>Math.abs(a.x+a.w/2-c)-Math.abs(b.x+b.w/2-c))[0];return cand?glue(clean(cand.s)):''};
  if(!out.teacher)out.teacher=below('الأستاذ(ة)');if(!out.school)out.school=below('المؤسسة')});
 return out}
window.PLAN={parsePage,parseAll,clean,glue};
if(typeof module!=='undefined')module.exports=window.PLAN;
})();
