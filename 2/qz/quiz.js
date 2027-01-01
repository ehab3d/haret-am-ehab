/* تحدي الحارة: لعبة الأسئلة على قهوة المعلم رجب. بتتحمّل لما اللاعب يفتحها بس.
   open(api) → {el, close}. اللعبة الأساسية بتبعت api: {pic, url, name, ch, net, toast, back, sfx, fee, can, take, need, rec, save, done} */
const E=(()=>{/* تحدي الحارة: قواعد اللعبة لوحدها من غير شكل، عشان تتجرب لوحدها وتنفع للأونلاين بعدين */
const CATS=['his','geo','sci','spo','art','hlt'];
const STAR='star',RUN=3,DUEL=3,CAP=15;
const MIX={1:[[1,1]],2:[[1,.35],[2,1]],3:[[2,.4],[3,1]]};
const hid=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)};
const mix=(a,r=Math.random)=>{a=[...a];for(let i=a.length;i>1;){const j=r()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* سؤال ما اتشافش قبل كده من الباب ده. لما أسئلة المستوى تخلص بتتعاد من الأول */
function draw(bank,seen,cat,lv,r=Math.random){
  const x=r(),L=MIX[lv].find(m=>x<m[1])[0],S=seen[cat]??=[],all=bank[cat].filter(q=>q[0]==L);
  let p=all.filter(q=>!S.includes(hid(q[1]+q[2])));
  if(!p.length){const ids=all.map(q=>hid(q[1]+q[2])),last=S[S.length-1];seen[cat]=S.filter(i=>!ids.includes(i));p=all.filter(q=>hid(q[1]+q[2])!=last)}
  const q=p[r()*p.length|0];seen[cat].push(hid(q[1]+q[2]));
  const o=mix([2,3,4,5],r);return{i:bank[cat].indexOf(q),z:o,cat,lv:L,q:q[1],o:o.map(i=>q[i]),a:o.indexOf(2),f:q[6],k:q[7]}
}
/* نفس السؤال على الموبايل التاني: رقمه وترتيب إجاباته. null لو الرسالة مش سليمة */
function same(bank,seen,cat,i,z){const q=Number.isInteger(i)&&bank[cat][i];if(!q||!Array.isArray(z)||[...z].sort().join()!='2,3,4,5')return null;
  const S=seen[cat]??=[],d=hid(q[1]+q[2]);if(!S.includes(d))S.push(d);return{cat,lv:q[0],q:q[1],o:z.map(j=>q[j]),a:z.indexOf(2),f:q[6],k:q[7]}}
const fresh=(need,lv,op)=>({v:1,need,lv,op,turn:0,b:[[],[]],run:[0,0],ok:[0,0],n:[0,0],t:[0,0],q:0});
const miss=(g,p)=>CATS.filter(c=>!g.b[p].includes(c));
/* الشارات اللي مع الخصم ومش معايا، دي اللي ينفع أتحداه عليها */
const steal=(g,p)=>g.b[1-p].filter(c=>!g.b[p].includes(c));
const spin=(r=Math.random)=>{const i=r()*7|0;return i<6?CATS[i]:STAR};
function answer(g,p,ok){g.n[p]++;if(ok){g.ok[p]++;g.run[p]++;if(g.run[p]>=RUN){g.run[p]=0;return'pick'}return'again'}g.run[p]=0;pass(g);return'pass'}
function badge(g,p,cat,ok){g.n[p]++;g.run[p]=0;if(ok){g.ok[p]++;g.b[p].push(cat);return won(g,p)?'win':'again'}pass(g);return'pass'}
/* التحدي: الأكتر إجابات صح ياخد الشارة، والتعادل الشارة تفضل مع صاحبها */
function duel(g,p,cat,me,he){g.run[p]=0;g.n[p]+=DUEL;g.n[1-p]+=DUEL;g.ok[p]+=me;g.ok[1-p]+=he;
  if(me>he){g.b[1-p]=g.b[1-p].filter(c=>c!=cat);g.b[p].push(cat);return won(g,p)?'win':'again'}pass(g);return'pass'}
function pass(g){g.f=1;g.t[g.turn]++;g.turn=1-g.turn}
const won=(g,p)=>g.b[p].length>=g.need;
/* لو الماتش طوّل: بعد 15 دور لكل واحد اللي معاه شارات أكتر يكسب، وبعدها الأكتر إجابات صح */
function over(g){if(won(g,0))return 0;if(won(g,1))return 1;if(g.t[0]<CAP||g.t[1]<CAP||g.net&&(!g.f||g.t[0]!=g.t[1]))return-1;
  const d=g.b[0].length-g.b[1].length||g.ok[0]-g.ok[1];return d<0?1:d||!g.net?0:-1}
/* أونلاين: الاتنين لازم يحسبوا نفس النتيجة، فالحد بيتراجع أول الدور بس، والتعادل الكامل بيكمّل */
/* الكمبيوتر */
const OPS=[{k:'zizo',n:'زيزو',s:'سهل',p:.5},{k:'ragab',n:'المعلم رجب',s:'متوسط',p:.66},{k:'gaber',n:'عم جابر',s:'صعب',p:.78}];
const aiOk=(op,r=Math.random)=>r()<OPS[op].p;
const aiPick=(g,p,r=Math.random)=>{const s=steal(g,p),m=miss(g,p);if(s.length&&(r()<.3||m.every(c=>s.includes(c))&&r()<.5))return{t:'duel',c:s[r()*s.length|0]};return{t:'badge',c:m[r()*m.length|0]}};

return{CATS,STAR,hid,mix,draw,same,fresh,miss,steal,spin,answer,badge,duel,pass,won,over,OPS,aiOk,aiPick,RUN,DUEL,CAP}})();
const L=(()=>{/* القعدة أونلاين: قناة بين موبايلين بكود من 6 أرقام. كل رسالة ليها رقم وبتتعاد لحد ما توصل بالترتيب.
   link({url,key,code,host,v,me}, cb) ، cb: {join, stat, gone, fail, ph, rm} */
const ID=()=>[...crypto.getRandomValues(new Uint8Array(10))].map(t=>t.toString(36).padStart(2,'0')).join('').slice(0,10),
obj=t=>t&&typeof t=='object'&&!Array.isArray(t);
const nc=()=>String(crypto.getRandomValues(new Uint32Array(1))[0]%9e5+1e5);
const digits=t=>String(t??'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/\D/g,'').slice(0,6);
const clean=t=>({nm:String(t?.nm??'').replace(/[^\p{L}\p{M}\p{N} ._-]/gu,'').trim().slice(0,14)||'صاحبك',ch:t?.ch=='g'?'g':'b'});
function wire(topic,url,key,on){let ws=null,ref=0,hb=0,alive=1,rt=0,n=0,up=!1,off=!1,jr='';const T='realtime:'+topic,
  put=(t,e,p)=>{ws?.readyState==1&&ws.send(JSON.stringify({topic:t,event:e,payload:p,ref:String(++ref),join_ref:jr}))},
  lost=()=>{clearInterval(hb);up=!1;if(!off){clearTimeout(rt);rt=setTimeout(go,Math.min(8e3,500*2**n++))}},
  go=()=>{if(off)return;try{ws=new WebSocket(url.replace(/^http/,'ws')+'/realtime/v1/websocket?apikey='+encodeURIComponent(key)+'&vsn=1.0.0')}catch(e){return lost()}const w=ws;
    w.onopen=()=>{if(w!==ws)return;jr=String(ref+1);put(T,'phx_join',{config:{broadcast:{ack:!1,self:!1},presence:{enabled:!1},private:!1}});alive=1;clearInterval(hb);hb=setInterval(()=>{if(alive){alive=0;put('phoenix','heartbeat',{})}else w.close()},24e3)};
    w.onmessage=m=>{if(w!==ws||typeof m.data!='string'||m.data.length>9e3)return;let a;try{a=JSON.parse(m.data)}catch(e){return}if(a.topic=='phoenix')alive=1;else if(a.topic==T){if(a.event=='phx_reply'&&a.ref==jr){if(a.payload?.status=='ok'){up=!0;n=0;on.up()}else w.close()}else if(a.event=='broadcast'&&a.payload?.event=='m'){if(obj(a.payload.payload))on.msg(a.payload.payload)}else if(a.event=='phx_error'||a.event=='phx_close')w.close()}};
    w.onclose=()=>{w===ws&&lost()};w.onerror=()=>{}},
  wake=()=>{if(document.hidden||up||off||ws?.readyState==0)return;clearTimeout(rt);n=0;go()};
  document.addEventListener('visibilitychange',wake);addEventListener('online',wake);go();
  return{get up(){return up},send(p){up&&put(T,'broadcast',{type:'broadcast',event:'m',payload:p})},close(){off=!0;clearInterval(hb);clearTimeout(rt);document.removeEventListener('visibilitychange',wake);removeEventListener('online',wake);const w=ws;w&&setTimeout(()=>{try{w.close(1e3,'bye')}catch(e){}},250)}}}
function link(o,cb){const id=ID(),t0=performance.now();let peer=null,out=[],sq=0,got=0,box=[],want=null,seen=t0,hi=0,ping=0,sent=0,bad=0,off=!1,pn=null;
  const now=()=>performance.now(),P=(k,x)=>w.send({s:id,to:peer??void 0,k,...x}),
  flush=()=>{if(out.length&&peer){sent=now();P('R',{l:out.slice(0,4)})}},
  feed=()=>{while(want&&box.length){const m=box.shift(),f=want;if(f.k==m.k){want=null;f.res(m.d)}else if(m.k=='rm')cb.rm();else{want=null;f.rej('mix')}}if(!want)while(box[0]?.k=='rm'){box.shift();cb.rm()}},
  msg=m=>{if(off||typeof m.s!='string'||m.s.length>16||m.s==id||m.to&&m.to!=id)return;
    if(o.host&&m.k=='hi'){if(m.v!==o.v)return w.send({s:id,to:m.s,k:'ve'});if(peer&&m.s!=peer)return w.send({s:id,to:m.s,k:'fu'});const nw=!peer;peer=m.s;seen=now();if(nw)pn=clean(m.me);P('ok',{me:o.me});if(nw)cb.join(pn);return}
    if(!o.host&&!peer){if(m.to!=id)return;if(m.k=='ok'){peer=m.s;pn=clean(m.me);seen=now();cb.join(pn);flush()}else if(m.k=='fu'||m.k=='ve')cb.fail(m.k);return}
    if(m.s!=peer)return;seen=now();
    if(m.k=='R'&&Array.isArray(m.l)){for(const x of m.l.slice(0,4))if(obj(x)&&x.q===got+1&&typeof x.k=='string'){got++;box.push({k:x.k,d:obj(x.d)?x.d:{}})}P('K',{a:got});feed()}
    else if(m.k=='K'||m.k=='pi'){if(Number.isInteger(m.a))out=out.filter(x=>x.q>m.a);if(out.length&&m.k=='pi')flush()}
    else if(m.k=='ph')cb.ph(m.i);else if(m.k=='by')cb.gone('by')},
  tick=()=>{const t=now();if(!peer){if(!o.host&&w.up&&t-hi>1500){hi=t;w.send({s:id,k:'hi',v:o.v,me:o.me})}cb.stat(w.up,t-t0);if(o.host&&t-t0>9e5)cb.fail('old');return}
    if(t-ping>4e3){ping=t;P('pi',{a:got})}if(out.length&&t-sent>2200)flush();
    if(document.hidden){seen=Math.max(seen,t-9e3);return}
    const b=t-seen>11e3||!w.up?1:0;if(b!=bad){bad=b;cb.stat(!b,0)}if(t-seen>12e4)cb.gone('net')},
  bye=()=>P('by'),vis=()=>{document.hidden||(seen=now())};
  const w=wire('hara-qz-'+o.code,o.url,o.key,{msg,up:flush}),iv=setInterval(tick,400);addEventListener('pagehide',bye);document.addEventListener('visibilitychange',vis);
  return{get pn(){return pn},host:o.host,code:o.code,send(k,d={}){out.push({q:++sq,k,d});flush()},recv:k=>new Promise((res,rej)=>{want={k,res,rej};feed()}),say(i){P('ph',{i})},
    close(stop){if(off)return;off=!0;peer&&bye();clearInterval(iv);removeEventListener('pagehide',bye);document.removeEventListener('visibilitychange',vis);w.close();want?.rej(stop);want=null}}}

return{nc,digits,link}})();
const K='hara-qz',N={his:'تاريخ',geo:'جغرافيا',sci:'علوم',spo:'رياضة',art:'فن ولغة',hlt:'صحة',star:'النجمة'},
I={his:12,geo:42,sci:46,spo:10,art:53,hlt:26,star:51},
C={his:'#b0722a',geo:'#22857d',sci:'#5b4a9c',spo:'#2f7d3a',art:'#c4336a',hlt:'#c22238',star:'#e2b04a'},
/* شخصية كل باب من الحارة */
W={his:['ihab','عم إيهاب'],geo:['samir','عم سمير التاكسي'],sci:['karim','كريم الجوكر'],spo:['negm','كابتن نجم'],art:['eman','أبلة إيمان'],hlt:['rahma','دكتورة رحمة']},
LV=[['صغار','من 6 لـ 9'],['شباب','من 10 لـ 15'],['كبار','16 وفوق']],
T=[[0,'زبون جديد'],[1,'ناصح الترابيزة'],[5,'لمّيح القهوة'],[12,'أستاذ الحارة'],[25,'موسوعة الحارة']],
YES=['الله ينوّر!','برافو عليك!','صح الصح!','يا سلام عليك!','دماغك شغالة!'],NO=['ولا يهمك','قريبة!','المرة الجاية','معلومة جديدة أهي'],
pk=a=>a[Math.random()*a.length|0],ar=n=>n==1?'شارة واحدة':n==2?'شارتين':n+' شارات';
const h=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k.filter(x=>x||x===''));return e};
/* وشوش الشخصيات مرسومة بالكود، فمافيش صور تنزل */
const F={ihab:{s:'#b97a50',b:'#f4ecdf',cap:'#f6e8cb',w:'#1f3350'},samir:{s:'#c98d62',m:'#3a2a22',hr:'#3a2a22',w:'#d9a441',g:0},karim:{s:'#d9a071',hr:'#1d1518',w:'#22857d',spk:1},negm:{s:'#a8683f',hr:'#17110f',hat:'#c22238',w:'#c22238',m:'#17110f'},
eman:{s:'#e0aa80',hj:'#7c2350',w:'#7c2350',gl:1},rahma:{s:'#d99c72',hj:'#22857d',w:'#fff',doc:1},zizo:{s:'#c98d62',hr:'#2a1a12',w:'#e0384a',kid:1},ragab:{s:'#b5764c',cap:'#fff6e0',w:'#5a643f',m:'#54463c'},gaber:{s:'#a66b45',tur:'#f6e8cb',b:'#eee6da',w:'#8a7a5e',gl:1},me:{s:'#cf9468',hr:'#2a1a12',w:'#c22238'},gme:{s:'#d9a071',lh:'#2a1a12',hr:'#2a1a12',w:'#c22238'},pal:{s:'#b97a50',hr:'#17110f',spk:1,w:'#22857d'},gal:{s:'#c98d62',lh:'#4a2a1c',hr:'#4a2a1c',w:'#5b4a9c'}},
PH=['حلوة!','دورك','يا حظك!','ركّز بقى','ههههه','ثانية وراجع'];
const face=(k,c='')=>{const f=F[k]??F.me,o='#2a0c17',y=f.kid?4:0;
return h('span',{className:'qf '+c,innerHTML:`<svg viewBox="0 0 100 100" aria-hidden="true">${f.lh?`<path d="M20 46c0-26 12-36 30-36s30 10 30 36c0 14 4 22 2 32H18c-2-10 2-18 2-32z" fill="${f.lh}" stroke="${o}" stroke-width="2.500"/>`:""}<path d="M10 102c2-24 18-31 40-31s38 7 40 31z" fill="${f.w}" stroke="${o}" stroke-width="2.500"/>${f.doc?'<path d="M40 72l10 14 10-14" fill="#9fd6cf"/><path d="M34 74c-2 16 8 18 8 24M66 74c2 10-4 12-4 18" stroke="#2a0c17" stroke-width="2.500" fill="none"/>':''}${f.hj?`<path d="M50 10c-26 0-31 22-29 40 2 20 10 34 29 36 19-2 27-16 29-36 2-18-3-40-29-40z" fill="${f.hj}" stroke="${o}" stroke-width="2.500"/>`:`<path d="M42 62h16v14q-8 7-16 0z" fill="${f.s}" stroke="${o}" stroke-width="2"/><ellipse cx="25" cy="${47+y}" rx="5" ry="7" fill="${f.s}" stroke="${o}" stroke-width="2"/><ellipse cx="75" cy="${47+y}" rx="5" ry="7" fill="${f.s}" stroke="${o}" stroke-width="2"/>`}<path d="M${f.hj?'31 42c0-16 8-20 19-20s19 4 19 20c0 18-8 28-19 28S31 60 31 42':'27 44c0-20 9-26 23-26s23 6 23 26c0 20-10 30-23 30S27 64 27 44'}z" fill="${f.s}" stroke="${o}" stroke-width="2.500"/>${f.b?`<path d="M28 50c3 6 8 7 12 6 5-3 15-3 20 0 4 1 9 0 12-6 2 20-10 30-22 30S26 70 28 50z" fill="${f.b}" stroke="${o}" stroke-width="2"/>`:''}${f.hr?(f.spk?`<path d="M26 42c-3-12 2-18 5-20l2-8 7 5 4-9 7 7 6-7 4 9 8-3-1 9c5 5 7 10 5 17-3-8-8-12-23-12s-21 4-24 12z" fill="${f.hr}"/>`:`<path d="M26 43c-4-20 8-30 24-30s28 10 24 30c-3-9-6-13-10-15-9 3-20 3-28 0-4 2-7 6-10 15z" fill="${f.hr}"/>`):''}${f.cap?`<path d="M28 33c0-16 9-22 22-22s22 6 22 22q-22-7-44 0z" fill="${f.cap}" stroke="${o}" stroke-width="2.500"/><path d="M31 29q19-6 38 0" stroke="#a51a2a" stroke-width="2" stroke-dasharray="4 3" fill="none"/>`:''}${f.hat?`<path d="M26 34c0-18 10-24 24-24s24 6 24 24z" fill="${f.hat}" stroke="${o}" stroke-width="2.500"/><path d="M22 35q28-9 56 0-10 7-28 6t-28-6z" fill="#8f1620" stroke="${o}" stroke-width="2"/>`:''}${f.tur?`<path d="M23 35C18 20 32 8 50 8s32 12 27 27c-16-6-38-6-54 0z" fill="${f.tur}" stroke="${o}" stroke-width="2.500"/><path d="M26 30C40 16 58 14 74 20M30 20c14 0 32 4 44 13" stroke="#b79d74" stroke-width="2.500" fill="none"/>`:''}<g fill="${o}"><ellipse cx="41" cy="${46+y}" rx="3" ry="3.800"/><ellipse cx="59" cy="${46+y}" rx="3" ry="3.800"/></g><path d="M35 ${39+y}q6-4 11-1M54 ${38+y}q6-3 11 1" stroke="${f.b||o}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M50 ${47+y}q5 7-1 8" stroke="#0005" stroke-width="2.500" fill="none" stroke-linecap="round"/>${f.m?`<path d="M36 60q7-7 14-3 7-4 14 3-7 3-14 1-7 2-14-1z" fill="${f.m}"/>`:''}<path d="M42 ${62+y/2}q8 ${f.b?5:7} 16 0" stroke="${f.hj?'#a51a2a':o}" stroke-width="2.500" fill="none" stroke-linecap="round"/>${f.gl?`<g fill="#fff3" stroke="${o}" stroke-width="2.200"><circle cx="41" cy="46" r="8"/><circle cx="59" cy="46" r="8"/><path d="M49 45h2"/></g>`:''}</svg>`})};
const ttl=w=>T.filter(t=>w>=t[0]).pop()[1];

