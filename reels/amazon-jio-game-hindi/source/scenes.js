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
  T(120,1790,`<span class="lab" style="font-size:28px">RONNIE (PAPA)</span>`)+T(760,1790,`<span class="lab" style="font-size:26px">ALIA</span>`)}
// opening frame, reused at the end for a seamless loop
const HOOK=(u)=>BIG(280,`Amazon ne apna AI`,80)+BIG(375,`<span class="mark">FREE</span> mein de diya?`,80)+say('l',560,'Arre! Par kyun bhai?',u,-1)+duo(u,'worried','neutral',{scratch:true});

// beats are filled from the dialogue timings (see vo file)
SC.push({kick:'1 DEC 2026',ring:[520,700,1100],d:3,f:u=>HOOK(u)});
SC.push({kick:'ALIA EXPLAINS',ring:[-500,1100,1000],d:3,f:u=>
  BIG(280,`Jio yaad hai? 📱`,80)+
  say('r',460,'Papa, Jio yaad hai? SIM free di thi… phir?',u,.1)+
  T(150,860,`<div style="display:flex;gap:26px;align-items:center;opacity:${P(u,1.2,.3)}"><div style="background:#fff;border:4px solid #034620;border-radius:16px;padding:16px 22px;font-family:MS,MSX;font-weight:800;font-size:40px">SIM: <span class="mark">FREE</span></div><div style="font-family:MS,MSX;font-weight:800;font-size:50px">→</div><div style="background:#fff;border:4px solid #034620;border-radius:16px;padding:16px 22px;font-family:MS,MSX;font-weight:800;font-size:40px">Recharge: ₹₹₹</div></div>`)+
  duo(u,'neutral','happy',{},{look:true})});
SC.push({kick:'RONNIE REMEMBERS',ring:[600,1250,900],d:2.5,f:u=>
  BIG(280,`Free SIM →`,76)+BIG(370,`<span class="mark">paid recharge</span>`,76)+say('l',560,'Phir recharge ke paise! Haan, yaad hai 😄',u,.1)+duo(u,'cheer','happy')});
SC.push({kick:'THE PLAN',ring:[-450,1300,900],d:5,f:u=>
  BIG(280,`Amazon is <span class="mark">going to</span>`,72)+BIG(370,`play the Jio game`,72)+
  T(80,500,`<div style="width:920px;display:flex;gap:24px;align-items:center;opacity:${P(u,1.5,.3)}"><div style="font-size:120px">🏠💻</div><div style="font-family:MS,MSX;font-weight:800;font-size:44px;line-height:1.2">AI too big for a<br>home computer <span style="color:#a8452a">✗</span></div></div>`)+
  T(80,700,`<div style="width:920px;display:flex;gap:24px;align-items:center;opacity:${P(u,3.3,.3)}"><div style="font-size:120px">☁️🏢</div><div style="font-family:MS,MSX;font-weight:800;font-size:44px;line-height:1.2">Needs a <span class="mark">rented computer</span><br>= the “cloud”</div></div>`)+
  duo(u,'neutral','happy',{},{look:true})});
SC.push({kick:'THE QUESTION',ring:[600,1300,1000],d:2.5,f:u=>
  BIG(280,`Biggest rented computer?`,72)+say('l',600,'Aur sabse bada kiraaye ka computer kiska hai? 🤔',u,.1)+duo(u,'neutral','happy',{scratch:true})});
SC.push({kick:'THE ANSWER',ring:[-300,400,1300],d:1.2,f:u=>
  T(0,330,`<div style="width:1080px;text-align:center;font-family:MS,MSX;font-weight:800;font-size:180px;color:#a8452a;transform:scale(${1.5-.5*P(u,0,.15)})">AMAZON!</div>`)+say('r',620,'Amazon ka! 😏',u,.05,'#f6e2b4')+duo(u,'worried','cheer')});
SC.push({kick:'GOT IT',ring:[560,1250,1000],d:3,f:u=>
  BIG(280,`AI <span class="mark">FREE</span>,`,84)+BIG(380,`kiraaya <span class="mark loss">PAID</span> 😂`,84)+say('l',560,'Wah re Amazon!',u,.6)+duo(u,'cheer','happy',{jump:u>.8})});
SC.push({kick:'AUR HUMEIN FAYDA?',ring:[-500,1350,900],d:5,f:u=>
  BIG(280,`What’s in it <span class="mark">for us?</span>`,72)+
  T(80,440,`<div style="width:920px;display:flex;gap:14px;flex-wrap:wrap">${[['📱','Apps'],['🎧','Customer care'],['🧾','Billing software']].map((r,i)=>`<div style="background:#fff;border:4px solid #034620;border-radius:16px;padding:14px 20px;font-family:MS,MSX;font-weight:800;font-size:38px;opacity:${P(u,[.9,1.3,2.25][i],.2)}">${r[0]} ${r[1]}</div>`).join('')}</div>`)+
  T(80,620,`<div style="font-family:MS,MSX;font-weight:800;font-size:48px;color:#034620;opacity:${P(u,3.2,.3)}">could get <span class="mark">cheaper and smarter</span></div>`)+
  say('r',720,'Sab sasta aur smart ho sakta hai 💡',u,.3)+duo(u,'happy','happy',{},{look:true})});
SC.push({kick:'YOUR TURN',ring:[-300,150,1700],green:true,d:4,f:u=>
  `<div class="hl" style="${ap(u,.1)}">Do you trust</div>`+`<div class="hl" style="top:372px;${ap(u,.3)}"><span class="mark">FREE</span> things?</div>`+
  T(80,520,`<div style="display:flex;gap:30px;opacity:${P(u,1.4,.3)}"><div style="background:#2d7049;border:5px solid #f7f5ef;border-radius:20px;padding:20px 50px;font-family:MS,MSX;font-weight:800;font-size:70px;color:#fff">HAAN ✅</div><div style="background:#a8452a;border:5px solid #f7f5ef;border-radius:20px;padding:20px 50px;font-family:MS,MSX;font-weight:800;font-size:70px;color:#fff">NA ❌</div></div>`)+
  T(80,720,`<div style="font-family:MS,MSX;font-weight:800;font-size:50px;color:#e2b04a;opacity:${P(u,2.2,.3)}">Comment karo 👇</div>`)+
  T(80,820,`<div class="foot" style="font-size:24px;width:920px;color:#b9d0c1;opacity:${P(u,2.4,.3)}">Amazon released its Ergo AI model free to download on 1 Dec 2026. “Free model, paid cloud” is our analysis, not Amazon’s statement.</div>`)+
  `<div style="opacity:${P(u,.5,.4)}">`+sv(rohan(340,1000,.9,AL({mood:'cheer'})),0,0)+`</div>`});
// final beat: back to the opening frame (loop)
SC.push({kick:'1 DEC 2026',ring:[520,700,1100],d:1.2,f:u=>HOOK(u)});
