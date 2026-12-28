const $=id=>document.getElementById(id);
const NO='https://burnt-anglerfish-e16.notion.site/';
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- projects ---- */
const WORK=[
{id:'gambit',name:'Gambit',kind:'job search app',
 text:'Job hunting is a second job, so I built something to do the dull half. Gambit reads job boards every day, drops what doesn\'t fit and lines up the rest for me.',
 facts:[['5,555','openings read'],['269','worth applying to']],note:'Google Sheets, Apps Script and an AI agent. Counts from 27 December 2026.',
 shots:[['gambit-1','Where I finish the applications that need a human. Companies and roles here are made-up samples.'],['gambit-2','Every square is a real opening. The gold ones went out.']]},
{id:'abacus',name:'Abacus & Accrue',kind:'finance tools',
 text:'Every cab trip has to pass a check before a client can be billed. That used to be done by hand. Abacus shows where each trip is stuck. Accrue estimates revenue and cost before the books close.',
 facts:[['98.6%','match with actuals, for Accrue']],note:'Built at MoveInSync for the finance and billing teams.',rods:true,
 links:[['Read the case',NO+'24cb5b4915d780a2b7dccc98720efe80']]},
{id:'sarthi',name:'BITS Sarthi',kind:'exam prep',
 text:'Mock tests and mentoring for students trying to get into BITS. A friend had the idea and wrote the code. I worked on what the product should do and how to price it.',
 facts:[['2,177','students joined in 2026'],['3','test plans on the price ladder']],
 links:[['Visit bitssarthi.in','https://bitssarthi.in']],
 shots:[['sarthi-1','The home page, in its winter outfit.'],['sarthi-2','The three plans, priced as steps.']]},
{id:'zepto',name:'Zepto Health',kind:'product case',
 text:'What if urgent medicines reached you in 20 minutes? I designed a small store built around that promise, then checked if the money works. My own case study, not work for Zepto.',
 facts:[['₹45L','to open one store'],['12 to 14','months to earn it back'],['31.8%','contribution margin']],
 links:[['Read the case',NO+'29ab5b4915d780f59feae9bed2925e6e']],
 shots:[['zepto-1','The cover.'],['zepto-2','The money for one order, one store and one customer.'],['zepto-3','How an order moves from the app to the door.']]},
{id:'plum',name:'Plum',kind:'product teardown',
 text:'Patients kept cancelling or missing their online doctor calls. I surveyed 88 people, found out why, and drew five fixes, screen by screen. My own teardown, not work for Plum.',
 facts:[['14% to 5%','cancellations, my target'],['5% to 1%','no-shows, my target']],
 links:[['Read the case',NO+'2deb5b4915d78084bcb0c5ea171cb6cc']],
 shots:[['plum-1','A score that shows people what missing a call costs.'],['plum-2','Reminders that reach you, and someone who cares about you.'],['plum-3','Moving a call without opening the app.'],['plum-4','More about the doctor, so people trust the booking.']]},
{id:'models',name:'Finance models',kind:'valuation and deals',
 text:'What is Delhivery worth? Was buying Ecom Express a good deal? Would a buyout of TCI Express pay? One spreadsheet each. Practice on public data, not investment advice.',
 facts:[['Rs282','my value for a Rs459 share'],['21.7%','base case return on the buyout']],
 links:[['Valuation deck','projects/Delhivery_Pitch_Book.pdf'],['Deals deck','projects/Deal_Pitch_Book_Merger_and_LBO.pdf'],['Valuation Excel','projects/Delhivery_Valuation_Model.xlsx'],['Merger Excel','projects/Delhivery_Ecom_Merger_Model.xlsx'],['Buyout Excel','projects/TCI_Express_LBO_Model.xlsx']],
 shots:[['models-1','Eight views of what one company is worth, side by side.'],['models-4','What you would have to believe to pay Rs459.'],['models-2','Earnings per share after the Ecom Express deal.'],['models-3','Where the return on the TCI Express buyout comes from.']]}];

