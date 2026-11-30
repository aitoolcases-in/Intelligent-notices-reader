import pathlib
js=pathlib.Path('wcdash.js').read_text()
page=f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Working Capital Dashboard</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=Source+Serif+4:wght@400;600&display=swap" rel="stylesheet">
<style>html,body{{margin:0;background:#f7f5ef}} #app{{max-width:1080px;margin:0 auto;padding:24px 16px 40px;--wd-fs:16px}} @media(max-width:600px){{#app{{--wd-fs:15px;padding:16px}}}}</style>
<script>{js}</script>
</head><body><div id="app"></div>
<script>
const st={{m:5,from:5,t:1,target:null,p:0,hl:null}};
const app=document.getElementById('app');
const s=document.createElement('style');s.textContent=WCD.css;document.head.appendChild(s);
function draw(){{app.innerHTML=WCD.html(st);}}
function tween(key,dur,done){{const t0=performance.now();(function f(n){{st[key]=Math.min(1,(n-t0)/dur)*(key==='p'?3:1);draw();if((n-t0)<dur)requestAnimationFrame(f);else if(done)done();}})(t0);}}
app.addEventListener('click',e=>{{const b=e.target.closest('[data-m]');if(!b)return;const m=+b.dataset.m;if(m===st.m)return;st.from=st.m;st.m=m;st.target=null;st.t=0;tween('t',500);}});
app.addEventListener('input',e=>{{if(e.target.type!=='range')return;st.target=+e.target.value;
  const tmp=document.createElement('div');tmp.innerHTML=WCD.html(st);
  const card=app.querySelector('[data-k=whatif]'),fresh=tmp.querySelector('[data-k=whatif]');
  [...card.children].forEach((c,i)=>{{if(c.tagName!=='INPUT')c.replaceWith(fresh.children[i].cloneNode(true));}});
  e.target.style.setProperty('--fill',fresh.querySelector('input').style.getPropertyValue('--fill'));}});
draw();tween('p',1400);
</script></body></html>'''
pathlib.Path('Working_Capital_Dashboard_sample.html').write_text(page)
