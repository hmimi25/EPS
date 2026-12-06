// محرك الرسوم التوضيحية (SVG) — مساران (أ) و(ب)، مسالك فنية، ملعب الأفواج
(function(){
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TH=()=>window.THEME||'#1f4e79';
const CA='#1d70b8',CB='#c2410c';
const cone=(x,y,s=1,big=true)=>{const c=big?'#e8731c':'#f2c200';s*=big?1:.72;return `<polygon points="${x-8*s},${y+7*s} ${x+8*s},${y+7*s} ${x},${y-13*s}" fill="${c}" stroke="#7a3b00" stroke-width="1"/>`};
const chair=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})" stroke="#4b2e12" stroke-width="1.6" fill="#a8743a"><rect x="-10" y="-3" width="20" height="7"/><rect x="-10" y="-19" width="4" height="16"/><line x1="-9" y1="4" x2="-9" y2="13"/><line x1="9" y1="4" x2="9" y2="13"/></g>`;
const binn=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})" stroke="#333" stroke-width="1.2"><polygon points="-11,-12 11,-12 8,11 -8,11" fill="#8e9aa5"/><line x1="-11" y1="-7" x2="11" y2="-7"/><line x1="-4" y1="-4" x2="-3" y2="8"/><line x1="4" y1="-4" x2="3" y2="8"/></g>`;
const hoop=(x,y,s=1,big=true)=>{const r=(big?14:9)*s;return `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.55}" fill="none" stroke="#d4262c" stroke-width="3"/>`};
const ball=(x,y,s=1,big=true)=>{const r=(big?8:5.5)*s,c=big?'#e63946':'#2a9d8f';return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#222" stroke-width="1"/><path d="M${x-r},${y} Q${x},${y-r*.6} ${x+r},${y}" fill="none" stroke="#fff" stroke-width=".9"/>`};
const mat=(x,y,w=60,h=22,c='#2f8f5b')=>`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="4" fill="${c}" opacity=".9" stroke="#145a36" stroke-width="1.2"/>`;
const pupil=(x,y,c=CA,s=1,star=false)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-5" y="-4" width="10" height="13" rx="4" fill="${c}"/><circle cx="0" cy="-9" r="4.5" fill="${c}" stroke="#fff" stroke-width="1"/></g>`+(star?`<text x="${x-13*s}" y="${y+3}" font-size="13" fill="#f2b705" stroke="#7a5c00" stroke-width=".5">★</text>`:'');
const POSE={stand:"M0,-9 L0,3 M0,-6 L-7,1 M0,-6 L7,1 M0,3 L-4,13 M0,3 L4,13",wide:"M0,-9 L0,3 M0,-6 L-9,-3 M0,-6 L9,-3 M0,3 L-8,13 M0,3 L8,13",side:"M0,-9 L0,3 M0,-6 L-7,1 M0,-6 L7,1 M0,3 L-3,13 M0,3 L11,11",back:"M0,-9 L0,3 M0,-6 L-6,0 M0,-6 L6,0 M0,3 L-2,13 M0,3 L2,13",sit:"M0,-8 L0,4 M0,-5 L-6,1 M0,-5 L6,1 M0,4 L-9,9 M0,4 L9,9 M-9,9 L3,12 M9,9 L-3,12",chairsit:"M-3,-8 L-3,4 M-3,-5 L3,0 M-3,4 L8,4 M8,4 L8,13",squat:"M0,-4 L2,6 M2,-1 L9,3 M2,6 L-6,8 M-6,8 L-3,13",lie:"M-12,2 L4,2 M-6,2 L-6,-3 M4,2 L12,-2 M4,2 L12,4",belly:"M-12,2 L4,2 M-9,2 L-15,-2 M4,2 L12,0 M4,2 L12,5",sidelie:"M-12,2 L4,2 M-4,2 L2,-4 M4,2 L12,-1 M4,2 L12,5",four:"M-9,-3 L6,-3 M-8,-3 L-8,7 M5,-3 L5,7 M6,-3 L10,4",rfour:"M-9,4 L6,4 M-8,4 L-8,12 M5,4 L5,12 M-9,4 L-12,-2",onelegs:"M0,-9 L0,3 M0,-6 L-8,-2 M0,-6 L8,-2 M0,3 L0,13 M0,3 L8,4 L8,-1",kneel:"M0,-9 L0,3 M0,-6 L-7,1 M0,-6 L7,1 M0,3 L-5,10 M0,3 L5,10 M-5,10 L-9,13 M5,10 L1,13",bend:"M-4,-3 L3,5 M3,5 L3,13 M-4,-3 L4,-1 M3,5 L8,13",crawl:"M-12,3 L4,3 M-10,3 L-14,-1 M4,3 L12,1",run:"M0,-9 L-2,3 M0,-6 L-7,-1 M0,-6 L7,-3 M-2,3 L-8,12 M-2,3 L7,8",walk:"M0,-9 L0,3 M0,-6 L-5,0 M0,-6 L5,0 M0,3 L-5,13 M0,3 L5,13",jump:"M0,-12 L0,0 M0,-9 L-7,-14 M0,-9 L7,-14 M0,0 L-5,10 M0,0 L5,10",throw:"M0,-9 L0,3 M0,-6 L8,-12 M0,-6 L-6,0 M0,3 L-4,13 M0,3 L4,13"};
const HEAD={lie:[-15,0],belly:[-15,0],sidelie:[-15,0],crawl:[-15,0],four:[-13,-5],rfour:[-13,-5],bend:[-8,-8],squat:[-1,-9],chairsit:[-3,-13],sit:[0,-13],jump:[0,-16]};
const pose=(x,y,k,c='#222',s=1)=>{const h=HEAD[k]||[0,-13];return `<g transform="translate(${x},${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${POSE[k]||POSE.stand}"/><circle cx="${h[0]}" cy="${h[1]}" r="3.4" fill="${c}"/></g>`};
const arr=(x1,y1,x2,y2,c='#157347',dash=false,w=3)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${dash?' stroke-dasharray="6 4"':''} marker-end="url(#a${c.slice(1)})"/>`;
const txt=(x,y,t,cl='tn',fill='#111')=>`<text x="${x}" y="${y}" class="${cl}" fill="${fill}">${esc(t)}</text>`;
const icon=(k,x,y,s=1)=>({cone:cone,conesm:(x,y,s)=>cone(x,y,s,false),chair:chair,bin:binn,hoop:hoop,hoopsm:(x,y,s)=>hoop(x,y,s,false),ball:ball,ballsm:(x,y,s)=>ball(x,y,s,false),mat:(x,y,s)=>mat(x,y,46*s,18*s)}[k]||(()=>''))(x,y,s);
const AR={cone:'قمع كبير',conesm:'قمع صغير',chair:'كرسي',bin:'سلة مهملات',hoop:'حلقة كبيرة',hoopsm:'حلقة صغيرة',ball:'كرة كبيرة',ballsm:'كرة صغيرة',mat:'بساط'};
const DEFS=['157347','c1121f','1d70b8','b8860b'].map(c=>`<marker id="a${c}" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto"><path d="M0,0 L12,6 L0,12 z" fill="#${c}"/></marker>`).join('');
const STYLE=`<style>text{font-family:'Amiri','Traditional Arabic','FreeSerif','DejaVu Sans',sans-serif;direction:rtl}.tn{font-size:13px;text-anchor:middle}.tl{font-size:16px;font-weight:bold;text-anchor:middle}.tb{font-size:14px;font-weight:bold;text-anchor:middle}</style>`;
const T=36,S=196,BADGE=`<circle cx="190" cy="13" r="12" fill="#1d70b8"/>`;
function lane(cx,sp,col,tag){
 const k=sp.kind||'line',end=sp.end||'cone',n=sp.n||3,d=sp.d||8,mode=sp.mode||'';let s=[];
 s.push(`<rect x="${cx-72}" y="${T-12}" width="144" height="${S-T+12}" rx="6" fill="#f4f7f3" stroke="#b9c3b5" stroke-dasharray="4 3"/>`);
 s.push(`<circle cx="${cx}" cy="13" r="12" fill="${col}"/>`+txt(cx,19,tag,'tb','#fff'));
 let go=cx-30,back=cx+30;const endy=T+10;
 if(k==='line'||k==='pairs'){s.push(icon(end,cx,endy+6,1.25));
  if(sp.marks)for(let i=0;i<sp.marks;i++)s.push(icon('conesm',cx+58,S-30-i*(S-T-60)/Math.max(sp.marks-1,1),.8));
  s.push(arr(go,S-10,go,endy+30));}
 else if(k==='slalom'){const ys=[...Array(n)].map((_,i)=>S-34-i*(S-T-70)/Math.max(n-1,1));let pts=[[cx,S-12]];
  ys.forEach((y,i)=>{s.push(icon(sp.g||'cone',cx+(i%2?24:-24),y,1.05));pts.push([cx+(i%2?-24:24),y]);});
  pts.push([cx,endy+30]);s.push(icon(end,cx,endy+6,1.2));
  s.push(`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#157347" stroke-width="3" stroke-linejoin="round" marker-end="url(#a157347)"/>`);back=cx+50;}
 else if(k==='gates'){const g=sp.g||'cone';for(let i=0;i<n;i++){const y=S-40-i*(S-T-80)/Math.max(n-1,1);s.push(icon(g,cx-26,y,1),icon(g,cx+26,y,1),`<line x1="${cx-26}" y1="${y}" x2="${cx+26}" y2="${y}" stroke="#e8731c" stroke-width="1.2" stroke-dasharray="3 4"/>`);}
  s.push(icon(end,cx,endy+6,1.2),arr(cx,S-10,cx,endy+28));back=cx+56;go=cx;}
 else if(k==='mats'){const poses=sp.poses||[],m=sp.n||poses.length||3;for(let i=0;i<m;i++){const y=S-42-i*(S-T-84)/Math.max(m-1,1);s.push(mat(cx,y,76,30,sp.mc||'#2f8f5b'));if(poses.length)s.push(pose(cx,y+1,poses[i%poses.length],'#fff',1));s.push(txt(cx+46,y+4,String(i+1),'tb','#145a36'));}
  s.push(icon(end,cx,endy+6,1.2),arr(cx-58,S-10,cx-58,endy+28));go=cx-58;back=cx+62;}
 else if(k==='zones'){const zs=sp.zones||['بطيئة','متوسطة','سريعة'],h=(S-T-30)/zs.length,cols=['#dff3e4','#fff3c4','#ffd9c2','#f6c9d0'];
  zs.forEach((z,i)=>{const yy=S-(i+1)*h;s.push(`<rect x="${cx-70}" y="${yy}" width="140" height="${h}" fill="${cols[i%4]}" stroke="#999" stroke-width=".8"/>`+txt(cx+30,yy+h/2+5,z,'tb'));if(i)s.push(icon('conesm',cx-64,yy,.8),icon('conesm',cx+64,yy,.8));});
  s.push(icon(end,cx,endy+6,1.2),arr(cx-38,S-10,cx-38,endy+26,'#157347',false,4));go=cx-38;back=cx+66;}
 else if(k==='circle'){const oy=Math.floor((S+T)/2)+6;s.push(icon(end,cx,oy,1.3),`<ellipse cx="${cx}" cy="${oy+4}" rx="42" ry="30" fill="none" stroke="#157347" stroke-width="3" stroke-dasharray="7 4" marker-end="url(#a157347)"/>`,arr(cx-32,S-10,cx-32,oy+40));go=cx-32;back=cx+34;}
 else if(k==='throw'){const td=sp.td||4,ly=S-62,thr=sp.thr||'hoop';
  s.push(`<line x1="${cx-60}" y1="${ly}" x2="${cx+60}" y2="${ly}" stroke="#c1121f" stroke-width="4"/>`+txt(cx,ly+15,'خط الرمي','tn','#c1121f'),icon(end,cx,endy+8,1.3),
   `<path d="M${cx-4},${ly-12} Q${cx+50},${endy+10} ${cx+8},${endy+14}" fill="none" stroke="#1d70b8" stroke-width="3" stroke-dasharray="5 4" marker-end="url(#a1d70b8)"/>`,icon(thr,cx-36,ly-12,1),icon(thr,cx+36,ly-12,1),txt(cx+44,Math.floor((ly+endy)/2),td+' م','tb','#1d70b8'),arr(go,S-10,go,ly+22));back=cx+56;}
 s.push(`<line x1="${cx-80}" y1="${T}" x2="${cx-80}" y2="${S}" stroke="#444" stroke-width="1.2" stroke-dasharray="2 3"/>`);
 s.push(`<rect x="${cx-97}" y="${Math.floor((S+T)/2)-9}" width="34" height="17" rx="4" fill="#fff" stroke="#444" stroke-width=".8"/>`+txt(cx-80,Math.floor((S+T)/2)+4,d+' م','tb'));
 s.push(arr(back,k==='throw'?endy+30:endy+34,back,S-10,'#c1121f',true));
 if(mode)s.push(`<rect x="${go-24}" y="${k==='throw'?S-26:S-62}" width="48" height="17" rx="8" fill="#fff" stroke="${TH()}"/>`+txt(go,k==='throw'?S-13:S-50,mode,'tb',TH()));
 s.push(`<line x1="${cx-72}" y1="${S}" x2="${cx+72}" y2="${S}" stroke="#111" stroke-width="4"/>`);
 [cx-34,cx-8,cx+18].forEach((x,i)=>s.push(pupil(x,S+22,col,1.1,i===0)));
 const c=sp.carry;if(c==='cone')s.push(cone(cx-34,S+2,.6));if(c==='ball')s.push(ball(cx-20,S+18,.9,false));if(c==='ballbig')s.push(ball(cx-20,S+16,1.1));if(c==='hoop')s.push(hoop(cx-34,S+6,.8,false));if(c==='pair')s.push(`<line x1="${cx-8}" y1="${S+24}" x2="${cx+18}" y2="${S+24}" stroke="#222" stroke-width="3"/>`);
 return s.join('');}
const svg=(w,h,body)=>`<svg viewBox="0 0 ${w} ${h}" width="100%" xmlns="http://www.w3.org/2000/svg"><defs>${DEFS}</defs>${STYLE}${body}</svg>`;
function workshop(sp){return svg(400,232,`<rect width="400" height="232" fill="#fff"/>`+lane(300,sp,CA,'أ')+lane(100,sp,CB,'ب'));}
function wrap(t,n=22){const out=[];let cur='';t.split(/\s+/).forEach(w=>{if((cur+' '+w).length>n&&cur){out.push(cur);cur=w}else cur=(cur+' '+w).trim()});if(cur)out.push(cur);return out;}
function course(st){let s=`<rect width="800" height="500" fill="#fff"/>`;const tiles=[[404,2],[2,2],[2,252],[404,252]];
 st.forEach((o,i)=>{const [x0,y0]=tiles[i];s+=`<g transform="translate(${x0},${y0})"><rect width="394" height="244" rx="12" fill="#f5f9fd" stroke="${TH()}" stroke-width="2.5"/><g transform="translate(110,8)">${lane(190,o.p,'#1d70b8','').replace(BADGE,'')}</g><circle cx="30" cy="30" r="19" fill="${TH()}"/>`+txt(30,37,String(i+1),'tl','#fff')+txt(110,34,o.t,'tl',TH())+wrap(o.task).slice(0,9).map((l,j)=>txt(106,64+j*21,l,'tn','#222')).join('')+`</g>`;});
 s+=arr(396,124,408,124,'#157347',false,6)+arr(200,248,200,258,'#157347',false,6)+arr(398,372,410,372,'#157347',false,6)+txt(770,494,'■ نهاية المسلك','tb','#c1121f')+txt(770,16,'▶ الانطلاق','tb','#c1121f');return svg(800,500,s);}
function court(){const pos=[[290,36,'ورشة 1','الفوج 1 (بنات)','#1d70b8'],[110,36,'ورشة 2','الفوج 2 (بنات)','#c2410c'],[110,102,'ورشة 3','الفوج 3 (ذكور)','#157347'],[290,102,'ورشة 4','الفوج 4 (ذكور)','#7a5c99']];
 let s=`<rect width="400" height="140" rx="8" fill="#dfe9f3" stroke="${TH()}"/>`;
 pos.forEach(([x,y,w,g,c])=>{s+=`<rect x="${x-86}" y="${y-28}" width="172" height="56" rx="8" fill="#fff" stroke="${c}" stroke-width="2.4"/>`+txt(x-40,y-8,w,'tl',c)+txt(x+40,y-8,g,'tb');for(let i=0;i<8;i++)s+=pupil(x-70+i*20,y+14,c,.8);});
 s+=arr(204,36,196,36,'#c1121f')+arr(110,66,110,72,'#c1121f')+arr(196,102,204,102,'#c1121f')+arr(290,72,290,66,'#c1121f')+txt(200,74,'التبديل بالصافرة','tb','#c1121f');return svg(400,140,s);}
function circ(){let s=`<rect width="400" height="100" fill="#fff"/><ellipse cx="200" cy="50" rx="150" ry="38" fill="#eef5ee" stroke="#9bb89b"/>`;for(let i=0;i<16;i++){const a=i/16*2*Math.PI;s+=pupil(200+135*Math.cos(a),48+30*Math.sin(a),CA,.7);}
 return svg(400,100,s+txt(200,46,'دائرة الختام','tl','#157347')+txt(200,64,'تنفس عميق وتمطيط وأسئلة'));}
window.ENG={workshop,course,court,circ,AR,esc};
})();
