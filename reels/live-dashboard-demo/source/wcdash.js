// Working capital dashboard (sample data: Ronnie Traders). Pure renderer: WCD.html(state) -> HTML string.
// Used both by the standalone dashboard page and by the reel (which drives the state frame by frame).
(function(){
const M=['Jun','Jul','Aug','Sep','Oct','Nov'];
// Monthly sample data, ₹ lakh. COGS = 80% of sales. Balances are month-end.
const DATA={
  sales:[26,27,28,29,29.5,30],
  cogs:[20.8,21.6,22.4,23.2,23.6,24],
  debtors:[41.6,41.4,43.87,42.53,42.28,42],
  stock:[26.35,26.64,28.37,27.84,27.53,28],
  creditors:[19.41,20.16,20.91,21.65,22.03,22.4]
};
const AGE=[['0–30 days',22.0,'#2d7049'],['31–60',10.6,'#e2b04a'],['61–90',6.2,'#c9733f'],['90+',3.2,'#a8452a']];
const OVER=[['Bansal Mart',3.2,96],['Rao Traders',6.2,68],['Sharma & Sons',4.8,55],['Mehta Stores',3.1,47]];
const PAY=[['Next 7 days',6.1],['8–15 days',7.4],['16–30 days',8.9]];
function calc(m){
  const s=DATA.sales[m],c=DATA.cogs[m];
  const dd=DATA.debtors[m]/s*30, id=DATA.stock[m]/c*30, cd=DATA.creditors[m]/c*30;
  return {dd,id,cd,ccc:id+dd-cd,s};
}
const lerp=(a,b,t)=>a+(b-a)*t;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const ez=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const L=v=>'₹'+v.toFixed(1)+'L';

const css=`
.wd{--g9:#034620;--g6:#2d7049;--g3:#9fbfab;--g1:#dfe9e2;--paper:#f7f5ef;--amb:#e2b04a;--amb1:#f6e2b4;--loss:#a8452a;--ink2:#3f5e4b;
 font-family:SS4,SS4X,'Source Serif 4',Georgia,serif;color:var(--g9);background:var(--paper);font-size:var(--wd-fs,16px);line-height:1.35}
.wd *{box-sizing:border-box}
.wd .h{font-family:MS,MSX,Montserrat,system-ui,sans-serif;font-weight:800;letter-spacing:-.01em}
.wd .lab{font-family:MS,MSX,Montserrat,system-ui,sans-serif;font-weight:700;letter-spacing:.07em;font-size:.72em;text-transform:uppercase;color:var(--ink2)}
.wd .top{display:flex;justify-content:space-between;align-items:flex-start;gap:.8em;flex-wrap:wrap}
.wd .title{font-size:1.45em;line-height:1.1}
.wd .chip{display:inline-block;background:var(--amb1);border:2px solid var(--amb);border-radius:999px;padding:.15em .7em;font-family:MS,MSX,Montserrat,sans-serif;font-weight:700;font-size:.62em;letter-spacing:.08em;color:var(--g9);vertical-align:middle;margin-left:.4em}
.wd .tabs{display:flex;gap:.3em;margin-top:.7em;flex-wrap:wrap}
.wd .tab{font-family:MS,MSX,Montserrat,sans-serif;font-weight:700;font-size:.8em;border:2px solid var(--g3);background:#fff;color:var(--g9);border-radius:.6em;padding:.35em .8em;cursor:pointer}
.wd .tab.on{background:var(--g9);border-color:var(--g9);color:var(--paper)}
.wd .grid{display:grid;gap:.6em;margin-top:.7em}
.wd .k4{grid-template-columns:repeat(auto-fit,minmax(13em,1fr))}
.wd .k2{grid-template-columns:repeat(auto-fit,minmax(18em,1fr))}
.wd .card{background:#fff;border:2px solid var(--g3);border-radius:.8em;padding:.75em .9em;min-width:0;transition:box-shadow .2s}
.wd .card.wd-on{box-shadow:0 0 0 .22em var(--amb);border-color:var(--g9)}
.wd .kv{font-size:2.5em;line-height:1;margin-top:.15em}
.wd .kv small{font-size:.38em;color:var(--ink2);font-weight:700}
.wd .sub{font-size:.8em;color:var(--ink2);margin-top:.2em}
.wd .delta{font-family:MS,MSX,Montserrat,sans-serif;font-weight:700;font-size:.3em;margin-left:.5em;vertical-align:.35em}
.wd .up{color:var(--loss)} .wd .dn{color:var(--g6)}
.wd .bad .kv{color:var(--loss)}
.wd .flag{display:flex;gap:.5em;align-items:flex-start;font-size:.82em;padding:.35em 0;border-bottom:1.5px dashed var(--g1)}
.wd .flag:last-child{border-bottom:0}
.wd .dot{flex:none;width:.7em;height:.7em;border-radius:50%;margin-top:.35em}
.wd table{width:100%;border-collapse:collapse;font-size:.82em}
.wd td{padding:.32em 0;border-bottom:1.5px dashed var(--g1)}
.wd td.r{text-align:right;font-family:MS,MSX,Montserrat,sans-serif;font-weight:700}
.wd .pill{display:inline-block;border-radius:999px;padding:.05em .5em;font-family:MS,MSX,Montserrat,sans-serif;font-weight:700;font-size:.8em;color:#fff}
.wd .bar{display:flex;height:1.6em;border-radius:.4em;overflow:hidden;margin:.5em 0 .4em;border:2px solid var(--g9)}
.wd .leg{display:flex;flex-wrap:wrap;gap:.3em .9em;font-size:.75em}
.wd .leg i{display:inline-block;width:.8em;height:.8em;border-radius:.2em;margin-right:.3em;vertical-align:-.05em}
.wd .prow{display:flex;align-items:center;gap:.5em;font-size:.8em;margin:.35em 0}
.wd .prow .pl{width:6.2em;flex:none}
.wd .prow .pb{height:1.1em;background:var(--g6);border-radius:.25em}
.wd .big{font-size:2.1em;line-height:1}
.wd input[type=range]{width:100%;-webkit-appearance:none;appearance:none;height:.5em;border-radius:1em;background:linear-gradient(90deg,var(--g6) var(--fill),var(--g1) var(--fill));outline:none;margin:.7em 0 .3em}
.wd input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:1.4em;height:1.4em;border-radius:50%;background:var(--amb);border:3px solid var(--g9);cursor:grab}
.wd input[type=range]::-moz-range-thumb{width:1.2em;height:1.2em;border-radius:50%;background:var(--amb);border:3px solid var(--g9);cursor:grab}
.wd .foot{font-size:.68em;color:var(--ink2);margin-top:.8em;font-family:MS,MSX,Montserrat,sans-serif;font-weight:700}
`;

// state: {m, from, t (0..1 month tween), target, p (build progress, >=1 = fully built), hl}
function html(st){
  const m=st.m, a=calc(st.from==null?m:st.from), b=calc(m), t=st.t==null?1:ez(st.t);
  const v={dd:lerp(a.dd,b.dd,t),id:lerp(a.id,b.id,t),cd:lerp(a.cd,b.cd,t),ccc:lerp(a.ccc,b.ccc,t),s:b.s};
  const pr=m>0?calc(m-1):null;
  const p=st.p==null?9:st.p;
  const show=k=>`opacity:${ez((p-k)/.25)};transform:translateY(${(1-ez((p-k)/.25))*.8}em)`;
  const cnt=(x,k)=>Math.round(x*ez((p-k)/.5));
  const H=id=>st.hl===id?' wd-on':'';
  const dl=(cur,prev,goodDown=true)=>{if(!pr)return '';const d=Math.round(cur)-Math.round(prev);if(!d)return `<span class="delta" style="color:var(--ink2)">= last month</span>`;const bad=goodDown?d>0:d<0;return `<span class="delta ${bad?'up':'dn'}">${d>0?'▲':'▼'} ${Math.abs(d)}</span>`};
  const kpi=(id,lab,val,sub,prev,k,bad,goodDown)=>`<div class="card${bad?' bad':''}${H(id)}" data-k="${id}" style="${show(k)}"><div class="lab">${lab}</div><div class="kv h">${cnt(val,k)}<small> days</small>${dl(val,prev,goodDown)}</div><div class="sub">${sub}</div></div>`;
  // trend
  const ccc=M.map((_,i)=>calc(i).ccc), W=520,Hh=170, X=i=>30+i*(W-60)/5, Y=c=>20+(62-c)*(Hh-50)/16;
  const tp=ez((p-1.1)/.8);
  const path='M'+ccc.map((c,i)=>`${X(i).toFixed(1)},${Y(c).toFixed(1)}`).join(' L');
  const trend=`<svg viewBox="0 0 ${W} ${Hh}" width="100%" style="display:block;margin-top:.3em"><path d="${path}" fill="none" stroke="#2d7049" stroke-width="4" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-tp}"/>${ccc.map((c,i)=>`<circle cx="${X(i)}" cy="${Y(c)}" r="${i===m?9:5}" fill="${i===m?'#e2b04a':'#034620'}" stroke="#034620" stroke-width="${i===m?3:0}" style="opacity:${ez((p-1.1-i*.12)/.2)}"/><text x="${X(i)}" y="${Hh-6}" text-anchor="middle" font-family="MS,MSX,Montserrat,sans-serif" font-weight="700" font-size="15" fill="${i===m?'#034620':'#3f5e4b'}">${M[i]}</text><text x="${X(i)}" y="${Y(c)-16}" text-anchor="middle" font-family="MS,MSX,Montserrat,sans-serif" font-weight="800" font-size="15" fill="#034620" style="opacity:${i===m?1:.55}">${Math.round(c)}</text>`).join('')}</svg>`;
  const wk=x=>Math.round(x/7);
  const flags=[
    [v.dd>30?'#a8452a':'#2d7049',`Customers take <b>${Math.round(v.dd)} days</b> (~${wk(v.dd)} weeks) to pay. ${m===5?'Call Bansal Mart and Rao Traders first.':'Above a 30-day target.'}`],
    ['#e2b04a',`Stock sits <b>${Math.round(v.id)} days</b>. Check slow-moving items before buying more.`],
    ['#2d7049',m>0?`Cash cycle ${ccc[m]<ccc[0]?'down':'up'} <b>${Math.abs(Math.round(ccc[0]-v.ccc))} days</b> since June.`:'June is the first month in this sample.']
  ];
  // what-if
  const tg=st.target==null?Math.round(b.dd):st.target, freed=(b.dd-tg)*b.s/30, ncc=b.id+tg-b.cd;
  const fill=((tg-20)/40*100).toFixed(1)+'%';
  const ageT=AGE.reduce((s,x)=>s+x[1],0), payT=PAY.reduce((s,x)=>s+x[1],0);
  return `<div class="wd">
  <div class="top"><div><div class="h title">Ronnie Traders · Working capital<span class="chip">SAMPLE DATA</span></div><div class="sub">Built by AI from 4 exports · ₹ in lakh · month-end balances</div></div></div>
  <div class="tabs" data-k="tabs">${M.map((x,i)=>`<button class="tab${i===m?' on':''}" data-k="tab-${i}" data-m="${i}">${x} 2026</button>`).join('')}</div>
  <div class="grid k4">
   ${kpi('kpi-dd','Debtor days',v.dd,'customers pay you',pr&&pr.dd,0,v.dd>30,true)}
   ${kpi('kpi-id','Inventory days',v.id,'stock sits on the shelf',pr&&pr.id,.15,false,true)}
   ${kpi('kpi-cd','Creditor days',v.cd,'you pay suppliers',pr&&pr.cd,.3,false,false)}
   ${kpi('kpi-cc','Cash cycle',v.ccc,`${Math.round(v.id)} + ${Math.round(v.dd)} − ${Math.round(v.cd)}`,pr&&pr.ccc,.45,true,true)}
  </div>
  <div class="grid k2">
   <div class="card${H('trend')}" data-k="trend" style="${show(1)}"><div class="lab">Cash cycle · 6 months (days)</div>${trend}</div>
   <div class="card${H('flags')}" data-k="flags" style="${show(1.3)}"><div class="lab">AI flags</div>${flags.map(f=>`<div class="flag"><span class="dot" style="background:${f[0]}"></span><span>${f[1]}</span></div>`).join('')}</div>
  </div>
  <div class="grid k2">
   <div class="card${H('ageing')}" data-k="ageing" style="${show(1.6)}"><div class="lab">Who owes you · ageing (30 Nov)</div><div class="big h">${L(ageT)}</div><div class="bar">${AGE.map(x=>`<div style="width:${x[1]/ageT*100}%;background:${x[2]}"></div>`).join('')}</div><div class="leg">${AGE.map(x=>`<span><i style="background:${x[2]}"></i>${x[0]} · ${L(x[1])}</span>`).join('')}</div></div>
   <div class="card${H('overdue')}" data-k="overdue" style="${show(1.8)}"><div class="lab" style="color:var(--loss)">Top overdue customers</div><table>${OVER.map(r=>`<tr data-k="ov-${r[0].split(' ')[0]}"><td>${r[0]}</td><td class="r">${L(r[1])}</td><td class="r" style="width:5.2em"><span class="pill" style="background:${r[2]>90?'#a8452a':r[2]>60?'#c9733f':'#e2b04a'};color:${r[2]>60?'#fff':'#034620'}">${r[2]} days</span></td></tr>`).join('')}</table></div>
  </div>
  <div class="grid k2">
   <div class="card${H('pay')}" data-k="pay" style="${show(2)}"><div class="lab">You owe suppliers · payment cycle</div><div class="big h">${L(payT)}</div>${PAY.map(x=>`<div class="prow"><span class="pl">${x[0]}</span><span class="pb" style="width:${x[1]/9*60}%"></span><b class="h">${L(x[1])}</b></div>`).join('')}</div>
   <div class="card${H('whatif')}" data-k="whatif" style="${show(2.2)}"><div class="lab">What if customers paid faster?</div><div class="sub" style="margin-top:.3em">Target debtor days: <b class="h" style="color:var(--g9);font-size:1.25em" data-k="tg">${tg}</b></div><input type="range" min="20" max="60" step="1" value="${tg}" style="--fill:${fill}" data-k="slider" aria-label="Target debtor days"><div style="display:flex;gap:1em;margin-top:.3em"><div><div class="big h" style="color:${freed>=0?'var(--g6)':'var(--loss)'}" data-k="freed">${L(Math.abs(freed))}</div><div class="sub">${freed>=0?'cash freed up':'more cash stuck'}</div></div><div><div class="big h">${Math.round(ncc)}<small style="font-size:.4em"> days</small></div><div class="sub">new cash cycle</div></div></div></div>
  </div>
  <div class="foot">Sample, illustrative data. Days = balance ÷ monthly flow × 30. Healthy ranges vary by industry. Not financial advice.</div>
 </div>`;
}
window.WCD={css,html,calc,M,DATA};
})();