const tabs=$('tabs'),stage=$('stage'),about=$('about');let cur=-1,shot=0;
tabs.innerHTML=WORK.map((w,i)=>`<button role="tab" id="tab-${w.id}" aria-controls="stage" data-i="${i}">${w.name.replace('&','&amp;')}<small>${w.kind}</small></button>`).join('');
const drawShot=()=>{const w=WORK[cur],s=w.shots[shot];
 stage.innerHTML=`<button class="shot" type="button" aria-label="Enlarge: ${s[1]}"><img src="work/${s[0]}.webp" alt="${w.name}: ${s[1]}" width="1440" height="810"></button><div class="under"><p>${s[1]}</p><div class="thumbs">${w.shots.map((t,i)=>`<button type="button" data-t="${i}" aria-current="${i===shot}" aria-label="Picture ${i+1} of ${w.shots.length}"><img src="work/${t[0]}-s.webp" alt=""></button>`).join('')}</div></div>`};
function show(i){if(i===cur)return;cur=i;shot=0;const w=WORK[i];
 [...tabs.children].forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});
 if(innerWidth<=1180){const b=tabs.children[i];tabs.scrollTo({left:b.offsetLeft-tabs.offsetLeft-20,behavior:calm?'auto':'smooth'})}
 stage.setAttribute('aria-labelledby','tab-'+w.id);
 about.innerHTML=`<p>${w.text}</p><dl>${w.facts.map(f=>`<dt>${f[0]}</dt><dd>${f[1]}</dd>`).join('')}</dl>${w.note?`<p>${w.note}</p>`:''}<div class="go">${(w.links||[]).map(l=>`<a href="${l[1]}">${l[0]}</a>`).join('')}</div>`;
 w.rods?rods():drawShot()}
tabs.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b){show(+b.dataset.i);history.replaceState(null,'','#work/'+WORK[cur].id)}});
tabs.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();show((cur+d+WORK.length)%WORK.length);tabs.children[cur].focus()});
stage.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t){shot=+t.dataset.t;drawShot();stage.querySelectorAll('.thumbs button')[shot].focus();return}
 if(e.target.closest('.shot'))enlarge(WORK[cur].shots.map(s=>['work/'+s[0]+'.webp',s[1]]),shot)});

/* the abacus, drawn */
const BC=['#b8441a','#e0962b','#5d8a4a','#264534'];
function rods(){const L=['Incomplete','In audit','Invoiced','Billed'],on=[2,4,6,9];
 stage.innerHTML=`<div class="rods"><svg viewBox="0 0 800 430" role="group" aria-label="An abacus with one row for each billing stage"><rect x="170" y="14" width="616" height="402" rx="14" fill="none" stroke="#8f5e31" stroke-width="20"/>${L.map((t,r)=>{const y=76+r*93;return `<text x="150" y="${y+7}" text-anchor="end" font-size="22" font-weight="600" fill="#1a2a20">${t}</text><path d="M180 ${y}H776" stroke="#6d5a45" stroke-width="5"/>${Array.from({length:10},(_,b)=>`<g class="bead" data-r="${r}" data-b="${b}"><ellipse cx="${207+b*37}" cy="${y}" rx="17" ry="33" fill="${BC[r]}"/><ellipse cx="${202+b*37}" cy="${y-12}" rx="4" ry="10" fill="#fff" opacity=".35"/></g>`).join('')}`}).join('')}</svg></div><div class="under"><p>A drawing, not a screenshot. The real screens hold client billing data, so they stay inside MoveInSync. You can still slide the beads.</p></div>`;
 const set=()=>stage.querySelectorAll('.bead').forEach(g=>{const right=+g.dataset.b>=10-on[g.dataset.r];g.style.transform=right?'translateX(208px)':'none'});
 setTimeout(set,calm?0:250);
 stage.querySelector('svg').addEventListener('click',e=>{const g=e.target.closest('.bead');if(!g)return;const r=g.dataset.r,b=+g.dataset.b;on[r]=b>=10-on[r]?9-b:10-b;set()})}
