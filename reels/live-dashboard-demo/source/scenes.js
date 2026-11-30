// ---------- LIVE working capital dashboard demo (Ronnie Traders, sample data) ----------
const MONO="'JetBrains Mono','DejaVu Sans Mono',monospace";
const CAP=(y,html,u,a,size=52)=>T(80,y,`<div style="width:920px;font-family:MS,MSX;font-weight:800;font-size:${size}px;line-height:1.15;color:#034620">${html}</div>`,ap(u,a));
const typ=(s,u,a,cps=40)=>{const n=Math.max(0,Math.floor((u-a)*cps));return n>=s.length?s:s.slice(0,n)+'<span style="opacity:.8">▍</span>'};
function frame(x,y,w,title,inner,u,a,dark,h){const p=P(u,a,.4);
  return `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;${h?`height:${h}px;`:''}opacity:${p};transform:translateY(${(1-p)*20}px);background:${dark?'#034620':'#f7f5ef'};border:4px solid #034620;border-radius:20px;overflow:hidden;box-shadow:0 10px 0 rgba(3,70,32,.12)"><div style="background:${dark?'#0b5a2e':'#dfe9e2'};padding:12px 18px;display:flex;gap:10px;align-items:center"><span style="width:14px;height:14px;border-radius:50%;background:#e2b04a"></span><span style="width:14px;height:14px;border-radius:50%;background:#9fbfab"></span><span class="lab" style="font-size:22px;color:${dark?'#b9d0c1':'#034620'};margin-left:10px">${title}</span></div><div class="fin" style="padding:20px 22px;position:relative">${inner}</div></div>`;}
// live dashboard inside a browser-style frame; y/h of the frame
const DY=470, DH=1400;
const dash=(st,u,a=0,h=DH)=>frame(40,DY,1000,'CLAUDE · ARTIFACT · LIVE',`<div class="droot" style="--wd-fs:26px;transform-origin:0 0">${WCD.html(st)}</div>`,u,a,false,h);
function postZoom(stage,k,p){const root=stage.querySelector('.droot'),e=stage.querySelector(`[data-k="${k}"]`);if(!root||!e)return;const R=root.getBoundingClientRect(),r=e.getBoundingClientRect();
  const ex=r.left-R.left,ey=r.top-R.top,z=930/r.width,q=ease(p),sc=1+(z-1)*q;root.style.transform=`translate(${(4-ex*z)*q}px,${(4-ey*z)*q}px) scale(${sc})`;}
// cursor + scroll keyframes are resolved after the frame is drawn (see render: s.post)
function kfv(list,u){ // list of [time, value]; eased interpolation
  if(u<=list[0][0])return list[0][1];
  for(let i=1;i<list.length;i++){if(u<list[i][0]){const [t0,v0]=list[i-1],[t1,v1]=list[i];return [v0,v1,ease((u-t0)/(t1-t0))]}}
  return list[list.length-1][1];
}
function elPos(stage,k,ox=.5,oy=.5){const e=stage.querySelector(`[data-k="${k}"]`);if(!e)return null;const r=e.getBoundingClientRect(),s=stage.getBoundingClientRect();return {x:r.left-s.left+r.width*ox,y:r.top-s.top+r.height*oy}}
function offTop(stage,k){const e=stage.querySelector(`[data-k="${k}"]`),root=stage.querySelector('.droot');if(!e||!root)return 0;return e.getBoundingClientRect().top-root.getBoundingClientRect().top}
function postScroll(stage,list,u){const root=stage.querySelector('.droot');if(!root)return;
  const y=k=>k===0?0:offTop(stage,k)-20; const r=kfv(list,u);
  const v=Array.isArray(r)?y(r[0])+(y(r[1])-y(r[0]))*r[2]:y(r); root.style.transform=`translateY(${-v}px)`;}
