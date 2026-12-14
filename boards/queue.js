const params = new URLSearchParams(location.search);
const lang = ['fr', 'ar'].includes(params.get('lang')) ? params.get('lang') : 'en';
const variant = 'b'; // approved visit timeline; A was removed
const root = document.documentElement;
root.lang = lang;
root.dir = lang === 'ar' ? 'rtl' : 'ltr';
root.dataset.theme = params.get('theme') === 'dark' ? 'dark' : 'light';
root.dataset.platform = params.get('platform') === 'android' ? 'android' : 'ios';
document.body.className = variant;
const paths={
  person: '<circle cx="12" cy="7.5" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  next: '<path d="m9 6 6 6-6 6"/>',
  scissors: '<circle cx="6" cy="6" r="3.4"/><circle cx="6" cy="18" r="3.4"/><path d="m8.5 8.5 12 12m-12-5 12-12"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4m-8 7h2m4 0h2m-8 3h2"/>',
  heart: '<path d="M12 21 4 13C-2 6 6-1 12 6c6-7 14 0 8 7Z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
}
const icon = key => `<svg class="${key}" viewBox="0 0 24 24" aria-hidden="true">${paths[key]}</svg>`;
paths.bell='<path d="M5 10a7 7 0 0 1 14 0c0 5 2 5 2 7H3c0-2 2-2 2-7M10 20a2.2 2.2 0 0 0 4 0"/>'
const t={
 en:{
 title:'My spot',join:'Get my spot',position:'Your position',live:'Live',service:'Haircut',total:'Total',pay:'Pay at the salon',count:'3 people waiting',review:'You’ll go after the clients already waiting. Track your position here.',
 steps:['Joined','Waiting','Called','In service','Finished'],second:'Almost there',first:'First in line',called:'It’s your turn',done:'Visit complete',closed:'Walk-ins unavailable',offline:'Reconnecting',left:'You gave up your spot',
 waitingHint:'Your position updates here. Wait for the barber to call you.',secondHint:'One person is ahead of you. Stay close to the salon.',firstHint:'You’re next. Wait for the barber to call you.',calledHint:'Let the barber know you’re here.',serviceHint:'Your visit has started.',doneHint:'Your visit is now complete.',offlineHint:'Showing your last known position. It may have changed.',closedHint:'This salon isn’t taking walk-ins right now.',leftHint:'Your spot has been released. You can get a new spot after those already waiting.',
 leave:'Give up my spot',question:'Give up your spot?',warn:'You’ll lose your spot at Salon Karim.',stay:'Keep my spot',bookings:'My bookings',view:'View my bookings',back:'Back',retry:'Retry',up:'Upcoming',past:'History',tabs:['Barbers','Bookings','Saved','Profile']
 },
 fr:{
 title:'Mon tour',join:'Prendre mon tour',position:'Votre position',live:'En direct',service:'Coupe homme',total:'Total',pay:'Paiement au salon',count:'3 personnes en attente',review:'Vous passerez après les clients déjà en attente. Suivez votre position en direct.',
 steps:['Inscription','En attente','Appel du barbier','En prestation','Terminé'],second:'Bientôt votre tour',first:'Vous passez ensuite',called:'C’est votre tour',done:'Visite terminée',closed:'Sans RDV indisponible',offline:'Reconnexion',left:'Vous avez annulé votre tour',
 waitingHint:'Votre position est mise à jour ici. Attendez l’appel du barbier.',secondHint:'Une personne vous précède. Restez près du salon.',firstHint:'Vous passez juste après. Attendez que le barbier vous appelle.',calledHint:'Signalez votre présence au barbier.',serviceHint:'Votre prestation a commencé.',doneHint:'Votre visite est terminée.',offlineHint:'Dernière position connue. Elle a peut-être changé.',closedHint:'Ce salon ne prend pas de clients sans rendez-vous pour le moment.',leftHint:'Votre place a été libérée. Vous pouvez reprendre un tour après les clients déjà en attente.',
 leave:'Annuler mon tour',question:'Annuler votre tour ?',warn:'Vous perdrez votre place chez Salon Karim.',stay:'Garder ma place',bookings:'Mes réservations',view:'Voir mes réservations',back:'Retour',retry:'Réessayer',up:'À venir',past:'Historique',tabs:['Barbiers','Réservations','Favoris','Profil']
 },
 ar:{
 title:'الطابور',join:'ادخل للطابور',position:'ترتيبك',live:'مباشر',service:'قصّ الشعر',total:'المجموع',pay:'الخلاص في الصالون',count:'3 أشخاص يستنّاو',review:'باش تدخل لآخر الطابور. ترتيبك يتبدّل مع تقدّم الطابور.',
 steps:['دخلت للطابور','في الانتظار','الحلاّق يناديك','الخدمة بدات','الزيارة وفات'],second:'قرّب دورك',first:'إنت الأوّل',called:'جا دورك',done:'الزيارة وفات',closed:'الطابور مسكّر',offline:'نعاودوا الاتصال',left:'خرجت من الطابور',
 waitingHint:'ترتيبك يتحدّث هنا. استنّى الحلاّق يناديك.',secondHint:'قدّامك شخص واحد. خليك قريب للصالون.',firstHint:'إنت الأوّل في الطابور. استنّى الحلاّق يناديك.',calledHint:'قول للحلاّق اللي إنت حاضر.',serviceHint:'الحلاّق بدا يخدم عليك.',doneHint:'زيارتك وفات.',offlineHint:'هذا آخر ترتيب نعرفوه. ينجم يكون تبدّل.',closedHint:'الصالون ما يقبلش حرفاء بلاش موعد توّة.',leftHint:'بلاصتك ولات فارغة. تنجم ترجع لآخر الطابور.',
 leave:'اخرج من الطابور',question:'تخرج من الطابور؟',warn:'باش تخسر بلاصتك في صالون كريم.',stay:'نبقى',bookings:'حجوزاتي',view:'شوف حجوزاتي',back:'رجوع',retry:'عاود جرّب',up:'الجاية',past:'السابقة',tabs:['الحلاقين','حجوزاتي','المفضلة','حسابي']
 }
}[lang]
const main=document.querySelector('main'),nav=document.querySelector('nav'),dialog=document.querySelector('dialog')
nav.innerHTML=t.tabs.map((label,i)=>`<div><i>${icon(['scissors','calendar','heart','person'][i])}</i>${label}</div>`).join('')
const stages=['join','waiting','second','first','called','service','done']
const initial=params.get('stage')
let stage=[...stages,'closed','offline'].includes(initial)?initial:'waiting'
let overview=false
const shop=`<div class="shop"><img alt="" src="../icons/salon-karim.svg"><span><strong>Salon Karim</strong><small>La Marsa</small></span></div>`
const receipt=`<div class="line receipt"><div><b>${t.service}</b><small>${t.pay}</small></div><b dir="ltr">${lang==='ar'?'15 د.ت':'15 DT'}</b></div>`
const btn=(go,label,style='primary')=>`<button class="${style}" data-go="${go}">${label}</button>`
function render(){
 const rank={waiting:4,second:2,first:1,offline:4}[stage]
 const step={called:2,service:3,done:4}[stage]??1
 const heading=stage==='service'?t.steps[3]:stage==='waiting'?t.position:t[stage]
 const live=['offline','done'].includes(stage)?'':`<span class="live ${stage==='offline'?'offline':''}">${stage==='offline'?t.offline:t.live}</span>`
 const number=rank?`<strong dir="ltr">#${rank}</strong>`:icon(({called:'bell',service:'scissors',done:'check'})[stage]||'clock').replace('class="','class="symbol ')
 const tracker=`<div class="track">${t.steps.map((label,i)=>`<div class="stepRow ${i<step?'past':i===step?'active':''}"><i>${i<step?icon('check'):''}</i>${label}</div>`).join('')}</div>`
 const info=`<div class="callout">${icon(stage==='called'?'bell':'clock')}<p>${t[stage+'Hint']}</p></div>`
 const canLeave=['waiting','second','first','called'].includes(stage)
 const back=`<button class="back" aria-label="${t.back}" data-go="overview">${icon('next')}</button>`
 const top=`<div class="top">${back}<h1>${t.title}</h1></div>`
 const footer=`<div class="footer">${stage==='offline'?btn('waiting',t.retry):btn('overview',t.view)}${canLeave?btn('leave',t.leave,'danger'):''}</div>`
 main.className=overview?'overview':''
 nav.hidden=!overview
 if(overview){
 const active=!['join','closed','left','done'].includes(stage)
 main.innerHTML=`<h1>${t.bookings}</h1><div class="toggle"><span>${t.up}</span><span>${t.past}</span></div>${active?`<button class="previewRow" data-go="detail"><span class="line"><strong>${rank?'#'+rank+' · ':''}${heading}</strong>${icon('next')}</span>${shop}</button>`:btn('join',t.join)}`
 }else if(stage==='join'){
 main.innerHTML=top+`<div class="joinShop">${shop}</div><div class="position">${icon('clock')}<h2>${t.count}</h2></div><p>${t.review}</p>${receipt}<div class="footer">${btn('waiting',t.join)}</div>`
 }else if(stage==='closed'||stage==='left'){
 main.innerHTML=top+shop+`<div class="empty"><div class="disc">${icon('clock')}</div><h2>${heading}</h2><p>${t[stage+'Hint']}</p></div><div class="footer">${stage==='closed'?btn('overview',t.view):btn('join',t.join)}</div>`
 }else{
 main.innerHTML=top+`<div class="line">${shop}${live}</div><div class="position" role="status">${number}<h2>${heading}</h2></div>`+info+tracker+receipt+footer
 }
 main.scrollTop=0
}
function go(next){
 if(next==='leave'){
  dialog.querySelector('h2').textContent=t.question
  dialog.querySelector('p').textContent=t.warn
  dialog.querySelector('[value=stay]').textContent=t.stay
  dialog.querySelector('[value=out]').textContent=t.leave
  dialog.returnValue=''
  dialog.showModal()
  return
 }
 overview=next==='overview'
 if(!overview&&next!=='detail')stage=next
 render()
}
main.onclick=e=>{const target=e.target.closest('[data-go]');if(target)go(target.dataset.go)}
dialog.onclose=()=>{if(dialog.returnValue==='out')go('left')}
window.addEventListener('message',e=>{
 if(e.origin!==location.origin||e.source!==parent||e.data!=='advance-queue'||dialog.open)return
 go(stages[(stages.indexOf(stage)+1)%stages.length])
})
render()