$('mini').innerHTML=`<rect x="6" y="6" width="138" height="158" rx="7" fill="#e9dcc3" stroke="#8a4f22" stroke-width="12"/>${[0,1,2,3].map(r=>`<path d="M12 ${34+r*34}H138" stroke="#6d5a45" stroke-width="2.5"/>${[0,1,2,3,4,5,6].map(b=>`<ellipse cx="${21+b*11.4+(b>=[5,4,3,1][r]?34:0)}" cy="${34+r*34}" rx="5.4" ry="12" fill="${BC[r]}"/>`).join('')}`).join('')}`;

/* ---- more projects ---- */
const FILES=[['Product and operations',[['Driver sobriety checks','My case answer: check every driver before a trip is assigned','2fab5b4915d780b0914bd622dd5304d1','sober.svg'],['Godrej supply chain','How Godrej plans, stocks and ships. A team project','254b5b4915d780db9060f1cc65006785','godrej.webp']]],
['Strategy',[['GenAI in financial services','An 18-month roadmap and the risks to plan for','261b5b4915d7803783c5c3de03848d65','genai.webp'],['Madras Cafe at airports','Should a South Indian cafe chain open at airports?','254b5b4915d780ac8165e03a76513bbc','madras.webp'],['India\'s FMCG market','How big it is, how it splits, what is changing','254b5b4915d780108cb2dde860905234','fmcg.webp']]],
['Finance',[['BPCL\'s annual report','Profit, cash flow, debt and ratios, read line by line','254b5b4915d78079b92de1d411f56cd3','bpcl.webp'],['Derivatives models','Forwards, futures and options. I was a TA for the course','264b5b4915d78054adc3cde287e7ac78','deriv.webp'],['Five-stock portfolio','Same five NIFTY stocks, weighted four ways, compared on return and risk','24db5b4915d781fbbffcea1038bb4d02','markowitz.svg'],['Mumbai Trans Harbour Link','How a mega bridge was paid for','254b5b4915d7809184f0fb223ccb9777','mthl.webp']]]];
$('files').innerHTML=FILES.map(([h,l])=>`<div><h3>${h}</h3>${l.map(p=>`<a href="${NO+p[2]}"><img src="work/more-${p[3]}" alt="" width="480" height="300" loading="lazy"><span><b>${p[0]}</b><small>${p[1]}</small></span></a>`).join('')}</div>`).join('');

/* ---- experience, as knight moves ---- */
const XP=[['MoveInSync','Associate Program Manager','Jun 2026 to now, Bengaluru','Cost and revenue strategy for 130+ enterprise clients. Built Abacus and Accrue, and wrote the spec for a live plan-vs-actual dashboard.',5,5],
['BITS Pilani','B.E. Mechanical, Minor in Finance','2022 to 2026, Pilani','TA for Derivatives and Risk Management. Students\' Union and peer mentorship committees.',4,3],
['Virtuoso Optoelectronics','Strategy and Operations Intern','Jul to Dec 2025, Nashik','A dashboard with 25+ KPIs that cut decision time by 45%, and cost models behind an approved government incentive.',2,2],
['BPCL','Industrial Engineering Intern','May to Jul 2024, Jaipur','Mapped how LPG cylinders are pressure tested, and found the bottlenecks and safety gaps.',1,0]];
$('roles').innerHTML=XP.map((x,i)=>`<button type="button" data-x="${i}" aria-pressed="${!i}"><b>${x[1]}, ${x[0]}</b><small>${x[2]}</small><span>${x[3]}</span></button>`).join('');
{const c=(f,r)=>[f*50+25,(7-r)*50+25],P=XP.map(x=>c(x[4],x[5]));let h='';
for(let r=0;r<8;r++)for(let f=0;f<8;f++)h+=`<rect x="${f*50}" y="${(7-r)*50}" width="50" height="50" fill="${(f+r)%2?'#eef0d8':'#7c9a5c'}"/>`;
h+=`<rect id="ks" width="50" height="50" fill="#ffc24a"/>`;
for(let i=1;i<P.length;i++){const a=P[i],b=P[i-1],m=Math.abs(b[1]-a[1])>Math.abs(b[0]-a[0])?[a[0],b[1]]:[b[0],a[1]];h+=`<path d="M${a}L${m}L${b}" fill="none" stroke="#1a2a20" stroke-opacity=".5" stroke-width="4" stroke-linejoin="round" stroke-dasharray="2 8" stroke-linecap="round"/>`}
P.forEach((p,i)=>h+=`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#1a2a20"/>`);
h+=`<g id="kn"><text y="17" font-size="50" text-anchor="middle" fill="#fff" stroke="#1a2a20" stroke-width="2.4" paint-order="stroke">&#9822;</text></g>`;
$('board').innerHTML=h;
const go=i=>{$('kn').style.transform=`translate(${P[i][0]}px,${P[i][1]}px)`;$('ks').style.transform=`translate(${P[i][0]-25}px,${P[i][1]-25}px)`;[...$('roles').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j))};go(0);
$('roles').addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(b)go(+b.dataset.x)})}