function cursor(stage,list,u,clicks=[]){ // list of [time,[k,ox,oy] or {x,y}]
  const pos=v=>v.k?elPos(stage,v.k,v.ox??.5,v.oy??.5)||{x:540,y:1900}:v;
  const r=kfv(list,u);let p;
  if(Array.isArray(r)){const a=pos(r[0]),b=pos(r[1]);p={x:a.x+(b.x-a.x)*r[2],y:a.y+(b.y-a.y)*r[2]}}else p=pos(r);
  let ripple='';clicks.forEach(c=>{const q=(u-c)/.5;if(q>0&&q<1)ripple+=`<circle cx="${p.x}" cy="${p.y}" r="${18+q*50}" fill="none" stroke="#e2b04a" stroke-width="${8*(1-q)}"/>`});
  const down=clicks.some(c=>u>c&&u<c+.18);
  const svg=`<svg class="ab" style="left:0;top:0;z-index:4;pointer-events:none" width="1080" height="1920">${ripple}<g transform="translate(${p.x},${p.y}) scale(${down?.88:1})"><path d="M0,0 L0,58 L15,45 L26,70 L38,65 L27,40 L46,40 Z" fill="#fff" stroke="#034620" stroke-width="5" stroke-linejoin="round"/></g></svg>`;
  stage.querySelector('.layer').insertAdjacentHTML('beforeend',svg);
}

