// ---------- What if AI paid you? (Alia, hypothesis) ----------
const AL=(o)=>Object.assign({hair:'long',glasses:false},o);
const CAP=(y,html,u,a,size=52)=>T(80,y,`<div style="width:920px;font-family:MS,MSX;font-weight:800;font-size:${size}px;line-height:1.15;color:#034620">${html}</div>`,ap(u,a));
const card=(x,y,w,h,bg,inner,u,a)=>T(x,y,`<div style="width:${w}px;height:${h}px;box-sizing:border-box;background:${bg};border:4px solid #034620;border-radius:20px;padding:22px 26px">${inner}</div>`,ap(u,a));
const coin=(x,y,s,u,a)=>{const p=P(u,a,.3),fy=y-((GT*120+x)%260)*0;return T(x,y,`<div style="width:${s}px;height:${s}px;border-radius:50%;background:#e2b04a;border:4px solid #034620;display:flex;align-items:center;justify-content:center;font-family:MS,MSX;font-weight:800;font-size:${s*.5}px;color:#034620">₹</div>`,`opacity:${p};transform:translateY(${(1-p)*-60+Math.sin(GT*3+x)*8}px) rotate(${Math.sin(GT*2+y)*12}deg)`)};
const HYP=(y)=>T(80,y,`<span class="lab" style="font-size:22px;background:#f6e2b4;border:2px solid #e2b04a;border-radius:999px;padding:6px 16px">HYPOTHESIS · NOT A REAL FEATURE (YET)</span>`);


const RN=(o)=>Object.assign({glasses:false,mustache:true},o);
const BIG=(y,html,size=84)=>T(80,y,`<div style="width:920px;font-family:MS,MSX;font-weight:800;font-size:${size}px;line-height:1.08;color:#034620">${html}</div>`);
const NUM=(n,u)=>T(80,280,`<div style="width:110px;height:110px;border-radius:50%;background:#034620;color:#e2b04a;display:flex;align-items:center;justify-content:center;font-family:MS,MSX;font-weight:800;font-size:66px">${n}</div>`,ap(u,0,.25));
function stamp(x,y,txt,u,a){const p=P(u,a,.25);return T(x,y,`<div style="font-family:MS,MSX;font-weight:800;font-size:150px;color:#a8452a;border:12px solid #a8452a;border-radius:24px;padding:0 34px;letter-spacing:.04em">${txt}</div>`,`opacity:${p};transform:rotate(-10deg) scale(${2.2-1.2*p})`)}


// speech bubble near a character; side 'l' (Ronnie, left) or 'r' (Alia, right)
function say(side,y,html,u,a,col){const p=P(u,a,.2);const x=side==='l'?60:420;
  return T(x,y,`<div style="width:620px;box-sizing:border-box;background:${col||'#fff'};border:5px solid #034620;border-radius:28px;padding:22px 28px;font-family:MS,MSX;font-weight:800;font-size:48px;line-height:1.2;color:#034620;position:relative">${html}<div style="position:absolute;${side==='l'?'left:70px':'right:70px'};bottom:-30px;width:0;height:0;border-left:22px solid transparent;border-right:22px solid transparent;border-top:30px solid #034620"></div></div>`,`opacity:${p};transform:scale(${.85+.15*p});transform-origin:${side==='l'?'left':'right'} bottom`)}
// the two characters, always on stage
function duo(u,rm,am,ro,ao){return sv(rohan(-70,930,1.25,RN(Object.assign({mood:rm},ro||{}))),0,0)+sv(rohan(540,930,1.25,AL(Object.assign({mood:am},ao||{}))),0,0)+
  T(120,1790,`<span class="lab" style="font-size:28px">RONNIE</span>`)+T(760,1790,`<span class="lab" style="font-size:26px">ALIA</span>`)}

const H2=(a,b,cls='',u)=>BIG(280,a,76)+BIG(368,`<span class="mark${cls}">${b}</span>`,76);
const chip=(t,u,a,red)=>`<span style="display:inline-block;margin:0 10px 12px 0;background:${red?'#f3d7cc':'#dfe9e2'};border:3px solid ${red?'#a8452a':'#2d7049'};border-radius:12px;padding:8px 16px;font-family:MS,MSX;font-weight:700;font-size:30px;color:${red?'#a8452a':'#034620'};opacity:${P(u,a,.2)}">${t}</span>`;
const TOOLS=[['Design app',1],['CRM seats x5',0],['Video calls',1],['Cloud storage',0]];
function list(u,a,shown,judge){return T(80,680,`<div style="width:700px">${TOOLS.slice(0,shown).map((r,i)=>{const p=P(u,a+i*.35,.2), j=judge!=null?P(u,judge+i*.45,.15):0, kill=!r[1]&&j>.5;
  return `<div style="display:flex;align-items:center;gap:14px;margin-bottom:12px;opacity:${p}"><div style="flex:1;display:flex;justify-content:space-between;background:#fff;border:3px solid #034620;border-radius:10px;padding:8px 16px;font-family:MS,MSX;font-weight:700;font-size:30px;${kill?'text-decoration:line-through;color:#a8452a;':''}"><span>${r[0]}</span><span style="color:#3f5e4b">/month</span></div><span style="font-family:MS,MSX;font-weight:800;font-size:40px;width:40px;color:${r[1]?'#2d7049':'#a8452a'};opacity:${j}">${r[1]?'✓':'✗'}</span></div>`}).join('')}</div>`);}