/* ---- photos ---- */
const PH=[['tower-night','The clock tower under a pink night sky'],['valley-light','Light pouring into the valley'],['red-arch','A painted arch lit red'],['sun-water','Sun setting over still water'],['waterfall','A waterfall at the end of the trail'],['hill-slope','A hillside in winter light'],['bare-tree','A bare tree against a violet sky'],['tomb-garden','Picnics in the shadow of a dome'],['green-waves','The sea, just after the light left'],['evening-ride','Sunset from the back of a scooter'],['tower-morning','The clock tower on a clear morning'],['fire','Fire, in black and white'],['palm','One palm taller than the rest'],['tower-cloud','A cloud building itself over the hills'],['lights-palace','A palace drawn in lights'],['statue-road','The roundabout at golden hour'],['wet-beach','A beach holding the last of the light'],['tower-corridor','The clock tower from a corridor'],['tower-trees','Framed by neem trees'],['grass-tower','The clock tower, out of focus on purpose']];
const film=$('film');
film.innerHTML=PH.map(([f,c],i)=>`<button type="button" data-p="${i}" aria-label="Open photo: ${c}"><img src="photos/${f}-s.webp" alt="${c}"></button>`).join('');
film.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b)enlarge(PH.map(p=>['photos/'+p[0]+'.jpg',p[1]]),+b.dataset.p)});
document.querySelector('.arrows').addEventListener('click',e=>{const b=e.target.closest('[data-by]');if(b)film.scrollBy({left:b.dataset.by*film.clientWidth*.8,behavior:calm?'auto':'smooth'})});

/* ---- larger picture ---- */
const big=$('big');let set=[],at=0;
const put=()=>{const i=big.querySelector('img');i.src=set[at][0];i.alt=set[at][1];big.querySelector('figcaption').textContent=set[at][1];big.querySelectorAll('.pv,.nx').forEach(b=>b.style.visibility=set.length>1?'':'hidden')};
const step=d=>{at=(at+d+set.length)%set.length;put()};
function enlarge(s,i){set=s;at=i;put();big.showModal()}
big.addEventListener('click',e=>{if(e.target.closest('.pv'))step(-1);else if(e.target.closest('.nx'))step(1);else if(e.target.tagName!=='IMG')big.close()});
big.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});

