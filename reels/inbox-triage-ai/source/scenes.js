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

// 1 negative hook
SC.push({kick:'ACCREVISE EXPLAINS',ring:[520,700,1100],d:5,f:u=>
  `<div class="hl" style="${ap(u,.2)}">The one email that matters</div>`+
  `<div class="hl" style="top:450px;${ap(u,.8)}">is buried under <span class="mark loss">149 that don’t.</span></div>`+
  T(80,640,`<div style="font-family:MS,MSX;font-weight:800;font-size:54px;color:#034620;opacity:${P(u,3,.4)};transform:translateY(${(1-P(u,3,.4))*20}px)">Let AI <span class="mark">triage it.</span></div>`)+
  sv(rohan(150,760,1.45,{mood:u>3.2?'happy':'worried',scratch:u<3.2,sweat:u<3.2}),0,0)+
  T(650,900,`<div style="font-family:MS,MSX;font-weight:800;font-size:120px;color:#a8452a;transform:rotate(-6deg);opacity:${P(u,1.2,.3)}">150</div><div class="lab" style="font-size:26px;color:#a8452a;margin-left:20px;opacity:${P(u,1.2,.3)}">UNREAD</div>`)
});
// 2 Aryan's mornings
SC.push({kick:'MEET ARYAN',ring:[-500,1100,1000],d:5.2,f:u=>
  hl(u,'150 emails. ','Daily.','',' loss')+
  frame(80,440,920,'INBOX · 150 UNREAD',inbox(u,.4,8,u>2.6),u,.3)+
  CAP(1150,`He missed a <span class="mark loss">GST notice</span>. And a ₹1.8L payment mail.`,u,2.8,50)+
  `<div style="opacity:${P(u,3.2,.5)}">`+sv(rohan(340,1330,.75,{mood:'worried',sweat:true}),0,0)+`</div>`
});
// 3 step 1 connect
SC.push({kick:'STEP 1 · CONNECT GMAIL',ring:[600,1250,900],d:5,f:u=>
  hl(u,'Connect ','Gmail')+
  [['CLAUDE','Settings → Connectors → Gmail'],['CHATGPT','Apps → Gmail']].map(([t,s],i)=>T(80,470+i*270,`<div style="width:920px;box-sizing:border-box;background:${i?'#dfe9e2':'#f6e2b4'};border:4px solid #034620;border-radius:20px;padding:26px 30px"><div class="lab" style="font-size:24px">${t}</div><div style="font-family:MS,MSX;font-weight:800;font-size:44px;margin-top:8px">${s}</div><div style="margin-top:14px;display:inline-block;background:#034620;color:#f7f5ef;border-radius:12px;padding:8px 18px;font-family:MS,MSX;font-weight:700;font-size:26px;opacity:${P(u,1.6+i*.6,.25)}">✓ Connected</div></div>`,ap(u,.5+i*.6))).join('')+
  T(80,1060,`<div class="foot" style="font-size:28px;width:920px">Use either one. Menu names can change a little, and some features need a paid plan.</div>`,ap(u,2.6))+
  `<div style="opacity:${P(u,2.8,.5)}">`+sv(rohan(330,1200,.8,{prop:'laptop',mood:'neutral'}),0,0)+`</div>`
});
// 4 step 2 the prompt, in Claude
SC.push({kick:'STEP 2 · THE TRIAGE PROMPT',ring:[-400,1300,900],d:8,f:u=>{
  const PR='Check my unread emails from the last 24 hours. Sort them into:\n🔴 Urgent: money, deadlines, notices\n🟡 Reply today\n🔵 FYI\n⚪ Ignore\nDraft short replies for the urgent ones. Don’t send anything.';
  const sent=u>4.6, rep=P(u,5.2,.4);
  const box=`<div style="position:absolute;left:34px;right:34px;${sent?'top:150px':'top:250px'};background:#fff;border:3px solid ${sent?'#dcd6c6':'#034620'};border-radius:20px;padding:20px 22px;font-size:27px;line-height:1.42;color:#034620;white-space:pre-wrap;${sent?'background:#efece3;margin-left:90px;':''}">${typ(PR,u,.8,60)}</div>`;
  const chips=sent?'':`<div style="position:absolute;left:34px;right:34px;top:${250+430}px;display:flex;gap:12px;align-items:center"><span style="border:3px solid #034620;border-radius:12px;padding:6px 14px;font-family:MS,MSX;font-weight:700;font-size:24px">＋</span><span style="background:#dfe9e2;border:3px solid #2d7049;border-radius:12px;padding:6px 14px;font-family:MS,MSX;font-weight:700;font-size:24px;color:#2d7049">✉ Gmail ✓</span><span style="margin-left:auto;width:58px;height:58px;border-radius:14px;background:${u>4.3?'#e2b04a':'#034620'};color:#fff;display:flex;align-items:center;justify-content:center;font-size:32px">↑</span></div>`;
  const greet=sent?'':`<div style="font-family:MS,MSX;font-weight:800;font-size:44px;color:#034620;margin-top:70px">☀ Good morning, Aryan</div>`;
  const reply=sent?`<div style="position:absolute;left:34px;right:34px;top:520px;opacity:${rep};font-size:28px;line-height:1.5;color:#034620"><b style="font-family:MS,MSX">✳ Done. 150 unread, sorted:</b><br>🔴 Urgent · 3 (replies drafted)<br>🟡 Reply today · 9<br>🔵 FYI · 26 &nbsp; ⚪ Ignore · 112</div>`:'';
  const c=u<3.6?[780,1500]:lerp2([780,1500],[975,1150],(u-3.6)/.6);
  return hl(u,'Ask ','Claude')+cWin(440,980,SIDE('new'),greet+box+chips+reply,u,.2)+ILL(1440)+(sent&&u>5?'':cur(c[0],c[1],4.3,u))+
   CAP(1520,`Same prompt works in <span class="mark">ChatGPT</span> too.`,u,6,48);
}});
// 5 the result
SC.push({kick:'2 MINUTES LATER',ring:[600,1300,1000],d:5,f:u=>
  hl(u,'150 emails, ','4 piles')+
  BUCK.map((b,i)=>T(80,440+i*200,`<div style="width:920px;height:180px;box-sizing:border-box;display:flex;align-items:center;gap:26px;background:#fff;border:4px solid #034620;border-left:22px solid ${b[4]};border-radius:20px;padding:0 30px"><span style="font-size:60px">${b[0]}</span><div style="flex:1"><div style="font-family:MS,MSX;font-weight:800;font-size:44px">${b[1]}</div><div style="font-size:30px;color:#3f5e4b">${b[2]}</div></div><div style="font-family:MS,MSX;font-weight:800;font-size:80px;color:${i?'#034620':'#a8452a'}">${Math.round(b[3]*clamp((u-.6-i*.35)/.7))}</div></div>`,ap(u,.4+i*.35))).join('')+
  CAP(1270,`Read <span class="mark loss">3</span>, not 150.`,u,2.6,64)
});
// 6 urgent + drafts
SC.push({kick:'🔴 URGENT · WITH DRAFTS',ring:[-450,-300,900],d:5.6,f:u=>
  hl(u,'Replies ','drafted')+
  frame(80,440,920,'URGENT · 3',[['GST Dept.','Notice: reply by 5 Dec','Draft: “Acknowledged. Our CA will file the response by 3 Dec.”'],['Mehta & Co.','Payment of ₹1.8L released?','Draft: “Yes, released today. UTR attached in the next mail.”'],['HDFC Bank','KYC update needed','To do: update KYC at branch or app']].map((r,i)=>`<div style="padding:16px 4px;border-bottom:2px dashed #dfe9e2;opacity:${P(u,.6+i*.5,.3)}"><div style="display:flex;gap:14px;align-items:baseline"><b style="font-family:MS,MSX;font-size:30px;color:#a8452a">${r[0]}</b><span style="font-size:28px">${r[1]}</span></div><div style="font-size:27px;color:#2d7049;margin-top:6px;font-style:italic">${r[2]}</div></div>`).join(''),u,.3)+
  CAP(1000,`You read. You edit. <span class="mark">You hit send.</span>`,u,3,52)+
  `<div style="opacity:${P(u,3.4,.5)}">`+sv(rohan(320,1120,.9,{mood:'happy',prop:'phone'}),0,0)+`</div>`
});
// 7 step 3 schedule, in Claude
SC.push({kick:'STEP 3 · MAKE IT DAILY',ring:[560,1250,1000],d:8,f:u=>{
  const form=u>2;
  const list=`<div style="display:flex;justify-content:space-between;align-items:center"><span style="font-family:MS,MSX;font-weight:800;font-size:40px;color:#034620">Scheduled tasks</span><span style="font-family:MS,MSX;font-weight:800;font-size:26px;background:${u>1.6?'#e2b04a':'#034620'};color:${u>1.6?'#034620':'#fff'};padding:12px 18px;border-radius:12px">＋ New task</span></div><div style="margin-top:40px;font-size:28px;color:#3f5e4b">No tasks yet.</div>`;
  const fld=(l,v,a)=>`<div style="margin-top:18px;opacity:${P(u,a,.3)}"><div class="lab" style="font-size:20px;color:#3f5e4b">${l}</div><div style="margin-top:6px;border:3px solid #9fbfab;border-radius:14px;padding:12px 16px;font-size:27px;line-height:1.35;color:#034620;background:#fff">${v}</div></div>`;
  const f=`<div style="font-family:MS,MSX;font-weight:800;font-size:38px;color:#034620">New scheduled task</div>`+
   fld('NAME','Morning inbox triage',2.3)+fld('INSTRUCTIONS','Check my unread emails from the last 24 hours. Sort them into Urgent, Reply today, FYI, Ignore. Draft replies for urgent ones. Don’t send anything.',2.6)+
   `<div style="display:flex;gap:16px">${fld('REPEAT',`<b>${u>3.9?'Weekdays':'Daily'}</b> ▾`,2.9).replace('margin-top:18px','margin-top:18px;flex:1')}${fld('TIME',`<b>${u>4.6?'9:00 AM':'8:00 AM'}</b> ▾`,3.1).replace('margin-top:18px','margin-top:18px;flex:1')}</div>`+
   `<div style="margin-top:26px;text-align:right;opacity:${P(u,3.3,.3)}"><span style="font-family:MS,MSX;font-weight:800;font-size:28px;background:${u>5.4?'#2d7049':'#034620'};color:#fff;padding:14px 26px;border-radius:12px">${u>5.4?'✓ Created':'Create task'}</span></div>`;
  let c=[700,1500],cl=null;
  if(u<1.6){c=lerp2([700,1500],[905,522],(u-.6)/.9);cl=1.5}
  else if(u<3.6){c=[905,522];cl=1.5}
  else if(u<4.2){c=lerp2([905,522],[540,905],(u-3.6)/.4);cl=3.9}
  else if(u<4.9){c=lerp2([540,905],[850,905],(u-4.2)/.3);cl=4.6}
  else {c=lerp2([850,905],[930,975],(u-4.9)/.4);cl=5.4}
  return hl(u,'Every weekday, ','9 AM')+cWin(440,860,SIDE('sch'),form?f:list,u,.2)+ILL(1320)+cur(c[0],c[1],cl,u)+
   T(80,1380,`<div class="foot" style="font-size:28px;width:920px">Claude: Scheduled → New task (Cowork, desktop app). ChatGPT has scheduled tasks too. Depends on your plan.</div>`,ap(u,5.8))+`<div style="opacity:${P(u,6,.5)}">`+sv(rohan(380,1490,.62,{prop:'calendar',mood:'happy'}),0,0)+`</div>`;
}});
// 8 bonus labels
SC.push({kick:'BONUS',ring:[-500,1350,900],d:4.2,f:u=>
  hl(u,'Let it ','label too')+
  T(80,470,`<div style="display:flex;gap:16px;flex-wrap:wrap;width:920px">${[['Urgent','#a8452a','#fff'],['Reply today','#e2b04a','#034620'],['FYI','#2d7049','#fff'],['Promotions','#dfe9e2','#034620']].map((l,i)=>`<span style="background:${l[1]};color:${l[2]};border:3px solid #034620;border-radius:14px;padding:14px 26px;font-family:MS,MSX;font-weight:800;font-size:38px;opacity:${P(u,.5+i*.3,.25)}">🏷️ ${l[0]}</span>`).join('')}</div>`)+
  CAP(760,`Claude can add Gmail labels for you. It <span class="mark">asks before</span> it changes or sends anything.`,u,1.8,48)+
  T(80,1000,`<div class="foot" style="font-size:28px;width:920px">Keep “needs approval” on for sending.</div>`,ap(u,2.6))+`<div style="opacity:${P(u,2.8,.5)}">`+sv(rohan(330,1130,.85,{mood:'happy',look:true}),0,0)+`</div>`
});
// 9 the change
SC.push({kick:'AFTER',ring:[600,1250,900],d:4,f:u=>
  hl(u,'Inbox done ','before chai')+
  `<div style="opacity:${P(u,.4,.5)}">`+sv(rohan(300,480,1.2,{mood:'cheer',jump:u>.8&&u<3}),0,0)+`</div>`+
  T(80,1280,`<div style="font-size:44px;color:#034620;line-height:1.5;width:920px"><div style="opacity:${P(u,1,.3)}">✓ Nothing important missed</div><div style="opacity:${P(u,1.5,.3)}">✓ Replies ready to send</div></div>`)
});
// 10 to be fair
SC.push({kick:'TO BE FAIR',ring:[-400,1300,900],d:4.6,f:u=>
  hl(u,'It reads ','your email','',' loss')+
  T(80,480,`<div style="font-size:42px;color:#034620;line-height:1.5;width:920px">${['Check your AI privacy settings first','Client data rules? Ask before connecting','It may skip attachments: open those yourself','You approve every send'].map((t,i)=>`<div style="opacity:${P(u,.5+i*.5,.3)}"><span style="color:${G6};font-family:MS,MSX;font-weight:800">✓</span> ${t}</div>`).join('')}</div>`)+`<div style="opacity:${P(u,2.6,.5)}">`+sv(rohan(330,1170,.85,{mood:'neutral'}),0,0)+`</div>`
});
// 11 CTA
SC.push({kick:null,ring:[-300,150,1700],green:true,logo:false,d:4.4,f:u=>
  T(0,330,`<div style="width:1080px;text-align:center"><img src="logo-paper.png" style="height:330px"></div>`,ap(u,.2))+
  `<div class="hl" style="left:0;width:1080px;top:760px;text-align:center;${ap(u,.5)}">Don’t read every email.</div>`+
  `<div class="hl" style="left:0;width:1080px;top:860px;text-align:center;${ap(u,1.1)}">Read the <span class="mark">right ones.</span></div>`+
  T(0,1000,`<div style="width:1080px;text-align:center;font-family:MS,MSX;font-weight:800;font-size:40px;color:#e2b04a">Comment “INBOX” for the prompt</div>`,ap(u,1.8))+
  T(110,1100,`<div class="foot" style="width:860px;text-align:center;color:#b9d0c1">Illustrative screens. Features and menus vary by plan and may change.</div>`,ap(u,2.2))
});
