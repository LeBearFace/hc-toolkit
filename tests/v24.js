// node tests/v24.js $PWD/test/index.html : 2.4 — 🔎 vérificateur & base complète, courbe des addons, calculateurs Prière / Magie / Récolte
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900},acceptDownloads:true});const errs=[];let ok=0,ko=0;const T=(c,m)=>{if(c)ok++;else{ko++;console.log('KO',m)}};
p.on('pageerror',e=>errs.push(e.message));
const now=Math.floor(Date.now()/1000);const TABU=process.env.TABU||'/tmp/tabu/node_modules/tabulator-tables';
await p.route('**/*',r=>{const u=r.request().url();if(u.startsWith('file:'))return r.continue();
  if(/timeseries/.test(u)){const d=[...Array(30)].map((_,i)=>({timestamp:now-(30-i)*3600,avgHighPrice:600+i,avgLowPrice:560+i,highPriceVolume:100,lowPriceVolume:80}));return r.fulfill({contentType:'application/json',body:JSON.stringify({data:d})})}
  if(/cdn\.jsdelivr\.net\/npm\/tabulator-tables/.test(u)){const fp=TABU+'/dist/'+u.split('/dist/')[1];return r.fulfill({path:fp})}
  if(/hcwtoolkit/.test(u))return r.fulfill({contentType:'application/json',body:JSON.stringify({items:[{id:385,bestBid:540,bestAsk:640}]})});
  return r.abort()});
