// ---------- Inbox triage with Claude / ChatGPT (Aryan) ----------
const MONO="'JetBrains Mono','DejaVu Sans Mono',monospace";
const CAP=(y,html,u,a,size=52)=>T(80,y,`<div style="width:920px;font-family:MS,MSX;font-weight:800;font-size:${size}px;line-height:1.15;color:#034620">${html}</div>`,ap(u,a));
const typ=(s,u,a,cps=40)=>{const n=Math.max(0,Math.floor((u-a)*cps));return n>=s.length?s:s.slice(0,n)+'<span style="opacity:.8">▍</span>'};
function frame(x,y,w,title,inner,u,a,dark){const p=P(u,a,.4);
  return `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;opacity:${p};transform:translateY(${(1-p)*20}px);background:${dark?'#034620':'#fff'};border:4px solid #034620;border-radius:20px;overflow:hidden;box-shadow:0 10px 0 rgba(3,70,32,.12)"><div style="background:${dark?'#0b5a2e':'#dfe9e2'};padding:12px 18px;display:flex;gap:10px;align-items:center"><span style="width:14px;height:14px;border-radius:50%;background:#e2b04a"></span><span style="width:14px;height:14px;border-radius:50%;background:#9fbfab"></span><span class="lab" style="font-size:22px;color:${dark?'#b9d0c1':'#034620'};margin-left:10px">${title}</span></div><div style="padding:20px 22px">${inner}</div></div>`;}
const MAILS=[['Flipkart Sale','Big Billion deals inside 🔥',0],['LinkedIn','You appeared in 12 searches',0],['Newsletter','Weekly market wrap',0],['GST Dept.','Notice: reply by 5 Dec',1],['Zomato','Your order is on the way',0],['Webinar','Last chance to register',0],['Mehta & Co.','Payment of ₹1.8L released?',1],['Promo','Upgrade your plan today',0]];
function inbox(u,a,n,hlOn){return MAILS.slice(0,n).map((m,i)=>`<div style="display:flex;gap:16px;align-items:center;padding:14px 6px;border-bottom:2px solid #dfe9e2;opacity:${P(u,a+i*.12,.2)};${m[2]&&hlOn?'background:#f3d7cc;':''}"><span style="width:16px;height:16px;border-radius:50%;background:${m[2]&&hlOn?'#a8452a':'#9fbfab'};flex:none"></span><b style="font-family:MS,MSX;width:230px;flex:none;font-size:28px">${m[0]}</b><span style="font-size:28px;color:#3f5e4b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${m[1]}</span></div>`).join('')}
const BUCK=[['🔴','URGENT','money, deadlines, notices',3,'#a8452a'],['🟡','REPLY TODAY','clients, vendors',9,'#e2b04a'],['🔵','FYI','updates, receipts',26,'#2d7049'],['⚪','IGNORE','promos, newsletters',112,'#9fbfab']];


// illustrated Claude-style app window (not a real screenshot)
function cWin(y,h,side,main,u,a){const p=P(u,a,.4);
 return `<div class="ab" style="left:40px;top:${y}px;width:1000px;height:${h}px;opacity:${p};transform:translateY(${(1-p)*20}px);background:#fbfaf6;border:4px solid #034620;border-radius:22px;overflow:hidden;box-shadow:0 10px 0 rgba(3,70,32,.12);display:flex">
  <div style="width:230px;background:#efece3;border-right:3px solid #dcd6c6;padding:26px 18px;box-sizing:border-box;font-family:MS,MSX;font-weight:700;font-size:25px;color:#3f5e4b">
   <div style="font-size:30px;color:#034620;margin-bottom:26px">✳ Claude</div>${side}</div>
  <div style="flex:1;position:relative;padding:30px 34px;box-sizing:border-box">${main}</div></div>`}
const sItem=(t,on)=>`<div style="padding:12px 14px;border-radius:12px;margin-bottom:8px;${on?'background:#034620;color:#f7f5ef;':''}">${t}</div>`;
const SIDE=on=>sItem('＋ New chat',on==='new')+sItem('💬 Chats')+sItem('🗂 Projects')+sItem('⏰ Scheduled',on==='sch');
const ILL=(y)=>T(60,y,`<span class="lab" style="font-size:20px;color:#3f5e4b">ILLUSTRATIVE SCREEN · MENUS MAY VARY BY PLAN</span>`);
function cur(x,y,click,u){const q=click==null?-1:(u-click)/.5;
 return `<svg class="ab" style="left:0;top:0;z-index:4" width="1080" height="1920">${q>0&&q<1?`<circle cx="${x}" cy="${y}" r="${18+q*50}" fill="none" stroke="#e2b04a" stroke-width="${8*(1-q)}"/>`:''}<path transform="translate(${x},${y})" d="M0,0 L0,58 L15,45 L26,70 L38,65 L27,40 L46,40 Z" fill="#fff" stroke="#034620" stroke-width="5" stroke-linejoin="round"/></svg>`}
const lerp2=(a,b,t)=>[a[0]+(b[0]-a[0])*ease(t),a[1]+(b[1]-a[1])*ease(t)];


