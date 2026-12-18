'use strict';
const ROOM=[
 {id:'tech',tag:'IT',name:'Костя',ini:'К',role:'Сисадмин · серверная',why:'Поднял сервер после аварии. Премию потратит на ИБП, чтобы презентацию не убила ещё одна розетка.',task:'Поднять бэкап',quote:'Костя: «Сервер теперь переживёт даже наш корпоратив».',rate:72,reward:950,x:2.4,y:2.55,c:'#74e6bd',floor:'#287279'},
 {id:'sales',tag:'Продажи',name:'Лера',ini:'Л',role:'Продажи · клиентский зал',why:'Вернула клиента, которому отправили счёт за прошлый год. Ей нужны нормальные шаблоны и гарнитура.',task:'Собрать КП',quote:'Лера: «Клиент подписал. Самокат в смету не включала».',rate:98,reward:1150,x:7.7,y:2.25,c:'#ffc879',floor:'#916455'},
 {id:'design',tag:'Дизайн',name:'Соня',ini:'С',role:'Дизайн · студия',why:'Спасла квартальный питч: из 68 слайдов сделала 8. Премия оплатит набор шрифтов.',task:'Сверстать питч',quote:'Соня: «Шрифт куплен. Comic Sans ушёл в архив».',rate:115,reward:1300,x:13.05,y:2.5,c:'#bea7ff',floor:'#665180'},
 {id:'admin',tag:'Офис',name:'Миша',ini:'М',role:'Офис-менеджер · кухня',why:'Накормил команду, когда доставка застряла у турникета. Премия вернёт кофе и нормальные кружки.',task:'Собрать наборы',quote:'Миша: «Корпоративные кружки больше не одноразовые».',rate:67,reward:900,x:2.5,y:8.25,c:'#ffc68c',floor:'#7e7353'},
 {id:'dispatch',tag:'Логистика',name:'Аня',ini:'А',role:'Логистика · склад',why:'Нашла курьеру запчасть и место для безопасной парковки. Премия запустит регулярные доставки.',task:'Закрыть рейс',quote:'Аня: «Маршрут объезжает ресепшен. Теперь официально».',rate:91,reward:1100,x:7.9,y:8.3,c:'#8cd5fd',floor:'#436780'},
 {id:'money',tag:'Финансы',name:'Нина',ini:'Н',role:'Бухгалтерия · архив',why:'Нашла ошибку в сверке и придумала оформить премии. Вложение ускорит выставление счетов.',task:'Сверить счета',quote:'Нина: «Всё сходится. Даже Дима теперь сходится с самокатом».',rate:104,reward:1200,x:13.0,y:8.45,c:'#ff9caa',floor:'#80536b'}
];
const INCIDENTS=[
 {i:0,title:'Сервер встал',text:'Завис сервис, через который клиент должен принять проект. Костя уже открыл серверную.',options:[['Вызвать дежурного','−650 ₽ · +60% к доходу на 18 с',-650,1.60,18],['Продать резервную копию как экспресс-услугу','+700 ₽ сразу',700,1,0]],miss:'Костя восстановил сервер сам. Экспресс-заказ ушёл.'},
 {i:1,title:'Клиент уже в лифте',text:'Директор клиента поднялся на этаж раньше времени. Лера может показать текущий питч или устроить презентацию с кофе.',options:[['Показать готовый питч','+950 ₽ сразу',950,1,0],['Устроить презентацию с кофе','−500 ₽ · +45% к доходу на 24 с',-500,1.45,24]],miss:'Клиент оставил визитку и укатил на следующий этаж.'},
 {i:2,title:'Принтер выплюнул конфетти',text:'Соня отправила в печать один лист, а принтер устроил фейерверк из обрезков. К счастью, слайды уже готовы.',options:[['Починить принтер','−550 ₽ · +50% к доходу на 20 с',-550,1.50,20],['Продать цифровую версию','+850 ₽ сразу',850,1,0]],miss:'Соня убрала конфетти. Бумажную презентацию отменили.'},
 {i:3,title:'Кофемашина думает',text:'На экране уже пятую минуту «Нагрев». Миша нашёл электрочайник и номер сервиса.',options:[['Открыть поп-ап «Растворимый»','+650 ₽ сразу',650,1,0],['Оплатить обслуживание','−450 ₽ · +50% к доходу на 22 с',-450,1.50,22]],miss:'Команда ушла за кофе сама. Машина всё ещё думает.'},
 {i:4,title:'Самокат вернулся',text:'Курьер привёз посылку и новое крыло. На этот раз Аня встретила его у входа.',options:[['Взять попутную доставку','+1 000 ₽ сразу',1000,1,0],['Разметить парковку у входа','−700 ₽ · +65% к доходу на 18 с',-700,1.65,18]],miss:'Курьер уехал. На этот раз самокат стоял в безопасном месте.'},
 {i:5,title:'Бухгалтерский детектив',text:'Нина нашла неоплаченный счёт. Можно получить деньги быстро со скидкой или потратить время на правильную сверку.',options:[['Закрыть счёт сегодня','+900 ₽ сразу',900,1,0],['Оплатить сверку счетов','−600 ₽ · +55% к доходу на 20 с',-600,1.55,20]],miss:'Нина перенесла счёт на следующую смену.'}
];
const INCIDENT_DURATION=21;
const eventsFresh=()=>({age:0,next:16,id:-1,due:0,previous:-1,mult:1,boost:0,seen:0});
function eventsFor(s){return s.events&&Number.isFinite(s.events.age)?s.events:(s.events=eventsFresh())}
function eventChoice(s,k){const e=eventsFor(s), item=INCIDENTS[e.id],o=item?.options[k];if(!o||e.age>=e.due||s.cash+o[2]<0)return null;
 s.cash+=o[2];ledger(s,item.title,o[2]);if(o[2]>0)s.total+=o[2];if(o[4]){e.mult=o[3];e.boost=e.age+o[4]}e.id=-1;e.next=e.age+22+(e.seen%4)*4;return o;
}
function eventStep(s,dt,rng=Math.random){const e=eventsFor(s);e.age+=Math.min(.4,Math.max(0,dt));
 if(e.id>=0&&e.age>=e.due){const miss=INCIDENTS[e.id].miss;e.id=-1;e.next=e.age+20;return {miss}}
 if(e.id<0&&e.age>=e.next){const a=INCIDENTS.map((_,i)=>i).filter(i=>i!==e.previous);e.id=a[Math.min(a.length-1,Math.floor(rng()*a.length))];e.previous=e.id;e.due=e.age+INCIDENT_DURATION;e.seen++;return {incident:INCIDENTS[e.id]}}
 return null;
}
const CAR_SIZE=1.55,GAP=2.19;
const LANES=[
 {axis:'x',sign:1,fixed:13.05,start:-12,end:32,in:17.65,out:21.75,group:0,pace:2.9},
 {axis:'x',sign:-1,fixed:14.72,start:-32,end:12,in:-21.65,out:-18.18,group:0,pace:2.8},
 {axis:'y',sign:1,fixed:18.83,start:-10,end:24,in:12.48,out:15.58,group:1,pace:2.45},
 {axis:'y',sign:-1,fixed:20.55,start:-24,end:10,in:-15.61,out:-12.50,group:1,pace:2.40},
];
function newTraffic(){return {phase:0,age:0,amber:false,time:0,id:0,lanes:LANES.map((l,i)=>({cars:[],next:i*.64}))}}
function hitCross(l,c){return c.u+CAR_SIZE>l.in-.02&&c.u<l.out+.08}
function trafficStep(st,dt){
 dt=Math.max(0,Math.min(dt,.10));st.time+=dt;st.age+=dt;
 if(!st.amber&&st.age>(st.phase===0?10:7.8)){st.amber=true;st.age=0}
 if(st.amber&&st.age>.7&&!st.lanes.some((v,i)=>LANES[i].group===st.phase&&v.cars.some(c=>hitCross(LANES[i],c)))){
  st.phase=1-st.phase;st.amber=false;st.age=0;
 }
 for(let i=0;i<LANES.length;i++){
  const l=LANES[i],lane=st.lanes[i],cars=lane.cars;
  if(st.time>=lane.next){
   const tail=cars[cars.length-1];
   if(!tail||tail.u-l.start>GAP+.42){
    const id=++st.id;
    cars.push({u:l.start,speed:l.pace*.71,id,tint:(id*7+i)%6,max:l.pace+((id*13)%7-3)*.10});
    lane.next=st.time+2.55+((id*5)%9)*.26+(l.group===1?.4:0)
   }else lane.next=st.time+.38;
  }
  for(let j=0;j<cars.length;j++){
   const c=cars[j],head=cars[j-1];let stop=head?head.u-GAP:Infinity;
   // Cars already across the stop line clear the intersection before the phases change.
   const before=c.u+CAR_SIZE<=l.in-.018;
   if(before&&(st.phase!==l.group||st.amber))stop=Math.min(stop,l.in-CAR_SIZE-.13);
   const max=Math.min(c.max,Math.sqrt(Math.max(0,6.1*(stop-c.u))));
   c.speed+=Math.max(-8.8*dt,Math.min(3.2*dt,max-c.speed));
   const u=Math.max(c.u,Math.min(c.u+c.speed*dt,stop));
   if(u-c.u<c.speed*dt-.001)c.speed=Math.max(0,(u-c.u)/Math.max(dt,.001));c.u=u;
  }
  if(cars[0]?.u>l.end)cars.shift()
 }
}
function trafficCars(st){
 return st.lanes.flatMap((lane,i)=>{const l=LANES[i];return lane.cars.map(c=>{
  const u=l.sign>0?c.u:-c.u-CAR_SIZE;return {x:l.axis==='x'?u:l.fixed,y:l.axis==='x'?l.fixed:u,
   w:l.axis==='x'?CAR_SIZE:.59,h:l.axis==='x'?.59:CAR_SIZE,axis:l.axis,sign:l.sign,tint:c.tint,speed:c.speed,id:c.id}
 })})
}
const OBSTACLES=[
 [.51,.43,.58,.73],[1.23,.46,.58,.73],[2.20,.88,.40,.40],[.42,3.56,1.05,.34],[5.23,.41,1.8,.94],
 [8.04,.67,1.31,.65],[9.10,3.30,.40,.40],[11.57,.51,1.05,.34],[13.45,.49,1.05,.34],[14.19,3.03,1.31,.65],
 [.54,6.40,1.8,.78],[3.00,7.03,.4,.4],[.61,9.44,1.31,.65],[5.62,7.46,.90,.75],[8.52,9.46,.90,.75],[5.65,9.10,.90,.75],
 [11.28,6.5,1.05,.34],[13.58,6.49,1.05,.34],[15.07,9.5,.4,.4],[11.77,2.69,.13,.16],
 [.05,5.46,.4,.4],[15.45,5.48,.4,.4],[10.58,10.42,.4,.4],[3.80,10.38,.4,.4],
 ...[4.68,10.18].flatMap(x=>[.5,6.2].map(y=>[x,y,.11,2.30])),
 ...ROOM.flatMap(r=>[[r.x-.27,r.y-.48,1.30,.64],[r.x+.39,r.y+.32,.43,.30],[r.x-.15,r.y-.08,.30,.30]])
];
const RAD=.19;
function walkable(x,y){
 if(x<.32||x>15.68||y<.32||y>10.68)return false;
 return !OBSTACLES.some(([a,b,w,h])=>{const dx=Math.max(a-x,0,x-a-w),dy=Math.max(b-y,0,y-b-h);return dx*dx+dy*dy<RAD*RAD})
}
function walkLine(a,b){const length=Math.hypot(a.x-b.x,a.y-b.y),n=Math.max(1,Math.ceil(length/.075));for(let i=0;i<=n;i++){let p=i/n;if(!walkable(a.x+(b.x-a.x)*p,a.y+(b.y-a.y)*p))return false}return true}
const spots=ROOM.map(r=>({x:r.x-.32,y:r.y<5?r.y+.91:r.y-.86}));
const GRID_W=78,GRID_H=53,GRID_STEP=.20,GRID_ORIGIN=.34;
const gridPos=k=>({x:GRID_ORIGIN+(k%GRID_W)*GRID_STEP,y:GRID_ORIGIN+Math.floor(k/GRID_W)*GRID_STEP});
const gridMask=Uint8Array.from({length:GRID_W*GRID_H},(_,k)=>{const a=gridPos(k);return +walkable(a.x,a.y)});
function closestGrid(p,visible=false){
 const cx=Math.round((p.x-GRID_ORIGIN)/GRID_STEP),cy=Math.round((p.y-GRID_ORIGIN)/GRID_STEP);
 let best=-1,dist=Infinity;
 for(let r=1;r<=16;r++){
  for(let y=Math.max(0,cy-r);y<=Math.min(GRID_H-1,cy+r);y++)for(let x=Math.max(0,cx-r);x<=Math.min(GRID_W-1,cx+r);x++){
   if(r>1&&Math.max(Math.abs(x-cx),Math.abs(y-cy))!==r)continue;
   const k=y*GRID_W+x;if(!gridMask[k])continue;const q=gridPos(k),d=(q.x-p.x)**2+(q.y-p.y)**2;
   if(d<dist&&(!visible||walkLine(p,q))){best=k;dist=d}
  }if(best>=0&&r*GRID_STEP>Math.sqrt(dist)+GRID_STEP)break
 }
 return best;
}
function findPath(start,target){
 const end=walkable(target.x,target.y)?target:null;if(end&&walkLine(start,end))return [end];
 const from=closestGrid(start,true),to=closestGrid(end??target,!!end);
 if(from<0||to<0)return [];
 const open=[from],seen=new Uint8Array(gridMask.length),before=new Int16Array(gridMask.length).fill(-1),cost=new Float64Array(gridMask.length).fill(Infinity);
 const aim=gridPos(to),est=k=>{const p=gridPos(k);return Math.hypot(p.x-aim.x,p.y-aim.y)/GRID_STEP};
 cost[from]=0;
 const directions=[[-1,0],[1,0],[0,-1],[0,1],[1,1],[-1,-1],[-1,1],[1,-1]];
 while(open.length){
  let j=0,best=Infinity;for(let i=0;i<open.length;i++){const k=open[i],v=cost[k]+est(k);if(v<best){best=v;j=i}}
  const [k]=open.splice(j,1);if(seen[k])continue;seen[k]=1;
  if(k===to){const p=[];for(let x=to;x>=0;x=before[x])p.push(gridPos(x));p.reverse();if(end)p.push(end);
   const simple=[];let base=start;while(p.length){let i=p.length-1;while(i>0&&!walkLine(base,p[i]))i--;const next=p[i];if(!walkLine(base,next))return [];if(Math.hypot(base.x-next.x,base.y-next.y)>.02)simple.push(next);base=next;p.splice(0,i+1)}return simple
  }
  for(const [dx,dy] of directions){const nx=k%GRID_W+dx,ny=Math.floor(k/GRID_W)+dy;if(nx<0||nx>=GRID_W||ny<0||ny>=GRID_H)continue;
   const n=ny*GRID_W+nx;if(!gridMask[n]||seen[n]||!walkLine(gridPos(k),gridPos(n)))continue;
   const g=cost[k]+Math.hypot(dx,dy);if(g>=cost[n])continue;cost[n]=g;before[n]=k;open.push(n)
  }
 }return []
}
const patrolFresh=()=>({age:0,next:36,visited:0,last:null});
function patrolFor(s){return s.patrol&&Number.isFinite(s.patrol.age)?s.patrol:(s.patrol=patrolFresh())}
function patrolPhase(s){const p=patrolFor(s),offset=p.age-p.next;return offset>=-7&&offset<=7?offset:null}
function patrolStep(s,dt,rng=Math.random){
 const p=patrolFor(s);p.age+=Math.min(.4,Math.max(0,dt));
 const phase=patrolPhase(s);
 if(phase!==null&&phase>=0&&p.visited!==p.next){
  const balance=Math.round(s.cash*100),fine=Math.round(balance*.90);
  s.cash=(balance-fine)/100;ledger(s,'Машина контроля · 90%',-fine/100);p.visited=p.next;p.last={amount:fine/100,before:balance/100};
  return p.last
 }
 if(phase===null&&p.age>p.next+7)p.next=p.age+65+Math.round(rng()*33);
 return null
}
const SHOP=[
 {key:'coffee',title:'Кофе-станция',cost:2900,n:1,desc:'+15% к выручке всех работающих отделов.'},
 {key:'contract',title:'Экспресс-договор',cost:3800,n:2,desc:'+20% к деньгам за срочные заказы.'},
 {key:'router',title:'Быстрый роутер',cost:4600,n:3,desc:'Следующий заказ через 9 секунд вместо 12.'}
];
const owned=(s,id)=>s.shop?.[id]===true;
function ledger(s,label,delta){if(!Array.isArray(s.ledger))s.ledger=[];s.ledger.unshift({label,delta});s.ledger.length=Math.min(s.ledger.length,12)}
function buy(s,key){
 const p=SHOP.find(v=>v.key===key);if(!p||owned(s,key)||count(s)<p.n||s.cash<p.cost)return false;
 (s.shop??={})[key]=true;s.cash-=p.cost;ledger(s,'Магазин · '+p.title,-p.cost);return true
}
function jobReward(s,i){const q=s.rooms[i],r=ROOM[i];const base=q.level?r.reward+210*(q.level-1):Math.floor(r.reward*.61);return Math.round(base*(owned(s,'contract')?1.20:1))}
const jobCooldown=s=>owned(s,'router')?9000:12000;
const PAY_PERIOD=10,BONUS=4000,FINE=4000,SAVE='popov-4000-v1',MAX_LEVEL=4;
const fresh=(now=Date.now())=>({cash:4600,total:0,bill:0,receipt:null,debt:FINE,rooms:ROOM.map(()=>({level:0,ready:0})),seen:false,won:false,stamped:now,sound:false,events:eventsFresh(),patrol:patrolFresh(),shop:{},ledger:[],learn:{moved:false,paid:false,store:false,cash:false,hidden:false}});
const count=s=>s.rooms.reduce((n,r)=>n+Number(r.level>0),0);
const roomRate=(i,l)=>l?ROOM[i].rate*.50*(1+.72*(l-1)):0;
const baseRate=s=>s.rooms.reduce((n,r,i)=>n+roomRate(i,r.level),0)*(owned(s,'coffee')?1.15:1);
const rate=s=>{const e=eventsFor(s);return baseRate(s)*(e.age<e.boost?e.mult:1)};
const price=l=>[0,1900,3400,5700][l]??Infinity;
function tick(s,secs,offline=false){
 if(offline||!Number.isFinite(secs)||secs<=0)return null;
 if(!count(s)){s.bill=0;return null}
 s.bill=(Number.isFinite(s.bill)?s.bill:0)+secs;
 if(s.bill<PAY_PERIOD)return null;
 const n=Math.floor(s.bill/PAY_PERIOD);s.bill-=PAY_PERIOD*n;
 const e=eventsFor(s),m=e.age<e.boost?e.mult:1;
 const sources=s.rooms.flatMap((r,i)=>r.level?[{i,amount:Math.round(roomRate(i,r.level)*m*PAY_PERIOD*n*(owned(s,'coffee')?1.15:1))}]:[]);
 const amount=sources.reduce((sum,r)=>sum+r.amount,0);s.cash+=amount;s.total+=amount;
 ledger(s,'Выручка · '+sources.map(x=>ROOM[x.i].tag).join(', '),amount);s.receipt={amount,sources};return s.receipt
}
const TAU=Math.PI*2;
const wrapAngle=a=>Math.atan2(Math.sin(a),Math.cos(a));
const dirAngle=(dx,dy)=>Math.atan2(29*(dx-dy),14*(dx+dy));
function turnAngle(a,b,dt){return a+wrapAngle(b-a)*(1-Math.exp(-dt*17))}
function act(s,action,i,now=Date.now()){
 const q=s.rooms[i],r=ROOM[i]; if(action==='fine'){if(!s.debt||s.cash<s.debt)return false;ledger(s,'Сюжетный штраф',-s.debt);s.cash-=s.debt;s.debt=0;return true} if(!q||!r)return false;
 if(action==='bonus'){if(q.level||s.cash<BONUS)return false;s.cash-=BONUS;q.level=1;ledger(s,'Премия · '+r.tag,-BONUS);return true}
 if(action==='upgrade'){const p=price(q.level);if(!q.level||q.level>=MAX_LEVEL||s.cash<p)return false;s.cash-=p;q.level++;ledger(s,'Улучшение · '+r.tag,-p);return true}
 if(action==='job'){if(now<q.ready)return false;q.ready=now+jobCooldown(s);const money=jobReward(s,i);s.cash+=money;s.total+=money;ledger(s,'Заказ · '+r.tag,money);return money}
 return false
}
if(typeof module!=='undefined')module.exports={ROOM,fresh,count,rate,price,tick,act,INCIDENTS,eventStep,eventChoice,wrapAngle,dirAngle,turnAngle,walkable,walkLine,findPath,spots,patrolStep,patrolPhase,newTraffic,trafficStep,trafficCars,SHOP,buy,jobReward,jobCooldown};
if(typeof document!=='undefined')(()=>{
const $=id=>document.getElementById(id), cvs=$('office'), g=cvs.getContext('2d'),fc=$('film'),fg=fc.getContext('2d');
const streetTraffic=newTraffic();for(let i=0;i<130;i++)trafficStep(streetTraffic,.055);
const num=new Intl.NumberFormat('ru-RU'),rub=n=>num.format(Math.floor(n))+' ₽',cents=n=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2}).format(n)+' ₽';
let s=fresh(), activeScreen='office', questFlashUntil=0, sel=0, hint='', toastUntil=0, cur=0, sceneStart=0, filmOpen=false, audio, redraw=0, message='Нина: «4 000 ₽ за самокат. А если за ту же сумму запустить отдел?»', clock=Date.now(), saveAt=0, last=performance.now(), nowVisual=last, targets=[], dots=[], pop=[], ended=false;
try{const p=JSON.parse(localStorage.getItem(SAVE));if(p&&Array.isArray(p.rooms)&&p.rooms.length===6&&Number.isFinite(p.cash)&&p.cash>=0)s=p}catch{}
s.stamped=clock;
s.learn??={moved:count(s)>0,paid:count(s)>0,store:false,cash:false,hidden:false};
if(!Number.isFinite(s.bill)){s.bill=0;s.receipt=null}
function save(){try{localStorage.setItem(SAVE,JSON.stringify(s))}catch{}}
function ping(freq=500){if(!s.sound)return;try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume().catch(()=>{});let o=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime;o.type='sine';o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(freq*1.35,t+.12);v.gain.setValueAtTime(.055,t);v.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(v);v.connect(audio.destination);o.start();o.stop(t+.23)}catch{}}
function log(line){message=line;$('log').textContent=line}
function flash(line){hint=line;toastUntil=performance.now()+2400;$('toast').textContent=line;$('toast').classList.add('on')}
const hero={x:7.0,y:5.63,tx:7.0,ty:5.63,walk:false,face:0,gait:0,stride:0,speed:0,heading:0,keys:new Set()};let route=[];
function go(x,y,room=false){
 const target=room?spots[sel]:{x,y};
 const p=findPath({x:hero.x,y:hero.y},target);
 if(p.length){route=p;advance()}else {route=[];hero.walk=false}
}
function advance(){const n=route.shift();if(n){hero.tx=n.x;hero.ty=n.y;hero.walk=true}else hero.walk=false}
function arrived(i){const r=spots[i];return Math.hypot(hero.x-r.x,hero.y-r.y)<.22}
function select(i){sel=i;s.learn.moved=true;if(activeScreen!=='office')setScreen('office',false);if(zoomed)resetCamera();const r=ROOM[i];go(r.x,r.y,true);ui();ping(340)}
const nav=$('rooms');ROOM.forEach((r,i)=>{const a=document.createElement('button');a.type='button';a.className='navbtn';a.textContent=r.tag;a.addEventListener('click',()=>select(i));nav.append(a)});
function burst(text,i){
 const r=ROOM[i];pop.push({x:r.x,y:r.y,text,t:performance.now()});
 for(let k=0;k<16;k++) dots.push({x:r.x,y:r.y,t:performance.now(),ang:k*Math.PI/8,sp:.65+(k%7)*.15,c:[r.c,'#ffe395','#eef8eb'][k%3]});
}
function perform(a){
 const r=ROOM[sel]; if(a!=='fine'&&!arrived(sel)){go(r.x,r.y,true);flash('Дима идёт к столу. Нажми ещё раз, когда он подойдёт.');return}
 const out=act(s,a,sel);if(!out)return;
 if(a==='bonus'){s.learn.paid=true;log(r.quote);burst('ПРЕМИЯ 4 000 ₽',sel);flash('Отдел «'+r.tag+'» теперь приносит доход.');ping(620)}
 if(a==='upgrade'){log(r.name+': «Апгрейд принят. Будем выдавать больше».');burst('УРОВЕНЬ '+s.rooms[sel].level,sel);ping(520)}
 if(a==='job'){log(r.name+': «Срочный заказ закрыт: +'+rub(out)+'».');burst('+'+rub(out),sel);ping(465)}
 if(a==='fine'){log('Нина: «4 000 ₽ отправлены курьеру на ремонт. Долг закрыт».');flash('Штраф погашен.');ping(580)}
 if(count(s)===ROOM.length&&!s.debt&&!s.won){s.won=true;$('tutorial').hidden=true;showEnd()}
 save();ui()
}
function incidentPick(k){
 const e=eventsFor(s), item=INCIDENTS[e.id], o=eventChoice(s,k); if(!o)return;
 const extra=o[4]?'Доход повышен на '+o[4]+' с.':o[2]>0?'Касса: +'+rub(o[2])+'.':'Касса: −'+rub(-o[2])+'.';
 log(item.title+': '+o[0]+'. '+extra);setScreen('office',false);flash(extra);burst(o[4]?'ДОХОД УВЕЛИЧЕН':'+'+rub(o[2]),item.i);ping(700);save();ui()
}
const screenNames={office:['tabOffice','officeScreen'],shop:['tabShop','shopScreen'],ledger:['tabLedger','ledgerScreen'],help:['tabHelp','helpScreen'],event:['tabEvent','eventScreen']};
function setScreen(key,draw=true){
 activeScreen=key;for(const [k,[tab,view]] of Object.entries(screenNames)){const on=k===key;$(view).hidden=!on;$(tab).classList.toggle('active',on);$(tab).setAttribute('aria-pressed',String(on))}
 if(key==='shop')s.learn.store=true;if(key==='ledger')s.learn.cash=true;if(draw){save();ui()}
}
for(const [key,[tab]] of Object.entries(screenNames))$(tab).onclick=()=>setScreen(key);
$('hideIncident').onclick=()=>setScreen('office');
$('questPing').onclick=()=>{questFlashUntil=0;setScreen('event')};
$('onmap').onclick=()=>{if(INCIDENTS[eventsFor(s).id])setScreen(activeScreen==='event'?'office':'event')};
$('incidentA').onclick=()=>incidentPick(0);$('incidentB').onclick=()=>incidentPick(1);
$('dismissTutor').onclick=()=>{s.learn.hidden=true;save();ui()};
$('restartTutor').onclick=()=>{s.learn={moved:count(s)>0,paid:count(s)>0,store:false,cash:false,hidden:false};setScreen('office')};
const storeCards=new Map();
for(const p of SHOP){
 const card=document.createElement('div');card.className='store-card';
 const title=document.createElement('b'),info=document.createElement('small'),btn=document.createElement('button');btn.className='shopbtn';btn.type='button';
 title.textContent=p.title;info.textContent=p.desc;card.append(title,info,btn);$('store').append(card);storeCards.set(p.key,btn);
 btn.onclick=()=>{if(!buy(s,p.key))return;log('Куплено: '+p.title+'. '+p.desc);flash('Куплено: '+p.title);ping(605);save();ui()};
}
let ledgerKey='';
function menuUI(){
 const n=count(s);for(const p of SHOP){const btn=storeCards.get(p.key);btn.disabled=owned(s,p.key)||n<p.n||s.cash<p.cost;btn.textContent=owned(s,p.key)?'Куплено':n<p.n?'Нужно отделов: '+p.n:rub(p.cost)}
 if(activeScreen==='ledger'){const latest=(s.ledger||[]).slice(0,3),key=JSON.stringify(latest);
  if(key!==ledgerKey){ledgerKey=key;const el=$('ledgers');el.replaceChildren();if(!latest.length){const d=document.createElement('div');d.textContent='Пока операций нет. Стартовый бюджет: 4 600 ₽.';el.append(d)}
   for(const v of latest){const a=document.createElement('div'),b=document.createElement('b'),c=document.createElement('small');a.dataset.positive=String(v.delta>=0);b.textContent=(v.delta>=0?'+':'−')+cents(Math.abs(v.delta));c.textContent=v.label;a.append(b,c);el.append(a)}
  }
 }
 const l=s.learn;let msg='',where='',step=0,title='';
 if(!l.moved&&!n){step=1;title='Выбери отдел';msg=activeScreen==='office'?'Нажми цветную кнопку отдела. Дима сам подойдёт к коллеге.':'Вернись в «Отделы», чтобы отправить Диму к столу.';where=activeScreen==='office'?'rooms':'tabOffice'}
 else if(!n){step=2;title='Первая премия';msg=s.cash<BONUS?'Сначала заработай недостающие деньги на заказе. Подойди к коллеге, затем нажми зелёную кнопку.':!arrived(sel)?'Дима ещё идёт к столу. Когда он подойдёт, подсветится кнопка премии.':'Нажми «Выдать премию». Потратишь 4 000 ₽, а отдел начнёт приносить выручку.';where=activeScreen!=='office'?'tabOffice':s.cash<BONUS?'job':!arrived(sel)?'rooms':'bonus'}
 else if(!l.store){step=3;title='Ускорь офис';msg='Выручка уже идёт каждые 10 секунд. Открой магазин и посмотри, что даёт каждое улучшение.';where='tabShop'}
 else if(!l.cash){step=4;title='Проверь кассу';msg='Открой «Кассу». Здесь видны заказы, выручка и штрафы. Дальше ты управляешь офисом сам.';where='tabLedger'}
 const visible=!!msg&&!l.hidden&&!filmOpen&&$('ending').hidden;
 renderCoach(visible,step,title,msg,where);
}
let coachLast='';
function renderCoach(visible,step,title,msg,where){
 const layer=$('tutorial');layer.hidden=!visible;
 for(const id of ['rooms','tabOffice','tabShop','tabLedger','bonus','job'])$(id).classList.toggle('guided-btn',visible&&id===where);
 if(!visible){coachLast='';return}
 const anchor=$(where),ring=$('coachRing'),card=$('coachCard');
 const b=anchor.getBoundingClientRect();if(!b.width||!b.height){layer.hidden=true;return}
 const key=[step,msg].join('|');if(coachLast!==key){
  $('tourTitle').textContent=title;$('tutorialText').textContent=msg;$('tutorialStep').textContent=step+' / 4';
  [...card.querySelectorAll('.coach-pips i')].forEach((n,j)=>n.classList.toggle('done',j<step));
  coachLast=key
 }
 const x=b.left-4,y=b.top-4,w=b.width+8,h=b.height+8;
 ring.style.transform='translate('+x+'px,'+y+'px)';ring.style.width=w+'px';ring.style.height=h+'px';
 const cw=card.offsetWidth,ch=card.offsetHeight,vw=document.documentElement.clientWidth,vh=window.innerHeight;
 const cx=Math.max(9,Math.min(vw-cw-9,b.left+b.width*.5-cw*.5)),below=y-ch-12<7;
 const cy=Math.max(8,Math.min(vh-ch-7,below?y+h+11:y-ch-12));
 const notch=Math.max(14,Math.min(cw-18,b.left+b.width*.5-cx-4));
 card.classList.toggle('below',below);card.style.setProperty('--notch',notch+'px');card.style.transform='translate('+cx+'px,'+cy+'px)';
}
function incidentUI(){
 const e=eventsFor(s),item=INCIDENTS[e.id],show=!!item;
 $('tabEvent').parentElement.classList.toggle('event-live',show);
 $('questPing').hidden=!show||filmOpen||activeScreen==='event'||performance.now()>questFlashUntil;
 if(show){$('questTitle').textContent=item.title;$('questTime').textContent='Решить за '+Math.max(0,Math.ceil(e.due-e.age))+' с'}
 $('incident').hidden=!show;$('eventEmpty').hidden=show;$('tabEvent').hidden=!show;
 if(!show&&activeScreen==='event')setScreen('office',false);
 $('onmap').classList.toggle('event',show);$('onmap').setAttribute('aria-pressed',String(activeScreen==='event'));$('onmap').disabled=!show;
 const phase=patrolPhase(s),med=$('patrolMark');med.hidden=phase===null;
 if(phase!==null)med.textContent=phase<0?'КОНТРОЛЬ 90% · '+Math.ceil(-phase)+' с':'КОНТРОЛЬ · −'+cents(patrolFor(s).last?.amount||0);
 const buff=e.age<e.boost;
 $('onmap').textContent=item?'СРОЧНО · '+ROOM[item.i].tag.toUpperCase():buff?'ДОХОД ×'+String(e.mult).replace('.',','):'ОБХОД ОФИСА';
 if(!item)return;
 $('incidentTitle').textContent=item.title;$('incidentText').textContent=item.text;
 const left=Math.max(0,e.due-e.age);$('incidentTime').textContent=Math.ceil(left)+' С';$('incidentBar').style.width=(left/INCIDENT_DURATION*100)+'%';
 ['incidentA','incidentB'].forEach((id,k)=>{const a=$(id),o=item.options[k];a.children[0].textContent=o[0];a.children[1].textContent=o[1];a.disabled=s.cash+o[2]<0});
}
function ui(){
 const n=count(s),r=ROOM[sel],q=s.rooms[sel],nprice=price(q.level),left=Math.ceil((q.ready-Date.now())/1000),at=arrived(sel);
 incidentUI();menuUI();$('cash').textContent=rub(s.cash);$('income').textContent=rub(rate(s)*60);
 const dep=$('deposit');dep.textContent=n?'Выплата через '+Math.max(1,Math.ceil(PAY_PERIOD-(s.bill||0)))+' с':'До премии: только заказы';dep.title=s.receipt?'Последняя выплата: '+s.receipt.sources.map(v=>ROOM[v.i].tag+' +'+rub(v.amount)).join(' · '):'Пассивный доход включается после первой премии.';$('debt').textContent=s.debt?rub(s.debt):'Погашен';$('count').textContent=n+' / '+ROOM.length;$('bar').style.width=((n+Number(!s.debt))/7*100)+'%';
 $('missionTitle').textContent=s.won?'Свободная смена':n===0?'Запусти первый отдел':n<6?'Премируй отделы · '+n+' / 6':'Закрой сюжетный штраф';$('missionMeter').style.width=((n+Number(!s.debt))/7*100)+'%';
 $('chapter').textContent=s.won?'ЭПИЛОГ · СВОБОДНЫЙ РЕЖИМ':n===0?'ГЛАВА 1 · ПОСЛЕ ПАДЕНИЯ':n<4?'ГЛАВА 2 · ЧЕТЫРЕ ТЫСЯЧИ ПРИЧИН':'ГЛАВА 3 · ЗАКРЫТИЕ КВАРТАЛА';
 $('objective').textContent=s.won?'Квартал закрыт':n===0?'Премируй первого коллегу':n<6?'Премируй все шесть отделов':'Осталось погасить штраф';
 $('goalnote').textContent=s.won?'Продолжай улучшать офис и наращивать доход.':n===0?'Подойди к коллеге и выдай 4 000 ₽. Отдел будет платить каждые 10 секунд.':n<6?'Отделы платят каждые 10 секунд, пока открыт офис. Заказы ускоряют прогресс.':'Отдай 4 000 ₽ на ремонт самоката, чтобы завершить историю.';
 [...nav.children].forEach((el,i)=>{el.classList.toggle('active',i===sel);el.classList.toggle('paid',s.rooms[i].level>0);el.setAttribute('aria-pressed',String(i===sel))});
 $('portrait').textContent=r.ini;$('portrait').style.background=r.c;$('person').textContent=r.name;$('role').textContent=r.role;$('reason').textContent=r.why;
 $('roomstat').textContent=q.level?'Уровень '+q.level+' · +'+rub(roomRate(sel,q.level)*60*(owned(s,'coffee')?1.15:1))+'/мин':'Ожидает премию · затем +'+rub(roomRate(sel,1)*60*(owned(s,'coffee')?1.15:1))+'/мин';
 $('bonus').textContent=q.level?'Премия выдана':'Выдать премию · 4 000 ₽';$('bonus').disabled=!!q.level||s.cash<BONUS;
 $('job').textContent=left>0?'Заказ · '+left+' с':r.task;$('job').disabled=left>0;
 $('upgrade').textContent=q.level>=MAX_LEVEL?'Макс. уровень':q.level?'Апгрейд · '+rub(nprice):'Апгрейд закрыт';$('upgrade').disabled=!q.level||q.level>=MAX_LEVEL||s.cash<nprice;
 $('guidance').textContent=!at?'Дима должен подойти к выбранному столу.':'Заказ: +'+rub(jobReward(s,sel))+' · перезарядка '+(jobCooldown(s)/1000)+' с.';
 $('payfine').disabled=!s.debt||s.cash<s.debt;$('payfine').textContent=s.debt?'Погасить штраф · 4 000 ₽':'Штраф погашен';$('log').textContent=message;
}
$('bonus').onclick=()=>perform('bonus');$('upgrade').onclick=()=>perform('upgrade');$('job').onclick=()=>perform('job');$('payfine').onclick=()=>perform('fine');
const setSound=()=>{$('sound').textContent='Звук: '+(s.sound?'вкл.':'выкл.');$('sound').setAttribute('aria-pressed',String(s.sound))};
$('sound').onclick=()=>{s.sound=!s.sound;setSound();ping();save()};setSound();
function showEnd(){$('endstats').textContent='6 премий · 24 000 ₽ команде · 4 000 ₽ за самокат. Заработано за смену: '+rub(s.total)+'.';$('ending').hidden=false;$('sandbox').focus();ping(760)}
$('sandbox').onclick=()=>{$('ending').hidden=true;cvs.focus()};
$('reset').onclick=()=>{if(!confirm('Стереть прогресс этого прохождения и начать заново?'))return;s=fresh();hero.x=hero.tx=7;hero.y=hero.ty=5.63;hero.walk=false;hero.speed=hero.stride=hero.gait=hero.face=hero.heading=0;hero.keys.clear();route=[];dots=[];pop=[];sel=0;clock=Date.now();setSound();setScreen('office',false);log('Нина: «Начинаем с чистого листа».');save();ui();openIntro()};
const TILE_X=32.4,TILE_Y=16.2;
let VIEW=1000,TX=TILE_X,TY=TILE_Y,OX=420,OY=104,zoomed=false,panX=0,panY=0;
let CAM={scale:1,x:0,y:0};
const P=(x,y,z=0)=>[OX+(x-y)*TX,OY+(x+y)*TY-z];
function cameraFor(width,near=false,focus=[width*.5,303],dx=0,dy=0){
 const fit=Math.min(1.025,width/932);
 const scale=near?Math.min(1.46,fit*1.40):fit;
 const ax=near?focus[0]:width*.5,ay=near?focus[1]:312;
 return {scale,x:width*.5-ax*scale+dx,y:312-ay*scale+dy};
}
function refreshCamera(){
 const r=ROOM[sel];CAM=cameraFor(VIEW,zoomed,P(r.x,r.y,20),panX,panY);buildBg();if(!filmOpen)board(performance.now());
}
function resetCamera(){panX=panY=0;refreshCamera()}
function poly(c,arr,color,stroke='',lw=1){
 c.beginPath();arr.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(color){c.fillStyle=color;c.fill()}if(stroke){c.lineWidth=lw;c.strokeStyle=stroke;c.stroke()}
}
function line(c,a,b,color,w){c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.stroke()}
function ellipse(c,x,y,rx,ry,color){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=color;c.fill()}
function rr(c,x,y,w,h,r,fill,edge){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(edge){c.strokeStyle=edge;c.lineWidth=1;c.stroke()}}
function text(c,x,y,v,color='#f5ecd9',font='800 16px system-ui',align='center'){c.fillStyle=color;c.font=font;c.textAlign=align;c.fillText(v,x,y)}
function shade(hex,k){if(hex[0]!=='#'||hex.length!==7)return hex;let v=parseInt(hex.slice(1),16);return '#'+[v>>16,(v>>8)&255,v&255].map(n=>Math.max(0,Math.min(255,Math.round(n*k))).toString(16).padStart(2,'0')).join('')}
function quad(x,y,w,d,z=0){return [P(x,y,z),P(x+w,y,z),P(x+w,y+d,z),P(x,y+d,z)]}
function box(x,y,w,d,lo,hi,col,sideA,sideB){
 const a=quad(x,y,w,d,hi),b=quad(x,y,w,d,lo);
 poly(g,[b[1],b[2],a[2],a[1]],sideA||shade(col,.66));poly(g,[b[2],b[3],a[3],a[2]],sideB||shade(col,.78));poly(g,a,col)
}
function top(x,y,w,d,z,col,edge){poly(g,quad(x,y,w,d,z),col,edge)}
function obj(x,y,f){collection.push({depth:x+y,draw:f})}let collection=[];
function pane(a,b,low,high,col){poly(g,[P(...a,low),P(...b,low),P(...b,high),P(...a,high)],col)}
function plant(x,y,h=30){
 ellipse(g,...P(x+.09,y+.09),14,7,'#13182a66');box(x-.20,y-.20,.40,.40,0,7,'#be8080');line(g,P(x,y,6),P(x,y,h),'#73bc8e',2);
 for(let j=0;j<6;j++){const v=P(x+Math.sin(j*2.7)*.30,y+Math.cos(j*2.7)*.29,h-j*3);ellipse(g,...v,7+j%2,4,['#79c99d','#3c9279','#91dfab'][j%3])}
}
function desk(x,y,col,kind=0){
 box(x+.07,y+.06,.13,.13,0,17,'#5e3b51');box(x+1.12,y+.48,.13,.13,0,17,'#5e3b51');
 box(x,y,1.30,.64,15,20,col);box(x+.28,y+.17,.40,.25,20,22,'#36364e');
 pane([x+.30,y+.24],[x+.84,y+.24],22,39,'#313b60');
 pane([x+.34,y+.237],[x+.80,y+.237],25,36,kind===1?'#ffc980':'#8de1e0');
 pane([x+.34,y+.239],[x+.80,y+.239],29,31,kind===1?'#c16b80':'#537bb9');
 box(x+.40,y+.43,.42,.12,20,21,'#eee0ca');box(x+.94,y+.48,.12,.10,20,25,'#ffb085');
 box(x+.68,y+.80,.40,.39,0,8,'#393953');box(x+.66,y+.96,.43,.12,7,23,'#575681');
}
function sofa(x,y,col){box(x,y,1.31,.65,0,13,col);box(x,y,1.31,.17,12,24,shade(col,1.08));box(x,y,.13,.65,11,18,shade(col,1.1));box(x+1.18,y,.13,.65,11,18,shade(col,1.1));box(x+.2,y+.24,.40,.29,13,16,shade(col,1.13));box(x+.68,y+.24,.40,.29,13,16,shade(col,1.14))}
function shelf(x,y,col){
 box(x,y,1.05,.34,0,39,col);pane([x+.04,y+.341],[x+1.01,y+.341],3,34,shade(col,.65));
 for(let k=0;k<2;k++){const z=6+k*15;for(let j=0;j<5;j++)box(x+.12+j*.157,y+.19,.106,.157,z,z+7+(j%3),['#be92b6','#81c9c4','#e5b282'][j%3]);box(x+.04,y+.20,.96,.18,z-2,z,'#d7a09c')}
}
function rack(x,y){box(x,y,.58,.73,0,51,'#293d58');for(let j=0;j<6;j++){let z=5+j*7;pane([x+.02,y+.732],[x+.54,y+.732],z,z+5,'#465b74');ellipse(g,...P(x+.08,y+.75,z+2),2,1.5,j%2?'#f8ce83':'#8ff5a9')}}
function caf(x,y){
 box(x,y,1.8,.78,0,23,'#c89b77');box(x+.26,y+.24,.47,.29,23,37,'#696180');pane([x+.29,y+.532],[x+.69,y+.532],26,34,'#c1e0e0');
 box(x+1.03,y+.19,.31,.32,23,29,'#9489b0');box(x+1.41,y+.40,.12,.10,23,28,'#ffecb7')
}
function meeting(x,y){box(x+.18,y+.19,.17,.19,0,17,'#644e69');box(x+1.44,y+.65,.17,.19,0,17,'#644e69');box(x,y,1.80,.94,16,21,'#bc8f86');for(let j=0;j<3;j++){box(x+.22+j*.49,y+.98,.29,.26,0,10,'#4e5479');box(x+.20+j*.5,y+.22,.22,.21,21,22,j%2?'#eee9d9':'#acd7de')}}
function pallet(x,y,cols){box(x,y,.90,.75,0,4,'#a78067');box(x+.06,y+.06,.43,.58,4,22,cols);box(x+.50,y+.17,.34,.44,4,16,shade(cols,1.15));box(x+.23,y+.075,.16,.51,22,23,'#d9b786');}
function person(c,x,y,col,pose=0,main=false,kind=0,scale=1){
 c.save();c.translate(x,y);c.scale(scale,scale);
 ellipse(c,2,1,13,5,'#0e122c76');
 const bob=Math.abs(Math.sin(pose))*(pose?2.3:0),leg=Math.sin(pose)*(pose?5.2:0);
 line(c,[-3,-15-bob],[-5+leg,-2],'#26253c',5);line(c,[4,-15-bob],[6-leg,-2],'#24233b',5);line(c,[-7+leg,-2],[-2+leg,-2],'#15182b',3);line(c,[4-leg,-2],[9-leg,-2],'#15182b',3);
 rr(c,-10,-34-bob,20,20,6,col);poly(c,[[-4,-33-bob],[4,-33-bob],[1,-24-bob]],main?'#fff5cd':shade(col,.72));
 line(c,[-8,-29-bob],[-12-leg*.4,-19-bob],shade(col,.83),4);line(c,[8,-28-bob],[12+leg*.4,-20-bob],shade(col,.80),4);
 ellipse(c,-12-leg*.4,-18-bob,2.4,2.6,'#edb08b');ellipse(c,12+leg*.4,-19-bob,2.4,2.6,'#edb08b');
 ellipse(c,0,-42-bob,9,10,'#e5ac8d'); ellipse(c,-1,-48-bob,9,5,kind%3===0?'#37283f':kind%3===1?'#7a4549':'#232d50');
 if(kind%2)ellipse(c,-7,-43-bob,3,7,'#47344e');
 ellipse(c,-3,-42-bob,1.0,1.1,'#302939');ellipse(c,3,-42-bob,1,1.1,'#302939');
 if(main){line(c,[-7,-43-bob],[7,-43-bob],'#593950',1);rr(c,4,-21-bob,5,5,1,'#ffdc84')}
 c.restore()
}
function dima(c,x,y,face,phase,stride,scale=1,carry=false){
 const sx=Math.sin(face),depth=Math.cos(face),width=.58+.42*Math.abs(depth),back=depth<-.32,profile=Math.abs(depth)<.40;
 const run=Math.max(0,Math.min(1,stride)),h=.65*Math.sin(nowVisual*.0042)*(1-run)+run*(2.5+1.15*Math.sin(phase*2-.5));
 const lean=sx*4.5*run, lift=(depth<0?1:0)*run;
 c.save();c.translate(x,y);c.scale(scale,scale);
 ellipse(c,0,1.3,12.5+run*1.7,4.6,'#0e122c78');
 const sides=depth>=0?[-1,1]:[1,-1];
 function leg(s){
  const u=Math.sin(phase+(s<0?0:Math.PI));const airborne=Math.max(0,u)*run;
  let fx=s*4.8*width+sx*u*8.7*run,fy=-1.9-airborne*7.0+depth*u*2.35*run;
  const hip=[lean*.37+s*4.5*width,-17-h],knee=[(hip[0]+fx)*.5+sx*(.8+airborne)*2.1,(hip[1]+fy)*.55-1.6*airborne];
  const col=s===sides[0]?'#30334d':'#3e425f';
  line(c,hip,knee,col,5.8);line(c,knee,[fx,fy],col,4.8);
  line(c,[fx-sx*1.9-2*width,fy],[fx+sx*3+2*width,fy+.46],'#211a2b',3.3);
  if(s===sides[1])line(c,[fx-2.0,fy+1.2],[fx+2.6,fy+1.2],'#dcc7bc',1.0);
 }
 function arm(s,far){
  const wave=Math.sin(phase+(s<0?Math.PI:0))*run;
  const elbow=[lean+s*9.1*width+sx*wave*6.8,-25.5-h+depth*wave*2.5];
  const hand=[lean+s*10.8*width+sx*wave*10.3,-20.4-h-Math.max(0,wave)*4];
  if(carry){elbow[0]=lean+sx*5+s*7*width;elbow[1]=-25-h;hand[0]=lean+sx*13+s*4*width;hand[1]=-27-h}
  const coat=far?'#c87656':'#eb9c6e';
  line(c,[lean+s*6.5*width,-34-h],elbow,coat,4.9);line(c,elbow,hand,coat,4.2);ellipse(c,...hand,2.4,2.6,'#f3bf97');
 }
 leg(sides[0]);leg(sides[1]);arm(sides[0],true);
 const jacket=c.createLinearGradient(-10,-35,12,-15);jacket.addColorStop(0,back?'#dc8b66':'#ffb886');jacket.addColorStop(1,'#c7735d');
 poly(c,[[lean-8.8*width,-34-h],[lean+7.9*width,-34.5-h],[lean+9.0*width,-30-h],[lean*.5+7.4*width,-16-h],[lean*.5-7.5*width,-16-h],[lean-9.4*width,-29-h]],jacket);
 if(back){line(c,[lean-.7,-32-h],[lean*.52,-18-h],'#b86a56',1);line(c,[lean-6*width,-30-h],[lean+6*width,-30-h],'#eaa17c',1.15)}
 else {poly(c,[[lean-4*width,-34-h],[lean+4*width,-34-h],[lean+sx*1.8,-25-h]],'#fff0d4');line(c,[lean+sx*1.8,-25-h],[lean*.60+sx*1.3,-18-h],'#ad6558',1);rr(c,lean+3.1*width+sx*1.5,-25-h,4.6,4.2,1,'#ffe198')}
 arm(sides[1],false);
 const head=lean+sx*(1.9+run*1.4),zy=-42.3-h-lift;
 ellipse(c,head,zy,8.4*width+1.7,9.0,back?'#382b3d':'#edb08b');
 ellipse(c,head-sx*1.5,zy-4.9,8.2*width+1.5,5.2,'#443044');
 poly(c,[[head-7.4*width,zy-5],[head+7.7*width,zy-7.1],[head+5.9*width,zy-3.8],[head-2.6*width,zy-3.8]],'#523848');
 if(back){line(c,[head-5.8*width,zy+1],[head-1,zy+5.8],'#5c3c4b',1.15);line(c,[head+4.0*width,zy-3],[head+2,zy+4.4],'#543846',1.05);ellipse(c,head,zy+8,3.8,1.3,'#e5a078')}
 else if(profile){
  ellipse(c,head-sx*4.4,zy+1.2,2.0,2.8,'#da9a7a');poly(c,[[head+sx*6,zy-.4],[head+sx*8.5,zy+1.5],[head+sx*6,zy+2.5]],'#efb690');
  ellipse(c,head+sx*3.35,zy-.1,1.1,1.15,'#2b2132');line(c,[head+sx*2.0,zy-1.9],[head+sx*4.4,zy-1.9],'#5d4850',.7);line(c,[head+sx*4,zy+4.1],[head+sx*6.1,zy+3.7],'#9c605c',.85)
 }else{
  const eye=head+sx*2.8;ellipse(c,eye-2.5*width,zy,1.05,1.1,'#30233a');ellipse(c,eye+2.5*width,zy,1.05,1.1,'#30233a');
  line(c,[eye-4.6*width,zy-1.5],[eye+4.6*width,zy-1.5],'#6b4a56',.85);line(c,[eye-1.5,zy+4.1],[eye+1.8,zy+4.0],'#a96562',.78)
 }
 if(carry){const tx=lean+sx*14,ty=-30-h;line(c,[tx-10,ty+1],[tx+14,ty+1],'#614155',3);for(let i=0;i<3;i++){rr(c,tx-8+i*7,ty-7,5.5,7,1.2,'#f4d0a6');line(c,[tx-8+i*7,ty-7],[tx-2.5+i*7,ty-7],'#ffefcb',1)}}
 c.restore()
}
const city=document.createElement('canvas');city.width=1000;city.height=630;const bg=city.getContext('2d');
function streetArt(c){
 function fill(x,y,w,d,z,col,edge){poly(c,quad(x,y,w,d,z),col,edge)}
 function solid(x,y,w,d,lo,hi,col){
  const a=quad(x,y,w,d,hi),b=quad(x,y,w,d,lo);
  poly(c,[b[1],b[2],a[2],a[1]],shade(col,.63));poly(c,[b[2],b[3],a[3],a[2]],shade(col,.77));poly(c,a,col)
 }
 function wall(a,b,z0,z1,col){poly(c,[P(...a,z0),P(...b,z0),P(...b,z1),P(...a,z1)],col)}
 fill(-20,-14,62,54,-22,'#1c2740');fill(-12,10.9,45,7,-21,'#536078');fill(-12,12.1,45,4.0,-19,'#30364a');
 fill(17.00,-10,5.45,36,-20,'#536078');fill(17.59,-11,4.26,38,-18,'#343a51');
 for(const y of [11.77,16.18]){fill(-12,y,45,.28,-15,'#a297aa');fill(-12,y+.23,45,.045,-14,'#dbc3ab')}
 for(const x of [17.12,21.92])fill(x,-12,.27,44,-14,'#a193a5');
 for(let i=-12;i<=32;i++)if(i<17||i>21){fill(i+.13,14.01,.57,.047,-17,'#e1ba7d');fill(i,11.02,.022,.7,-13,'#47526c')}
 for(let i=-9;i<=25;i++)if(i<12||i>16)fill(19.72,i+.10,.044,.55,-16,'#e1ba7d');
 for(let j=0;j<7;j++){
  fill(16.48,12.34+j*.5,1.05,.23,-16,'#e7d4c8');fill(21.86,12.34+j*.5,1.05,.23,-16,'#e7d4c8');
  fill(17.78+j*.55,11.02,.24,1.04,-15,'#e7d4c8');fill(17.78+j*.55,16.10,.24,1.04,-15,'#e7d4c8')
 }
 for(let x=10.4;x<15.4;x+=.29)fill(x,12.59,.136,.10,-16,'#f1cb8498');
 for(let i=0;i<32;i++){
  const x=(i*41%220)/10-4,y=(i*21%31)/10+12.45;
  if(i%3===0)fill(x,y,.26+(i%6)*.08,.055,-17,'#867b9d36');
 }
 fill(-12,17.35,45,1.0,-18,'#687b78');
 for(const [x,y,w,d,h] of [[-2,-3,3,2,75],[3,-4.5,2.4,1.9,69],[7.1,-4.9,3.8,2.8,96],[12.35,-4.85,3,2.1,83],[16.4,-5.7,3.4,3.2,103],[23.6,1.2,3.8,2.4,80],[23.4,5.15,3.4,3.1,62]]){
  solid(x,y,w,d,-20,h,'#4e5476');solid(x-.1,y-.11,w+.2,d+.20,h,h+5,'#666680');
  for(let f=0;f<3;f++)for(let j=0;j<Math.ceil(w);j++){
   const k=x+.22+j*.89;if(k+.47>x+w)continue;const z=7+f*20;
   wall([k,y+d+.015],[k+.51,y+d+.015],z,z+10,(f+j)%4?'#6c799a':'#d7a47d');
   wall([k+.22,y+d+.018],[k+.26,y+d+.018],z,z+10,'#4a4b64')
  }
 }
 for(const [x,y] of [[2.3,11.49],[8.2,11.5],[14.5,11.49],[2,16.83],[8.8,16.86],[14.65,16.85],[23.35,7.3]]){
  const a=P(x,y,-14),b=P(x,y,31);
  const grad=c.createRadialGradient(a[0],a[1],1,a[0],a[1],49);grad.addColorStop(0,'#ffd5824c');grad.addColorStop(1,'#ffd58200');
  ellipse(c,...a,49,17,grad);line(c,a,b,'#9b93a5',2);line(c,b,P(x+.28,y,31),'#beb2bd',2);ellipse(c,...P(x+.29,y,31),4,2,'#ffd898');
 }
 for(const [x,y] of [[1.1,16.95],[5.3,17.12],[11.3,17.07],[15.4,17.04],[23.3,10.15],[17.0,8.35],[13.2,11.35]]){
  const z=P(x,y,-12);ellipse(c,...z,15,7,'#171e318a');line(c,z,P(x,y,16),'#685465',4);
  for(let j=0;j<7;j++)ellipse(c,...P(x+Math.sin(j*2.7)*.28,y+Math.cos(j*2.7)*.32,13+j*3),9+(j%3)*3,7,['#407d74','#356963','#579681'][j%3]);
 }
 for(const [x,y] of [[5,11.36],[10,11.27],[23.1,5.7]]){solid(x,y,.78,.26,-15,-5,'#a57d7a');solid(x,y-.07,.78,.07,-7,4,'#a47f84')}
}
const carColor=['#b26375','#749fc5','#e3ad75','#7773a9','#91b7a0','#9c939c'];
function sedan(x,y,heading,col,special=false,blink=false){
 const swap=heading.axis==='y';
 const w=swap?.59:1.55,d=swap?1.55:.59,sign=heading.sign;
 const z=-18.2;top(x-.065,y-.09,w+.17,d+.19,z+.1,'#141a2d8e');
 const lead=swap?[x+w*.5,y+(sign>0?d:0)]:[x+(sign>0?w:0),y+d*.5];
 const a=swap?[[lead[0]-.20,lead[1]],[lead[0]+.20,lead[1]]]:[[lead[0],lead[1]-.20],[lead[0],lead[1]+.20]];
 const b=swap?[[lead[0]-.66,lead[1]+sign*2.4],[lead[0]+.66,lead[1]+sign*2.4]]:[[lead[0]+sign*2.4,lead[1]-.66],[lead[0]+sign*2.4,lead[1]+.66]];
 poly(g,[P(...a[0],z),P(...a[1],z),P(...b[1],z),P(...b[0],z)],special?'#fbdc8750':'#ffe3af29');
 for(let i=0;i<2;i++) for(let j=0;j<2;j++){const point=swap?P(x+(i?.58:0),y+(j?1.26:.29),z+2):P(x+(j?1.26:.29),y+(i?.58:0),z+2);ellipse(g,...point,4.1,3.3,'#151c2d')}
 box(x,y,w,d,z+1,z+9,col);
 const rx=x+(swap?.06:.38),ry=y+(swap?.36:.06),rw=swap?.47:.78,rd=swap?.78:.47;
 box(rx,ry,rw,rd,z+9,z+16,special?'#e7d9bd':shade(col,1.25),'#344565','#536d85');
 top(rx+.047,ry+.047,rw-.094,rd-.094,z+16.1,special?'#efe4c8':shade(col,1.19));
 for(const pt of a)ellipse(g,...P(...pt,z+6),2.6,1.75,'#ffe9ad');
 const rear=swap?[x+w*.5,y+(sign>0?0:d)]:[x+(sign>0?0:w),y+d*.5];
 for(const c of [-.18,.18])ellipse(g,...P(rear[0]+(swap?c:0),rear[1]+(swap?0:c),z+5),2.0,1.32,'#fa797f');
 if(special){box(x+.55,y+.18,.26,.23,z+16,z+21,blink?'#ffba61':'#a66b68');if(blink)ellipse(g,...P(x+.69,y+.30,z+22),12,5,'#ffd27d65');line(g,P(x+.18,y+d+.014,z+6),P(x+1.35,y+d+.014,z+6),'#9d674c',2)}
}
function drawTraffic(t){
 const phase=patrolPhase(s),limit=phase===null?null:phase;
 const sorted=trafficCars(streetTraffic).sort((a,b)=>a.x+a.y-b.x-b.y);
 for(const c of sorted)sedan(c.x,c.y,c,carColor[c.tint]);
 // The inspector uses the curb-only bay and turns back before the intersection.
 if(limit!==null){
  const smooth=j=>{j=Math.max(0,Math.min(1,j));return j*j*(3-2*j)};
  const x=limit<0?-5+17.9*smooth((limit+7)/7):12.9-20*smooth((limit-2.6)/4.4);
  const y=12.30;
  sedan(x,y,{axis:'x',sign:limit<2.8?1:-1},'#e1b481',true,Math.floor(t/210)%2===0);
  if(limit>-2.4&&limit<4.2){const [tx,ty]=P(x+.76,y+.31,zForNotice(limit));rr(g,tx-55,ty-10,110,18,4,'#452e42','#edb276');text(g,tx,ty+2,limit<0?'КОНТРОЛЬ 90%':'ШТРАФ СПИСАН','#ffe1a4','850 11px system-ui')}
 }
 for(const [x,y,group] of [[16.83,12.24,0],[22.08,15.95,0],[18.11,11.38,1],[21.5,16.57,1]]){
  const foot=P(x,y,-14),head=P(x,y,15),active=streetTraffic.phase===group;
  line(g,foot,head,'#a2a3b6',2);
  rr(g,head[0]-5,head[1]-7,10,16,2,'#262539','#676376');
  const current=active?(streetTraffic.amber?1:2):0;
  ['#ff777a','#ffcb71','#83f4b4'].forEach((col,i)=>{if(i===current)ellipse(g,head[0],head[1]-3+i*5,6,3.8,col+'3f');ellipse(g,head[0],head[1]-3+i*5,2.4,1.8,i===current?col:'#4a4659')});
 }
}
const zForNotice=()=>29;
function buildBg(){
 bg.setTransform(1,0,0,1,0,0);
 const grad=bg.createLinearGradient(0,0,VIEW,630);grad.addColorStop(0,'#252740');grad.addColorStop(.52,'#1a263e');grad.addColorStop(1,'#141a32');bg.fillStyle=grad;bg.fillRect(0,0,VIEW,630);
 bg.setTransform(CAM.scale,0,0,CAM.scale,CAM.x,CAM.y);streetArt(bg);
 bg.setTransform(1,0,0,1,0,0);text(bg,24,48,'ВАСДИНСК  /  ВЕЧЕРНЯЯ СМЕНА','#acbad4','800 11px system-ui','left');
}
function resizeOffice(){
 const v=cvs.getBoundingClientRect();if(v.width<2||v.height<2)return;
 const nw=Math.round(v.width/v.height*630);
 if(nw===VIEW&&city.ready)return;
 VIEW=nw;cvs.width=nw;city.width=nw;city.ready=true;
 OX=VIEW/2-2.48*TX;
 resetCamera()
}
function board(t){
 g.setTransform(1,0,0,1,0,0);g.drawImage(city,0,0);g.setTransform(CAM.scale,0,0,CAM.scale,CAM.x,CAM.y);drawTraffic(t);targets=[];collection=[];
 const base=quad(-.1,-.08,16.3,11.4,-12);poly(g,base,'#151931');box(-.1,-.08,16.3,11.4,-12,0,'#746780','#373552','#514764');
 for(let y=0;y<11;y++)for(let x=0;x<16;x++){
  const i=(x<5?0:x<10?1:2)+(y>5?3:0);
  const c=y===5?'#b8a19b':ROOM[i].floor;
  top(x,y,1,1,0,shade(c,(x+y)%2===0?1.06:.92),'#2f355438')
 }
 for(let x=0;x<16;x++)top(x+.13,5.46,.36,.065,1,x%4===0?'#f4cb8a':'#d7bfac');
 for(const yy of [.22,10.76])top(.2,yy,15.62,.075,1,'#d6a78b98');
 for(const xx of [4.7,10.2]){top(xx,.1,.11,4.84,1,'#debcaa88');top(xx,6.06,.11,4.67,1,'#debcaa88')}
 // Windowed exterior walls on the far two sides.
 pane([0,0],[16.02,0],0,74,'#504d72');pane([0,0],[0,11.12],0,74,'#453f66');
 for(let i=0;i<8;i++){
  const a=.27+i*1.98,b=a+1.51;
  pane([a,.01],[b,.01],19,64,'#262845');pane([a+.06,.018],[b-.06,.018],24,59,i%3===0?'#c18ea3':'#697ca5');
  for(let k=0;k<4;k++){const x=a+.12+k*.31;pane([x,.024],[x+.22,.024],27,34+((k*7+i*5)%21),'#5a668c')}
  line(g,P((a+b)*.5,.040,22),P((a+b)*.5,.040,62),'#39334f',2);line(g,P(a,.040,38),P(b,.040,38),'#39334f',2);
 }
 for(let i=0;i<5;i++){
  const a=.3+i*2.06,b=a+1.53;
  pane([.01,a],[.01,b],21,63,'#232a48');pane([.02,a+.06],[.02,b-.06],25,59,i%2?'#897b9f':'#687ca7');
  line(g,P(.04,(a+b)*.5,23),P(.04,(a+b)*.5,62),'#373451',2);line(g,P(.04,a,39),P(.04,b,39),'#373451',2);
 }
 line(g,P(0,0,74),P(16.03,0,74),'#c4b8cb',2);line(g,P(0,0,74),P(0,11.12,74),'#a697be',2);
 pane([0,.021],[16,.021],4,13,'#655974');pane([.025,0],[.025,11.10],4,13,'#5e557a');
 pane([0,.025],[16,.025],67,70,'#bd9cac');pane([.027,0],[.027,11.10],67,70,'#a892a9');
 for(let i=0;i<8;i++){const a=i*1.98+.09;pane([a,.031],[a+.09,.031],13,67,'#827095');line(g,P(a+.043,.055,12),P(a+.043,.055,65),'#9683a359',1)}
 for(let i=0;i<5;i++){const a=i*2.08+.085;pane([.034,a],[.034,a+.10],13,67,'#76698e')}
 for(const [x,y] of [[4.83,1.14],[10.34,1.19],[4.83,6.85],[10.34,6.94]]){const [sx,sy]=P(x,y,38);ellipse(g,sx,sy,8,4,'#ecd2b766');line(g,[sx-4,sy],[sx+4,sy],'#fff0c1',1.8)}
 for(const x of [4.68,10.18])for(const y of [.5,6.2])obj(x,y+.9,()=>{box(x,y,.095,2.3,0,17,'#ab9bb4','#7b6587','#816f95');pane([x+.097,y],[x+.097,y+2.3],18,35,'#9cc8d92c');for(const off of [0,1.13,2.29])box(x,y+off,.10,.055,17,36,'#9ba2bc')});
 obj(.66,.62,()=>rack(.51,.43));obj(1.7,.7,()=>rack(1.23,.46));obj(2.4,1.1,()=>plant(2.4,1.08,25));obj(1.0,3.8,()=>shelf(.42,3.56,'#9a818d'));
 obj(5.7,.8,()=>meeting(5.23,.41));obj(8.7,1.0,()=>sofa(8.04,.67,'#a76680'));obj(9.3,3.5,()=>plant(9.3,3.5));
 obj(12.2,.9,()=>shelf(11.57,.51,'#9c7c97'));obj(14.05,.8,()=>shelf(13.45,.49,'#b2829c'));obj(14.75,3.25,()=>sofa(14.19,3.03,'#a17ecc'));
 obj(1.6,6.7,()=>caf(.54,6.40));obj(3.2,7.23,()=>plant(3.2,7.23,25));obj(1.2,9.78,()=>sofa(.61,9.44,'#a88a6d'));
 obj(6.1,7.8,()=>pallet(5.62,7.46,'#b69968'));obj(8.9,9.8,()=>pallet(8.52,9.46,'#b68b73'));obj(6.2,9.45,()=>pallet(5.65,9.10,'#c29e78'));
 obj(12,6.85,()=>shelf(11.28,6.5,'#a57985'));obj(14.2,6.85,()=>shelf(13.58,6.49,'#a57985'));obj(15.3,9.7,()=>plant(15.27,9.7,37));
 for(const pt of [[.25,5.66],[15.65,5.68],[10.78,10.62],[4.0,10.58]])obj(...pt,()=>plant(...pt,32));
 for(const [x,y] of [[5.47,6.2],[11.3,5.1],[.9,5.0]])top(x,y,.82,.22,1,'#f9d48355');
 ROOM.forEach((r,i)=>{
  const active=s.rooms[i].level>0;
  obj(r.x-.2,r.y-.46,()=>desk(r.x-.27,r.y-.48,['#a0b3bd','#db9d82','#bb9bb9','#d5ab7d','#9aabb7','#c58f91'][i],i%2));
  if(i===2)obj(11.89,2.88,()=>{box(11.77,2.69,.13,.16,0,35,'#b198ab');pane([11.46,2.7],[12.10,2.7],14,49,'#ccc0e3');pane([11.49,2.71],[12.07,2.71],18,44,'#ffcc88');poly(g,[P(11.5,2.73,23),P(11.76,2.73,34),P(12.05,2.73,23)],'#ac6b9b')});
  obj(r.x,r.y,()=>{let [x,y]=P(r.x,r.y);let f=Math.sin(t*.0025+i)*.45;person(g,x,y+f,r.c,0,false,i,.93)});
  const [x,y]=P(r.x,r.y,65);targets.push({i,x,y,z:65});
 });
 const hp=P(hero.x,hero.y);
 obj(hero.x,hero.y,()=>{
  ellipse(g,hp[0],hp[1],16,8,'#f9bc6624');g.strokeStyle='#ffce84';g.lineWidth=1.5;g.beginPath();g.ellipse(hp[0],hp[1],15,7,0,0,Math.PI*2);g.stroke();
  dima(g,hp[0],hp[1],hero.face,hero.gait,hero.stride,1.07)
 });
 collection.sort((a,b)=>a.depth-b.depth).forEach(o=>o.draw());
 for(const z of targets){
  const r=ROOM[z.i],p=s.rooms[z.i].level>0,selected=sel===z.i,alert=INCIDENTS[eventsFor(s).id]?.i===z.i;
  if(alert){const pulse=.45+.45*Math.sin(t*.01);g.globalAlpha=pulse;ellipse(g,z.x,z.y-22,13,13,'#ffb666');g.globalAlpha=1;ellipse(g,z.x,z.y-22,9,9,'#ffd286');text(g,z.x,z.y-18,'!','#3c263f','900 13px system-ui')}
  rr(g,z.x-43,z.y-11,86,20,6,selected?'#382e51':'#242842ec',selected?r.c:'#7090a78a');
  ellipse(g,z.x-34,z.y-1,3,3,p?'#a1f2ba':r.c);
  text(g,z.x+3,z.y+3,r.tag+(p?' ✓':''),selected?'#fff0d4':'#e5dff2','800 11px system-ui');
 }
 const nh=P(hero.x,hero.y,66);rr(g,nh[0]-19,nh[1]-9,38,15,5,'#f8be75');text(g,nh[0],nh[1]+2,'ДИМА','#3a2a3d','900 9px system-ui');
 for(const f of dots){const d=(t-f.t)/620,[x,y]=P(f.x,f.y,48);g.globalAlpha=Math.max(0,1-d);ellipse(g,x+Math.cos(f.ang)*d*49*f.sp,y+Math.sin(f.ang)*d*29*f.sp-d*28,3,2,f.c);g.globalAlpha=1}
 for(const f of pop){const d=(t-f.t)/1200,[x,y]=P(f.x,f.y,84);g.globalAlpha=Math.min(1,Math.max(0,(1-d)*2));text(g,x,y-d*38,f.text,'#ffe493','900 17px system-ui');g.globalAlpha=1}
 dots=dots.filter(f=>t-f.t<620);pop=pop.filter(f=>t-f.t<1200);
}
let cameraDrag=null;
cvs.addEventListener('pointerdown',e=>{if(zoomed&&e.isPrimary){cameraDrag={id:e.pointerId,x:e.clientX,y:e.clientY,px:panX,py:panY,moved:false};cvs.setPointerCapture(e.pointerId)}});
cvs.addEventListener('pointermove',e=>{
 const d=cameraDrag;if(!d||d.id!==e.pointerId)return;const q=cvs.getBoundingClientRect(),dx=e.clientX-d.x,dy=e.clientY-d.y;
 if(Math.hypot(dx,dy)>6||d.moved){d.moved=true;panX=Math.max(-340,Math.min(340,d.px+dx*VIEW/q.width));panY=Math.max(-250,Math.min(250,d.py+dy*630/q.height));refreshCamera()}
});
cvs.addEventListener('pointercancel',()=>cameraDrag=null);
$('cameraZoom').onclick=()=>{
 zoomed=!zoomed;$('cameraZoom').setAttribute('aria-pressed',String(zoomed));$('cameraZoom').textContent=zoomed?'Обзор':'Ближе';
 cvs.classList.toggle('zoom-map',zoomed);resetCamera()
};
cvs.addEventListener('pointerup',e=>{
 const dragged=cameraDrag?.moved;cameraDrag=null;if(dragged)return;
 const q=cvs.getBoundingClientRect(),vx=(e.clientX-q.left)*VIEW/q.width,vy=(e.clientY-q.top)*630/q.height;
 if(vx<0||vx>VIEW||vy<0||vy>630)return;
 const x=(vx-CAM.x)/CAM.scale,y=(vy-CAM.y)/CAM.scale;
 for(const p of [...targets].reverse()){if(Math.abs(x-p.x)<48&&y>p.y-14&&y<p.y+67){select(p.i);return}}
 const a=(x-OX)/TX,b=(y-OY)/TY,tx=(a+b)/2,ty=(b-a)/2;
 if(tx>=.2&&tx<=15.8&&ty>=.25&&ty<=10.8)go(tx,ty)
});
const dirs={ArrowLeft:[-1,1],ArrowRight:[1,-1],ArrowUp:[-1,-1],ArrowDown:[1,1],w:[-1,-1],s:[1,1],a:[-1,1],d:[1,-1],ц:[-1,-1],ы:[1,1],ф:[-1,1],в:[1,-1]};
const keyFor=e=>e.key.length===1?e.key.toLowerCase():e.key;
window.addEventListener('keydown',e=>{
 if(filmOpen||!$('ending').hidden||e.ctrlKey||e.altKey||e.metaKey||e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;
 const key=keyFor(e);if(!dirs[key])return;e.preventDefault();
 if(!hero.keys.size){route=[];hero.walk=false}
 if(!e.repeat&&!hero.keys.has(key)){hero.tap={key,x:hero.x,y:hero.y}}
 hero.keys.add(key);
});
window.addEventListener('keyup',e=>{const key=keyFor(e),wasHeld=hero.keys.delete(key),tap=hero.tap;
 if(wasHeld&&!hero.keys.size&&tap?.key===key&&Math.hypot(hero.x-tap.x,hero.y-tap.y)<.045&&!filmOpen){
  const [x,y]=dirs[key];go(Math.max(.36,Math.min(15.7,hero.x+x*.19)),Math.max(.35,Math.min(10.65,hero.y+y*.19)));
 }});window.addEventListener('blur',()=>hero.keys.clear());
function moveHero(dt){
 const keydirs=[...hero.keys].map(k=>dirs[k]);let dx=0,dy=0;
 if(keydirs.length){for(const [x,y] of keydirs){dx+=x;dy+=y}}
 else if(hero.walk){
  while(hero.walk&&Math.hypot(hero.tx-hero.x,hero.ty-hero.y)<.055){hero.x=hero.tx;hero.y=hero.ty;advance()}
  if(hero.walk){dx=hero.tx-hero.x;dy=hero.ty-hero.y}
 }
 const d=Math.hypot(dx,dy),moving=!!d;hero.speed+=(Number(moving)*6.7-hero.speed)*(1-Math.exp(-dt*(moving?9:14)));
 const ox=hero.x,oy=hero.y;
 if(moving){const step=keydirs.length?hero.speed*dt:Math.min(d,hero.speed*dt);
  const nx=hero.x+dx/d*step,ny=hero.y+dy/d*step;
  if(walkable(nx,ny)){hero.x=nx;hero.y=ny}
  else if(keydirs.length){if(walkable(nx,hero.y))hero.x=nx;if(walkable(hero.x,ny))hero.y=ny}
  else{hero.walk=false;route=[]}
  hero.heading=Math.atan2(TX*(dx-dy),TY*(dx+dy));
 }
 const traveled=Math.hypot(hero.x-ox,hero.y-oy);
 if(traveled>.00001)hero.gait+=traveled*3.35;
 hero.face=turnAngle(hero.face,hero.heading,dt);
 hero.stride+=(Math.min(1,traveled/Math.max(.001,dt)/5.8)-hero.stride)*(1-Math.exp(-dt*14));
}
const story=[
 ['08:57. Почти вовремя','Дмитрий Попов несёт через ресепшен кофе на весь отдел. Курьер ставит самокат у стойки: «Я на секунду!»'],
 ['Самокат: 1. Попов: 0','Дима пятится, чтобы пропустить Леру, цепляется за руль и падает на самокат. Никто не пострадал. Крыло и кофе — да.'],
 ['Акт № 004000','Нина оценивает ремонт в 4 000 ₽ и записывает это как штраф: «У тебя сегодня отрицательная премия».'],
 ['Четыре тысячи причин','Дима: «Если 4 000 ₽ хватает на ремонт, может, ими можно запустить целый отдел?» Нина выдаёт 4 600 ₽ из тестового бюджета. Условия: вернуть долг и премировать шесть коллег.']
];
const DURATION=[4300,4900,5100,6700];
function openIntro(){hero.keys.clear();filmOpen=true;$('tutorial').hidden=true;$('questPing').hidden=true;cur=0;$('intro').hidden=false;frameIntro();$('skip').focus()}
function frameIntro(){sceneStart=performance.now();cin.hit=false;$('sceneCounter').textContent='ПРОЛОГ · КАДР '+(cur+1)+' / 4';$('cinTitle').textContent=story[cur][0];$('dialog').textContent=story[cur][1];$('next').textContent=cur===3?'Войти в офис':'Следующая сцена'}
function closeIntro(){filmOpen=false;$('intro').hidden=true;s.seen=true;s.stamped=Date.now();clock=s.stamped;save();ui();cvs.focus()}
function next(){ping(410+cur*65);if(cur<3){cur++;frameIntro()}else closeIntro()}
$('replay').onclick=openIntro;$('skip').onclick=closeIntro;$('next').onclick=next;
$('intro').addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeIntro()}});
function cin(t){
 const c=fg,u=Math.max(0,(t-sceneStart)/1000);
 const clamp=(n,lo=0,hi=1)=>Math.max(lo,Math.min(hi,n));
 const smooth=(a,b)=>{const v=clamp((u-a)/(b-a));return v*v*(3-2*v)};
 const pan=cur===0?-8-14*smooth(0,4):cur===1?-20+4*smooth(.9,2):0;
 let grad=c.createLinearGradient(0,0,740,340);grad.addColorStop(0,'#1f263d');grad.addColorStop(.57,'#38334d');grad.addColorStop(1,'#192037');c.fillStyle=grad;c.fillRect(0,0,740,340);
 function lobby(){
  c.save();c.translate(pan,0);
  rr(c,10,37,765,141,3,'#222741');
  for(let i=0;i<7;i++){
   const x=27+i*106;rr(c,x,40,85,129,4,'#596586','#897e9d');rr(c,x+5,45,75,118,2,'#787595');
   for(let k=0;k<4;k++){const y=108+(i*7+k*13)%32;rr(c,x+9+k*16,y,14,164-y,1,'#484b76');rr(c,x+12+k*16,y+7,4,3,1,'#efca9b94')}
   line(c,[x+41,42],[x+41,166],'#474563',3);line(c,[x+1,101],[x+85,101],'#474563',3);
  }
  const fl=c.createLinearGradient(0,171,0,345);fl.addColorStop(0,'#665368');fl.addColorStop(1,'#7e6670');
  poly(c,[[-25,174],[805,174],[805,342],[-25,342]],fl);
  for(let i=-7;i<17;i++)line(c,[i*100+80,175],[i*160-30,340],'#a78e984e',1);
  for(let j=0;j<9;j++){const y=176+j*j*2.85;line(c,[-20,y],[805,y],'#a48b9b66',1)}
  for(const x of [115,340,565])poly(c,[[x,175],[x+93,175],[x+154,340],[x+54,340]],'#edd0a912');
  for(const [x,y] of [[74,218],[721,265]]) {ellipse(c,x,y,27,8,'#38294c');rr(c,x-13,y-25,26,26,3,'#a96f77');line(c,[x,y-24],[x,y-80],'#8da67e',3);for(let k=0;k<7;k++)ellipse(c,x+(k%2?1:-1)*10,y-45-k*5,12,5,k%2?'#76ae89':'#59917d')}
  ellipse(c,578,255,90,20,'#392c47a0');
  poly(c,[[510,194],[624,194],[668,218],[542,223]],'#dfb7a3');poly(c,[[542,223],[668,218],[668,258],[542,264]],'#a57886');poly(c,[[510,194],[542,223],[542,264],[510,237]],'#815c77');
  line(c,[543,249],[666,245],'#c49698',2);text(c,606,245,'РЕСЕПШЕН','#f4dac1','850 12px system-ui');c.restore()
 }
 function scooter(x,y,tip=0){
  c.save();c.translate(x,y);ellipse(c,30,7,50-8*tip,6,'#2b274d50');c.rotate(-tip*.79);
  ellipse(c,0,0,9,9,'#222438');ellipse(c,60,0,9,9,'#222438');ellipse(c,0,0,4.1,4.1,'#a1a0b7');ellipse(c,60,0,4.1,4.1,'#a1a0b7');
  line(c,[3,-6],[55,-6],'#91dbc3',5.7);line(c,[56,-5],[48,-61],'#94e3d3',4.6);line(c,[39,-61],[60,-61],'#e8ebd9',4);
  line(c,[0,3],[-7,6],'#46485f',1.8);c.restore();
 }
 if(cur===2){
  // Cut to the receipt lying on the counter; the camera settles, not the paper.
  const table=c.createLinearGradient(60,40,686,310);table.addColorStop(0,'#926980');table.addColorStop(1,'#5e485f');poly(c,[[0,30],[740,30],[740,340],[0,340]],table);
  for(let i=0;i<12;i++)line(c,[0,37+i*26],[740,52+i*26],'#e7bfa222',1);
  c.save();c.translate(366,169);const z=1.05+.035*smooth(0,2.1);c.scale(z,z);c.rotate(-.07);
  ellipse(c,7,76,201,28,'#2d253447');rr(c,-190,-107,380,214,3,'#edd7b8','#d2ad98');
  text(c,-163,-76,'ООО «МЕЖДУ ДЕЛОМ»','#65526b','800 11px system-ui','left');text(c,164,-76,'АКТ № 004000','#65526b','800 11px system-ui','right');
  line(c,[-162,-65],[163,-65],'#ad8b93',1);text(c,0,-37,'АКТ О ПОВРЕЖДЕНИИ','#57445c','900 16px system-ui');text(c,0,18,'−4 000 ₽','#a04a61','950 55px system-ui');text(c,0,46,'Крыло, крепление и ремонт','#715b66','750 13px system-ui');
  line(c,[-161,67],[162,67],'#ad8b93',1);text(c,-163,88,'Составила: Нина, бухгалтерия','#715966','720 11px system-ui','left');
  c.save();c.translate(119,74);c.rotate(-.22);rr(c,-36,-12,72,23,4,'#e1acaf','#af596d');text(c,0,4,'К ОПЛАТЕ','#963d56','900 10px system-ui');c.restore();
  c.restore();
 }else{
  lobby();c.save();c.translate(pan,0);
  const fall=cur===1?smooth(.76,1.52):0,cour=cur===0?smooth(.1,2.1):1;
  const sx=450+(1-cour)*155;
  if(cur!==3)scooter(sx+(cur===1?10*fall:0),251+(cur===1?2*fall:0),fall);
  if(cur===0){
   dima(c,673-72*cour,280-9*cour,-1.45,u*9,Math.sin(cour*Math.PI)*.65,1.26);const d=smooth(.3,4);dima(c,148+244*d,246,1.22,u*11,Math.sin(d*Math.PI)*.82,1.64,true);
  }else if(cur===1){
   dima(c,669,277,-1.22,0,0,1.31);
   const sh=smooth(.0,.82),recovery=smooth(2.35,3.8);
   const dx=392+57*sh+30*fall-11*recovery,dy=246+4*fall;
   c.save();c.translate(dx,dy);c.rotate(1.47*fall-.88*recovery);
   dima(c,0,0,-1.43,u*13,(1-fall)*.83*(1-smooth(.62,.95)),1.64,u<.79);c.restore();
   if(u>=.79){
    const sec=u-.79,impact=clamp(sec/.42),slide=smooth(1.14,1.65),trayX=431+33*impact+24*slide, trayY=Math.min(255,195+340*sec*sec);
    c.save();c.translate(trayX,trayY);c.rotate(.04+.12*Math.sin(impact*Math.PI));ellipse(c,2,4,17,5,'#49314982');rr(c,-14,-2,31,5,2,'#876273');c.restore();
    for(let i=0;i<3;i++){const xx=trayX+3+i*8+(4+i*3)*slide,yy=Math.min(258+i*2,trayY-7+i*.9);c.save();c.translate(xx,yy);c.rotate(impact*(.8+i*.4));rr(c,-3,-5,6.8,8,1,'#f3d09f');c.restore()}
    if(impact>.95)ellipse(c,trayX+14,259,9+10*slide,2.7+slide*2.6,'#94634f88')
   }
  }else{
   dima(c,420,254,-.83,0,.03,1.60);dima(c,326,247,.86,0,0,1.35);
   const dra=smooth(.25,1.6);poly(c,[[551+dra*17,214],[602+dra*17,211],[614+dra*17,215],[565+dra*17,219]],'#eecfa0','#9c717e');
   text(c,589+dra*17,211,'4 600 ₽','#ffe0aa','850 10px system-ui');
  }
  c.restore();
 }
 const v=c.createRadialGradient(370,164,92,370,164,410);v.addColorStop(0,'#15132600');v.addColorStop(1,'#15132680');c.fillStyle=v;c.fillRect(0,25,740,292);
 c.fillStyle='#171528';c.fillRect(0,0,740,26);c.fillRect(0,315,740,25);
 text(c,16,18,'ООО «МЕЖДУ ДЕЛОМ»  /  '+(cur===2?'БУХГАЛТЕРИЯ':'ВХОДНАЯ ЗОНА'),'#e6d5e0','800 11px system-ui','left');
 const frac=clamp(u*1000/DURATION[cur]);rr(c,16,323,708,5,3,'#55445f');if(frac>0)rr(c,16,323,708*frac,5,3,'#ffcc7b');
 if(cur===1&&u>=1.15&&!cin.hit){cin.hit=true;ping(135)}
 if(cur<3&&frac>=1)next();
}
function animation(t){
 nowVisual=t;const dt=Math.min(.09,Math.max(0,(t-last)/1000));last=t;
 if(!filmOpen){if(!document.hidden)trafficStep(streetTraffic,dt);if($('ending').hidden)moveHero(dt);}
 if(!filmOpen&&s.seen&&!document.hidden&&$('ending').hidden){
  const n=Date.now();clock=n;s.stamped=n;
  const receipt=tick(s,dt);
  if(receipt){const sources=receipt.sources.map(v=>ROOM[v.i].tag+' +'+rub(v.amount)).join(' · ');
   log('Выручка отделов: +'+rub(receipt.amount)+' ('+sources+').');save();}
  if(count(s)){
   const charged=patrolStep(s,dt);
   if(charged){const fee=cents(charged.amount);log('Штрафная машина: −'+fee+' (90% от '+cents(charged.before)+').');flash('Контроль снял '+fee+' · 90% кассы');ping(180);save();ui()}
  }
  if($('ending').hidden&&count(s)){const r=eventStep(s,dt);if(r?.incident){questFlashUntil=t+7500;log('Срочно, '+ROOM[r.incident.i].tag+': '+r.incident.title+'!');flash(r.incident.title+' · кнопка «Событие»');ping(385);ui();}else if(r?.miss){log(r.miss);ui();save();}}
  if(n-saveAt>4000){saveAt=n;save()}
 }else if(!s.seen){clock=Date.now()}
 if(t-redraw>=16.2){if(filmOpen)cin(t);else board(t);redraw=t}
 if(!animation.uiAt||t-animation.uiAt>=250){ui();animation.uiAt=t}
 if(t>toastUntil)$('toast').classList.remove('on');
 requestAnimationFrame(animation)
}
window.addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
ui();resizeOffice();new ResizeObserver(resizeOffice).observe(cvs);if(!s.seen)openIntro();requestAnimationFrame(animation);
})();