await p.goto('file://'+process.argv[2]+'?panel=0');await p.waitForTimeout(1200);
const r=await p.evaluate(async(now)=>{const o={};const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const add=(id,name,v,ha,lim,mem)=>{MAP[id]={id,name,icon:'x.png',value:v,highalch:ha,lowalch:Math.floor(ha*2/3),limit:lim||1000,members:mem!==false};BYNAME[name.toLowerCase()]=id};
  add(385,'Shark',1000,600,10000);add(383,'Raw shark',800,480,10000);add(536,'Dragon bones',1,0,7500);add(526,'Bones',1,0,7500,false);add(1201,'Rune kiteshield',54400,32640,70);
  add(440,'Iron ore',17,10,13000,false);add(1515,'Yew logs',160,96,13000);add(9999,'Mystery N/A thing',5,3,100);add(1615,'Dragonstone',17000,10200,10000);add(1702,'Dragonstone amulet',17625,10575,10000);add(1704,'Amulet of glory',17625,10575,10000);
  add(564,'Cosmic rune',100,60,25000);add(555,'Water rune',4,2,25000,false);add(557,'Earth rune',4,2,25000,false);add(561,'Nature rune',180,108,18000);
  const L={385:[580,540],383:[300,280],536:[2500,2450],526:[110,100],1201:[33000,32500],440:[120,110],1515:[300,290],1702:[16000,15500],1704:[17500,17000],564:[110,105],555:[5,4],557:[5,4],561:[180,175]};
  for(const [id,[hi,lo]] of Object.entries(L)){LAT[id]={high:hi,low:lo,highTime:now-120,lowTime:now-300};D24[id]={avgHighPrice:hi,avgLowPrice:lo,highPriceVolume:50000,lowPriceVolume:40000};H1[id]={avgHighPrice:hi,avgLowPrice:lo,highPriceVolume:2000,lowPriceVolume:1500}}
  LAT[1515].highTime=now-3*86400;LAT[1515].lowTime=now-3*86400;D24[1201]={avgHighPrice:33000,avgLowPrice:32500,highPriceVolume:300,lowPriceVolume:300};
  natPrice=180;OS_LAT[385]={high:1200,low:1150};lastUpdate=Date.now();
  SHOPS.push({shop:'Test fish shop',item:'Shark',price:500,stock:5,delta:10});
  RECIPES.length=0;RECIPES.push(
    {out:'Shark',nm:'Shark',mats:[{n:'Raw shark',q:1}],sk:[{n:'Cooking',l:80,xp:210}],oq:1,ticks:4,fac:'Cooking range'},
    {out:'',nm:'Dragon bones',mats:[{n:'Dragon bones',q:1}],sk:[{n:'Prayer',l:1,xp:72}],oq:1,ticks:0,fac:''},
    {out:'',nm:'Dragon bones',mats:[{n:'Dragon bones',q:1}],sk:[{n:'Prayer',l:1,xp:252}],oq:1,ticks:0,fac:'Gilded altar, Wilderness chaos altar'},
    {out:'',nm:'Dragon bones',mats:[{n:'Dragon bones',q:1}],sk:[{n:'Prayer',l:1,xp:288}],oq:1,ticks:0,fac:'Ectofuntus'},
    {out:'',nm:'Asyn remains',mats:[{n:'Yew logs',q:1}],sk:[{n:'Firemaking',l:65,xp:255},{n:'Prayer',l:1,xp:79.5}],oq:1,ticks:0,fac:"Mort'ton funeral pyre · Tinderbox"},
    {out:'Amulet of glory',nm:'Amulet of glory',mats:[{n:'Dragonstone amulet',q:1},{n:'Cosmic rune',q:1},{n:'Water rune',q:15},{n:'Earth rune',q:15}],sk:[{n:'Magic',l:68,xp:78}],oq:1,ticks:3,fac:''},
    {out:'Air orb',nm:'Air orb',mats:[{n:'Cosmic rune',q:3}],sk:[{n:'Magic',l:66,xp:76}],oq:1,ticks:3,fac:'Obelisk of Air'});
  empTx={a:['hc','Bearmoule',385,0,1,1000,545,(now-5*3600)*1000],b:['hc','Bearmoule',385,0,0,1000,590,(now-2*3600)*1000],c:['osrs','Caporal',385,0,1,10,1100,(now-3600)*1000]};
  empBanks={Bearmoule:{w:WORLD,bank:{t:Date.now(),items:{Shark:2000,'Dragon bones':300}}}};
  // ---- base complète
  tab='db';render();await wait(80);const host=()=>document.getElementById('alertsHost');
  o.view=/Vérificateur de prix/.test(host().textContent)&&/Base complète/.test(host().textContent);
  o.allItems=new RegExp(Object.keys(MAP).length+' objets affichés').test(host().textContent.replace(/\s/g,' '));
  const R=dbRow(385);o.exact=R.hi===580&&R.lo===540&&R.a24===560&&R.margin===40&&R.alch===600-580-180&&R.shopP===500&&R.shopVsGe===80&&R.os===1150;
  o.addons=R.bank===2000&&R.txN===2&&R.txB===545&&R.txS===590&&R.txP===45000&&R.dVol===2000/90000;
  o.na=dbRow(9999).hi===null&&/Mystery N\/A thing/.test(host().textContent);
  const names=()=>dbAll().map(r=>r.name);
  db.have='none';o.fNone=names().includes('Mystery N/A thing')&&!names().includes('Shark');
  db.have='stale';o.fStale=names().includes('Yew logs')&&!names().includes('Shark');
  db.have='mine';o.fMine=dbAll().length===2;db.have='all';
  db.set='tout';o.allCols=dbCols().length===DB_COLS.length;
  db.sort='hi';db.dir=-1;o.sortHi=names()[0]==='Rune kiteshield';db.dir=1;o.sortAsc=/Water rune|Earth rune/.test(names()[0]);o.naLast=names().slice(-1)[0]==='Mystery N/A thing';
  db.q='385';o.byId=dbAll().length===1;db.q='';
  db.set='perso';db.cols=['hi','txP'];o.perso=dbCols().length===2;db.sort='v24';db.dir=-1;
  render();await wait(50);
  o.noNaN=!/NaN|undefined|Infinity/.test(host().textContent);
  // ---- tableau avancé (Tabulator)
  db.set='prix';db.cols=null;db.grp='';tab='db';render();for(let i=0;i<40&&!(window.Tabulator&&dbGrid&&document.querySelector('#dbGrid .tabulator-row'));i++)await wait(100);
  o.tabu=!!window.Tabulator&&!!dbGrid&&document.querySelectorAll('#dbGrid .tabulator-row').length>0;
  if(o.tabu){o.gridAll=dbGrid.getDataCount()===Object.keys(MAP).length;o.catCol=dbGrid.getColumn('cat')!=null&&dbRow(385).cat==='🍖 Nourriture'&&dbRow(383).cat.startsWith('🐟')&&dbRow(536).cat.startsWith('🦴')&&dbRow(561).cat.startsWith('🔮')&&dbRow(1201).cat.startsWith('🛡️')&&dbRow(440).cat.startsWith('⛏️');
    dbGrid.setHeaderFilterValue('hi','>10000');await wait(150);o.hdrGt=dbGrid.getDataCount('active')===3; // kiteshield, amulet, glory
    dbGrid.setHeaderFilterValue('hi','100-600');await wait(150);o.hdrRange=dbGrid.getData('active').every(d=>d.hi>=100&&d.hi<=600)&&dbGrid.getDataCount('active')===7;
    dbGrid.setHeaderFilterValue('hi','');dbGrid.setHeaderFilterValue('cat','minerais');await wait(150);o.hdrTxt=dbGrid.getDataCount('active')===1;dbGrid.clearHeaderFilter();await wait(100);
    dbGrid.setSort([{column:'mem',dir:'asc'},{column:'hi',dir:'desc'}]);await wait(100);const d=dbGrid.getData('active');o.multiSort=d[0].mem===false&&d[0].hi>=d[1].hi||d[0].mem===true;
    db.grp='cat';render();for(let i=0;i<30&&!document.querySelector('#dbGrid .tabulator-group');i++)await wait(100);o.groups=document.querySelectorAll('#dbGrid .tabulator-group').length>=6&&/objets/.test(document.querySelector('#dbGrid .tabulator-group').textContent);
    db.grp='fresh';render();for(let i=0;i<30&&!document.querySelector('#dbGrid .tabulator-group');i++)await wait(100);o.grpFresh=/périmé/.test(document.getElementById('dbGrid').textContent)&&/jamais/.test(document.getElementById('dbGrid').textContent);db.grp='';
    render();for(let i=0;i<30&&!document.querySelector('#dbGrid .tabulator-row');i++)await wait(100);
    document.querySelector('#dbGrid .tabulator-row').click();await wait(200);o.rowOpens=!document.getElementById('drawer').hidden;document.getElementById('close')&&document.getElementById('close').click()}
  // ---- vérificateur
  db.vq='Shark';db.vs='buy';db.vp='700';db.vn='100';o.vKo=/Mauvais prix/.test(dbVerdict())&&/12 000/.test(dbVerdict().replace(/ /g,' '));
  db.vp='560';o.vPat=/À vérifier/.test(dbVerdict())&&/patiente/.test(dbVerdict())&&/Test fish shop/.test(dbVerdict());db.vq='Raw shark';db.vp='290';o.vGood=/Bon prix/.test(dbVerdict());db.vq='Shark';
  db.vp='520';o.vShop=/Test fish shop/.test(dbVerdict())===false; // 520 < prix PNJ 500 ? non : 500 < 520 → doit apparaître
  o.vShop=/Test fish shop/.test(dbVerdict());
  db.vs='sell';db.vp='400';o.vSellAlch=/Mauvais prix/.test(dbVerdict())&&/L'alchimie paie plus|laissés sur la table/.test(dbVerdict());
  db.vq='Rune kiteshield';db.vp='33500';db.vn='1';o.vAlch=/alchimie paie plus/.test(dbVerdict())===false;
  db.vq='nimporte';o.vUnknown=/Objet inconnu/.test(dbVerdict());
  const n=dbAll().length;o.csvRows=n===Object.keys(MAP).length;
  // ---- courbe
  await openItem(385);await wait(400);const ch=document.getElementById('chart');
  o.purple=(ch.innerHTML.match(/#a259ff/g)||[]).length>=3&&/Ton achat/.test(ch.innerHTML)&&/Ta vente/.test(ch.innerHTML)&&!/Caporal/.test(ch.innerHTML);
  o.blue=/#1f6fd1/.test(ch.innerHTML)&&/offre d'achat HCW/.test(ch.innerHTML);
  o.alchLine=/alch net/.test(ch.innerHTML);o.legend=ch.querySelectorAll('[data-chopt]').length>=4;
  const cb=ch.querySelector('[data-chopt="mine"]');cb.checked=false;cb.dispatchEvent(new Event('change',{bubbles:true}));await wait(300);
  o.toggle=!/Ton achat/.test(document.getElementById('chart').innerHTML);chOpt.mine=true;store.set('chOpt',chOpt);
  document.getElementById('close')&&document.getElementById('close').click();
  // ---- calculateurs
  tab='cx';cx.t='pray';cx.prof='xp';cx.budget=100;cx.minVol=0;cx.mine=false;cx.q='';render();await wait(80);let txt=host().textContent;
  o.pray=/Prière/.test(txt)&&/autel doré/.test(txt)&&/Ectofuntus/.test(txt)&&/enterrer/.test(txt)&&!/Asyn/.test(txt)&&!/chaos altar/i.test(txt);
  const PR=cxRows('Prayer');const g=PR.find(x=>/autel/.test(x.label));o.prayCalc=g&&g.xp===252&&g.cost===2500&&Math.abs(g.gpxp-(2500)/252)<1e-9;
  cx.t='magic';render();await wait(80);txt=host().textContent;o.magic=/Amulet of glory/.test(txt)&&!/Air orb/.test(txt)&&/High Level Alchemy/.test(txt);
  const M=cxRows('Magic').find(x=>x.label==='Amulet of glory');o.magicCost=M&&M.cost===16000+110+15*5+15*5&&M.rev===17000;
  const A=cxAlchRows().find(x=>x.label==='Rune kiteshield');o.alchCalc=A&&A.profit===32640-33000-180&&A.aph<=70/4;
  cx.t='gather';cx.prof='gp';render();await wait(80);txt=host().textContent;o.gather=/Iron ore/.test(txt)&&/Yew logs/.test(txt)&&/Raw shark/.test(txt);
  const G=cxGatherRows().find(x=>x.n==='Iron ore');o.gatherCalc=G&&G.sp===110&&Math.abs(G.gpxp-(-110/35))<1e-9;
  const inp=document.querySelector('[data-cxg="Iron ore"]');inp.value='2000';inp.dispatchEvent(new Event('change',{bubbles:true}));await wait(80);
  o.gatherEdit=cx.gr['Iron ore']===2000&&cxGatherRows().find(x=>x.n==='Iron ore').aph===2000;
  document.querySelector('[data-cxgr]').click();await wait(50);o.gatherReset=!Object.keys(cx.gr).length;
  cx.t='magic';cx.prof='gp';render();await wait(80);{const th=[...document.querySelectorAll('table.eqt thead th')].find(h=>/Vol\. 24 h/.test(h.textContent));th.click();await wait(30);const v=[...th.closest('table').tBodies[0].rows].map(r=>cellNum(r.cells[9].textContent.trim()));o.genSort=v.length>1&&v.every((x,i)=>!i||v[i-1]>=x)}
  cx.t='best';render();await wait(80);txt=host().textContent;o.best=/24 compétences/.test(txt)&&/Agilité|Agility/.test(txt)&&/Prière/.test(txt);
  cx.t='cook';render();await wait(80);o.cookStill=/Shark/.test(host().textContent)&&!!document.querySelector('[data-cxk="burn"]');
  o.noNaN2=!/NaN|undefined/.test(host().textContent);o.rail=SPACES.find(x=>x[0]==='hv')[3][0]==='db';
  return o},now);
for(const [k,v] of Object.entries(r))T(v,k);
// export CSV réel
await p.evaluate(()=>{tab='db';render()});const [dl]=await Promise.all([p.waitForEvent('download'),p.click('[data-dba="csv"]')]);
const fs=require('fs');const csv=fs.readFileSync(await dl.path(),'utf8');T(/^\ufeffObjet;ID;Membre;Catégorie;Fabriqué par;Prix haut/.test(csv)&&csv.split('\r\n').length===16&&/"Shark";385;"membre";"🍖 Nourriture";"Cuisine";580;540/.test(csv),'CSV : '+csv.split('\r\n').slice(0,2).join(' | '));
await p.setViewportSize({width:560,height:900});for(const t of ['db','cx']){await p.evaluate(t=>{tab=t;render()},t);await p.waitForTimeout(120);T(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),'560 px : '+t)}
T(!errs.length,'erreurs JS : '+errs.join(' | '));console.log(`2.4 : ${ok} OK, ${ko} KO`);await b.close();process.exit(ko?1:0)})();