const HOOKH=(u)=>H2('Paying for software','nobody uses',' loss',u);

// 0 Alia: nobody opens these apps
SC.push({kick:'MONEY LEAK',ring:[520,700,1100],d:2.5,f:u=>HOOKH(u)+say('r',520,'Nobody even opens these apps!',u,.1)+duo(u,'neutral','happy',{},{look:true})});
// 1 Ronnie: we only signed up for 3
SC.push({kick:'MONEY LEAK',ring:[520,700,1100],d:2.5,f:u=>HOOKH(u)+say('l',520,'Kya? We only signed up for 3 tools!',u,.05)+duo(u,'worried','neutral',{scratch:true})});
// 2 Alia: 3 became 11
SC.push({kick:'THE PROBLEM',ring:[-500,1100,1000],d:4,f:u=>{const n=Math.min(11,3+Math.floor(clamp((u-.3)/2.2)*8));
  return H2('3 tools quietly',`became ${n}`,n>=11?' loss':'',u)+say('r',480,'Trials turned into monthly charges!',u,.15)+
  T(80,700,`<div style="width:900px">${chip('Free trial → auto-renew',u,1,1)}${chip('Seats for people who left',u,1.6,1)}${chip('Two apps, same job',u,2.2,1)}</div>`)+duo(u,'worried','neutral',{sweat:true})}});
// 3 Ronnie: card statement too long
SC.push({kick:'STEP 1',ring:[600,1250,900],d:3,f:u=>H2('List every','recurring charge','',u)+say('l',500,'Card statement itna lamba… who reads it?',u,.1)+duo(u,'worried','neutral',{scratch:true})});
// 4 Alia: last 3 months
SC.push({kick:'STEP 1',ring:[600,1250,900],d:3,f:u=>H2('List every','recurring charge','',u)+say('r',500,'Last 3 months. Bank + cards.',u,.05)+list(u,.4,4)+duo(u,'neutral','happy')});
// 5 Alia: used this month? cancel
SC.push({kick:'STEP 2',ring:[-450,1300,900],d:4,f:u=>H2('Used this month?','No? Cancel it.',' loss',u)+say('r',500,'One question per tool.',u,.05)+list(u,-5,4,1.2)+duo(u,'happy','happy')});
// 6 Alia: renewal calendar
SC.push({kick:'STEP 3',ring:[600,1300,1000],d:4,f:u=>H2('One','renewal calendar','',u)+say('r',500,'Nothing renews without a yes.',u,.05)+
  T(120,680,`<div style="display:grid;grid-template-columns:repeat(7,90px);gap:8px;background:#fff;border:4px solid #034620;border-radius:16px;padding:18px">${Array.from({length:28},(_,i)=>{const d=i+1,h=[5,13,24].indexOf(d);const on=h>=0&&u>.8+h*.5;return `<div style="height:56px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-family:MS,MSX;font-weight:700;font-size:28px;background:${on?'#e2b04a':'transparent'};${on?'border:3px solid #034620;':''}">${d}</div>`}).join('')}</div>`,ap(u,.3))+duo(u,'neutral','happy')});
// 7 Ronnie: wah, money back
SC.push({kick:'THE RESULT',ring:[-500,1350,900],d:3.5,f:u=>H2('1 hour of work.','Money back monthly.','',u)+say('l',500,'Wah! Every single month?',u,.05,'#f6e2b4')+
  T(80,740,`<div style="width:900px">${chip('Fewer tools',u,1)}${chip('No surprise renewals',u,1.4)}</div>`)+duo(u,'cheer','happy',{jump:u>.3})});
// 8 Alia: rule
SC.push({kick:'THE RULE',ring:[560,1250,1000],d:4,f:u=>BIG(280,'Tools are cheap.',76)+BIG(368,`<span class="mark loss">Forgotten</span> ones aren’t.`,70)+say('r',480,'Repeat it every quarter!',u,.6)+duo(u,'happy','happy',{},{look:true})});
// 9 CTA
SC.push({kick:'YOUR TURN',ring:[-300,150,1700],green:true,d:4.5,f:u=>
  `<div class="hl" style="${ap(u,.1)}">How many</div><div class="hl" style="top:372px;${ap(u,.3)}"><span class="mark">subscriptions</span> do</div><div class="hl" style="top:464px;${ap(u,.5)}">you pay for?</div>`+
  T(80,620,`<div style="display:flex;flex-direction:column;gap:20px;align-items:flex-start"><span style="background:#2d7049;border:4px solid #f7f5ef;border-radius:16px;padding:14px 26px;font-family:MS,MSX;font-weight:800;font-size:44px;color:#fff;opacity:${P(u,1.2,.3)}">💬 Comment your guess</span><span style="background:#a8452a;border:4px solid #f7f5ef;border-radius:16px;padding:14px 26px;font-family:MS,MSX;font-weight:800;font-size:44px;color:#fff;opacity:${P(u,2,.3)}">📌 Save this</span></div>`)+
  `<div style="opacity:${P(u,.4,.4)}">`+sv(rohan(300,1000,1.1,AL({mood:'cheer'})),0,0)+`</div>`});
