const items=[['a-confirm-signup','A · Clean card','Confirm sign up','leSalon code: 250055'],['b-confirm-signup','B · Teal header','Confirm sign up','leSalon code: 250055'],['a-reset-password','A · Clean card','Reset password','leSalon reset code: 250055'],['b-reset-password','B · Teal header','Reset password','leSalon reset code: 250055']]
const st={mode:'light',imgs:'on'};const m=document.getElementById('m');const cache={}
async function get(n){return cache[n]??=(await (await fetch('emails/'+n+'.html')).text()).replaceAll('{{ .Token }}','250055')}
function prep(h){
 if(st.mode==='dark')h=h.replace('@media (prefers-color-scheme: dark)','@media all').replace('<body class="page" style="margin:0;padding:0;background:#F2F6F7;">','<body class="page" style="margin:0;padding:0;background:#0E1719;">')
 if(st.imgs==='off')h=h.replace(/<img [^>]*src="[^"]*"/g,s=>s.replace(/src="[^"]*"/,''))
 return h}
async function draw(){m.innerHTML='';for(const [n,v,t,s] of items){
 const sec=document.createElement('section');sec.innerHTML='<h2>'+t+' <small>· '+v+'</small></h2><div class=row></div>';const row=sec.lastChild;const h=prep(await get(n))
 for(const [c,l] of [['m','Mobile 390'],['d','Desktop 680']]){const d=document.createElement('div');d.className='dev '+c+' '+st.mode
  d.innerHTML='<div class=bar><b></b><span>leSalon &lt;noreply@le-salon.tech&gt; · '+l+'</span></div><iframe title="'+n+' '+l+'"></iframe>';d.querySelector('b').textContent=s;d.querySelector('iframe').srcdoc=h;row.append(d)}
 m.append(sec)}}
for(const id of['mode','imgs'])document.getElementById(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;st[id==='mode'?'mode':'imgs']=b.dataset.v;document.querySelectorAll('#'+id+' button').forEach(x=>x.classList.toggle('on',x===b));draw()}
draw()