/* ---- puzzle ---- */
{const svg=$('pz'),q=40,F='abcdefgh',START={g1:'♔',a1:'♖',f2:'♙',g2:'♙',h2:'♙',g8:'♚',f7:'♟',g7:'♟',h7:'♟'},white='♔♖♙';let P,sel,done;
const say=t=>$('pzm').textContent=t;
const draw=()=>{let h='';for(let r=0;r<8;r++)for(let f=0;f<8;f++){const s=F[f]+(r+1);h+=`<rect data-s="${s}" x="${f*q}" y="${(7-r)*q}" width="${q}" height="${q}" fill="${sel===s?'#ffc24a':(f+r)%2?'#eef0d8':'#7c9a5c'}"/>`}
for(const s in P){const f=F.indexOf(s[0]),r=+s[1]-1,w=white.includes(P[s]);h+=`<text data-s="${s}" x="${f*q+20}" y="${(7-r)*q+31}" font-size="32" text-anchor="middle" fill="${w?'#fff':'#111'}" stroke="${w?'#222':'none'}" stroke-width="1.6" paint-order="stroke">${{'♔':'♚','♖':'♜','♙':'♟'}[P[s]]||P[s]}&#xFE0E;</text>`}svg.innerHTML=h};
const fresh=()=>{P={...START};sel=null;done=false;draw()};fresh();
svg.addEventListener('click',e=>{const s=e.target.dataset&&e.target.dataset.s;if(!s)return;
if(done){fresh();say('Fresh board. White to move.');return}
if(P[s]&&white.includes(P[s])){sel=s;draw();say(P[s]==='♖'?'The rook. Good instinct. Now where?':P[s]==='♔'?'The king can\'t do much from here.':'A pawn push won\'t do it in one.');return}
if(!sel){say('Tap one of the white pieces first.');return}
if(P[sel]==='♖'&&s==='a8'){P.a8='♖';delete P.a1;sel=null;done=true;draw();say('Checkmate. The king is boxed in by its own pawns. Tap the board to play again.');return}
say(P[sel]==='♖'&&(s[0]==='a'||(s[1]==='1'&&s<'g1'))?'Legal, but Black gets to breathe. Look at the back rank.':'That piece can\'t go there. Try again.');sel=null;draw()})}

/* ---- getting around ---- */
const secs=[...document.querySelectorAll('main>section')],links=[...document.querySelectorAll('#nav a')],rail=$('rail'),kn=rail.querySelector('.kn');
const max=()=>document.documentElement.scrollHeight-innerHeight;let hide;
function where(){const y=scrollY,m=max();let s=secs[0];for(const x of secs)if(x.offsetTop-innerHeight*.35<=y)s=x;if(y>=m-90)s=secs[secs.length-1];
 links.forEach(a=>{const on=a.hash==='#'+s.id;a.classList.toggle('on',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});
 kn.style.top=Math.max(0,Math.min(1,y/m))*100+'%';kn.firstElementChild.textContent=s.dataset.name}
addEventListener('scroll',()=>{where();rail.classList.add('move');clearTimeout(hide);hide=setTimeout(()=>rail.classList.remove('move'),900)},{passive:true});addEventListener('resize',where);
const drag=e=>{const r=rail.getBoundingClientRect();scrollTo({top:(e.clientY-r.top)/r.height*max(),behavior:'instant'})};
rail.addEventListener('pointerdown',e=>{e.preventDefault();rail.setPointerCapture(e.pointerId);drag(e);rail.onpointermove=drag});
['pointerup','pointercancel'].forEach(t=>rail.addEventListener(t,()=>rail.onpointermove=null));
const OLD={stories:'work',projects:'more',moves:'path',lens:'off',day:'off',ask:'contact',how:'contact'};
function route(){const h=location.hash.slice(1),[a,b]=h.split('/');const i=WORK.findIndex(w=>w.id===b);if(a==='work'){show(i<0?Math.max(cur,0):i);if(b)$('work').scrollIntoView()}else if(OLD[a])location.replace('#'+OLD[a])}
addEventListener('hashchange',route);document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#work/"]');if(a&&a.hash===location.hash)route();const c=$('cv');if(c.open&&!c.contains(e.target))c.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('cv').open=false});
$('copy').addEventListener('click',e=>navigator.clipboard.writeText('abrolruchit@gmail.com').then(()=>{e.target.textContent='Copied';setTimeout(()=>e.target.textContent='Copy email',1600)},()=>e.target.textContent='Could not copy'));
show(0);route();where();