export function open(A,code){
  let S;try{S=JSON.parse(localStorage.getItem(K))}catch(e){}
  S=S&&typeof S=='object'?S:{};S.s=S.s&&typeof S.s=='object'?S.s:{};
  const put=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
  let bank=null,sig='',dead=!1,G=null,tok=0,X=null,first=0,rm=0;const pic=(n,z)=>A.pic(n,z);
  let say;const stage=h('div',{className:'qs'}),bar=h('div',{className:'qbar',hidden:!0}),
  x=h('button',{type:'button',className:'qx',ariaLabel:'رجوع',textContent:'✕',onclick:()=>back()}),
  el=h('div',{id:'qz',tabIndex:-1,role:'dialog',ariaModal:'true',ariaLabel:'تحدي الحارة',dir:'rtl'},h('header',{},say=h('button',{type:'button',className:'qsay',hidden:!0,ariaLabel:'قول حاجة لصاحبك',textContent:'💬',onclick:talk}),h('h2',{textContent:'تحدي الحارة'}),x),bar,stage);
  const live=h('p',{className:'qsr',role:'status'});el.append(live);
  /* كل خطوة ليها رقم، فلو اللاعب خرج أو بدأ من جديد القديمة بتقف */
  const wait=(ms,t=tok)=>new Promise((r,j)=>setTimeout(()=>dead||t!=tok?j(STOP):r(),ms)),STOP={};
  const show=(...k)=>{stage.replaceChildren(...k.filter(Boolean));stage.scrollTop=0;el.contains(document.activeElement)||el.focus({preventScroll:!0})};
  const btn=(t,f,c='')=>h('button',{type:'button',className:'qb '+c,onclick:f},...(Array.isArray(t)?t:[t]));
  const close=()=>{if(dead)return;dead=!0;tok++;drop();clearInterval(el.iv);el.remove();A.done?.()};
  const back=()=>{if(el.querySelector('.qask'))return el.querySelector('.qask').remove();if(G&&bar.hidden===!1&&G.live){
    const a=h('div',{className:'qask'},h('div',{},h('b',{textContent:'تسيب الماتش؟'}),h('p',{textContent:G.net?'صاحبك مستنيك. لو خرجت الماتش هيقف، ومش هيتحسب على حد.':G.ph=='q'?'الماتش هيتحفظ وتكمّله بعدين، بس السؤال اللي قدامك هيتحسب غلط.':'الماتش هيتحفظ، وتكمّله لما ترجع القهوة.'}),btn('كمّل لعب',()=>a.remove(),'pr'),btn('ارجع الحارة',close)));el.append(a);a.querySelector('.qb').focus()}
    else if(stage.dataset.p&&stage.dataset.p!='home')home();else close()};
  el.x=back;
  el.addEventListener('keydown',e=>{if(e.key=='Escape'){e.preventDefault();e.stopPropagation();back()}else if(/^[1-4]$/.test(e.key))stage.querySelectorAll('.qo button')[e.key-1]?.click()});

  const nm=p=>p?G.net?X?.pn?.nm??G.pn.nm:E.OPS[G.op].n:(A.name||'انت'),fk=p=>p?G.net?G.pn.ch=='g'?'gal':'pal':E.OPS[G.op].k:A.ch=='g'?'gme':'me',
  /* كلام بصيغة صاحبك أو صاحبتك */
  fe=(m,f)=>G?.net&&G.pn.ch=='g'?f:m,
  /* أونلاين مافيش وقفة من غير آخر: لو اللاعب ساب الموبايل الخطوة بتمشي لوحدها */
  auto=(ms,f)=>{if(G?.net)wait(ms).then(f,()=>{})},
  hear=async(k,ok)=>{const t=tok;let d;try{d=await X.recv(k)}catch(e){if(e!=='mix')throw STOP;d=null}if(dead||t!=tok)throw STOP;if(!d||!ok(d)){lostIt('الماتش اتلخبط','ابدأوا ماتش جديد.');throw STOP}return d};
  const drawBar=()=>{bar.hidden=!1;bar.replaceChildren(...[0,1].map(p=>h('div',{className:'qp'+(G.turn==p?' on':'')},face(fk(p)),h('div',{},h('b',{textContent:nm(p)}),
    h('span',{className:'qd',ariaLabel:`${ar(G.b[p].length)} من ${G.need}`,role:'img'},...(G.need==6?E.CATS.map(c=>{const d=h('i',{className:G.b[p].includes(c)?'has':''},pic(I[c],15));d.style.setProperty('--k',C[c]);return d}):
      Array.from({length:3},(_,i)=>{const c=G.b[p][i],d=h('i',{className:c?'has':''},c?pic(I[c],15):'');d.style.setProperty('--k',C[c]??'#0000');return d})))))))};
  const keep=ph=>{G.ph=ph;if(G.net)return;S.m=G.live?{...G}:null;put()};

  function home(){tok++;drop();G=null;bar.hidden=!0;stage.dataset.p='home';S.lv??=2;S.need??=3;S.op??=0;
    const r=A.rec(),m=S.m,seg=(t,k,L)=>h('fieldset',{className:'qseg'},h('legend',{textContent:t}),...L.map(([v,a,b])=>{const e=h('button',{type:'button',onclick(){S[k]=v;put();for(const z of e.parentNode.querySelectorAll('button'))z.ariaPressed=z==e}},h('b',{textContent:a}),h('small',{textContent:b}));e.ariaPressed=S[k]==v;return e}));
    show(h('div',{className:'qcard qhome'},h('div',{className:'qrow6'},...E.CATS.map(c=>{const e=h('span',{},face(W[c][0]),h('small',{textContent:N[c]}));e.style.setProperty('--k',C[c]);return e})),
      h('p',{className:'qlead',textContent:'لف العجلة، جاوب، واجمع الشارات قبل اللي قصادك.'}),
      m&&btn([h('b',{textContent:'كمّل ماتشك'}),h('small',{textContent:`قصاد ${E.OPS[m.op].n}: ${m.b[0].length} - ${m.b[1].length}`})],()=>resume(),'pr two'),
      seg('الأسئلة','lv',LV.map((l,i)=>[i+1,...l])),seg('هتلعب قصاد مين؟','op',E.OPS.map((o,i)=>[i,o.n,o.s])),seg('الماتش','need',[[3,'سريع','3 شارات'],[6,'كامل','6 شارات']]),
      btn([h('b',{textContent:m?'ماتش جديد':'يلا نلعب'}),h('small',{textContent:A.fee()})],()=>{if(m){const a=h('div',{className:'qask'},h('div',{},h('b',{textContent:'تبدأ من جديد؟'}),h('p',{textContent:'الماتش اللي ماكملتوش هيتمسح.'}),btn('ابدأ جديد',()=>{a.remove();start()},'pr'),btn('لأ',()=>a.remove())));el.append(a)}else start()},m?'two':'pr two'),
      A.net&&btn([h('b',{textContent:'العب مع صاحبك'}),h('small',{textContent:'أونلاين'})],()=>online(),'two on'),
      h('div',{className:'qft'},h('span',{},'لقبك: ',h('b',{textContent:ttl(+r.w||0)})),h('span',{},'نقطك: ',h('b',{textContent:+r.c||0})),btn('إزاي تلعب',rules,'ln'))))}
  function rules(){stage.dataset.p='rules';show(h('div',{className:'qcard'},h('h3',{textContent:'إزاي تلعب'}),h('ol',{},...['لف العجلة، وييجي لك سؤال من الباب اللي وقفت عليه. معاك 20 ثانية، والسرعة مالهاش نقط.','صح؟ تلف تاني. غلط؟ الدور على اللي قصادك.','3 إجابات صح ورا بعض، أو العجلة تقف على النجمة: تختار الباب اللي عايز شارته، وتجاوب سؤاله.','أو تتحدى اللي قصادك على شارة معاه بـ3 أسئلة. اللي يجاوب أكتر ياخدها، ولو اتعادلتوا تفضل معاه.','أول واحد يجمع الشارات يكسب. ولو الماتش طوّل 15 دور لكل واحد، اللي معاه شارات أكتر يكسب.'].map(t=>h('li',{textContent:t}))),btn('تمام',home,'pr')))}
  async function load(){if(bank)return bank;const r=await fetch(A.url('qz/q.json'));if(!r.ok)throw 0;const t=await r.text();sig=E.hid(t);return bank=JSON.parse(t)}
  async function ready(){show(h('p',{className:'qwait',textContent:'المعلم رجب بيرص الكروت…'}));stage.dataset.p='load';const t=tok;try{await load()}catch(e){if(dead||t!=tok)return!1;show(h('div',{className:'qcard'},h('h3',{textContent:'الأسئلة ماوصلتش'}),h('p',{textContent:'اتأكد من النت وجرّب تاني. مادفعتش حاجة.'}),btn('جرّب تاني',home,'pr')));return!1}return!dead&&t==tok}
  async function start(){tok++;if(!A.can()){close();return A.need()}if(!await ready())return;if(!A.take()){close();return A.need()}
    G=E.fresh(S.need,S.lv,S.op);G.live=1;G.pt=0;const r=A.rec();r.n=(+r.n||0)+1;A.save();keep('spin');loop()}
  async function resume(){tok++;if(!await ready())return;G=S.m;if(G.ph=='q'){G.run[G.turn]=0;E.pass(G)}keep('spin');loop()}

  /* ---------- أونلاين ---------- */
  function drop(){X?.close(STOP);X=null;say.hidden=!0;el.querySelector('.qph')?.remove()}
  function lostIt(t,x){const back=G?.net&&G.live&&X?.host?A.back():'';tok++;if(G)G.live=0;drop();el.querySelector('.qask')?.remove();bar.hidden=!0;stage.dataset.p='off';live.textContent=t;
    show(h('div',{className:'qcard qmid'},h('h3',{textContent:t}),h('p',{textContent:[x,back].filter(Boolean).join(' ')}),btn('قعدة جديدة',()=>online(),'pr'),btn('ارجع الحارة',close)))}
  function online(er,v=''){tok++;drop();G=null;bar.hidden=!0;stage.dataset.p='on';S.lv??=2;S.need??=3;
    const seg=(t,k,Q)=>h('fieldset',{className:'qseg'},h('legend',{textContent:t}),...Q.map(([v,a,b])=>{const e=h('button',{type:'button',onclick(){S[k]=v;put();for(const z of e.parentNode.querySelectorAll('button'))z.ariaPressed=z==e}},h('b',{textContent:a}),h('small',{textContent:b}));e.ariaPressed=S[k]==v;return e})),
      inp=h('input',{type:'text',inputMode:'numeric',maxLength:9,autocomplete:'off',ariaLabel:'كود القعدة',placeholder:'000000',value:v}),
      ent=()=>{const c=L.digits(inp.value);c.length==6?sit(c,0):(err.textContent='الكود ستة أرقام بالظبط. جرّب تاني.',inp.focus())},err=h('p',{className:'qer',role:'alert',textContent:er??''});
    inp.addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();ent()}if(e.key!='Escape')e.stopPropagation()});
    show(h('div',{className:'qcard qnet'},h('h3',{textContent:'القعدة مع صاحبك'}),h('p',{className:'qlead',textContent:'كل واحد من موبايله، وصاحبك بيدخل ببلاش.'}),
      seg('الأسئلة','lv',LV.map((l,i)=>[i+1,...l])),seg('الماتش','need',[[3,'سريع','3 شارات'],[6,'كامل','6 شارات']]),
      btn([h('b',{textContent:'اعمل قعدة'}),h('small',{textContent:A.fee()})],()=>{if(!A.can()){close();return A.need()}sit(L.nc(),1)},'pr two'),
      h('div',{className:'qor'},h('span',{textContent:'أو معاك كود؟'})),h('div',{className:'qin'},inp,btn('ادخل القعدة',ent)),err))}
  async function sit(c,host){tok++;drop();G=null;if(!await ready())return;const t=tok;stage.dataset.p='wait';first=Math.random()<.5?1:0;rm=0;
    const st=h('p',{className:'qst1',role:'status',textContent:'بنوصّل بالنت…'}),url=location.origin+location.pathname+'?quiz='+c,tx='تعالى العب معايا تحدي الحارة على قهوة المعلم رجب. كود القعدة: '+c,
      copy=()=>{const no=()=>A.toast(url,'انسخه من هنا');navigator.clipboard?navigator.clipboard.writeText(url).then(()=>{st.dataset.c=1;st.textContent='اللينك اتنسخ، ابعته لصاحبك.';setTimeout(()=>delete st.dataset.c,2500)},no):no()},
      wa=()=>window.open('https://wa.me/?text='+encodeURIComponent(tx+'\n'+url),'_blank','noopener'),
      send=()=>navigator.share&&matchMedia('(pointer:coarse)').matches?navigator.share({text:tx,url}).catch(e=>{e?.name!='AbortError'&&wa()}):wa();
    show(h('div',{className:'qcard qmid'},h('h3',{textContent:host?'القعدة جاهزة':'بندخل القعدة'}),host&&h('p',{textContent:'ابعت اللينك لصاحبك وارجع هنا. أول ما يدخل، الماتش يبدأ لوحده.'}),h('p',{className:'qcode',dir:'ltr',textContent:c}),st,host&&btn('ابعت اللينك لصاحبك',send,'pr'),host&&btn('انسخ اللينك',copy),btn('إلغاء',()=>online())));
    X=L.link({url:A.net.url,key:A.net.key,code:c,host:!!host,v:'1'+sig,me:{nm:A.name||'صاحبك',ch:A.ch}},{
      join(){if(host)deal();else{st.textContent='دخلت! الماتش بيبدأ…';guest()}},
      stat(up,ms){if(!X?.pn){if(!st.dataset.c)st.textContent=host?up?'مستنيين صاحبك يدخل…':'بنوصّل بالنت…':ms>14e3?'لسه مفيش رد. اتأكد من الكود، وإن صاحبك فاتح القعدة.':'بندوّر على صاحبك…'}else net(up)},
      fail(k){k=='old'?lostIt('القعدة قفلت','عدّى ربع ساعة ومحدش دخل. اعمل واحدة جديدة لما صاحبك يجهز.'):k=='fu'?lostIt('القعدة فيها اتنين خلاص','صاحبك بيلعب مع حد تاني دلوقتي.'):lostIt('حدّثوا اللعبة','انت وصاحبك على نسختين مختلفين. اقفلوا اللعبة وافتحوها تاني.')},
      gone(k){const p=X?.pn;if(!p)return;const g=p.ch=='g';if(G&&!G.live){drop();const b=stage.querySelector('.qrm');if(b){b.disabled=!0;b.querySelector('small').textContent=p.nm+(g?' خرجت':' خرج')}return}
        k=='by'?lostIt(p.nm+(g?' خرجت':' خرج'),'الماتش ده مابيتحسبش على حد.'):lostIt('النت فصل','استنينا دقيقتين والخط مارجعش. الماتش ده مابيتحسبش على حد.')},
      ph(i){if(PH[i]&&G)bub(1,PH[i])},
      rm(){rm|=2;const b=stage.querySelector('.qrm small');if(b&&!(rm&1))b.textContent=X.pn.nm+fe(' عايز كمان!',' عايزة كمان!');again()}})}
  function net(up){let b=el.querySelector('.qoff');if(up)return b?.remove();if(!b)el.append(h('p',{className:'qoff',role:'status',textContent:'النت فصل، بنستنى الخط يرجع…'}))}
  const again=()=>{if(rm==3&&X)X.host?deal():guest()};
  /* صاحب القعدة بيدفع ويبدأ، والتاني بيستنى البداية */
  function deal(){if(!A.take()){drop();close();return A.need()}const f=first;first^=1;X.send('go',{f:1-f,need:S.need,lv:S.lv});begin(f,S.need,S.lv)}
  async function guest(){try{const d=await hear('go',d=>(d.f===0||d.f===1)&&(d.need===3||d.need===6)&&[1,2,3].includes(d.lv));begin(d.f,d.need,d.lv)}catch(e){if(e!==STOP)throw e}}
  function begin(f,need,lv){tok++;rm=0;el.querySelector('.qask')?.remove();G=E.fresh(need,lv,1);G.net=1;G.pn=X.pn;G.turn=f;G.live=1;G.pt=0;const r=A.rec();r.n=(+r.n||0)+1;A.save();say.hidden=!1;A.sfx('win');loop()}
  function bub(p,t){el.querySelector('.qbub.b'+p)?.remove();const e=h('span',{className:'qbub b'+p,textContent:t});bar.after(e);setTimeout(()=>e.remove(),2400)}
  function talk(){const o=el.querySelector('.qph');if(o)return o.remove();el.append(h('div',{className:'qph'},...PH.map((t,i)=>btn(t,()=>{el.querySelector('.qph')?.remove();if(!X||performance.now()-(talk.t??-9e3)<1500)return;talk.t=performance.now();X.say(i);bub(0,t)}))))}

  async function loop(){const t=tok;stage.dataset.p='play';try{for(;;){const w=E.over(G);if(w>=0)return end(w);G.f=0;keep('spin');drawBar();await turn(t)}}catch(e){if(e!==STOP)throw e}}
  async function turn(t){const p=G.turn,c=await wheel(p);let r;
    if(c==E.STAR){G.run[p]=0;r='pick'}else{const ok=await ask(p,c);r=E.answer(G,p,ok);if(ok&&!p)G.pt+=10;keep('spin');if(r=='again'){drawBar()}}
    if(r=='pick'){drawBar();const a=await choose(p,c==E.STAR);
      if(a.t=='badge'){const ok=await ask(p,a.c,'شارة '+N[a.c]);if(ok&&!p)G.pt+=50;E.badge(G,p,a.c,ok);keep('spin');if(ok)await got(p,a.c)}
      else await duel(p,a.c)}}

  const SL=[...E.CATS,E.STAR];
  function wheelEl(){const d=360/7,w=h('div',{className:'qw',ariaHidden:'true'});w.style.background=`conic-gradient(from ${-d/2}deg,${SL.map((c,i)=>`${C[c]} ${i*d}deg ${(i+1)*d}deg`).join(',')})`;
    SL.forEach((c,i)=>{const s=h('span',{},pic(I[c],44),h('small',{textContent:N[c]}));s.style.transform=`rotate(${i*d}deg)`;w.append(s)});return w}
  function wheel(p){return new Promise((res,rej)=>{const t=tok,w=wheelEl(),run=h('div',{className:'qrun'},...[0,1,2].map(i=>h('i',{className:i<G.run[p]?'on':''})),h('small',{textContent:G.run[p]?`${G.run[p]} صح ورا بعض. ${3-G.run[p]==1?'واحدة كمان':'اتنين كمان'} وتختار شارة`:'3 صح ورا بعض = تختار شارة'})),
      b=btn('لف العجلة',()=>go(),'pr big'),msg=h('p',{className:'qturn',textContent:p?`دور ${nm(1)}`:'دورك'});let on=0;
      const go=s=>{if(on)return;on=1;b.disabled=!0;const c=s??E.spin();if(G.net&&!p)X.send('sp',{c});const i=SL.indexOf(c),a=1440-i*360/7+(Math.random()-.5)*36;w.style.transition=`transform ${p?1.7:2.6}s cubic-bezier(.12,.7,.12,1)`;w.offsetWidth;w.style.transform=`rotate(${a}deg)`;A.sfx('put');
        wait(p?1800:2750,t).then(()=>{msg.textContent=c==E.STAR?'النجمة! اختار شارة':N[c]+(p?'':` مع ${W[c][1]}`);live.textContent=msg.textContent;A.sfx('put');return wait(p?700:850,t)}).then(()=>res(c),rej)};
      show(h('div',{className:'qspin'},h('div',{className:'qwx'},h('div',{className:'qwb'},w,h('u'),h('em',{},face(fk(p))))),h('div',{className:'qside'},msg,run,p?h('p',{className:'qmut',textContent:nm(1)+fe(' بيلف…',' بتلف…')}):b)));
      if(p)G.net?hear('sp',d=>SL.includes(d.c)).then(d=>go(d.c),rej):wait(600,t).then(()=>go(),rej);else{b.focus({preventScroll:!0});auto(25e3,()=>go())}})}

  /* سؤال واحد. p هو اللي بيجاوب. o.both: تحدي والاتنين بيجاوبوا نفس السؤال */
  async function ask(p,c,tag,o={}){const t=tok;let q;
    if(G.net&&p){await hear('q',d=>q=E.same(bank,S.s,c,d.i,d.z));put()}else{q=E.draw(bank,S.s,c,G.lv);if(G.net){X.send('q',{i:q.i,z:q.z});put()}}keep('q');
    return new Promise((res,rej)=>{const who=W[c],mine=!p||o.both,left={v:20},ring=h('div',{className:'qtm'},h('b',{textContent:20}));let done=0,last=performance.now(),iv;
      const os=q.o.map((a,i)=>h('button',{type:'button',disabled:!mine,onclick:()=>fin(i)},h('i',{textContent:i+1}),h('span',{dir:'auto',textContent:a})));
      const foot=h('div',{className:'qfoot'}),card=h('div',{className:'qcard qq'+(mine?'':' ai')},h('div',{className:'qrib'},face(who[0]),h('b',{textContent:who[1]}),h('span',{textContent:tag??N[c]})),
        mine?ring:h('div',{className:'qtm wh'},face(fk(1))),
        q.k&&h('em',{className:'qk',textContent:q.k==1?'مين الكداب؟ اختار الجملة الغلط':'كمّل المثل'}),h('p',{className:'qt',textContent:q.k==1?q.q.replace('مين الكداب ',''):q.k==2?q.q.replace('كمّل المثل: ',''):q.q}),h('div',{className:'qo'+(q.o.every(a=>a.length<15)?' sh':'')},...os),foot);
      card.style.setProperty('--k',C[c]);show(card);
      const fin=async i=>{if(done)return;done=1;clearInterval(iv);if(G.net&&mine)X.send('an',{i});const ok=i==q.a;os.forEach((b,j)=>{b.disabled=!0;if(j==q.a)b.classList.add('ok');else if(j==i)b.classList.add('no')});
        let he=0;A.sfx(ok?mine?'win':'put':mine?'bad':'put');
        if(o.both){if(G.net){const w=h('p',{className:'qst1',textContent:`مستنيين ${nm(1)}${fe(' يجاوب…',' تجاوب…')}`});foot.append(w);try{he=(await hear('an',an)).i==q.a}catch(e){return rej(e)}w.remove()}else he=E.aiOk(G.op)}
        const hd=mine?(ok?pk(YES):i<0?'الوقت خلص':pk(NO)):(ok?nm(1)+fe(' جاوبها صح',' جاوبتها صح'):nm(1)+fe(' غلط! الدور عليك',' غلطت! الدور عليك'));
        live.textContent=`${hd}. الإجابة: ${q.o[q.a]}. ${q.f}`;
        let go;const nx=btn('كمّل',()=>go(),'pr');foot.append(h('div',{className:'qfact '+(ok==mine?'g':'r')},h('b',{textContent:hd}),o.both&&h('small',{textContent:he?nm(1)+fe(' جاوبها صح',' جاوبتها صح')+(ok?' كمان':''):nm(1)+fe(' غلط فيها',' غلطت فيها')}),h('span',{textContent:q.f})),nx);
        foot.scrollIntoView?.({block:'nearest'});nx.focus({preventScroll:!0});
        go=()=>{if(go.d)return;go.d=1;dead||t!=tok?rej(STOP):res(o.both?[ok,he]:ok)};if(!mine)wait(4200,t).then(()=>go(),rej);else auto(12e3,()=>go())};
      if(mine){iv=el.iv=setInterval(()=>{if(dead||t!=tok){clearInterval(iv);return rej(STOP)}const n=performance.now(),d=(n-last)/1e3;last=n;if(!G.net&&(document.hidden||el.querySelector('.qask')||d>1.5))return;left.v-=d;ring.style.setProperty('--p',Math.max(0,left.v/20));ring.firstChild.textContent=Math.max(0,Math.ceil(left.v));ring.classList.toggle('hot',left.v<6);if(left.v<=0)fin(-1)},100)}
      else if(G.net)hear('an',an).then(d=>fin(d.i),rej);
      else wait(1500+Math.random()*900,t).then(()=>{const ok=E.aiOk(G.op);fin(ok?q.a:E.mix([0,1,2,3].filter(j=>j!=q.a))[0])},rej)})}

  const an=d=>Number.isInteger(d.i)&&d.i>=-1&&d.i<4;
  async function choose(p,star){const t=tok,m=E.miss(G,p),s=E.steal(G,p);
    if(p){let a;if(G.net){show(h('div',{className:'qcard qmid'},face(fk(1),'xl'),h('h3',{textContent:nm(1)+fe(' بيختار شارة…',' بتختار شارة…')})));a=await hear('pk',d=>d.t=='badge'?m.includes(d.c):d.t=='duel'&&s.includes(d.c))}else a=E.aiPick(G,1);show(h('div',{className:'qcard qmid'},face(fk(1),'xl'),h('h3',{textContent:a.t=='duel'?nm(1)+fe(' بيتحداك',' بتتحداك')+` على شارة ${N[a.c]}!`:nm(1)+fe(' عايز',' عايزة')+` شارة ${N[a.c]}`}),a.t=='duel'?h('p',{textContent:'3 أسئلة عليكم انتوا الاتنين. لو اتعادلتوا الشارة تفضل معاك.'}):null));
      return a.t=='duel'?new Promise((r,j)=>{stage.firstChild.append(btn('أنا جاهز',()=>t==tok&&!dead?r(a):j(STOP),'pr'));auto(8e3,()=>r(a))}):wait(1500,t).then(()=>a)}
    return new Promise(z=>{let dn=0;const r=a=>{if(dn)return;dn=1;if(G.net)X.send('pk',a);z(a)};auto(4e4,()=>r({t:'badge',c:m[0]}));const g=(L,ty)=>h('div',{className:'qpick'},...L.map(c=>{const e=h('button',{type:'button',onclick:()=>t==tok&&r({t:ty,c})},face(W[c][0]),h('b',{textContent:N[c]}));e.style.setProperty('--k',C[c]);return e}));
      show(h('div',{className:'qcard'},h('h3',{textContent:star?'النجمة معاك! اختار شارة':'3 صح ورا بعض! اختار شارة'}),h('p',{className:'qmut',textContent:'سؤال واحد من بابها، ولو جاوبته الشارة بتاعتك.'}),g(m,'badge'),s.length&&h('h4',{textContent:`أو اخطفها من ${nm(1)} بـ3 أسئلة`}),s.length&&g(s,'duel')))})}
  async function duel(p,c){let me=0,he=0;for(let i=0;i<E.DUEL;i++){const[a,b]=await ask(p,c,`تحدي ${i+1} من ${E.DUEL} · ${me} - ${he}`,{both:1});me+=a;he+=b}
    G.pt+=me*10;const r=p?E.duel(G,1,c,he,me):E.duel(G,0,c,me,he);keep('spin');drawBar();const mineNow=G.b[0].includes(c);
    await note(mineNow?0:1,c,`${me} - ${he}`,p?(mineNow?'دافعت عن شارتك!':nm(1)+fe(' خطف',' خطفت')+` شارة ${N[c]}`):(mineNow?`خطفت شارة ${N[c]}!`:`الشارة فضلت مع ${nm(1)}`));return r}
  const got=(p,c)=>{drawBar();return note(p,c,'',p?nm(1)+fe(' كسب',' كسبت')+` شارة ${N[c]}`:`شارة ${N[c]} بقت معاك!`)};
  function note(p,c,sc,tx){const t=tok;A.sfx(p?'bad':'win');const b=h('div',{className:'qbdg'},pic(I[c],72));b.style.setProperty('--k',C[c]);
    return new Promise((r,j)=>{show(h('div',{className:'qcard qmid'},b,sc&&h('p',{className:'qsc',dir:'rtl',textContent:sc}),h('h3',{textContent:tx}),btn('كمّل',()=>t==tok&&!dead?r():j(STOP),'pr')));stage.querySelector('.qb').focus({preventScroll:!0});auto(8e3,()=>r())})}

  function end(w){G.live=0;const r=A.rec(),o=ttl(+r.w||0);if(!w){r.w=(+r.w||0)+1;G.pt+=(G.net?100:[50,100,200][G.op])*(G.need==6?2:1)}r.c=(+r.c||0)+G.pt;A.save();if(!G.net)S.m=null;put();A.sfx(w?'bad':'win');drawBar();stage.dataset.p='end';const n=ttl(+r.w||0);
    const why=!E.won(G,0)&&!E.won(G,1)?'خلصت الـ15 دور، والحسبة بالشارات وبعدها بالإجابات الصح.':'';
    live.textContent=w?'خسرت':'كسبت';
    show(h('div',{className:'qcard qmid'+(w?'':' win')},face(fk(w),'xl'),h('h3',{textContent:w?nm(1)+fe(' كسب',' كسبت')+' المرة دي':'كسبت تحدي الحارة!'}),h('p',{className:'qsc',textContent:`${G.b[0].length} - ${G.b[1].length}`}),why&&h('p',{className:'qmut',textContent:why}),
      h('ul',{className:'qst'},h('li',{},h('b',{textContent:`${G.ok[0]}/${G.n[0]}`}),'إجاباتك الصح'),h('li',{},h('b',{textContent:'+'+G.pt}),'نقطة'),h('li',{},h('b',{textContent:n}),n!=o?'لقب جديد!':'لقبك')),
      G.net?btn([h('b',{textContent:'ماتش كمان'}),h('small',{textContent:X?.host?A.fee():X?'صاحب القعدة عازمك':'القعدة خلصت'})],e=>{if(rm&1||!X)return;if(X.host&&!A.can()){close();return A.need()}rm|=1;const b=stage.querySelector('.qrm');b.disabled=!0;b.querySelector('small').textContent=`مستنيين ${nm(1)}${fe(' يوافق…',' توافق…')}`;X.send('rm');again()},'pr two qrm'):btn([h('b',{textContent:'ماتش كمان'}),h('small',{textContent:A.fee()})],start,'pr two'),btn('غيّر الإعدادات',home),btn('ارجع الحارة',close)))}

  const css='qzcss';if(!document.getElementById(css))document.head.append(h('link',{id:css,rel:'stylesheet',href:A.url('qz/quiz.css')}));
  code?sit(code,0):home();return{el,close,get g(){return G}}}