const AR=(o)=>Object.assign({},o);
const bubble=(who,txt,u,a,bad)=>`<div style="margin:14px 0;opacity:${P(u,a,.25)};display:flex;${who==='you'?'justify-content:flex-end':''}"><div style="max-width:620px;background:${who==='you'?'#efece3':'#fff'};border:3px solid ${bad?'#a8452a':'#dcd6c6'};border-radius:18px;padding:14px 18px;font-size:26px;line-height:1.4;color:#034620">${txt}</div></div>`;
const NUM=(n,u)=>T(80,280,`<div style="display:flex;align-items:center;gap:22px"><div style="width:110px;height:110px;border-radius:50%;background:#a8452a;color:#f7f5ef;display:flex;align-items:center;justify-content:center;font-family:MS,MSX;font-weight:800;font-size:66px">${n}</div></div>`,ap(u,0,.25));

// 0 hook: on screen from frame 1
SC.push({kick:'USING CLAUDE?',ring:[520,700,1100],d:3.5,f:u=>
  `<div class="hl" style="font-size:84px"><span class="mark loss">3 mistakes</span></div>`+
  `<div class="hl" style="top:385px;font-size:64px;line-height:1.15">you’re making while<br>using Claude</div>`+
  T(80,560,`<div style="font-family:MS,MSX;font-weight:800;font-size:48px;color:#034620;opacity:${P(u,1.6,.3)}">+ how to <span class="mark">fix them</span> 👇</div>`)+
  sv(rohan(150,680,1.4,AR({mood:'worried',scratch:true,sweat:true})),0,0)+
  T(660,900,`<div style="font-family:MS,MSX;font-weight:800;font-size:78px;line-height:1;color:#a8452a;transform:rotate(-6deg)">⏱ hours<br>lost</div><div class="lab" style="font-size:26px;color:#a8452a;margin:14px 0 0 20px">EVERY WEEK</div>`,`opacity:${P(u,.8,.3)}`)
});
// 1 mistake 1
SC.push({kick:'MISTAKE 1 · ONE-LINE PROMPTS',ring:[-500,1100,1000],d:3.5,f:u=>
  `<div class="hl" style="left:230px;top:300px">One-line <span class="mark loss">prompts</span></div>`+NUM(1,u)+
  cWin(470,700,SIDE('new'),bubble('you','write a payment reminder',u,.3)+bubble('claude','<b>Dear Customer,</b> This is a gentle reminder that your payment is pending. Kindly pay at the earliest. Regards.',u,1,true)+`<div style="position:absolute;right:40px;bottom:40px;font-family:MS,MSX;font-weight:800;font-size:40px;color:#a8452a;transform:rotate(-8deg);opacity:${P(u,1.8,.3)}">😴 generic</div>`,u,.1)+
  `<div style="opacity:${P(u,2,.4)}">`+sv(rohan(340,1250,.75,AR({mood:'worried'})),0,0)+`</div>`
});
// 2 fix 1
SC.push({kick:'FIX · GIVE IT CONTEXT',ring:[600,1250,900],d:4,f:u=>
  hl(u,'Give it ','context')+
  cWin(440,860,SIDE('new'),bubble('you','I run a wholesale shop in Pune. Write a WhatsApp reminder to <b>Mehta Stores</b> for <b>₹48,000</b>, 15 days overdue. Polite but firm, Hinglish, under 50 words. Example of my tone: “Bhai, quick reminder…”',u,.3)+bubble('claude','Namaste Mehta ji 🙏 Quick reminder: ₹48,000 for invoice #218 is 15 days overdue. Could you clear it by Friday? UPI details below. Thank you!',u,1.6),u,.1)+
  T(80,1340,`<div style="display:flex;gap:12px;flex-wrap:wrap;width:920px">${['WHO YOU ARE','WHO IT’S FOR','TONE','EXAMPLE'].map((t,i)=>`<span class="lab" style="font-size:24px;background:#f6e2b4;border:3px solid #034620;border-radius:12px;padding:10px 16px;opacity:${P(u,2.2+i*.3,.2)}">✓ ${t}</span>`).join('')}</div>`)+
  `<div style="opacity:${P(u,3,.4)}">`+sv(rohan(340,1440,.7,AR({mood:'happy'})),0,0)+`</div>`
});
// 3 mistake 2
SC.push({kick:'MISTAKE 2 · STARTING FROM ZERO',ring:[-450,1300,900],d:3.5,f:u=>
  `<div class="hl" style="left:230px;top:300px">Explaining <span class="mark loss">again</span></div>`+NUM(2,u)+
  [0,1,2].map(i=>T(80+i*40,470+i*230,`<div style="width:820px;box-sizing:border-box;background:#fff;border:3px solid #dcd6c6;border-radius:18px;padding:18px 22px;font-size:27px;color:#034620"><span class="lab" style="font-size:20px;color:#3f5e4b">NEW CHAT ${i+1}</span><br>“I run a wholesale shop in Pune, we sell…”</div>`,ap(u,.3+i*.5))).join('')+
  `<div style="opacity:${P(u,1.8,.4)}">`+sv(rohan(340,1200,.8,AR({mood:'worried',sweat:true})),0,0)+`</div>`
});
// 4 fix 2 projects
SC.push({kick:'FIX · USE A PROJECT',ring:[600,1300,1000],d:4.5,f:u=>
  hl(u,'Make a ','Project')+
  cWin(440,800,SIDE('')+sItem('📁 My Business',true),`<div style="font-family:MS,MSX;font-weight:800;font-size:38px;color:#034620">📁 My Business</div><div class="lab" style="font-size:20px;margin-top:22px;color:#3f5e4b">INSTRUCTIONS</div><div style="margin-top:6px;border:3px solid #9fbfab;border-radius:14px;padding:12px 16px;font-size:25px;background:#fff;opacity:${P(u,.6,.3)}">Wholesale shop in Pune. Reply in simple Hinglish. Amounts in ₹ lakh.</div><div class="lab" style="font-size:20px;margin-top:20px;color:#3f5e4b">FILES</div><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px">${['price_list.xlsx','customers.xlsx','gst_details.pdf'].map((f,i)=>`<span style="background:#dfe9e2;border:2px solid #2d7049;border-radius:10px;padding:8px 12px;font-size:23px;opacity:${P(u,1.1+i*.3,.2)}">📎 ${f}</span>`).join('')}</div><div style="margin-top:24px;font-family:MS,MSX;font-weight:800;font-size:28px;color:#2d7049;opacity:${P(u,2.4,.3)}">✓ Every chat in this project already knows this</div>`,u,.1)+ILL(1260)+
  `<div style="opacity:${P(u,2.8,.4)}">`+sv(rohan(340,1340,.75,AR({mood:'cheer',jump:u>3}) ),0,0)+`</div>`
});
// 5 mistake 3
SC.push({kick:'MISTAKE 3 · BLIND COPY-PASTE',ring:[-500,1350,900],d:3.5,f:u=>
  `<div class="hl" style="left:230px;top:300px">Blind <span class="mark loss">copy-paste</span></div>`+NUM(3,u)+
  T(80,480,`<div style="width:920px;box-sizing:border-box;background:#fff;border:4px solid #a8452a;border-radius:20px;padding:26px 30px;font-size:34px;line-height:1.5;color:#034620">GST on ₹1,00,000 at 18% = <b>₹18,000</b><br>Total payable = <b style="color:#a8452a">₹1,08,000</b> ❌</div>`,ap(u,.3))+
  T(80,760,`<div style="font-family:MS,MSX;font-weight:800;font-size:46px;color:#a8452a;opacity:${P(u,1.3,.3)}">Sent to the client. Oops.</div>`)+
  `<div style="opacity:${P(u,1.5,.4)}">`+sv(rohan(340,900,.9,AR({mood:'worried',sweat:true,prop:'phone'})),0,0)+`</div>`
});
// 6 fix 3
SC.push({kick:'FIX · MAKE IT CHECK ITSELF',ring:[600,1250,900],d:4.5,f:u=>
  hl(u,'Ask it to ','check')+
  cWin(440,820,SIDE('new'),bubble('you','Show your working, and tell me what could be wrong.',u,.3)+bubble('claude','Found an error: ₹1,00,000 + ₹18,000 = <b>₹1,18,000</b>, not ₹1,08,000. Please confirm the GST rate for this item with your CA.',u,1.4),u,.1)+
  T(80,1300,`<div style="font-family:MS,MSX;font-weight:800;font-size:44px;color:#034620;width:920px;opacity:${P(u,2.4,.3)}">Tax and numbers? <span class="mark">Confirm with your CA.</span></div>`)+
  `<div style="opacity:${P(u,2.8,.4)}">`+sv(rohan(340,1420,.7,AR({mood:'happy'})),0,0)+`</div>`
});
// 7 CTA
SC.push({kick:null,ring:[-300,150,1700],green:true,logo:false,d:3.5,f:u=>
  T(0,330,`<div style="width:1080px;text-align:center"><img src="logo-paper.png" style="height:300px"></div>`,ap(u,.1))+
  `<div class="hl" style="left:0;width:1080px;top:700px;text-align:center;${ap(u,.3)}">Fix these 3.</div>`+
  `<div class="hl" style="left:0;width:1080px;top:800px;text-align:center;${ap(u,.7)}">Claude becomes your</div>`+
  `<div class="hl" style="left:0;width:1080px;top:900px;text-align:center;${ap(u,.9)}"><span class="mark">smartest hire.</span></div>`+
  T(0,1050,`<div style="width:1080px;text-align:center;font-family:MS,MSX;font-weight:800;font-size:40px;color:#e2b04a">Save this 📌 Follow for more</div>`,ap(u,1.2))+
  T(110,1140,`<div class="foot" style="width:860px;text-align:center;color:#b9d0c1">Illustrative screens. Menus may vary by plan.</div>`,ap(u,1.5))
});
