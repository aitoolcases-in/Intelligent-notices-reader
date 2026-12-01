// ---------- What if AI paid you? (Alia, hypothesis) ----------
const AL=(o)=>Object.assign({hair:'long',glasses:false},o);
const CAP=(y,html,u,a,size=52)=>T(80,y,`<div style="width:920px;font-family:MS,MSX;font-weight:800;font-size:${size}px;line-height:1.15;color:#034620">${html}</div>`,ap(u,a));
const card=(x,y,w,h,bg,inner,u,a)=>T(x,y,`<div style="width:${w}px;height:${h}px;box-sizing:border-box;background:${bg};border:4px solid #034620;border-radius:20px;padding:22px 26px">${inner}</div>`,ap(u,a));
const coin=(x,y,s,u,a)=>{const p=P(u,a,.3),fy=y-((GT*120+x)%260)*0;return T(x,y,`<div style="width:${s}px;height:${s}px;border-radius:50%;background:#e2b04a;border:4px solid #034620;display:flex;align-items:center;justify-content:center;font-family:MS,MSX;font-weight:800;font-size:${s*.5}px;color:#034620">₹</div>`,`opacity:${p};transform:translateY(${(1-p)*-60+Math.sin(GT*3+x)*8}px) rotate(${Math.sin(GT*2+y)*12}deg)`)};
const HYP=(y)=>T(80,y,`<span class="lab" style="font-size:22px;background:#f6e2b4;border:2px solid #e2b04a;border-radius:999px;padding:6px 16px">HYPOTHESIS · NOT A REAL FEATURE (YET)</span>`);

