// ---------- What if AI paid you? (Alia, hypothesis) ----------
const AL=(o)=>Object.assign({hair:'long',glasses:false},o);
const CAP=(y,html,u,a,size=52)=>T(80,y,`<div style="width:920px;font-family:MS,MSX;font-weight:800;font-size:${size}px;line-height:1.15;color:#034620">${html}</div>`,ap(u,a));
const card=(x,y,w,h,bg,inner,u,a)=>T(x,y,`<div style="width:${w}px;height:${h}px;box-sizing:border-box;background:${bg};border:4px solid #034620;border-radius:20px;padding:22px 26px">${inner}</div>`,ap(u,a));
const coin=(x,y,s,u,a)=>{const p=P(u,a,.3),fy=y-((GT*120+x)%260)*0;return T(x,y,`<div style="width:${s}px;height:${s}px;border-radius:50%;background:#e2b04a;border:4px solid #034620;display:flex;align-items:center;justify-content:center;font-family:MS,MSX;font-weight:800;font-size:${s*.5}px;color:#034620">₹</div>`,`opacity:${p};transform:translateY(${(1-p)*-60+Math.sin(GT*3+x)*8}px) rotate(${Math.sin(GT*2+y)*12}deg)`)};
const HYP=(y)=>T(80,y,`<span class="lab" style="font-size:22px;background:#f6e2b4;border:2px solid #e2b04a;border-radius:999px;padding:6px 16px">HYPOTHESIS · NOT A REAL FEATURE (YET)</span>`);


const typ=(s,u,a,cps=40)=>{const n=Math.max(0,Math.floor((u-a)*cps));return n>=s.length?s:s.slice(0,n)+'<span style="opacity:.8">▍</span>'};
const FIC=(x,y)=>T(x,y,`<span class="lab" style="font-size:22px;background:#f6e2b4;border:2px solid #e2b04a;border-radius:999px;padding:6px 16px">A “WHAT IF” STORY · NOT REAL (YET)</span>`);
function notif(x,y,w,title,body,u,a){const p=P(u,a,.4);return T(x,y,`<div style="width:${w}px;box-sizing:border-box;background:#fff;border:4px solid #034620;border-radius:26px;padding:22px 26px;box-shadow:0 12px 0 rgba(3,70,32,.12);display:flex;gap:20px;align-items:center"><div style="width:84px;height:84px;flex:none;border-radius:20px;background:#034620;color:#e2b04a;display:flex;align-items:center;justify-content:center;font-family:MS,MSX;font-weight:800;font-size:46px">₹</div><div><div class="lab" style="font-size:20px">${title}</div><div style="font-family:MS,MSX;font-weight:800;font-size:40px;line-height:1.15;margin-top:4px">${body}</div></div></div>`,`opacity:${p};transform:translateY(${(1-p)*-40}px) scale(${.9+.1*p})`)}