// 1 hook
SC.push({kick:'ACCREVISE · LIVE DEMO',ring:[560,1250,900],d:4,f:u=>
  `<div class="hl" style="${ap(u,.1)}">Last time: how.</div>`+
  `<div class="hl" style="top:372px;${ap(u,.7)}">Today: <span class="mark">a live one.</span></div>`+
  `<div class="ab" style="left:0;top:40px;width:1080px;height:1920px;opacity:${P(u,1.1,.4)}">`+dash({m:5,p:(u-1.2)*1.3},u,1.1)+`</div>`,
  post:(st,u)=>postScroll(st,[[0,0]],u)
});
// 2 sample data
SC.push({kick:'STEP 1 · SAMPLE DATA',ring:[-500,1200,1000],d:4.6,f:u=>{
  const D=WCD.DATA, cols=[['Month',null],['Sales','sales'],['Cost of goods','cogs'],['Debtors','debtors'],['Stock','stock'],['Creditors','creditors']];
  const cell=(t,b,i)=>`<td style="padding:12px 10px;border-bottom:2px solid #dfe9e2;${i?'text-align:right;':''}${b?'font-family:MS,MSX;font-weight:800;':''}">${t}</td>`;
  return hl(u,'Ronnie ','Traders')+
  T(80,400,`<div style="font-size:36px;color:#3f5e4b;width:920px">6 months · ₹ in lakh · from his accounting software</div>`,ap(u,.4))+
  T(60,500,`<div style="width:960px;background:#fff;border:4px solid #034620;border-radius:18px;overflow:hidden"><div style="background:#dfe9e2;padding:12px 18px" class="lab"><span style="font-size:22px">📗 RONNIE_TRADERS_SAMPLE.xlsx</span></div><table style="width:100%;border-collapse:collapse;font-size:27px">
   <tr style="background:#f7f5ef">${cols.map((c,i)=>`<td class="lab" style="padding:12px 10px;font-size:19px;${i?'text-align:right;':''}">${c[0]}</td>`).join('')}</tr>
   ${WCD.M.map((m,r)=>`<tr style="opacity:${P(u,.8+r*.25,.25)}">${cols.map((c,i)=>cell(i?D[c[1]][r].toFixed(1):m+' 26',!i,i)).join('')}</tr>`).join('')}</table></div>`,ap(u,.5))+
  T(80,1080,`<div class="foot" style="font-size:28px;width:920px">Plus debtor ageing and supplier dues. Sample numbers: use your own exports from Tally, Zoho, Busy or Excel.</div>`,ap(u,2.6))+
  `<div style="opacity:${P(u,2.8,.5)}">`+sv(rohan(330,1230,.85,{glasses:false,mustache:true,prop:'laptop',mood:'neutral'}),0,0)+`</div>`;
}});
// 3 the prompt
SC.push({kick:'STEP 2 · ASK CLAUDE',ring:[640,-300,800],d:5,f:u=>
  hl(u,'One ','prompt')+
  frame(80,460,920,'CLAUDE · YOU TYPE',`<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:18px">${['sales.xlsx','purchases.xlsx','ageing.xlsx','stock.xlsx'].map((f,i)=>`<span style="background:#0b5a2e;border:2px solid #9fbfab;color:#f7f5ef;border-radius:12px;padding:8px 14px;font-size:24px;opacity:${P(u,.5+i*.2,.2)}">📎 ${f}</span>`).join('')}</div><div style="font-family:${MONO};font-size:29px;line-height:1.5;color:#f7f5ef;white-space:pre-wrap">${typ('Build an interactive working capital dashboard from these files: debtor, inventory and creditor days, cash cycle, month tabs, a 6-month trend, debtor ageing, supplier dues, and a what-if slider for faster collections.',u,1.2,80)}</div>`,u,.3,true)+
  T(80,900,`<div class="foot" style="font-size:28px;width:920px">Claude builds it as an interactive artifact right next to the chat.</div>`,ap(u,4))+`<div style="opacity:${P(u,.6,.5)}">`+sv(rohan(330,1040,.85,{glasses:false,mustache:true,prop:'laptop',mood:u>4?'happy':'neutral'}),0,0)+`</div>`
});
// 4 live
SC.push({kick:'STEP 3 · IT’S LIVE',ring:[-450,1300,900],d:4.4,f:u=>
  hl(u,'Cash stuck: ','49 days','',' loss')+dash({m:5,p:(u-.5)*1.4,hl:u>2.8?'kpi-cc':null},u,.2),
  post:(st,u)=>postScroll(st,[[0,0]],u)
});
// 5 tabs
SC.push({kick:'TAP ANY MONTH',ring:[600,1300,1000],d:5.8,f:u=>{
  const toJun=u>1.3&&u<3.6, m=toJun?0:5, from=toJun?5:0, t=toJun?(u-1.3)/.6:(u-3.6)/.6;
  return hl(u,'June: ',u<3.6?'58 days':'now 49',' ',u<3.6&&u>1.3?' loss':'')+dash({m,from:u<1.3?5:from,t:u<1.3?1:t,p:9,hl:u>1.6?'trend':null},u,-1);},
  post:(st,u)=>{postScroll(st,[[0,0]],u);cursor(st,[[0,{x:760,y:1500}],[1.1,{k:'tab-0',ox:.55,oy:.6}],[3.0,{k:'tab-0',ox:.55,oy:.6}],[3.4,{k:'tab-5',ox:.5,oy:.6}]],u,[1.3,3.6]);}
});
// 6 ageing + overdue
SC.push({kick:'WHO OWES YOU',ring:[-450,-300,900],d:4.8,f:u=>
  hl(u,'Call these ','two first')+dash({m:5,p:9,hl:u>1.4?'overdue':null},u,-1,u<.2?DH:DH-(DH-660)*ease((u-.2)/.8))+
  CAP(1230,`Bansal Mart: <span class="mark loss">96 days</span><br>Rao Traders: <span class="mark loss">68 days</span>`,u,1.6,58)+
  T(80,1420,`<div style="font-size:40px;color:#034620;width:920px;line-height:1.35">₹9.4 lakh sitting with just two customers.</div>`,ap(u,2.4))+`<div style="opacity:${P(u,2.6,.5)}">`+sv(rohan(340,1530,.6,{glasses:false,mustache:true,prop:'phone',mood:'worried'}),0,0)+`</div>`,
  post:(st,u)=>{postZoom(st,'overdue',(u-.2)/.9);cursor(st,[[0,{x:700,y:1600}],[1.6,{k:'ov-Bansal',ox:.2,oy:.6}],[2.8,{k:'ov-Bansal',ox:.2,oy:.6}],[3.4,{k:'ov-Rao',ox:.2,oy:.6}]],u,[1.7,3.5]);}
});
// 7 payables
SC.push({kick:'YOUR PAYMENT CYCLE',ring:[560,1250,1000],d:3.6,f:u=>
  hl(u,'You owe ','₹22.4L')+dash({m:5,p:9,hl:'pay'},u,-1,660)+
  CAP(1230,`<span class="mark">₹6.1 lakh</span> due this week.`,u,1,58)+
  T(80,1330,`<div style="font-size:40px;color:#034620;width:920px;line-height:1.35">See it coming. Plan it before it hits the bank.</div>`,ap(u,1.6))+`<div style="opacity:${P(u,1.8,.5)}">`+sv(rohan(340,1440,.72,{glasses:false,mustache:true,prop:'phone',mood:'neutral'}),0,0)+`</div>`,
  post:(st,u)=>postZoom(st,'pay',1)
});
// 8 what-if
SC.push({kick:'THE WHAT-IF',ring:[-500,1350,900],d:6.2,f:u=>{
  const tg=Math.round(42-12*ease((u-1.2)/1.8));
  return hl(u,'Collect in 30: ','+₹12L')+dash({m:5,p:9,hl:'whatif',target:tg},u,-1,660)+
  CAP(1230,`Every day faster = <span class="mark">₹1 lakh</span> back in the bank.`,u,3.2,56)+`<div style="opacity:${P(u,3.4,.5)}">`+sv(rohan(340,1420,.72,{glasses:false,mustache:true,mood:'cheer',jump:u>3.6}),0,0)+`</div>`;},
  post:(st,u)=>{postZoom(st,'whatif',1);
    const sl=st.querySelector('[data-k="slider"]');if(!sl)return;const r=sl.getBoundingClientRect(),s=st.getBoundingClientRect();
    const tg=+sl.value, th=x=>({x:r.left-s.left+12+(r.width-24)*((x-20)/40),y:r.top-s.top+r.height/2});
    if(u<1.2)cursor(st,[[0,{x:600,y:1100}],[1,th(42)]],u,[1.15]);else cursor(st,[[0,th(tg)]],u,[1.15]);}
});
// 9 to be fair
SC.push({kick:'TO BE FAIR',ring:[600,1300,1000],d:3.6,f:u=>
  hl(u,'Before you ','trust it')+
  T(80,500,`<div style="font-size:44px;color:#034620;line-height:1.5;width:920px"><div style="opacity:${P(u,.5,.3)}"><span style="color:${G6};font-family:MS,MSX;font-weight:800">✓</span> Swap in your real exports</div><div style="opacity:${P(u,1.1,.3)}"><span style="color:${G6};font-family:MS,MSX;font-weight:800">✓</span> Tie the totals to your books or CA</div><div style="opacity:${P(u,1.7,.3)}"><span style="color:${G6};font-family:MS,MSX;font-weight:800">✓</span> Check your AI privacy settings first</div></div>`)+
  `<div style="opacity:${P(u,1.9,.5)}">`+sv(rohan(340,880,.8,{glasses:false,mustache:true,mood:'happy',look:true}),0,0)+`</div>`
});
// 10 CTA
SC.push({kick:null,ring:[-300,150,1700],green:true,logo:false,d:4.4,f:u=>
  T(0,330,`<div style="width:1080px;text-align:center"><img src="logo-paper.png" style="height:330px"></div>`,ap(u,.2))+
  `<div class="hl" style="left:0;width:1080px;top:780px;text-align:center;${ap(u,.5)}">Want this dashboard?</div>`+
  `<div class="hl" style="left:0;width:1080px;top:880px;text-align:center;${ap(u,1.1)}">Comment <span class="mark">LIVE</span></div>`+
  T(110,1040,`<div class="foot" style="width:860px;text-align:center;color:#b9d0c1">Sample, illustrative data. Healthy ranges vary by industry. Not financial advice.</div>`,ap(u,1.8))
});
