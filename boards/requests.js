const params = new URLSearchParams(location.search)
const lang = ['fr', 'ar'].includes(params.get('lang')) ? params.get('lang') : 'en'
const variant = 'd' // approved design; A, B and C were removed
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
 check: '<path d="m5 12 4 4L19 6"/>',
 inbox: '<path d="M3 13l3-8h12l3 8v6H3zM3 13h5l1 3h6l1-3h5"/>',
 queue: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
 store: '<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 9M10 20v-5h4v5"/>',
 chev: '<path d="m9 6 6 6-6 6"/>',
 x: '<path d="M6 6l12 12M18 6 6 18"/>',
 info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8.5v.01"/>',
}
const icon = (key, cls = '') => `<svg class="${cls || key}" viewBox="0 0 24 24" aria-hidden="true">${paths[key]}</svg>`

const L = (fr, en, ar) => ({fr, en, ar})[lang]
const t = {
  tabs: L(['Aujourd’hui','Demandes','Sans RDV','Salon'],['Today','Requests','Walk-ins','Salon'],['اليوم','الطلبات','بدون موعد','الصالون']),
  days: L(['Aujourd’hui','Demain'],['Today','Tomorrow'],['اليوم','غدًا']),
  pending: L('en attente','pending','قيد الانتظار'),
  accept: L('Accepter','Accept','قبول'), decline: L('Refuser','Decline','رفض'),
  accepted: L('Rendez-vous confirmé','Booking confirmed','تم تأكيد الموعد'),
  declined: L('Demande refusée','Request declined','تم رفض الطلب'),
  cancel: L('Retour','Back','رجوع'), close: L('Fermer','Close','إغلاق'),
  conflict: L('Créneau déjà pris','Overlapping booking','تداخل في المواعيد'),
  already: L('Déjà confirmé','Confirmed','موعد مؤكّد'),
  anyway: L('Accepter quand même','Accept anyway','قبول رغم التداخل'),
  keep: L('Les deux rendez-vous seront maintenus.','Both appointments will be kept.','سيبقى الموعدان مؤكدين.'),
  declineTitle: L('Refuser la demande ?','Decline this request?','رفض الطلب؟'),
  notify: L('Le client sera prévenu de votre refus.','The client will be notified.','سيتم إعلام الحريف بالرفض.'),
  detail: L('Détail de la demande','Request details','تفاصيل الطلب'),
  total: L('Total','Total','المجموع'),
  free: L('Aucun rendez-vous à cette heure.','No bookings at this time.','لا يوجد موعد في هذا الوقت.'),
  empty: L('Aucune demande en attente','No pending requests','لا توجد طلبات معلّقة'),
  hint: L('Les prochaines demandes de rendez-vous apparaîtront ici.','New appointment requests will appear here.','ستظهر طلبات المواعيد الجديدة هنا.'),
  offline: L('Hors ligne','Offline','غير متصل'),
  reconnect: L('Reconnectez-vous pour répondre aux demandes.','Reconnect to respond to requests.','اتصل بالإنترنت للرد على الطلبات.'),
  retry: L('Réessayer','Retry','إعادة المحاولة'),
  expired: L('L’heure du rendez-vous est passée. Demande expirée.','The start time has passed. This request expired.','انتهت صلاحية الطلب لأن وقت الموعد قد مرّ.'),
  cancelled: L('Le client a retiré sa demande.','The client withdrew this request.','سحب الحريف طلبه.'),
}
const services = [
  [L('Coupe','Haircut','قص الشعر'),30,20],
  [L('Barbe','Beard trim','تهذيب اللحية'),15,10],
  [L('Dégradé','Fade','تدريج الشعر'),30,25],
  [L('Soin du visage','Facial','عناية بالوجه'),30,30],
]
const requests = [
  [0,600,L('Mehdi Ben Ali','Mehdi Ben Ali','مهدي بن علي'),[0,1],L('Un dégradé léger sur les côtés, merci.','A low fade on the sides, please.','تدريج خفيف على الجوانب، شكرًا.')],
  [0,600,L('Yassine Khelifi','Yassine Khelifi','ياسين الخليفي'),[0]],
  [0,660,L('Youssef Trabelsi','Youssef Trabelsi','يوسف الطرابلسي'),[2]],
  [0,675,L('Nour Ben Salem','Nour Ben Salem','نور بن سالم'),[0,3]],
  [1,540,L('Aziz Mansour','Aziz Mansour','عزيز منصور'),[1]],
].map(([day,start,name,items,note],id)=>{
  const list=items.map(i=>services[i])
  const duration=list.reduce((sum,item)=>sum+item[1],0)
  return {id,day,start,end:start+duration,name,list,note,duration,price:list.reduce((sum,item)=>sum+item[2],0)}
})
const accepted=[{day:0,start:585,end:615,name:L('Sami Gharbi','Sami Gharbi','سامي الغربي')}]
let pending=stage==='empty'?[]:requests.slice()
let offline=stage==='offline'
let stale=['expired','cancelled'].includes(stage)?stage:null
let current=0
const sheet=$('dialog')
const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')
const range=r=>`<bdi dir="ltr">${clock(r.start)} – ${clock(r.end)}</bdi>`
const minutes=n=>`${n} ${L('min','min','دق')}`
const money=n=>`${n} ${L('DT','TND','د.ت')}`
const overlaps=r=>accepted.filter(b=>b.day===r.day && b.start<r.end && b.end>r.start)
const shortName=r=>r.name.split(' ')[0]
const action=(type,r,title,cls='',symbol='')=>`<button class="${cls}" data-action="${type}" data-id="${r.id}">${symbol?icon(symbol):''}${title}</button>`
const actions=r=>`<div class="actions">${action('decline',r,t.decline,'decline','x')}${action('accept',r,t.accept,'primary','check')}</div>`
function warning(r,full=false){
  const conflicts=overlaps(r)
  if(!conflicts.length)return ''
  const text=conflicts.map(b=>`<div class="warn">${icon('info')}<span>${full?b.name:shortName(b)} · ${range(b)}</span></div>`).join('')
  return `<div class="alert" aria-label="${t.conflict}">${full?`<strong>${t.already}</strong>`:''}${text}</div>`
}
const desc=r=>r.list.map(i=>i[0]).join(' + ')
function summary(r){
  return `<div class="summary"><small>${t.days[r.day]}</small><strong>${range(r)}</strong></div>`
}
function details(r){
  return `<div class="details"><h2>${r.name}</h2>
    <div class="services">${r.list.map(([name,d,p])=>`<div class="inline service"><span>${name} · ${minutes(d)}</span><span>${money(p)}</span></div>`).join('')}</div>
    <div class="inline total">${t.total} · ${minutes(r.duration)}<strong>${money(r.price)}</strong></div>
    ${r.note?`<div class="note">« ${r.note} »</div>`:''}</div>`
}
function timeline(r,i=0,group=[]){
  const same=i>0&&group[i-1].start===r.start
  const conflict=overlaps(r).length>0
  const extra=r.note||r.list.length>1||conflict
  const label=r.note?L('Note','Note','ملاحظة'):L('Détails','Details','التفاصيل')
  const tag=extra?'button':'div'
  return `<article class="timeline${same?' same':''}">
    <${tag} class="row"${extra?` data-action="details" data-id="${r.id}"`:''}>
      <span class="time">${same?'':`<bdi>${clock(r.start)}</bdi>`}<small>${minutes(r.duration)}</small></span>
      <strong>${r.name}</strong>
      ${extra?`<span class="more">${label}</span>`:''}
      <small>${desc(r)}</small><span class="end">${money(r.price)}</span>
      ${conflict?`<span class="warn">${icon('info')}${t.conflict}</span>`:''}
    </${tag}>
    <div class="actions">${action('decline',r,t.decline,'decline')}${action('accept',r,t.accept,'primary')}</div>
  </article>`
}
function plan(r){
  const others=overlaps(r)
  const start=Math.min(r.start,...others.map(b=>b.start))-15
  const end=Math.max(r.end,...others.map(b=>b.end))+15
  function bar(b){
    const left=100*(b.start-start)/(end-start), width=100*(b.end-b.start)/(end-start)
    return `<div class="track"><span class="block ${r===b?'':'booked'}" style="left:${left}%;width:${width}%">${shortName(b)}</span></div>`
  }
  return `<div class="plan" dir="ltr"><div class="axis"><span>${clock(start)}</span><span>${clock(end)}</span></div>
    ${bar(r)}${others.map(bar).join('')}</div>`
}
function render(){
  const count=pending.length
  $('header').innerHTML=`<h1>${t.tabs[1]}</h1><span>${offline?t.offline:count+' '+t.pending}</span>`
  $('nav').innerHTML=t.tabs.map((label,i)=>params.get('mode')==='appointments' && i===2?'':`<div><i>${icon(['calendar','inbox','queue','store'][i])}</i>${label}</div>`).join('')
  const inbox=$('#inbox')
  if(offline||!count){
    inbox.innerHTML=`<div class="empty">${icon(offline?'info':'check')}<h2>${offline?t.offline:t.empty}</h2><p>${offline?t.reconnect:t.hint}</p>
      ${offline?action('retry',{},t.retry,'primary'):action('invite',{},invitation[lang].label,'primary','share')}</div>`
  }else{
    inbox.innerHTML=t.days.map((label,i)=>{
      const group=pending.filter(r=>r.day===i)
      return group.length?`<h3>${label}</h3>${group.map((r,i)=>timeline(r,i,group)).join('')}`:''
    }).join('')
  }
}
function showSheet(type,r){
  if(!sheet.open)sheet.dataset.origin=type
  const detail=type==='details',conflict=type==='accept'
  const title=detail?t.detail:conflict?t.conflict:t.declineTitle
  const body=detail?details(r)+warning(r,true)+actions(r):
    `<h2>${r.name}</h2>${conflict?warning(r,true)+plan(r):''}
    <p class="prompt">${conflict?t.keep:t.notify}</p><div class="actions">
    ${action('back',r,t.cancel,'neutral')}${action(conflict?'confirm':'reject',r,conflict?t.anyway:t.decline,conflict?'primary long':'decline confirm')}</div>`
  sheet.innerHTML=`<div class="inline"><h2 id="sheetTitle">${title}</h2><button class="close" aria-label="${t.close}" data-action="close">${icon('x')}</button></div>${summary(r)}${body}`
  if(!sheet.open)sheet.showModal()
  sheet.querySelector('.close').focus()
}
let timer
function finish(r,result){
  const index=pending.indexOf(r)
  if(index<0)return
  pending.splice(index,1)
  if(result==='accepted')accepted.push(r)
  if(stale)stale=null
  current=(pending[index]||pending[0])?.id
  sheet.close()
  render()
  const toast=$('#toast')
  toast.textContent=shortName(r)+' · '+t[result]
  toast.hidden=false
  clearTimeout(timer)
  timer=setTimeout(()=>toast.hidden=true,2600)
}
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-action]')
  if(!button)return
  const type=button.dataset.action
  if(type==='invite'){previewInvitation(lang,'booking');return}
  if(type==='retry'){offline=false;render();return}
  if(type==='close'){sheet.close();return}
  const r=pending.find(item=>item.id===Number(button.dataset.id))
  if(!r)return
  if(type==='back'){if(sheet.dataset.origin==='details')showSheet('details',r);else sheet.close();return}
  if(type==='details'){showSheet(type,r);return}
  if(stale&&type!=='decline'){finish(r,stale);return}
  if(type==='accept'&&!overlaps(r).length){finish(r,'accepted');return}
  if(type==='confirm'||type==='reject'){finish(r,type==='confirm'?'accepted':'declined');return}
  showSheet(type,r)
})
sheet.addEventListener('click',e=>{if(e.target===sheet&&e.clientY<sheet.getBoundingClientRect().top)sheet.close()})
render()
