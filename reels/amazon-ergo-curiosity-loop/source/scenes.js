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


const LOCK=(y,u,a)=>T(80,y,`<span class="lab" style="font-size:26px;background:#034620;color:#e2b04a;border-radius:999px;padding:10px 22px">🔒 ANSWER AT THE END</span>`,`opacity:${P(u,a,.25)}`);
// shared hook frame: used at the very start AND the very end, so the reel loops seamlessly
function hookFrame(u,stampOn){return BIG(280,`Amazon gave away`,84)+BIG(378,`its AI for <span class="mark">FREE.</span>`,84)+
  T(280,610,`<div style="width:520px;height:340px;box-sizing:border-box;background:#c99a5b;border:6px solid #034620;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:MS,MSX;font-weight:800;font-size:54px;line-height:1.1;text-align:center;color:#fff">📦<br>AMAZON<br>ERGO</div>`)+
  (stampOn?stamp(560,830,'FREE',u,-1):'')+sv(rohan(240,1090,.95,RN({mood:'cheer',jump:true})),0,0);}

// 0 hook + open loop
SC.push({kick:'1 DEC 2026',ring:[520,700,1100],d:4.5,f:u=>
  hookFrame(u,false)+stamp(560,830,'FREE',u,.5)+
  T(80,480,`<div style="font-family:MS,MSX;font-weight:800;font-size:60px;color:#a8452a;opacity:${P(u,1.6,.25)}">But WHY? 🤔</div>`)+LOCK(1720,u,3.5)
});
// 1 what + tease #3
SC.push({kick:'MEET AMAZON ERGO',ring:[-500,1100,1000],d:5,f:u=>
  hl(u,'3 things it ','changes')+
  T(80,450,`<div style="font-size:40px;color:#3f5e4b;width:920px">for your business. Launched 1 Dec 2026.</div>`,ap(u,.4))+
  [['#1','Super cheap'],['#2','Your data, your servers'],['#3','Your own app, cheaper']].map((r,i)=>card(80,560+i*190,920,170,i===2?'#f6e2b4':'#fff',`<div style="display:flex;gap:26px;align-items:center;height:100%"><span style="font-family:MS,MSX;font-weight:800;font-size:60px;color:#a8452a">${r[0]}</span><span style="font-family:MS,MSX;font-weight:800;font-size:44px">${i===2?'❓ ❓ ❓':r[1]}</span></div>`,u,.8+i*.4)).join('')+
  T(80,1150,`<div style="font-family:MS,MSX;font-weight:800;font-size:50px;color:#034620;opacity:${P(u,3.6,.3)}"><span class="mark">#3 matters most</span> 👀</div>`)+LOCK(1720,u,0)+`<div style="opacity:${P(u,1.6,.4)}">`+sv(rohan(340,1250,.75,RN({mood:'neutral',scratch:true})),0,0)+`</div>`
});
// 2 cheap
SC.push({kick:'#1',ring:[600,1250,900],d:5.5,f:u=>
  `<div class="hl">Super <span class="mark">cheap</span></div>`+
  T(80,470,`<div style="display:flex;align-items:center;gap:30px;width:920px"><div style="width:220px;height:220px;flex:none;border-radius:50%;background:#e2b04a;border:6px solid #034620;display:flex;align-items:center;justify-content:center;font-family:MS,MSX;font-weight:800;font-size:110px;color:#034620">$1</div><div style="font-family:MS,MSX;font-weight:800;font-size:90px">=</div><div style="font-size:110px;line-height:1">📚</div><div style="font-family:MS,MSX;font-weight:800;font-size:60px;line-height:1.1">~7 thick<br>books</div></div>`,ap(u,.5))+
  T(80,760,`<div class="foot" style="font-size:28px;width:920px;opacity:${P(u,1.2,.3)}">$1 per 1M input tokens (~750,000 words) on Amazon Bedrock, per Amazon.</div>`)+
  CAP(860,`AI tools could get <span class="mark">cheaper</span> for you.`,u,2.2,58)+
  `<div style="opacity:${P(u,2.8,.4)}">`+sv(rohan(340,1150,.8,RN({mood:'happy'})),0,0)+`</div>`+LOCK(1720,u,0)
});
// 3 data
SC.push({kick:'#2',ring:[-450,1300,900],d:5,f:u=>
  `<div class="hl">Your data, <span class="mark">your servers</span></div>`+
  T(80,480,`<div style="display:flex;gap:30px;align-items:center;width:920px"><div style="width:300px;height:400px;flex:none;background:#fff;border:5px solid #034620;border-radius:20px;padding:24px;box-sizing:border-box;display:flex;flex-direction:column;gap:18px">${[0,1,2,3].map(i=>`<div style="height:62px;background:#dfe9e2;border:3px solid #034620;border-radius:10px;display:flex;align-items:center;padding-left:16px;gap:10px"><span style="width:14px;height:14px;border-radius:50%;background:${(GT*3+i)%2<1?'#2d7049':'#e2b04a'}"></span><span style="width:120px;height:8px;background:#9fbfab;border-radius:4px"></span></div>`).join('')}</div><div style="font-size:120px;opacity:${P(u,1,.3)}">🔒</div><div style="font-family:MS,MSX;font-weight:800;font-size:46px;line-height:1.2;opacity:${P(u,1.3,.3)}">Open-weight:<br>run it yourself.</div></div>`,ap(u,.4))+
  `<div style="opacity:${P(u,2.2,.4)}">`+sv(rohan(340,1000,.85,RN({mood:'happy',crossed:true})),0,0)+`</div>`+LOCK(1720,u,0)
});
// 4 apps
SC.push({kick:'#3 · THE BIG ONE',ring:[600,1300,1000],d:5.5,f:u=>
  `<div class="hl">Your own <span class="mark">app</span>, cheaper</div>`+
  T(80,470,`<div style="width:920px;box-sizing:border-box;background:#fff;border:4px solid #034620;border-radius:22px;padding:26px 30px"><div class="lab" style="font-size:24px">RONNIE TRADERS · BILLING + STOCK</div>${[['Invoice #219','₹48,000'],['Stock: Basmati 25kg','12 bags ⚠️'],['Due today','₹1.2L']].map((r,i)=>`<div style="display:flex;justify-content:space-between;font-size:36px;padding:14px 0;border-bottom:2px dashed #dfe9e2;opacity:${P(u,.7+i*.4,.25)}"><span>${r[0]}</span><b style="font-family:MS,MSX">${r[1]}</b></div>`).join('')}</div>`,ap(u,.3))+
  CAP(900,`Built for coding: custom apps <span class="mark">faster and cheaper</span>.`,u,2.2,52)+
  `<div style="opacity:${P(u,2.8,.4)}">`+sv(rohan(340,1130,.8,RN({mood:'cheer',prop:'laptop',chip:'Ergo'})),0,0)+`</div>`+LOCK(1720,u,0)
});
// 5 the real question
SC.push({kick:'NOW, THE REAL QUESTION',ring:[-300,400,1300],green:true,d:5.5,f:u=>
  `<div class="hl" style="${ap(u,.1)}">So… why <span class="mark">FREE?</span></div>`+
  T(80,470,`<div style="display:flex;gap:40px;align-items:center;width:920px;opacity:${P(u,1.6,.3)}"><div style="font-size:150px">💻</div><div style="font-family:MS,MSX;font-weight:800;font-size:48px;color:#f7f5ef;line-height:1.2">1.1 trillion parameters.<br><span style="color:#e2b04a">Too big for your laptop.</span></div></div>`)+
  T(80,800,`<div style="display:flex;gap:40px;align-items:center;width:920px;opacity:${P(u,3.8,.3)}"><div style="font-size:150px">☁️</div><div style="font-family:MS,MSX;font-weight:800;font-size:48px;color:#f7f5ef;line-height:1.2">Most companies will<br>run it in the <span style="color:#e2b04a">cloud…</span></div></div>`)
});
// 6 reveal + loop back into the hook
SC.push({kick:null,ring:[520,700,1100],d:5.5,f:u=>{
  if(u<3.44) return `<div class="kick">THE ANSWER 🔓</div>`+`<div class="hl" style="${ap(u,.1)}">Who owns the</div><div class="hl" style="top:372px;${ap(u,.3)}">biggest cloud?</div>`+
    T(0,560,`<div style="width:1080px;text-align:center;font-family:MS,MSX;font-weight:800;font-size:170px;color:#a8452a;opacity:${P(u,2.25,.15)};transform:scale(${1.6-.6*P(u,2.25,.15)})">AMAZON.</div>`)+
    T(80,800,`<div style="font-family:MS,MSX;font-weight:800;font-size:46px;width:920px;color:#034620;opacity:${P(u,2.6,.3)}">Free model → paid cloud. <span class="mark">That’s the game.</span></div>`)+
    T(80,960,`<div class="foot" style="font-size:24px;width:920px;opacity:${P(u,2.8,.3)}">AWS is the largest cloud provider by market share. Ergo weights are free under Amazon’s license; running it still costs money.</div>`)+
    `<div style="opacity:${P(u,2.4,.4)}">`+sv(rohan(340,1100,.85,RN({mood:'happy',look:true})),0,0)+`</div>`;
  return `<div class="kick">1 DEC 2026</div>`+hookFrame(u,true);   // identical to the first frame → seamless loop
}});