// 1 surprise hook
SC.push({kick:'NO, REALLY…',ring:[520,700,1100],d:5,f:u=>
  `<div class="hl" style="font-size:86px;${ap(u,.15)}">ChatGPT will</div>`+
  `<div class="hl" style="top:385px;font-size:86px;${ap(u,.5)}">soon <span class="mark">pay me.</span></div>`+
  T(80,520,`<div style="font-family:MS,MSX;font-weight:800;font-size:50px;color:#3f5e4b;opacity:${P(u,2.2,.4)};transform:translateY(${(1-P(u,2.2,.4))*20}px)">Wait… what? 👀 Hear me out.</div>`)+
  sv(rohan(150,660,1.45,AL({mood:'cheer',jump:u>.6,prop:'none'})),0,0)+
  [[700,720,110,.8],[820,900,80,1],[640,1020,70,1.2],[860,1140,100,1.4],[720,1320,80,1.6]].map(c=>coin(c[0],c[1],c[2],u,c[3])).join('')
});
// 2 it's happened before
SC.push({kick:'IT HAS HAPPENED BEFORE',ring:[-500,1100,1000],d:6,f:u=>{
  const row=(y,name,launch,paid,gap,a)=>T(80,y,`<div style="width:920px;opacity:${P(u,a,.4)}"><div style="font-family:MS,MSX;font-weight:800;font-size:46px">${name}</div><div style="position:relative;height:120px;margin-top:14px"><div style="position:absolute;left:0;top:52px;height:10px;width:${880*P(u,a+.3,.8)}px;background:#034620;border-radius:5px"></div><div style="position:absolute;left:0;top:30px;width:52px;height:52px;border-radius:50%;background:#dfe9e2;border:4px solid #034620"></div><div class="lab" style="position:absolute;left:0;top:92px;font-size:24px">${launch} · LAUNCH</div><div style="position:absolute;left:${paid}px;top:22px;width:68px;height:68px;border-radius:50%;background:#e2b04a;border:4px solid #034620;opacity:${P(u,a+1,.3)};display:flex;align-items:center;justify-content:center;font-family:MS,MSX;font-weight:800;font-size:34px">₹</div><div class="lab" style="position:absolute;left:${paid+80}px;top:38px;font-size:24px;color:#2d7049;white-space:nowrap;background:#f7f5ef;padding:0 8px;opacity:${P(u,a+1,.3)};${paid>500?'left:auto;right:0px;top:-24px;':''}">PAYS CREATORS</div></div><div style="font-size:34px;color:#3f5e4b;opacity:${P(u,a+1.3,.3)}">${gap}</div></div>`);
  return hl(u,'Free first. ','Paid later.')+row(470,'YouTube','2005',180,'Started paying creators in <b>2007</b>. Two years later.',.4)+row(820,'Instagram','2010',800,'First creator revenue share in <b>2020</b>. Ten years later.',1.8)+
   `<div style="opacity:${P(u,3.6,.5)}">`+sv(rohan(340,1220,.75,AL({mood:'happy',look:true})),0,0)+`</div>`;
}});
// 3 the playbook
SC.push({kick:'THE PLAYBOOK',ring:[600,1250,900],d:5.6,f:u=>
  hl(u,'One ','playbook')+
  [['1','Free app','everyone joins'],['2','Millions of users','habit forms'],['3','Ads','the money arrives'],['4','Pay creators','to keep content coming']].map((s,i)=>card(80,460+i*215,920,190,i===3?'#f6e2b4':'#fff',`<div style="display:flex;gap:26px;align-items:center;height:100%"><div style="width:96px;height:96px;flex:none;border-radius:50%;background:#034620;color:#f7f5ef;display:flex;align-items:center;justify-content:center;font-family:MS,MSX;font-weight:800;font-size:50px">${s[0]}</div><div><div style="font-family:MS,MSX;font-weight:800;font-size:48px">${s[1]}</div><div style="font-size:32px;color:#3f5e4b">${s[2]}</div></div></div>`,u,.5+i*.6)).join('')+
  CAP(1360,`Step 4 is where <span class="mark">creators got rich.</span>`,u,3.4,50)
});
// 4 where AI is now
SC.push({kick:'WHERE AI IS NOW',ring:[-450,1300,900],d:6.4,f:u=>{
  const st=[['Free app','ChatGPT launched, Nov 2022',1],['Millions of users','used every day, worldwide',1],['Ads','launched in 2026: $1B a year run rate in under 200 days*',1],['Pay creators','???',0]];
  return hl(u,'3 steps done. ','Step 4?')+
  st.map((s,i)=>T(80,470+i*190,`<div style="display:flex;gap:24px;align-items:center;width:920px;opacity:${P(u,.4+i*.8,.3)}"><div style="width:84px;height:84px;flex:none;border-radius:18px;border:4px solid #034620;background:${s[2]?'#2d7049':'#f6e2b4'};color:#fff;display:flex;align-items:center;justify-content:center;font-family:MS,MSX;font-weight:800;font-size:${s[2]?50:56}px;${s[2]?'':'color:#034620;'}">${s[2]?'✓':'?'}</div><div><div style="font-family:MS,MSX;font-weight:800;font-size:44px">${s[0]}</div><div style="font-size:31px;color:#3f5e4b;line-height:1.25">${s[1]}</div></div></div>`)).join('')+
  T(80,1290,`<div class="foot" style="font-size:24px;width:920px">*ChatGPT Ads, as reported by OpenAI (Aug 2026).</div>`,ap(u,3))+
  `<div style="opacity:${P(u,3.4,.5)}">`+sv(rohan(340,1360,.72,AL({mood:'neutral',scratch:true})),0,0)+`</div>`;
}});
// 5 what would an AI creator make
SC.push({kick:'AN AI CREATOR?',ring:[600,1300,1000],d:5.4,f:u=>
  hl(u,'Not reels. ','Tools.')+
  [['💬','Prompts','that save hours'],['🤖','Custom assistants','GPTs, Claude skills'],['📱','Mini apps','udhaar tracker, GST checker'],['📄','Templates','invoices, letters, dashboards']].map((s,i)=>card(80+(i%2)*470,470+Math.floor(i/2)*290,450,260,i%3?'#dfe9e2':'#f6e2b4',`<div style="font-size:58px">${s[0]}</div><div style="font-family:MS,MSX;font-weight:800;font-size:38px;margin-top:6px">${s[1]}</div><div style="font-size:28px;color:#3f5e4b">${s[2]}</div>`,u,.5+i*.5)).join('')+
  CAP(1100,`Things people use <span class="mark">again and again.</span>`,u,2.8,50)+
  `<div style="opacity:${P(u,3,.5)}">`+sv(rohan(340,1220,.75,AL({mood:'happy',prop:'laptop'})),0,0)+`</div>`
});
// 6 paid per use
SC.push({kick:'IMAGINE THIS',ring:[-500,1350,900],d:6,f:u=>{
  const n=Math.round(10000*ease((u-1)/2.2));
  return hl(u,'Paid ','per use')+HYP(400)+
  card(80,470,920,520,'#fff',`<div class="lab" style="font-size:22px">ALIA’S “GST CHECKER” SKILL · TODAY</div><div style="font-family:MS,MSX;font-weight:800;font-size:120px;color:#034620;margin-top:20px">${n.toLocaleString('en-IN')}</div><div style="font-size:36px;color:#3f5e4b">uses</div><div style="margin-top:30px;height:16px;border-radius:8px;background:#dfe9e2"><div style="height:16px;border-radius:8px;width:${100*ease((u-1)/2.2)}%;background:#2d7049"></div></div><div style="margin-top:30px;font-family:MS,MSX;font-weight:800;font-size:48px;opacity:${P(u,3.4,.3)}">💰 Creator share: <span class="mark">₹ ? ? ?</span></div>`,u,.4)+
  [[160,1080,90,3.6],[820,1060,110,3.8],[480,1140,70,4]].map(c=>coin(c[0],c[1],c[2],u,c[3])).join('')+
  `<div style="opacity:${P(u,3.6,.5)}">`+sv(rohan(340,1290,.75,AL({mood:'cheer',jump:u>3.8})),0,0)+`</div>`;
}});
// 7 bigger than content creators
SC.push({kick:'WHY IT COULD BE BIGGER',ring:[560,1250,1000],d:5.6,f:u=>
  hl(u,'Bigger than ','content?')+
  card(80,470,450,560,'#fff',`<div class="lab" style="font-size:24px">A REEL</div><div style="font-size:90px;margin-top:20px">🎬</div><div style="font-size:36px;line-height:1.45;margin-top:20px">Watched <b>once</b><br>Scrolled past<br>Paid by <b>ads</b></div>`,u,.5)+
  card(550,470,450,560,'#f6e2b4',`<div class="lab" style="font-size:24px">A USEFUL AI TOOL</div><div style="font-size:90px;margin-top:20px">🧰</div><div style="font-size:36px;line-height:1.45;margin-top:20px">Used <b>daily</b><br>Saves real hours<br>Paid by <b>businesses</b></div>`,u,1.4)+
  CAP(1100,`Attention fades. <span class="mark">Usefulness compounds.</span>`,u,2.8,50)+
  `<div style="opacity:${P(u,3.2,.5)}">`+sv(rohan(340,1240,.72,AL({mood:'happy',look:true})),0,0)+`</div>`
});
// 8 early signs
SC.push({kick:'EARLY SIGNS',ring:[-400,1300,900],d:5,f:u=>
  hl(u,'The doors are ','opening')+
  T(80,480,`<div style="font-size:40px;color:#034620;line-height:1.5;width:920px">${['OpenAI announced paying GPT builders, starting with a small US pilot','AI apps now have their own app stores and directories','Claude skills and custom GPTs can be shared with anyone'].map((t,i)=>`<div style="opacity:${P(u,.5+i*.7,.3)};margin-bottom:22px;display:flex;gap:18px"><span style="color:${G6};font-family:MS,MSX;font-weight:800">→</span><span>${t}</span></div>`).join('')}</div>`)+
  CAP(1150,`But no one pays regular users… <span class="mark loss">yet.</span>`,u,2.8,50)+`<div style="opacity:${P(u,3.2,.5)}">`+sv(rohan(340,1300,.72,AL({mood:'neutral',look:true})),0,0)+`</div>`
});
// 9 to be fair
SC.push({kick:'TO BE FAIR',ring:[600,1300,1000],d:4.6,f:u=>
  hl(u,'It’s a ','hypothesis','',' loss')+
  T(80,480,`<div style="font-size:42px;color:#034620;line-height:1.5;width:920px">${['No AI app pays regular users today','It may never happen this way','Skip anyone selling “get rich with AI” courses'].map((t,i)=>`<div style="opacity:${P(u,.5+i*.6,.3)}"><span style="color:${G6};font-family:MS,MSX;font-weight:800">✓</span> ${t}</div>`).join('')}</div>`)+
  `<div style="opacity:${P(u,2.2,.5)}">`+sv(rohan(340,1000,.85,AL({mood:'neutral',crossed:true})),0,0)+`</div>`
});
// 10 what to do now
SC.push({kick:'SO, WHAT NOW?',ring:[-450,-300,900],d:5.4,f:u=>
  hl(u,'Start ','early')+
  CAP(470,`Early YouTubers won because they started <span class="mark">before</span> the money came.`,u,.6,52)+
  T(80,720,`<div style="font-size:42px;color:#034620;line-height:1.55;width:920px">${['Pick your niche: CA, kirana, clinic, coaching','Build 1 useful AI tool a month','Share it. Learn what people actually use'].map((t,i)=>`<div style="opacity:${P(u,1.6+i*.6,.3)}">${i+1}. ${t}</div>`).join('')}</div>`)+
  `<div style="opacity:${P(u,3.2,.5)}">`+sv(rohan(340,1130,.85,AL({mood:'happy',prop:'laptop'})),0,0)+`</div>`
});
// 11 CTA
SC.push({kick:null,ring:[-300,150,1700],green:true,logo:false,d:4.6,f:u=>
  T(0,330,`<div style="width:1080px;text-align:center"><img src="logo-paper.png" style="height:330px"></div>`,ap(u,.2))+
  `<div class="hl" style="left:0;width:1080px;top:760px;text-align:center;${ap(u,.5)}">Would you become</div>`+
  `<div class="hl" style="left:0;width:1080px;top:860px;text-align:center;${ap(u,1)}">an <span class="mark">AI creator?</span></div>`+
  T(0,1000,`<div style="width:1080px;text-align:center;font-family:MS,MSX;font-weight:800;font-size:40px;color:#e2b04a">Comment YES or NO 👇</div>`,ap(u,1.7))+
  T(110,1100,`<div class="foot" style="width:860px;text-align:center;color:#b9d0c1">A hypothesis, not a prediction or financial advice. No AI company has announced paying regular users.</div>`,ap(u,2.2))
});
