/* Grind sizes. Every grinder shares one micron scale, so a size can move between grinders and a bean's details can shift it.
   a = the grinder's published setting at 180, 380, 410, 690 and 930 microns (null where the range is cut off by the end of the dial). Source: honestcoffeeguide.com
   The direction of each bean effect follows published guidance. The sizes in percent are this app's own starting estimates. */
const Grind=(()=>{
const AT=[180,380,410,690,930],LV=[345,442,540,605,702,800,280]; // microns for each grind level in data.js
const ANCHOR={c2:[6,12,13,22,29],c3:[5,10,11,19,24],c40:[7,13,16,26,34],ku:[2.4,5,5.4,9.1,null],k6:[22,45,49,82,110],df54:[8,30,35,67,null],ode:[1,2,2.2,6,8.1],enc:[0,5,7,19,28],
jultra:[74,154,167,281,378],zp6:[0,1.5,1.9,5,7.6],qair:[16,33,37,61,82],j1z:[20,42,46,77,103],c3esp:[17,33,37,62,82],s3:[0,.5,1,4.2,6.9],phantox:[1.8,3.8,4.1,6.9,9.3],p2:[17,35,39,65,86],javap:[2,4,5,null,12],skerton:[1,null,2,null,5]};
const pts=g=>g.a?AT.map((u,i)=>[u,g.a[i]]).filter(p=>p[1]!==null):[6,0,1,2,3,4,5].filter(i=>g.v[i]!=null).map(i=>[LV[i],g.v[i]]);
const line=(P,x,i,o)=>{let k=1;while(k<P.length-1&&x>P[k][i])k++;const a=P[k-1],b=P[k];return a[o]+(x-a[i])*(b[o]-a[o])/((b[i]-a[i])||1)};
const round=(x,s)=>+(Math.round(x/s)*s).toFixed(2);
const toSet=(g,um)=>Math.max(g.a&&g.a[0]<1?0:g.step,round(line(pts(g),um,0,1),g.step)),toUm=(g,v)=>Math.max(60,Math.round(line(pts(g),v,1,0)));
const ROAST={Light:[-7,'Light roast is dense and slow to extract'],'Light-medium':[-3.5,'Medium-light roast is fairly dense'],Medium:[0,'Medium roast is the reference'],'Medium-dark':[4,'Medium-dark roast extracts a little faster'],Dark:[8,'Dark roast is porous and extracts fast']};
const PROCESS={Washed:[0,'Washed is the reference'],Honey:[1.5,'Honey sits between washed and natural'],Natural:[3,'Naturals usually do better slightly coarser'],Anaerobic:[4,'Anaerobic coffees extract readily',1],'Co-ferment':[4,'Co-ferments extract readily',1],'Wet-hulled':[0,'Little is published for wet-hulled, so the range is wider',1],Mixed:[0,'Mixed processes, so the range is wider',1]};
const SPECIES={Arabica:[0,''],Robusta:[3,'Robusta turns harsh when ground too fine'],'Arabica and Robusta':[1.5,'Some Robusta in the blend'],Liberica:[0,'Little is published for Liberica, so the range is wider',1]};
// varieties with a published grind effect. Others are saved and shown but do not move the number
const DENSE=/ge[iy]?sha|pacamara/i,ETHIOPIA=/heirloom|landrace|ethiopia|7411\d|74158|kurume|dega|wolisho|wush/i;
const VARIETIES=['Heirloom','Gesha','Bourbon','Red Bourbon','Yellow Bourbon','Pink Bourbon','Typica','Caturra','Catuai','Red Catuai','Yellow Catuai','Castillo','Colombia','SL28','SL34','Ruiru 11','Batian','Mundo Novo','Pacamara','Maragogipe','Pacas','Catimor','Sarchimor','74110','74112','74158','Kurume','Dega','Wolisho','Wush Wush','Sidra','Chiroso','Tabi','Java','Villa Sarchi','Typica Mejorado','Laurina','Lempira','Parainema','Marsellesa','Obata','Icatu','Catucai','Arara','Ateng','Sigararutang','Tim Tim','S795','Jember','Robusta','Barako'];
// tasting notes only fill in a roast or process you did not give
const HINT=[['roast','Dark',/smok|tobacco|ash|char|burnt|dark choc|bittersweet|molasses|liquorice|licorice|roasty/i],['roast','Medium',/chocolate|cocoa|nut|almond|hazel|peanut|caramel|toffee|brown sugar|praline|biscuit|malt/i],['roast','Light',/floral|jasmine|bergamot|citrus|lemon|lime|orange|grapefruit|tea|berr|peach|apricot|apple|stone fruit|tropical|mango|lychee/i],['process','Anaerobic',/ferment|rum|boozy|liqueur|whisk|cinnamon|bubblegum|yog/i],['process','Natural',/wine|jam|blueberr|strawberr|dried fruit|raisin|funky/i]];
/* how far the right size drifts from a bean's best weeks, in percent. Fresh gas pushes it coarser, later it goes finer */
const age=(d,es)=>d==null||d<0?0:d<4?3:d<7?1.5:d<=(es?14:21)?0:es?-Math.min(8,(d-14)/7*1.5):-Math.min(5,(d-21)/7);
const ageWord=d=>d+(d===1?' day':' days')+' after roasting';
const alt=x=>{const n=(String(x||'').replace(/,(?=\d{3})/g,'').match(/\d{3,4}/g)||[]).map(Number);return n.length?Math.round(n.reduce((a,b)=>a+b)/n.length):0};
/* base microns from the recipe, then the bean's details */
function baseline(b,lv,days){if(!b)return null;const es=lv===6,um0=LV[lv]??605,why=[],text=[b.flavours,b.notes].filter(Boolean).join(', ');let w=es?4:5,known=0,roast=b.roast,process=b.process==='Blend'?'Mixed':b.process==='Decaf'?'':b.process;const decaf=b.decaf||b.process==='Decaf',add=(p,t)=>{if(t)why.push([p,t])};
 for(const [k,v,re] of HINT){if(k==='roast'&&!roast&&re.test(text)){roast=v;add(ROAST[v][0],`Tasting notes suggest a ${v.toLowerCase()} roast`);w+=2;known=1}if(k==='process'&&!process&&re.test(text)){process=v;add(PROCESS[v][0],`Tasting notes suggest ${v==='Natural'?'a natural':'an anaerobic'} process`);w+=1.5;known=1}}
 if(ROAST[b.roast]){add(...ROAST[b.roast]);known=1}if(PROCESS[b.process]||b.process==='Blend'){const q=PROCESS[process];add(q[0],q[1]);if(q[2])w+=1.5;known=1}
 const sp=SPECIES[b.species];if(sp){if(sp[1])add(sp[0],sp[1]);if(sp[2])w+=1.5;known=1}
 const m=alt(b.altitude);let dens=0;if(m>=1500){dens-=3;add(-3,`Grown at ${m} m, so the seeds are denser`);known=1}else if(m&&m<1000){dens+=3;add(3,`Grown at ${m} m, so the seeds are softer`);known=1}else if(m)known=1;
 if(DENSE.test(b.variety||'')){const p=dens<0?-1:-3;dens+=p;add(p,`${b.variety} seeds are dense`);known=1}else if(ETHIOPIA.test([b.variety,b.origin].join(' '))){add(0,'Advice on Ethiopian coffees is split between finer and coarser, so the range is wider');w+=2;known=1}else if(b.variety)known=1;
 if(decaf){add(4,'Decaf is brittle and makes more fines. Advice is split, so the range is wider');w+=2;known=1}
 if(!known)return null;const ap=age(days,es);if(ap)add(ap,`Beans are ${ageWord(days)}`);
 const pct=Math.max(-16,Math.min(18,why.reduce((a,x)=>a+x[0],0))),lim=es?[180,380]:[300,1300],fit=x=>Math.round(Math.min(lim[1],Math.max(lim[0],x)));w=Math.min(w,11);
 return{um:fit(um0*(1+pct/100)),lo:fit(um0*(1+pct/100)*(1-w/100)),hi:fit(um0*(1+pct/100)*(1+w/100)),um0,pct,why}}
return{LV,ANCHOR,toSet,toUm,baseline,age,ageWord,ROAST:Object.keys(ROAST),PROCESS:Object.keys(PROCESS),SPECIES:Object.keys(SPECIES),VARIETIES}})();