// 1 hook: the future
SC.push({kick:'THE YEAR IS 2030',ring:[520,700,1100],d:5.4,f:u=>
  `<div class="hl" style="${ap(u,.15)}">ChatGPT just</div>`+
  `<div class="hl" style="top:372px;${ap(u,.5)}">paid Alia <span class="mark">₹2 lakh.</span></div>`+
  FIC(80,500)+
  notif(80,580,920,'2030 · CREATOR PAYOUT','₹2,00,000 credited for November',u,1.2)+
  sv(rohan(150,800,1.3,AL({mood:u>1.6?'cheer':'neutral',jump:u>1.8&&u<4,prop:u>1.6?'none':'phone'})),0,0)+
  T(80,1700,`<div style="font-family:MS,MSX;font-weight:800;font-size:46px;color:#034620;opacity:${P(u,3,.4)}">She never posted <span class="mark">a single reel.</span></div>`)
});
// 2 flashback
SC.push({kick:'FLASHBACK · 2026',ring:[-500,1100,1000],green:false,d:5.4,f:u=>
  hl(u,'Alia, ','an accountant')+
  T(80,450,`<div style="font-size:36px;color:#3f5e4b;width:920px">Every day, the same questions from clients…</div>`,ap(u,.5))+
  [['“Do I need GST registration?”',0],['“Which GST rate for this item?”',1],['“Is my turnover over the limit?”',2],['“Can I claim this input credit?”',3]].map(([q,i])=>T(i%2?400:80,560+i*130,`<div style="background:#fff;border:4px solid #034620;border-radius:24px 24px 24px 6px;padding:16px 24px;font-size:32px;white-space:nowrap">${q}</div>`,ap(u,.9+i*.45))).join('')+
  `<div style="opacity:${P(u,2.6,.5)}">`+sv(rohan(340,1150,.85,AL({mood:'worried',sweat:true,prop:'phone'})),0,0)+`</div>`
});
// 3 she builds a tool
SC.push({kick:'2026 · THE IDEA',ring:[600,1250,900],d:5.6,f:u=>
  hl(u,'So she builds ','a tool')+
  T(80,460,`<div style="width:920px;background:#034620;border:4px solid #034620;border-radius:20px;padding:24px 28px;font-family:'DejaVu Sans Mono',monospace;font-size:30px;line-height:1.5;color:#f7f5ef">${typ('Turn my GST answers into a simple checker app that anyone can use.',u,.6,40)}</div>`,ap(u,.3))+
  T(80,760,`<div style="width:920px;box-sizing:border-box;background:#fff;border:4px solid #034620;border-radius:20px;padding:24px 28px;opacity:${P(u,2.6,.4)}"><div class="lab" style="font-size:22px">ALIA’S GST CHECKER</div><div style="font-size:32px;margin-top:12px">Turnover: <b>₹38 lakh</b> · Goods</div><div style="margin-top:12px;display:inline-block;background:#2d7049;color:#fff;border-radius:12px;padding:10px 18px;font-family:MS,MSX;font-weight:800;font-size:30px">✓ Registration needed above ₹40L: not yet</div></div>`)+
  `<div style="opacity:${P(u,3,.5)}">`+sv(rohan(340,1130,.85,AL({mood:'happy',prop:'laptop'})),0,0)+`</div>`
});
// 4 people use it
SC.push({kick:'2027 · IT SPREADS',ring:[-450,1300,900],d:5.4,f:u=>{
  const n=Math.round(10000*ease((u-.8)/2.6));
  return hl(u,'Everyone ','uses it')+
  T(80,470,`<div style="width:920px;text-align:center"><div style="font-family:MS,MSX;font-weight:800;font-size:150px;color:#034620">${n.toLocaleString('en-IN')}</div><div class="lab" style="font-size:30px">USES A DAY</div></div>`,ap(u,.4))+
  T(80,800,`<div style="width:920px;display:flex;flex-wrap:wrap;gap:14px;justify-content:center">${Array.from({length:24},(_,i)=>`<span style="font-size:52px;opacity:${P(u,.8+i*.1,.2)}">${['👩','👨','🧑','👵','👴','🧕'][i%6]}</span>`).join('')}</div>`)+
  `<div style="opacity:${P(u,3,.5)}">`+sv(rohan(340,1200,.8,AL({mood:'cheer',jump:u>3.2})),0,0)+`</div>`;
}});
// 5 the twist: what apps always do
SC.push({kick:'THE TWIST',ring:[-300,400,1300],green:true,d:5.6,f:u=>
  `<div class="hl" style="${ap(u,.15)}">Then AI apps do what</div>`+
  `<div class="hl" style="top:372px;${ap(u,.5)}">every app <span class="mark">did before.</span></div>`+
  [['YouTube','launched 2005','paid creators from 2007'],['Instagram','launched 2010','paid creators from 2020']].map((r,i)=>T(80,560+i*280,`<div style="width:920px;box-sizing:border-box;border:4px solid #b9d0c1;border-radius:20px;padding:24px 30px;color:#f7f5ef"><div style="font-family:MS,MSX;font-weight:800;font-size:50px">${r[0]}</div><div style="font-size:36px;margin-top:6px">${r[1]} → <b style="color:#e2b04a">${r[2]}</b></div></div>`,ap(u,1.2+i*.9))).join('')+
  T(80,1160,`<div class="foot" style="font-size:26px;width:920px;color:#b9d0c1">Real history. Free first, paid later.</div>`,ap(u,3))
});
// 6 real world today
SC.push({kick:'MEANWHILE, IN REAL LIFE',ring:[600,1300,1000],d:5.4,f:u=>
  hl(u,'Real life: ','ads')+
  [['Free app','✓'],['Millions of users','✓'],['Ads (2026)','✓'],['Pay creators','?']].map((s,i)=>T(80,470+i*170,`<div style="display:flex;gap:24px;align-items:center;width:920px;opacity:${P(u,.4+i*.5,.3)}"><div style="width:90px;height:90px;flex:none;border-radius:18px;border:4px solid #034620;background:${i<3?'#2d7049':'#f6e2b4'};color:${i<3?'#fff':'#034620'};display:flex;align-items:center;justify-content:center;font-family:MS,MSX;font-weight:800;font-size:52px">${s[1]}</div><div style="font-family:MS,MSX;font-weight:800;font-size:46px">${s[0]}</div></div>`)).join('')+
  T(80,1170,`<div class="foot" style="font-size:24px;width:920px">OpenAI says ChatGPT ads reached a $1B yearly run rate in under 200 days (Aug 2026).</div>`,ap(u,2.6))+
  `<div style="opacity:${P(u,2.8,.5)}">`+sv(rohan(340,1260,.75,AL({mood:'neutral',scratch:true})),0,0)+`</div>`
});
// 7 back to 2030: per use
SC.push({kick:'BACK TO 2030',ring:[-500,1350,900],d:5.6,f:u=>
  hl(u,'Paid ','per use')+FIC(80,400)+
  T(80,470,`<div style="width:920px;box-sizing:border-box;background:#fff;border:4px solid #034620;border-radius:20px;padding:24px 30px;font-size:34px;line-height:1.7">${[['10,000 uses a day','×'],['30 days','×'],['a small share per use','=']].map((r,i)=>`<div style="opacity:${P(u,.6+i*.6,.3)};display:flex;justify-content:space-between"><span>${r[0]}</span><b style="font-family:MS,MSX">${r[1]}</b></div>`).join('')}<div style="opacity:${P(u,2.6,.3)};font-family:MS,MSX;font-weight:800;font-size:56px;margin-top:10px">₹2 lakh a month <span style="font-size:28px;color:#3f5e4b">(in our story)</span></div></div>`)+
  [[160,1000,90,3],[820,980,110,3.2],[480,1060,70,3.4]].map(c=>coin(c[0],c[1],c[2],u,c[3])).join('')+
  `<div style="opacity:${P(u,3,.5)}">`+sv(rohan(340,1180,.8,AL({mood:'cheer',jump:u>3.2})),0,0)+`</div>`
});
// 8 bigger than reels
SC.push({kick:'WHY IT’S BIGGER',ring:[560,1250,1000],d:5.2,f:u=>
  hl(u,'Bigger than ','reels?')+
  card(80,470,450,520,'#fff',`<div class="lab" style="font-size:24px">A REEL</div><div style="font-size:90px;margin-top:20px">🎬</div><div style="font-size:36px;line-height:1.45;margin-top:20px">Watched <b>once</b><br>Then forgotten</div>`,u,.5)+
  card(550,470,450,520,'#f6e2b4',`<div class="lab" style="font-size:24px">ALIA’S TOOL</div><div style="font-size:90px;margin-top:20px">🧰</div><div style="font-size:36px;line-height:1.45;margin-top:20px">Used <b>every day</b><br>Solves a real problem</div>`,u,1.3)+
  `<div style="opacity:${P(u,2.6,.5)}">`+sv(rohan(340,1080,.85,AL({mood:'happy',look:true})),0,0)+`</div>`
});
// 9 reality check
SC.push({kick:'BACK TO TODAY',ring:[600,1300,1000],d:5,f:u=>
  hl(u,'Reality ','check','',' loss')+
  T(80,480,`<div style="font-size:42px;color:#034620;line-height:1.5;width:920px">${['No AI app pays regular users today','It may never happen this way','Ignore “get rich with AI” courses'].map((t,i)=>`<div style="opacity:${P(u,.5+i*.6,.3)}"><span style="color:${G6};font-family:MS,MSX;font-weight:800">✓</span> ${t}</div>`).join('')}</div>`)+
  `<div style="opacity:${P(u,2.2,.5)}">`+sv(rohan(340,1000,.85,AL({mood:'neutral',crossed:true})),0,0)+`</div>`
});
// 10 the real lesson
SC.push({kick:'THE REAL LESSON',ring:[-450,-300,900],d:5,f:u=>
  hl(u,'She started ','early')+
  CAP(470,`The winners start <span class="mark">before</span> the money arrives.`,u,.6,56)+
  T(80,700,`<div style="font-size:42px;color:#034620;line-height:1.55;width:920px">${['Find a question you answer every day','Turn it into a simple AI tool','Share it, and keep improving it'].map((t,i)=>`<div style="opacity:${P(u,1.4+i*.6,.3)}">${i+1}. ${t}</div>`).join('')}</div>`)+
  `<div style="opacity:${P(u,3,.5)}">`+sv(rohan(340,1100,.85,AL({mood:'happy',prop:'laptop'})),0,0)+`</div>`
});
// 11 CTA
SC.push({kick:null,ring:[-300,150,1700],green:true,logo:false,d:4.6,f:u=>
  T(0,330,`<div style="width:1080px;text-align:center"><img src="logo-paper.png" style="height:330px"></div>`,ap(u,.2))+
  `<div class="hl" style="left:0;width:1080px;top:760px;text-align:center;${ap(u,.5)}">What tool would</div>`+
  `<div class="hl" style="left:0;width:1080px;top:860px;text-align:center;${ap(u,1)}">you <span class="mark">build first?</span></div>`+
  T(0,1000,`<div style="width:1080px;text-align:center;font-family:MS,MSX;font-weight:800;font-size:40px;color:#e2b04a">Tell me in the comments 👇</div>`,ap(u,1.7))+
  T(110,1100,`<div class="foot" style="width:860px;text-align:center;color:#b9d0c1">A fictional “what if” story, not a prediction or financial advice. No AI company has announced paying regular users.</div>`,ap(u,2.2))
});
