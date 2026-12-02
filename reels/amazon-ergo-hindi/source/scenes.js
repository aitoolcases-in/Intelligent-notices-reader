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

// 0 hook: visible from frame 1
SC.push({kick:'BREAKING · 1 DEC 2026',ring:[520,700,1100],d:4,f:u=>
  BIG(280,`Amazon ne apna AI`,80)+BIG(375,`<span class="mark">FREE</span> mein de diya!`,80)+
  T(280,560,`<div style="width:520px;height:340px;box-sizing:border-box;background:#c99a5b;border:6px solid #034620;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:MS,MSX;font-weight:800;font-size:54px;line-height:1.1;text-align:center;color:#fff;transform:rotate(${Math.sin(GT*9)*2*clamp(1-u/1.2)}deg)">📦<br>AMAZON<br>ERGO</div>`)+
  stamp(560,780,'FREE',u,1.2)+
  `<div>`+sv(rohan(240,1050,.95,RN({mood:u>1.2?'cheer':'neutral',jump:u>1.4})),0,0)+`</div>`
});
// 1 what is it
SC.push({kick:'AMAZON ERGO KYA HAI?',ring:[-500,1100,1000],d:5,f:u=>
  hl(u,'Sirf techies ','nahi')+
  T(80,450,`<div style="font-size:40px;color:#3f5e4b;width:920px">Aapke business ke liye bhi 👇</div>`,ap(u,.4))+
  [['📅','Launch','1 December 2026'],['🔓','Open-weight','download karke khud chala sakte ho'],['🧠','Size','1.1 trillion parameters']].map((r,i)=>card(80,560+i*200,920,180,i===1?'#f6e2b4':'#fff',`<div style="display:flex;gap:26px;align-items:center;height:100%"><span style="font-size:64px">${r[0]}</span><div><div class="lab" style="font-size:24px">${r[1].toUpperCase()}</div><div style="font-family:MS,MSX;font-weight:800;font-size:40px">${r[2]}</div></div></div>`,u,.8+i*.5)).join('')+
  `<div style="opacity:${P(u,2.6,.4)}">`+sv(rohan(340,1200,.75,RN({mood:'neutral',look:true})),0,0)+`</div>`
});
// 2 cheap
SC.push({kick:'FAYDA 1',ring:[600,1250,900],d:5.5,f:u=>
  `<div class="hl" style="left:230px;top:300px">Bahut <span class="mark">sasta</span></div>`+NUM(1,u)+
  T(80,470,`<div style="display:flex;align-items:center;gap:30px;width:920px"><div style="width:220px;height:220px;flex:none;border-radius:50%;background:#e2b04a;border:6px solid #034620;display:flex;align-items:center;justify-content:center;font-family:MS,MSX;font-weight:800;font-size:110px;color:#034620">$1</div><div style="font-family:MS,MSX;font-weight:800;font-size:90px">=</div><div style="font-size:${110}px;line-height:1">${'📚'.repeat(1)}</div><div style="font-family:MS,MSX;font-weight:800;font-size:60px;line-height:1.1">~7 moti<br>kitaabein</div></div>`,ap(u,.5))+
  T(80,760,`<div class="foot" style="font-size:28px;width:920px;opacity:${P(u,1.2,.3)}">$1 per 10 lakh input tokens (~7.5 lakh shabd) on Amazon Bedrock, Amazon ke mutabiq.</div>`)+
  CAP(860,`Aage chalkar <span class="mark">AI tools aur saste</span> ho sakte hain.`,u,2.2,56)+
  `<div style="opacity:${P(u,2.8,.4)}">`+sv(rohan(340,1150,.8,RN({mood:'happy'})),0,0)+`</div>`
});
// 3 own servers
SC.push({kick:'FAYDA 2',ring:[-450,1300,900],d:5,f:u=>
  `<div class="hl" style="left:230px;top:300px">Data <span class="mark">aapke paas</span></div>`+NUM(2,u)+
  T(80,480,`<div style="display:flex;gap:30px;align-items:center;width:920px"><div style="width:300px;height:400px;flex:none;background:#fff;border:5px solid #034620;border-radius:20px;padding:24px;box-sizing:border-box;display:flex;flex-direction:column;gap:18px">${[0,1,2,3].map(i=>`<div style="height:62px;background:#dfe9e2;border:3px solid #034620;border-radius:10px;display:flex;align-items:center;padding-left:16px;gap:10px"><span style="width:14px;height:14px;border-radius:50%;background:${(GT*3+i)%2<1?'#2d7049':'#e2b04a'}"></span><span style="width:120px;height:8px;background:#9fbfab;border-radius:4px"></span></div>`).join('')}</div><div style="font-size:120px;opacity:${P(u,1,.3)}">🔒</div><div style="font-family:MS,MSX;font-weight:800;font-size:46px;line-height:1.2;opacity:${P(u,1.3,.3)}">Apne servers.<br>Apna data.</div></div>`,ap(u,.4))+
  CAP(960,`Open-weight = companies ise <span class="mark">khud chala</span> sakti hain.`,u,2,50)+
  `<div style="opacity:${P(u,2.6,.4)}">`+sv(rohan(340,1150,.8,RN({mood:'happy',crossed:true})),0,0)+`</div>`
});
// 4 custom apps
SC.push({kick:'FAYDA 3',ring:[600,1300,1000],d:5.5,f:u=>
  `<div class="hl" style="left:230px;top:300px">Apni <span class="mark">app</span>, sasti</div>`+NUM(3,u)+
  T(80,470,`<div style="width:920px;box-sizing:border-box;background:#fff;border:4px solid #034620;border-radius:22px;padding:26px 30px"><div class="lab" style="font-size:24px">RONNIE TRADERS · BILLING + STOCK</div>${[['Invoice #219','₹48,000'],['Stock: Basmati 25kg','12 bags ⚠️'],['Due today','₹1.2L']].map((r,i)=>`<div style="display:flex;justify-content:space-between;font-size:36px;padding:14px 0;border-bottom:2px dashed #dfe9e2;opacity:${P(u,.7+i*.4,.25)}"><span>${r[0]}</span><b style="font-family:MS,MSX">${r[1]}</b></div>`).join('')}</div>`,ap(u,.3))+
  CAP(900,`Coding ke liye bana hai, to custom apps <span class="mark">jaldi aur kam kharche</span> mein.`,u,2.2,48)+
  `<div style="opacity:${P(u,2.8,.4)}">`+sv(rohan(340,1130,.8,RN({mood:'cheer',prop:'laptop',chip:'Ergo'})),0,0)+`</div>`
});
// 5 but wait
SC.push({kick:'LEKIN RUKO ✋',ring:[-500,1350,900],d:5,f:u=>
  hl(u,'Sach bhi ','jaan lo','',' loss')+
  T(80,480,`<div style="font-size:44px;color:#034620;line-height:1.5;width:920px">${['Aapke laptop pe nahi chalega: bade servers chahiye','Speed aur price ke daave abhi Amazon ke apne hain','Aap ise apps aur AWS ke through use karoge'].map((t,i)=>`<div style="opacity:${P(u,.5+i*.6,.3)};margin-bottom:14px"><span style="color:${LOSS};font-family:MS,MSX;font-weight:800">!</span> ${t}</div>`).join('')}</div>`)+
  `<div style="opacity:${P(u,2.4,.4)}">`+sv(rohan(340,1080,.85,RN({mood:'neutral',scratch:true})),0,0)+`</div>`
});
// 6 CTA
SC.push({kick:null,ring:[-300,150,1700],green:true,logo:false,d:4,f:u=>
  T(0,330,`<div style="width:1080px;text-align:center"><img src="logo-paper.png" style="height:300px"></div>`,ap(u,.1))+
  `<div class="hl" style="left:0;width:1080px;top:720px;text-align:center;${ap(u,.3)}">AI ki race =</div>`+
  `<div class="hl" style="left:0;width:1080px;top:820px;text-align:center;${ap(u,.6)}"><span class="mark">aapka fayda</span></div>`+
  T(0,970,`<div style="width:1080px;text-align:center;font-family:MS,MSX;font-weight:800;font-size:40px;color:#e2b04a">Aisi updates ke liye Follow karo 🔔</div>`,ap(u,1))+
  T(110,1070,`<div class="foot" style="width:860px;text-align:center;color:#b9d0c1">Amazon Ergo released 1 Dec 2026. Figures as reported by Amazon. Not financial advice.</div>`,ap(u,1.3))
});
