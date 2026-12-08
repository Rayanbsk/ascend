var CU=0;
var CK={bos:['👹','Boss']},CKO=['bos'],CRC=['#9ca3af','#3b82f6','#a855f7','#f5c542','#f97316'],CRN=['Commun','Rare','Épique','Légendaire','Boss'];
var BCOL=['#a8a29e','#f97316','#dc2626','#0ea5e9','#94a3b8','#b45309','#d97706','#6b7280','#7dd3fc','#38bdf8','#84cc16','#16a34a','#0284c7','#a78bfa','#64748b','#ef4444'];
var CD=[
];
var CS={bos:{n:'Tous les boss',st:500,tr:3,it:['g31','g33']}};
function cIds(k){return k=='bos'?BX.map((_,i)=>'b'+i):CD.filter(x=>x[1]==k).sort((a,b)=>b[3]-a[3]).map(x=>x[0])}
function cGet(id){if(id[0]=='b'){const i=+id.slice(1),x=BX[i];return{id,k:'bos',n:x[1],e:x[0],r:4,f:Math.min(10,3+Math.ceil(i*.45)),en:Math.min(10,4+Math.ceil(i*.4)),t:x[2],col:BCOL[i],i}}const a=CD.find(x=>x[0]==id);return{id,k:a[1],n:a[2],r:a[3],f:a[4],en:a[5],t:a[6],o:a[7]}}
var cSp=(x,y,s,f,op)=>`<path d="M${x} ${y-s}Q${x} ${y} ${x+s} ${y}Q${x} ${y} ${x} ${y+s}Q${x} ${y} ${x-s} ${y}Q${x} ${y} ${x} ${y-s}Z" fill="${f}" opacity="${op||1}"/>`;
function cSvg(id,o){o=o||{};const c=cGet(id),u='k'+(++CU),lv=o.lv||1,bs=c.k=='bos',gold=!!o.gold,rc=bs?(gold?'#fbbf24':c.col):CRC[c.r],lock=!!o.lock,nm=lock?'???':c.n+(gold?' ★ Rage':''),fs=nm.length>20?9.5:nm.length>16?11:nm.length>12?12.5:14.5;
var s=`<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" style="width:100%;display:block"><defs><clipPath id="${u}c"><rect x="10" y="10" width="180" height="186" rx="8"/></clipPath><linearGradient id="${u}w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect x="2" y="2" width="196" height="276" rx="14" fill="#10131a" stroke="${rc}" stroke-width="4"/>`;
if(c.r>=2||bs)s+=`<rect x="7" y="7" width="186" height="266" rx="11" fill="none" stroke="${rc}" stroke-opacity=".55" stroke-width="1.2"/>`;
if(c.r==3||gold)s+=cSp(10,10,9,rc)+cSp(190,10,9,rc)+cSp(10,270,9,rc)+cSp(190,270,9,rc);
s+=`<g clip-path="url(#${u}c)">`;
if(false&&lock&&!bs)s+=`<rect x="10" y="10" width="180" height="186" fill="#161a24"/><path d="M10 40 L190 160M10 90 L190 210M10 -10 L190 110" stroke="${rc}" stroke-opacity=".12" stroke-width="14"/><text x="100" y="128" font-size="64" text-anchor="middle" fill="${rc}" opacity=".55" font-weight="700">?</text><text x="100" y="168" font-size="22" text-anchor="middle" opacity=".5">${CK[c.k][0]}</text>`;
else{if(lock)s+=`<rect x="10" y="10" width="180" height="186" fill="#06060c" opacity=".5"/><text x="100" y="128" font-size="64" text-anchor="middle" fill="${rc}" opacity=".6" font-weight="700">?</text>`}
if(!lock){if(c.r>=2||gold)s+=`<polygon points="46,10 82,10 28,196 -8,196" fill="#fff" opacity=".1"/><polygon points="96,10 106,10 52,196 42,196" fill="#fff" opacity=".07"/>`;if(o.an&&(c.r>=2||gold))s+=`<rect x="-70" y="0" width="46" height="210" fill="url(#${u}w)" transform="skewX(-18)"><animate attributeName="x" from="-80" to="280" dur="3.4s" repeatCount="indefinite"/></rect>`}
s+=`</g><rect x="10" y="10" width="180" height="186" rx="8" fill="none" stroke="${rc}" stroke-opacity=".7" stroke-width="1.5"/>`;
if(bs)s+=`<text x="20" y="27" font-size="11" fill="${rc}" letter-spacing="1">${'●'.repeat(Math.ceil((c.i+1)/3.3))}</text>`;else for(let i=0;i<=c.r;i++)s+=`<path d="M${22+i*13} 17l5 6l-5 6l-5 -6z" fill="${lock?'#4b5563':rc}" stroke="#0008" stroke-width="1"/>`;
s+=`<circle cx="174" cy="26" r="11" fill="#0b0e14" stroke="${rc}" stroke-width="1.6"/><text x="174" y="31" font-size="13" text-anchor="middle">${CK[c.k][0]}</text>`;
s+=`<path d="M5 188 H195 L188 205 L195 222 H5 L12 205Z" fill="#0b0e14" stroke="${rc}" stroke-width="2"/><text x="100" y="${205+fs*.35}" font-size="${fs}" text-anchor="middle" fill="${lock?'#6b7280':'#fff'}" font-weight="700" style="font-family:Bangers,Impact,'Arial Black',sans-serif;letter-spacing:.8px">${esc(nm.toUpperCase())}</text>`;
var F=lock?0:bs?c.f:c.f,En=lock?0:c.en;[['FOR',F,'#ef4444',231],['END',En,'#22c55e',245]].forEach(x=>{s+=`<text x="16" y="${x[3]+7}" font-size="9" fill="#9ca3af" font-weight="700">${x[0]}</text><rect x="42" y="${x[3]}" width="120" height="8" rx="4" fill="#232a36"/><rect x="42" y="${x[3]}" width="${12*x[1]}" height="8" rx="4" fill="${x[2]}"/><text x="184" y="${x[3]+7.5}" font-size="9.5" text-anchor="end" fill="#e5e7eb" font-weight="700">${lock?'?':x[1]}</text>`});
s+=`<g font-size="15" text-anchor="middle">`+Array.from({length:(!bs&&typeof CAPS!='undefined'&&CAPS[c.r])||5},(_,i)=>i).map((i,_,a)=>`<text x="${100+(i-(a.length-1)/2)*21}" y="270" fill="${!lock&&i<lv?'#fbbf24':'#374151'}">★</text>`).join('')+`</g></svg>`;return s}

BX.length=0;[['🗿','Golem de fonte','Le Golem de fonte s’effondre en poussière… mais la fonte se refond. Il reviendra, reste sur tes gardes.'],['🧌','Troll des cavernes','Le Troll des cavernes s’écroule dans un grondement. Il reviendra, reste sur tes gardes.'],['🦇','Gargouille de pierre','La Gargouille de pierre se fige et s’effrite… mais la pierre se reforme. Elle reviendra, reste sur tes gardes.'],['💀','Chevalier squelette','Le Chevalier squelette tombe en morceaux… ses os se rassemblent déjà. Il reviendra, reste sur tes gardes.'],['🐂','Minotaure du labyrinthe','Le Minotaure du labyrinthe disparaît dans les couloirs. Il reviendra, reste sur tes gardes.'],['👹','Oni écarlate','L’Oni écarlate se dissout dans la fumée… Il reviendra, reste sur tes gardes.'],['🐺','Loup-garou lunaire','Le Loup-garou lunaire hurle une dernière fois à la lune. Il reviendra, reste sur tes gardes.'],['🐍','Hydre des marais','L’Hydre des marais sombre dans la vase… et deux têtes repoussent. Elle reviendra, reste sur tes gardes.'],['🦑','Kraken des abysses','Le Kraken des abysses replonge dans l’océan. Il reviendra, reste sur tes gardes.'],['🌋','Démon des cendres','Le Démon des cendres s’éteint, mais ses braises restent chaudes. Il reviendra, reste sur tes gardes.'],['🐉','Dragon des cimes','Le Dragon des cimes s’envole, blessé. Il reviendra, reste sur tes gardes.'],['☠️','Liche, le roi mort','La Liche se disloque dans un souffle glacé. Elle reviendra, reste sur tes gardes.'],['🤖','Titan d’acier','Le Titan d’acier s’éteint… mais ses pièces se réassemblent. Il reviendra, reste sur tes gardes.'],['⚰️','La Faucheuse','La Faucheuse s’évanouit dans la brume. Elle reviendra, reste sur tes gardes.'],['🌌','Dévoreur d’étoiles','Le Dévoreur d’étoiles se replie dans le vide. Il reviendra, reste sur tes gardes.'],['🐲','Empereur des flammes','L’Empereur des flammes s’éteint, mais ses braises restent chaudes… Il reviendra, reste sur tes gardes.']].forEach(x=>BX.push(x));
BCOL.length=0;['#a8a29e','#84cc16','#93c5fd','#2dd4bf','#fbbf24','#dc2626','#e0f2fe','#bef264','#38bdf8','#fb923c','#f59e0b','#34d399','#22d3ee','#94a3b8','#c084fc','#ff6b00'].forEach(x=>BCOL.push(x));

function bi(k){if(k=='shard')return curImg('shard')+' ';var P={gacha:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M8 7.5a5 5 0 013-1.5"/>',cons:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',perso:'<path d="M12 3a9 9 0 100 18c1.5 0 2-1 2-2s-.5-1.6-.5-2.4.8-1.6 2.3-1.6H18a3 3 0 003-3c0-5-4-9-9-9z"/><circle cx="8" cy="11" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16" cy="10" r="1"/>',ticket:'<path d="M4 8a2 2 0 012-2h12a2 2 0 012 2v2a2 2 0 000 4v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2a2 2 0 000-4z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',shard:'<path d="M12 3c1 5 3 7 8 9-5 2-7 4-8 9-1-5-3-7-8-9 5-2 7-4 8-9z"/>'};return '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:1.1em;height:1.1em;vertical-align:-.17em;margin-right:5px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round">'+P[k]+'</svg>'}
var cT='bos',CSM=[],pT='me';
function cI(){S.cd=S.cd||{};const d=S.cd;d.own=d.own||{};d.bk=d.bk||{};d.cl=d.cl||{};d.bs=d.bs||0;return d}
var cOwn=id=>id[0]=='b'?!!cI().bk[+id.slice(1)]:!!cI().own[id];
var cLv=id=>id[0]=='b'?Math.min(5,cI().bk[+id.slice(1)].k):cI().own[id].n;
var CAPS=[4,3,2,1],GSU=[1,3,8,0];
var cGold=id=>id[0]=='b'&&!!cI().bk[+id.slice(1)]&&!!cI().bk[+id.slice(1)].g;
function cIt(s){return s.it.map(i=>{const g=GP.find(x=>x[0]==i);return ({badge:'badge',frame:'cadre',theme:'thème',title:'titre'})[g[1]]+' '+g[3]}).join(' + ')}
function cSets(){const d=cI(),m=[];CKO.forEach(k=>{const s=CS[k];if(d.cl[k]||cIds(k).length<3||!cIds(k).every(cOwn))return;d.cl[k]=Date.now();qInit();plq(s.st,'Set complété · '+s.n);scl(s.tr||0,'Set complété · '+s.n);s.it.forEach(i=>gI().own[i]=Date.now());m.push('Set « '+s.n+' » complet : +'+s.st+' ⭐'+(s.tr?' +'+s.tr+' 🗝️':'')+' · '+cIt(s))});return m}
function cSync(){const d=cI(),bk=(S.q&&S.q.bk)||0;let nf=0,ng=0,lf='',lg='';for(;d.bs<bk;d.bs++){const n=d.bs,i=n%BX.length,r=d.bk[i]||(d.bk[i]={k:0,g:0,t:0}),first=!r.k;r.k++;r.t=Date.now();if(first){nf++;lf=BX[i][1]}if(n>=BX.length&&!r.g){r.g=1;ng++;lg=BX[i][1]}}const m=[];if(nf)m.push(nf>1?''+nf+' cartes de boss débloquées':'Carte débloquée : '+lf);if(ng)m.push(ng>1?''+ng+' cartes dorées ★':'Carte dorée : '+lg+' ★');const sm=cSets();if(nf||ng||sm.length)sv();return m.concat(sm)}
var _bc0=bossCheck;bossCheck=function(){const r=_bc0(),m=cSync();return [r].concat(m).filter(Boolean).join('\n\n')};
function gRoll(){const g=gI(),d=cI();let r,fl=0;const x=Math.random()*100;r=x<3?3:x<12?2:x<40?1:0;if(g.pl>=39){r=3;fl=1}else if(g.pe>=9&&r<2)r=2;g.pe=r>=2?0:g.pe+1;g.pl=r==3?0:g.pl+1;g.n++;let pool=CD.filter(x=>x[3]==r);if(fl){const nw=pool.filter(x=>!d.own[x[0]]);if(nw.length)pool=nw}for(let q=0;q<4&&!pool.length;q++)pool=CD.filter(x=>x[3]==q);const id=pool[Math.floor(Math.random()*pool.length)][0],o=d.own[id];r=CD.find(x=>x[0]==id)[3];let st,lv;if(!o){d.own[id]={n:1,t:Date.now()};st='new';lv=1}else if(o.n<CAPS[r]){o.n++;st='lv';lv=o.n;g.sh+=GSU[r]}else{g.sh+=GSH[r];st='sh';lv=o.n}CSM=CSM.concat(cSets());return{id,r,st,lv}}
function gShow(res){GRES=res;const hi=Math.max(...res.map(r=>r.r)),one=res.length==1;sheet('Résultat',`<div style='display:grid;grid-template-columns:${one?'1fr':'1fr 1fr'};gap:10px;${one?'max-width:260px;margin:0 auto':''}'>${res.map((r,ix)=>{const t=r.st=='new'?'NOUVEAU':r.st=='lv'?'NIV. '+r.lv+(GSU[r.r]?' +'+GSU[r.r]+'✨':''):'+'+GSH[r.r]+' ✨',bg=r.st=='new'?'#22c55e;color:#04170a':r.st=='lv'?'#f59e0b;color:#2a1700':'#8b5cf6;color:#fff';return `<div onclick='cZoom(${ix})' style='position:relative;overflow:hidden;border-radius:16px;cursor:zoom-in'>${cSvg(r.id,{lv:r.lv,an:one})}<div style='position:absolute;top:${one?24:18}px;right:${one?-50:-46}px;width:${one?190:160}px;transform:rotate(45deg);text-align:center;font-size:${one?(t.length>9?11.5:13):(t.length>9?9:10.5)}px;font-weight:800;letter-spacing:.5px;padding:4px 0;background:${bg};box-shadow:0 2px 6px #0008;z-index:3;white-space:nowrap'>${t}</div></div>`}).join('')}</div>${CSM.length?`<div class='card' style='margin-top:12px;text-align:center'>${CSM.map(esc).join('<br><br>')}</div>`:''}<button class='btn r' onclick='closeTop()'>OK</button>`);CSM=[]}
function cObj(){const e=$('#obj');if(e)e.remove();const d=sheet('Mes objets',gAlbum());d.id='obj'}
var _ge=gEq;gEq=function(n){_ge(n);if($('#obj'))cObj()};
function gachaBody(){const g=gI(),d=cI(),tot=Object.keys(d.own).length;
var hd=`<div class='card'><div style='display:flex;justify-content:space-around;text-align:center'><div><small>Tickets</small><h3>${bi('ticket')}${g.tk}</h3></div><div><small>Fragments</small><h3>${bi('shard')}${g.sh}</h3></div><div><small>Cartes gacha</small><h3>${tot}/${CD.length}</h3></div></div></div>`;
var bn=`<div class='card'><h3>Tirages</h3><div class='m' style='font-size:13px;margin:4px 0'>Épique garanti dans ${10-g.pe} tirage(s) · Légendaire garanti dans ${40-g.pl}</div>${hlp('Taux de drop','Commun 60 % · Rare 28 % · Épique 9 % · Légendaire 3 %','margin:2px 0 10px')}<div class='two'><button class='btn r' style='margin:0' onclick='gAsk(0,1)'>×1 · 30 ⭐</button><button class='btn r' style='margin:0' onclick='gAsk(0,10)'>×10 · 270 ⭐</button></div>${g.tk?`<button class='btn g' onclick='gPull(2,1)'>Utiliser un ticket (gratuit)</button>`:''}</div>`;
return hd+bn+`<div class='card'><h3>${bi('shard')}Fragments</h3><div class='two'><button class='btn' style='margin:0' onclick='gShard()'>Échanger</button><button class='btn' style='margin:0' onclick='cObj()'>Mes objets</button></div><small style='display:block;margin-top:8px'>Ticket de tirage · 60 ✨ · Gel de série · 150 ✨</small></div>`}
var CKS={bos:'Boss',cir:'Cirque',roy:'Royaume',neo:'Néon',gar:'Éléments',tit:'Titans'};
function cGoT(k){cT=k;cRef()}
function cRef(){const e=$('#col');if(e)e.querySelector('.sc').innerHTML=cColB()}
function cCol(){cSync();const e=$('#col');if(e)e.remove();const s=sheet('Collection',cColB());s.id='col'}
function cColB(){const all=CKO.flatMap(cIds),got=all.filter(cOwn).length,d=cI(),s=CS[cT],ids=cIds(cT),n=ids.filter(cOwn).length;
var fvB=d.fav&&cOwn(d.fav)?`<div class='card' style='text-align:center;border:2px solid #f5c542'><b style='color:#f5c542'>★ Ma carte favorite</b><div style='max-width:190px;margin:10px auto 0;position:relative' onclick='cDet("${d.fav}")'>${cSvg(d.fav,{lv:cLv(d.fav),gold:cGold(d.fav),an:1})}<button onclick='event.stopPropagation();cFavT("${d.fav}")' style='position:absolute;top:2px;right:2px;width:28px;height:28px;padding:0;border-radius:50%;border:0;background:#0009;font-size:15px;line-height:28px'>⭐</button></div></div>`:'';
return fvB+`<div class='card' style='text-align:center'><b style='font-size:22px'>${got}/${all.length} cartes</b><div class='pb' style='margin:8px 0'><div style='width:${got/all.length*100}%'></div></div><small>✨ ${gI().sh} fragments · ${d.fav&&cOwn(d.fav)?'★ favorite : '+esc(cGet(d.fav).n):'touche l’étoile ☆ d’une carte pour choisir ta favorite'}</small><button class='btn' style='margin:10px 0 0;padding:10px' onclick='cCat()'>Catalogue : tout ce qui se débloque</button></div><div style='display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:10px'>${CKO.filter(k=>k=='bos'||cIds(k).length).map(k=>`<button class='btn ${cT==k?'r':''}' style='margin:0;padding:8px 0;font-size:12px;letter-spacing:0' onclick='cGoT("${k}")'>${CKS[k]||CK[k][1]}<br>${cIds(k).filter(cOwn).length}/${cIds(k).length}</button>`).join('')}</div>
<div class='card' style='border:2px solid ${d.cl[cT]?'#22c55e':'#3a4150'}'><div style='display:flex;justify-content:space-between;align-items:center'><b>${CK[cT][1]} · ${n}/${ids.length}</b>${d.cl[cT]?`<span class='chip p' style='background:#22c55e;color:#06220f'>✓ Set complet</span>`:''}</div><div class='pb' style='margin:8px 0'><div style='width:${n/ids.length*100}%'></div></div><small>${cT=='bos'?'Vaincs chaque boss pour débloquer sa carte. Quand il revient en « Rage », sa carte passe en version dorée.':'Collection à compléter dans le gacha.'}<br>Set complet : +${s.st} ⭐${s.tr?' +'+s.tr+' 🗝️':''} · ${cIt(s)}</small></div>
<div style='display:grid;grid-template-columns:1fr 1fr;gap:12px'>${ids.map(id=>{const o=cOwn(id),f=d.fav==id;return `<div style='position:relative' onclick='cDet("${id}")'>${cSvg(id,{lv:o?cLv(id):1,lock:!o,gold:o&&cGold(id),mini:cT=='bos'})}${o?`<button onclick='event.stopPropagation();cFavT("${id}")' style='position:absolute;top:2px;right:2px;width:28px;height:28px;padding:0;border-radius:50%;border:0;background:#0009;font-size:15px;line-height:28px;color:${f?'#f5c542':'#fff'}'>${f?'★':'☆'}</button>`:''}</div>`}).join('')}</div>`}
function cFavT(id){const d=cI();d.fav=d.fav==id?null:id;sv();cRef();R()}
function cDet(id){const d=cI(),o=cOwn(id),c=cGet(id),lv=o?cLv(id):0,gd=o&&cGold(id),b=c.k=='bos'?d.bk[c.i]:null;
sheet(o?c.n:'Carte à découvrir',`<div style='max-width:${c.k=="bos"?300:280}px;margin:0 auto'>${cSvg(id,{lv:o?lv:1,lock:!o,gold:gd,an:o})}</div><div class='card' style='margin-top:14px;text-align:center'>${o?`<small style='color:${CRC[c.r]}'>${CRN[c.r]} · ${CK[c.k][1]}</small><div style='font-style:italic;margin:8px 0'>« ${esc(c.t)} »</div>`:`<small>${c.k=='bos'?'À débloquer en vainquant ce boss. Sa carte ne sort pas du gacha.':'À obtenir dans le gacha, ou avec un doublon.'}</small>`}${o&&b?`<div>⚔️ Vaincu ${b.k} fois${b.t?' · dernière victoire le '+new Date(b.t).toLocaleDateString('fr-FR'):''}</div><small>${gd?'★ Version dorée débloquée':'Version dorée : bats-le quand il revient en « Rage »'}</small>`:''}${o&&!b?`<div>Niveau ${'★'.repeat(lv)}${'☆'.repeat(Math.max(0,CAPS[c.r]-lv))}</div><small>${lv<CAPS[c.r]?'Encore '+(CAPS[c.r]-lv)+' doublon'+(CAPS[c.r]-lv>1?'s':'')+' pour le niveau max':'Niveau max : tes doublons donnent '+GSH[c.r]+' ✨'}</small>`:''}${o?`<button class='btn ${d.fav==id?'g':'r'}' onclick='cFav("${id}")'>${d.fav==id?'★ Ma carte favorite (retirer)':'★ En faire ma carte favorite'}</button>`:''}</div>`)}
function cFav(id){const d=cI();d.fav=d.fav==id?null:id;sv();closeTop();cRef();R()}
function pGo(t){pT=t;R()}
function pNav(){return `<div style='padding:6px 0 8px;margin:-6px 0 8px'><div class='two'>${[['me','','Moi'],['body','','Corps'],['set','','Réglages']].map(t=>`<button class='btn ${pT==t[0]?'r':''}' style='margin:0;padding:8px 2px;font-size:14px' onclick='pGo("${t[0]}")'>${t[2]}</button>`).join('')}</div></div>`}
function pProf(){const p=S.p,w=p.w,cur=w.length?w[w.length-1].w:(p.start||0),st=p.start||(w[0]?w[0].w:0),imc=p.h&&cur?cur/Math.pow(p.h/100,2):0,cat=imc<18.5?'Maigreur':imc<25?'Normal':imc<30?'Surpoids':'Obésité';
var pct=p.goal&&st&&cur&&st!=p.goal?Math.max(0,Math.min(100,(st-cur)/(st-p.goal)*100)):0,rest=p.goal&&cur?Math.abs(cur-p.goal):0;
var o=`<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0 16px"><div><h1 style="margin-bottom:2px">${S.p.name?esc(S.p.name):'Profil'}</h1>${GM()?`<small style="display:flex;align-items:center;gap:5px;margin-top:2px;color:${((S.q&&S.q.pr)||0)>0?'#ff6b6b':'var(--m)'};white-space:nowrap">${prImg((S.q&&S.q.pr)||0,34)}<span>${prL()}</span></small>`:''}</div><div style="display:flex;align-items:center;gap:10px">${hdrB()}${avt(S.fr,64)}</div></div>`+pNav();
if(pT=='body'){let ch='';if(w.length>1){const d=w.slice(-30),mn=Math.min(...d.map(x=>x.w))-1,mx=Math.max(...d.map(x=>x.w))+1;ch=`<svg viewBox="0 0 300 100" style="width:100%"><polyline fill="none" stroke="#ef4444" stroke-width="2.5" points="${d.map((x,i)=>`${i*300/(d.length-1)},${95-(x.w-mn)/(mx-mn)*90}`).join(' ')}"/></svg>`}
o+=`<div class="card"><div class="two"><div style="flex:1;text-align:center"><small>Poids</small><h2 style="margin:4px 0">${cur?cur+' kg':'—'}</h2></div><div style="flex:1;text-align:center"><small>IMC</small><h2 style="margin:4px 0">${imc?imc.toFixed(1):'—'}</h2><small>${imc?cat:''}</small></div><div style="flex:1;text-align:center"><small>Taille</small><h2 style="margin:4px 0">${p.h?p.h+' cm':'—'}</h2></div></div></div>
<div class="card"><h3>Objectif</h3><div class="pb"><div style="width:${pct}%"></div></div><div style="display:flex;justify-content:space-between;margin-top:6px"><b>${pct.toFixed(0)} % atteint</b><span class="m">${p.goal?(rest?rest.toFixed(1)+' kg restants':'Objectif atteint'):'Renseigne ton poids visé dans l’onglet Réglages'}</span></div></div>
<div class="card"><h3>Nouvelle pesée</h3><div class="two"><input id="nw" inputmode="decimal" placeholder="Poids (kg)"><button class="btn g" style="width:120px;margin:0" onclick="addW()">Peser</button></div>${ch}${[...w].reverse().slice(0,8).map((x,i)=>`<div class="row"><span style="width:auto;flex:1">${new Date(x.d).toLocaleDateString('fr-FR')}</span><b>${x.w} kg</b><button class="ico" onclick="S.p.w.splice(${w.length-1-i},1);sv();R()">✕</button></div>`).join('')}</div>`+mesCard()}
else if(pT=='set'){o+=gmCard()+`<div class="card"><h3>Réglages</h3><small>Taille (cm)</small><input id="ph" inputmode="decimal" value="${p.h||''}"><small>Objectif de séances par semaine</small><input id="pw" inputmode="numeric" placeholder="ex : 4" value="${p.sg||''}">${GM()?'<small class="m" style="display:block;margin:-4px 0 8px">Atteint : +15 ⭐ pour 3 ou 4 séances, +30 ⭐ pour 5 et plus (pas de plaques en dessous de 3)</small>':''}<small>Poids de départ (kg)</small><input id="ps" inputmode="decimal" value="${p.start||''}"><small>Poids visé (kg)</small><input id="pg" inputmode="decimal" value="${p.goal||''}"><button class="btn g" onclick="saveP()">Enregistrer</button></div>${restCard()}${S.actBad?`<div class="card"><h3>Séance mise de côté</h3><small class="m">« ${esc(S.actBad.name||'Séance')} » n’avait pas pu s’afficher.</small><button class="btn g" onclick="if(S.act){say('Termine d’abord ta séance en cours');return}S.act=S.actBad;delete S.actBad;sv();wR()">Reprendre la séance</button><button class="btn d" onclick="ask('Supprimer définitivement la séance mise de côté ?',()=>{delete S.actBad;sv();R()})">Supprimer</button></div>`:''}<div class="card"><h3>Sauvegarde</h3><button class="btn" onclick="expD()">Exporter mes données</button><button class="btn" onclick="impD()">Importer</button></div><div class="card"><h3>Remettre à zéro</h3><small>Efface toute ta progression (${GM()?'séances, plaques, cartes, réglages':'séances, mesures, réglages'}). Pense à exporter tes données avant si tu veux les garder.</small><button class="btn d" onclick="tReset()">Remettre l’app à zéro</button></div>`}
else{const s=stat(),r=rk(),d=cI(),all=CKO.flatMap(cIds),got=all.filter(cOwn).length,fv=d.fav&&cOwn(d.fav)?d.fav:null,m=cSync();if(m.length)setTimeout(()=>toast(m.join(' · ')),400);
o+=GM()?`<div class="card" style="text-align:center"><b style="color:${r.d.c};font-size:18px">${r.d.i} ${r.d.lab}</b><div class="two" style="margin-top:12px"><div style="flex:1"><h2 style="margin:0">${s.n}</h2><small>séances</small></div><div style="flex:1"><h2 style="margin:0">🔥 ${s.st}</h2><small>semaines</small></div><div style="flex:1"><h2 style="margin:0">${s.bk}</h2><small>boss vaincus</small></div></div></div>`:`<div class="card" style="text-align:center"><div class="two"><div style="flex:1"><h2 style="margin:0">${s.n}</h2><small>séances</small></div><div style="flex:1"><h2 style="margin:0">${s.st}</h2><small>semaine${s.st>1?'s':''} d’affilée</small></div><div style="flex:1"><h2 style="margin:0">${Math.round(S.hist.reduce((a,h)=>a+vol(h.exos),0)/1000).toLocaleString('fr-FR')} t</h2><small>soulevées</small></div></div></div>`;
o+=`${UNL("coll")&&GM()?`<div class="card"><h3>Ma carte favorite</h3>${fv?`<div style="max-width:210px;margin:8px auto" onclick='cDet("${fv}")'>${cSvg(fv,{lv:cLv(fv),gold:cGold(fv),an:1})}</div>`:`<small>Choisis ta carte favorite dans la collection : elle s’affichera ici, pour la montrer à tes potes.</small>`}<button class="btn ${fv?'':'r'}" onclick="cCol()">${fv?'Changer · ':''}Ma collection (${got}/${all.length})</button></div>`:''}
${GM()?`<div class="two"><button class="btn" style="margin:0" onclick="cHow()">Guide</button><button class="btn r" style="margin:0" onclick="pEdit()">Modifier mon profil</button></div>`:`<button class="btn r" onclick="pEdit()">Modifier mon profil</button>`}`}
return o}
function tReset(){sheet('Remettre à zéro',`<div class='card'><h3>Tout effacer ?</h3><small class='m'>Toute ta progression sera perdue : séances, plaques, cartes, réglages. Cette action est définitive.<br><br>Pour confirmer, tape <b>reset</b> ci-dessous.</small><input id='rsw' autocomplete='off' autocapitalize='none' placeholder='reset' oninput="document.getElementById('rsb').disabled=this.value.trim().toLowerCase()!=='reset'" style='margin-top:10px'><button id='rsb' class='btn d' disabled style='margin-top:10px;opacity:1' onclick='tReset2()'>Tout effacer</button></div>`)}
function tReset2(){const v=document.getElementById('rsw');if(!v||v.value.trim().toLowerCase()!=='reset')return;try{localStorage.removeItem('mt')}catch(e){}location.reload()}

var GTL={badge:'Badge',frame:'Cadre',theme:'Thème',title:'Titre'};
var _gc0=gCard;gCard=function(it,dup){return _gc0(it,dup).replace("<br><b style='font-size:14px'>","<br><small class='m'>"+GTL[it[1]]+"</small><br><b style='font-size:14px'>")};
function gShard(){const g=gI(),F=[['t','ticket','Ticket de tirage','Un tirage gratuit',60],['g','gel','Gel de série','Protège ta série et tes PM si tu rates une semaine',150]];let o=`<div class='card' style='text-align:center'>${bi('shard')}${g.sh} fragments</div>`;F.forEach(f=>{o+=`<div class='card' style='display:flex;align-items:center;gap:12px'><div style='font-size:30px;width:44px;text-align:center'>${f[0]=='t'?bi('ticket'):'❄️'}</div><div style='flex:1'><b>${f[2]}</b><small style='display:block'>${f[3]}</small></div><button class='btn ${g.sh>=f[4]?'r':''}' style='width:auto;margin:0;padding:10px 14px' onclick="fBuy('${f[0]}')">${f[4]} ✨</button></div>`});const e=$('#shd');if(e)e.remove();sheet('Échanger',o).id='shd'}
function fBuy(k){const g=gI(),c=k=='t'?60:150,n=k=='t'?'un ticket de tirage':'un gel de série';if(g.sh<c){say('Pas assez de fragments');return}ask('Échanger '+c+' ✨ contre '+n+' ?',()=>{g.sh-=c;if(k=='t')g.tk=(g.tk||0)+1;else S.q.gel=(S.q.gel||0)+1;sv();R();gShard();toast(k=='t'?'+1 ticket de tirage':'+1 gel de série')})}

function prImg(n,z,x){n=Math.max(0,Math.min(10,n|0));return `<img src="prestige/p${n<10?'0'+n:n}.webp" width="${z}" height="${z}" alt="" style="display:block;flex:none;object-fit:contain;${x||''}" onerror="this.style.visibility='hidden'">`}
(function(){const st=document.createElement('style');st.textContent=`summary::-webkit-details-marker{display:none}body,.sheet{background-image:none!important;background-color:var(--tbg,#0e1116)!important}h2,h3,.tabs button,.btn,summary,.stats b{font-family:-apple-system,system-ui,Helvetica,Arial,sans-serif!important;letter-spacing:0!important;text-transform:none!important;font-weight:700!important}.tabs button{font-size:10.5px;padding-left:0;padding-right:0}.tabs i{font-size:21px}h1{font-size:28px}.btn{font-size:15px;border:0;border-radius:12px;box-shadow:none!important;transform:none!important}.btn:active{opacity:.85}.card{background:var(--tc,#161b24);border:1px solid var(--tcb,#232a36);border-radius:16px;box-shadow:none}html .tabs{border-top:2px solid var(--ol,#3a4150)}html .bar{border-bottom:2px solid var(--ol,#3a4150)}input:focus,textarea:focus{border-color:var(--ol,#6b7585)}.pb{border:0;height:10px;border-radius:6px;background:#262c37}.pb div{background:var(--g);border-radius:6px}h1{text-shadow:none}`;document.head.appendChild(st);
if(!document.getElementById('t-hero')){const b=document.createElement('button');b.id='t-hero';b.setAttribute('onclick',"T('hero')");b.innerHTML='<i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4l-10 10M20 4h-5M20 4v5M8 16l-4 4M6 14l4 4"/></svg></i>Héros';const p=document.getElementById('t-shop')||document.getElementById('t-prof');if(p)p.parentNode.insertBefore(b,p)}})();
var _R0=R;R=function(){rkSync();fpSync();if(tab!='hero'){_R0();const h=$('#t-hero');if(h)h.classList.remove('on');return}['home','train','quest','shop','prof','hero'].forEach(k=>{const e=$('#t-'+k);if(e)e.classList.toggle('on',k=='hero')});$('#main').innerHTML=pHeroTab()};
var hT2='h',hAll=0;
function hGo2(t){hT2=t;R()}
function rankCard(r){const d=r.d,last=r.x>=DV.length-1,p=last?100:(r.pm-r.a)/d.cost*100;return `<details class="card" style="border:2px solid ${d.c}"><summary style="cursor:pointer;list-style:none"><div style="display:flex;justify-content:space-between;align-items:center"><b style="color:${d.c};font-size:18px;white-space:nowrap">${d.i} ${d.lab}</b><small>▾</small></div><small style="display:flex;align-items:center;gap:6px;white-space:nowrap;font-size:11px;margin:6px 0 14px">${prImg((S.q&&S.q.pr)||0,32)}${prL()} · ${r.pm} PM</small><div class="pb"><div style="width:${p}%;background:${d.c}"></div></div></summary><small>${last?'Rang maximum atteint, bravo !':(r.a+d.cost-r.pm)+' PM avant '+DV[r.x+1].lab}</small>${(S.q.rk||0)>r.x?`<small style="display:block;margin-top:4px;color:var(--m)">Meilleur rang atteint : ${DV[S.q.rk].i} ${DV[S.q.rk].lab}</small>`:''}${hlp('+10 PM par quête · des PM en moins si tu sautes une semaine','+10 PM par quête · +15 si les 4 quêtes sont validées · +10 PM pour ta 1ère séance de la semaine (+2 par semaine d’affilée, jusqu’à +20). Une semaine sans séance fait perdre des PM (−15, puis −25, puis −40 par semaine vide d’affilée) et peut te faire redescendre. Ton meilleur rang reste noté. Gel de série et mode repos te protègent.<br><br>Prestige : quand tu atteins le plafond des 4 quêtes la même semaine, tes quêtes repartent avec un départ plus haut et plus de plaques par quête.','margin-top:8px')}</details>`}
function hBar(st,r){if(!GM())return '';var pr=(S.q&&S.q.pr)||0;return `<div class="card" style="display:flex;justify-content:space-around;text-align:center;padding:10px 6px;gap:4px"><div><small>Série</small><br><b>🔥 ${st.st} sem.${S.q.gel?' · ❄️ '+S.q.gel:''}</b></div><div><small>Rang</small><br><b style="color:${r.d.c}">${r.d.i} ${r.d.lab}</b></div><div><small>Prestige</small><br><b style="color:${pr>0?'#ff6b6b':'inherit'};display:flex;align-items:center;justify-content:center;gap:4px;height:30px">${prImg(pr,32)}${pr>=10?'MAX':pr}</b></div></div>`}
function dash(){const k=qInit(),H=S.hist.filter(h=>wkey(h.t0)==k),st=stat(),r=rk(),days=['L','M','M','J','V','S','D'],dn=new Set(H.map(h=>(new Date(h.t0).getDay()+6)%7)),td=(new Date().getDay()+6)%7,l=S.hist.length?S.hist[S.hist.length-1]:null,dd=l?Math.floor((Date.now()-l.t0)/864e5):-1,b=bossCheck();if(S.q.gu){S.q.gu=0;sv();setTimeout(()=>toast('Gel utilisé : ta série est sauvée. Il t’en reste '+(S.q.gel||0)),300)}else if(b)toast(b);
var o=`<div style="display:flex;justify-content:space-between;align-items:center;padding:4px 0 14px"><h1 style="min-width:0">Salut ${S.p.name?esc(S.p.name)+' ':''}</h1><div style="display:flex;align-items:center;gap:8px">${hdrB()}${avt(S.fr,50)}</div></div>`+hBar(st,r);
if(S.ses.length){const ix=S.ses.findIndex(s=>s.name==(l?l.name:'')),n=S.ses[(ix+1)%S.ses.length];o+=`<div class="card" style="border:2px solid var(--ol,#3a4150)"><small>Séance du jour</small><h2 style="margin:2px 0 4px">${esc(n.name)}</h2><div class="m" style="font-size:14px">${n.exos.slice(0,4).map(e=>esc(LIB[e.i].n)).join(' · ')}${n.exos.length>4?' …':''}</div><button class="btn r" style="font-size:18px;padding:16px" onclick="wStart('${n.id}')">Commencer ma séance</button></div>`}else o+=`<div class="card"><h3>Bienvenue !</h3><div class="m" style="font-size:14px">Crée ta première séance pour démarrer.</div><button class="btn r" onclick="T('train')">Aller à l’entraînement</button></div>`;
if(dd>=3)o+=`<div class="m" style="font-size:14px;margin:-4px 0 10px">${dd} jours sans séance. Un petit retour en douceur ?</div>`;
o+='<!--WK-->';
return o}
function hRow(h){var v=Math.round(vol(h.exos)).toLocaleString('fr-FR'),
 ex=h.exos.map(function(e){var c=LIB[e.i].c,ds=e.sets.filter(function(x){return x.d}),bs=bestS(e.i,ds),
  r=c?ds.reduce(function(a,x){return a+(+x.min||0)},0)+' min':ds.length+' série'+(ds.length>1?'s':'')+(bs?' · '+stx(e.i,bs):''),
  w=e.warm?'Échauffement · '+esc(e.warm):((e.ws&&e.ws.length)?'Échauffement · '+e.ws.map(function(z){return (z.kg||0)+' × '+(z.reps||0)}).join(' · '):'');
  return '<div style="padding:8px 0;border-top:1px solid #222c3a"><div style="display:flex;justify-content:space-between;gap:8px;font-size:14px"><b style="font-weight:500">'+esc(LIB[e.i].n)+'</b><span class="m" style="text-align:right;flex:none;font-size:13px">'+r+'</span></div>'
  +(w?'<div class="m" style="font-size:12px;margin-top:4px">'+w+'</div>':'')
  +(e.note?'<div style="font-size:12px;margin-top:5px;padding:6px 8px;border-left:3px solid var(--r);background:var(--c2);border-radius:0 6px 6px 0">'+esc(e.note)+'</div>':'')+'</div>'}).join('');
 return '<details class="card hrow" style="padding:12px 14px"><summary style="cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:8px"><div><h3 style="margin:0">'+esc(h.name)+'</h3><small class="m">'+fd(h.t0)+'</small></div><span class="m hch" style="font-size:18px;transition:transform .2s">›</span></summary><div class="m" style="font-size:12px;padding:8px 0 2px">'+Math.round((h.dur||0)/60)+' min · '+h.exos.length+' exo'+(h.exos.length>1?'s':'')+' · '+v+' kg</div>'+(h.warm?'<div class="m" style="font-size:12px;padding:6px 0 2px">Échauffement · '+esc(h.warm)+'</div>':'')+ex+'<button class="btn" style="margin:10px 0 0" onclick="hDet(\''+h.id+'\')">Voir le détail complet</button></details>'}
(function(){var st=document.createElement('style');st.textContent='details.hrow[open] .hch{transform:rotate(90deg)}';document.head.appendChild(st)})();
function pHome(){let o=dash()+'<h3 style="margin:18px 0 8px">Dernières séances</h3>';if(!S.hist.length)o+='<div class="card m">Aucune séance terminée pour l’instant. Va dans « Entraînement » pour en lancer une 💪</div>';
var L=[...S.hist].reverse();(hAll?L:L.slice(0,5)).forEach(h=>o+=hRow(h));
if(L.length>5)o+=`<button class="btn" onclick="hAll=${hAll?0:1};R()">${hAll?'Réduire':'Tout voir ('+L.length+')'}</button>`;return o}
function wvTap(i){const e=$('#wvI');if(e)e.textContent=WVD[i]}
function rkPage(){const r=rk(),ci=RKS.findIndex(x=>x[0]==r.d.n);return rankCard(r)+`<details class="card"><summary style="cursor:pointer;font-weight:700">Tous les rangs</summary><div style="${PRSL}">${RKS.map((x,i)=>`<div style="flex:none;width:92px;scroll-snap-align:start;text-align:center;padding:10px 0;border-radius:10px;background:var(--tile);${i==ci?`border:2px solid ${x[3]};box-shadow:0 0 14px ${x[3]}88,inset 0 0 12px ${x[3]}33`:'border:1px solid #2a303b'}"><div style="font-size:46px;line-height:1.1;${i>ci?'filter:grayscale(1) brightness(.8);opacity:.55':''}">${rkSvg(i)}</div><b style="display:block;margin-top:4px;font-size:13px;color:${i>ci?'var(--m)':x[3]}">${x[0]}</b></div>`).join('')}</div></details>`+prGallery()+prRewards()}
function pHeroTab(){if(!GM()&&hT2=='h')hT2='s';const nv=`<div style='padding:6px 0 8px;margin:-6px 0 8px'><div class='two'>${[['h','🧙','Statut'],['s','📊','Stats'],['n','🥤','Nutrition']].filter(t=>GM()||t[0]!='h').map(t=>`<button class='btn ${hT2==t[0]?'r':''}' style='margin:0;padding:8px 2px;font-size:14px' onclick='hGo2("${t[0]}")'>${t[2]}</button>`).join('')}</div></div>`;const b=hT2=='s'?heroStats():hT2=='n'?pNut():(pHero().replace('</h1>','</h1>'+rkPage()));return `<h1>${GM()?'Héros':'Stats'}</h1>`+nv+b.replace(/<h1>.*?<\/h1>/,'')}
(function(){const st=document.createElement('style');st.textContent='.btn.r,.chip.p{color:var(--rt,#fff)!important}html.oled{--bg:#000;--c:#080808;--c2:#161616}html.oled body,html.oled .sheet{background-color:#000!important}html.oled .card{background:#080808;border-color:#1a1a1a}html.oled .tabs{background:#000;border-top-color:#1a1a1a}html.oled .stats{background:#080808}html.oled .bar{border-color:#1a1a1a}html.oled input,html.oled textarea,html.oled select{background:#141414!important}';document.head.appendChild(st)})();
var _at=applyTh;applyTh=function(){if(S.th=='#c81e1e'){S.th='#9ca3af';sv()}_at();const n=parseInt((S.th||'#e2e8f0').replace('#',''),16),L=.299*(n>>16)+.587*(n>>8&255)+.114*(n&255);document.documentElement.style.setProperty('--rt',L>150?'#0b0b12':'#fff');document.documentElement.classList.toggle('oled',S.th=='#9ca3af');document.documentElement.style.setProperty('--ol',(!S.th||S.th=='#ef4444')?'#3a4150':S.th)};


(function(){try{if(S&&S.ti=='Légende'){S.ti='Mythe';sv()}}catch(e){}})();

shT='gacha';var _T0=T;T=function(t){if(t=='shop'&&tab!='shop')shT='gacha';_T0(t)};


var _qi=qInit;qInit=function(){var o=S.q&&S.q.cur,g0=null;if(o&&o!==wkey(Date.now())&&S.q.rst&&S.q.rst>=o&&!S.hist.some(function(h){return wkey(h.t0)==o})){g0=S.q.gel;S.q.gel=0}var k=_qi();if(g0!==null)S.q.gel=g0;if(o&&o!==k){try{pmDecay(o,k)}catch(e){}try{var P=S.q.w[o]||{};if(QD.every(function(d){return P[d[0]+'_ok']})&&S.hist.filter(function(h){return wkey(h.t0)==o}).length>=3){scl(1,'Semaine parfaite');S.q.pw=(S.q.pw||0)+1;sv();setTimeout(function(){toast('Semaine parfaite : +1 🗝️ (3 séances + 4 quêtes)')},700)}}catch(e){}}return k};

(function(){var s=document.createElement('style');s.textContent=`.tabs button{font-size:10px !important;letter-spacing:.02em !important;padding-left:0 !important;padding-right:0 !important}
html.fx-aurora::before{background:linear-gradient(120deg,#0b1020,#0f2230,#14122a,#0e2226)!important;background-size:300% 300%;animation-duration:80s!important}
#toast{background:var(--tc,#1f2733) !important;color:#e6e9ef !important;border-left:4px solid var(--r) !important;border-radius:0 !important;box-shadow:0 6px 24px #0008 !important}
.swd{opacity:0;transition:opacity .15s}.swr:has(.card[style*="translate"]) .swd{opacity:1}
.swr{clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,16px 100%,0 calc(100% - 16px)) !important}
`;document.head.appendChild(s)})();
var RKN=['Bronze','Argent','Or','Platine','Diamant','Master','Champion'];
function rkTier(){var n=rk().d.n;return Math.max(0,RKS.findIndex(function(r){return r[0]==n}))}
var PTN={5:'Transcendé',10:'Immuable'};function prL(){var p=(S.q&&S.q.pr)||0;return p>=10?'Prestige MAX':'Prestige '+p}
function rkSync(){var t=rkTier(),pr=(S.q&&S.q.pr)||0;[5,10].forEach(function(n){if(pr>=n&&!SHOP.some(function(s){return s[0]=='pt'+n}))SHOP.push(['pt'+n,String.fromCharCode(0xE010+n),PTN[n],'Titre de prestige '+n,0,0,'title',PTN[n]])});if(pr>=10&&!SHOP.some(function(s){return s[0]=='fp10'}))SHOP.push(['fp10',String.fromCharCode(0xE01A),'Cadre Éternité','Prestige MAX : anneau animé',0,0,'frame','pm']);if(!SHOP.some(function(s){return s[0]=='fk'}))SHOP.push(['fk','🏅','Cadre de rang','Suit ton rang : il change quand tu montes',0,0,'frame','rk']);for(var i=0;i<=t;i++){if(!SHOP.some(function(s){return s[0]=='fk'+i}))SHOP.push(['fk'+i,RKS[i][1],'Cadre '+RKN[i],'Débloqué avec le rang '+RKN[i],0,0,'frame','rk'+i])}}

rkSync();

function cDt(ts){return ts>1e11?new Date(ts).toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit'}):''}
function cRow(ic,nm,how,ok,rw){return `<div style='display:flex;gap:10px;align-items:center;padding:8px 0;border-top:1px solid #2a303b'><span style='font-size:22px;width:${ic.indexOf('data-pv')>=0?'40px':'28px'};text-align:center;flex:none;display:flex;justify-content:center;align-items:center;${ok?'':ic.indexOf('data-pv')>=0?'opacity:.8':'filter:grayscale(1);opacity:.55'}'>${ic}</span><div style='flex:1;min-width:0'><b style='font-size:14px'>${esc(nm)}</b><br><small class='m'>${how}${rw?` · <span style='color:#f5c542'>${rw}</span>`:''}</small></div><span style='flex:none;font-size:12px;${ok?'color:#22c55e':'color:#8b94a3'}'>${ok?'✓ '+(typeof ok=='number'?cDt(ok):''):ci('lock',14)}</span></div>`}
function cSec(ic,title,rows,got,tot,intro){return `<details class='card' style='margin-bottom:10px'><summary style='cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center'><b>${ic} ${title}</b><small>${got}/${tot} ▾</small></summary>${intro?`<small class='m'>${intro}</small>`:''}${rows.join('')}</details>`}
var CIP={cup:'<path d="M8 4h8v5a4 4 0 01-8 0V4zM8 6H5v2a3 3 0 003 3M16 6h3v2a3 3 0 01-3 3M12 13v4M9 20h6M10 17h4"/>',skull:'<path d="M12 3a7 7 0 00-4 12.7V19h8v-3.3A7 7 0 0012 3z"/><circle cx="9.5" cy="11" r="1"/><circle cx="14.5" cy="11" r="1"/><path d="M10 19v2M14 19v2"/>',cards:'<rect x="3" y="8" width="11" height="13" rx="1.5"/><path d="M7 8V6.5A1.5 1.5 0 018.5 5H19a1.5 1.5 0 011.5 1.5V16a1.5 1.5 0 01-1.5 1.5H14"/>',gift:'<rect x="4" y="9" width="16" height="11" rx="1"/><path d="M3 9h18v3H3zM12 9v11M12 9c-2-4-6-3-5 0M12 9c2-4 6-3 5 0"/>',gem:'<path d="M12 3l6 7-6 11L6 10z"/><path d="M6 10h12"/>',cart:'<path d="M4 5h2l2 10h9l2-7H7"/><circle cx="10" cy="19" r="1.2"/><circle cx="16" cy="19" r="1.2"/>',ring:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/>',palette:'<path d="M12 4a8 8 0 100 16c1.5 0 2-1 1.5-2s0-2 1.5-2h2a3 3 0 003-3c0-5-4-9-8-9z"/><circle cx="8.5" cy="11" r="1"/><circle cx="12" cy="8" r="1"/><circle cx="15.5" cy="10" r="1"/>',tag:'<path d="M4 12V5h7l9 9-7 7z"/><circle cx="8" cy="9" r="1"/>',badge:'<circle cx="12" cy="9" r="5"/><path d="M9 13l-2 7 5-3 5 3-2-7"/>',layers:'<path d="M12 4l9 5-9 5-9-5z"/><path d="M3 14l9 5 9-5"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 018 0v3"/>'};
function ci(k,z){z=z||22;return `<svg viewBox="0 0 24 24" width="${z}" height="${z}" aria-hidden="true" style="display:inline-block;vertical-align:middle;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;color:#cbd5e1">${CIP[k]||''}</svg>`}
function cTh(src){return `<img src="${src}" width="30" height="30" alt="" style="display:block;object-fit:cover;border-radius:4px" onerror="this.style.visibility='hidden'">`}
function cCatB(){const Q=(qInit(),S.q),g=gI(),d=cI(),pr=Q.pr||0,sec=[];
// Trophées
{const r=TR.map(t=>cRow(ci('cup'),t[2],'Trophée de progression',Q.tr[t[0]]||0,'+'+tp(t)+' 🗝️'));sec.push(cSec(ci('cup',18),'Trophées',r,TR.filter(t=>Q.tr[t[0]]).length,TR.length,'Ils se débloquent tout seuls en t’entraînant. Chacun donne des 🗝️.'))}
// Rangs
{let cum=0;const r=DV.map((v,i)=>{const row=cRow(v.i,v.lab,'Atteindre '+cum+' PM',(Q.rk||0)>=i?1:0,i==0?'Rang de départ':v.first?'+50 ⭐ +1 🗝️':'+20 ⭐');cum+=v.cost;return row});sec.push(cSec(ci('badge',18),'Rangs',r,Math.min(DV.length,(Q.rk||0)+1),DV.length,'Les PM viennent des quêtes (et du bonus des 4 quêtes), de la quête surprise et de ta 1ère séance de la semaine. Une semaine sans séance en fait perdre : ton meilleur rang reste noté.'))}
// Cadres de rang + prestige
{const t=rkTier(),r=[cRow(ci('ring'),'Cadre de rang (auto)','Dès le départ : suit ton rang actuel',1,'')];RKS.forEach((x,i)=>r.push(cRow(x[1],'Cadre '+x[0],'Atteindre le rang '+x[0],t>=i?1:0,'')));[1,2,3,4,5,6,7,8,9,10].forEach(n=>{const rw=(PRC[n]||[]).map(x=>(x[0]=='title'?'titre « ':'')+x[1]+(x[0]=='title'?' »':''));rw.push('+'+PRW[n].p+' ⭐ · +'+PRW[n].g+' 🗝️');r.push(cRow(prImg(n,30),'Prestige '+n+(n==10?' (MAX)':''),n==1?'Valider les 4 quêtes à leur plafond la même semaine':'Refaire le plafond des 4 quêtes',pr>=n?1:0,rw.join(' · ')))});sec.push(cSec(`<span style="display:inline-flex;vertical-align:middle">${prImg(pr,24)}</span>`,'Rang et prestige',r,1+Math.min(7,t+1)+pr,1+7+10,'Le prestige remet les quêtes à zéro avec un départ plus haut et plus de plaques. Maximum : 10.'))}
// Boss
{const r=BX.map((x,i)=>cRow(cTh(bImg(i)),x[1],'Vaincre le boss n°'+(i+1),d.bk[i]?(d.bk[i].t||1):0,(i+1)%4==0?'+1 🗝️ (1ère fois)':''));sec.push(cSec(ci('skull',18),'Cartes de boss',r,BX.filter((x,i)=>d.bk[i]).length,BX.length,'Chaque boss vaincu débloque sa carte. Elle devient dorée quand il revient en Rage.'))}
// Cartes gacha
{const r=[];CKO.filter(k=>k!='bos').forEach(k=>{CD.filter(x=>x[1]==k).sort((a,b)=>b[3]-a[3]).forEach(x=>r.push(cRow(x[7]&&x[7].img?cTh(x[7].img):ci('cards'),x[2],CK[k][1]+' · '+CRN[x[3]]+' · Gacha',d.own[x[0]]?(d.own[x[0]].t||1):0,'')))});sec.push(cSec(ci('cards',18),'Cartes du gacha',r,Object.keys(d.own).length,CD.length,'Un doublon monte la carte jusqu’à son niveau max (★★★★ commune, ★★★ rare, ★★ épique, ★ légendaire), puis donne des fragments.'))}
// Sets
{const r=CKO.map(k=>{const s=CS[k];return cRow(ci('layers'),'Set « '+s.n+' »',k=='bos'?'Vaincre tous les boss':'Avoir toutes les cartes de la catégorie',d.cl[k]||0,'+'+s.st+' ⭐'+(s.tr?' +'+s.tr+' 🗝️':'')+' · '+cIt(s))});sec.push(cSec(ci('gift',18),'Récompenses de set',r,CKO.filter(k=>d.cl[k]).length,CKO.length,'Compléter un set donne un badge exclusif, un titre exclusif, des ⭐ et des 🗝️. Ces badges et ces titres ne s’obtiennent que comme ça.'))}
// Exclusifs de set
{const r=[];CKO.forEach(k=>CS[k].it.forEach(id=>{const it=GP.find(x=>x[0]==id);if(!it)return;r.push(cRow(it[1]=='badge'?'<span data-pv style="font-size:32px;line-height:1">'+it[5]+'</span>':ci('tag'),it[3],(it[1]=='badge'?'Badge':'Titre')+' exclusif · set « '+CS[k].n+' » complet',g.own[id]||0,''))}));sec.push(cSec(ci('badge',18),'Badges et titres exclusifs',r,r.filter(x=>x.indexOf('✓')>=0).length,r.length,'Pas dans la boutique, pas à échanger. Seul moyen : compléter le set.'))}
// Objets gacha
{const inSet={};CKO.forEach(k=>CS[k].it.forEach(i=>inSet[i]=CS[k].n));const r=GP.filter(i=>i[1]=='badge'&&XCL.indexOf(i[0])<0).map(i=>cRow(i[1]=='badge'&&i[5]?'<span data-pv style="font-size:32px;line-height:1">'+i[5]+'</span>':ci(i[1]=='badge'?'badge':i[1]=='frame'?'ring':i[1]=='theme'?'palette':'tag'),i[3],({badge:'Badge',frame:'Cadre',theme:'Thème',title:'Titre'})[i[1]]+' '+GR_[i[4]].toLowerCase()+' · '+(inSet[i[0]]?'set « '+inSet[i[0]]+' » ou ':'')+'boutique · '+BDP+' ⭐',g.own[i[0]]||0,''));sec.push(cSec(ci('gem',18),'Badges',r,GP.filter(i=>i[1]=='badge'&&XCL.indexOf(i[0])<0&&g.own[i[0]]).length,GP.filter(i=>i[1]=='badge'&&XCL.indexOf(i[0])<0).length,'Badges à acheter dans Boutique > Perso (250 ⭐), comme les titres, cadres et thèmes.'))}
// Boutique
{const own=Q.own||{},ids=/^(fk|pt|fp)/;const r=SHOP.filter(s=>s[6]!='cons'&&!ids.test(s[0])&&s[7]!=='').sort((a,b)=>['theme','title','frame'].indexOf(a[6])-['theme','title','frame'].indexOf(b[6])||((a[4]||0)+(a[5]||0)*100)-((b[4]||0)+(b[5]||0)*100)).map(s=>cRow(s[6]=='theme'?'<span data-pv style="display:block;width:26px;height:26px;border-radius:50%;background:linear-gradient(135deg,'+(thSp(s[7]).ac||s[7])+','+thSp(s[7]).a2+');box-shadow:0 0 0 2px '+thSp(s[7]).bg+',0 0 0 3px '+(thSp(s[7]).ac||s[7])+'66"></span>':s[6]=='frame'?'<span data-pv>'+avt(s[7],34)+'</span>':ci('tag'),s[2],({theme:'Thème',title:'Titre',frame:'Cadre'})[s[6]]+' · Boutique : '+((s[4]||s[5])?s[4]+' ⭐'+(s[5]?' + '+s[5]+' 🗝️':''):'gratuit'),(own[s[0]]||!(s[4]||s[5]))?(own[s[0]]>1e11?own[s[0]]:1):0,''));sec.push(cSec(ci('cart',18),'Boutique',r,r.filter(x=>x.indexOf('✓')>=0).length,r.length,'Thèmes, titres et cadres achetés avec des ⭐ (et parfois des 🗝️).'))}
return `<div class='card' style='text-align:center'><b style='font-size:18px'>Catalogue</b><br><small class='m'>Tout ce que tu peux débloquer, et comment. ✓ = déjà à toi, cadenas = à débloquer.</small></div>`+sec.join('')}
function cCat(){const e=$('#cat');if(e)e.remove();const s=sheet('Catalogue',cCatB());s.id='cat'}

var DCH=[['🚶','Marche 15 minutes'],['💪','20 pompes dans la journée (en autant de séries que tu veux)'],['🧘','5 minutes d’étirements'],['🥤','Bois 1,5 L d’eau'],['😄','Félicite un pote pour sa séance'],
['🚶','Prends les escaliers plutôt que l’ascenseur'],['💪','30 secondes de gainage'],['🧘','2 minutes de mobilité des épaules'],['🥤','Un fruit ou des légumes à chaque repas'],['😄','Prends en photo ta séance ou ton repas du jour'],
['🚶','Marche 5 minutes après un repas'],['💪','15 squats'],['🧘','Étire le dos et les hanches avant de dormir'],['🥤','Une source de protéines à chaque repas'],['😄','Mets ta playlist de motivation pendant ta séance'],
['🚶','Ne reste pas assis plus de 30 minutes d’affilée aujourd’hui'],['💪','10 fentes par jambe'],['🧘','Respire calmement pendant 2 minutes'],['🥤','Écrans éteints 30 minutes avant de dormir'],['😄','Note ta victoire du jour (un record, un effort, juste « j’y suis allé »)'],
['🚶','Fais 3 000 pas de plus que d’habitude'],['💪','30 secondes de planche latérale de chaque côté'],['😄','Essaie un nouvel exercice'],['😄','Fais une séance courte ou un jeu actif avec un pote ou en famille']];
function dKey(d){d=d||new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function dNum(d){d=d||new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)}
function dyI(){S.dy=S.dy||{};var y=S.dy;y.g=y.g||{};y.c=y.c||{};y.w=y.w||{};if(!y.v){y.v=2;y.p={};for(var k in y.c)y.p[k]=1}y.p=y.p||{};return y}
function dSes(){var wk=wkey(Date.now());return S.hist.some(function(h){return wkey(h.t0)==wk})}
function dyPay(){var y=dyI(),wk=wkey(Date.now());if(!dSes())return{r:0,b:0};var n=0,all=true;for(var i=0;i<7;i++){var d=new Date(wk);d.setDate(d.getDate()+i);var k=dKey(d);if(y.c[k]){if(!y.p[k]){y.p[k]=1;n++}}else all=false}var r=n*3*bo(),b=0;if(all&&!y.w[wk]){y.w[wk]=1;b=10*bo()}if(r+b){qInit();plq(r+b,'Défis du jour');sv()}return{r:r,b:b}}
function dPend(){var y=dyI(),wk=wkey(Date.now()),n=0;for(var i=0;i<7;i++){var d=new Date(wk);d.setDate(d.getDate()+i);var k=dKey(d);if(y.c[k]&&!y.p[k])n++}return n}
function dGift(){var y=dyI(),k=dKey();if(y.g[k])return;y.g[k]=1;qInit();var r=2*bo();plq(r,'Cadeau du jour');sv();toast('Cadeau du jour : +'+r+' ⭐');R()}
function dDone(){var y=dyI(),k=dKey();if(y.c[k])return;y.c[k]=1;var x=dyPay();sv();toast(x.r||x.b?'Défi validé : +'+(x.r+x.b)+' ⭐'+(x.b?' (dont bonus 7/7)':''):'Défi validé. Tes ⭐ arrivent dès ta 1ère séance de la semaine.');R()}
function fpCard2(){var f=fpI();if(f.b)return '';var n=FPS.filter(function(s){return s[2]()}).length,k=FPS.findIndex(function(s){return !s[2]()}),st=FPS[k];return `<div class='card' style='border:2px solid #22c55e'><div style='display:flex;justify-content:space-between;align-items:baseline'><h3>${S.hist.length?'Premiers pas':'Bienvenue'}</h3><small>${n}/${FPS.length}</small></div><div class='pb' style='margin:12px 6px 20px !important'><div style='width:${n/FPS.length*100}%;background:#22c55e'></div></div><button class='btn r' style='margin:0;padding:13px' onclick="${st[3]}">${st[1]} · +10 ⭐</button><details style='margin-top:8px'><summary style='cursor:pointer;color:var(--m);font-size:13px'>Voir les ${FPS.length} étapes</summary>${FPS.map(function(s){return `<div class='m' style='padding:5px 2px;font-size:14px'>${s[2]()?'✓':'○'} ${s[1]}</div>`}).join('')}<small class='m' style='display:block;margin-top:4px'>+10 ⭐ par étape · 1 🎟️ ticket offert à 4/4</small></details></div>`}
function bossMini(){try{var k=qInit(),inf=bossInfo(k),n=inf.n,L=BX.length,i=n%L,rest=Math.max(0,inf.hp-inf.dmg),p=Math.max(0,Math.min(100,rest/inf.hp*100));return `<div class='card' onclick="T('hero')" style='display:flex;gap:12px;align-items:center;border-color:#ff1f3d;padding:10px'><div style='width:62px;flex:none'>${cBossPortrait(n,62)}</div><div style='flex:1;min-width:0'><small style='color:var(--boss,#ff7a8d);font-weight:800;letter-spacing:1px'>BOSS N°${n+1}${n>=L?' · RAGE x'+(Math.floor(n/L)+1):''}</small><div style="font-family:Bangers,Impact,sans-serif;font-size:21px;letter-spacing:1px;color:${n>=L?'#fcd34d':'#ff2a47'};line-height:1.1">${esc(BX[i][1].toUpperCase())}</div><div class='pb' style='height:8px;margin:5px 0 3px'><div style='width:${p}%;background:#ff1f3d'></div></div><small>PV ${rest.toLocaleString('fr-FR')} / ${inf.hp.toLocaleString('fr-FR')}</small></div><span class='m' style='font-size:22px'>›</span></div>`}catch(e){return ''}}
function weekCard2(){var k=qInit(),H=S.hist.filter(function(h){return wkey(h.t0)==k}),L=['L','M','M','J','V','S','D'],dn=new Set(H.map(function(h){return (new Date(h.t0).getDay()+6)%7})),td=(new Date().getDay()+6)%7,y=dyI(),dk=dKey(),c=DCH[dNum()%DCH.length],g=!!y.g[dk],dd=!!y.c[dk],wk=wkey(Date.now()),n=0,cells='';
for(var i=0;i<7;i++){var d=new Date(wk);d.setDate(d.getDate()+i);var ok=!!y.c[dKey(d)];if(ok)n++;var s=dn.has(i);cells+=`<div style="flex:1;text-align:center;padding:6px 0 7px;border-radius:10px;background:${s?'var(--r)':'var(--c2)'};${i==td?'outline:2px solid var(--m)':''}"><small style="color:${s?'var(--rt,#fff)':'var(--m)'}">${L[i]}</small><br><span style="color:${s?'var(--rt,#fff)':'inherit'}">${s?'✓':'·'}</span><div style="width:7px;height:7px;border-radius:50%;margin:3px auto 0;background:${ok?'#22c55e':'#3a4150'}"></div></div>`}
var kg=Math.round(H.reduce(function(a,h){return a+vol(h.exos)},0)).toLocaleString('fr-FR'),pd=dPend();
var _w=`<div class="card"><div style="display:flex;justify-content:space-between;align-items:baseline"><h3>Cette semaine</h3><small>${H.length} séance${H.length>1?'s':''} · ${kg} kg</small></div>${S.p.sg?`<div class="pb" style="height:10px;margin:6px 0 4px"><div style="width:${Math.min(100,H.length/S.p.sg*100)}%"></div></div><small>🎯 ${Math.min(H.length,S.p.sg)}/${S.p.sg} séances</small>`:''}<div class="two" style="margin-top:10px">${GM()?cells:cells.replace(/<div style="width:7px;height:7px;border-radius:50%;margin:3px auto 0;background:#[0-9a-f]+"><\/div>/g,'')}</div>${GM()?`<small class="m" style="display:block;margin-top:5px;font-size:12px">✓ séance · <span style="color:#22c55e">●</span> défi du jour : ${n}/7</small>`:''}
${GM()?'':'<!--NGEND-->'}<div style="border-top:1px solid var(--c2);margin-top:10px;padding-top:10px"><div style="display:flex;justify-content:space-between;align-items:baseline"><h3 style="font-size:16px">Aujourd’hui</h3></div>
${dd?`<div class="m" style="font-size:14px;margin:4px 0">Défi du jour validé ✓</div>`:`<div style="font-size:16px;margin:4px 0 8px">${c[0]} <b>${esc(c[1])}</b></div><button class="btn" style="margin:0 0 8px;padding:11px" onclick="dDone()">Je l’ai fait ! · +${3*bo()} ⭐${dSes()?'':' (dès ta 1ère séance)'}</button>`}
${g?`<div class="m" style="font-size:14px">Cadeau du jour récupéré ✓</div>`:`<button class="btn r" style="margin:0;padding:11px" onclick="dGift()">Cadeau du jour · +${2*bo()} ⭐</button>`}${pd?`<div class="m" style="font-size:13px;margin-top:8px">⏳ ${pd} défi${pd>1?'s':''} en attente : +${pd*3*bo()} ⭐ dès ta 1ère séance de la semaine</div>`:''}</div></div>`;return GM()?_w:_w.split('<!--NGEND-->')[0]+'</div>'}
var _d0=dash;dash=function(){var h=_d0(),rb=restAct()?`<div class="card" style="border:2px solid #60a5fa;padding:10px"><small>Mode repos actif : pas de perte de PM, série protégée. <a onclick="T('prof');pT='set';R()" style="text-decoration:underline">Gérer</a></small></div>`:'';var fp=GM()?fpCard2():'';if(!GM())rb='';if(!S.ses.length&&fp)h=h.replace(/<div class="card"><h3>Bienvenue !<\/h3>.*?Aller à l’entraînement<\/button><\/div>/,'');return h.replace('<!--WK-->',GM()?fp+rb+bkCard()+wlCard()+bossMini()+weekCard2():bkCard()+weekCard2())};

var _wf2=wFin2;wFin2=function(a,ex,fb){var r=_wf2(a,ex,fb);try{var x=dyPay();if(x.r||x.b)setTimeout(function(){toast('Défis de la semaine versés : +'+(x.r+x.b)+' ⭐'+(x.b?' (dont bonus 7/7)':''));R()},2200)}catch(e){}return r};

function hwB(ic,ti,bal,use,gain,sp){return `<details class='card gs'><summary><h3 style='margin:0'>${ti}</h3><b>${bal}</b></summary><small class='m'>${use}</small><div style='font-weight:600;font-size:13px;margin:10px 0 4px'>Comment en gagner</div><ul style='margin:0;padding-left:18px;font-size:13.5px;line-height:1.5'>${gain.map(x=>`<li>${x}</li>`).join('')}</ul>${sp?`<div style='font-weight:600;font-size:13px;margin:10px 0 4px'>Où les dépenser</div><small class='m'>${sp}</small>`:''}</details>`}
function cHowB(){qInit();var g=gI(),r=rk(),nx=DV[r.x+1];
return `<div class='card' style='text-align:center'><b style='font-size:18px'>Guide</b><br><small class='m'>Tout ce que tu gagnes vient de ton entraînement. Un jour raté ne fait jamais rien perdre.</small></div>`
+hwB('⭐','Plaques',S.q.stars-(S.q.sp||0),'La monnaie de l’app : elle sert à tirer des cartes et à acheter des objets.',[
'Séance terminée (au moins 1 série validée), une fois par jour : <b>+30</b> pour les 3 premières de la semaine, <b>+20</b> pour la 4e, <b>+10</b> ensuite',
'Chaque quête validée : <b>+'+qR()+'</b> · les 4 quêtes : <b>+'+qB()+'</b> en plus',
'Quête surprise de la semaine : <b>+'+suR()+'</b>',
'Boss vaincu : <b>à partir de +50</b>, un peu plus à chaque boss (et avec le prestige)',
'Montée de rang : <b>+20</b> (premier rang d’un palier : <b>+50</b> et +1 🗝️)',
'Cadeau du jour : <b>+2</b> · Défi du jour : <b>+3</b> (versé dès ta 1ère séance de la semaine) · 7 défis sur 7 : <b>+10</b>',
'Objectif nutrition atteint (onglet Héros) : <b>+2</b> pour l’eau, <b>+2</b> pour les protéines, une fois par jour',
'Set de cartes complété : <b>+400</b> (« Tous les boss » : <b>+500</b>)',
'Récompenses de prestige : de <b>+100</b> (prestige 1) à <b>+1 000</b> (prestige 10)',
'Objectif de séances de la semaine atteint (réglé dans Profil > Réglages) : <b>+15</b> pour 3 ou 4 séances, <b>+30</b> pour 5 et plus (rien en dessous de 3)',
'Premiers pas (une seule fois) : <b>+10</b> par étape',
'Défis du mois (onglet Quêtes) : <b>+40, +40, +50 et +70</b> (et +1 🗝️ pour le dernier), soit jusqu’à <b>200 ⭐</b> par mois',
'Le <b>Boost ×2</b> double toutes ces plaques jusqu’à dimanche'],'Boutique : gacha (30 ⭐ le tirage, 270 ⭐ les 10), thèmes, titres, cadres, gels de série, boosts.')
+hwB('🗝️','Sceaux',tpts(),'Une monnaie rare, différente des plaques : elle sert à acheter les objets rares de la Boutique. Ne la confonds pas avec les « trophées » du Catalogue : ce sont eux qui en rapportent.',[
'Chaque trophée de progression du Catalogue : <b>+1</b>, <b>+2</b> ou <b>+3</b> selon sa difficulté',
'Premier rang de chaque palier (Bronze, Argent, Or…) : <b>+1</b>',
'Boss n°4, 8, 12 et 16 (la 1ère fois) : <b>+1</b>',
'Semaine parfaite (au moins 3 séances et les 4 quêtes) : <b>+1</b>',
'Défi du mois « 3 semaines complètes » : <b>+1</b>',
'Set de cartes complété : <b>+1</b> (« Tous les boss » : <b>+3</b>)',
'Récompenses de prestige : de <b>+1</b> à <b>+10</b> selon le prestige'],'Les objets rares de la Boutique (titres, cadres et thèmes les plus rares).')
+hwB('🎟️','Tickets',g.tk,'Un ticket = un tirage gratuit.',[
'1 ticket chaque semaine où tu valides les <b>4 quêtes</b>','1 ticket offert quand tu as fini les 4 étapes des « Premiers pas » (une seule fois)','Ou en échange de 60 fragments (Boutique > Gacha > Échanger)'],'Boutique > Gacha > « Utiliser un ticket ».')
+hwB('✨','Fragments',g.sh,'Tu en gagnes avec les doublons du gacha, mais aussi en t’entraînant : +2 à chaque première séance du jour, +10 par semaine à 4 quêtes, +20 par set complété, +50 par prestige.',[
'Doublon qui fait monter la carte : <b>1</b> (commune), <b>3</b> (rare) ou <b>8</b> (épique)','Doublon au niveau max : <b>5</b> (commune), <b>15</b> (rare), <b>40</b> (épique) ou <b>100</b> (légendaire)'],'Boutique > Gacha > Échanger : un ticket de tirage pour 60 fragments ou un gel de série pour 150. Les badges, titres, cadres et thèmes s’achètent avec des plaques (et des sceaux pour les plus rares) dans Boutique > Perso.')
+`<details class='card gs'><summary><h3 style='margin:0'>Gacha et cartes</h3></summary><small class='m'>Tu tires des cartes à collectionner dans Boutique > Gacha.</small><ul style='margin:8px 0 0;padding-left:18px;font-size:13.5px;line-height:1.5'><li>30 ⭐ le tirage, 270 ⭐ les 10 (ou 1 🎟️ ticket). Commun 60 % · Rare 28 % · Épique 9 % · Légendaire 3 %. Épique garanti au moins tous les 10 tirages, légendaire tous les 40 : une légendaire que tu n’as pas encore, tant qu’il t’en manque.</li><li>Un doublon fait monter la carte et donne quelques fragments. Niveau max : ★★★★ (commune), ★★★ (rare), ★★ (épique), ★ (légendaire). Ensuite, chaque doublon donne beaucoup de fragments.</li><li>Dans la collection, les cartes sont classées de la plus rare à la plus commune. Compléter un set rapporte des ⭐, des 🗝️, un badge et un titre exclusifs.</li></ul></details>`
+hwB('💠','PM (points de maîtrise)',r.pm+' PM','Ils font monter ton <b>rang</b> (Bronze, Argent, Or, Platine, Diamant, Master, Champion). Si tu t’arrêtes, tu en perds et tu peux redescendre. Ton meilleur rang reste noté.',[
'Chaque quête validée : <b>+10</b> · les 4 quêtes : <b>+15</b> en plus',
'Ta <b>première séance de la semaine</b> : <b>+10</b>, et +2 par semaine d’affilée (jusqu’à +20)',
'Quête surprise : <b>+10</b>',
'<b>Semaine sans séance</b> : <b>−15 PM</b> la 1re semaine vide, <b>−25</b> la 2e, <b>−40</b> à partir de la 3e (d’affilée). Tu peux redescendre de division, voire de rang, mais jamais sous 0 PM. Ton meilleur rang reste noté sur ton profil. Une séance remet le compteur à zéro. Un gel de série (utilisé automatiquement) ou le mode repos protègent tes PM et ta série.',
nx?'Prochain rang : <b>'+nx.lab+'</b>, encore '+(r.a+r.d.cost-r.pm)+' PM':'Rang maximum atteint !'],'')
+hwB('🧬','XP et niveau',xpNow()+' XP','Ton niveau de héros (niveau '+(1+Math.floor(Math.sqrt(xpNow()/15)))+' pour l’instant), visible dans l’onglet Héros avec ta barre d’XP et ta classe. Contrairement aux PM, l’XP ne baisse jamais : une semaine sans séance ne t’en fait rien perdre.',[
'Chaque séance enregistrée : <b>+20 XP</b>',
'Chaque tranche de <b>100 kg soulevés</b> (poids × répétitions de toutes tes séries validées) : <b>+1 XP</b>. Exemple : une séance à 4 000 kg = 20 + 40 = <b>60 XP</b>',
'Chaque quête validée : <b>+10 XP</b>',
'Chaque boss vaincu : <b>+50 XP</b>',
'Niveaux : le niveau 2 arrive à 15 XP, le 5 à 240 XP, le 10 à 1 215 XP, le 20 à 5 415 XP. Plus tu montes, plus il en faut.'],'')
+`<details class='card gs'><summary><h3 style='margin:0;display:flex;align-items:center;gap:8px'>${prImg((S.q&&S.q.pr)||0,30)}<span>Prestige</span></h3></summary><small class='m'>Quand tu atteins le plafond des 4 quêtes la même semaine, elles repartent avec un départ plus haut et plus de plaques par quête. Chaque prestige donne des plaques, des sceaux et un cadre animé exclusif, plus un titre au 5 et au 10. Maximum : 10.</small></details>`
+`<details class='card gs'><summary><h3 style='margin:0'>Déblocages</h3></summary><small class='m'>L’appli se dévoile petit à petit pour rester simple :</small><ul style='margin:8px 0 0;padding-left:18px;font-size:13.5px;line-height:1.5'><li><b>Héros</b> (boss, stats, nutrition) et <b>Boutique</b> (gacha) : après ta 1re séance</li><li><b>Collection</b> : après ton 1er tirage</li><li><b>Défis du mois</b> et <b>Trophées</b> : après ta 1re semaine complète (les 4 quêtes) ou 5 séances</li></ul></details>`
+`<details class='card gs'><summary><h3 style='margin:0'>Quêtes et paliers</h3></summary><small class='m'>Chaque quête validée monte d’un palier le lundi suivant. Les paliers sont liés : une quête peut avoir <b>2 paliers d’avance</b> au maximum. Ensuite elle reste à son palier (à valider chaque semaine) pendant que les autres montent un palier par semaine pour la rattraper. Quand les 4 sont au même palier, tout remonte ensemble.</small></details>`
+`<details class='card gs'><summary><h3 style='margin:0'>Boss</h3></summary><small class='m'>Un boss t’attend dans l’onglet Héros. Tout ce que tu fais lui inflige des dégâts.</small><ul style='margin:8px 0 0;padding-left:18px;font-size:13.5px;line-height:1.5'><li><b>Dégâts</b> : 1 kg soulevé = 1 dégât · séance terminée +1 000 · chaque quête validée +1 500 · quête surprise +2 000 · objectif de séances +1 000.</li><li><b>Pas de pression</b> : tant qu’un boss est debout, tes dégâts s’accumulent, même d’une semaine à l’autre. Prends le temps qu’il te faut.</li><li><b>2 boss maximum par semaine</b> : le surplus passe au boss suivant, mais une fois les 2 boss vaincus, les dégâts en trop sont perdus. Il faut refaire des séances la semaine d’après.</li><li><b>Récompense</b> : à partir de +50 ⭐ par boss vaincu (plus il est costaud, plus c’est gros), et +1 🗝️ pour les boss n°4, 8, 12 et 16.</li><li><b>Plus tu avances, plus ils sont solides</b> : +10 % de PV par boss vaincu (jusqu’à +200 %). Après le 16e, le premier revient en version <b>Rage</b>, dorée.</li><li><b>Tableau de chasse</b> (onglet Héros) : la liste des boss déjà vaincus, avec la date, un mot sur leur retour, et un aperçu du prochain.</li></ul></details>`
+`<details class='card gs'><summary><h3 style='margin:0'>❄️ Gel de série et mode repos</h3></summary><small class='m'>Une semaine sans séance fait perdre des PM (−15, puis −25, puis −40 par semaine vide d’affilée) et casse ta série. Deux protections :</small><ul style='margin:8px 0 0;padding-left:18px;font-size:13.5px;line-height:1.5'><li><b>Gel de série</b> (Boutique > Bonus, ou 150 fragments dans Gacha > Échanger) : il s’utilise tout seul à ta place sur une semaine vide et garde ta série et tes PM intacts.</li><li><b>Mode repos</b> (Profil > Réglages) : pour vacances, blessure ou grosse fatigue, une ou deux semaines sans rien perdre.</li><li>Sans séance de toute la semaine, un rappel apparaît sur l’accueil dès le jeudi.</li></ul></details>`
+`<details class='card gs'><summary><h3 style='margin:0'>Sauvegarde</h3></summary><small class='m'>Tes données restent sur ton téléphone. Pense à les exporter de temps en temps (Profil > Réglages > Exporter mes données) et garde le texte dans tes Notes : tu pourras tout réimporter si besoin. Un rappel s’affiche sur l’accueil quand ta dernière sauvegarde date.</small></details>`}
function cHow(){var e=$('#how');if(e)e.remove();var s=sheet('Guide',cHowB());s.id='how'}

var FPS=[['','Crée ta première séance',function(){return S.ses.length>0},"T('train')"],['','Termine ta première séance (débloque Héros et Boutique)',function(){return S.hist.length>0},"T('train')"],['','Valide ta première quête',function(){return ((S.q&&S.q.done)||0)>=1},"T('quest')"],['','Fais ton premier tirage au gacha',function(){return gI().n>=1},"T('shop')"]];
function fpI(){S.fp=S.fp||{};S.fp.d=S.fp.d||{};return S.fp}
function fpSync(){var f=fpI();if(f.b)return;qInit();var msg=[],n=0;FPS.forEach(function(s,i){if(s[2]()){n++;if(!f.d[i]){f.d[i]=1;plq(10,'Premiers pas · '+s[1].replace(/ \(.*\)$/,''));msg.push('+10 ⭐')}}});if(n==FPS.length){f.b=1;gI().tk+=1;msg.push('🎟️ +1 ticket de tirage offert')}if(msg.length){sv();setTimeout(function(){toast('Premiers pas : '+msg.join(' · '))},600)}}

function pmDecay(o,k){if(!S.hist.length)return;S.q.fz=S.q.fz||{};var lost=0,w=o,n=0,gr=0,gu=0,x0=rk().x;while(w<k&&n++<80){var ws=w,ses=S.hist.some(function(h){return wkey(h.t0)==ws});if(ses)S.q.ew=0;else if(S.q.rst&&w<=S.q.rst)S.q.fz[w]=1;else if(S.q.fz[w]){}else{var pw=new Date(w);pw.setDate(pw.getDate()-7);pw=pw.getTime();if((S.q.gel||0)>0&&(S.hist.some(function(h){return wkey(h.t0)==pw})||S.q.fz[pw])){S.q.gel--;S.q.fz[w]=1;gu=1}else{S.q.ew=(S.q.ew||0)+1;var r=rk(),l=Math.max(0,Math.min([15,25,40][Math.min(2,S.q.ew-1)],r.pm));S.q.pm=(S.q.pm||0)-l;lost+=l;gr=1}}var d=new Date(w);d.setDate(d.getDate()+7);w=d.getTime()}
sv();var x1=rk().x;if(lost&&x1<x0)setTimeout(function(){toast('Inactivité : −'+lost+' PM, tu redescends en '+DV[x1].lab+'. Ton meilleur rang ('+DV[Math.max(S.q.rk||0,x0)].lab+') reste noté. Reprends dès ta prochaine séance.')},900);else if(lost)setTimeout(function(){toast('Semaine sans séance : −'+lost+' PM. Reprends dès ta prochaine séance.')},900);else if(gu&&!gr)setTimeout(function(){toast('Semaine sans séance : ton gel a protégé ta série et tes PM.')},900);else if(gr)setTimeout(function(){toast('Semaine sans séance : tu n’as plus de PM à perdre.')},900)}
function restOn(n){qInit();var k=wkey(Date.now()),l=k;for(var i=1;i<n;i++){var d=new Date(l);d.setDate(d.getDate()+7);l=d.getTime()}S.q.rst=l;sv();toast('Mode repos activé pour '+n+' semaine'+(n>1?'s':'')+' : pas de perte de PM, série protégée');R()}
function restOff(){qInit();var k=wkey(Date.now());S.q.rst=prevW(k);sv();toast('Mode repos désactivé.');R()}
function restAct(){return !!(S.q&&S.q.rst&&S.q.rst>=wkey(Date.now()))}
function restCard(){if(!GM())return '';qInit();var k=wkey(Date.now());if(restAct()){var d=new Date(S.q.rst);d.setDate(d.getDate()+6);return `<div class="card" style="border:2px solid #60a5fa"><h3>Mode repos actif</h3><small>Aucune perte de PM et ta série est protégée jusqu’au ${d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})}.</small><button class="btn d" onclick="restOff()">Désactiver</button></div>`}
var w=S.q.rst?Math.round((k-S.q.rst)/6048e5):99;if(w<4)return `<div class="card"><h3>Mode repos</h3><small>Disponible dans ${4-w} semaine${4-w>1?'s':''} (une pause par mois environ).</small></div>`;
return `<div class="card"><h3>Mode repos</h3><small>Vacances, blessure, grosse fatigue : pendant la pause, tu ne perds aucun PM et ta série de semaines est protégée. Une pause à la fois, puis il faut attendre environ un mois.</small><div class="two" style="margin-top:8px"><button class="btn" style="margin:0" onclick="restOn(1)">1 semaine</button><button class="btn" style="margin:0" onclick="restOn(2)">2 semaines</button></div></div>`}




var THM={
"#38e8ff":{"a2": "#7fd6e2", "bg": "#0e1318", "c": "#161d25", "cb": "#222c37", "nav": "#0b0f14", "fx": "", "ac": "#5cc8d8"},
"#ef4444":{"a2": "#e58a7a", "bg": "#141011", "c": "#1d1718", "cb": "#2e2425", "nav": "#0e0b0c", "fx": "", "ac": "#d9645f"},
"#3b82f6":{"a2": "#8fb4f0", "bg": "#0d131d", "c": "#141c2b", "cb": "#22304a", "nav": "#090e16", "fx": "", "ac": "#6d9eeb"},
"#22c55e":{"a2": "#9fcfa8", "bg": "#0e1512", "c": "#151f1a", "cb": "#243629", "nav": "#0a100d", "fx": "", "ac": "#7fb88a"},
"#a855f7":{"a2": "#bfb0ee", "bg": "#131119", "c": "#1b1825", "cb": "#2d2842", "nav": "#0d0b12", "fx": "", "ac": "#a592e0"},
"#d946ef":{"a2": "#a592e0", "bg": "#17111a", "c": "#201824", "cb": "#35263b", "nav": "#100b13", "fx": "bars", "ac": "#d98bb8"},
"#e2e8f0":{"a2": "#9aa8ba", "bg": "#111720", "c": "#18202b", "cb": "#283241", "nav": "#111720", "fx": "bars", "ac": "#c5d0de", "bgi": "none"},
"#a3e635":{"a2": "#7fb88a", "bg": "#12150d", "c": "#191e12", "cb": "#2b3418", "nav": "#0c0f08", "fx": "bars", "ac": "#a7c46a"},
"#9ca3af":{"a2": "#d2d6dc", "bg": "#000", "c": "#0c0c0d", "cb": "#1f2228", "nav": "#000", "fx": "metal bars", "ac": "#a8afb9"},
"#14b8a6":{"a2": "#6fb8d8", "bg": "#08141b", "c": "#0f242c", "cb": "#1c4249", "nav": "#060f14", "fx": "bars grad", "ac": "#4fa8a8", "bgi": "linear-gradient(180deg,#0c2229 0%,#08141b 65%)"},
"#fb7185":{"a2": "#a99ae0", "bg": "#0e0f1a", "c": "#1f1a28", "cb": "#3a2a3e", "nav": "#0a0a12", "fx": "bars grad", "ac": "#e08a96", "bgi": "linear-gradient(180deg,#28171f 0%,#16162a 55%,#0e0f1a 100%)"},
"#ff4d1a":{"a2": "#e69a5a", "bg": "#120c0a", "c": "#1c120e", "cb": "#4a2a1a", "nav": "#0a0605", "fx": "bars lava grad", "ac": "#d9733f", "bgi": "radial-gradient(ellipse 120% 60% at 50% 108%,#3d1a0e 0%,#1d0f0a 40%,transparent 72%)"},
"#6ee7b7":{"a2": "#a592e0", "bg": "#0b1020", "c": "rgba(14,20,36,.9)", "cb": "#33496b", "nav": "#0b1020", "fx": "bars aurora grad", "ac": "#7fcfb2"},
"#f59e0b":{"a2": "#fcd34d", "bg": "#130c03", "c": "#1f1507", "cb": "#3a2a0c", "nav": "#0a0602", "fx": ""},
"#f9a8d4":{"a2": "#f472b6", "bg": "#170c13", "c": "#22121c", "cb": "#3d2233", "nav": "#0d0609", "fx": ""},
"#7dd3fc":{"a2": "#bae6fd", "bg": "#08161f", "c": "#0f2230", "cb": "#23506b", "nav": "#040c14", "fx": ""},
"#b4693a":{"a2": "#e0975c", "bg": "#120a06", "c": "#1d110a", "cb": "#3a2416", "nav": "#090402", "fx": "bars"},
"#9f1239":{"a2": "#e11d48", "bg": "#14060a", "c": "#210a10", "cb": "#4a1322", "nav": "#0a0305", "fx": "glow bars"},
"#2563eb":{"ac": "#2563eb", "a2": "#1d4ed8", "bg": "#f3f6fb", "bgi": "none", "c": "#ffffff", "cb": "#d7e0ee", "nav": "#ffffff", "fx": "", "lt": 1}
};
var _at3=applyTh;applyTh=function(){var m={'#f97316':'#f59e0b','#ec4899':'#f9a8d4','#06b6d4':'#7dd3fc','#6366f1':'#b4693a','#10b981':'#9f1239'};if(m[S.th]){S.th=m[S.th];sv()}_at3()};
function thSp(h){return THM[h]||{a2:h,bg:'#0e1116',c:'#161b24',cb:'#232a36',nav:'#07070d',fx:''}}

(function(){var s=document.createElement('style');s.textContent=`html h1{transform:none!important;font-style:italic;-webkit-font-smoothing:antialiased;text-rendering:geometricPrecision}html{min-height:100%}html body{min-height:calc(100vh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px))}html .btn.r{background:linear-gradient(135deg,var(--r),var(--r2,var(--r)))!important}html .tabs{background:var(--tnav,#07070d)}html::before{content:'';position:fixed;inset:0;z-index:-1;pointer-events:none;background:var(--tbgi,none)}html::after{content:'';position:fixed;top:0;left:0;right:0;height:env(safe-area-inset-top,0px);z-index:6;pointer-events:none;background:color-mix(in srgb,var(--tbg,#0e1116) 98%,transparent)}html.fx-bars .pb div{background:linear-gradient(90deg,var(--r),var(--r2,var(--r)))}html.fx-glow .btn.r{box-shadow:0 0 16px -3px var(--r)!important}html.fx-glow .card{box-shadow:0 0 22px -12px var(--r)}html.fx-frost .card{-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}html.fx-metal .card{box-shadow:inset 0 1px 0 rgba(255,255,255,.07)}@keyframes pls{0%,100%{box-shadow:0 0 8px -3px var(--r)}50%{box-shadow:0 0 22px 0 var(--r)}}html.fx-pulse .btn.r{animation:pls 3s ease-in-out infinite}@keyframes lav{0%,100%{opacity:.7;transform:scale(1)}50%{opacity:1;transform:scale(1.05)}}html.fx-lava::before{animation:lav 6s ease-in-out infinite;transform-origin:50% 100%}@keyframes aur{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}html.fx-aurora::before{background:linear-gradient(120deg,#080418,#04201b,#0f0824,#041f1a);background-size:300% 300%;animation:aur 22s ease infinite}@media (prefers-reduced-motion:reduce){html[class*=fx-] *,html[class*=fx-]::before{animation:none!important}}
.swr{clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,16px 100%,0 calc(100% - 16px)) !important}
`;document.head.appendChild(s)})();
var _at2=applyTh;applyTh=function(){if(S.th=='#f5c542'){S.th='#ff4d1a';sv()}_at2();var h=thSp(S.th||'#e2e8f0'),r=document.documentElement,st=r.style;st.setProperty('--r2',h.a2);st.setProperty('--tbg',h.bg);st.setProperty('--tbgi',h.bgi||'none');st.setProperty('--tc',h.c);st.setProperty('--tcb',h.cb);st.setProperty('--tnav',h.nav);if((S.th||'#e2e8f0')=='#ef4444')st.removeProperty('--c2');else st.setProperty('--c2','color-mix(in srgb,'+h.cb+' 70%,'+h.c+')');Array.prototype.slice.call(r.classList).forEach(function(c){if(c.indexOf('fx-')==0)r.classList.remove(c)});(h.fx||'').split(' ').forEach(function(f){if(f)r.classList.add('fx-'+f)})};

function bkDue(){var n=(S.hist||[]).length;if(n<3)return false;var D=864e5,now=Date.now();if(S.bkS&&now-S.bkS<7*D)return false;if(S.bk)return now-S.bk>30*D;var f=S.hist[0]&&S.hist[0].t0;return !f||now-f>14*D||n>=10}
function bkCard(){if(!bkDue())return '';var m=S.bk?'Dernière sauvegarde il y a '+Math.floor((Date.now()-S.bk)/864e5)+' jours.':'Tu n’as pas encore sauvegardé tes données.';return `<div class="card" style="border:2px solid var(--ol,#3a4150);padding:12px"><b>Pense à sauvegarder</b><br><small>${m} 5 secondes pour ne rien perdre.</small><div style="display:flex;gap:8px;margin-top:8px"><button class="btn" style="margin:0" onclick="expD()">Sauvegarder</button><button class="btn" style="margin:0;background:transparent" onclick="S.bkS=Date.now();sv();R()">Plus tard</button></div></div>`}
var _expD=expD;expD=function(){S.bk=Date.now();sv();_expD()};

(function(){for(var i=0;i<SHOP.length;i++)if(SHOP[i][0]=='g1')SHOP[i][3]='Sauve ta série et tes PM si tu rates une semaine'})();
function wlCard(){try{qInit();if(!S.hist.length||restAct()||(S.q.gel||0)>0)return '';var wk=wkey(Date.now());if(S.hist.some(function(h){return wkey(h.t0)==wk}))return '';if((new Date().getDay()+6)%7<3)return '';var r=rk(),l=Math.max(0,Math.min([15,25,40][Math.min(2,S.q.ew-1)],r.pm));if(!l)return '';return `<div class="card" style="border:2px solid var(--ol,#3a4150);padding:12px"><b>Une séance avant dimanche</b><br><small>Aucune séance cette semaine : une seule suffit pour garder tes ${l} PM.</small><button class="btn" style="margin:8px 0 0" onclick="T('train')">Aller à l’entraînement</button></div>`}catch(e){return ''}}

var bhAll=false;
var BHM=['La fonte refroidit… et se refond déjà.','Il panse ses plaies au fond de sa caverne.','La pierre se reforme, éclat par éclat.','Ses os se rassemblent dans le noir.','Il ronge son frein au cœur du labyrinthe.','Il aiguise ses crocs dans la fumée.','Il attend la prochaine pleine lune.','Deux nouvelles têtes ont déjà repoussé.','Il rôde dans les profondeurs, patient.','Ses braises couvent sous la cendre.','Il guérit sur son sommet, plus furieux.','Le roi mort n’a jamais dit son dernier mot.','Ses pièces se réassemblent dans l’atelier.','Elle reviendra te chercher.','Le vide a encore faim.','Les flammes se rallument en silence.'];
function bhRet(i,n){return (((i-(n%BX.length))%BX.length)+BX.length)%BX.length}
function bhTeaser(n){var L=BX.length,nx=(n+1)%L,lap=Math.floor((n+1)/L)>=1,cur=n%L,cyc=cur==L-1;
 var sil=`<div style="width:64px;flex:none;position:relative;filter:brightness(.2) blur(1.5px)">${cBossPortrait(n+1,64)}</div>`;
 var t=cyc?`<small style="color:#f97316">Le tour est bouclé</small><h3 style="margin:2px 0">${esc(BX[nx][1])} est bientôt de retour…</h3><small class="m">Il t’attend après ${esc(BX[cur][1])}, en version <b>Rage</b> cette fois. Prépare-toi.</small>`
  :`<small style="color:#f97316">Dans l’ombre</small><h3 style="margin:2px 0">???</h3><small class="m">Quelque chose s’éveille derrière ${esc(BX[cur][1])}. Il se montrera dès que celui-ci sera tombé.</small>`;
 return `<div class="card" style="border-style:dashed;border-color:#f9731688"><div style="display:flex;align-items:center;gap:12px">${sil}<div style="flex:1">${t}</div></div></div>`}
function bossHist(){try{var d=cI(),n=(S.q&&S.q.bk)||0,L=BX.length;
 var ids=[];for(var i=0;i<L;i++)if(d.bk[i]&&d.bk[i].k>0)ids.push(i);
 ids.sort(function(a,b){return (d.bk[b].t||0)-(d.bk[a].t||0)});
 var head=`<div style="display:flex;justify-content:space-between;align-items:baseline"><h3>Tableau de chasse</h3><small>${ids.length}/${L} boss</small></div>`;
 var body;
 if(!ids.length)body=`<small class="m" style="display:block;margin-top:6px">Aucun boss vaincu pour l’instant. Chaque séance l’affaiblit : le premier t’attend ! 💪</small>`;
 else{var show=bhAll?ids:ids.slice(0,3);
  body=show.map(function(i){var r=d.bk[i],rt=bhRet(i,n),back=rt==0?'Il est de retour : c’est le boss actuel !':rt==1?'il revient juste après le boss actuel':'retour dans '+rt+' boss';
   return `<div style="display:flex;gap:10px;align-items:center;padding:8px 0;border-top:1px solid var(--c2)"><div style="width:46px;flex:none">${cBossPortrait(i,46)}</div><div style="flex:1;min-width:0"><b style="font-size:15px">${esc(BX[i][1])}</b>${r.g?' <span title="Version Rage vaincue" style="color:#f5c542">★</span>':''}<br><small class="m">Vaincu${r.k>1?' '+r.k+' fois':''}${r.t?' · '+new Date(r.t).toLocaleDateString('fr-FR',{day:'numeric',month:'short'}):''}</small><br><small style="font-style:italic;color:#f97316">${esc(BHM[i]||'')}</small><br><small style="font-style:italic;color:#f97316;opacity:.75">↻ ${back}</small></div></div>`}).join('');
  if(ids.length>3)body+=`<button class="btn" style="margin:8px 0 0;padding:9px;font-size:14px" onclick="bhAll=!bhAll;R()">${bhAll?'Réduire':(ids.length-3>1?'Voir les '+(ids.length-3)+' autres':'Voir 1 autre')}</button>`}
 return bhTeaser(n)+`<div class="card">${head}${body}</div>`}catch(e){return ''}}


function gPrev(it){const t=it[1];return t=='frame'?`<div style='display:flex;justify-content:center;margin:8px 0'>${avt(it[5],54)}</div>`:t=='theme'?`<div style='width:40px;height:40px;border-radius:50%;background:${it[5]};margin:8px auto'></div>`:t=='badge'?`<div style='font-size:38px;margin:6px 0'>${it[5]}</div>`:`<div style='margin:10px 0 4px;display:block'><span class='chip p' style='display:inline-block;margin:0'>${esc(it[5])}</span></div>`}

function xpNow(){return Math.round(S.hist.reduce(function(a,h){return a+vol(h.exos)/100+20},0)+(S.q.done||0)*10+(S.q.bk||0)*50)}


var MGC=[['#e5e7eb','#ffffff',4.4],['#7dd3fc','#e0f4ff',3.8],['#c084fc','#f3e8ff',3.3],['#fcd34d','#fff7d6',2.8]];
function mgSpark(x,y,s,d,col){return '<g transform="translate('+x+' '+y+')"><g opacity="0"><path d="M0,-6 L1.4,-1.4 L6,0 L1.4,1.4 L0,6 L-1.4,1.4 L-6,0 L-1.4,-1.4Z" fill="'+col+'" transform="scale('+s+')"/><animate attributeName="opacity" values="0;1;0;0" keyTimes="0;.18;.4;1" dur="2.6s" begin="'+d+'s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="rotate" from="0" to="90" dur="2.6s" begin="'+d+'s" repeatCount="indefinite"/></g></g>'}


function cClean(){try{if(!window.CDOK)return;var d=cI();Object.keys(d.own).forEach(function(k){if(k[0]!='b'&&!CD.some(function(x){return x[0]==k}))delete d.own[k]});if(d.fav&&d.fav[0]!='b'&&!CD.some(function(x){return x[0]==d.fav}))d.fav=null;if(!(cT=='bos'||cIds(cT).length))cT='bos'}catch(e){}}
var _csy=cSync;cSync=function(){cClean();return _csy()};

(function(){var s=document.createElement('style');s.textContent=`
.gcv{position:fixed;inset:0;z-index:99999;background:radial-gradient(circle at 50% 42%,#1b2133,#05060a 75%);display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;transition:background .6s}
.gcv.dim{background:radial-gradient(circle at 50% 42%,#0c0f19,#000 70%)}
.gcv.leg{animation:gcShk .12s linear infinite}
@keyframes gcShk{0%{transform:translate(0,0)}25%{transform:translate(-2px,1px)}50%{transform:translate(2px,-1px)}75%{transform:translate(-1px,-2px)}100%{transform:translate(0,0)}}
.gcs{position:absolute;top:14px;right:14px;z-index:5;background:#ffffff18;color:#fff;border:0;border-radius:18px;padding:8px 14px;font-size:14px}
.gcc{position:relative;width:216px;aspect-ratio:200/280;perspective:1000px;animation:gcDrop .55s cubic-bezier(.2,1.3,.4,1) both}
.gcc.m{width:64px;animation:gcDrop .5s cubic-bezier(.2,1.2,.4,1) both}
@keyframes gcDrop{0%{transform:translateY(-120vh) rotate(-8deg);opacity:0}100%{transform:none;opacity:1}}
.gcn{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .6s cubic-bezier(.3,.8,.3,1)}
.gcc.f .gcn{transform:rotateY(180deg)}
.gcf,.gcb{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:12px;overflow:hidden}
.gcf{transform:rotateY(180deg)}
.gcb{background:linear-gradient(145deg,#1e2538,#0b0e18);border:2px solid #fbbf2488;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 30px #000}
.gcb:before{content:'';position:absolute;inset:6px;border:1px solid #fbbf2455;border-radius:8px}
.gcb b{font-size:64px;color:#fbbf24;opacity:.85;font-family:Georgia,serif}
.gcc.m .gcb b{font-size:26px}
.gcc:before{content:'';position:absolute;inset:-30%;border-radius:50%;background:radial-gradient(circle,var(--c,#fff) 0%,transparent 62%);opacity:0;transform:scale(.4);pointer-events:none}
.gcc.sus:before{animation:gcHalo var(--d,1.2s) ease-in forwards}
@keyframes gcHalo{0%{opacity:0;transform:scale(.4)}70%{opacity:.85;transform:scale(1.05)}100%{opacity:1;transform:scale(1.35)}}
.gcc.sus .gcn{animation:gcTr .09s linear infinite}
@keyframes gcTr{0%{transform:translateX(0) rotate(0)}25%{transform:translateX(-2px) rotate(-1deg)}75%{transform:translateX(2px) rotate(1deg)}100%{transform:translateX(0)}}
.gcc.f.sus .gcn{animation:none}
.gcc.f .gcf{box-shadow:0 0 28px 4px var(--c)}
.gcc.big{transform:scale(1.18);z-index:3;transition:transform .4s}
.gcl{position:absolute;left:0;right:0;text-align:center;font-weight:700;font-size:22px;opacity:0;transition:opacity .5s,transform .5s;transform:translateY(8px);bottom:16%}
.gcl.on{opacity:1;transform:none}
.gcff{position:absolute;inset:0;pointer-events:none;opacity:0;background:#fff}
.gcff.go{animation:gcFl .7s ease-out}
@keyframes gcFl{0%{opacity:.95}100%{opacity:0}}
.gcz{position:absolute;inset:0;pointer-events:none;opacity:0}
.gcv.leg .gcz{animation:gcZ .35s steps(1) infinite}
@keyframes gcZ{0%{opacity:0}20%{opacity:.9}35%{opacity:0}60%{opacity:.7}75%{opacity:0}100%{opacity:0}}
.gcg{display:grid;grid-template-columns:repeat(5,64px);gap:10px 8px;justify-content:center}
.gcc.fan{position:absolute;left:50%;top:46%;width:200px;margin:-140px 0 0 -100px;animation:none;transform-origin:50% 130%;transition:transform .55s cubic-bezier(.25,.9,.3,1),opacity .45s,filter .4s}
.gch{position:absolute;left:0;right:0;bottom:5%;text-align:center;font-size:12px;color:#fff;opacity:.45;pointer-events:none}
.gcnw{position:absolute;top:-4px;left:-4px;z-index:2;background:#22c55e;color:#04170a;font-size:9px;font-weight:800;padding:2px 5px;border-radius:8px}
.gcok{margin-top:22px;padding:14px 34px;border:0;border-radius:14px;background:#ef4444;color:#fff;font-size:17px;font-weight:700;opacity:0;transition:opacity .4s;pointer-events:none}
.gcok.on{opacity:1;pointer-events:auto}

.swr{clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,16px 100%,0 calc(100% - 16px)) !important}
`;document.head.appendChild(s)})();
var _gSh0=gShow;
gShow=function(res){
var RN=['Commune','Rare !','Épique !','✨ LÉGENDAIRE ✨'],D=[600,1000,1700,2600],one=res.length==1,done=false,ready=false,ov=document.createElement('div');ov.className='gcv';
var hi=Math.max.apply(null,res.map(function(r){return r.r})),srt=res.map(function(r,i){return [r,i]}).sort(function(a,b){return b[0].r-a[0].r||b[0].lv-a[0].lv||a[1]-b[1]}).map(function(x){return x[0]});
var zig='';for(var i=0;i<4;i++){var x=40+i*110,p='',y=0;while(y<900){p+=(x+(Math.random()*70-35))+','+y+' ';y+=60+Math.random()*40}zig+='<polyline points="'+p+'" fill="none" stroke="#fde68a" stroke-width="'+(2+Math.random()*3)+'" opacity=".9"/>'}
ov.innerHTML='<button class="gcs">Passer ⏭</button><svg class="gcz" viewBox="0 0 400 900" preserveAspectRatio="none" style="width:100%;height:100%;mix-blend-mode:screen">'+zig+'</svg><div class="gcff"></div>';
function finish(fd){if(done)return;done=true;if(fd){ov.style.transition='opacity .45s ease';ov.style.pointerEvents='none';_gSh0(srt);requestAnimationFrame(function(){ov.style.opacity='0'});setTimeout(function(){ov.remove()},500)}else{ov.remove();_gSh0(srt)}}
ov.querySelector('.gcs').onclick=function(e){e.stopPropagation();finish(false)};ov.onclick=function(){if(ready)finish(true);else if(wk)wk()};
var wk=null;function wait(ms){return new Promise(function(r){var t=setTimeout(function(){wk=null;r()},ms);wk=function(){clearTimeout(t);wk=null;r()}})}
function alive(){return !done&&ov.isConnected}
function flash(c){var f=ov.querySelector('.gcff');f.style.background=c||'#fff';f.classList.remove('go');void f.offsetWidth;f.classList.add('go')}
function mk(r,m){var el=document.createElement('div');el.className='gcc'+(m?' m':'');el.style.setProperty('--c',GC[r.r]);el.innerHTML='<div class="gcn"><div class="gcb"><b>?</b></div><div class="gcf">'+cSvg(r.id,{lv:r.lv})+(m&&r.st=='new'?'<span class="gcnw">NEW</span>':'')+'</div></div>';return el}
async function premIntro(){var v='A',leg=hi>=3,T=(leg?3000:2200),h='',i;
for(i=0;i<26;i++){var an=Math.random()*6.283,rd=190+Math.random()*130;h+='<i class="sp" style="--x:'+Math.round(Math.cos(an)*rd)+'px;--y:'+Math.round(Math.sin(an)*rd)+'px;--dl:'+Math.round(Math.random()*T*.45)+'ms"></i>'}
var box=document.createElement('div');box.className='pmi pm'+v+(leg?' leg':'');box.style.setProperty('--T',T+'ms');box.style.setProperty('--sd',Math.round(T*.82)+'ms');
box.innerHTML='<div class="bg"></div><svg class="rg" viewBox="0 0 300 300">'+pmRing()+'</svg><svg class="rg r2" viewBox="0 0 300 300">'+pmRing2()+'</svg><svg class="rg r3" viewBox="0 0 300 300"><circle cx="150" cy="150" r="140" fill="none" stroke="#fde68a" stroke-width="3" stroke-dasharray="2 14"/></svg><div class="co"></div>'+h;
ov.insertBefore(box,ov.querySelector('.gcff'));
await wait(T*.78);if(!alive())return;
if(leg)box.classList.add('shk');
flash('#fde68a');await wait(T*.22+(leg?300:100));if(!alive())return;box.remove()}
function okBtn(w){ready=true;setTimeout(function(){finish(true)},w)}
document.body.appendChild(ov);
(async function(){try{
if(res.some(function(x){return x.r==3})){await premIntro();if(!alive())return}
if(one){var r=res[0],c=mk(r,false);ov.appendChild(c);await wait(650);if(!alive())return;
if(r.r>=2)ov.classList.add('dim');
c.style.setProperty('--d',D[r.r]+'ms');c.classList.add('sus');if(r.r>=3)ov.classList.add('leg');await wait(D[r.r]);if(!alive())return;
c.classList.add('f');flash(r.r>=3?'#fde68a':r.r==2?'#e9d5ff':r.r==1?'#bfe6ff':'#fff');ov.classList.remove('leg');await wait(700);if(!alive())return;
okBtn(1900)}
else{
var ord=res.map(function(r,i){return i}).sort(function(a,b){return res[a].r-res[b].r||a-b}),n=ord.length,els=ord.map(function(i){var e=mk(res[i],false);e.classList.add('fan');e.style.opacity='0';e.style.transform='translateY(70px) scale(.8)';ov.appendChild(e);return e});
var hn=document.createElement('div');hn.className='gch';hn.textContent='Touche pour accélérer';ov.appendChild(hn);
function setFan(a,sp){els.forEach(function(e,p){var d=p-a,ad=Math.abs(d);e.style.zIndex=60-ad;if(!sp){e.style.transform='scale(.86)';e.style.opacity='1';e.style.filter='none';return}
var sc=d==0?1.04:Math.max(.6,.88-ad*.05);e.style.transform='translateX('+(d*58)+'px) translateY('+(ad*ad*3+(d==0?0:12))+'px) rotate('+(d*6.5)+'deg) scale('+sc+')';e.style.opacity=ad>4?'0':'1';e.style.filter=d==0?'none':'brightness(.7)'})}
await wait(50);setFan(0,false);await wait(500);if(!alive())return;setFan(0,true);await wait(600);if(!alive())return;
for(var k=0;k<n;k++){var e=els[k],r=res[ord[k]],last=k==n-1;if(!alive())return;
setFan(k,true);await wait(k==0?120:320);if(!alive())return;
if(last||r.r>=2){e.style.setProperty('--d',(last?D[r.r]:600)+'ms');e.classList.add('sus');if(last&&r.r>=2)ov.classList.add('dim');if(last&&r.r>=3)ov.classList.add('leg');await wait(last?D[r.r]:600);if(!alive())return}
e.classList.add('f');if(r.r>=2||last)flash(r.r>=3?'#fde68a':r.r==2?'#e9d5ff':'#fff');ov.classList.remove('leg');await wait(last?800:r.r>=2?700:r.r==1?450:320)}
if(!alive())return;hn.remove();okBtn(1900)}
}catch(e){finish(false)}})();
};

var calM=0,calD=null;
function calHTML(){
var now=new Date(),t0=new Date(now.getFullYear(),now.getMonth()+calM,1),y=t0.getFullYear(),m=t0.getMonth(),dim=new Date(y,m+1,0).getDate(),off=(t0.getDay()+6)%7,by={},today=new Date();today.setHours(0,0,0,0);var tt=today.getTime();
S.hist.forEach(function(h){var d=new Date(h.t0);d.setHours(0,0,0,0);(by[d.getTime()]=by[d.getTime()]||[]).push(h)});
if(calD==null)calD=tt;
var fz=(S.q&&S.q.fz)||{},cells='',nm=0,vm=0;
for(var i=0;i<off;i++)cells+='<div></div>';
for(var d=1;d<=dim;d++){var dt=new Date(y,m,d);dt.setHours(0,0,0,0);var ts=dt.getTime(),L=by[ts]||[],fr=!L.length&&ts<=tt&&fz[wkey(ts)],sel=ts==calD,fut=ts>tt;
if(L.length){nm+=L.length;L.forEach(function(h){vm+=vol(h.exos)})}
var st='height:32px;border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:13px;line-height:1;cursor:pointer;';
st+=L.length?'background:var(--r);color:var(--rt,#fff);font-weight:800;':fr?'background:#1b2a3d;color:#9cc7f0;':'background:var(--cal);color:var(--calt);';
if(fut)st+='opacity:.4;';
st+=sel?'outline:2px solid #fff;outline-offset:1px;':ts==tt?'box-shadow:inset 0 0 0 2px #ffffff66;':'';
cells+='<div style="'+st+'" onclick="calPick('+ts+')">'+d+(L.length>1?'<small style="font-size:9px">×'+L.length+'</small>':fr?'<small style="font-size:9px">❄️</small>':'')+'</div>'}
var mn=t0.toLocaleDateString('fr-FR',{month:'long',year:'numeric'});mn=mn[0].toUpperCase()+mn.slice(1);
var sl=by[calD]||[],dl=new Date(calD).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});dl=dl[0].toUpperCase()+dl.slice(1);
var det='<div style="margin-top:12px"><b>'+dl+'</b></div>'+(sl.length?sl.map(function(h){return '<div class="card" onclick="hDet(\''+h.id+'\')" style="margin:6px 0;padding:10px 12px"><div style="display:flex;justify-content:space-between"><b>'+esc(h.name)+'</b><span class="m">›</span></div><small>'+Math.round((h.dur||0)/60)+' min · '+Math.round(vol(h.exos)).toLocaleString('fr-FR')+' kg · '+nsets(h.exos)+' séries</small></div>'}).join(''):'<small class="m" style="display:block;margin-top:4px">'+(calD>tt?'Jour à venir.':fz[wkey(calD)]?'❄️ Jour de repos : ta série est protégée.':'Pas de séance ce jour-là.')+'</small>');
var nb='padding:2px 12px;font-size:16px;background:#1d2230;border:0;border-radius:10px;color:var(--t,#fff)';
return '<div style="display:flex;justify-content:space-between;align-items:center;margin:0 0 6px"><button style="'+nb+'" onclick="calGo(-1)">‹</button><b style="font-size:16px">'+mn+'</b><button style="'+nb+'" onclick="calGo(1)">›</button></div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;text-align:center;font-size:11px;color:#8b94a3;margin-bottom:5px">'+['L','M','M','J','V','S','D'].map(function(x){return '<span>'+x+'</span>'}).join('')+'</div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px">'+cells+'</div><small style="display:block;margin-top:8px">'+nm+' séance'+(nm>1?'s':'')+' ce mois-ci · '+Math.round(vm).toLocaleString('fr-FR')+' kg · ❄️ = semaine protégée</small>'+det}
function calUpd(){var e=$('#calW');if(e)e.innerHTML=calHTML()}
function calGo(k){calM+=k;calUpd()}
function calPick(ts){var n=new Date(),d=new Date(ts);calM=(d.getFullYear()-n.getFullYear())*12+d.getMonth()-n.getMonth();calD=ts;calUpd()}
var _pS0=pStats;pStats=function(){var h=_pS0(),a=h.indexOf("<div class='card'><h3>Calendrier</h3>");if(a<0)return h;var e='</small></div>',b=h.indexOf(e,a)+e.length;return h.slice(0,a)+"<details class='card' "+(dtO.cal?'open':'')+" ontoggle='dtO.cal=this.open'><summary class='dsum'><span>Calendrier</span><small>"+calSum()+"</small></summary><div id='calW'>"+calHTML()+"</div></details>"+h.slice(b)};

var dtO={};
function calSum(){var n=new Date(),a=new Date(n.getFullYear(),n.getMonth(),1).getTime(),c=S.hist.filter(function(h){return h.t0>=a}).length;return c+' séance'+(c>1?'s':'')+' ce mois-ci'}
(function(){var st=document.createElement('style');st.textContent=".dsum{cursor:pointer;display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-weight:700;font-size:18px;list-style:none}.dsum::-webkit-details-marker{display:none}.dsum small{margin-left:auto;font-weight:400;color:#8b94a3;font-size:13px}.dsum:after{content:'▸';color:#8b94a3}details[open]>.dsum:after{content:'▾'}details[open]>.dsum{margin-bottom:10px}";document.head.appendChild(st)})();

CK.cir=['🎪','Cirque des ténèbres'];CS.cir={n:'Cirque des ténèbres',st:400,tr:1,it:['g34']};
var CIX=[["cr1", "Jongleur de flammes", "Feu", 0, 50, 3, 3, "Il jongle avec des torches enflammées pour hypnotiser la foule."], ["cr2", "Clown des brumes", "Illusion", 0, 45, 2, 4, "Son rire résonne dans la brume bien avant qu'on ne le voie."], ["cr3", "Funambule aux yeux vides", "Ombre", 0, 40, 4, 2, "Il avance sur un fil invisible, le regard vide, sans jamais tomber."], ["cr4", "Dompteur d'ombres", "Ombre", 1, 85, 5, 5, "Son fouet de lumière dompte les ombres qui rôdent sous le chapiteau."], ["cr5", "Illusionniste aux mille masques", "Illusion", 1, 75, 4, 6, "Chaque masque cache un visage différent, et aucun n'est le sien."], ["cr7", "Madame Minuit", "Temps", 2, 130, 7, 8, "Quand l'horloge sonne minuit, le spectacle commence et personne ne peut partir."], ["cr8", "Le Directeur écarlate", "Chaos", 2, 140, 8, 7, "Maître du chapiteau, il signe chaque contrat avec de l'encre rouge."], ["cr9", "La Grande Bête du chapiteau", "Force", 3, 210, 10, 9, "Elle dort sous la piste. Quand elle rugit, le chapiteau tremble."]];
CIX.forEach(function(x){CD.push([x[0],'cir',x[1],x[3],x[5],x[6],x[7],{img:'cards/cir'+String(+x[0].replace(/\D/g,'')).padStart(2,'0')+'.jpg',cir:1,pv:x[4],ty:x[2]}])});
var CTY={Feu:['🔥','#ff7a2e'],Illusion:['🎭','#d08bff'],Ombre:['🌑','#8b9cff'],Force:['💪','#ff4d4d'],Temps:['⏳','#ffd23a'],Chaos:['🌀','#ff3b7a'],Mort:['💀','#9be3a0'],Poison:['🧪','#7ddc5a'],Givre:['❄️','#7fd4ff'],Sang:['🩸','#ff5a6e'],Drone:['🛸','#7fe0ff'],Virus:['🦠','#8cff6a'],Cyber:['🤖','#6ab8ff'],Plasma:['⚡','#5ad0ff'],Néon:['💡','#ff5ad8'],Mécha:['🦾','#ffb347'],Eau:['💧','#4cc3ff'],Vent:['🍃','#9ef0c8'],Terre:['🪨','#c8a36a'],Foudre:['⚡','#ffe14d'],Lumière:['☀️','#ffe9a0'],Volonté:['🔥','#ff9a4d'],Cardio:['🏃','#5ae0a0'],Discipline:['🧘','#c0a8ff'],Rage:['😤','#ff5a5a']};
function cirWrap(t,n){var w=t.split(' '),l=[],c='';w.forEach(function(x){if((c+' '+x).trim().length>n&&c){l.push(c);c=x}else c=(c+' '+x).trim()});if(c)l.push(c);return l.slice(0,3)}
var _csC=cSvg;cSvg=function(id,o){o=o||{};var c=cGet(id);if(!c||!c.o||!c.o.cir)return _csC(id,o);
var u='cc'+Math.floor(Math.random()*1e9),lv=o.lv||1,L=!!o.lock,cap=(typeof CAPS!='undefined'&&CAPS[c.r])||4,r=c.r,m=MGC[r]||MGC[0],rc=['#aab2c0','#3b9dff','#b45cff','#ffc83a'][r],ty=CTY[c.o.ty]||CTY.Force,s='',nm=L?'???':c.n,fs=Math.max(8.5,Math.min(17,172/(nm.length*.66)));
var rn=CRN[r].toUpperCase(),rw=14+rn.length*5.4,tn=c.o.ty.toUpperCase(),tw=28+tn.length*5.3;
s+='<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" style="width:100%;display:block"><defs><clipPath id="'+u+'"><rect width="200" height="280" rx="12"/></clipPath>'
+'<linearGradient id="'+u+'f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0b12" stop-opacity="0"/><stop offset="1" stop-color="#0b0b12"/></linearGradient>'
+'<radialGradient id="'+u+'v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>'
+'<linearGradient id="'+u+'u" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="'+rc+'"/><stop offset="1" stop-color="'+rc+'" stop-opacity="0"/></linearGradient>'
+'<linearGradient id="'+u+'w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="'+m[0]+'" stop-opacity="0"/><stop offset=".42" stop-color="'+m[1]+'" stop-opacity=".55"/><stop offset=".5" stop-color="#fff" stop-opacity="1"/><stop offset=".58" stop-color="'+m[1]+'" stop-opacity=".55"/><stop offset="1" stop-color="'+m[0]+'" stop-opacity="0"/></linearGradient>'
+'<linearGradient id="'+u+'h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7ab8"/><stop offset=".3" stop-color="#ffd36e"/><stop offset=".55" stop-color="#7affc0"/><stop offset=".8" stop-color="#7ab8ff"/><stop offset="1" stop-color="#d27aff"/></linearGradient></defs>'
+'<g clip-path="url(#'+u+')"><rect width="200" height="280" fill="#0b0b12"/>'
+'<image href="'+c.o.img+'" x="0" y="0" width="200" height="172" preserveAspectRatio="xMidYMid slice"/>'
+'<rect width="200" height="172" fill="url(#'+u+'v)"/><rect y="118" width="200" height="56" fill="url(#'+u+'f)"/>';
if(L)s+='<rect width="200" height="174" fill="#06060c" opacity=".62"/><text x="100" y="108" font-size="60" text-anchor="middle" fill="#fff" opacity=".6" font-weight="700">?</text>';
s+='<rect x="8" y="8" width="'+rw+'" height="14" rx="7" fill="'+rc+'"/><text x="'+(8+rw/2)+'" y="18" font-size="7" text-anchor="middle" font-weight="900" fill="#000" letter-spacing=".8">'+rn+'</text>';
if(!L)s+='<rect x="8" y="26" width="'+tw+'" height="14" rx="7" fill="#0b0b12" fill-opacity=".7"/><rect x="8" y="26" width="'+tw+'" height="14" rx="7" fill="'+ty[1]+'" fill-opacity=".18" stroke="'+ty[1]+'" stroke-width="1"/><polygon points="18,29.4 21.8,33.4 18,37.4 14.2,33.4" fill="'+ty[1]+'"/><text x="27" y="36" font-size="7" font-weight="900" fill="'+ty[1]+'" letter-spacing=".6">'+tn+'</text>';
s+='<g transform="translate(10 193) skewX(-6)"><text font-size="'+fs+'" fill="'+(L?'#6b7280':'#fff')+'" stroke="#000" stroke-width="3.2" stroke-linejoin="round" paint-order="stroke" style="font-family:Bangers,Impact,\'Arial Black\',sans-serif;letter-spacing:.7px">'+esc(nm.toUpperCase())+'</text></g>'
+'<rect x="10" y="198" width="90" height="2.5" rx="1.2" fill="url(#'+u+'u)"/>';
[['PV',c.o.pv,10],['FOR',c.f,72],['END',c.en,134]].forEach(function(x){s+='<rect x="'+x[2]+'" y="206" width="56" height="28" rx="7" fill="#15151f" stroke="#fff" stroke-opacity=".13"/><text x="'+(x[2]+28)+'" y="215" font-size="6.5" text-anchor="middle" font-weight="800" fill="#9ca3af" letter-spacing=".7">'+({PV:'♥ ',FOR:'⚔ ',END:'🛡 '})[x[0]]+x[0]+'</text><text x="'+(x[2]+28)+'" y="229" font-size="14" text-anchor="middle" font-weight="900" fill="'+(L?'#6b7280':rc)+'">'+(L?'?':x[1])+'</text>'});
if(!L)cirWrap(c.t,46).forEach(function(l,i){s+='<text x="100" y="'+(247+i*9)+'" font-size="6.8" font-style="italic" text-anchor="middle" fill="#aab0bd">'+esc(l)+'</text>'});
if(!L){
s+='<polygon points="46,0 82,0 28,280 -8,280" fill="#fff" opacity=".05"/>'
+'<rect x="-70" y="0" width="34" height="300" fill="url(#'+u+'w)" style="mix-blend-mode:plus-lighter" transform="skewX(-18)"><animate attributeName="x" from="-80" to="280" dur="'+m[2]+'s" repeatCount="indefinite"/></rect>';
if(r>=2)s+='<rect x="-70" y="0" width="14" height="300" fill="url(#'+u+'w)" style="mix-blend-mode:plus-lighter" transform="skewX(-18)" opacity=".8"><animate attributeName="x" from="-80" to="280" dur="'+m[2]+'s" begin="'+(m[2]*.22)+'s" repeatCount="indefinite"/></rect>';
if(r>=3){s+='<rect width="200" height="280" fill="url(#'+u+'h)" style="mix-blend-mode:overlay" opacity=".5"><animate attributeName="opacity" values=".12;.55;.12" dur="4s" repeatCount="indefinite"/></rect>'+mgSpark(34,50,.9,0,'#fff7d6')+mgSpark(168,70,1.1,.7,'#fff')+mgSpark(24,150,.8,1.4,'#fde68a')+mgSpark(176,160,.9,.35,'#fff7d6')+mgSpark(100,30,.7,1.9,'#fff')}
else if(r==2)s+=mgSpark(40,60,.7,0,'#f3e8ff')+mgSpark(164,130,.8,1.2,'#e9d5ff');
else if(r==1)s+=mgSpark(166,56,.6,.5,'#e0f4ff');
s+='<rect x="60" y="154" width="80" height="14" rx="7" fill="#000c"/><text x="100" y="164.5" text-anchor="middle" font-size="10.5" fill="#fbbf24">'+'★'.repeat(lv)+'☆'.repeat(Math.max(0,cap-lv))+'</text>'}
s+='</g><rect x="1.5" y="1.5" width="197" height="277" rx="11.5" fill="none" stroke="'+rc+'" stroke-opacity=".22" stroke-width="5"/><rect x="1.5" y="1.5" width="197" height="277" rx="11.5" fill="none" stroke="'+rc+'" stroke-width="2.4"/>';
if(r>=1&&!L)s+='<rect x="1.5" y="1.5" width="197" height="277" rx="11.5" fill="none" stroke="#fff" stroke-width="1.4" opacity=".2"><animate attributeName="opacity" values=".1;'+(r>=3?'.9':r==2?'.7':'.45')+';.1" dur="'+(r>=3?2.2:3)+'s" repeatCount="indefinite"/></rect>';
return s+'</svg>'};

(function(){var s=document.createElement('style');s.textContent='html.fx-grad{--m:#aab4c4}html.fx-aurora{--m:#c0c9d8;--t:#ffffff}html.fx-aurora h1,html.fx-aurora h2,html.fx-aurora h3,html.fx-aurora .card b{text-shadow:0 1px 6px rgba(0,0,0,.65)}html.fx-aurora .card{border-color:#3a5088}html.fx-aurora .card small,html.fx-aurora small{color:#c0c9d8}html.fx-aurora .tabs{background:#050816}';document.head.appendChild(s)})();

CK.roy=['🏰','Royaume des ombres'];CS.roy={n:'Royaume des ombres',st:400,tr:1,it:['g27']};
var ROX=[["ro1", "Gobelin pilleur de tombes", "Ombre", 0, 45, 3, 2, "Il fouille les tombes des rois morts pour voler leurs trésors."], ["ro2", "Garde squelette", "Mort", 0, 50, 2, 4, "Il monte la garde depuis mille ans sans jamais dormir."], ["ro3", "Sorcière des marais", "Poison", 0, 40, 4, 2, "Ses potions soignent… ou font disparaître ceux qui les boivent."], ["ro4", "Chevalier de la lune noire", "Ombre", 1, 90, 5, 6, "Son serment le lie à un royaume que plus personne ne se rappelle."], ["ro5", "Archère elfe maudite", "Givre", 1, 80, 6, 4, "Sa flèche de glace ne rate jamais, même dans la nuit sans lune."], ["ro7", "Nécromancien du trône d'os", "Mort", 2, 135, 8, 7, "Assis sur son trône, il commande aux morts qui ne dorment jamais."], ["ro8", "Reine vampire écarlate", "Sang", 2, 130, 7, 8, "Elle règne sur la nuit, et chaque étoile lui doit un peu de sang."], ["ro9", "Dragon des cendres éternelles", "Feu", 3, 215, 10, 9, "Il dort sur un tas d'or, et ses rêves font brûler des royaumes."]];
ROX.forEach(function(x){CD.push([x[0],'roy',x[1],x[3],x[5],x[6],x[7],{img:'cards/ro'+String(+x[0].replace(/\D/g,'')).padStart(2,'0')+'.jpg',cir:1,pv:x[4],ty:x[2]}])});

CK.neo=['🌃','Néon 2099'];CS.neo={n:'Néon 2099',st:400,tr:1,it:['g28']};
var NEX=[["ne1", "Livreur de drones", "Drone", 0, 45, 3, 3, "Il traverse la ville en dix minutes, quoi qu'il arrive."], ["ne2", "Hackeuse des ruelles", "Virus", 0, 40, 4, 2, "Elle ouvre n'importe quelle porte avec trois lignes de code."], ["ne3", "Garde de la mégacorp", "Cyber", 0, 50, 3, 4, "Il protège les tours de verre et ne pose jamais de questions."], ["ne4", "Samouraï néon", "Plasma", 1, 90, 6, 5, "Sa lame de plasma tranche l'acier comme l'eau."], ["ne6", "Pilote de moto fantôme", "Néon", 1, 85, 6, 4, "On ne voit que la traînée de lumière de sa moto."], ["ne7", "Reine du réseau", "Virus", 2, 130, 7, 8, "Elle voit tout ce qui passe par le réseau, et n'oublie rien."], ["ne8", "Tigre mécha de combat", "Mécha", 2, 140, 8, 7, "Une machine de guerre à l'instinct de prédateur."], ["ne9", "L'IA souveraine", "Néon", 3, 210, 9, 10, "Elle dirige la ville, et la ville ne s'en est pas rendu compte."]];
NEX.forEach(function(x){CD.push([x[0],'neo',x[1],x[3],x[5],x[6],x[7],{img:'cards/ne'+String(+x[0].replace(/\D/g,'')).padStart(2,'0')+'.jpg',cir:1,pv:x[4],ty:x[2]}])});

CK.gar=['🌪️','Gardiens des éléments'];CS.gar={n:'Gardiens des éléments',st:400,tr:1,it:['g21']};
var GAX=[["ge1", "Gardien des braises", "Feu", 0, 50, 3, 3, "Il garde le dernier volcan allumé, un brasier à la fois."], ["ge2", "Prêtresse des marées", "Eau", 0, 45, 2, 4, "Elle lit l'avenir dans les vagues, et les vagues lui répondent."], ["ge3", "Chasseur des vents", "Vent", 0, 42, 4, 2, "Il suit les tempêtes à la trace, un arc de bois à l'épaule."], ["ge5", "Loup de foudre", "Foudre", 1, 80, 6, 4, "Il court entre deux éclairs et n'est jamais au même endroit."], ["ge6", "Moine de l'aube", "Lumière", 1, 85, 5, 5, "Sa prière allume le soleil, chaque matin, avant tout le monde."], ["ge7", "Phénix de cendres", "Feu", 2, 135, 8, 7, "Il meurt chaque soir et renaît chaque matin, plus fort."], ["ge8", "Léviathan des marées", "Eau", 2, 140, 7, 8, "Il commande aux marées, et les marées lui obéissent."], ["ge10", "Dragon des tempêtes", "Vent", 3, 215, 9, 10, "Chaque coup d'aile lève une tempête qui efface tout."]];
GAX.forEach(function(x){CD.push([x[0],'gar',x[1],x[3],x[5],x[6],x[7],{img:'cards/ge'+String(+x[0].replace(/\D/g,'')).padStart(2,'0')+'.jpg',cir:1,pv:x[4],ty:x[2]}])});

CK.tit=['🏛️','Titans de la fonte'];CS.tit={n:'Titans de la fonte',st:400,tr:1,it:['g29']};CKO=['bos','cir','roy','neo','gar','tit'];
var TFX=[["tf1", "Golem de ferraille", "Force", 0, 50, 3, 4, "Assemblé de plaques de fonte, il avance sans jamais se poser de questions."], ["tf2", "Spectre de l'armure", "Ombre", 0, 42, 3, 3, "Il garde une forge abandonnée depuis des siècles, sans jamais baisser sa garde."], ["tf3", "Gargouille de fonte", "Discipline", 0, 45, 4, 3, "Immobile sous l'orage, elle attend le moment de fondre sur sa proie."], ["tf5", "Minotaure des disques", "Rage", 1, 100, 6, 5, "Dans son antre, il soulève des disques que personne d'autre ne peut bouger."], ["tf6", "Samouraï de fer", "Discipline", 1, 80, 5, 6, "Son armure est forgée dans la fonte, et il n'a jamais reculé d'un pas."], ["tf7", "Hydre aux mille répétitions", "Cardio", 2, 130, 8, 7, "Tranche une tête, dix autres repartent : elle ne s'arrête jamais."], ["tf8", "Phénix de magnésie", "Volonté", 2, 120, 7, 8, "Chaque fois qu'il tombe, il renaît dans un nuage de poudre blanche."], ["tf10", "Le Dieu de la fonte", "Force", 3, 230, 9, 10, "Dans sa forge divine, chaque coup de marteau fait trembler le monde."]];
TFX.forEach(function(x){CD.push([x[0],'tit',x[1],x[3],x[5],x[6],x[7],{img:'cards/tf'+String(+x[0].replace(/\D/g,'')).padStart(2,'0')+'.jpg',cir:1,pv:x[4],ty:x[2]}])});

BX.length=0;[['🦗','Mante des ruines','La Mante des ruines se replie dans les colonnes brisées. Elle reviendra, reste sur tes gardes.','« Je vous ai vus entrer. Je n’ai pas besoin de vous suivre. »'],['🧌','Troll des cavernes','Le Troll des cavernes s’écroule dans un grondement. Il reviendra, reste sur tes gardes.','« Ma grotte. Mes os. Mes règles. »'],['🦂','Scorpion des dunes','Le Scorpion des dunes s’enfouit dans le sable. Il reviendra, reste sur tes gardes.','« Le désert garde tout. Même les noms. »'],['🕷️','Arachné des forêts mortes','Arachné remonte dans sa toile, blessée. Elle reviendra, reste sur tes gardes.','« Chaque fil que tu touches me dit où tu es. »'],['🐺','Gardien chacal des tombes','Le Gardien chacal retourne à son tombeau. Il reviendra, reste sur tes gardes.','« Ceux qui pillent mes tombes rejoignent mes tombes. »'],['👹','Oni écarlate','L’Oni écarlate se dissout dans la fumée… Il reviendra, reste sur tes gardes.','« Brûlez votre village. Je m’occupe du reste. »'],['🦊','Kitsune à neuf queues','La Kitsune s’évanouit entre les torii. Elle reviendra, reste sur tes gardes.','« Chaque queue est une vie. Tu veux voir combien il m’en reste ? »'],['🪱','Ver des sables','Le Ver des sables plonge dans les dunes. Il reviendra, reste sur tes gardes.','« Sous vos pieds, depuis toujours. »'],['🦣','Mammouth des glaces','Le Mammouth des glaces s’éloigne dans la tempête. Il reviendra, reste sur tes gardes.','« Le dégel n’est jamais venu. »'],['🦑','Kraken des abysses','Le Kraken des abysses replonge dans l’océan. Il reviendra, reste sur tes gardes.','« La mer vous rend toujours. Pas entiers. »'],['🌳','Ancêtre de la forêt noire','L’Ancêtre de la forêt noire s’immobilise, racines dans la terre. Il reviendra, reste sur tes gardes.','« J’étais là avant vos villes. Je serai là après. »'],['🐢','Tortue-volcan','La Tortue-volcan s’enfonce dans la mer fumante. Elle reviendra, reste sur tes gardes.','« Je marche depuis mille ans. Je n’ai pas fini. »'],['🦖','Kaiju des tempêtes','Le Kaiju des tempêtes retourne dans l’orage. Il reviendra, reste sur tes gardes.','« La ville est trop petite pour nous deux. »'],['🦅','Seigneur des corbeaux','Le Seigneur des corbeaux se disperse en mille ailes. Il reviendra, reste sur tes gardes.','« Chaque plume est un témoin. Chaque témoin a faim. »'],['🌌','Dévoreur d’étoiles','Le Dévoreur d’étoiles se replie dans le vide. Il reviendra, reste sur tes gardes.','« Votre soleil est un amuse-gueule. »'],['🐲','Béhémoth du dernier jour','Le Béhémoth du dernier jour sombre dans la braise. Il reviendra, reste sur tes gardes.','« Le dernier jour a un nom. C’est le mien. »']].forEach(function(x){BX.push(x)});
BCOL.length=0;['#84cc16','#9ca3af','#f59e0b','#a3e635','#fbbf24','#dc2626','#60a5fa','#d6a15a','#7dd3fc','#2dd4bf','#4ade80','#ef4444','#facc15','#9ca3af','#c084fc','#ff3d2e'].forEach(function(x){BCOL.push(x)});
function bImg(i){i=i%BX.length;return 'cards/bs'+(i<9?'0':'')+(i+1)+'.jpg'}
var _csB=cSvg;cSvg=function(id,o){o=o||{};if(!/^b\d+$/.test(id))return _csB(id,o);
var c=cGet(id),i=c.i,u='bo'+Math.floor(Math.random()*1e9),L=!!o.lock,G=!!o.gold,rc=G?'#fbbf24':'#ff1f3d',rc2=G?'#92400e':'#5a0010',RL=G&&o.n!=null?Math.floor(o.n/BX.length)+1:0,RT=RL>1?'RAGE x'+RL:'RAGE',nm=L?'???':c.n.toUpperCase()+(G?' · '+RT:''),fs=Math.max(14,Math.min(32,318/(nm.length*.78))),sk=Math.ceil((i+1)/4),hp=bHP(o.n!=null?o.n:i),rw=Math.round(40*hp/25000),q=BX[i][3]||'',s='';
var P=function(a){return 'M'+a[0]+','+(a[1]+a[4])+' L'+(a[0]+a[4])+','+a[1]+' L'+(a[2]-a[5])+','+a[1]+' L'+a[2]+','+(a[1]+a[5])+' L'+a[2]+','+(a[3]-a[4])+' L'+(a[2]-a[4])+','+a[3]+' L'+(a[0]+a[5])+','+a[3]+' L'+a[0]+','+(a[3]-a[5])+'Z'};
s+='<svg viewBox="0 0 360 390" xmlns="http://www.w3.org/2000/svg" style="width:100%;display:block"><defs><clipPath id="'+u+'c"><path d="'+P([3,3,357,387,12,20])+'"/></clipPath>'
+'<linearGradient id="'+u+'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+rc+'"/><stop offset=".4" stop-color="'+rc2+'"/><stop offset=".6" stop-color="'+rc+'"/><stop offset="1" stop-color="'+rc2+'"/></linearGradient>'
+'<linearGradient id="'+u+'f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset=".72" stop-color="#0a0508" stop-opacity="0"/><stop offset="1" stop-color="#0a0508" stop-opacity=".92"/></linearGradient>'
+'<radialGradient id="'+u+'v" cx=".5" cy=".5" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="'+rc2+'" stop-opacity=".85"/></radialGradient></defs>'
+'<path d="'+P([0,0,360,390,14,22])+'" fill="url(#'+u+'b)"/><g clip-path="url(#'+u+'c)"><rect width="360" height="390" fill="#0a0508"/>'
+'<image href="'+bImg(i)+'" x="0" y="-8" width="360" height="360" preserveAspectRatio="xMidYMid slice"/>'
+'<rect width="360" height="296" fill="url(#'+u+'f)"/><rect width="360" height="296" fill="url(#'+u+'v)">'+(L?'':'<animate attributeName="opacity" values=".6;1;.6" dur="2.2s" repeatCount="indefinite"/>')+'</rect>';
if(L)s+='<rect width="360" height="296" fill="#06060c" opacity=".94"/><text x="180" y="180" font-size="90" text-anchor="middle" fill="#fff" opacity=".55" font-weight="700">?</text>';
s+='<g transform="translate(16 14) skewX(-8)"><rect width="'+(L?96:118)+'" height="20" fill="#000" fill-opacity=".72" stroke="'+rc+'" stroke-width="1.4" rx="3"/><text x="'+(L?48:59)+'" y="14" font-size="10.5" font-weight="900" text-anchor="middle" fill="'+(G?'#fde68a':'#ff7a8d')+'" letter-spacing="1">'+(L?'MENACE '+'●'.repeat(sk):'●'.repeat(sk)+' MENACE')+'</text></g>'
+'<g transform="translate('+(G&&RL>1?242:262)+' 14) skewX(-8)"><rect width="'+(G?(RL>1?84:64):54)+'" height="20" fill="'+rc+'"/><text x="'+(G?(RL>1?42:32):27)+'" y="14" font-size="10.5" font-weight="900" text-anchor="middle" fill="'+(G?'#2a1500':'#fff')+'" letter-spacing="3">'+(G?RT:'BOSS')+'</text></g>';
var nmS='font-family:Bangers,Impact,\'Arial Black\',sans-serif;letter-spacing:2px;font-size:'+fs+'px;font-weight:400';
s+='<g transform="translate(180 288) skewX(-6)" text-anchor="middle" style="'+nmS+'">';
if(!L)s+='<text fill="#00e5ff" x="2" opacity=".85">'+esc(nm)+'<animate attributeName="x" values="2;2;2;-6;5;2;2" keyTimes="0;.9;.93;.94;.96;.97;1" dur="3.4s" repeatCount="indefinite"/></text><text fill="#fff" x="-2" opacity=".85">'+esc(nm)+'<animate attributeName="x" values="-2;-2;-2;6;-5;-2;-2" keyTimes="0;.9;.93;.94;.96;.97;1" dur="3.4s" repeatCount="indefinite"/></text>';
s+='<text fill="'+(L?'#6b7280':G?'#fcd34d':'#ff2a47')+'" stroke="#000" stroke-width="5" stroke-linejoin="round" paint-order="stroke">'+esc(nm)+'</text></g>';
s+='<rect x="0" y="298" width="360" height="92" fill="#0a0508" opacity=".82"/>';
s+='<g transform="translate(18 306) skewX(-10)"><rect width="324" height="22" fill="#1a0a0e" stroke="'+rc+'" stroke-width="1.6"/><rect x="2" y="2" width="'+(L?0:Math.round(320*(o.hpc!=null?Math.max(0,Math.min(1,o.hpc/hp)):1)))+'" height="18" fill="'+rc+'" opacity=".9"/><rect x="2" y="2" width="'+(L?0:Math.round(320*(o.hpc!=null?Math.max(0,Math.min(1,o.hpc/hp)):1)))+'" height="18" fill="url(#'+u+'v)" opacity=".35"/></g>'
+'<text x="180" y="321" font-size="11.5" font-weight="900" text-anchor="middle" fill="#fff" letter-spacing="2" style="paint-order:stroke" stroke="#000" stroke-width="2.5">PV '+(L?'? ? ?':(o.hpc!=null?o.hpc.toLocaleString('fr-FR')+' / ':'')+hp.toLocaleString('fr-FR'))+'</text>';
s+='<rect x="18" y="336" width="324" height="22" rx="3" fill="#14090d" stroke="#4a1520"/><text x="28" y="350.5" font-size="8.5" font-weight="900" fill="'+(G?'#fcd34d':'#ff6a80')+'" letter-spacing="1.6">RÉCOMPENSE</text>'+(L?'<text x="332" y="351" font-size="11.5" font-weight="800" text-anchor="end" fill="#e5e7eb">???</text>':((i+1)%4==0?'<image href="cur/key.webp" x="315" y="339" width="16" height="16"/><text x="312" y="351" font-size="11.5" font-weight="800" text-anchor="end" fill="#e5e7eb">·</text><image href="cur/star.webp" x="294" y="338" width="17" height="17"/><text x="292" y="351" font-size="11.5" font-weight="800" text-anchor="end" fill="#e5e7eb">+'+rw+'</text>':'<image href="cur/star.webp" x="314" y="338" width="17" height="17"/><text x="312" y="351" font-size="11.5" font-weight="800" text-anchor="end" fill="#e5e7eb">+'+rw+'</text>'))+'';
if(!L)s+='<text x="180" y="379" font-size="13.5" font-style="italic" text-anchor="middle" fill="#d6bcc4">'+esc(q)+'</text>';
else s+='<text x="180" y="379" font-size="12.5" font-style="italic" text-anchor="middle" fill="#6b7280">À débloquer en vainquant ce boss</text>';
s+='</g><path d="'+P([0,0,360,390,14,22])+'" fill="none" stroke="'+rc+'" stroke-opacity=".5" stroke-width="2"/>';
if(!L)s+='<path d="'+P([3,3,357,387,12,20])+'" fill="none" stroke="'+rc+'" stroke-width="2"><animate attributeName="stroke-opacity" values=".25;1;.25" dur="2.2s" repeatCount="indefinite"/></path>';
return s+'</svg>'};
function cBossPortrait(n,sz){var i=n%BX.length,gd=n>=BX.length;return '<div style="width:'+sz+'px;height:'+(sz*186/180)+'px;border-radius:10px;overflow:hidden;border:2px solid '+(gd?'#fbbf24':'#ff1f3d')+';box-sizing:border-box;background:#0a0508"><img src="'+bImg(i)+'" alt="" style="width:100%;height:100%;object-fit:cover;display:block"></div>'}
var _csB2=cSvg;cSvg=function(id,o){o=o||{};if(!o.mini||!/^b\d+$/.test(id))return _csB2(id,o);
var c=cGet(id),i=c.i,u='bm'+Math.floor(Math.random()*1e9),L=!!o.lock,G=!!o.gold,rc=G?'#fbbf24':'#ff1f3d',rc2=G?'#92400e':'#5a0010',RL=0,RT='RAGE',nm=L?'???':c.n.toUpperCase(),sk=Math.ceil((i+1)/4),fs=Math.max(16,Math.min(38,300/(nm.length*.95))),s='';
var P=function(a){return 'M'+a[0]+','+(a[1]+a[4])+' L'+(a[0]+a[4])+','+a[1]+' L'+(a[2]-a[5])+','+a[1]+' L'+a[2]+','+(a[1]+a[5])+' L'+a[2]+','+(a[3]-a[4])+' L'+(a[2]-a[4])+','+a[3]+' L'+(a[0]+a[5])+','+a[3]+' L'+a[0]+','+(a[3]-a[5])+'Z'};
s+='<svg viewBox="0 0 360 360" xmlns="http://www.w3.org/2000/svg" style="width:100%;display:block"><defs><clipPath id="'+u+'c"><path d="'+P([4,4,356,356,16,26])+'"/></clipPath>'
+'<linearGradient id="'+u+'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+rc+'"/><stop offset=".4" stop-color="'+rc2+'"/><stop offset=".6" stop-color="'+rc+'"/><stop offset="1" stop-color="'+rc2+'"/></linearGradient>'
+'<linearGradient id="'+u+'f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset=".25" stop-color="#000" stop-opacity="0"/><stop offset=".62" stop-color="#0a0508" stop-opacity="0"/><stop offset="1" stop-color="#0a0508" stop-opacity=".95"/></linearGradient>'
+'<radialGradient id="'+u+'v" cx=".5" cy=".5" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="'+rc2+'" stop-opacity=".85"/></radialGradient></defs>'
+'<path d="'+P([0,0,360,360,18,30])+'" fill="url(#'+u+'b)"/><g clip-path="url(#'+u+'c)"><rect width="360" height="360" fill="#0a0508"/>'
+'<image href="'+bImg(i)+'" x="0" y="0" width="360" height="360" preserveAspectRatio="xMidYMid slice"/><rect width="360" height="360" fill="url(#'+u+'f)"/><rect width="360" height="360" fill="url(#'+u+'v)"/>';
if(L)s+='<rect width="360" height="360" fill="#06060c" opacity=".94"/><text x="180" y="215" font-size="130" text-anchor="middle" fill="#fff" opacity=".5" font-weight="700">?</text>';
s+='<g transform="translate(18 18) skewX(-8)"><rect width="'+(34+sk*22)+'" height="34" fill="#000" fill-opacity=".75" stroke="'+rc+'" stroke-width="2.4" rx="5"/><text x="'+((34+sk*22)/2)+'" y="25" font-size="20" font-weight="900" text-anchor="middle" fill="'+(G?'#fde68a':'#ff7a8d')+'">'+'●'.repeat(sk)+'</text></g>';
if(G)s+='<g transform="translate(18 62) skewX(-8)"><rect width="'+(RL>1?100:78)+'" height="26" fill="#fbbf24"/><text x="'+(RL>1?50:39)+'" y="19" font-size="15" font-weight="900" text-anchor="middle" fill="#2a1500" letter-spacing="2">'+RT+'</text></g>';
s+='<g transform="translate(180 336) skewX(-6)" text-anchor="middle" style="font-family:Bangers,Impact,\'Arial Black\',sans-serif;letter-spacing:2px;font-size:'+fs+'px;font-weight:400"><text fill="'+(L?'#6b7280':G?'#fcd34d':'#ff2a47')+'" stroke="#000" stroke-width="7" stroke-linejoin="round" paint-order="stroke">'+esc(nm)+'</text></g></g>'
+'<path d="'+P([0,0,360,360,18,30])+'" fill="none" stroke="'+rc+'" stroke-opacity=".5" stroke-width="3"/>';
if(!L)s+='<path d="'+P([4,4,356,356,16,26])+'" fill="none" stroke="'+rc+'" stroke-width="3"><animate attributeName="stroke-opacity" values=".25;1;.25" dur="2.2s" repeatCount="indefinite"/></path>';
return s+'</svg>'};

function bossCard(full){var k=qInit(),inf=bossInfo(k),n=inf.n,L=BX.length,i=n%L,rest=Math.max(0,inf.hp-inf.dmg),w=inf.W.bkw||0;
return `<div class='card' style='padding:10px;border-color:#ff1f3d'><div style='display:flex;justify-content:space-between;align-items:center;margin:0 4px 8px'><small style='color:var(--boss,#ff7a8d);font-weight:800;letter-spacing:1px'>BOSS N°${n+1}${n>=L?' · RAGE x'+(Math.floor(n/L)+1):''}</small>${w?`<span class='chip p'>${w} vaincu${w>1?'s':''} cette sem. ✓</span>`:''}</div><div style='max-width:300px;margin:0 auto'>${cSvg('b'+i,{n:n,gold:n>=L,hpc:rest})}</div>${w>=2?`<div style='margin-top:8px;color:#f97316;font-style:italic;font-size:14px'>⚔️ Quota de la semaine atteint (2/2). Le prochain boss t’attend lundi.</div>`:''}${full?`<details class='hlp' style='margin-top:10px'><summary><span>1 kg soulevé = 1 dégât · bonus avec tes quêtes et séances</span><i>?</i></summary><div>Dégâts : 1 kg soulevé = 1 dégât · séance +1 000 · quête validée +1 500 · surprise +2 000 · objectif de séances +1 000. Tant qu'un boss est debout, tes dégâts s'accumulent, même d'une semaine à l'autre. Le surplus passe au boss suivant, mais 2 boss max par semaine : une fois le quota atteint, les dégâts en trop sont perdus. +10 % de PV par boss vaincu, plafond +200 %. Victoire : +${Math.round(40*inf.hp/25000)*bo()} ⭐.</div></details>`:''}</div>`+(full?bossHist():'')};

BHM.length=0;['Elle guette déjà depuis les colonnes brisées.','Il panse ses plaies au fond de sa caverne.','Il s’enfouit sous le sable, patient.','Elle répare sa toile, fil par fil.','Il retourne veiller sur ses tombes.','Il aiguise ses crocs dans la fumée.','Ses neuf queues se rallument dans la nuit.','Il creuse sous les dunes, tout près.','Le blizzard efface déjà ses traces.','Il rôde dans les profondeurs, patient.','Ses racines s’enfoncent un peu plus.','Elle marche toujours, lentement, vers toi.','L’orage gronde encore au loin.','Mille ailes se rassemblent dans le noir.','Le vide a encore faim.','Le dernier jour approche en silence.'].forEach(function(x){BHM.push(x)});

(function(){var Q=["Ne bouge pas. Je tranche vite.", "Un pas de plus, et je t’écrase.", "Une piqûre, et le désert te garde.", "Tu es déjà dans ma toile.", "Ton nom sera gravé sur ma tombe.", "Cours. La chasse n’en sera que plus belle.", "Neuf queues, neuf vies. Et toi, combien ?", "Le sol tremble. C’est moi qui monte.", "Le froid ne pardonne pas. Moi non plus.", "La mer t’a déjà avalé. Je finis le travail.", "J’étais là avant tes villes. Je serai là après.", "Mille ans de marche, et tu es sur mon chemin.", "Ta ville ne sera bientôt qu’un souvenir.", "Chaque plume te regarde.", "Ton soleil n’est qu’une bouchée.", "Le dernier jour a un nom. Le mien."];Q.forEach(function(q,i){BX[i][3]='« '+q+' »'})})();

(function(){if(!('IntersectionObserver' in window)||!window.MutationObserver)return;
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var io=new IntersectionObserver(function(es){es.forEach(function(e){var s=e.target;try{if(e.isIntersecting&&!rm)s.unpauseAnimations();else s.pauseAnimations()}catch(_){}})},{rootMargin:'60px'});
function add(s){if(s.__io||!s.querySelector('animate'))return;s.__io=1;try{s.pauseAnimations()}catch(_){}io.observe(s)}
function scan(n){if(n.nodeType!==1)return;if(n.tagName==='svg')add(n);else if(n.querySelectorAll)n.querySelectorAll('svg').forEach(add)}
new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(scan)})}).observe(document.documentElement,{childList:true,subtree:true});
document.querySelectorAll('svg').forEach(add)})();



function shGo(t){shT=(t=='theme'||t=='title'||t=='frame')?'perso':t;R()}
function shHead(){var b=S.q.stars-(S.q.sp||0),T=[['gacha',bi('gacha'),'Gacha'],['cons',bi('cons'),'Bonus'],['perso',bi('perso'),'Perso']];return `<div style="padding:6px 0 8px;margin:-6px 0 8px"><div style="display:flex;justify-content:space-between;align-items:center"><h1 style="margin:0;font-size:30px">Boutique</h1><div style="text-align:right"><b onclick="plqOpen()" style="cursor:pointer;border-bottom:2px solid var(--r);padding-bottom:1px">⭐ ${b}</b> &nbsp; <b onclick="plqOpen('k')" style="cursor:pointer;border-bottom:2px solid var(--r);padding-bottom:1px">🗝️ ${tpts()}</b></div></div><div class="two" style="margin-top:8px">${T.map(function(t){return `<button class="btn ${shT==t[0]?'r':''}" style="margin:0;padding:8px 2px;font-size:13px" onclick="shGo('${t[0]}')">${t[1]}${t[2]}</button>`}).join('')}</div></div>`}
function shGrid(K,own,row){var o=row?'<div style="display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x proximity;scroll-padding-left:14px;margin:0 -14px;padding:2px 14px 8px;-webkit-overflow-scrolling:touch">':'<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">';SHOP.filter(function(s){return s[6]==K}).sort(function(a,b){return ((a[4]||0)+(a[5]||0)*100)-((b[4]||0)+(b[5]||0)*100)}).forEach(function(s){var has=K!='cons'&&(own[s[0]]||!(s[4]||s[5])),eq=K=='theme'?(S.th||'#e2e8f0')==s[7]:K=='title'?S.ti==s[7]:(S.fr||'')==s[7],pv=K=='frame'?`<div style="display:flex;justify-content:center;margin:8px 0">${avt(s[7],54)}</div>`:K=='theme'?`${thSw(s[7])}`:`<div style="font-size:30px;margin:6px 0">${s[1]}</div>`;
o+=`<div class="card" style="margin:0;text-align:center;padding:10px;${row?'flex:0 0 150px;scroll-snap-align:start':''}"><b style="font-size:14px">${s[2]}</b>${pv}${s[3]?`<small style="font-size:12px;display:block;min-height:30px">${s[3]}</small>`:''}${has?`<button class="btn ${eq?'g':''}" style="padding:8px;font-size:15px" onclick="equip('${s[0]}')">${eq?'Équipé':'Équiper'}</button>`:`<button class="btn r" style="padding:8px;font-size:15px" onclick="buy('${s[0]}')">${s[4]} ⭐${s[5]?' + '+s[5]+'🗝️':''}</button>`}</div>`});return o+'</div>'}
function pShopV3(){qInit();var own=S.q.own=S.q.own||{},o=shHead();if(shT=='cons')return o+`<div class="m" style="font-size:13px;margin-bottom:8px">❄️ Gels : ${S.q.gel||0} · ${bo()>1?'⚡ Boost actif':'aucun boost actif'}</div>`+shGrid('cons',own);
return o+[['theme','🎨 Thèmes'],['title','🏷️ Titres'],['frame','🖼️ Cadres']].map(function(k){return `<div style="display:flex;justify-content:space-between;align-items:baseline;margin:14px 0 8px"><h3 style="margin:0">${k[1]}</h3></div>`+shGrid(k[0],own,1)}).join('')+bdGrid()}
var BDP=250;
function bdGrid(){var g=gI(),L=GP.filter(function(i){return i[1]=='badge'&&XCL.indexOf(i[0])<0});return `<div style="display:flex;justify-content:space-between;align-items:baseline;margin:14px 0 8px"><h3 style="margin:0">${ci('badge',18)} Badges</h3></div><div style="display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x proximity;scroll-padding-left:14px;margin:0 -14px;padding:2px 14px 8px;-webkit-overflow-scrolling:touch">`+L.map(function(i){var has=g.own[i[0]],eq=S.bd==i[5];return `<div class="card" style="flex:0 0 140px;margin:0;text-align:center;padding:12px 8px;scroll-snap-align:start"><div style="font-size:40px;line-height:1;margin:6px 0 8px">${i[5]}</div><b style="display:block;font-size:13px;min-height:32px">${esc(i[3])}</b>${has?(eq?'<small>✓ équipé</small>':`<button class="btn" style="margin:6px 0 0;padding:8px" onclick="gEq(${i[0].slice(1)});R()">Équiper</button>`):`<button class="btn r" style="margin:6px 0 0;padding:8px" onclick="bdBuy('${i[0]}')">${BDP} ⭐</button>`}</div>`}).join('')+'</div>'}
function bdBuy(id){var g=gI(),i=GP.find(function(x){return x[0]==id});if(!i||g.own[id])return;if(plqB()<BDP){say('Il faut '+BDP+' ⭐');return}ask('Acheter le badge « '+i[3]+' » ?',function(){plqS(BDP,'Achat · badge '+i[3]);g.own[id]=Date.now();sv();R();setTimeout(function(){ask('Badge « '+i[3]+' » débloqué. L’équiper maintenant ?',function(){gEq(+id.slice(1));R()})},200)})}
function pShop(){qInit();return shT=='gacha'?shHead()+gachaBody():pShopV3()}
shT='gacha';
var _pQ=pQuest;pQuest=function(){var h=_pQ();var m=h.indexOf('<small>Nouvelles quêtes dans');if(m<0)return h;var e=h.indexOf('</small>',m)+8;return h.slice(0,e)+qList()};

var stP='w',stV='v';
function stGo(k,v){if(k=='p')stP=v;else stV=v;R()}
function stSeg(k,cur,L){return `<div class='two' style='margin:0 0 12px'>${L.map(function(x){return `<button class='btn ${cur==x[0]?'r':''}' style='margin:0;padding:8px 2px;font-size:14px' onclick='stGo("${k}","${x[0]}")'>${x[1]}</button>`}).join('')}</div>`}
function stBil(){
var now=Date.now(),k=wkey(now),d=new Date(),a0,b0;
if(stP=='w'){a0=k;b0=prevW(k)}else{a0=new Date(d.getFullYear(),d.getMonth(),1).getTime();b0=new Date(d.getFullYear(),d.getMonth()-1,1).getTime()}
var el=now-a0,A=S.hist.filter(function(h){return h.t0>=a0&&h.t0<=now}),B=S.hist.filter(function(h){return h.t0>=b0&&h.t0<b0+el});
var V=function(H){return H.reduce(function(x,h){return x+vol(h.exos)},0)},D=function(H){return H.reduce(function(x,h){return x+h.dur},0)};
var fm=function(s){var m=Math.round(s/60);return m>=120?Math.floor(m/60)+' h '+('0'+m%60).slice(-2):m+' min'};
var dl=function(x,y){var pc=y?(function(){var p=Math.round((x-y)/y*100);return `<small style="font-weight:700;color:${p>=0?'var(--g)':'#f59e0b'}">${p>=0?'▲':'▼'} ${Math.abs(p)} %</small>`})():'';return `<div style="min-height:18px">${pc}</div>`};
var tl=function(n,v,dd){return `<div style='background:var(--in);border-radius:12px;padding:12px 4px 8px;text-align:center'><div style='font-size:24px;font-weight:800;line-height:1.1'>${v}</div><small style='display:block;color:#8b94a3;margin:2px 0 4px'>${n}</small>${dd}</div>`};
var top=A.slice().sort(function(p,q){return vol(q.exos)-vol(p.exos)})[0];
return `<div class='card'><h3 style='margin-bottom:10px'>Bilan</h3>${stSeg('p',stP,[['w','Cette semaine'],['m','Ce mois-ci']])}<div style='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px'>${tl('Séances',A.length,dl(A.length,B.length))}${tl('Volume',Math.round(V(A)).toLocaleString('fr-FR')+'<span style="font-size:12px;font-weight:600"> kg</span>',dl(V(A),V(B)))}${tl('Temps',fm(D(A)),dl(D(A),D(B)))}</div>${top?`<small style='display:block;margin-top:4px'>★ Meilleure séance : ${esc(top.name)} (${Math.round(vol(top.exos)).toLocaleString('fr-FR')} kg)</small>`:''}</div>`}
function stProg(){
var k=wkey(Date.now()),body='';
if(stV=='v'){
var ks=[],kk=k;for(var i=0;i<6;i++){ks.unshift(kk);kk=prevW(kk)}
var vs=ks.map(function(x){return S.hist.filter(function(h){return wkey(h.t0)==x}).reduce(function(a,h){return a+vol(h.exos)},0)}),mx=Math.max.apply(null,vs.concat([1])),fv=function(v){return Math.round(v).toLocaleString('fr-FR')};
var ns=ks.map(function(x){return S.hist.filter(function(h){return wkey(h.t0)==x}).length});
window.WVD=vs.map(function(v,i){return(i==5?'Cette semaine':'Semaine du '+new Date(ks[i]).toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit'}))+' : '+fv(v)+' kg · '+ns[i]+' séance'+(ns[i]>1?'s':'')});
body=`<svg viewBox="0 0 300 98" style="width:100%">${vs.map(function(v,i){return `<g onclick="wvTap(${i})" style="cursor:pointer"><rect x="${i*50+2}" y="0" width="46" height="98" fill="transparent"/><rect x="${i*50+8}" y="${72-v/mx*58}" width="34" height="${Math.max(2,v/mx*58)}" rx="5" fill="${i==5?'var(--r)':'#3a4150'}"/><text x="${i*50+25}" y="${Math.max(9,72-v/mx*58-3)}" font-size="9" font-weight="700" style="fill:${i==5?'var(--r)':'var(--m)'}" text-anchor="middle">${fv(v)}</text><text x="${i*50+25}" y="88" font-size="9" fill="#8b94a3" text-anchor="middle">${i==5?'Cette sem.':new Date(ks[i]).toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit'})}</text></g>`}).join('')}</svg><div id="wvI" style="font-weight:700;margin-top:4px">${WVD[5]}</div><small>Touche une barre pour voir le détail d’une semaine.</small>`;
}else{
var ids=[];S.hist.forEach(function(h){h.exos.forEach(function(e){if(!LIB[e.i].c&&e.sets.some(function(s){return+s.kg>0})&&ids.indexOf(e.i)<0)ids.push(e.i)})});
if(ids.indexOf(sxE)<0)sxE=ids.length?ids[0]:-1;
var cv='<small>Fais des séances avec des charges pour voir ta courbe.</small>';
if(sxE>=0){
var pts=S.hist.filter(function(h){return Date.now()-h.t0<sxR*864e5}).map(function(h){var e=h.exos.find(function(x){return x.i==sxE});return e?{t:h.t0,v:Math.max.apply(null,[0].concat(e.sets.filter(function(s){return s.d}).map(function(s){return+s.kg||0})))}:null}).filter(function(p){return p&&p.v>0});
if(pts.length>1){var mn=Math.min.apply(null,pts.map(function(p){return p.v}))-2,mxx=Math.max.apply(null,pts.map(function(p){return p.v}))+2,t0=pts[0].t,t1=pts[pts.length-1].t,X=function(p){return 10+(p.t-t0)/((t1-t0)||1)*280},Y=function(p){return 90-(p.v-mn)/(mxx-mn)*80};
cv=`<svg viewBox='0 0 300 110' style='width:100%'><polyline fill='none' stroke='var(--r)' stroke-width='2.5' points='${pts.map(function(p){return X(p)+','+Y(p)}).join(' ')}'/>${pts.map(function(p){return `<circle cx='${X(p)}' cy='${Y(p)}' r='3.5' fill='#fff'/>`}).join('')}</svg><b>${Math.min.apply(null,pts.map(function(p){return p.v}))} kg → ${pts[pts.length-1].v} kg</b>`}
else cv='<small>Il faut au moins 2 séances avec cet exercice sur la période.</small>'}
body=(ids.length?`<select style='width:100%;background:var(--in);color:var(--t);border:2px solid #3a4150;border-radius:8px;padding:10px;font-size:16px;margin-bottom:8px' onchange='sxE=+this.value;R()'>${ids.map(function(i){return `<option value='${i}' ${i==sxE?'selected':''}>${esc(LIB[i].n)}</option>`}).join('')}</select><div style='display:flex;gap:6px;margin-bottom:8px'>${[[90,'3 mois'],[180,'6 mois'],[365,'12 mois']].map(function(r){return `<button class='btn ${sxR==r[0]?'r':''}' style='margin:0;flex:1;padding:6px 4px;font-size:14px' onclick='sxR=${r[0]};R()'>${r[1]}</button>`}).join('')}</div>`:'')+cv}
return `<div class='card'><h3 style='margin-bottom:10px'>Progression</h3>${stSeg('v',stV,[['v','Volume'],['e','Par exercice']])}${body}</div>`}
var VC={m:'y',o:0};
function vcDay(){var by={};S.hist.forEach(function(h){var d=new Date(h.t0);d.setHours(0,0,0,0);var k=d.getTime(),b=by[k]=by[k]||{v:0,n:0};b.v+=vol(h.exos);b.n++});return by}
function vcSum(by,a,b){var v=0,n=0;for(var t in by){t=+t;if(t>=a&&t<b){v+=by[t].v;n+=by[t].n}}return {v:v,n:n}}
function vcRange(m,o){var n=new Date();n.setHours(0,0,0,0);if(m=='w'){var a=new Date(wkey(Date.now()));a.setHours(0,0,0,0);a.setDate(a.getDate()+7*o);var b=new Date(a);b.setDate(b.getDate()+7);return [a,b]}
if(m=='m'){var a=new Date(n.getFullYear(),n.getMonth()+o,1);return [a,new Date(a.getFullYear(),a.getMonth()+1,1)]}
var a=new Date(n.getFullYear()+o,0,1);return [a,new Date(a.getFullYear()+1,0,1)]}
function perTitle(m,a,b){var MO=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];if(m=='w'){var z=new Date(b-864e5);return a.getDate()+' '+MO[a.getMonth()]+' – '+z.getDate()+' '+MO[z.getMonth()]}if(m=='m')return a.toLocaleDateString('fr-FR',{month:'long',year:'numeric'});return 'janv. – déc. '+a.getFullYear()}
function perHdr(st,tt,go,nav){var nb='width:38px;height:38px;border-radius:50%;border:0;background:var(--c2);color:var(--t);font-size:20px;margin:0;padding:0';return `<div class="two" style="margin-bottom:12px">${[['w','Semaine'],['m','Mois'],['y','Année']].map(function(x){return `<button class="btn ${st.m==x[0]?'r':''}" style="margin:0;padding:9px 2px;font-size:13px" onclick="${go}('${x[0]}')">${x[1]}</button>`}).join('')}</div><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px"><button style="${nb}" onclick="${nav}(-1)">‹</button><b style="text-transform:none">${tt}</b><button style="${nb};${st.o>=0?'opacity:.3':''}" onclick="${nav}(1)">›</button></div>`}
var MS={m:'w',o:0};
function muHTML(){var r=vcRange(MS.m,MS.o),a=r[0].getTime(),b=r[1].getTime(),H=S.hist.filter(function(h){return h.t0>=a&&h.t0<b}),cc=cnt(H.flatMap(function(h){return h.exos})),L=Object.entries(cc[0]).sort(function(x,y){return y[1]-x[1]}),mx=L.length?L[0][1]:1,tot=L.reduce(function(s,x){return s+x[1]},0);
return perHdr(MS,perTitle(MS.m,r[0],r[1]),'muGo','muNav')+body(cc[0],cc[1])+`<small style="display:block;text-align:center;margin:4px 0 10px">Chiffre = séries de travail (muscle principal) · ${H.length} séance${H.length>1?'s':''}</small>`+(L.length?L.map(function(x){return `<div style="display:flex;align-items:center;gap:10px;margin:7px 0"><span style="width:96px;flex:none;font-size:13px">${ML[x[0]]}</span><div style="flex:1;height:8px;border-radius:4px;background:var(--c2);overflow:hidden"><div style="height:100%;width:${x[1]/mx*100}%;background:var(--r)"></div></div><b style="width:64px;text-align:right;font-size:13px">${x[1]} série${x[1]>1?'s':''}</b></div>`}).join(''):'<small style="display:block;text-align:center">Aucune série sur cette période.</small>')}
function muRe(){var e=document.getElementById('muW');if(e)e.innerHTML=muHTML()}
function muGo(m){MS.m=m;MS.o=0;muRe()}
function muNav(d){if(MS.o+d>0)return;MS.o+=d;muRe()}
function swGo(i){var e=document.getElementById('swp');if(e)e.scrollTo({left:i*e.clientWidth,behavior:'smooth'})}
function swOn(e){var i=Math.round(e.scrollLeft/e.clientWidth);dtO.sw=i;document.querySelectorAll('#swt b').forEach(function(b,k){b.style.color=k==i?'var(--t)':'var(--m)';b.style.borderBottomColor=k==i?'var(--r)':'transparent'})}
function vcHTML(){var m=VC.m,o=VC.o,by=vcDay(),r=vcRange(m,o),a=r[0],b=r[1],now=Date.now(),P=[],MO=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'],tt;
var pt=function(s,e,l,t){P.push({l:l,t:t,v:s>now?null:vcSum(by,s,e).v})};
if(m=='w'){['L','M','M','J','V','S','D'].forEach(function(l,i){var s=new Date(a);s.setDate(s.getDate()+i);var e=new Date(s);e.setDate(e.getDate()+1);pt(s.getTime(),e.getTime(),l,s.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}))});}
else if(m=='m'){var s=new Date(a);s.setDate(1-((a.getDay()+6)%7));for(var k=1;s<b;k++){var e=new Date(s);e.setDate(e.getDate()+7);pt(Math.max(s.getTime(),a.getTime()),Math.min(e.getTime(),b.getTime()),'S'+k,'Semaine du '+(s<a?a:s).toLocaleDateString('fr-FR',{day:'numeric',month:'long'}));s=e}}
else{for(var i=0;i<12;i++)pt(new Date(a.getFullYear(),i,1).getTime(),new Date(a.getFullYear(),i+1,1).getTime(),'jfmamjjasond'[i],MO[i]+' '+a.getFullYear())}
tt=perTitle(m,a,b);
var cur=vcSum(by,a.getTime(),b.getTime()),pr=vcRange(m,o-1),pe=o==0?pr[0].getTime()+(now-a.getTime()):pr[1].getTime(),pv=vcSum(by,pr[0].getTime(),Math.min(pe,pr[1].getTime())).v,dl=pv?Math.round((cur.v-pv)/pv*100):null;
var mx=Math.max(1,...P.map(function(p){return p.v||0})),st=(function(r){var e=Math.pow(10,Math.floor(Math.log10(r))),f=r/e;return (f<=1?1:f<=2?2:f<=5?5:10)*e})(mx/4),top=st*4,x0=40,x1=312,y0=14,y1=150,g='';
var fk=function(v){return v>=1000?(v/1000).toLocaleString('fr-FR',{maximumFractionDigits:1})+' t':Math.round(v)+' kg'};
for(var q=0;q<=4;q++){var yy=y1-(y1-y0)*q/4,lv=top*q/4;g+=`<line x1="${x0}" x2="${x1}" y1="${yy}" y2="${yy}" style="stroke:var(--grid)" stroke-dasharray="4 5"/><text x="${x0-6}" y="${yy+4}" font-size="10" style="fill:var(--m)" text-anchor="end">${lv>=1000?(lv/1000).toLocaleString('fr-FR')+'t':lv}</text>`}
var X=function(i){return x0+12+(x1-x0-24)*i/Math.max(1,P.length-1)},Y=function(v){return y1-(y1-y0)*v/top},L=-1;P.forEach(function(p,i){if(p.v!=null)L=i});
var d1='',d2='';P.forEach(function(p,i){if(p.v==null)return;var s=X(i).toFixed(1)+' '+Y(p.v).toFixed(1);if(o==0&&i==L&&d1){var pp=P[i-1];d2='M'+X(i-1).toFixed(1)+' '+Y(pp.v).toFixed(1)+'L'+s}else d1+=(d1?'L':'M')+s});
g+=`<path d="${d1}" fill="none" style="stroke:var(--r)" stroke-width="2.5" stroke-linejoin="round"/>`+(d2?`<path d="${d2}" fill="none" style="stroke:var(--r)" stroke-width="2.5" stroke-dasharray="5 5"/>`:'');
window.VCP=P;P.forEach(function(p,i){g+=`<text x="${X(i)}" y="170" font-size="11" style="fill:var(--m)" text-anchor="middle">${p.l}</text>`;if(p.v!=null)g+=`<g onclick="vcTip(${i})" style="cursor:pointer"><circle cx="${X(i)}" cy="${Y(p.v)}" r="13" fill="transparent"/><circle cx="${X(i)}" cy="${Y(p.v)}" r="4.5" style="fill:var(--c);stroke:var(--r)" stroke-width="2.2"/></g>`});
return `${perHdr(VC,tt,'vcGo','vcNav')}
<svg viewBox="0 0 320 180" style="width:100%">${g}</svg><div id="vcT" style="text-align:center;min-height:20px;margin-top:2px"><small>Touche un point pour voir le détail</small></div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px">${[['Volume',fk(cur.v),'var(--t)'],['Séances',cur.n,'var(--t)'],[(m=='w'?'vs sem. dernière':m=='m'?'vs mois dernier':'vs an dernier'),dl==null?'—':(dl>0?'+':'')+dl+' %',dl>0?'#22c55e':dl<0?'#ef4444':'var(--t)']].map(function(c){return `<div style="background:var(--tile);border-radius:10px;padding:10px 4px;text-align:center"><small style="display:block;font-size:11px">${c[0]}</small><b style="font-size:18px;color:${c[2]}">${c[1]}</b></div>`}).join('')}</div>${o==0?`<small style="display:block;margin-top:8px">Période en cours (pointillé) : comparée au même nombre de jours de la période d’avant.</small>`:''}`}
function vcRe(){var e=document.getElementById('vcW');if(e)e.innerHTML=vcHTML()}
function vcGo(m){VC.m=m;VC.o=0;vcRe()}
function vcNav(d){if(VC.o+d>0)return;VC.o+=d;vcRe()}
function vcTip(i){var p=VCP[i],e=document.getElementById('vcT');if(e)e.innerHTML='<b>'+esc(p.t)+'</b> · '+(p.v?(p.v>=1000?(p.v/1000).toLocaleString('fr-FR',{maximumFractionDigits:1})+' t':Math.round(p.v)+' kg'):'repos')}
function stMore(){
var F=S.hist.filter(function(h){return h.fb}),ins='';
if(F.length>=6){var hi=F.filter(function(h){return h.fb.s>=4}),lo=F.filter(function(h){return h.fb.s<4}),av=function(L){return L.length?L.reduce(function(a,h){return a+vol(h.exos)},0)/L.length:0};ins=hi.length&&lo.length?`<h3 style='margin:14px 0 6px'>Ressenti</h3><small>Quand tu dors bien (4 ou 5), ton volume moyen est de ${Math.round(av(hi))} kg contre ${Math.round(av(lo))} kg sinon.</small>`:''}
return `<details class='card' ${dtO.more?'open':''} ontoggle='dtO.more=this.open'><summary class='dsum'><span>Plus de stats</span><small>Volume, muscles</small></summary><div id='swt' style='display:flex;gap:18px;margin:10px 0 12px'>${['Volume','Muscles'].map(function(t,k){var on=(dtO.sw||0)==k;return `<b onclick="swGo(${k})" style="cursor:pointer;font-size:15px;padding-bottom:4px;border-bottom:3px solid ${on?'var(--r)':'transparent'};color:${on?'var(--t)':'var(--m)'}">${t}</b>`}).join('')}</div><div id='swp' onscroll='swOn(this)' style='display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin:0 -2px'><div id='vcW' style='flex:0 0 100%;scroll-snap-align:start;padding:0 2px;box-sizing:border-box'>${vcHTML()}</div><div id='muW' style='flex:0 0 100%;scroll-snap-align:start;padding:0 2px;box-sizing:border-box'>${muHTML()}</div></div>${ins}</details>`}
function heroStats(){
var o=stBil()+stProg();
if((S.rec||[]).length)o+=`<div class="card"><h3>Records récents</h3>${S.rec.slice().reverse().slice(0,3).map(function(x){return `<div class="row"><span style="width:auto;flex:1">${esc(LIB[x.i].n)}</span><b>${x.sec!=null?stx(x.i,{kg:x.kg,sec:x.sec}):x.kg+' kg × '+x.r}</b></div>`}).join('')}</div>`;
return o+stMore()}

function qList(){
var k=qInit(),W=S.q.w[k],o='<div style="height:8px"></div>';
QV().forEach(function(d){
var t=qTarget(d,k),v=W[d[7]]||0,ok=W[d[0]+'_ok'],al=QD.find(function(x){return x[0]==d[0]}),sw=al&&al[6]?`<button class="chip" style="border:0;color:var(--t);margin:6px 0 0;font-size:13px" onclick="qSwap('${d[0]}')">${d[7]==d[0]?'Pas de barre ? Passer aux '+al[6][2]:'Revenir aux '+al[2]}</button>`:'';
if(ok&&!qOpen[d[0]]){o+=`<div class="card" style="padding:12px 14px;cursor:pointer;position:relative;overflow:hidden" onclick="qOpen['${d[0]}']=1;R()"><span aria-hidden="true" style="position:absolute;right:100px;top:50%;font-size:38px;line-height:1;color:var(--r);opacity:.2;font-family:'Hiragino Mincho ProN','Yu Mincho','Noto Serif JP',serif;transform:translateY(-50%) skewX(-8deg);pointer-events:none">済</span><div style="display:flex;justify-content:space-between;align-items:center;position:relative"><b style="font-size:16px">${d[2]}</b><span style="font:italic 800 14px 'Barlow Condensed','Avenir Next Condensed','Arial Narrow',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--r)">+${qR()} plaques</span></div></div>`;return}
o+=`<div class="card" style="padding:14px"><div style="display:flex;justify-content:space-between;align-items:baseline${ok?';cursor:pointer':''}" ${ok?`onclick="qOpen['${d[0]}']=0;R()"`:''}><b style="font-size:17px">${d[2]}</b><span style="font-weight:700">${ok?'✓ +'+qR()+' ⭐':Math.min(v,t).toLocaleString('fr-FR')+' / '+t.toLocaleString('fr-FR')}</span></div><div class="pb" style="margin:10px 0"><div style="width:${Math.min(100,v/t*100)}%"></div></div><div style="display:flex;gap:8px;align-items:stretch"><input type="number" inputmode="numeric" id="q-${d[0]}" style="flex:1;min-width:0;margin:0"><button class="btn g" style="width:auto;margin:0;padding:0 18px" onclick="qAdd('${d[0]}')">Ajouter</button><button class="btn" aria-label="Enlever" style="width:auto;margin:0;padding:0 14px;background:#4a1620" onclick="qMinus('${d[0]}')">−</button></div>${sw?'':`<small class="m" style="display:block;margin-top:8px">${d[6]}</small>`}${sw}${(function(){var L={};QD.forEach(function(x){L[x[0]]=(S.q.lv||{})[x[0]]||0});return L[d[0]]>=qBase(L)+QLK&&L[d[0]]>qLvMin(L)?'<small style="display:block;margin-top:8px;color:#f5c542">Cette quête attend les autres : à refaire au même niveau cette semaine.</small>':''})()}</div>`});
o+=suCard(k);
var nk=new Date(k);nk.setDate(nk.getDate()+7);nk=nk.getTime();
o+=`<div class="card" style="padding:14px"><b>Semaine prochaine</b>${hlp('Valide une quête cette semaine et elle monte lundi, sinon elle reste identique.','Le changement se fait lundi à 00h. Une quête peut avoir 2 paliers d’avance au maximum. Ensuite elle reste en attente (à valider chaque semaine) jusqu’à ce que les autres la rattrapent.','margin:4px 0 8px')}${QV().map(function(d){var a=qTarget(d,k),b=qTarget(d,nk,W[d[0]+'_ok']?1:0);return `<div class="row"><span style="width:auto;flex:1">${d[2]}</span><b>${b.toLocaleString('fr-FR')}</b><small style="width:70px;text-align:right">${b>a?'+'+(b-a).toLocaleString('fr-FR'):(a>=d[5]?'max':(W[d[0]+'_ok']?'en attente':'inchangé'))}</small></div>`}).join('')}</div>`;
if(!UNL('mc'))o+='<div class="card" style="padding:14px"><b>Défis du mois et trophées</b><small class="m" style="display:block;margin-top:4px">Ils se débloquent après ta 1re semaine complète (les 4 quêtes validées) ou 5 séances.</small></div>';
return o}
function suCard(k){var mm=suCheck();if(mm)toast(mm);var W=S.q.w[k],u=suU(k),H=S.hist.filter(function(h){return wkey(h.t0)==k}),v=Math.min(u[3](H,k),u[2]);if(W.sur&&!qOpen.sur)return `<div class="card" style="padding:12px 14px;cursor:pointer;border-color:#1f6f3f" onclick="qOpen.sur=1;R()"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:16px">Quête surprise</b><span style="font-weight:700;color:var(--g)">✓ Validée · +${suR()} ⭐</span></div></div>`;
return `<div class="card" style="border-style:dashed;background:linear-gradient(135deg,#2b1a3d,#12121c);padding:14px"><div style="display:flex;justify-content:space-between${W.sur?';cursor:pointer':''}" ${W.sur?'onclick="qOpen.sur=0;R()"':''}><b>Quête surprise</b><span style="font-weight:700">${W.sur?'✓ +':'+'}${suR()} ⭐</span></div><div style="margin:8px 0;font-size:16px">${u[1]}</div><div class="pb"><div style="width:${v/u[2]*100}%"></div></div><small>${v} / ${u[2]} · automatique avec tes séances</small></div>`}

var _pQ2=pQuest;pQuest=function(){var E='(?:\\p{Extended_Pictographic}\\uFE0F?\\s?)+';var h=_pQ2(),i=h.indexOf('<h3');if(i<0)return h;return h.slice(0,i)+h.slice(i).replace(new RegExp('<b>'+E,'gu'),'<b>').replace(new RegExp('(font-weight:700;margin-bottom:8px">)'+E,'gu'),'$1').replace(/✅/g,'✓').replace(/✓ /g,'✓ ')};



var SEMIN=30;var _wE=wEnd;wEnd=function(){var a=S.act;if(a){var m=Math.floor((Date.now()-a.t0)/6e4);if(m<SEMIN){say('Une séance doit durer au moins '+SEMIN+' min pour être enregistrée.\n\nIl te reste '+(SEMIN-m)+' min.');return}}_wE()};

function mcCard(){var d=new Date(),left=new Date(d.getFullYear(),d.getMonth()+1,1)-d,o=`<h3 style="margin-top:20px">Défis du mois</h3><small>Fin dans ${Math.ceil(left/864e5)} jours · grosses récompenses</small><div style="height:8px"></div>`;
MC.forEach(function(c){var v=Math.min(mcVal(c[0]),c[3]),ok=(S.q.mc||{})[mk()+c[0]],id='mc'+c[0],rw='+'+c[4]+' ⭐'+(c[5]?' +1 🗝️':'');
if(ok&&!qOpen[id]){o+=`<div class="card" style="padding:12px 14px;cursor:pointer;border-color:#1f6f3f" onclick="qOpen['${id}']=1;R()"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-size:16px">${c[2]}</b><span style="font-weight:700;color:var(--g);white-space:nowrap">✓ Atteint</span></div></div>`;return}
o+=`<div class="card" style="padding:14px"><div style="display:flex;justify-content:space-between;gap:8px${ok?';cursor:pointer':''}" ${ok?`onclick="qOpen['${id}']=0;R()"`:''}><b>${c[2]}</b><span style="${ok?'color:var(--g);font-weight:700':''}">${ok?'✓ Atteint':rw}</span></div><div class="pb" style="margin-top:8px"><div style="width:${v/c[3]*100}%"></div></div><small>${(Math.round(v*10)/10).toLocaleString('fr-FR')} / ${c[3]}</small></div>`});return o}

function trList(){
var s=stat(),all=TR.length,got=TR.filter(function(t){return S.q.tr[t[0]]}).length,fmt=function(n){return (Math.round(n*10)/10).toLocaleString('fr-FR')};
var o=`<h3 style="margin-top:20px">Trophées</h3><div class="card" style="padding:14px"><div style="display:flex;justify-content:space-between;align-items:baseline"><b>Débloqués</b><b>${got} / ${all}</b></div><div class="pb" style="margin:8px 0 0"><div style="width:${got/all*100}%"></div></div></div>`;
GR.forEach(function(g){
var L=TR.filter(function(t){return t[3]==g[0]}).sort(function(a,b){return a[4]-b[4]}),nb=L.filter(function(t){return S.q.tr[t[0]]}).length,nx=L.find(function(t){return !S.q.tr[t[0]]}),id='tr'+g[0],op=qOpen[id];
var head=nx?`<div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:10px;gap:8px"><span>Prochain : <b>${nx[2]}</b></span><small style="white-space:nowrap">${fmt(Math.min(s[g[0]],nx[4]))} / ${fmt(nx[4])}</small></div><div class="pb" style="margin:6px 0 0"><div style="width:${Math.min(100,s[g[0]]/nx[4]*100)}%"></div></div>`:`<div style="margin-top:10px;color:var(--g);font-weight:700">✓ Tout débloqué</div>`;
var rows=op?`<div style="margin-top:12px;border-top:1px solid #2a3040;padding-top:6px">${L.map(function(t){var u=S.q.tr[t[0]];return `<div class="row" style="${u?'':'opacity:.7'}"><span style="width:auto;flex:1">${u?'✓ ':''}${t[2]}</span><small>${u?'🗝️ +'+tp(t):fmt(Math.min(s[g[0]],t[4]))+' / '+fmt(t[4])}</small></div>`}).join('')}</div>`:'';
o+=`<div class="card" style="padding:14px;cursor:pointer" onclick="qOpen['${id}']=${op?0:1};R()"><div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:17px">${g[2]}</b><span style="font-weight:700">${nb} / ${L.length} <span style="opacity:.6">${op?'▴':'▾'}</span></span></div>${head}${rows}</div>`});
return o}
var _pQ3=pQuest;pQuest=function(){var h=_pQ3(),i=h.indexOf('<h3 style="margin-top:20px">Trophées</h3>');if(i<0)return h;return h.slice(0,i)+trList()};

var nuS='w';
function nuGo(t){nuS=t;R()}
function pNut(){
qInit();var o=nuT();
if(nuS=='g')return `<h1>Nutrition</h1><div class='card' style='padding:16px'><h3>Mes objectifs</h3><small>Eau (litres par jour)</small><input id='gw' inputmode='decimal' value='${wGoal()/1000}'><small>Protéines (g par jour)</small><input id='gp' inputmode='decimal' value='${pGoal()}'><button class='btn g' onclick='nuGoals()'>Enregistrer</button><button class='btn' onclick='nuGo("w")'>Retour</button></div>`;
var t=nuS,v=o[t]||0,g=t=='w'?wGoal():pGoal(),u=t=='w'?'ml':'g',bt=t=='w'?[250,500,1000]:[10,20,30,50],done=o[t+'r'];
var pill=`<div style='display:flex;background:var(--in);border-radius:999px;padding:4px;margin-bottom:16px'>${[['w','Eau'],['p','Protéines']].map(function(x){return `<button onclick='nuGo("${x[0]}")' style='flex:1;border:0;border-radius:999px;padding:9px 0;font-size:15px;font-weight:700;background:${t==x[0]?'var(--r)':'transparent'};color:${t==x[0]?'var(--rt,#fff)':'#8b94a3'}'>${x[1]}</button>`}).join('')}</div>`;
return `<h1>Nutrition</h1><div class='card' style='padding:16px'>${pill}<div style='display:flex;justify-content:space-between;align-items:baseline'><small>Aujourd’hui</small><small>${Math.max(0,g-v).toLocaleString('fr-FR')} ${u} restants</small></div><div style='font-size:36px;font-weight:800;margin:2px 0'>${v.toLocaleString('fr-FR')} <span style='font-size:16px;font-weight:600;color:#8b94a3'>/ ${g.toLocaleString('fr-FR')} ${u}</span></div><div class='pb' style='margin:8px 0 16px'><div style='width:${Math.min(100,v/g*100)}%'></div></div><div style='display:grid;grid-template-columns:repeat(${bt.length==3?3:2},minmax(0,1fr));gap:8px'>${bt.map(function(x){return `<button class='btn' style='margin:0;padding:12px 4px;font-size:16px' onclick='nuAdd("${t}",${x})'>+${x} ${u}</button>`}).join('')}</div><div style='display:flex;gap:8px;margin-top:10px'><input id='nc-${t}' inputmode='decimal' placeholder='Autre quantité' style='flex:1;min-width:0;margin:0'><button class='btn g' style='width:auto;margin:0;padding:0 16px' onclick='nuCustom("${t}",1)'>Ajouter</button><button class='btn' aria-label='Enlever' style='width:auto;margin:0;padding:0 14px;background:#4a1620' onclick='nuCustom("${t}",-1)'>−</button></div><small style='display:block;margin-top:12px;${done?'color:var(--g)':''}'>${GM()?(done?'✓ Objectif atteint, +'+2*bo()+' ⭐ gagnées':'+'+2*bo()+' ⭐ quand l’objectif est atteint'):(done?'✓ Objectif atteint':'')}</small></div><button class='chip' style='border:0;color:var(--t);margin:4px 0 0' onclick='nuGo("g")'>Modifier mes objectifs</button>`}
var _ng=nuGoals;nuGoals=function(){_ng();nuS='w';R()};

var QLK=2;
function qLvMin(L){var mn=1e9;QD.forEach(function(d){mn=Math.min(mn,L[d[0]]||0)});return mn}
function qBase(L){return S.q.qb==null?qLvMin(L):Math.min(S.q.qb,qLvMin(L))}
function qLvOf(){var L={};QD.forEach(function(d){L[d[0]]=((S.q.lv||{})[d[0]])||0});return L}
function qLvs(a){var W=(S.q.w&&S.q.w[S.q.cur])||{},L0=qLvOf(),b=qBase(L0),L={};QD.forEach(function(d){L[d[0]]=L0[d[0]]+(a&&W[d[0]+'_ok']&&L0[d[0]]<b+QLK?1:0)});return L}
var _qT=qTarget;qTarget=function(d,k,a){if(!a)return _qT(d,k,0);return _qT(d,k,qLvs(1)[d[0]]-((S.q.lv||{})[d[0]]||0))};
var _qi3=qInit;qInit=function(){var o=S.q&&S.q.cur,P=o&&S.q.w&&S.q.w[o]||{},L0=null,b=0,pr0=S.q&&S.q.pr||0;if(o&&S.q.lv){L0=qLvOf();b=qBase(L0)}var k=_qi3();if(o&&o!==k&&S.q&&S.q.lv){if((S.q.pr||0)!=pr0){S.q.qb=0}else if(L0){var L={},mn=1e9,mx=-1;QD.forEach(function(d){var v=L0[d[0]]+(P[d[0]+'_ok']&&L0[d[0]]<b+QLK?1:0);L[d[0]]=v;mn=Math.min(mn,v);mx=Math.max(mx,v)});S.q.lv=L;S.q.qb=mn==mx?mn:b}sv()}return k};
var GRES=[];
function cZoomTxt(r){return r.st=='new'?'NOUVEAU':r.st=='lv'?'NIV. '+r.lv+(GSU[r.r]?' · +'+GSU[r.r]+' ✨':''):'+'+GSH[r.r]+' ✨'}
function cZoom(i){
var n=GRES.length;if(!n||!GRES[i])return;
var old=document.getElementById('czm');if(old)old.remove();
var d=document.createElement('div');d.id='czm';
d.style.cssText='position:fixed;left:0;right:0;top:0;bottom:0;z-index:99999;background:rgba(4,5,10,.97);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px;touch-action:pan-y';
var w='min(92vw,calc((100vh - 150px)*.714),460px)',r=GRES[i];
d.innerHTML='<button aria-label="Fermer" style="position:absolute;top:calc(env(safe-area-inset-top,0px) + 12px);right:14px;width:42px;height:42px;border-radius:21px;border:0;background:#ffffff1a;color:#fff;font-size:20px">✕</button>'
+'<div style="width:'+w+';filter:drop-shadow(0 12px 40px #000c)">'+cSvg(r.id,{lv:r.lv,an:true})+'</div>'
+'<div style="margin-top:14px;display:flex;gap:14px;align-items:center;color:#fff"><button style="width:44px;height:44px;border-radius:22px;border:0;background:#ffffff1a;color:#fff;font-size:22px;visibility:'+(n>1&&i>0?'visible':'hidden')+'" onclick="event.stopPropagation();cZoom('+(i-1)+')">‹</button><b style="min-width:120px;text-align:center;font-size:14px">'+cZoomTxt(r)+(n>1?' · '+(i+1)+'/'+n:'')+'</b><button style="width:44px;height:44px;border-radius:22px;border:0;background:#ffffff1a;color:#fff;font-size:22px;visibility:'+(n>1&&i<n-1?'visible':'hidden')+'" onclick="event.stopPropagation();cZoom('+(i+1)+')">›</button></div>';
d.onclick=function(e){if(e.target.tagName!='BUTTON'||e.target.getAttribute('aria-label'))d.remove()};
var x0=null;
d.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
d.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>60){var j=dx<0?i+1:i-1;if(GRES[j]){e.preventDefault();cZoom(j)}}});
document.body.appendChild(d)}
function cZoomId(id){var o=cOwn(id);if(!o)return;GRES=[{id:id,lv:cLv(id),st:'x',r:cGet(id).r}];cZoom(0)}
var _cDet=cDet;cDet=function(id){var r=_cDet.apply(this,arguments);try{if(cOwn(id)){var a=document.querySelectorAll('.sheet'),sh=a[a.length-1],v=sh&&sh.querySelector('svg');if(v&&v.parentNode){v.parentNode.style.cursor='zoom-in';v.parentNode.onclick=function(){cZoomId(id)}}}}catch(e){}return r};
(function(){var st=document.createElement('style');st.textContent='.pvb{flex:0 0 86px;color:var(--m);font-size:13px;padding:8px 0;text-align:center;white-space:nowrap;cursor:pointer}.pvb:active{color:var(--t)}';document.head.appendChild(st)})();
function pvTxt(l,j,F,i){var s=l&&l[j];if(!s)return '—';return F[1]=='sec'?stx(i,s):F[0]=='kg'?(s.kg||0)+' kg × '+(s.reps||0):(s.min||0)+' min · '+(s.kcal||0)+' kcal'}
function pvFill(x,j){var e=S.act.exos[x],l=last(e.i),s=l&&l[j];if(!s)return;var F=FX(e.i),t=e.sets[j];t[F[0]]=s[F[0]];t[F[1]]=s[F[1]];sv();wR()}

function UNL(k){if(!GM()&&k=='hero')return true;var n=S.hist.length;if(n>=5)return true;if(k=='hero'||k=='shop')return n>=1;if(k=='coll')return gI().n>0;if(k=='mc')return ((S.q&&S.q.wc)||0)>=1;return true}
var _Tunl=T;T=function(t){if((t=='hero'||t=='shop')&&!UNL(t)){toast('Se débloque après ta 1re séance');return}_Tunl(t)};
var _bM=bossMini;bossMini=function(){return UNL('hero')?_bM.apply(this,arguments):''};
var _qV9=qView;qView=function(o,s,pt){if(UNL('mc'))return _qV9(o,s,pt);qT='sem';var h=_qV9(o,s,pt);h=h.replace(/<div class="two" style="margin-top:8px">(?:(?!<\/div>).)*<\/div>/s,'');return h};
var _R9=R;R=function(){var r=_R9.apply(this,arguments);try{['hero','shop'].forEach(function(k){var b=document.getElementById('t-'+k);if(b)b.style.display=UNL(k)?'':'none'})}catch(e){}return r};
document.addEventListener('touchcancel',function(){document.querySelectorAll('.swr .card').forEach(function(c){c.style.transition='';if(c.style.transform&&c.style.transform!='translateX(-96px)')c.style.transform=''})},{passive:true});

(function(){var st=document.createElement('style');st.textContent=`
.pmi{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;align-items:center;justify-content:center;pointer-events:none;overflow:hidden;z-index:2}
.pmi .bg{position:absolute;left:0;right:0;top:0;bottom:0;opacity:0;animation:pmBg var(--T) ease-in-out forwards}
@keyframes pmBg{0%{opacity:0}25%{opacity:1}88%{opacity:1}100%{opacity:0}}
.pmi.shk{animation:pmShk .09s linear 6 var(--sd)}
@keyframes pmShk{0%{transform:translate(0,0)}25%{transform:translate(-4px,3px)}50%{transform:translate(3px,-3px)}75%{transform:translate(-3px,-2px)}100%{transform:translate(0,0)}}
.pmA .bg{background:radial-gradient(circle at 50% 50%,#8a5200aa 0%,#2a1500dd 38%,#05060c 80%)}
.pmA .rg{position:absolute;width:300px;height:300px;opacity:0;animation:pmRg var(--T) cubic-bezier(.4,0,.2,1) forwards}
.pmA .rg.r2{width:230px;height:230px;animation-name:pmRg2}
.pmA .rg.r3{width:170px;height:170px;animation-name:pmRg}
@keyframes pmRg{0%{transform:scale(.2) rotate(0);opacity:0}18%{opacity:1}78%{transform:scale(1) rotate(300deg);opacity:1}100%{transform:scale(3.4) rotate(460deg);opacity:0}}
@keyframes pmRg2{0%{transform:scale(.2) rotate(0);opacity:0}18%{opacity:1}78%{transform:scale(1) rotate(-300deg);opacity:1}100%{transform:scale(3.8) rotate(-460deg);opacity:0}}
.pmA .co{position:absolute;width:90px;height:90px;border-radius:50%;background:radial-gradient(circle,#fff 0%,#fde68a 32%,#f59e0b 58%,#f59e0b00 72%);opacity:0;transform:scale(0);animation:pmCo var(--T) ease-in forwards}
@keyframes pmCo{0%{transform:scale(0);opacity:0}30%{opacity:.75;transform:scale(.5)}78%{transform:scale(1.05);opacity:1}90%{transform:scale(1.5)}100%{transform:scale(8);opacity:0}}
.pmA .sp{position:absolute;left:50%;top:50%;width:5px;height:5px;margin:-2px;border-radius:50%;background:#fde68a;box-shadow:0 0 9px 2px #fbbf24;opacity:0;animation:pmSp calc(var(--T) * .72) ease-in forwards;animation-delay:var(--dl)}
@keyframes pmSp{0%{transform:translate(var(--x),var(--y));opacity:0}15%{opacity:1}100%{transform:translate(0,0) scale(.3);opacity:0}}
.pmi.leg .co{background:radial-gradient(circle,#fff 0%,#fff 30%,#fde68a 55%,#fde68a00 74%)}
`;document.head.appendChild(st)})();
function pmRing(){var d=function(r,da,w,c,o){return '<circle cx="150" cy="150" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+da+'" opacity="'+o+'"/>'},g='';for(var i=0;i<8;i++){g+='<rect x="146" y="6" width="8" height="8" transform="rotate('+(i*45)+' 150 150) rotate(45 150 14)" fill="#fde68a"/>'}return d(140,'6 10',2,'#fbbf24',.9)+d(118,'38 12',3,'#f59e0b',1)+g}
function pmRing2(){var g='';for(var i=0;i<12;i++){g+='<line x1="150" y1="30" x2="150" y2="46" transform="rotate('+(i*30)+' 150 150)" stroke="#fde68a" stroke-width="3"/>'}return '<circle cx="150" cy="150" r="112" fill="none" stroke="#fbbf24" stroke-width="2.5"/><circle cx="150" cy="150" r="96" fill="none" stroke="#fde68a" stroke-width="1.5" stroke-dasharray="3 7"/>'+g}



var _atF=applyTh;applyTh=function(){if(!S.t0m){S.t0m=1;if(S.th=='#38e8ff'||(S.hist&&S.hist.length)){S.q=S.q||{};S.q.own=S.q.own||{};S.q.own.t0=S.q.own.t0||Date.now();if(!S.th)S.th='#38e8ff'}try{sv()}catch(e){}}_atF();var k=S.th||'#e2e8f0',h=thSp(k),ac=h.ac||k,st=document.documentElement.style;st.setProperty('--r',ac);var n=parseInt(ac.slice(1),16),L=.299*(n>>16)+.587*(n>>8&255)+.114*(n&255);st.setProperty('--rt',L>150?'#0b0b12':'#fff')};
function thSw(h){var t=thSp(h),a=t.ac||h;return '<div style="width:68px;height:42px;border-radius:10px;background:'+(t.bgi&&t.bgi!='none'?t.bgi+','+t.bg:t.bg)+';border:2px solid '+a+';margin:8px auto;display:flex;align-items:flex-end;padding:6px;box-sizing:border-box"><div style="height:10px;width:100%;border-radius:4px;background:linear-gradient(90deg,'+a+','+t.a2+')"></div></div>'};

function wolfSvg(w,fur,eye){return '<svg viewBox="420 360 1180 1330" width="'+w+'" height="'+Math.round(w*1330/1180)+'" aria-hidden="true" style="display:block"><polygon points="834,376 1044,581 851,691" fill="#101b27"/><polygon points="1049,378 1045,582 848,695 734,805 711,918 440,1080 516,1181 550,1207 668,1207 904,1142 996,1182 1224,1015 948,1400 948,1668 1299,1317 1299,1051 1178,864 1584,1240 1545,959 1409,852 1511,843 1289,634" fill="'+(fur||'#43556a')+'" stroke="#8fa3b8" stroke-width="10"/><polygon points="993,809 842,862 783,926 884,909 926,853" fill="'+(eye||'var(--r)')+'"/></svg>'}
function wolfCard(t,s){return '<div class="card" style="display:flex;gap:14px;align-items:center"><div style="flex:none">'+wolfSvg(64)+'</div><div><b style="font-size:17px">'+t+'</b><div class="m" style="font-size:14px;margin-top:3px">'+s+'</div></div></div>'}
(function(){var o=pHome;pHome=function(){var h=o();return h.replace(/<div class="card m">Aucune séance terminée[^<]*<\/div>/,wolfCard('La meute t’attend','Lance ta première séance depuis « Entraînement ».'))};
var t=pTrain;pTrain=function(){var h=t();return S.ses.length?h:h.replace('</h1>','</h1>'+wolfCard('Pas encore de séance','Crée la première, le loup veille.'))}})();
var _qAm=qAdd;qAdd=function(id){var al=window.alert;window.alert=function(m){window.alert=al;m=String(m||'');if(/PLAFOND ATTEINT/.test(m))return say(m.replace(/🏆|💪|🎁/g,'').replace(/ +\n/g,'\n').trim());if(/^Quête validée|Semaine complète/.test(m))return toast(m.replace(/\n\n/g,' · ').replace(/\n/g,' ').trim());return al.call(window,m)};try{_qAm(id)}finally{window.alert=al}};

var ICO3={'🔥':'<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 .5 1.5 1.5 2 2 2 0-3-1-5 1-8z"/>','❄':'<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/>','🔱':'<path d="M12 3v18M6 4v5a6 6 0 0012 0V4"/>'};
var RKP=[['#e8a066','#c9783a','#8f4f22','#4e280f'],['#f4f7fa','#c4ccd6','#8d97a5','#4f5864'],['#ffe27a','#f5b82e','#c4821a','#6d430a'],['#e6fbff','#9fe3ee','#5fb4c6','#256474'],['#e1f2ff','#7cc0ff','#3a82d6','#1a4585'],['#eee2ff','#b794f6','#7c4fd0','#3f2080'],['#ffd6dc','#ff6b81','#d12f4c','#6e1024']];
function rkSvg(i){var c=RKP[i],n=[2,3,3,4,4,5,5][i],o='',cx=32,cy=31;function f(a){return a.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1)}).join(' ')}
for(var s=-1;s<=1;s+=2){for(var k=n-1;k>=0;k--){var th=(-8+k*(i>=5?19:23))*Math.PI/180,L=21-k*1.2+(i>=5?2:0),w=4.6-k*.2,d=[Math.cos(th)*s,-Math.sin(th)],pp=[-d[1],d[0]],B=[cx+s*10.5,cy+5-k*.5],T=[B[0]+d[0]*L,B[1]+d[1]*L],m=[B[0]+d[0]*L*.45,B[1]+d[1]*L*.45],M1=[m[0]+pp[0]*w,m[1]+pp[1]*w],M2=[m[0]-pp[0]*w,m[1]-pp[1]*w];o+='<polygon points="'+f([B,M1,T])+'" fill="'+c[k%2?1:0]+'"/><polygon points="'+f([B,T,M2])+'" fill="'+c[2]+'"/>'}}
o+='<polygon points="32,46 37,52 32,61 27,52" fill="'+c[1]+'"/><polygon points="32,46 37,52 32,61" fill="'+c[2]+'"/>';
if(i>=2){var cr=i>=5?1.3:1;o+='<polygon points="'+f([[24,18],[31,8-cr*2],[32,18]])+'" fill="'+c[1]+'"/><polygon points="'+f([[32,18],[33,8-cr*2],[40,18]])+'" fill="'+c[2]+'"/><polygon points="'+f([[28,18],[32,5-cr*2],[36,18]])+'" fill="'+c[0]+'"/>'}
o+='<circle cx="32" cy="31" r="15" fill="'+c[3]+'"/><circle cx="32" cy="31" r="13.4" fill="'+c[1]+'"/><path d="M18.6 31A13.4 13.4 0 0 1 45.4 31L42 31A10 10 0 0 0 22 31Z" fill="'+c[0]+'"/><circle cx="32" cy="31" r="10.2" fill="'+c[2]+'"/><circle cx="32" cy="31" r="8.6" fill="'+c[3]+'"/>';
if(i>=4)o+='<polygon points="32,23 39,31 32,40 25,31" fill="'+c[0]+'"/><polygon points="32,23 39,31 32,31" fill="'+c[1]+'"/><polygon points="32,40 25,31 32,31" fill="'+c[2]+'"/>';else o+='<polygon points="32,24 34,29 39,31 34,33 32,38 30,33 25,31 30,29" fill="'+c[0]+'"/>';
if(i==6)o+='<polygon points="32,0 33.5,3.5 37,3.5 34.3,5.7 35.3,9 32,7 28.7,9 29.7,5.7 27,3.5 30.5,3.5" fill="#ffe27a"/>';
return '<svg viewBox="0 0 64 64" aria-hidden="true" style="width:1.45em;height:1.45em;vertical-align:-.32em;margin-right:2px">'+o+'</svg>'}
(function(){var I=['','','','','','',''];RKS.forEach(function(r,i){r[1]=I[i]});DV.forEach(function(v){v.i=I[RKS.findIndex(function(r){return r[0]==v.n})]})})();
var CURI={'⭐':'star','🗝':'key','✨':'shard'};
function curImg(k){var z=k=='star'?1.3:1.2,v='middle';return '<img src="cur/'+k+'.webp" alt="" style="display:inline-block;width:'+z+'em;height:'+z+'em;vertical-align:'+v+';object-fit:contain;margin:-.3em 0" onerror="this.style.visibility=\'hidden\'">'}
function icoSweep(root){try{var RX=/(🔥|❄|🔱|⭐|🗝|✨|🎟|[---])/;var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode&&n.parentNode.nodeName;return RX.test(n.nodeValue)&&!/^(SCRIPT|STYLE|TEXTAREA|INPUT|TITLE|OPTION)$/.test(p)&&!(n.parentNode.closest&&n.parentNode.closest('svg'))?1:2}}),L=[],n;while(n=w.nextNode())L.push(n);L.forEach(function(t){var f=document.createDocumentFragment();t.nodeValue.split(/(🔥|❄️?|🔱|⭐️?|🗝️?|✨️?|🎟️?|[---])/).forEach(function(s){if(!s)return;var h=document.createElement('span'),c=s.charCodeAt(0);if(s.length==1&&c>=0xE000&&c<=0xE006){h.innerHTML=rkSvg(c-0xE000);f.appendChild(h.firstChild)}else if(s.length==1&&c>=0xE020&&c<=0xE03F){h.innerHTML='<img src="bd/b'+('0'+(c-0xE020)).slice(-2)+'.webp" alt="" style="display:inline-block;vertical-align:middle;width:1.6em;height:1.6em;object-fit:contain">';f.appendChild(h.firstChild)}else if(s.length==1&&c>=0xE010&&c<=0xE01A){h.innerHTML=prImg(c-0xE010,22,'display:inline-block;vertical-align:-.4em;width:1.5em;height:1.5em');f.appendChild(h.firstChild)}else{var k=s[0]=='❄'?'❄':s;var cu=CURI[s.replace(/️/,'')];if(cu){h.innerHTML=curImg(cu);f.appendChild(h.firstChild)}else if(s.replace(/️/,'')=='🎟'){h.innerHTML=bi('ticket');f.appendChild(h.firstChild)}else if(ICO3[k]&&/^(🔥|❄️?|🔱)$/.test(s)){h.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" style="width:1.05em;height:1.05em;vertical-align:-.17em;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round">'+ICO3[k]+'</svg>';f.appendChild(h.firstChild)}else f.appendChild(document.createTextNode(s))}});t.parentNode.replaceChild(f,t)})}catch(e){}}
(function(){var q=0;function go(){q=0;icoSweep(document.body)}new MutationObserver(function(){if(!q)q=requestAnimationFrame(go)}).observe(document.body,{childList:true,subtree:true,characterData:true});go()})();

(function(){var s=document.createElement('style');s.textContent=`
body,.sheet{background-image:none !important;background-color:#0b0e13 !important}
h1,h2,h3,.tabs button,.btn,summary,.stats b{font-family:'Barlow Condensed','Avenir Next Condensed','Arial Narrow','Roboto Condensed',Impact,sans-serif !important;font-style:italic !important;font-weight:800 !important;letter-spacing:.05em !important;text-transform:uppercase !important}
h1{font-size:30px !important;color:#fff !important;text-shadow:none !important;transform:none !important;display:block !important}
h1::after{content:'' !important;display:block !important;width:44px !important;height:4px !important;background:var(--r) !important;transform:skewX(-30deg) !important;margin-top:4px !important}
h3{font-size:20px !important}
.card{background:var(--tc,#141a22) !important;border:0 !important;border-left:4px solid var(--r) !important;border-radius:0 !important;box-shadow:none !important;clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,16px 100%,0 calc(100% - 16px)) !important}
.swd{border-radius:0 !important}
.btn{border:0 !important;border-radius:0 !important;box-shadow:none !important;transform:none !important;font-size:15px !important;letter-spacing:.03em !important;clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%) !important}
.btn.r,.btn.g{background:var(--r) !important;color:#04141a !important;box-shadow:none !important}.btn.d{background:transparent !important;color:var(--dg) !important}
.btn:active{transform:scale(.98) !important;box-shadow:none !important}
input,textarea{border:0 !important;border-bottom:2px solid #2c3746 !important;border-radius:0 !important;background:#0f141b !important}input:focus,textarea:focus{border-bottom-color:var(--r) !important}
.tabs{border-top:1px solid var(--tcb,#1f2733) !important;background:var(--tnav,#0b0e13) !important}
.tabs button{font-size:11px !important;position:relative !important;color:#6b7585 !important;padding:9px 0 6px !important}
.tabs button.on{color:var(--r) !important;text-shadow:none !important}.tabs button.on i{transform:none !important}
.tabs button.on::after{content:'' !important;position:absolute !important;left:28% !important;right:28% !important;top:0 !important;height:3px !important;background:var(--r) !important}
.tabs i{display:flex !important;justify-content:center !important;margin-bottom:2px !important}
.tabs svg{width:24px !important;height:24px !important;stroke:currentColor !important;fill:none !important;stroke-width:1.8 !important;stroke-linecap:round !important;stroke-linejoin:round !important}
.bar{border-bottom:1px solid var(--tcb,#1f2733) !important;background:var(--tnav,#0b0e13) !important}
.stats{background:var(--tc,#141a22) !important;border-bottom:0 !important}.stats b{font-size:28px !important;color:var(--r) !important}
.chip{border:0 !important;background:#1f2733 !important;border-radius:0 !important;clip-path:polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%) !important;padding:4px 12px !important}.chip.p{background:var(--r) !important;color:#04141a !important}
.ok{border:0 !important;border-radius:0 !important;clip-path:polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%) !important}.ok.on{background:var(--r) !important;color:#04141a !important}
.pb{border:0 !important;border-radius:0 !important;height:10px !important;background:#1b2430 !important;transform:skewX(-20deg) !important;margin:0 6px !important}.pb div{background:var(--r) !important}
#rest{background:var(--r) !important;color:#04141a !important;border-radius:0 !important}#rest button{color:#04141a !important;background:#0003 !important}

.swr{clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,16px 100%,0 calc(100% - 16px)) !important}
`;document.head.appendChild(s)})();




var PRW={1:{p:100,g:1},2:{p:150,g:1},3:{p:200,g:2},4:{p:250,g:2},5:{p:300,g:3},6:{p:400,g:3},7:{p:500,g:4},8:{p:600,g:4},9:{p:750,g:5},10:{p:1000,g:10}};
var PRC={1:[['frame','Cadre Acier','pac']],2:[['frame','Pouls écarlate','pau']],3:[['frame','Cadre Braise','pbr']],4:[['frame','Voile violet','pvi']],5:[['frame','Cadre Spectre','pspe'],['title','Transcendé','pt5']],6:[['frame','Comète','pco']],7:[['frame','Arcs jumeaux','pdu']],8:[['frame','Rubis royal','pleg']],9:[['frame','Éclipse','pec']],10:[['frame','Cadre Éternité','pm'],['title','Immuable','pt10']]};
function prSync(){var pr=(S.q&&S.q.pr)||0;[[1,'fpac','Cadre Acier','pac'],[2,'fpau','Pouls écarlate','pau'],[3,'fpbr','Cadre Braise','pbr'],[4,'fpvi','Voile violet','pvi'],[5,'fpspe','Cadre Spectre','pspe'],[6,'fpco','Comète','pco'],[7,'fpdu','Arcs jumeaux','pdu'],[8,'fpleg','Rubis royal','pleg'],[9,'fpec','Éclipse','pec']].forEach(function(x){if(pr>=x[0]&&!SHOP.some(function(s){return s[0]==x[1]}))SHOP.push([x[1],String.fromCharCode(0xE010+x[0]),x[2],'Aura du prestige '+x[0],0,0,'frame',x[3]])})}
function prClaim(){try{var pr=(S.q&&S.q.pr)||0;if(!pr)return;S.q.prc=S.q.prc||{};var p=0,g=0,t=0;for(var n=1;n<=pr&&n<=10;n++){if(S.q.prc[n])continue;S.q.prc[n]=1;var w=PRW[n]||{};p+=w.p||0;g+=w.g||0;t+=w.t||0}
if(p||g||t){plq(p,'Récompense de prestige');scl(g,'Récompense de prestige');if(t)gI().tk+=t;sv();var m=[];if(p)m.push('+'+p+' ⭐');if(g)m.push('+'+g+' 🗝️');if(t)m.push('+'+t+' 🎟️');setTimeout(function(){toast('Récompense de prestige : '+m.join(' · '))},400)}}catch(e){}}
var _qpR=qPrestige;qPrestige=function(){var p0=(S.q&&S.q.pr)||0;_qpR();if(((S.q&&S.q.pr)||0)>p0){prSync();prClaim();R()}};

prSync();var _Rp=R;R=function(){prSync();prClaim();return _Rp.apply(this,arguments)};

var _csSafe=cSvg;cSvg=function(){try{return _csSafe.apply(this,arguments)}catch(e){return "<div class='card' style='text-align:center'><small>Carte indisponible</small></div>"}};
var _cColSafe=cCol;cCol=function(){try{_cColSafe()}catch(e){say('Erreur collection : '+(e&&e.message||e))}};

var PRSL='display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-left:14px;margin:0 -14px;padding:4px 14px 10px;-webkit-overflow-scrolling:touch';
function prGallery(){var pr=(S.q&&S.q.pr)||0,c='';for(var n=0;n<=10;n++){var ok=n<=pr,cur=n==pr;c+=`<div style="flex:none;width:92px;scroll-snap-align:start;text-align:center;padding:8px 0;border-radius:10px;background:var(--tile);${cur?'border:2px solid var(--pr,#ff6b6b);box-shadow:0 0 14px var(--pr,#ff6b6b)88,inset 0 0 12px var(--pr,#ff6b6b)33':'border:1px solid #2a303b'}"><div style="display:flex;justify-content:center;${ok?'':'filter:grayscale(1) brightness(.8);opacity:.55'}">${prImg(n,64)}</div><small style="display:block;margin-top:4px;${ok?'color:var(--pr,#ff6b6b);font-weight:800':'color:var(--m)'}">${n==0?'Départ':n==10?'MAX':'Prestige '+n}</small></div>`}
return `<details class="card"><summary style="cursor:pointer;font-weight:700">Tous les emblèmes de prestige</summary><div style="${PRSL}">${c}</div></details>`};
function prRewards(){var pr=(S.q&&S.q.pr)||0,c='';for(var n=1;n<=10;n++){var ok=n<=pr,w=PRW[n]||{},cur=[];if(w.p)cur.push(w.p+' ⭐');if(w.g)cur.push(w.g+' 🗝️');if(w.t)cur.push(w.t+' 🎟️');var fr=(PRC[n]||[]).filter(function(i){return i[0]=='frame'})[0],ti=(PRC[n]||[]).filter(function(i){return i[0]=='title'})[0];
c+=`<div style="flex:none;width:150px;scroll-snap-align:start;text-align:center;padding:12px 8px;border-radius:12px;background:var(--tile);border:1px solid ${ok?'#22c55e66':'#2a303b'}"><div style="display:flex;justify-content:center;${ok?'':'filter:grayscale(.6);opacity:.85'}">${prImg(n,52)}</div><b style="display:block;margin-top:4px;font-size:13px;color:${ok?'var(--pr,#ff6b6b)':'inherit'}">Prestige ${n}${n==10?' · MAX':''}</b><div style="display:flex;justify-content:center;padding:14px 0 8px">${fr?avt(fr[2],48):''}</div><small class="m" style="display:block;font-size:11px">${fr?esc(fr[1]):''}</small>${ti?`<div style="margin:8px 0 0"><span style="border:1px solid var(--pr,#ff6b6b);color:var(--pr,#ff6b6b);border-radius:6px;padding:1px 6px;font-size:11px;font-weight:800">${esc(ti[1])}</span><small class="m" style="display:block;font-size:10px;margin-top:2px">Titre</small></div>`:''}<div style="color:var(--gold,#f5c542);font-size:13px;font-weight:700;margin-top:10px;line-height:1.5">${cur.join('<br>')}</div><div style="margin-top:8px;font-size:12px;${ok?'color:#22c55e':'color:#8b94a3'}">${ok?'✓ obtenu':ci('lock',14)}</div></div>`}
return `<details class="card"><summary style="cursor:pointer;font-weight:700">Récompenses de prestige</summary><div style="${PRSL}">${c}</div></details>`};


(function(){
var S0=function(){return (typeof S!='undefined'&&S.q&&S.q.own)||{}};
var NEW=[['fx15','☣️','Cadre Toxique','Animé : vert acide',250,0,'frame','toxic','g15'],['fx23','🌑','Cadre Ombre','Animé : violet sombre',350,1,'frame','shadow','g23'],['fx24','☀️','Cadre Soleil','Animé : anneau solaire',500,1,'frame','sun','g24'],['fx30','🌌','Cadre Galaxie','Animé : galaxie en rotation',1000,2,'frame','galaxy','g30'],['fx31','🌟','Cadre Divin','Le plus rare : halo divin',1500,3,'frame','divine','g31']];
var DROP=['n1','n2','n8','n12','n13','n14','n15','n16','f3','f6'];
window.GMAP={};NEW.forEach(function(x){GMAP[x[0]]=x[8]});
function shRework(){var own=S0();
 for(var i=SHOP.length-1;i>=0;i--){if(DROP.indexOf(SHOP[i][0])>=0&&!own[SHOP[i][0]])SHOP.splice(i,1)}}
function shSync(){try{if(!S.q)return;S.q.own=S.q.own||{};var g=gI();Object.keys(GMAP).forEach(function(k){var gid=GMAP[k];if(g.own[gid]&&!S.q.own[k])S.q.own[k]=1;if(S.q.own[k]&&!g.own[gid])g.own[gid]=S.q.own[k]})}catch(e){}}
function tiInit(){try{if(!S.ti){S.ti='Aspirant';sv()}}catch(e){}}
shRework();
var _Rs=R;R=function(){shSync();tiInit();return _Rs.apply(this,arguments)};
tiInit();
})();


(function(){
var NB=[['Aizen',3],['Axel Blaze',1],['Djock',0],['Dracaufeu',2],['Ectoplasma',1],['Gingka',1],['Light Yagami',1],['Mark Evans',0],['Naruto',1],['Onizuka',0],['Rocket',0],['Ryuga',2],['Shawn Frost',2],['Tag',0],['Tekno',0]];
var OLD=['g1','g2','g3','g4','g5','g6','g19','g20','g21','g27','g28','g34'];
var REMAP={g21:'g104',g27:'g112',g28:'g101',g34:'g109'};
window.BDCH=function(i){return String.fromCharCode(0xE020+i)};
NB.forEach(function(b,i){if(!GP.some(function(x){return x[0]=='g'+(101+i)}))GP.push(['g'+(101+i),'badge',BDCH(i),b[0],b[1],BDCH(i)])});
Object.keys(CS).forEach(function(k){CS[k].it=CS[k].it.map(function(x){return REMAP[x]||x})});
try{var g=gI();Object.keys(REMAP).forEach(function(o){if(g.own[o]){if(!g.own[REMAP[o]])g.own[REMAP[o]]=g.own[o];delete g.own[o]}});OLD.forEach(function(o){delete g.own[o]});
if(S.bd&&!(S.bd.length==1&&S.bd.charCodeAt(0)>=0xE020&&S.bd.charCodeAt(0)<=0xE03F)){S.bd='';sv()}}catch(e){}
})();
(function(){
GP.forEach(function(i){if(i[1]=='badge')i[4]=2});
})();
var PEL=[];
function pOwned(ty){var own=(S.q&&S.q.own)||{},g=gI(),o=[];SHOP.forEach(function(s){if(s[6]==ty&&(own[s[0]]||!(s[4]||s[5])))o.push([s[2],s[7]])});GP.forEach(function(i){if(i[1]==ty&&g.own[i[0]])o.push([i[3],i[5]])});var seen={};return o.filter(function(x){if(seen[x[1]]||(ty=='frame'||ty=='badge')&&!x[1])return false;seen[x[1]]=1;return true})}
function pRow(ty,cur,key,none,mk){PEL=PEL.length?PEL:[];var L=pOwned(ty),h='<div style="display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-left:14px;margin:0 -14px;padding:4px 14px 10px;-webkit-overflow-scrolling:touch">',items=(none?[['Aucun','']]:[]).concat(L);
items.forEach(function(x){var k=PEL.push([key,x[1]])-1,on=(cur||'')==x[1];h+='<div onclick="pEq('+k+')" style="flex:none;width:92px;scroll-snap-align:start;text-align:center;padding:10px 6px;border-radius:12px;background:var(--tile);border:2px solid '+(on?'var(--r,#38e8ff)':'#2a303b')+';cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:92px"><div style="display:flex;align-items:center;justify-content:center;min-height:50px">'+mk(x)+'</div><small style="font-size:11px;line-height:1.15">'+esc(x[0])+(on?' ✓':'')+'</small></div>'});
return h+'</div>'+(L.length?'':'<small class="m">Rien de débloqué pour l’instant.</small>')}
function pEq(k){var a=PEL[k];if(!a)return;S[a[0]]=a[1];sv();applyTh();R()}
function pEdBody(){PEL=[];var p=S.p,o='<div class="card" style="text-align:center"><div style="display:flex;justify-content:center;align-items:center;gap:14px">'+hdrB()+avt(S.fr,84)+'</div></div>';
o+='<div class="card"><h3>Photo et pseudo</h3><div class="two"><label class="btn" style="display:block;margin:0;text-align:center">Changer la photo<input type="file" accept="image/*" style="display:none" onchange="pickImg(this)"></label>'+(p.img?'<button class="btn d" style="margin:0" onclick="S.p.img=\'\';sv();R()">Retirer</button>':'')+'</div><small style="display:block;margin-top:10px">Pseudo</small><input id="pedn" maxlength="20" placeholder="Ton pseudo" value="'+esc(p.name||'')+'"><button class="btn g" onclick="pEdName()">Enregistrer le pseudo</button></div>';
if(GM())o+='<div class="card"><h3>Titre</h3>'+pRow('title',S.ti,'ti',0,function(x){return ttlB(x[1])})+'</div>';
if(GM())o+='<div class="card"><h3>Cadre</h3>'+pRow('frame',S.fr,'fr',1,function(x){return avt(x[1],50)})+'</div>';
o+='<div class="card"><h3>Thème</h3>'+pRow('theme',S.th||'#e2e8f0','th',0,function(x){return '<span style="display:block;width:44px;height:44px;border-radius:50%;background:'+x[1]+';box-shadow:0 0 0 3px var(--tile),0 0 0 5px '+x[1]+'66"></span>'})+'</div>';
if(GM())o+='<div class="card"><h3>Badge</h3>'+pRow('badge',S.bd,'bd',1,function(x){return x[1]?'<span style="font-size:40px;line-height:1">'+x[1]+'</span>':'<span style="color:#6b7280;font-size:22px">—</span>'})+'</div>';
return o}
function pEdName(){var v=document.getElementById('pedn');S.p.name=((v&&v.value)||'').trim().slice(0,20);sv();R();toast('Pseudo enregistré')}
function pEdit(){var d=document.getElementById('pedit');if(d)d.remove();d=sheet('Modifier mon profil',pEdBody());d.id='pedit'}
var _Rpe=R;R=function(){var r=_Rpe.apply(this,arguments);try{var d=document.getElementById('pedit');if(d){var sc=d.querySelector('.sc'),x=sc.scrollTop,rows=[].map.call(sc.querySelectorAll('div[style*="overflow-x"]'),function(e){return e.scrollLeft}),f=document.activeElement&&document.activeElement.id=='pedn';if(!f){sc.innerHTML=pEdBody();sc.scrollTop=x;[].forEach.call(sc.querySelectorAll('div[style*="overflow-x"]'),function(e,i){e.scrollLeft=rows[i]||0})}}}catch(e){}return r};
function saveP(){var n=function(s){return parseFloat(String($(s).value).replace(',','.'))||0};S.p.h=n('#ph');S.p.sg=Math.max(0,Math.min(14,Math.round(n('#pw'))));S.p.start=n('#ps');S.p.goal=n('#pg');sv();R();alert('Enregistré')};
(function(){var s=document.createElement('style');s.textContent='[style*="overflow-x"]{scrollbar-width:none;-ms-overflow-style:none}[style*="overflow-x"]::-webkit-scrollbar{display:none;width:0;height:0}[style*="overflow-x"]::-webkit-scrollbar-button{display:none}';document.head.appendChild(s)})();
(function(){
var P={'\u{1F464}':'<circle cx="12" cy="8" r="3.6"/><path d="M5 20c0-3.7 3.1-6 7-6s7 2.3 7 6"/>',
'⚡':'<path d="M13 3L5.5 13.5H11L10 21l8-10.5h-5.5z"/>',
'\u{1F441}':'<path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
'\u{1F4AA}':'<path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/>',
'\u{1F3A8}':'<path d="M12 3a9 9 0 100 18c1.5 0 2.1-1 1.6-2.2-.5-1.2.3-2.3 1.6-2.3H17a4 4 0 004-4c0-5-4-9.5-9-9.5z"/><circle cx="7.8" cy="11" r=".8"/><circle cx="10" cy="7.3" r=".8"/><circle cx="14.5" cy="7" r=".8"/>',
'\u{1F3F7}':'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r=".8"/>',
'\u{1F5BC}':'<rect x="3" y="4" width="18" height="16" rx="2"/><rect x="7" y="8" width="10" height="8" rx="1"/>'};
var DR=/(?:\u{1F44B}|\u{1F381}|\u{1F6B6})️?/gu,RXI=/[\u{1F464}⚡\u{1F441}\u{1F4AA}\u{1F3A8}\u{1F3F7}\u{1F5BC}]/u,RXD=/[\u{1F44B}\u{1F381}\u{1F6B6}]/u,SPL=/([\u{1F464}⚡\u{1F441}\u{1F4AA}\u{1F3A8}\u{1F3F7}\u{1F5BC}])️?/u;
var _i2=icoSweep;
icoSweep=function(root){_i2(root);try{var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode&&n.parentNode.nodeName;return (RXI.test(n.nodeValue)||RXD.test(n.nodeValue))&&!/^(SCRIPT|STYLE|TEXTAREA|INPUT|TITLE|OPTION)$/.test(p)&&!(n.parentNode.closest&&n.parentNode.closest('svg'))?1:2}}),L=[],n;while(n=w.nextNode())L.push(n);
L.forEach(function(t){try{var v=t.nodeValue.replace(DR,'');if(!RXI.test(v)){t.nodeValue=v.replace(/\s+$/,function(m){return m.length>1?' ':m});return}var f=document.createDocumentFragment();v.split(SPL).forEach(function(s){if(!s)return;if(P[s]){var h=document.createElement('span'),big=s=='\u{1F464}';h.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" style="width:'+(big?'1em':'1.05em')+';height:'+(big?'1em':'1.05em')+';vertical-align:-.17em;stroke:'+(big?'#6b7280':'currentColor')+';fill:none;stroke-width:'+(big?'1.6':'1.8')+';stroke-linecap:round;stroke-linejoin:round">'+P[s]+'</svg>';f.appendChild(h.firstChild)}else f.appendChild(document.createTextNode(s))});t.parentNode.replaceChild(f,t)}catch(e){}})}catch(e){}};
})();
(function(){
function eco(){qInit();var e=S.q.eco;
if(!e){e=S.q.eco={w:{},cl:{},pr:{},d:{},h:S.hist.length};
Object.keys(S.q.w||{}).forEach(function(k){if(S.q.w[k]&&S.q.w[k].bonus)e.w[k]=1});
var c=cI().cl||{};Object.keys(c).forEach(function(k){e.cl[k]=1});
Object.keys(S.q.prc||{}).forEach(function(k){e.pr[k]=1});
S.hist.forEach(function(h){e.d[new Date(h.t0).toDateString()]=1});sv()}return e}
function ecoSync(){try{var e=eco(),g=gI(),c=cI().cl||{},a=0,b=0,p=0,sd=0,m=[];
Object.keys(S.q.w||{}).forEach(function(k){if(S.q.w[k]&&S.q.w[k].bonus&&!e.w[k]){e.w[k]=1;a+=10}});
Object.keys(c).forEach(function(k){if(!e.cl[k]){e.cl[k]=1;b+=20}});
Object.keys(S.q.prc||{}).forEach(function(k){if(S.q.prc[k]&&!e.pr[k]){e.pr[k]=1;p+=50}});
for(var i=e.h;i<S.hist.length;i++){var d=new Date(S.hist[i].t0).toDateString();if(!e.d[d]){e.d[d]=1;sd+=2}}
e.h=S.hist.length;
if(sd)m.push('+'+sd+' ✨ séance'+(sd>2?'s':'')+' du jour');if(a)m.push('+'+a+' ✨ semaine'+(a>10?'s':'')+' complète'+(a>10?'s':''));if(b)m.push('+'+b+' ✨ set'+(b>20?'s':'')+' complété'+(b>20?'s':''));if(p)m.push('+'+p+' ✨ prestige');
var n=a+b+p+sd;if(n){g.sh+=n;sv();setTimeout(function(){toast(m.join(' · '))},900)}}catch(x){}}
var _Re=R;R=function(){var r=_Re.apply(this,arguments);ecoSync();return r};
})();
(function(){
var s=document.createElement('style');s.textContent='#toast{text-align:left !important;white-space:pre-line !important;font-family:"Barlow Condensed","Avenir Next Condensed","Arial Narrow","Roboto Condensed",sans-serif !important;font-style:italic !important;font-weight:700 !important;font-size:17px !important;letter-spacing:.03em !important;line-height:1.25 !important;padding:12px 18px !important;clip-path:polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,14px 100%,0 calc(100% - 14px)) !important;box-shadow:none !important;border:0 !important;border-left:4px solid var(--r) !important}.dlgM{margin:2px 0 4px;color:#e6e9ef}.dlgH{margin:0 0 6px !important}.dlgS{display:block;margin-top:6px;color:#9aa3b2;font-size:14px;line-height:1.35}';document.head.appendChild(s);
var _t=toast;toast=function(t){_t(t);try{var d=document.getElementById('toast');if(d){d.textContent=String(t).replace(/ · /g,'\n')}}catch(e){}};
var _d=dlg;dlg=function(m,fn){_d(m,fn);try{var o=document.body.lastElementChild,c=o&&o.firstElementChild,two=c&&c.querySelector('.two');if(!c||!two)return;c.style.whiteSpace='normal';c.style.textAlign='left';
while(c.firstChild&&c.firstChild!==two)c.removeChild(c.firstChild);
var L=String(m).split('\n').filter(function(x){return x.trim()}),h=document.createElement(L[0].length<=46?'h3':'div');h.className=L[0].length<=46?'dlgH':'dlgM';if(L[0].length>46)h.style.fontWeight='700';h.textContent=L[0];c.insertBefore(h,two);
if(L.length>1){var p=document.createElement('span');p.className='dlgS';p.textContent=L.slice(1).join('\n');p.style.whiteSpace='pre-line';c.insertBefore(p,two)}
two.style.marginTop='16px'}catch(e){}};

})();

var XCL=['g116','g117','g118','g119','g120','g121','g127'];
(function(){
var NB2=[['Thanos','bos','Dieu de la fonte'],['Hisoka','cir','Maître du cirque'],['All For One','roy','Seigneur des ombres'],['Spider-Man 2099','neo','Tisseur de néons'],['Thor','gar','Maître des éléments'],['Mashle','tit','Colosse de fonte']];
var TT=['g33','g122','g123','g124','g125','g126'];
NB2.forEach(function(b,i){
 if(!GP.some(function(x){return x[0]=='g'+(116+i)}))GP.push(['g'+(116+i),'badge',BDCH(15+i),b[0],3,BDCH(15+i)]);
 if(TT[i]!='g33'&&!GP.some(function(x){return x[0]==TT[i]}))GP.push([TT[i],'title','🏷️',b[2],3,b[2]]);
 if(CS[b[1]])CS[b[1]].it=['g'+(116+i),TT[i]];
});
try{var g=gI(),d=cI();CKO.forEach(function(k){if(d.cl[k])CS[k].it.forEach(function(id){if(!g.own[id])g.own[id]=Date.now()})})}catch(e){}
})();

(function(){
if(!GP.some(function(x){return x[0]=='g127'}))GP.push(['g127','badge',BDCH(21),'Ryan',0,BDCH(21)]);
try{var g=gI();if(!g.own.g127)g.own.g127=Date.now();if(!S.bdd){S.bdd=1;if(!S.bd)S.bd=BDCH(21);sv()}}catch(e){}
})();

(function(){
var st=null,EDGE=28;
function top(){var a=document.querySelectorAll('.sheet');return a.length?a[a.length-1]:null}
function scrolled(el,sh){while(el&&el!==sh&&el.nodeType==1){if(el.scrollLeft>0&&el.scrollWidth>el.clientWidth)return true;el=el.parentNode}return false}
document.addEventListener('touchstart',function(e){
 st=null;if(e.touches.length!=1)return;var sh=top();if(!sh)return;
 var t=e.touches[0],inBar=!!(e.target.closest&&e.target.closest('.bar'));
 if(!(t.clientX<=EDGE||inBar))return;
 if(scrolled(e.target,sh))return;
 if(!sh.querySelector('.bar button'))return;
 st={sh:sh,x:t.clientX,y:t.clientY,t:Date.now(),dx:0,on:false};
},{passive:true});
document.addEventListener('touchmove',function(e){
 if(!st)return;var t=e.touches[0],dx=t.clientX-st.x,dy=t.clientY-st.y;
 if(!st.on){
  if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){st=null;return}
  if(dx>10&&dx>Math.abs(dy)*1.2){st.on=true;st.sh.style.transition='none';st.sh.style.willChange='transform';st.sh.style.boxShadow='-12px 0 28px #000a'}
  else return;
 }
 st.dx=Math.max(0,dx);st.sh.style.transform='translateX('+st.dx+'px)';
 if(e.cancelable)e.preventDefault();
},{passive:false});
function end(){
 if(!st)return;var s=st;st=null;if(!s.on)return;
 var w=window.innerWidth,v=s.dx/Math.max(1,Date.now()-s.t),sh=s.sh;
 sh.style.transition='transform .18s ease-out';
 if(s.dx>w*.33||v>.6){
  sh.style.transform='translateX('+w+'px)';
  setTimeout(function(){var b=sh.querySelector('.bar button');if(b&&document.body.contains(sh))b.click();if(document.body.contains(sh))sh.remove()},180);
 }else{
  sh.style.transform='translateX(0)';
  setTimeout(function(){sh.style.transition='';sh.style.transform='';sh.style.boxShadow='';sh.style.willChange=''},200);
 }
}
document.addEventListener('touchend',end,{passive:true});
document.addEventListener('touchcancel',end,{passive:true});
})();


CIP.note='<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 13h7M9 17h5"/>';
CIP.grid='<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M4 10h16M4 15h16M10 4v16"/>';
var nbT0=0;
function nbL(){S.nb=S.nb||[];return S.nb}
function nbP(id){return nbL().find(function(p){return p.id==id})}
function nbSave(id){var p=nbP(id);if(p)p.t=Date.now();clearTimeout(nbT0);nbT0=setTimeout(function(){nbT0=0;sv()},200)}
function nbFlush(){if(nbT0){clearTimeout(nbT0);nbT0=0;sv()}}
window.addEventListener('pagehide',nbFlush);document.addEventListener('visibilitychange',function(){if(document.hidden)nbFlush()});
function nbSD(t){return new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'short'})}
function nbList(){var L=nbL().slice().sort(function(a,b){return (b.t||0)-(a.t||0)});
 var o='<div class="card" style="text-align:center"><b style="font-size:18px">Carnet</b><br><small class="m">Tes notes et tes tableaux, rien que pour toi.</small></div>';
 if(!L.length)o+='<div class="card m" style="text-align:center">Aucune page pour l’instant.</div>';
 L.forEach(function(p){o+='<div class="card" onclick="nbView(\''+p.id+'\')" style="display:flex;align-items:center;gap:12px;cursor:pointer">'+ci(p.type=='table'?'grid':'note',22)+'<div style="flex:1;min-width:0"><h3 style="margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(p.name||'Sans titre')+'</h3><small class="m">'+(p.type=='table'?'Tableau · '+p.rows.length+' ligne'+(p.rows.length>1?'s':''):'Texte')+' · '+nbSD(p.t||Date.now())+'</small></div><span class="m">›</span></div>'});
 return o+'<button class="btn r" onclick="nbNew()">Nouvelle page</button>'}
function nbOpen(){var e=$('#nb');if(e)e.remove();var s=sheet('Carnet',nbList());s.id='nb'}
function nbRefresh(){var e=$('#nb');if(!e)return;var sc=e.querySelector('.sc'),y=sc.scrollTop;sc.innerHTML=nbList();sc.scrollTop=y}
function nbNew(){var s=sheet('Nouvelle page','<div class="card"><h3>Nom de la page</h3><input id="nbn" placeholder="Bloc force 1" maxlength="40"></div><button class="btn r" onclick="nbMk(\'text\')">Texte libre</button><button class="btn" onclick="nbMk(\'table\')">Tableau</button>');s.id='nbnew'}
function nbMk(ty){var el=$('#nbn'),n=((el&&el.value)||'').trim()||(ty=='table'?'Tableau':'Note');var p={id:uid(),name:n.slice(0,40),type:ty,t:Date.now()};
 if(ty=='table'){p.cols=['Semaine','Charge','Reps'];p.rows=[['','',''],['','',''],['','','']]}else p.text='';
 nbL().push(p);sv();var e=$('#nbnew');if(e)e.remove();nbRefresh();nbView(p.id)}
function nbBody(p){var q="'"+p.id+"'",o='<div class="card"><input value="'+esc(p.name)+'" maxlength="40" oninput="nbN('+q+',this.value)" style="font-weight:600"></div>';
 if(p.type=='table'){
  o+='<div style="overflow-x:auto;margin:0 -14px 8px;padding:0 14px 8px"><table style="border-collapse:separate;border-spacing:4px"><tr>'+p.cols.map(function(c,i){return '<td><input value="'+esc(c)+'" oninput="nbH('+q+','+i+',this.value)" style="width:96px;font-weight:600;background:#10151c;border:1px solid #2a303b"></td>'}).join('')+'</tr>'
  +p.rows.map(function(r,ri){return '<tr>'+r.map(function(v,cj){return '<td><input value="'+esc(v)+'" oninput="nbC('+q+','+ri+','+cj+',this.value)" style="width:96px"></td>'}).join('')+'</tr>'}).join('')+'</table></div>'
  +'<div class="two"><button class="btn" onclick="nbAdd('+q+',\'r\',1)">+ Ligne</button><button class="btn" onclick="nbAdd('+q+',\'c\',1)">+ Colonne</button></div><div class="two"><button class="btn" onclick="nbAdd('+q+',\'r\',-1)">− Ligne</button><button class="btn" onclick="nbAdd('+q+',\'c\',-1)">− Colonne</button></div>';
 }else o+='<textarea oninput="nbX('+q+',this.value)" placeholder="Écris ici" style="min-height:55vh;resize:none;line-height:1.5">'+esc(p.text||'')+'</textarea>';
 return o+'<button class="btn d" onclick="nbDel('+q+')">Supprimer la page</button>'}
function nbView(id){var p=nbP(id);if(!p)return;var s=sheet(p.name||'Page',nbBody(p));s.id='nbp';s.dataset.p=id;var b=s.querySelector('.bar button');if(b)b.setAttribute('onclick','nbBack()')}
function nbBack(){nbFlush();var e=$('#nbp');if(e)e.remove();nbRefresh()}
function nbRe(id){var e=$('#nbp'),p=nbP(id);if(!e||!p)return;var sc=e.querySelector('.sc'),y=sc.scrollTop,t=sc.querySelector('div[style*="overflow-x"]'),x=t?t.scrollLeft:0;sc.innerHTML=nbBody(p);sc.scrollTop=y;var t2=sc.querySelector('div[style*="overflow-x"]');if(t2)t2.scrollLeft=x}
function nbN(id,v){var p=nbP(id);if(!p)return;p.name=v.slice(0,40);var e=$('#nbp');if(e){var b=e.querySelector('.bar b');if(b)b.textContent=p.name||'Page'}nbSave(id)}
function nbX(id,v){var p=nbP(id);if(p){p.text=v;nbSave(id)}}
function nbH(id,i,v){var p=nbP(id);if(p){p.cols[i]=v;nbSave(id)}}
function nbC(id,r,c,v){var p=nbP(id);if(p){p.rows[r][c]=v;nbSave(id)}}
function nbAdd(id,k,d){var p=nbP(id);if(!p)return;
 if(d>0){if(k=='r')p.rows.push(p.cols.map(function(){return ''}));else{p.cols.push('');p.rows.forEach(function(r){r.push('')})}nbSave(id);nbRe(id);return}
 var go=function(){if(k=='r')p.rows.pop();else{p.cols.pop();p.rows.forEach(function(r){r.pop()})}nbSave(id);nbRe(id)};
 if(k=='r'?p.rows.length<=1:p.cols.length<=1)return;
 var has=k=='r'?p.rows[p.rows.length-1].some(function(x){return x}):(p.cols[p.cols.length-1]||p.rows.some(function(r){return r[r.length-1]}));
 if(has)ask('Supprimer '+(k=='r'?'la dernière ligne':'la dernière colonne')+' et son contenu ?',go);else go()}
function nbDel(id){var p=nbP(id);if(!p)return;ask('Supprimer la page « '+(p.name||'Sans titre')+' » ?',function(){S.nb=nbL().filter(function(x){return x.id!=id});sv();var e=$('#nbp');if(e)e.remove();nbRefresh()})}
(function(){var t=pTrain;pTrain=function(){var h=t(),n=nbL().length,c='<div class="card" onclick="nbOpen()" style="display:flex;align-items:center;gap:12px;cursor:pointer">'+ci('note',22)+'<div style="flex:1"><h3 style="margin:0">Carnet</h3><small class="m">'+(n?n+' page'+(n>1?'s':''):'Notes et tableaux perso')+'</small></div><span class="m">›</span></div>';return h.replace('</h1>','</h1>'+c)}})();

var RTS=[100,95.5,92.2,89.2,86.3,83.7,81.1,78.6,76.2,73.9,70.7,68];
function pctRM(reps,rpe){var n=reps+(10-rpe),i=n-1;if(i<=0)return 1;if(i>=11)return Math.max(.4,(68-2.6*(n-12))/100);var a=Math.floor(i),f=i-a;return (RTS[a]+(RTS[a+1]-RTS[a])*f)/100}
function rndK(x,st){st=st||2.5;return Math.round(x/st)*st}
function fkg(x){return String(Math.round(x*100)/100).replace('.',',')}
function nIn(v){return parseFloat(String(v).replace(',','.'))}
var WUP={1:[[.6,5]],2:[[.5,5],[.8,2]],3:[[.5,5],[.7,3],[.85,1]],4:[[.4,8],[.6,5],[.75,3],[.9,1]],5:[[.4,8],[.55,5],[.7,3],[.8,2],[.9,1]],6:[[.3,10],[.45,8],[.6,5],[.75,3],[.85,2],[.92,1]]};
function advPlan(P){var o={top:null,bo:[],wu:[]},rm=nIn(P.rm);if(!(rm>0))return o;
 var tr=Math.max(1,Math.round(+P.tr||1)),tp=Math.min(10,Math.max(5,+P.tp||8)),st=+P.st||2.5,pc=pctRM(tr,tp),ex=rm*pc,w=rndK(ex,st);
 o.top={reps:tr,rpe:tp,pct:pc,exact:ex,kg:w};
 var bn=Math.max(0,Math.min(10,Math.floor(+P.bn||0))),br=Math.max(1,Math.round(+P.br||1)),bp=Math.max(0,Math.min(60,+P.bp||0));
 for(var i=0;i<bn;i++){var e2=w*(1-bp/100);o.bo.push({reps:br,exact:e2,kg:rndK(e2,st),dp:bp})}
 var nw=Math.max(0,Math.min(6,Math.round(+P.wu||0)));if(nw)WUP[nw].forEach(function(a){o.wu.push({reps:a[1],kg:Math.max(st,rndK(w*a[0],st)),pct:a[0]})});
 return o}
function stp(){return (S.cl&&+S.cl.st)||2.5}
function calcL(){var e=$('#cl');if(e)e.remove();var s=sheet('Calculateur de charges',clBody());s.id='cl';clOut()}
function clP(){return Object.assign({rm:'',tr:5,tp:6,bn:3,br:6,bp:10,wu:0,st:2.5},S.cl||{})}
function clBody(){var P=clP(),sel=function(k,arr,fmt){return '<select onchange="clU(\''+k+'\',this.value)" style="background:var(--c2);color:var(--t);border:2px solid #3a4150;border-radius:6px;padding:8px;font-size:16px;width:90px">'+arr.map(function(v){return '<option value="'+v+'"'+(+P[k]==v?' selected':'')+'>'+(fmt?fmt(v):v)+'</option>'}).join('')+'</select>'},
 inp=function(k,w){return '<input inputmode="decimal" style="width:'+(w||90)+'px" value="'+esc(P[k])+'" oninput="clU(\''+k+'\',this.value)">'},
 row=function(l,c){return '<div class="row"><span class="m" style="width:auto;flex:1">'+l+'</span>'+c+'</div>'};
 return '<div class="card"><h3>Mon max</h3>'+row('Max sur l’exercice (kg)',inp('rm'))+'</div>'
 +'<div class="card"><h3>Top set</h3>'+row('Répétitions',inp('tr'))+row('RPE visé',sel('tp',[5,5.5,6,6.5,7,7.5,8,8.5,9,9.5,10]))+'</div>'
 +'<div class="card"><h3>Back-off</h3>'+row('Séries',inp('bn'))+row('Répétitions',inp('br'))+row('Baisse par rapport au top set (%)',inp('bp'))+'</div>'
 +'<div class="card"><h3>Options</h3>'+row('Échauffement',sel('wu',[0,1,2,3,4,5,6],function(v){return v?v+' série'+(v>1?'s':''):'Aucun'}))+row('Arrondi des charges',sel('st',[1,2.5,5],function(v){return v+' kg'}))+'</div>'
 +'<div id="clo"></div>'}
function clU(k,v){S.cl=Object.assign(clP(),S.cl||{});S.cl[k]=v;sv();clOut()}
function clOut(){var el=$('#clo');if(!el)return;var P=clP(),pl=advPlan(P);
 if(!pl.top){el.innerHTML='<div class="card m" style="text-align:center">Entre ton max pour voir les charges.</div>';return}
 var o='<div class="card" style="text-align:center"><small class="m">Top set · 1 × '+pl.top.reps+' · RPE '+fkg(pl.top.rpe)+'</small><h2 style="margin:6px 0;font-size:36px">'+fkg(pl.top.kg)+' kg</h2><small class="m">Calcul exact : '+fkg(pl.top.exact)+' kg · '+Math.round(pl.top.pct*1000)/10+' % du max</small></div>';
 if(pl.bo.length)o+='<div class="card" style="text-align:center"><small class="m">Back-off · '+pl.bo.length+' × '+pl.bo[0].reps+(pl.bo[0].dp?' · −'+fkg(pl.bo[0].dp)+' % du top set':'')+'</small><h2 style="margin:6px 0;font-size:36px">'+fkg(pl.bo[0].kg)+' kg</h2><small class="m">Calcul exact : '+fkg(pl.bo[0].exact)+' kg</small></div>';
 if(pl.wu.length)o+='<div class="card"><h3>Échauffement · '+pl.wu.length+' série'+(pl.wu.length>1?'s':'')+'</h3>'+pl.wu.map(function(w){return '<div class="row"><span class="m" style="width:auto;flex:1">'+Math.round(w.pct*100)+' % du top set</span><b>'+fkg(w.kg)+' kg × '+w.reps+'</b></div>'}).join('')+'</div>';
 el.innerHTML=o}
function advTogH(x,e){return ''}
function advRows(x){var e=S.act.exos[x],TG={w:['Échauf.','#8b94a3'],t:['Top set','#f59e0b'],b:['Back-off','#38e8ff']},o='<div class="row m" style="font-size:12px"><span style="width:56px;flex:0 0 56px"></span><b style="flex:1;text-align:center">KG</b><b style="flex:1;text-align:center">REPS</b><b style="width:56px;flex:0 0 56px;text-align:center">RPE</b><b style="width:46px"></b></div>';
 e.sets.forEach(function(s,j){var t=s.ty,g=TG[t]||['Série','#8b94a3'],hd=(j==0||(e.sets[j-1].ty!=t));
  o+='<div class="row"><span onclick="advDel('+x+','+j+')" style="width:56px;flex:0 0 56px;font-size:11px;font-weight:700;letter-spacing:.3px;color:'+g[1]+';cursor:pointer">'+g[0]+'</span>'
  +'<input type="number" inputmode="decimal" placeholder="kg" style="min-width:0" value="'+(s.kg===undefined?'':s.kg)+'" onchange="up('+x+','+j+',\'kg\',this.value)">'
  +'<input type="number" inputmode="decimal" placeholder="reps" style="min-width:0" value="'+(s.reps===undefined?'':s.reps)+'" onchange="up('+x+','+j+',\'reps\',this.value)">'
  +(t=='w'?'<span style="width:56px;flex:0 0 56px"></span>':'<input type="number" inputmode="decimal" step="0.5" placeholder="'+(s.tr||'RPE')+'" value="'+(s.rpe===undefined?'':s.rpe)+'" onchange="up('+x+','+j+',\'rpe\',this.value)" style="width:56px;flex:0 0 56px;padding:10px 6px">')
  +'<button class="ok '+(s.d?'on':'')+'" style="flex:0 0 46px;width:46px" onclick="val('+x+','+j+')">✓</button></div>'});
 var sec=!e.sets.some(function(s){return s.ty=='t'||s.ty=='b'}),bt=function(t,l){return '<button class="btn" style="padding:9px 4px;font-size:12px;margin:0" onclick="advAdd('+x+',\''+t+'\')">'+l+'</button>'};
 return o+'<div style="display:flex;gap:6px;margin-top:8px">'+bt('w','+ Échauf.')+(sec?bt('s','+ Série'):bt('t','+ Top set')+bt('b','+ Back-off'))+'</div><button class="btn" style="padding:9px 4px;font-size:12px;margin:6px 0 0" onclick="delLast('+x+')">Supprimer la dernière série</button>'}
function delLast(x){var e=S.act.exos[x];if(!e||e.sets.length<2){say('Garde au moins une série');return}var j=e.sets.length-1,s=e.sets[j],go=function(){e.sets.splice(j,1);sv();wR()};
 if(s.d||(s.kg!==undefined&&s.kg!=='')||(s.reps!==undefined&&s.reps!=='')||(s.sec!==undefined&&s.sec!=='')||(s.min!==undefined&&s.min!=='')||(s.kcal!==undefined&&s.kcal!==''))ask('Supprimer la dernière série ?',go);else go()}
function advAdd(x,ty){var e=S.act.exos[x],R={w:0,t:1,b:2},at=0,p=null;
 if(ty=='s'){var L=e.sets.filter(function(s){return s.ty!='w'}),q=L[L.length-1]||{};e.sets.push({kg:q.kg===undefined?'':q.kg,reps:q.reps===undefined?'':q.reps,d:false,tr:q.tr});sv();wR();return}
 e.sets.forEach(function(s,j){var r=s.ty?R[s.ty]:1;if(r<=R[ty])at=j+1;if(s.ty==ty)p=s});
 e.sets.splice(at,0,{kg:p&&p.kg!==undefined?p.kg:'',reps:p&&p.reps!==undefined?p.reps:'',d:false,ty:ty});sv();wR()}
function advDel(x,j){var e=S.act.exos[x];if(e.sets.length<2)return;ask('Retirer cette série ?',function(){e.sets.splice(j,1);sv();wR()})}
(function(){var t=pTrain;pTrain=function(){var h=t();return h.replace('onclick="calc1()">Calculateur 1RM</button>','onclick="calc1()">Calculateur 1RM</button><button class="btn" onclick="calcL()">Calculateur de charges</button>')}})();

var PGDEF={rm:'',tr:5,tp:6,bn:3,br:6,bp:10,wu:3,ns:3,nr:8,kf:''},PGIN='background:var(--c2);color:var(--t);border:2px solid #3a4150;border-radius:6px;padding:8px;font-size:16px;width:90px';
function blD(){S.bl=S.bl||{};S.bl.b=S.bl.b||[];return S.bl}
function blB(id){return blD().b.find(function(b){return b.id==id})}
function blSort(){return blD().b.slice().sort(function(a,b){return b.wk-a.wk})}
function pgAdd(t,n){var d=new Date(t);d.setDate(d.getDate()+n);return d.getTime()}
function blK(b,t){var k=Math.round((wkey(t||Date.now())-b.wk)/6048e5);return k>=0&&k<b.n?k:-1}
function blAct(t){var r=null;blSort().some(function(b){var k=blK(b,t);if(k>=0){r={b:b,k:k};return true}});return r}
function blEnd(b){return pgAdd(b.wk,7*b.n-1)}
function blDt(t){var d=new Date(t),m=d.getMonth()+1,j=d.getDate();return d.getFullYear()+'-'+(m<10?'0':'')+m+'-'+(j<10?'0':'')+j}
function blSub(b){var k=blK(b);return k>=0?'En cours · semaine '+(k+1)+' / '+b.n:(Date.now()<b.wk?'À venir':'Terminé')+' · '+b.n+' semaine'+(b.n>1?'s':'')}
function pgRo(x){return (x&&x.ro)||'p'}
function pgPlS(e){var o={top:null,bo:[],wu:[],sets:[]},st=stp(),rm=nIn(e.rm),kf=nIn(e.kf),ns=Math.max(1,Math.min(10,Math.floor(+e.ns||0)||1)),nr=Math.max(1,Math.round(+e.nr||1)),tp=Math.min(10,Math.max(5,+e.tp||8)),w=0,pc=0;
 if(kf>0)w=kf;else if(rm>0){pc=pctRM(nr,tp);w=rndK(rm*pc,st)}
 if(!(w>0))return o;
 for(var i=0;i<ns;i++)o.sets.push({reps:nr,kg:w,rpe:tp,pct:pc});
 var nw=Math.max(0,Math.min(6,Math.round(+e.wu||0)));if(nw)WUP[nw].forEach(function(a){o.wu.push({reps:a[1],kg:Math.max(st,rndK(w*a[0],st)),pct:a[0]})});
 return o}
function pgPl(e,ro){return ro&&ro!='p'?pgPlS(e):advPlan(Object.assign({},e,{st:stp()}))}
function pgOk(p,ro){return nIn(p.rm)>0||(!!ro&&ro!='p'&&nIn(p.kf)>0)}
function pgSum(e,ro){var pl=pgPl(e,ro),s;
 if(ro&&ro!='p'){if(!pl.sets.length)return 'Max ou charge à renseigner';s=pl.sets.length+' × '+pl.sets[0].reps+' à '+fkg(pl.sets[0].kg)+' kg · RPE '+fkg(pl.sets[0].rpe);if(pl.wu.length)s+=' · Échauf. '+pl.wu.length+' série'+(pl.wu.length>1?'s':'');return s}
 if(!pl.top)return 'Max à renseigner';
 s='Top set '+fkg(pl.top.kg)+' kg × '+pl.top.reps+' · RPE '+fkg(pl.top.rpe);
 if(pl.bo.length)s+=' · Back-off '+pl.bo.length+' × '+pl.bo[0].reps+' à '+fkg(pl.bo[0].kg)+' kg';
 if(pl.wu.length)s+=' · Échauf. '+pl.wu.length+' série'+(pl.wu.length>1?'s':'');return s}
function pgSets(e,ro){var pl=pgPl(e,ro),a=[];
 pl.wu.forEach(function(w){a.push({kg:w.kg,reps:w.reps,d:false,ty:'w'})});
 if(ro&&ro!='p'){pl.sets.forEach(function(z){a.push({kg:z.kg,reps:z.reps,d:false,tr:fkg(z.rpe)})});if(!a.length)a.push({kg:'',reps:'',d:false});return a}
 if(pl.top)a.push({kg:pl.top.kg,reps:pl.top.reps,d:false,ty:'t',tr:fkg(pl.top.rpe)});
 pl.bo.forEach(function(b){a.push({kg:b.kg,reps:b.reps,d:false,ty:'b'})});
 if(!a.length)a.push({kg:'',reps:'',d:false,ty:'t'});return a}
function blPlanX(i){var A=blAct();if(!A)return null;var x=A.b.x.find(function(z){return z.i==i});if(!x)return null;var p=x.w[A.k],ro=pgRo(x);return p&&pgOk(p,ro)?{p:p,ro:ro}:null}
function advOn(i){return !!blPlanX(i)}
function advInit(i){var q=blPlanX(i);return q?pgSets(q.p,q.ro):[{kg:'',reps:'',d:false}]}
function pgS(s){var k=nIn(s.kg)||0;return fkg(k)+'×'+(s.reps===''||s.reps===undefined?0:s.reps)+(s.rpe!==undefined&&s.rpe!==''?' @'+s.rpe:'')}
function pgB(B){if(!B.length)return '';var a=B[0],same=B.every(function(s){return s.kg==a.kg&&s.reps==a.reps});return same?B.length+'×'+a.reps+' @ '+fkg(nIn(a.kg)||0):B.map(pgS).join(' / ')}
function pgRes1(r,ro){var vol=Math.round(r.sets.reduce(function(a,s){return a+(nIn(s.kg)||0)*(nIn(s.reps)||0)},0));
 if(ro&&ro!='p')return {t:Date.now(),top:pgB(r.sets)||'—',bo:'—',wu:(r.ws||[]).length,vol:vol};
 var T=r.sets.filter(function(s){return s.ty=='t'}),B=r.sets.filter(function(s){return s.ty=='b'});
 return {t:Date.now(),top:T.map(pgS).join(' / ')||'—',bo:pgB(B)||'—',wu:(r.ws||[]).length,vol:vol}}
(function(){var t=wFin2;wFin2=function(a,ex,fb){var n=S.hist.length;t.apply(this,arguments);try{if(a&&S.hist.length>n)blRec(S.hist[S.hist.length-1],a.t0)}catch(er){}}})();
function blCard(){var A=blAct(),n=blD().b.length,sub=A?A.b.name+' · semaine '+(A.k+1)+' / '+A.b.n:(n?n+' bloc'+(n>1?'s':''):'Prépare tes blocs de force');
 return '<div class="card" onclick="blOpen()" style="display:flex;align-items:center;gap:12px;cursor:pointer">'+ci('grid',22)+'<div style="flex:1;min-width:0"><h3 style="margin:0">Blocs</h3><small class="m">'+esc(sub)+'</small></div><span class="m">›</span></div>'}
(function(){var t=nbList;nbList=function(){var h=t();return h.replace('</div>','</div>'+blCard())}})();
function blOpen(){var e=$('#bl');if(e)e.remove();var s=sheet('Blocs',blRoot());s.id='bl'}
function blRoot(){var L=blSort(),st=stp(),o='<div class="card" style="text-align:center"><b style="font-size:18px">Blocs</b><br><small class="m">Règle tes charges semaine par semaine : ton bench, ton squat et ton deadlift se préremplissent tout seuls à l’entraînement.</small></div>';
 L.forEach(function(b){o+='<div class="swr"><div class="swd" onclick="blDel(\''+b.id+'\')">Supprimer</div><div class="card" onclick="if(this.style.transform){this.style.transform=\'\';return}blView(\''+b.id+'\')" style="display:flex;align-items:center;gap:12px;cursor:pointer"><div style="flex:1;min-width:0"><h3 style="margin:0">'+esc(b.name)+'</h3><small class="m">'+blSub(b)+' · '+nbSD(b.wk)+' – '+nbSD(blEnd(b))+'</small></div><span class="m">›</span></div></div>'});
 if(!L.length)o+='<div class="card m" style="text-align:center">Aucun bloc pour l’instant.</div>';
 o+='<button class="btn r" onclick="blNew(0)">Nouveau bloc</button>';if(L.length)o+='<button class="btn" onclick="blNew(1)">Copier le dernier bloc</button>';
 return o+'<div class="card"><h3>Arrondi des charges</h3><div class="row"><span class="m" style="width:auto;flex:1">Charges au plus proche de</span><select onchange="clU(\'st\',this.value);blRef()" style="'+PGIN+'">'+[1,2.5,5].map(function(v){return '<option value="'+v+'"'+(st==v?' selected':'')+'>'+v+' kg</option>'}).join('')+'</select></div></div>'}
function blNew(cp){var D=blD(),L=blSort()[0],b={id:uid(),name:'Bloc '+(D.b.length+1),wk:L?wkey(pgAdd(blEnd(L),1)):wkey(Date.now()),n:4,x:[]};
 if(L){if(cp){b.n=L.n;b.x=JSON.parse(JSON.stringify(L.x)).map(function(x){x.r=[];return x})}}
 D.b.push(b);sv();blRef();blView(b.id)}
function blRef(){var a=$('#bl');if(a){var sc=a.querySelector('.sc'),y=sc.scrollTop;sc.innerHTML=blRoot();sc.scrollTop=y}
 var v=$('#blv');if(v){var b=blB(v.dataset.b);if(!b){v.remove();return}var s2=v.querySelector('.sc'),y2=s2.scrollTop;s2.innerHTML=blBody(b);s2.scrollTop=y2}}
function blView(id){var e=$('#blv');if(e)e.remove();var b=blB(id);if(!b)return;var s=sheet(b.name,blBody(b));s.id='blv';s.dataset.b=id;var bk=s.querySelector('.bar button');if(bk)bk.setAttribute('onclick','blVBack()')}
function blVBack(){var e=$('#blv');if(e)e.remove();blRef();nbRefresh()}
var BTK={},BTO={};
function blSel(b){var k=BTK[b.id];if(k===undefined)k=blK(b)>=0?blK(b):0;return Math.max(0,Math.min(b.n-1,k))}
function blTab(id,k){BTK[id]=k;blRef()}
function blBody(b){var q="'"+b.id+"'",k0=blK(b),sel=blSel(b),RL={p:'Primaire',s:'Secondaire',t:'Tertiaire'},
 o='<details class="card" '+(BTO[b.id]?'open':'')+' ontoggle="BTO[\''+b.id+'\']=this.open"><summary style="cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center"><span><b>Réglages du bloc</b><br><small class="m">'+blSub(b)+' · '+nbSD(b.wk)+' – '+nbSD(blEnd(b))+'</small></span><span class="m">▾</span></summary>'
 +'<input value="'+esc(b.name)+'" maxlength="40" oninput="blN('+q+',this.value)" style="font-weight:600;margin-top:10px">'
 +'<div class="row"><span class="m" style="width:auto;flex:1">Début (lundi)</span><input type="date" value="'+blDt(b.wk)+'" onchange="blStart('+q+',this.value)" style="width:150px"></div>'
 +'<div class="row"><span class="m" style="width:auto;flex:1">Nombre de semaines</span><select onchange="blNW('+q+',this.value)" style="'+PGIN+'">'+[1,2,3,4,5,6,7,8,9,10,11,12].map(function(v){return '<option value="'+v+'"'+(b.n==v?' selected':'')+'>'+v+'</option>'}).join('')+'</select></div>'
 +'<div class="two" style="margin-top:8px"><button class="btn" onclick="blShift('+q+',7)">Reporter d’une semaine</button><button class="btn" onclick="blShift('+q+',-7)">Avancer d’une semaine</button></div></details>';
 o+='<div style="display:flex;gap:6px;overflow-x:auto;margin:0 -14px 10px;padding:2px 14px 4px">';
 for(var k=0;k<b.n;k++)o+='<button onclick="blTab('+q+','+k+')" style="flex:0 0 auto;min-width:56px;padding:11px 12px;border-radius:8px;border:2px solid '+(k==sel?'#38e8ff':'#2a303b')+';background:'+(k==sel?'#0d2b33':'var(--c2)')+';color:'+(k==sel?'#38e8ff':'var(--t)')+';font-weight:700;font-size:14px;margin:0">S'+(k+1)+(k==k0?' ●':'')+'</button>';
 o+='</div><div class="m" style="margin:0 2px 8px;font-size:13px">Semaine '+(sel+1)+' · '+nbSD(pgAdd(b.wk,7*sel))+' – '+nbSD(pgAdd(b.wk,7*sel+6))+(sel==k0?' · en cours':'')+'</div>';
 if(!b.x.length)o+='<div class="card m" style="text-align:center">Ajoute les exercices que tu veux suivre : bench, squat, deadlift et leurs variantes (pause, close grip, sumo, front squat…).</div>';
 b.x.forEach(function(x,xi){var ro=pgRo(x),p=x.w[sel],rr=x.r&&x.r[sel]&&x.r[sel].length?x.r[sel][x.r[sel].length-1]:null;
  o+='<div class="swr"><div class="swd" onclick="blDelX(\''+b.id+'\','+xi+')">Supprimer</div><div class="card" onclick="if(this.style.transform){this.style.transform=\'\';return}blEd(\''+b.id+'\','+xi+','+sel+')" style="cursor:pointer"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h3 style="margin:0">'+esc(LIB[x.i].n)+'</h3><span class="m" style="font-size:12px;white-space:nowrap">'+RL[ro]+' ›</span></div><small class="m">'+pgSum(p,ro)+'</small>'+(rr?'<br><small style="color:#7ee787">Fait : '+(ro=='p'?'top '+rr.top+' · back-off '+rr.bo:rr.top)+'</small>':'')+'</div></div>'});
 return o+'<button class="btn r" onclick="blAddX('+q+')">+ Exercice</button><button class="btn" onclick="blExp('+q+')">'+(b.nb?'Mettre à jour le tableau du Carnet':'Exporter le suivi en tableau')+'</button><button class="btn d" onclick="blDel('+q+')">Supprimer le bloc</button>'}
function blN(id,v){var b=blB(id);if(!b)return;b.name=v.slice(0,40);var e=$('#blv');if(e){var t=e.querySelector('.bar b');if(t)t.textContent=b.name||'Bloc'}sv()}
function blStart(id,v){var b=blB(id),t=new Date(v+'T12:00:00').getTime();if(!b||isNaN(t))return;b.wk=wkey(t);sv();blRef()}
function blShift(id,d){var b=blB(id);if(!b)return;b.wk=wkey(pgAdd(b.wk,d)+3600000*12);sv();blRef()}
function blNW(id,v){var b=blB(id),n=+v;if(!b||!(n>0))return;
 var go=function(){b.n=n;b.x.forEach(function(x){while(x.w.length<n)x.w.push(JSON.parse(JSON.stringify(x.w[x.w.length-1]||PGDEF)));x.w.length=n;if(x.r)x.r.length=Math.min(x.r.length,n)});sv();blRef()};
 if(n<b.n)ask('Réduire le bloc supprime les dernières semaines. Continuer ?',go);else{go()}if(n<b.n)blRef()}
function blDel(id){var b=blB(id);if(!b)return;ask('Supprimer « '+b.name+' » ? Le tableau déjà exporté dans le Carnet reste.',function(){blD().b=blD().b.filter(function(x){return x.id!=id});sv();var e=$('#blv');if(e)e.remove();blRef();nbRefresh()})}
function blDelX(id,xi){var b=blB(id);if(!b||!b.x[xi])return;ask('Retirer « '+LIB[b.x[xi].i].n+' » du bloc ?',function(){b.x.splice(xi,1);sv();blRef()})}
function blAddX(id){var b=blB(id);if(!b)return;
 lib(function(i){if(LIB[i].c){say('Le cardio n’est pas géré dans les blocs');return}
  if(b.x.some(function(z){return z.i==i})){say('Cet exercice est déjà dans le bloc');return}
  var base=Object.assign({},PGDEF),ro=b.x.some(function(z){return pgRo(z)=='p'})?'s':'p';blSort().some(function(o){var z=o.x.find(function(z){return z.i==i});if(z){var p=z.w.slice().reverse().find(function(p){return pgOk(p,pgRo(z))});if(p){base=Object.assign({},PGDEF,JSON.parse(JSON.stringify(p)));ro=pgRo(z);return true}}});
  var w=[];for(var k=0;k<b.n;k++)w.push(JSON.parse(JSON.stringify(base)));b.x.push({i:i,ro:ro,w:w,r:[]});sv();blRef();blEd(id,b.x.length-1,0)})}
var BE=null;
function blCur(){if(!BE)return null;var b=blB(BE.b),x=b&&b.x[BE.x],p=x&&x.w[BE.k];return p?{b:b,x:x,p:p,k:BE.k,i:x.i}:null}
function blEd(id,xi,k){var b=blB(id);if(!b||!b.x[xi]||!b.x[xi].w[k])return;BE={b:id,x:xi,k:k};var e0=$('#pge');if(e0)e0.remove();
 var s=sheet('Semaine '+(k+1),blEBody());s.id='pge';var bk=s.querySelector('.bar button');if(bk)bk.setAttribute('onclick','blEBack()');blPrev()}
function blEBack(){var e=$('#pge');if(e)e.remove();BE=null;blRef()}
function blEre(){var C=blCur(),s=$('#pge');if(!C||!s)return;var sc=s.querySelector('.sc'),y=sc.scrollTop;sc.innerHTML=blEBody();sc.scrollTop=y;blPrev()}
function pgFam(i){var n=(LIB[i]&&LIB[i].n)||'';if(/^Soulevé de terre/.test(n)&&!/roumain|jambes tendues/.test(n)||/^Rack pull/.test(n))return ['Soulevé de terre','Soulevé de terre','Max soulevé de terre (kg)'];if(/^(Squat |Front squat)/.test(n)&&!/bulgare|pistol|goblet|zercher/.test(n))return ['Squat barre','Squat barre','Max squat (kg)'];if(LIB[i]&&LIB[i].g=='Pectoraux'&&/^(Développé|Spoto|Pin press|Floor press|Svend)/.test(n))return ['Développé couché compétition','Développé couché','Max compétition (kg)'];return null}
function pgPct(n){n=(n||'').toLowerCase();if(/front/.test(n))return 80;if(/box/.test(n))return 95;if(/barre haute/.test(n))return 92;if(/barre basse|sumo|blocs|rack pull|trap bar/.test(n))return 100;if(/déficit/.test(n))return 85;if(/squat|soulev/.test(n)&&/pause/.test(n))return 90;if(/squat|soulev/.test(n)&&/tempo/.test(n))return 85;return /serr/.test(n)?88:/longue/.test(n)?90:/pause/.test(n)?95:/tempo/.test(n)?88:/large/.test(n)?95:/incliné/.test(n)?80:90}
function blEBody(){var C=blCur();if(!C)return '';var e=C.p,i=C.i,k=C.k,ro=pgRo(C.x),
 f=function(l,kk){return '<div class="row"><span class="m" style="width:auto;flex:1">'+l+'</span><input inputmode="decimal" style="width:90px" value="'+esc(e[kk]===undefined?'':e[kk])+'" oninput="blU(\''+kk+'\',this.value)"></div>'},
 sel=function(l,kk,arr,fmt){return '<div class="row"><span class="m" style="width:auto;flex:1">'+l+'</span><select onchange="blU(\''+kk+'\',this.value)" style="'+PGIN+'">'+arr.map(function(v){return '<option value="'+v+'"'+(+e[kk]==v?' selected':'')+'>'+(fmt?fmt(v):v)+'</option>'}).join('')+'</select></div>'},
 rpe=sel('RPE visé','tp',[5,5.5,6,6.5,7,7.5,8,8.5,9,9.5,10]),
 fam=pgFam(i),cmp=fam?LIB.findIndex(function(L){return L.n==fam[0]}):-1,show=!!fam&&cmp>=0&&cmp!=i,cr='';
 if(show){var cx=C.b.x.find(function(z){return z.i==cmp});if(cx){var cp=cx.w[k];cr=cp&&nIn(cp.rm)>0?cp.rm:(cx.w.find(function(p){return nIn(p.rm)>0})||{}).rm||''}}
 return '<div class="card" style="text-align:center"><b>'+esc(LIB[i].n)+'</b><br><small class="m">Semaine '+(k+1)+' sur '+C.b.n+'</small></div>'
 +'<div class="card"><h3>Rôle</h3><div class="row"><span class="m" style="width:auto;flex:1">Type d’exercice</span><select onchange="blRole(this.value)" style="'+PGIN.replace('width:90px','width:130px')+'">'+[['p','Primaire'],['s','Secondaire'],['t','Tertiaire']].map(function(a){return '<option value="'+a[0]+'"'+(ro==a[0]?' selected':'')+'>'+a[1]+'</option>'}).join('')+'</select></div><small class="m">Primaire : top set et back-off. Secondaire et tertiaire : séries classiques.</small></div>'
 +(k>0?'<button class="btn" onclick="blCpPrev()">Copier la semaine précédente</button>':'')
 +'<div class="card"><h3>'+(ro=='p'?'Mon max':'Mon max (pour calculer la charge)')+'</h3>'+f('Max sur cet exercice (kg)','rm')+'</div>'
 +(show?'<div class="card"><h3>Pas de max sur cet exercice ?</h3><small class="m">Estimation depuis ton max de référence ('+esc(fam[0])+'). Le pourcentage varie d’une personne à l’autre : change-le si tu connais le tien.</small><div class="row"><span class="m" style="width:auto;flex:1">'+fam[2]+'</span><input id="pgrm" inputmode="decimal" style="width:90px" value="'+esc(e.ec!==undefined?e.ec:cr)+'" oninput="blU(\'ec\',this.value)"></div><div class="row"><span class="m" style="width:auto;flex:1">Pourcentage (%)</span><input id="pgpc" inputmode="decimal" style="width:90px" value="'+esc(e.ep!==undefined?e.ep:pgPct(LIB[i].n))+'" oninput="blU(\'ep\',this.value)"></div><button class="btn" onclick="blEst()">Estimer mon max</button></div>':'')
 +(ro=='p'?'<div class="card"><h3>Top set</h3>'+f('Répétitions','tr')+rpe+'</div>'
  +'<div class="card"><h3>Back-off</h3>'+f('Séries','bn')+f('Répétitions','br')+f('Baisse par rapport au top set (%)','bp')+'</div>'
  :'<div class="card"><h3>Séries</h3>'+f('Nombre de séries','ns')+f('Répétitions','nr')+rpe+f('Charge fixe (kg)','kf')+'<small class="m">Laisse la charge fixe vide pour la calculer depuis le max et le RPE.</small></div>')
 +'<div class="card"><h3>Échauffement</h3>'+sel('Nombre de séries','wu',[0,1,2,3,4,5,6],function(v){return v?v+' série'+(v>1?'s':''):'Aucune'})+'</div>'
 +'<div id="blo"></div>'+(k<C.b.n-1?'<button class="btn" onclick="blCpNext()">Appliquer à toutes les semaines suivantes</button>':'')+'<button class="btn d" onclick="blDelXE()">Retirer cet exercice du bloc</button>'}
function blDelXE(){var C=blCur();if(!C)return;ask('Retirer « '+LIB[C.i].n+' » du bloc ?',function(){C.b.x.splice(BE.x,1);sv();blEBack()})}
function blRole(v){var C=blCur();if(!C)return;C.x.ro=v;sv();blEre()}
function blU(kk,v){var C=blCur();if(!C)return;C.p[kk]=v;sv();blPrev()}
function blEst(){var C=blCur();if(!C)return;var a=nIn(($('#pgrm')||{}).value),p=nIn(($('#pgpc')||{}).value);if(!(a>0)||!(p>0)){say('Entre ton max de référence et un pourcentage');return}
 C.p.rm=String(Math.round(a*p/100*2)/2).replace('.',',');C.p.ec=String(($('#pgrm')||{}).value||'');C.p.ep=String(($('#pgpc')||{}).value||'');sv();blEre()}
function blCpPrev(){var C=blCur();if(!C||C.k<1)return;C.x.w[C.k]=JSON.parse(JSON.stringify(C.x.w[C.k-1]));sv();blEre()}
function blPrev(){var el=$('#blo'),C=blCur();if(!el||!C)return;var ro=pgRo(C.x),pl=pgPl(C.p,ro),o='';
 if(ro!='p'){if(!pl.sets.length){el.innerHTML='<div class="card m" style="text-align:center">Entre ton max ou une charge fixe pour voir les charges.</div>';return}
  o='<div class="card" style="text-align:center"><small class="m">'+pl.sets.length+' × '+pl.sets[0].reps+' · RPE '+fkg(pl.sets[0].rpe)+'</small><h2 style="margin:6px 0;font-size:36px">'+fkg(pl.sets[0].kg)+' kg</h2>'+(pl.sets[0].pct?'<small class="m">'+Math.round(pl.sets[0].pct*1000)/10+' % du max</small>':'')+'</div>'}
 else{
 if(!pl.top){el.innerHTML='<div class="card m" style="text-align:center">Entre ton max pour voir les charges.</div>';return}
 o='<div class="card" style="text-align:center"><small class="m">Top set · 1 × '+pl.top.reps+' · RPE '+fkg(pl.top.rpe)+'</small><h2 style="margin:6px 0;font-size:36px">'+fkg(pl.top.kg)+' kg</h2><small class="m">'+Math.round(pl.top.pct*1000)/10+' % du max</small></div>';
 if(pl.bo.length)o+='<div class="card" style="text-align:center"><small class="m">Back-off · '+pl.bo.length+' × '+pl.bo[0].reps+(pl.bo[0].dp?' · −'+fkg(pl.bo[0].dp)+' %':'')+'</small><h2 style="margin:6px 0;font-size:36px">'+fkg(pl.bo[0].kg)+' kg</h2></div>'}
 if(pl.wu.length)o+='<div class="card"><h3>Échauffement</h3>'+pl.wu.map(function(w){return '<div class="row"><span class="m" style="width:auto;flex:1">'+Math.round(w.pct*100)+' % de la charge de travail</span><b>'+fkg(w.kg)+' kg × '+w.reps+'</b></div>'}).join('')+'</div>';
 el.innerHTML=o}
function blExp(id){var b=blB(id);if(!b)return;var cols=['Semaine','Exercice','Prévu','Fait','Volume (kg)'],rows=[];
 for(var k=0;k<b.n;k++)b.x.forEach(function(x,xi){var ro=pgRo(x),p=x.w[k],pl=pgPl(p,ro),L=x.r&&x.r[k]||[],r=L.length?L[L.length-1]:null,pv='—',fa='—';
  if(ro=='p'){if(pl.top)pv='Top '+fkg(pl.top.kg)+'×'+pl.top.reps+' @'+fkg(pl.top.rpe)+(pl.bo.length?' + '+pl.bo.length+'×'+pl.bo[0].reps+' @ '+fkg(pl.bo[0].kg):'');if(r)fa='Top '+r.top+(r.bo!='—'?' + '+r.bo:'')}
  else{if(pl.sets.length)pv=pl.sets.length+'×'+pl.sets[0].reps+' @ '+fkg(pl.sets[0].kg)+' (RPE '+fkg(pl.sets[0].rpe)+')';if(r)fa=r.top}
  rows.push([xi?'':'S'+(k+1),LIB[x.i].n,pv,fa,r?String(L.reduce(function(a,z){return a+z.vol},0)):''])});
 if(!rows.length){say('Ajoute d’abord des exercices au bloc');return}
 var pg=b.nb&&nbP(b.nb),go=function(){if(pg){pg.cols=cols;pg.rows=rows;pg.t=Date.now()}else{pg={id:uid(),name:(b.name+' · suivi').slice(0,40),type:'table',t:Date.now(),cols:cols,rows:rows};nbL().push(pg);b.nb=pg.id}
  sv();var a=$('#blv'),c=$('#bl');if(a)a.remove();if(c)c.remove();nbOpen();nbView(pg.id)};
 if(pg)ask('Mettre à jour le tableau ? Tes modifications sur cette page seront remplacées.',go);else go()}

(function(){
 var st=document.createElement('style');
 st.textContent='.sx.dgs{transition:none !important;z-index:5;position:relative;background:#222b38 !important;box-shadow:0 10px 30px #000a,0 0 0 2px var(--r) !important}.sx.sh{transition:transform .18s}';
 document.head.appendChild(st);
 var t=pTrain;
 pTrain=function(){
  var h=t(),a=h.indexOf('<div class="swr"'),i=h.indexOf('onclick="calc1()"'),j=h.lastIndexOf('<button',i);
  if(a<0||j<a)return h;
  var cards=S.ses.map(function(s){
   var ex=s.exos.map(function(e){return esc(LIB[e.i].n)});
   return '<div class="card sx" data-sid="'+s.id+'" style="margin:0;flex:0 0 236px;scroll-snap-align:start;display:flex;flex-direction:column"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px"><h3 style="margin:0">'+esc(s.name)+'</h3><span style="display:flex;gap:6px"><button class="ico" onclick="dup(\''+s.id+'\')">⧉</button><button class="ico" onclick="delSes(\''+s.id+'\')">✕</button></span></div><div class="m" style="font-size:13px;margin:6px 0 12px;flex:1">'+(ex.length?ex.slice(0,4).join(' · ')+(ex.length>4?' …':''):'Aucun exercice')+'</div><button class="btn r" style="padding:10px;font-size:15px;margin:0 0 8px" onclick="wStart(\''+s.id+'\')">Commencer</button><button class="btn" style="padding:8px;font-size:14px;margin:0" onclick="ed(\''+s.id+'\')">Modifier</button></div>'}).join('');
  var sec=S.ses.length?'<div style="display:flex;justify-content:space-between;align-items:baseline;margin:14px 0 8px"><h3 style="margin:0">Mes séances</h3><small class="m">'+S.ses.length+'</small></div><div style="display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x proximity;scroll-padding-left:14px;margin:0 -14px 14px;padding:2px 14px 10px;-webkit-overflow-scrolling:touch;align-items:stretch">'+cards+'</div>':'';
  return h.slice(0,a)+sec+h.slice(j)};
 var ds=null;
 function items(){return [].slice.call(document.querySelectorAll('.sx[data-sid]'))}
 document.addEventListener('touchstart',function(e){
  var c=e.target.closest&&e.target.closest('.sx[data-sid]');
  if(!c||e.target.closest('input,button,select,textarea'))return;
  var tc=e.touches[0],all=items(),k=all.indexOf(c);
  ds={c:c,x:k,idx:k,x0:tc.clientX,y0:tc.clientY,on:0};
  ds.tm=setTimeout(function(){
   if(!ds)return;ds.on=1;c.classList.add('dgs');
   ds.rc=items().map(function(n){return n.getBoundingClientRect()});
   items().forEach(function(n){if(n!==c)n.classList.add('sh')});
   try{navigator.vibrate&&navigator.vibrate(25)}catch(_){}
  },380)
 },{passive:true,capture:true});
 document.addEventListener('touchmove',function(e){
  if(!ds)return;
  var tc=e.touches[0],dx=tc.clientX-ds.x0,dy=tc.clientY-ds.y0;
  if(!ds.on){if(Math.abs(dy)>10||Math.abs(dx)>10){clearTimeout(ds.tm);ds=null}return}
  e.preventDefault();e.stopPropagation();
  var all=items(),r=ds.rc,x=ds.x,w=r[x].width+10;
  ds.c.style.transform='translateX('+dx+'px)';
  var mid=r[x].left+r[x].width/2+dx,idx=0;
  r.forEach(function(q,i){var m=q.left+q.width/2;if(i>x&&m<mid)idx++;else if(i<x&&m<mid)idx++});
  ds.idx=idx;
  all.forEach(function(n,i){if(i==x)return;n.style.transform=(x<idx&&i>x&&i<=idx)?'translateX('+(-w)+'px)':(x>idx&&i>=idx&&i<x)?'translateX('+w+'px)':''})
 },{passive:false,capture:true});
 function end(e){
  if(!ds)return;clearTimeout(ds.tm);var d=ds;ds=null;
  if(!d.on)return;
  if(e&&e.stopPropagation)e.stopPropagation();
  if(d.idx!==d.x){var a=S.ses,m=a.splice(d.x,1)[0];a.splice(d.idx,0,m);sv()}
  R()
 }
 document.addEventListener('touchend',end,{capture:true});
 document.addEventListener('touchcancel',end,{capture:true});
})();

(function(){
 document.addEventListener('focusout',function(e){
  var t=e.target;if(!t||!/^(INPUT|TEXTAREA)$/.test(t.tagName))return;
  setTimeout(function(){try{if(document.activeElement===t)return;var v=t.value;t.value='';t.value=v}catch(_){}},0)
 },true);
 document.addEventListener('beforeinput',function(e){if(e.inputType==='historyUndo'||e.inputType==='historyRedo')e.preventDefault()},true);
})();

(function(){
 var st=document.createElement('style');
 st.textContent='.xh{display:flex;align-items:center;gap:6px;flex:1;min-width:0}.xch{background:none;border:0;color:var(--m);padding:6px 8px 6px 0;font-size:0;line-height:0;cursor:pointer}.xch svg{transition:transform .15s}.xch.on svg{transform:rotate(-90deg)}.xsum{font-size:13px;color:var(--m);margin-top:6px;cursor:pointer}'
 +'.xi{background:none;border:0;color:var(--m);font-size:15px;padding:0 4px;margin-left:2px;vertical-align:baseline}.xsw{background:#1b2330;color:var(--m);border:0;padding:8px 12px;font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;border-radius:6px;cursor:pointer}body.rup #rest{bottom:calc(var(--tbh,64px) + 8px) !important;left:10px !important;right:10px !important}body.wmin #rest{display:none !important}#wmini{position:fixed;left:10px;right:10px;z-index:6;display:none;align-items:center;gap:10px;padding:10px 14px;background:#141a22;border-left:4px solid var(--r);border-radius:6px;box-shadow:0 6px 20px #000b;cursor:pointer}#wmini b{font-size:15px}#wmini .wt{color:var(--r);font-weight:800;font-variant-numeric:tabular-nums}#wmini .wr{margin-left:auto;font-weight:700;font-variant-numeric:tabular-nums}';
 document.head.appendChild(st);
 var CH='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
 UP='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 15 12 9 18 15"/></svg>';
 function sum(e){var c=LIB[e.i].c,d=e.sets.filter(function(s){return s.d}),L=d[d.length-1],t=d.length+'/'+e.sets.length+' série'+(e.sets.length>1?'s':'');
  if(L){t+=' · '+(c?(L.min||0)+' min':stx(e.i,L))}return t}
window.exSwap=function(x){var a=S.act;if(!a||!a.exos[x])return;
  lib(function(i){var e=a.exos[x];if(i==e.i)return;
   var go=function(){e.i=i;e.adv=advOn(i);e.sets=advInit(i);e.col=false;e.rpe=0;sv();wR();say('Exercice remplacé pour cette séance')};
   var done=e.sets.some(function(s){return s.d||(s.kg!==''&&s.kg!==undefined)||(s.reps!==''&&s.reps!==undefined)||(s.sec!==''&&s.sec!==undefined)});
   if(done)ask('Remplacer cet exercice ? Les séries déjà saisies seront effacées. Ta séance enregistrée ne change pas.',go);else go()})};
 var w0=wR;
 wR=function(){w0();var a=S.act,el=$('#wk');if(!a||!el||!el.querySelector('.stats'))return;
  var bar=el.querySelector('.bar');
  if(bar&&!bar.querySelector('.wdn')){var b=document.createElement('button');b.className='ico wdn';b.innerHTML=CH;b.setAttribute('onclick','wMin()');b.style.cssText='margin-right:6px';bar.insertBefore(b,bar.firstChild);
   var tt=bar.children[1];if(tt)tt.style.cssText=(tt.style.cssText||'')+';flex:1;text-align:left'}
  [].slice.call(el.querySelectorAll('.sc > .card:not(.wu)')).forEach(function(card,x){var e=a.exos[x];if(!e)return;
   var hd=card.firstElementChild,nm=hd&&hd.firstElementChild;if(!hd||!nm)return;
   var wrap=document.createElement('div');wrap.className='xh';
   var ch=document.createElement('button');ch.className='xch'+(e.col?' on':'');ch.innerHTML=CH;ch.setAttribute('onclick','xTog('+x+')');
   hd.insertBefore(wrap,nm);wrap.appendChild(ch);wrap.appendChild(nm);
   nm.textContent=LIB[e.i].n+' ';nm.setAttribute('onclick','xTog('+x+')');nm.style.cursor='pointer';nm.style.flex='1';var ib=document.createElement('button');ib.className='xi';ib.textContent='ⓘ';ib.setAttribute('onclick','event.stopPropagation();exoD('+e.i+')');nm.appendChild(ib);
   var xb=hd.querySelector('button.ico:not(.xch)');if(xb&&!hd.querySelector('.xsw')){var sw=document.createElement('button');sw.className='xsw';sw.textContent='Remplacer';sw.setAttribute('onclick','exSwap('+x+')');var g=document.createElement('div');g.style.cssText='display:flex;gap:8px;align-items:center';hd.insertBefore(g,xb);g.appendChild(sw);g.appendChild(xb)}
   var rest=[].slice.call(card.children).slice(1);
   var body=document.createElement('div');body.className='xb';rest.forEach(function(n){body.appendChild(n)});card.appendChild(body);
   if(e.col){body.style.display='none';var sm=document.createElement('div');sm.className='xsum';sm.textContent=sum(e);sm.setAttribute('onclick','xTog('+x+')');card.insertBefore(sm,body)}});
  wApply()};
 xTog=function(x){var e=S.act&&S.act.exos[x];if(!e)return;e.col=!e.col;sv();wR()};
 var v0=val;
 val=function(x,j){v0(x,j);var e=S.act&&S.act.exos[x];if(e&&e.col===undefined&&e.sets.length&&e.sets.every(function(s){return s.d})){e.col=true;sv();wR()}};
 wMin=function(){if(!S.act)return;S.act.min=true;sv();wApply();rUp()};
 wMax=function(){if(!S.act)return;S.act.min=false;sv();wApply();rUp()};
 function mini(){var m=$('#wmini');if(!m){m=document.createElement('div');m.id='wmini';m.setAttribute('onclick','wMax()');document.body.appendChild(m)}return m}
 wApply=function(){var a=S.act,el=$('#wk'),m=$('#wmini');document.body.classList.toggle('wmin',!!(a&&a.min));
  if(!a||!a.min){if(el)el.style.display='';if(m)m.style.display='none';return}
  if(el)el.style.display='none';m=mini();var tb=document.querySelector('.tabs');m.style.bottom='calc('+((tb?tb.offsetHeight:60)+8)+'px)';m.style.display='flex';wMiniT()};
 function wMiniT(){var a=S.act,m=$('#wmini');document.body.classList.toggle('wmin',!!(a&&a.min));if(!m)return;if(!a||!a.min){m.style.display='none';return}
  var l=a.rest?Math.max(0,Math.ceil((a.rest.end-Date.now())/1000)):0;
  m.innerHTML='<b>'+esc(a.name)+'</b><span class="wt">'+fdur((Date.now()-a.t0)/1000)+'</span><span class="wr">'+(l>0?'Repos '+fdur(l):'')+'</span><span style="color:var(--m);display:flex">'+UP+'</span>';
  var r=$('#rest');if(r)r.style.display='none'}
 var t0=tick;
 tick=function(){t0();wMiniT();try{rUp()}catch(e){}};
 window.rUp=function(){var tb=document.querySelector('.tabs'),wk=$('#wk'),op=wk&&getComputedStyle(wk).display!='none';if(tb)document.body.style.setProperty('--tbh',tb.offsetHeight+'px');document.body.classList.toggle('rup',!op)};
 setInterval(function(){rUp();document.body.classList.toggle('wmin',!!(S.act&&S.act.min));if(S.act&&S.act.min)wMiniT();else if(!S.act){var m=$('#wmini');if(m)m.style.display='none'}},1000);
 var s0=wStart;
 wStart=function(id){s0(id);if(S.act&&!S.act.min)wApply()};

})();

try{applyTh()}catch(e){}

(function(){
 var K='#2563eb';
 var st=document.createElement('style');
 st.textContent=`html.lt{color-scheme:light;--t:#0f1b33;--m:#5b6b86;--bg:#f3f6fb;--c:#fff;--rt:#fff;--g:#16a34a;--tile:#eef2f8;--in:#eef2f8;--rad:#eef2f8;--grid:#c3cde0;--cal:#eef2f8;--calt:#5b6b86;--gold:#a16207;--pr:#d6334a;--boss:#c8243f}
html.lt body,html.lt .sheet{background:#f3f6fb!important;background-color:#f3f6fb!important;color:#0f1b33!important}
html.lt .card{background:#fff!important;border-color:#d7e0ee!important;box-shadow:0 1px 8px #1d3a7a14!important;color:#0f1b33}
html.lt .tabs{background:#fff!important;border-top:3px solid #2563eb!important}
html.lt .tabs button{color:#5b6b86}html.lt .tabs button.on{color:#2563eb!important;text-shadow:none!important}
html.lt h1,html.lt h2,html.lt h3,html.lt b,html.lt .stats b{color:#0f1b33}
html.lt .stats b,html.lt .bar b+*{color:#2563eb}
html.lt input,html.lt textarea,html.lt select{background:#eef2f8!important;color:#0f1b33!important;border-color:#d7e0ee!important}
html.lt .btn{background:#e6ecf5!important;color:#0f1b33!important}
html.lt .btn.r,html.lt .chip.p{background:linear-gradient(135deg,#2563eb,#1d4ed8)!important;color:#fff!important}
html.lt .pb{background:#e3e9f3!important}
html.lt .pb div{background:linear-gradient(90deg,#2563eb,#1d4ed8)!important}
html.lt .ico,html.lt .xsw,html.lt .xch{background:#e6ecf5!important;color:#33445f!important}
html.lt #wmini{background:#fff!important;border-color:#d7e0ee;box-shadow:0 6px 20px #1d3a7a30!important;color:#0f1b33}
html.lt #rest{background:#2563eb!important;color:#fff!important}html.lt #rest button{background:#ffffff30!important;color:#fff!important}
html.lt .xsum{color:#5b6b86}
html.lt .ok{background:#e6ecf5!important;color:#5b6b86!important}html.lt .ok.on{background:#16a34a!important;color:#fff!important}
html.lt::before{background:none!important}html.lt::after{background:#f3f6fb!important}
html.lt summary,html.lt small,html.lt .m{color:#5b6b86}
html.lt h1{color:#0f1b33!important}
html.lt #toast{background:#fff!important;color:#0f1b33!important;border:1px solid #d7e0ee!important;border-left:4px solid #2563eb!important;box-shadow:0 6px 20px #1d3a7a30!important}
html.lt .av b{background:#dbe4f2!important}
html.lt .bar button:not(.wdn){background:#2563eb!important;color:#fff!important}
html.lt .chip{background:#e6ecf5!important;color:#0f1b33!important}
html.lt .av,html.lt b.av{background:#dbe4f2!important}
html.lt .tabs i{color:inherit}
`;
 document.head.appendChild(st);
 var a=applyTh;applyTh=function(){a();var h=thSp(S.th||'#e2e8f0');document.documentElement.classList.toggle('lt',!!h.lt)};
 try{applyTh()}catch(e){}
})();
(function(){var c0=chars;chars=function(){var c=c0(),a=S.p&&S.p.w&&S.p.w.length?+S.p.w[S.p.w.length-1].w:0;if(a>0){var t=Object.values(S.pr||{}).map(function(x){return x.e}).sort(function(x,y){return y-x}).slice(0,5).reduce(function(x,y){return x+y},0)/5;c[0][1]=Math.min(100,Math.round(t/a/2*100))}return c}})();

var CNB=null,CNW={},CNS=null,CNRL={p:'Primaire',s:'Secondaire',t:'Tertiaire'},CNO={p:0,s:1,t:2};
function cnBlocs(){return blD().b.slice().sort(function(a,b){return a.wk-b.wk})}
function cnSel(){var L=cnBlocs();if(!L.length)return null;var b=CNB&&blB(CNB);if(b)return b;var A=blAct();b=A?A.b:L[L.length-1];CNB=b.id;return b}
function cnWk(b){var k=CNW[b.id];if(k===undefined){var c=blK(b);k=c>=0?c:0}return Math.max(0,Math.min(b.n-1,k))}
function cnSync(b){var P=b.x.find(function(x){return pgRo(x)=='p'});
 b.x.forEach(function(x){if(!(x.pc>0)||pgRo(x)=='p')return;
  for(var k=0;k<b.n;k++){if(!x.w[k])continue;var m=P&&P.w[k]?nIn(P.w[k].rm):0;x.w[k].kf=m>0?fkg(rndK(m*x.pc/100,stp())):''}})}
function cnChip(on,l,f){return '<button onclick="'+f+'" style="flex:0 0 auto;min-width:56px;padding:11px 12px;border-radius:8px;border:2px solid '+(on?'var(--r)':'#2a303b')+';background:var(--c2);color:'+(on?'var(--r)':'var(--t)')+';font-weight:700;font-size:14px;margin:0">'+l+'</button>'}
function cnB(id){CNB=id;cnRef()}
function cnK(k){var b=cnSel();if(b){CNW[b.id]=k;cnRef()}}
function cnOpen(){var e=$('#cn');if(e)e.remove();var s=sheet('Carnet',cnBody());s.id='cn'}
function cnRef(){var e=$('#cn');if(!e)return;var sc=e.querySelector('.sc'),y=sc.scrollTop;sc.innerHTML=cnBody();sc.scrollTop=y}
function cnBody(){var L=cnBlocs();
 if(!L.length)return '<div class="card" style="text-align:center"><b style="font-size:18px">Carnet</b><br><small class="m">Règle ton bloc une seule fois : tes séances se rangent ensuite toutes seules, semaine par semaine.</small></div><div class="card m" style="text-align:center">Aucun bloc réglé.</div><button class="btn r" onclick="cnSetup()">Régler le Bloc 1</button><button class="btn" onclick="nbOpen()">Notes et tableaux</button>';
 var b=cnSel(),k=cnWk(b),k0=blK(b),q="'"+b.id+"'",o='<div style="display:flex;gap:6px;overflow-x:auto;margin:0 -14px 8px;padding:2px 14px 4px">';
 L.forEach(function(z){o+=cnChip(z.id==b.id,esc(z.name),'cnB(\''+z.id+'\')')});
 o+=cnChip(false,'+','cnSetup()')+'</div><div style="display:flex;gap:6px;overflow-x:auto;margin:0 -14px 10px;padding:2px 14px 4px">';
 for(var w=0;w<b.n;w++)o+=cnChip(w==k,'S'+(w+1)+(w==k0?' ●':''),'cnK('+w+')');
 o+='</div><div class="m" style="margin:0 2px 8px;font-size:13px">'+esc(b.name)+' · Semaine '+(k+1)+' · '+nbSD(pgAdd(b.wk,7*k))+' – '+nbSD(pgAdd(b.wk,7*k+6))+(k==k0?' · en cours':'')+'</div>';
 var xs=b.x.map(function(x,xi){return {x:x,xi:xi}}).sort(function(a,c){return CNO[pgRo(a.x)]-CNO[pgRo(c.x)]||a.xi-c.xi});
 if(!xs.length)o+='<div class="card m" style="text-align:center">Aucun exercice dans ce bloc.</div>';
 xs.forEach(function(z){var x=z.x,ro=pgRo(x),p=x.w[k];if(!p)return;var R=x.r&&x.r[k]||[];
  o+='<div class="card" onclick="blEd(\''+b.id+'\','+z.xi+','+k+')" style="cursor:pointer'+(R.length?'':';border-style:dashed')+'"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h3 style="margin:0">'+esc(LIB[x.i].n)+'</h3><span class="m" style="font-size:12px;white-space:nowrap">'+CNRL[ro]+'</span></div>'
  +(ro=='p'&&nIn(p.rm)>0?'<small class="m">Max '+esc(String(p.rm))+' kg</small><br>':'')
  +R.map(function(r){return '<small style="color:#7ee787">Fait : '+(ro=='p'?'top '+r.top+(r.bo&&r.bo!='—'?' · back-off '+r.bo:''):r.top)+'</small><br>'}).join('')
  +'<small class="m">'+(R.length?'Prévu : ':'Pas encore fait · prévu : ')+pgSum(p,ro)+(x.pc>0?' · '+x.pc+' % du max primaire':'')+'</small></div>'});
 o+=b.cn?'<button class="btn r" onclick="cnSetup('+q+')">Réglage du bloc</button><button class="btn" onclick="blView('+q+')">Semaine par semaine (avancé)</button>':'<button class="btn r" onclick="blView('+q+')">Réglages du bloc</button>';
 return o+'<button class="btn" onclick="nbOpen()">Notes et tableaux</button>'}
function cnSetup(id){var b=id?blB(id):null,e0=$('#cns');if(e0)e0.remove();
 var L=cnBlocs(),La=L[L.length-1];
 CNS={id:b?b.id:null,n:b?b.n:4,wk:b?b.wk:(La?wkey(pgAdd(blEnd(La),1)+43200000):wkey(Date.now())),name:b?b.name:'Bloc '+(L.length+1),p:{},s:{pc:90},t:{pc:80}};
 var src=b||(La&&La.cn?La:null);
 if(src)['p','s','t'].forEach(function(r){var x=src.x.find(function(z){return z.cn&&pgRo(z)==r});if(x){CNS[r].i=x.i;if(r=='p'){var wv=x.w[b?0:x.w.length-1];CNS.p.m=String((wv&&wv.rm)||'');CNS.p.m0=b?CNS.p.m:undefined}else CNS[r].pc=x.pc||CNS[r].pc}});
 var s=sheet(b?'Réglage du bloc':'Nouveau bloc',cnSBody());s.id='cns'}
function cnSBody(){var d=CNS,sl=function(r,l){var z=d[r],nm=z.i!==undefined?esc(LIB[z.i].n):'Choisir un exo';
  return '<div class="card"><h3>'+l+'</h3><div onclick="cnPick(\''+r+'\')" style="display:flex;justify-content:space-between;align-items:center;gap:8px;background:var(--c2);border:2px solid #3a4150;border-radius:6px;padding:10px 12px;cursor:pointer;font-size:15px;margin-bottom:8px"><span style="min-width:0">'+nm+'</span><span class="m" style="font-size:12px;flex:0 0 auto">Changer</span></div>'
  +'<div class="row"><span class="m" style="width:auto;flex:1">'+(r=='p'?'Max (kg)':'% du max primaire')+'</span><input inputmode="decimal" value="'+esc((r=='p'?z.m:z.pc)||'')+'" oninput="cnV(\''+r+'\',this.value)" style="width:90px"></div>'
  +(r=='p'?'':'<div class="m" id="cnr'+r+'" style="margin-top:4px;font-size:13px"></div>')
  +(r!='p'&&z.i!==undefined?'<button class="btn" style="padding:8px;font-size:13px;margin:8px 0 0" onclick="cnClr(\''+r+'\')">Retirer cet exercice</button>':'')+'</div>'};
 setTimeout(cnRes,0);
 return '<div class="card" style="text-align:center"><b>Réglage du bloc</b><br><small class="m">Primaire : ton exo principal et ton max. Secondaire et tertiaire : un pourcentage de ce max, fixe pour tout le bloc.</small></div>'
  +sl('p','Primaire')+sl('s','Secondaire')+sl('t','Tertiaire')
  +'<div class="card"><h3>Bloc</h3><input value="'+esc(d.name)+'" maxlength="40" oninput="CNS.name=this.value" style="font-weight:600"><div class="row"><span class="m" style="width:auto;flex:1">Début (lundi)</span><input type="date" value="'+blDt(d.wk)+'" onchange="cnDt(this.value)" style="width:150px"></div><div class="row"><span class="m" style="width:auto;flex:1">Nombre de semaines</span><select onchange="CNS.n=+this.value" style="'+PGIN+'">'+[1,2,3,4,5,6,7,8,9,10,11,12].map(function(v){return '<option value="'+v+'"'+(d.n==v?' selected':'')+'>'+v+'</option>'}).join('')+'</select></div></div>'
  +'<button class="btn r" onclick="cnSave()">Enregistrer le bloc</button>'}
function cnSRe(){var e=$('#cns');if(!e)return;var sc=e.querySelector('.sc'),y=sc.scrollTop;sc.innerHTML=cnSBody();sc.scrollTop=y}
var CNL=['Développé couché compétition','Développé couché pause','Développé couché prise serrée','Spoto press','Pin press','Floor press','Squat compétition','Squat pause','Squat tempo','Squat barre haute','Front squat','Squat sur box','Soulevé de terre compétition','Soulevé de terre sumo','Soulevé de terre pause','Soulevé de terre déficit','Soulevé de terre depuis blocs','Soulevé de terre roumain'];
function cnPick(r){var fl=CNL.map(function(n){return LIB.findIndex(function(L){return L.n==n})}).filter(function(i){return i>=0});lib(function(i){CNS[r].i=i;cnSRe()},fl)}
function cnClr(r){delete CNS[r].i;cnSRe()}
function cnV(r,v){if(r=='p')CNS.p.m=v;else CNS[r].pc=v;cnRes()}
function cnDt(v){var t=new Date(v+'T12:00:00').getTime();if(!isNaN(t))CNS.wk=wkey(t)}
function cnRes(){if(!CNS)return;['s','t'].forEach(function(r){var el=$('#cnr'+r);if(!el)return;var m=nIn(CNS.p.m),pc=nIn(CNS[r].pc);
 el.innerHTML=m>0&&pc>0?'<b>'+fkg(rndK(m*pc/100,stp()))+' kg</b> = '+fkg(pc)+' % de '+fkg(m)+' kg':'Entre le max primaire et un pourcentage'})}
function cnSave(){var d=CNS;if(!d)return;var m=nIn(d.p.m);
 if(d.p.i===undefined){say('Choisis ton exercice primaire');return}
 if(!(m>0)){say('Entre ton max primaire');return}
 var ex=['p','s','t'].filter(function(r){return d[r].i!==undefined});
 for(var a=0;a<ex.length;a++){if(ex.slice(a+1).some(function(r){return d[r].i==d[ex[a]].i})){say('Un même exercice ne peut avoir qu’un seul rôle');return}
  if(ex[a]!='p'&&!(nIn(d[ex[a]].pc)>0)){say('Entre un pourcentage pour le '+CNRL[ex[a]].toLowerCase());return}}
 var D=blD(),b=d.id?blB(d.id):null,n=d.n;
 if(!b){b={id:uid(),name:(d.name||'Bloc').slice(0,40),wk:wkey(d.wk+43200000),n:n,x:[],cn:1};D.b.push(b)}
 else{b.name=(d.name||'Bloc').slice(0,40);b.wk=wkey(d.wk+43200000);
  if(n!=b.n){b.x.forEach(function(x){while(x.w.length<n)x.w.push(JSON.parse(JSON.stringify(x.w[x.w.length-1]||PGDEF)));x.w.length=n;if(x.r)x.r.length=Math.min(x.r.length,n)});b.n=n}}
 b.cn=1;
 b.x=b.x.filter(function(z){return !z.cn||ex.some(function(r){return d[r].i==z.i})});
 var BASE={p:{rm:String(d.p.m)},s:{rm:'',ns:4,nr:6,tp:7,wu:0},t:{rm:'',ns:3,nr:8,tp:7,wu:0}};
 ex.forEach(function(r){var x=b.x.find(function(z){return z.i==d[r].i}),fresh=!x;
  if(!x){x={i:d[r].i,ro:r,w:[],r:[],cn:1};for(var k=0;k<b.n;k++)x.w.push(Object.assign({},PGDEF,BASE[r]));b.x.push(x)}
  x.ro=r;x.cn=1;
  if(r=='p'){if(!fresh&&String(d.p.m)!==String(d.p.m0))x.w.forEach(function(p){p.rm=String(d.p.m)})}
  else x.pc=nIn(d[r].pc)});
 cnSync(b);sv();var e=$('#cns');if(e)e.remove();CNS=null;CNB=b.id;delete CNW[b.id];
 if($('#cn'))cnRef();else cnOpen()}
(function(){var t=pTrain;pTrain=function(){var h=t(),A=blAct(),n=blD().b.length,sub=A?A.b.name+' · semaine '+(A.k+1)+' / '+A.b.n:(n?n+' bloc'+(n>1?'s':''):'Règle ton premier bloc');
 return h.replace('onclick="nbOpen()"','onclick="cnOpen()"').replace(/(<h3 style="margin:0">Carnet<\/h3><small class="m">)[^<]*(<\/small>)/,'$1'+esc(sub)+'$2')}})();
(function(){var t=blRef;blRef=function(){t();cnRef()}})();
(function(){var t=blU;blU=function(kk,v){t(kk,v);var C=blCur();if(C&&kk=='rm'&&pgRo(C.x)=='p'){cnSync(C.b);sv()}}})();
(function(){var t=blCpPrev;blCpPrev=function(){t();var C=blCur();if(C){cnSync(C.b);sv()}}})();
function blCpNext(){var C=blCur();if(!C)return;ask('Remplacer les semaines suivantes par celle-ci ?',function(){for(var j=C.k+1;j<C.x.w.length;j++)C.x.w[j]=JSON.parse(JSON.stringify(C.p));cnSync(C.b);sv();say('Semaines suivantes mises à jour')})};
function cnToast(m){var d=document.createElement('div');d.style.cssText='position:fixed;left:14px;right:14px;bottom:90px;z-index:60;background:var(--c2);border:2px solid var(--r);border-left-width:5px;border-radius:8px;padding:12px 14px;font-size:14px;text-align:center;color:var(--t)';d.textContent=m;document.body.appendChild(d);setTimeout(function(){d.remove()},3600)}
function blRec(h,t0){var A=blAct(t0);if(!A)return;var ch=[];
 h.exos.forEach(function(r){var x=A.b.x.find(function(z){return z.i==r.i});if(!x||!pgOk(x.w[A.k],pgRo(x)))return;x.r=x.r||[];x.r[A.k]=x.r[A.k]||[];x.r[A.k].push(pgRes1(r,pgRo(x)));ch.push(CNRL[pgRo(x)])});
 if(ch.length){sv();setTimeout(function(){cnToast('Ajouté au carnet : '+A.b.name+' · S'+(A.k+1)+' · '+ch.join(', '));cnRef()},500)}};
window.CDOK=1;cClean();

var GMR=/⭐|🗝|✨|🎟|[Pp]laques?\b|[Ss]ceaux?\b|[Ff]ragments?\b|\bPM\b|[Qq]u[êe]tes?\b|[Bb]oss\b|\b[Rr]ang\b|[Pp]restige|[Dd]éfis?\b|[Cc]adeau|[Tt]roph[ée]|[Cc]artes?\b|[Nn]iveau|\bXP\b|\b[Gg]el\b|[Tt]ickets?\b|[Ss]emaine complète|[Tt]irages?\b|[Bb]adges?\b|[Tt]itres?\b|[Cc]adres?\b|PLAFOND|[Bb]oost|\b[Ss]ets?\b|[Dd]ébloqu|[Cc]ollection|\bRAGE\b/;
function gmTxt(t){t=String(t==null?'':t);if(GM())return t;return t.split(' · ').filter(function(x){return !GMR.test(x)}).join(' · ')}
var _toGm=toast;toast=function(t){var x=gmTxt(t);if(x.trim())return _toGm(x)};
var _sayGm=say;say=function(m){if(!GM()&&GMR.test(String(m||'')))return;return _sayGm(m)};window.alert=say;
var _RGm=R;R=function(){if(!GM()&&(tab=='quest'||tab=='shop'))tab='home';return _RGm.apply(this,arguments)};
function gmApply(){var ng=!GM();document.documentElement.classList.toggle('ng',ng);var b=document.getElementById('t-hero');if(b){var n=b.lastChild;if(n&&n.nodeType==3)n.nodeValue=ng?'Stats':'Héros';var ic=b.querySelector('svg');if(ic)ic.innerHTML=ng?'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>':'<path d="M20 4l-10 10M20 4h-5M20 4v5M8 16l-4 4M6 14l4 4"/>'}}
function gmSet(v){S.gm=!!v;sv();gmApply();if(!v&&hT2=='h')hT2='s';R();toast(v?'Mode de jeu activé':'Mode de jeu désactivé : suivi simple')}
function gmCard(){return `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><div><h3 style="margin:0">Mode de jeu</h3><small class="m">${GM()?'Quêtes, boss, rangs, boutique et récompenses.':'Désactivé : l’appli est un simple suivi de séances. Ta progression continue d’être comptée, tu la retrouves en le réactivant.'}</small></div><label class="gsw"><input type="checkbox" switch ${GM()?'checked':''} onchange="gmSet(this.checked)"><span></span></label></div></div>`}
(function(){var st=document.createElement('style');st.textContent='.gsw{position:relative;flex:none;width:52px;height:32px;display:inline-block}.gsw input{position:absolute;opacity:0;width:100%;height:100%;margin:0;z-index:1;cursor:pointer}.gsw span{position:absolute;inset:0;border-radius:16px;background:#3a4150;transition:background .2s}.gsw span:after{content:"";position:absolute;left:3px;top:3px;width:26px;height:26px;border-radius:50%;background:#fff;transition:transform .2s}.gsw input:checked+span{background:var(--g,#22c55e)}.gsw input:checked+span:after{transform:translateX(20px)}#gmc{position:fixed;inset:0;z-index:60;background:var(--bg);display:flex;flex-direction:column;justify-content:center;padding:24px 20px calc(24px + env(safe-area-inset-bottom,0px))}#gmc .card{text-align:left;cursor:pointer}';document.head.appendChild(st)})();
function gmFirst(){if(S.gm!==undefined)return;if((S.hist&&S.hist.length)||(S.ses&&S.ses.length)||(S.q&&S.q.stars)){S.gm=true;sv();return}
 if(document.getElementById('gmc'))return;var d=document.createElement('div');d.id='gmc';
 d.innerHTML=`<h1 style="margin:0 0 6px">Bienvenue sur Ascend</h1><p class="m" style="margin:0 0 18px">Comment veux-tu utiliser l’appli ? Tu pourras changer à tout moment dans Profil > Réglages.</p><div class="card" onclick="gmPick(true)"><h3 style="margin:0 0 4px">Avec le jeu</h3><small class="m">Quêtes, boss, rangs, cartes à collectionner et boutique : tes séances te font progresser.</small></div><div class="card" onclick="gmPick(false)"><h3 style="margin:0 0 4px">Juste le suivi</h3><small class="m">Un carnet de muscu simple : séances, chrono, stats et nutrition, sans le jeu.</small></div>`;
 document.body.appendChild(d)}
function gmPick(v){S.gm=!!v;sv();var d=document.getElementById('gmc');if(d)d.remove();gmApply();if(!v)hT2='s';R()}
gmApply();
document.addEventListener('DOMContentLoaded',function(){try{gmFirst()}catch(e){}});

