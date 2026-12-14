const params = new URLSearchParams(location.search)
const lang = ['ar','fr'].includes(params.get('lang')) ? params.get('lang') : 'en'
const root = document.documentElement
root.lang = lang
root.dir = lang === 'ar' ? 'rtl' : 'ltr'
root.classList.toggle('dark',params.get('theme')==='dark')
document.body.classList.toggle('android',params.get('platform')==='android')
const [title,initialDate,cut,beard,services,choose,change,total,explain,send,sent,waiting,done,review,back,minutes] = {
 en:['Review your request','Monday, Dec 14','Haircut','Beard trim','Services','Choose a time','Change','Total','Your barber needs to accept your request before the appointment is confirmed.','Send request','Request sent','Waiting for the barber’s reply. Your appointment is still pending.','View my bookings','Review request','Back','30 min'],
 fr:['Votre demande','Lundi 14 décembre','Coupe homme','Barbe','Prestations','Choisir un horaire','Modifier','Total','Votre rendez-vous sera confirmé dès que le barbier acceptera votre demande.','Envoyer la demande','Demande envoyée','En attente de la réponse du barbier. Votre rendez-vous reste à confirmer.','Voir mes réservations','Vérifier la demande','Retour','30 min'],
 ar:['راجع طلبك','الاثنين 14 ديسمبر','قصّ الشعر','تهذيب اللحية','الخدمات','اختار الوقت','تغيير','المجموع','الموعد يتأكّد كي يقبل الحلاّق طلبك.','ابعث الطلب','تبعث الطلب','في انتظار ردّ الحلاّق. الموعد مازال ما تأكّدش.','شوف حجوزاتي','راجع الطلب','رجوع','30 دقيقة']
}[lang]
const paths = {
 back:'M15 4l-8 8 8 8', close:'M5 5l14 14M19 5L5 19',
 clock:'M12 2a10 10 0 1 0 .01 0M12 6v6l4 2',
 calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18',
 check:'M5 12l5 5L20 6', plane:'M3 10L21 3l-7 18-3-8-8-3ZM11 13L21 3'
}
const icon = key => `<svg class="${key}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[key]}"/></svg>`
const screenEl = document.querySelector('#screen')
const preview = params.get('state') === 'sent'
const replay = {en:'Replay',fr:'Rejouer',ar:'إعادة العرض'}[lang]
let time = preview ? '16:00' : '14:00'
let day = preview ? '2026-12-17' : '2026-12-14'
const formatDate = value => new Intl.DateTimeFormat(lang,{weekday:'long',month:'long',day:'numeric',timeZone:'UTC'}).format(new Date(value))
let date = preview ? formatDate(day) : initialDate
const shop = `<div class="shop"><img src="../icons/ciseaux.svg" alt=""><div><strong>Les Ciseaux d’Or</strong><small>Menzah 6</small></div></div>`
const price = '<b dir="ltr">15 DT</b>'
const action = (key,label) => `<button class="action" data-go="${key}">${label}</button>`
const edit = `<button class="link" data-go="salon">${change}</button>`
const service = `<div class="line"><div>${cut}<small>${minutes}</small></div>${price}</div>`
const sum = `<div class="line total"><b>${total}</b>${price}</div>`
function salon(){
 return `<div class="salon">${shop}<h2>${services}</h2><div>
 ${[cut,beard,cut+' + '+beard].map((item,i)=>`<div class="line service"><div class="row"><span class="check ${i?'':'selected'}">${i?'':icon('check')}</span>${item}</div><b dir="ltr">${[15,8,20][i]} DT</b></div>`).join('')}
 </div><h2>${choose}</h2><input class="day" type="date" value="${day}" aria-label="${change}" min="2026-12-14" max="2026-12-31"><div class="times" dir="ltr">
 ${Array.from({length:16},(_,i)=>{const slot=(10+Math.floor(i/2))+':'+(i%2?'30':'00');return `<button data-slot="${slot}" aria-pressed="${time===slot}" class="${time===slot?'selected':''}">${slot}</button>`}).join('')}
 </div>${action('review',review)}</div>`
}
function render(state){
 if(state==='salon'){screenEl.innerHTML=salon();return}
 const completed=state==='sent'
 const dismiss=`<button class="round" aria-label="${back}" data-go="salon">${icon('back')}</button>`
 const range=`<small dir="ltr">${time} – ${Number(time.slice(0,2))+(time.endsWith('30')?1:0)}${time.endsWith('00')?':30':':00'}</small>`
 const slot=`<div class="row">${icon('calendar')}<b>${date}</b></div>`
 const details=`<div class="ticket">${shop}<div class="perf"></div><div class="row">${icon('calendar')}${date}</div><div class="line"><b class="time" dir="ltr">${time}</b>${edit}</div></div><h2>${services}</h2>${service}${sum}`
 const content=completed ? `<button class="emblem" data-replay aria-label="${replay}"><span class="flight"><i></i><i></i><i></i>${icon('plane')}</span></button><h1>${sent}</h1><p role="status">${waiting}</p>${shop}<div class="receipt">${slot}<div class="line">${range}${price}</div></div>${action('bookings',done)}` :
 `${dismiss}<h1>${title}</h1>${details}<div class="info">${icon('clock')}${explain}</div>${action('sent',send)}`
 screenEl.innerHTML=`<main class="page ${completed?'sent':''}">${content}</main>`
}
screenEl.onchange=e=>{
 if(!e.target.matches('.day'))return
 if(!e.target.value || !e.target.validity.valid){ e.target.value=day; return }
 day=e.target.value
 date=formatDate(day)
}
screenEl.onclick=e=>{
 const button=e.target.closest('button')
 if(button?.hasAttribute('data-replay')) replayFlight()
 if(button?.dataset.slot){time=button.dataset.slot;render('salon')}
 if(button?.dataset.go==='bookings'){
  location.href='Visits.html?'+new URLSearchParams({variant:'c',lang,theme:params.get('theme')||'light',platform:params.get('platform')||'ios',day,time})
  return
 }
 if(button?.dataset.go)render(button.dataset.go)
}
function replayFlight(){
 screenEl.querySelector('.sent')?.getAnimations({subtree:true}).forEach(anim=>{
   anim.currentTime=0
   anim.play()
 })
}
render(preview?'sent':'review')
if(preview){
 const control=document.createElement('button')
 control.className='replay'
 control.textContent='↻ '+replay
 control.onclick=()=>screenEl.querySelector('.sent') ? replayFlight() : render('sent')
 screenEl.append(control)
}
