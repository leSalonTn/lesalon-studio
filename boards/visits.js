const params = new URLSearchParams(location.search);
const lang = ['fr', 'ar'].includes(params.get('lang')) ? params.get('lang') : 'en';
const variant = 'c'; // approved timeline; A and B were removed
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
const t={
 en:{title:'My bookings',tabs:['Barbers','Bookings','Saved','Profile'],up:'Upcoming',past:'History',next:'Next visit',later:'Later',details:'Booking details',back:'Back',services:'Services',total:'Total',cut:'Haircut',beard:'Beard trim',both:'Haircut + beard',min:'min',status:['Pending','Confirmed','Completed','Declined','Expired','Cancelled by you','Cancelled by salon','No-show'],cancel:'Cancel booking',withdraw:'Withdraw request',keep:'Keep it',withdrawYes:'Withdraw',yes:'Yes, cancel',question:'Cancel this booking?',withdrawQ:'Withdraw this request?',pending:'Waiting for the barber to accept. You can withdraw your request before the start time.',empty:'No upcoming bookings',historyEmpty:'No past visits',tip:'Choose a barber and a time to request an appointment.',historyTip:'Past appointments and closed requests will appear here.',find:'Find a barber',removed:'Moved to history',view:'View history'},
 fr:{title:'Mes réservations',tabs:['Barbiers','Réservations','Favoris','Profil'],up:'À venir',past:'Historique',next:'Prochain rendez-vous',later:'Ensuite',details:'Détails du rendez-vous',back:'Retour',services:'Prestations',total:'Total',cut:'Coupe homme',beard:'Barbe',both:'Coupe + barbe',min:'min',status:['En attente','Confirmé','Terminé','Refusé','Expiré','Annulé par vous','Annulé par le salon','Absent'],cancel:'Annuler le rendez-vous',withdraw:'Retirer la demande',keep:'Garder',withdrawYes:'Retirer',yes:'Oui, annuler',question:'Annuler ce rendez-vous ?',withdrawQ:'Retirer cette demande ?',pending:'En attente de la réponse du barbier. Vous pouvez retirer votre demande avant l’heure prévue.',empty:'Aucun rendez-vous à venir',historyEmpty:'Aucun rendez-vous passé',tip:'Choisissez un barbier et un horaire pour faire une demande.',historyTip:'Vos anciens rendez-vous et demandes apparaîtront ici.',find:'Trouver un barbier',removed:'Déplacé dans l’historique',view:'Voir l’historique'},
 ar:{title:'حجوزاتي',tabs:['الحلاقين','حجوزاتي','المفضلة','حسابي'],up:'الجاية',past:'السابقة',next:'الموعد الجاي',later:'من بعد',details:'تفاصيل الموعد',back:'رجوع',services:'الخدمات',total:'المجموع',cut:'قصّ الشعر',beard:'تهذيب اللحية',both:'شعر ولحية',min:'دق',status:['في الانتظار','مؤكّد','مكتمل','مرفوض','انتهت المهلة','لغيت الموعد','الصالون لغى الموعد','غياب'],cancel:'إلغاء الموعد',withdraw:'اسحب الطلب',keep:'خلّيه',withdrawYes:'اسحب الطلب',yes:'نعم، ألغِ',question:'تلغي الموعد؟',withdrawQ:'تسحب الطلب؟',pending:'نستناو في ردّ الحلاّق. تنجم تسحب الطلب قبل وقت الموعد.',empty:'ما عندكش مواعيد جاية',historyEmpty:'ما عندكش مواعيد سابقة',tip:'اختار حلاّق ووقت يناسبك وابعث طلبك.',historyTip:'هنا تلقى مواعيدك وطلباتك السابقة.',find:'لوّج على حلاّق',removed:'تنقل للحجوزات السابقة',view:'شوف السابقة'}
}[lang]
const scenario=params.get('scenario')
const salons=[["Les Ciseaux d’Or",'Menzah 6','ciseaux'],['Salon Karim','La Marsa','salon-karim'],['Chez Hédi','Lac 2','chez-hedi']]
const services=[[t.cut,30,15],[t.beard,15,8],[t.both,45,20]]
const rows=[
 [0,14,'09:30',0,0],[1,14,'12:00',2,1],[2,17,'16:00',1,1],
 [1,10,'11:00',0,2],[0,10,'09:00',2,3],[2,7,'10:30',1,4],
 [0,5,'16:00',0,5],[1,4,'11:00',2,6],[2,2,'10:00',0,7]
]
const requestedDay=params.get('day'), requestedTime=params.get('time')
if(/^2026-12-(1[4-9]|2[0-9]|3[01])$/.test(requestedDay) && /^(1[0-7]):(00|30)$/.test(requestedTime)){
 rows[0]=[0,Number(requestedDay.slice(-2)),requestedTime,0,0]
 rows.sort((a,b)=>Number(a[4]>=2)-Number(b[4]>=2)||(a[4]>=2?-1:1)*(a[1]-b[1]||a[2].localeCompare(b[2])))
}
const visits=scenario==='empty'?[]:rows.map(([shop,day,time,service,state],id)=>{
 const [name,city,art]=salons[shop], [item,duration,price]=services[service]
 const date=new Date(Date.UTC(2026,11,day))
 const fmt=options=>new Intl.DateTimeFormat(lang==='ar'?'ar-TN-u-nu-latn':lang,{timeZone:'UTC',...options}).format(date)
 const [h,m]=time.split(':').map(Number)
 const clock=n=>[Math.floor(n/60),n%60].map(x=>String(x).padStart(2,'0')).join(':')
 return {id,name,city,art,item,duration,price,state,time,day,month:fmt({month:'short'}),date:fmt({weekday:'short',day:'numeric',month:'short'}),end:clock(h*60+m+duration)}
})
const main=document.querySelector('main'),nav=document.querySelector('nav'),dialog=document.querySelector('dialog')
nav.innerHTML=t.tabs.map((label,i)=>`<div><i>${icon(['scissors','calendar','heart','person'][i])}</i>${label}</div>`).join('')
let historyTab=scenario==='history', selected=null
const logo=v=>`<img alt="" src="../icons/${v.art}.svg">`
const badge=v=>`<span class="badge s${v.state}">${v.state<2?icon(v.state?'check':'clock'):''}${t.status[v.state]}</span>`
const price=v=>`<b dir="ltr">${v.price} DT</b>`
const summary=v=>`<span class="shop">${logo(v)}<span><strong>${v.name}</strong><small>${v.item} · ${v.duration} ${t.min}</small></span></span>`
function card(v,index,items){
 const same=items[index-1]?.date===v.date
 return `<button class="visit${same?' continuation':''}" data-id="${v.id}">${same?'<span class="rail"></span>':`<span class="stamp"><b>${v.day}</b>${v.month}</span>`}<span class="entry"><span class="line"><strong dir="ltr">${v.time}</strong>${badge(v)}</span>${summary(v)}</span></button>`
}
function list(notice=false){
 selected=null
 nav.hidden=false
 main.className=''
 const items=visits.filter(v=>historyTab?v.state>=2:v.state<2)
 const toggle=`<div class="toggle"><button data-tab="up" aria-pressed="${!historyTab}">${t.up}</button><button data-tab="past" aria-pressed="${historyTab}">${t.past}</button></div>`
 const empty=`<div class="empty"><div class="disc">${icon('calendar')}</div><h2>${historyTab?t.historyEmpty:t.empty}</h2><p>${historyTab?t.historyTip:t.tip}</p>${historyTab?'':`<button class="primary" data-find>${t.find}</button>`}</div>`
 main.innerHTML=`<h1>${t.title}</h1>${toggle}${notice?`<div class="notice" role="status">${t.removed}<button data-tab="past">${t.view}</button></div>`:''}${items.length?items.map((v,i)=>card(v,i,items)).join(''):empty}`
 main.scrollTop=0
}
function details(v){
 selected=v
 nav.hidden=true
 main.className='details'
 const info=v.state===0?t.pending:''
 main.innerHTML=`<button class="back" data-back aria-label="${t.back}">${icon('next')}</button><h1>${t.details}</h1>
 <section>${badge(v)}<div class="shop">${logo(v)}<div><strong>${v.name}</strong><small>${v.city}</small></div></div>
 <div class="perf"></div><b>${v.date}</b><strong class="hours" dir="ltr">${v.time} – ${v.end}</strong></section>
 <h2>${t.services}</h2><div class="line"><span>${v.item}<small>${v.duration} ${t.min}</small></span>${price(v)}</div>
 <div class="line total"><b>${t.total}</b>${price(v)}</div>
 ${info?`<div class="policy">${icon('clock')}<span>${info}</span></div>`:''}
 ${v.state<2?`<button class="danger" data-cancel>${v.state?t.cancel:t.withdraw}</button>`:''}`
 main.scrollTop=0
}
main.onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.id!==undefined)details(visits.find(v=>v.id===Number(b.dataset.id)))
 if(b.hasAttribute('data-back'))list()
 if(b.dataset.tab){historyTab=b.dataset.tab==='past';list()}
 if(b.hasAttribute('data-find')){
  nav.hidden=true
  main.className='details'
  main.innerHTML=`<button class="back" data-back aria-label="${t.back}">${icon('next')}</button><h1>${t.find}</h1>`+salons.map(([name,city,art])=>`<div class="shop">${logo({art})}<span><strong>${name}</strong><small>${city}</small></span></div>`).join('')
}
 if(b.hasAttribute('data-cancel')){
  dialog.querySelector('h2').textContent=selected.state?t.question:t.withdrawQ
  dialog.querySelector('p').textContent=[selected.name,selected.date,selected.time].join(' · ')
  dialog.querySelector('[value=keep]').textContent=t.keep
  dialog.querySelector('[value=out]').textContent=selected.state?t.yes:t.withdrawYes
  dialog.returnValue=''
  dialog.showModal()
 }
}
dialog.onclose=()=>{
 if(dialog.returnValue!=='out')return
 selected.state=5
 list(true)
}
list()
