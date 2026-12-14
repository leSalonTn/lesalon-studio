const params = new URLSearchParams(location.search)
const lang = ['fr', 'ar'].includes(params.get('lang')) ? params.get('lang') : 'en'
const root = document.documentElement
root.lang = lang
root.dir = lang === 'ar' ? 'rtl' : 'ltr'
root.dataset.theme = params.get('theme') === 'dark' ? 'dark' : 'light'
root.dataset.platform = params.get('platform') === 'android' ? 'android' : 'ios'
const stage = params.get('stage') || 'normal'
const $ = selector => document.querySelector(selector)
const paths = {
 share: '<path d="M12 15V3m0 0L8 7m4-4 4 4M5 12v8h14v-8"/>',
 calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4m-8 7h2m4 0h2m-8 3h2"/>',
 inbox: '<path d="M3 13l3-8h12l3 8v6H3zM3 13h5l1 3h6l1-3h5"/>',
 queue: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
 store: '<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 9M10 20v-5h4v5"/>',
 chev: '<path d="m9 6 6 6-6 6"/>',
}
const icon = (key, cls = '') => `<svg class="${cls || key}" viewBox="0 0 24 24" aria-hidden="true">${paths[key]}</svg>`

const L = (fr, en, ar) => ({fr, en, ar})[lang]
const t = {
  tabs: L(['Aujourd’hui','Demandes','Sans RDV','Salon'],['Today','Requests','Walk-ins','Salon'],['اليوم','الطلبات','بدون موعد','الصالون']),
  next:L('Prochain RDV','Next appointment','الموعد القادم'),
  later:L('Ensuite','Later today','بقية المواعيد'),
  choice:L('À vous de choisir qui passe ensuite.','You choose who goes next.','أنت تختار من يمرّ بعده.'),
  earnings:L('Gains','Earnings','المداخيل'),
  month:L('Ce mois','This month','هذا الشهر'),
  offline:L('Hors ligne · Dernière mise à jour à 10:05','Offline · Last updated at 10:05','غير متصل · آخر تحديث 10:05'),
  chair:L('Au fauteuil','In the chair','على الكرسي'),
  waiting:L('3 en attente','3 waiting','3 في الانتظار'),
  closed:L('Salon fermé aujourd’hui','Closed today','الصالون مغلق اليوم'),
  empty:L('Aucun client pour le moment','No clients yet','لا يوجد حرفاء حاليًا'),
}
root.classList.toggle('large',params.get('large')==='1')
const offline = stage==='offline'
if(['walkins','walkempty'].includes(stage)){
  params.set('mode','walkins')
  params.set('variant','a')
  params.set('stage',stage==='walkempty'?'empty':'normal')
  location.replace('BarberQueue.html?'+params)
}
const quiet = ['closed','empty'].includes(stage)
const walkIns = stage!=='appointments'
const money = n=>`<bdi>${n} ${L('DT','TND','د.ت')}</bdi>`
const haircut=L('Coupe','Haircut','قص الشعر'), beard=L('Barbe','Beard trim','تهذيب اللحية')
const visits = [
  ['10:30',L('Mehdi Ben Ali','Mehdi Ben Ali','مهدي بن علي'),haircut+' + '+beard,30,45],
  ['11:15',L('Sami Gharbi','Sami Gharbi','سامي الغربي'),haircut,20,30],
  ['11:15',L('Aziz Mansour','Aziz Mansour','عزيز منصور'),beard,10,15],
  ['14:30',L('Yassine Khelifi','Yassine Khelifi','ياسين الخليفي'),L('Dégradé','Fade','تدريج الشعر'),25,30],
  ['16:00',L('Nour Ben Salem','Nour Ben Salem','نور بن سالم'),haircut,20,30],
]
const soon = offline?'':L('Dans 20 min','In 20 min','بعد 20 دقيقة')
const duration = n=>n+' '+L('min','min','دق')
const query = new URLSearchParams({lang,...root.dataset,variant:'d',stage:offline?'offline':quiet?'empty':'normal'})
if(!walkIns) query.set('mode','appointments')
const inbox = `<a href="Requests.html?${query}">${icon('inbox')}${quiet?L('Aucune demande','No requests','لا طلبات'):L('5 demandes','5 requests','5 طلبات')}${icon('chev')}</a>`
const totals = `<section class="totals" aria-label="${t.earnings}">
  <div>${L('Gains du jour','Earned today','مداخيل اليوم')}<strong>${money(quiet?0:85)}</strong></div>
  <div>${t.month}<strong>${money('1 240')}</strong></div></section>`
const walk = !walkIns?'':`<section class="walk">
  <div class="pair"><b>${icon('queue')}${t.tabs[2]}</b><b>${t.waiting}</b></div>
  <div>${t.chair} · <b>${L('Amine Saïdi','Amine Saidi','أمين السعيدي')}</b></div>
  <small>${t.choice}</small></section>`
function hero([time,name,service,price,mins]){
  return `<section class="hero"><div class="pair"><b>${t.next}</b><b>${soon}</b></div>
    <strong><bdi>${time}</bdi> ${name}</strong>
    <div class="pair"><span>${service} · ${duration(mins)}</span><b>${money(price)}</b></div></section>`
}
function row([time,name,service,price,mins],i,rows){
  const same=rows[i-1]?.[0]===time
  return `<article class="${same?'same':''}" aria-label="${time} · ${name}">
    <div>${same?'':`<bdi>${time}</bdi>`}<small>${duration(mins)}</small></div>
    <div class="visit">
    <div class="pair"><b>${name}</b><b>${money(price)}</b></div>
    <small>${service}</small></div></article>`
}
const plan = `<h2>${t.later}</h2>${visits.slice(1).map(row).join('')}`
const rest = closed => `<section class="rest">${icon(closed?'store':'calendar')}
  <h2>${closed?t.closed:t.empty}</h2>
  <small>${closed?L('Vous êtes habituellement fermé le lundi.','You’re usually closed on Mondays.','الصالون مغلق أيام الاثنين حسب جدولك الأسبوعي.'):L('Les rendez-vous confirmés et les clients sans RDV apparaîtront ici.','Confirmed bookings and walk-ins will appear here.','ستظهر هنا المواعيد المؤكدة والحرفاء بدون موعد.')}</small>
  ${!closed?`<button id="shareInvite">${icon('share')}${invitation[lang].label}</button>`:`<button id="openHours">${icon('calendar')}${L('Ouvrir le salon','Open the salon','فتح الصالون')}</button>`}</section>`
$('main').innerHTML=`<header class="pair"><div><h1>${t.tabs[0]}</h1><small>${L('Lundi 14 décembre','Monday, 14 December','الاثنين 14 ديسمبر')}</small></div>${inbox}</header>
  ${offline?`<aside>${t.offline}</aside>`:''}
  ${quiet?rest(stage==='closed'):hero(visits[0])+walk+plan}
  ${totals}`
$('nav').innerHTML=t.tabs.map((label,i)=>!walkIns && i===2?'':`<div><i>${icon(['calendar','inbox','queue','store'][i])}</i>${label}</div>`).join('')
$('main').addEventListener('click',event=>{
  if(event.target.closest('#shareInvite')) previewInvitation(lang,'booking')
})
