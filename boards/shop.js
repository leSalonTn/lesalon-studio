// Salon tab prototype · Salon Karim sample data (dev). Nothing is saved.
const params = new URLSearchParams(location.search)
const lang = ['fr', 'ar'].includes(params.get('lang')) ? params.get('lang') : 'en'
const root = document.documentElement
root.lang = lang
root.dir = lang === 'ar' ? 'rtl' : 'ltr'
root.dataset.theme = params.get('theme') === 'dark' ? 'dark' : 'light'
root.dataset.platform = params.get('platform') === 'android' ? 'android' : 'ios'
root.classList.toggle('large', params.get('large') === '1')
const variant = 'a'
const stageParam = ['appointments', 'walkins'].includes(params.get('stage')) ? params.get('stage') : 'both'
const $ = s => document.querySelector(s)
const L = (fr, en, ar) => ({fr, en, ar})[lang]
const esc = v => String(v).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c])
const paths = {
 calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4m-8 7h2m4 0h2m-8 3h2"/>',
 inbox: '<path d="M3 13l3-8h12l3 8v6H3zM3 13h5l1 3h6l1-3h5"/>',
 queue: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
 store: '<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 9M10 20v-5h4v5"/>',
 chev: '<path d="m9 6 6 6-6 6"/>',
 bk: '<path d="m9 6 6 6-6 6"/>',
 plus: '<path d="M12 5v14M5 12h14"/>',
 person: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>',
 share: '<path d="M12 15V3m0 0L8 7m4-4 4 4M5 12v8h14v-8"/>',
 qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 17h4v4h-4"/>',
 clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 block: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4m-6 5 4 4m0-4-4 4"/>',
 x: '<path d="m6 6 12 12M6 18 18 6"/>',
}
const icon = (k, cls) => `<svg class="${cls || k}" viewBox="0 0 24 24" aria-hidden="true">${paths[k]}</svg>`
const nb = '&nbsp;'
const money = n => `<bdi>${String(n).replace('.', lang === 'en' ? '.' : ',')}${nb}${L('DT','DT','د.ت')}</bdi>`
const mins = n => `${n} ${L('min','min','دق')}`
const ltr = v => `<bdi dir="ltr">${v}</bdi>`

const t = {
 tabs: L(['Aujourd’hui','Demandes','Sans RDV','Salon'],['Today','Requests','Walk-ins','Salon'],['اليوم','الطلبات','بدون موعد','الصالون']),
 hoursH: L('Horaires','Hours','أوقات العمل'),
 weekRow: L('Horaires de la semaine','Weekly hours','أوقات الأسبوع'),
 closeRow: L('Fermer un jour ou bloquer des heures','Close a day or block hours','إغلاق يوم أو إيقاف بعض الساعات'),
 proposal: L('Proposition','Proposal','اقتراح'),
 appUpdate: L('Nouveau module','Needs app update','يحتاج تحديث التطبيق'),
 services: L('Services','Services','الخدمات'),
 offerH: L('Ce que vous proposez','What you offer','ما تقدّمه'),
 appt: L('Rendez-vous','Appointments','المواعيد'),
 apptSub: L('Les clients demandent un créneau','Clients request a time slot','يطلب الحرفاء موعدًا'),
 walk: L('Sans RDV','Walk-ins','بدون موعد'),
 walkSub: L('Les clients prennent leur tour à distance','Clients get their spot remotely','يأخذ الحرفاء دورهم عن بُعد'),
 keepOne: L('Gardez au moins un des deux.','Keep at least one on.','أبقِ أحدهما على الأقل مفعّلًا.'),
 step: L('Pas des créneaux','Time slot step','الفاصل بين المواعيد'),
 window: L('Réservation jusqu’à','Bookable up to','الحجز حتى'),
 shareH: L('Partager mon salon','Share my salon','مشاركة صالوني'),
 share: L('Partager','Share','مشاركة'),
 link: L('Lien','Link','الرابط'),
 codeWord: L('Code','Code','الرمز'),
 copy: L('Copier le code','Copy code','نسخ الرمز'),
 copied: L('Code copié','Code copied','تم نسخ الرمز'),
 linkNote: L('Le lien ouvre le site leSalon pour l’instant.','The link opens the leSalon website for now.','الرابط يفتح موقع leSalon حاليًا.'),
 client: L('Passer en mode client','Switch to client mode','التبديل إلى وضع الحريف'),
 clientToast: L('Mode client (aperçu)','Client mode (preview)','وضع الحريف (معاينة)'),
 clientNote: L('Compte et déconnexion : dans Profil, en mode client.','Account and sign-out: in Profile, client mode.','الحساب وتسجيل الخروج: في الملف الشخصي، بوضع الحريف.'),
 todo: L('Ajoutez l’adresse et le téléphone pour que les clients vous trouvent.','Add the address and phone so clients can find you.','أضف العنوان والهاتف حتى يجدك الحرفاء.'),
 complete: L('Compléter','Complete','إكمال'),
 addAddr: L('Ajouter l’adresse','Add address','إضافة العنوان'),
 addPhone: L('Ajouter un numéro','Add a number','إضافة رقم'),
 edit: L('Modifier','Edit','تعديل'),
 tileClose: L('Fermer / bloquer','Close / block','إغلاق / إيقاف'),
 tileCloseSub: L('Un jour, quelques heures','A day, a few hours','يوم أو بعض الساعات'),
 offerRow: L('Réservations et Sans RDV','Appointments and walk-ins','المواعيد وبدون موعد'),
 addSvc: L('+ Ajouter un service','+ Add a service','+ إضافة خدمة'),
 preview: L('Aperçu client','Client preview','معاينة الحريف'),
 info: L('Infos','Info','معلومات'),
 settings: L('Réglages','Settings','الإعدادات'),
 closeDay: L('Fermer un jour…','Close a day…','إغلاق يوم…'),
 closedWord: L('Fermé','Closed','مغلق'),
 upcoming: L('Fermetures à venir','Upcoming closures','إغلاقات قادمة'),
 remove: L('Retirer','Remove','إزالة'),
 back: L('Retour','Back','رجوع'),
 closeX: L('Fermer','Close','إغلاق'),
 cancel: L('Annuler','Cancel','إلغاء'),
 save: L('Enregistrer','Save','حفظ'),
 saved: L('Enregistré','Saved','تم الحفظ'),
 addSvcA: L('Ajouter un service','Add a service','إضافة خدمة'),
}
const shortDays = L(['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'],['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],['الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت','الأحد'])
const days = L(['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'],['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],['الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت','الأحد'])
const cats = {
 coiffure: L('Coiffure','Haircut','حلاقة'), barbe: L('Barbe','Beard','لحية'), coloration: L('Coloration','Coloring','صبغة'),
 soin: L('Soin du visage','Facial','عناية بالوجه'), lavage: L('Lavage','Hair wash','غسل'), enfant: L('Enfant','Kids','أطفال'),
}

// ---------- state ----------
const state = {
 appt: stageParam !== 'walkins', walk: stageParam !== 'appointments', step: 15, win: 30,
 name: 'Salon Karim', city: 'La Marsa', addr: '', phone: '', desc: '',
 code: '494 605', link: 'lesalon-tn.duckdns.org',
}
const std = ['09:00','20:00']
let hours = [std,std,std,std,std,std,null].map(r => r && [...r])
let services = [
 {id:1, name:L('Coupe homme','Men’s haircut','قص شعر رجالي'), cat:'coiffure', dur:30, price:15, on:true},
 {id:2, name:L('Barbe','Beard','لحية'), cat:'barbe', dur:15, price:8, on:true},
 {id:3, name:L('Coupe + barbe','Haircut + beard','قص + لحية'), cat:'coiffure', dur:45, price:20, on:true},
]
let nextId = 4
let closures = []
let page = null
const activeCount = () => services.filter(s => s.on).length
const period = r => r ? ltr(r[2] ? `${r[0]} – ${r[2]} · ${r[3]} – ${r[1]}` : `${r[0]} – ${r[1]}`) : t.closedWord
const sameWeek = () => hours.slice(0,6).every(r => r && String(r) === String(hours[0])) && !hours[6]
const hoursSummary = () => sameWeek() ? `${L('Lun–Sam','Mon–Sat','الاثنين – السبت')} ${period(hours[0])}` : L('Horaires personnalisés','Custom hours','أوقات مخصصة')
const todayDate = new Date(2026, 11, 14)
const sameDay = (a, b) => a.getFullYear()===b.getFullYear() && a.getMonth()===b.getMonth() && a.getDate()===b.getDate()
const todayClosed = () => !hours[0] || closures.some(c => c.whole && sameDay(c.date, todayDate))
const openToday = () => todayClosed() ? L('Fermé aujourd’hui','Closed today','مغلق اليوم') : `${L('Ouvert aujourd’hui','Open today','مفتوح اليوم')} · ${period(hours[0])}`
const openShort = () => todayClosed() ? L('Fermé aujourd’hui','Closed today','مغلق اليوم') : `${L('Ouvert','Open','مفتوح')} · ${period(hours[0])}`
const activeCountText = () => { const n = activeCount(); return n === 0 ? L('Aucun actif','None active','لا خدمة مفعّلة') : L(`${n} actif${n>1?'s':''}`, `${n} active`, `${n} مفعّلة`) }
const loc = lang === 'ar' ? 'ar-TN-u-nu-latn' : lang
const fmtDate = (d, long) => { const v = d.toLocaleDateString(loc, {weekday: long ? "long" : "short", day: "numeric", month: long ? "long" : "short"}); return lang === "ar" ? v : v.charAt(0).toUpperCase() + v.slice(1) }
const winLabel = n => L(`${n} jours`, `${n} days`, n < 11 ? `${n} أيام` : `${n} يومًا`)

// ---------- pieces ----------
const sw = (attr, on, label) => `<label class="sw"><input type="checkbox" role="switch" ${attr} ${on?'checked':''} aria-label="${esc(label)}"><i></i></label>`
const codeHtml = `<bdi dir="ltr">${state.code.replace(" ", nb)}</bdi>`
const pillP = ''
const pillU = ''
const thumb = '<img src="../icons/salon-karim.svg" alt="">'
const pickSel = (attr, opts, val, label) => `<span class="pick"><select ${attr} aria-label="${esc(label)}">${opts.map(([v,l]) => `<option value="${v}" ${String(v)===String(val)?'selected':''}>${l}</option>`).join('')}</select>${icon('chev')}</span>`
const row = (act, label, value, extra = '') => `<button class="row" data-act="${act}"><span class="rt"><b>${label}</b>${value?`<span class="rv">${value}</span>`:''}</span>${extra}${icon('chev')}</button>`
const addrText = () => state.addr ? esc(state.addr) : `<span class="todoLine">${t.addAddr}</span>`
const phoneText = () => state.phone ? `<bdi dir="ltr">${esc(state.phone)}</bdi>` : `<span class="todoLine">${t.addPhone}</span>`
const needsInfo = () => !state.addr || !state.phone

function svcRow(s) {
 return `<div class="row svc ${s.on?'':'off'}" data-id="${s.id}">
  <button class="edit" data-act="edit-svc" data-id="${s.id}"><span class="sn"><b>${esc(s.name)}</b><small>${cats[s.cat]} · ${mins(s.dur)}</small><small class="hid">${L('Masqué pour les clients','Hidden from clients','مخفية عن الحرفاء')}</small></span><span class="price">${money(s.price)}</span></button>
  ${sw(`data-svc="${s.id}"`, s.on, s.name)}</div>`
}
const svcList = () => `<div class="group">${services.map(svcRow).join('')}</div>`
const svcFoot = () => `<div class="foot">${L('Les clients voient seulement les services actifs.','Clients only see active services.','يرى الحرفاء الخدمات المفعّلة فقط.')}</div>`

function offerBlock() {
 return `<div class="group offer">
  <div class="row"><span class="rt2"><b>${t.appt}</b><small>${t.apptSub}</small></span>${sw('data-offer="appt"', state.appt, t.appt)}</div>
  <div class="row"><span class="rt2"><b>${t.walk}</b><small>${t.walkSub}</small></span>${sw('data-offer="walk"', state.walk, t.walk)}</div>
  <div class="hint" data-hint hidden role="status">${t.keepOne}</div>
  <div class="col apptOnly"><b>${t.step}</b><div class="seg" role="group" aria-label="${t.step}">${[15,30,60].map(n => `<button data-step="${n}" aria-pressed="${state.step===n}">${mins(n)}</button>`).join('')}</div></div>
 </div>`
}
const closuresBlock = () => closures.length ? `<div class="closures"><small class="ch">${t.upcoming}</small>${closures.map((c, i) => `<div class="cl"><span>${fmtDate(c.date)} · ${c.whole ? L('Toute la journée','All day','اليوم كله') : ltr(c.from + ' – ' + c.to)}</span><button data-act="rm-closure" data-i="${i}" aria-label="${t.remove} ${fmtDate(c.date)}">${t.remove}</button></div>`).join('')}</div>` : ''
const shareCard = () => `<div class="shareCard">
  <div class="codeBig"><small class="k">${t.codeWord}</small><strong>${codeHtml}</strong></div>
  <div class="btns"><button class="primary" data-act="share-invite">${icon('share')}${t.share}</button><button class="secondary" data-act="copy-code">${t.copy}</button></div></div>`
const extRow = (href, label) => `<a class="row" href="${href}" target="_blank" rel="noopener"><span class="rt"><b>${label}</b></span><span class="ext">${lang==='ar'?'↖':'↗'}</span></a>`
const clientBtn = () => `<h2 class="sec">${L('Compte','Account','الحساب')}</h2>
 <div class="group">${extRow('https://lesalon-tn.duckdns.org/privacy', L('Confidentialité','Privacy','الخصوصية'))}${extRow('https://lesalon-tn.duckdns.org/terms', L('Conditions d’utilisation','Terms of use','شروط الاستخدام'))}
 <button class="row" data-act="logout"><span class="rt"><b>${L('Se déconnecter','Sign out','تسجيل الخروج')}</b></span></button>
 <button class="row danger" data-act="delete-account"><span class="rt"><b>${L('Supprimer mon compte','Delete my account','حذف حسابي')}</b></span></button></div>
 <button class="secondary clientBtn" data-act="client">${icon('person')}${t.client}</button>`
function qrSvg() {
 // Sample pattern only (not a real QR): finder squares + pseudo-random modules.
 const n = 25, cells = []
 let seed = 494605
 const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
 const finder = (x, y) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7)
 for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
  if (finder(x, y)) continue
  if (rnd() > .52) cells.push(`<rect x="${x}" y="${y}" width="1" height="1"/>`)
 }
 const f = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" fill="none" stroke="#000" stroke-width="1" transform="translate(.5 .5) scale(.857)" /><rect x="${x+2}" y="${y+2}" width="3" height="3"/>`
 const fz = (x, y) => `<path d="M${x} ${y}h7v7h-7z M${x+1} ${y+1}v5h5v-5z" fill-rule="evenodd"/><rect x="${x+2}" y="${y+2}" width="3" height="3"/>`
 return `<svg class="qrImg" viewBox="-2 -2 ${n+4} ${n+4}" role="img" aria-label="QR"><rect x="-2" y="-2" width="${n+4}" height="${n+4}" fill="#fff"/><g fill="#000">${cells.join('')}${fz(0,0)}${fz(n-7,0)}${fz(0,n-7)}</g></svg>`
}
function openQr() {
 const d = sheet('qrSheet')
 d.innerHTML = `${head('qrSheet', L('Mon QR code','My QR code','رمز QR الخاص بي'))}
  <div class="qrBox">${qrSvg()}<b class="qrName">${esc(state.name)}</b><span class="qrCode">${t.codeWord} ${codeHtml}</span>
  <small>${L('Montrez-le à vos clients : ils le scannent avec l’appareil photo pour ouvrir votre salon.','Show it to your clients: they scan it with the camera to open your salon.','اعرضه على حرفائك: يمسحونه بالكاميرا لفتح صالونك.')}</small></div>
  <div class="qrBtns"><button class="primary" data-act="share-invite">${icon('share')}${t.share}</button><button class="secondary" data-act="copy-code">${t.copy}</button></div>`
 d.showModal()
}
function openLogout() {
 const d = sheet('outSheet')
 d.innerHTML = `${head('outSheet', L('Se déconnecter ?','Sign out?','تسجيل الخروج؟'))}
  <p class="delTxt">${L('Vous ne recevrez plus les demandes ni les alertes sur ce téléphone.','You will stop getting requests and alerts on this phone.','لن تصلك الطلبات والتنبيهات على هذا الهاتف.')}</p>
  <div class="btns"><button class="secondary" data-act="out-cancel">${L('Annuler','Cancel','إلغاء')}</button><button class="primary dangerBtn" data-act="out-confirm">${L('Se déconnecter','Sign out','تسجيل الخروج')}</button></div>`
 d.showModal()
}
function openDelete() {
 const d = sheet('delSheet')
 d.innerHTML = `${head('delSheet', L('Supprimer votre compte ?','Delete your account?','حذف حسابك؟'))}
  <p class="delTxt">${L('Votre salon, vos services et vos photos seront supprimés. 3 rendez-vous à venir seront annulés et les clients prévenus. C’est définitif.','Your salon, services and photos will be deleted. 3 upcoming appointments will be cancelled and the clients notified. This can’t be undone.','سيتم حذف صالونك وخدماتك وصورك. سيتم إلغاء 3 مواعيد قادمة وإعلام الحرفاء. لا يمكن التراجع عن ذلك.')}</p>
  <div class="btns"><button class="secondary" data-act="del-cancel">${L('Annuler','Cancel','إلغاء')}</button><button class="primary dangerBtn" data-act="del-confirm">${L('Supprimer','Delete','حذف')}</button></div>`
 d.showModal()
}

// ---------- home (A · Grouped settings · approved) ----------
const home = homeA
function homeA() {
 return `<button class="ident" data-act="profile">${thumb}<span><b>${esc(state.name)}</b><small>${esc(state.city)} · ${t.codeWord} ${codeHtml}</small></span>${icon('chev')}</button>
 ${needsInfo() ? `<div class="strip"><span>${t.todo}</span><button class="link" data-act="profile">${t.complete}</button></div>` : ''}
 <h2 class="sec">${t.hoursH}</h2>
 <div class="group">${row('hours', t.weekRow, hoursSummary())}${row('dayoff', t.closeRow, L('Vacances, rendez-vous perso…','Holidays, personal errands…','عطلة، شأن شخصي…'))}${closuresBlock()}</div>
 <h2 class="sec">${t.services}</h2>
 <div class="group">${row('services', t.services, `<span data-count>${activeCountText()}</span>`)}</div>
 <h2 class="sec">${t.offerH}</h2>${offerBlock()}
 <h2 class="sec">${t.shareH}</h2>${shareCard()}
 ${clientBtn()}`
}


function renderNav() {
 const hide = i => (!state.walk && i === 2) || (!state.appt && i < 2)
 $('nav').innerHTML = t.tabs.map((label, i) => hide(i) ? '' : `<div class="${i===3?'sel':''}" ${i===3?'aria-current="page"':''}><i>${icon(['calendar','inbox','queue','store'][i])}</i>${label}</div>`).join('')
}
function render() {
 const m = $('main'), top = m.scrollTop
 m.innerHTML = `<div class="titleRow"><h1>${L('Salon','Salon','الصالون')}</h1><button class="hShare" data-act="qr" aria-label="${L('Partager mon salon','Share my salon','مشاركة صالوني')}">${icon('share')}</button></div>${home()}`
 m.scrollTop = top
 syncOffer()
}
function syncOffer() {
 const only = state.appt !== state.walk
 document.querySelectorAll('[data-offer]').forEach(inp => {
  const k = inp.dataset.offer
  inp.checked = state[k]
  inp.closest('.sw').classList.toggle('locked', only && state[k])
  inp.setAttribute('aria-disabled', only && state[k])
 })
 document.querySelectorAll('.apptOnly').forEach(el => el.hidden = !state.appt)
 document.querySelectorAll('[data-step]').forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.step) === state.step))
 renderNav()
}
function refreshSummaries() {
 document.querySelectorAll('[data-count]').forEach(e => e.textContent = activeCountText())
 if (variant === 'c') render()
}
let toastTimer, hintTimer
function toast(msg) {
 const el = $('#toast'); el.textContent = msg; el.hidden = false
 ;(document.querySelector('dialog[open]') || document.body).append(el)
 clearTimeout(toastTimer); toastTimer = setTimeout(() => el.hidden = true, 2000)
}
function showHint() {
 document.querySelectorAll('[data-hint]').forEach(e => e.hidden = false)
 clearTimeout(hintTimer); hintTimer = setTimeout(() => document.querySelectorAll('[data-hint]').forEach(e => e.hidden = true), 3200)
}
const refreshAll = () => { render(); renderPage() }

// ---------- sheets ----------
const xBtn = `<button class="x" data-act="close-sheet" aria-label="${t.closeX}"><svg viewBox="0 0 24 24" aria-hidden="true">${paths.x}</svg></button>`
function sheet(id) {
 let d = document.getElementById(id)
 if (!d) {
  d = document.createElement('dialog'); d.id = id; d.className = 'sheet'; d.setAttribute('aria-labelledby', id + 'T')
  d.onclick = e => { if (e.target === d && e.clientY < d.getBoundingClientRect().top) d.close() }
  document.body.append(d)
 }
 return d
}
const head = (id, title, pill) => `<div class="handle"></div><div class="sheetTitle"><h2 id="${id}T">${title}${pill||''}</h2>${xBtn}</div>`

// service sheet
let sv = null
function openService(id) {
 const s = services.find(x => x.id === id)
 sv = s ? {id, name: s.name, cat: s.cat, price: String(s.price).replace('.', lang==='en'?'.':','), dur: s.dur, confirm: false, err: ''} : {id: null, name: '', cat: 'coiffure', price: '', dur: 30, confirm: false, err: ''}
 drawService(); sheet('svcSheet').showModal()
}
function drawService() {
 const d = sheet('svcSheet'), edit = sv.id !== null
 if (sv.confirm) {
  d.innerHTML = `${head('svcSheet', L('Supprimer ce service ?','Delete this service?','حذف هذه الخدمة؟'))}
   <div class="confirmBox"><b>${esc(sv.name)}</b><small>${L('Les rendez-vous déjà pris gardent ce service.','Existing appointments keep this service.','المواعيد المحجوزة تحتفظ بهذه الخدمة.')}</small></div>
   <div class="btnPair"><button class="secondary" data-act="del-no">${t.cancel}</button><button class="primary red" data-act="del-yes">${L('Supprimer','Delete','حذف')}</button></div>`
  return
 }
 d.innerHTML = `${head('svcSheet', edit ? L('Modifier le service','Edit service','تعديل الخدمة') : L('Nouveau service','New service','خدمة جديدة'))}
  <label class="fld">${L('Nom','Name','الاسم')}<input id="svName" value="${esc(sv.name)}" maxlength="60" autocomplete="off"></label>
  <label class="fld">${L('Catégorie','Category','الفئة')}${pickSel('id="svCat"', Object.entries(cats), sv.cat, L('Catégorie','Category','الفئة'))}</label>
  <div class="two">
   <label class="fld">${L('Prix','Price','السعر')}<span class="priceBox"><input id="svPrice" inputmode="decimal" value="${esc(sv.price)}" placeholder="0"><em>${L('DT','DT','د.ت')}</em></span></label>
   <label class="fld">${L('Durée','Duration','المدة')}${pickSel('id="svDur"', Array.from({length:48}, (_, i) => [(i+1)*5, mins((i+1)*5)]), sv.dur, L('Durée','Duration','المدة'))}</label>
  </div>
  <div class="err" id="svErr" role="alert">${sv.err}</div>
  <button class="primary" data-act="save-svc">${t.save}</button>
  ${edit ? `<button class="danger" data-act="del-ask">${L('Supprimer le service','Delete service','حذف الخدمة')}</button>` : ''}`
}
function saveService() {
 const name = $('#svName').value.trim(), price = parseFloat($('#svPrice').value.replace(',', '.'))
 sv.name = $('#svName').value; sv.cat = $('#svCat').value; sv.dur = Number($('#svDur').value); sv.price = $('#svPrice').value
 const err = !name ? L('Entrez un nom.','Enter a name.','أدخل اسمًا.') : isNaN(price) || price < 0 ? L('Entrez un prix.','Enter a price.','أدخل السعر.') : ''
 if (err) { $('#svErr').textContent = sv.err = err; return }
 const rec = {name, cat: sv.cat, dur: sv.dur, price: Math.round(price * 100) / 100}
 if (sv.id === null) services.push({id: nextId++, on: true, ...rec})
 else Object.assign(services.find(x => x.id === sv.id), rec)
 $('#svcSheet').close(); refreshAll(); toast(t.saved)
}

// hours sheet (weekly part of today-hours.js)
const hc = {
 title: L('Horaires du salon','Salon hours','أوقات العمل'),
 note: L('Horaires de chaque semaine','Hours for every week','أوقات العمل لكل أسبوع'),
 from: L('Ouverture','Opens','الفتح'), to: L('Fermeture','Closes','الإغلاق'),
 save: t.save, done: L('Valider','Done','تأكيد'),
 invalid: L('La fermeture doit suivre l’ouverture.','Closing time must be after opening.','يجب أن يكون الإغلاق بعد الفتح.'),
 repeat: L('Ce changement se répète chaque semaine.','This change repeats every week.','يتكرّر هذا التغيير كل أسبوع.'),
 changed: L('Modifié','Edited','تعديل'),
 openDay: L('Jour d’ouverture','Open on this day','يوم عمل'),
 addRange: L('Ajouter une réouverture','Add a reopening','إضافة إعادة فتح'),
 reopen: L('Réouverture','Reopens','إعادة الفتح'),
 removeReopen: L('Retirer la réouverture','Remove the reopening','إزالة إعادة الفتح'),
 rangeAfter: L('La réouverture doit être après la fermeture.','Reopening must be after closing.','يجب أن تكون إعادة الفتح بعد الإغلاق.'),
}
const times15 = Array.from({length: 96}, (_, i) => String(Math.floor(i/4)).padStart(2,'0') + ':' + String(i%4*15).padStart(2,'0'))
let week, editing, draft, enabled
const changedDay = i => String(week[i]) !== String(hours[i])
function hfield(label, i) {
 return `<label>${label}<select dir="ltr" data-time="${i}">${times15.map(v => `<option ${v===draft[i]?'selected':''}>${v}</option>`).join('')}</select></label>`
}
function hvalidate() {
 let msg = ''
 if (editing !== null && enabled) {
  const [from, to, bf, bt] = draft
  msg = to <= from ? hc.invalid : (bf && (bt <= bf || bf <= from || bt >= to)) ? hc.rangeAfter : ''
 }
 $('#hrErr').textContent = msg
 $('#hrBtn').disabled = !!msg || (editing === null && !week.some((_, i) => changedDay(i)))
}
function drawHours() {
 const d = sheet('hrSheet'), day = editing !== null
 const list = days.map((name, i) => `<button data-day="${i}" class="${changedDay(i)?'edited':''}"><span>${name}${changedDay(i)?`<small>${hc.changed}</small>`:''}</span><span>${period(week[i])}</span>${icon('chev')}</button>`).join('')
 d.innerHTML = `${head('hrSheet', day ? days[editing] : hc.title)}
  ${day ? `<label class="toggleDay">${hc.openDay}${sw('id="hrOpen"', enabled, hc.openDay)}</label>` : `<small class="noteTop">${hc.note}</small>`}
  <div class="hoursBody">${day ? `${enabled ? (draft[2]
     ? `<div class="times">${hfield(hc.from,0)}${hfield(hc.to,2)}</div><div class="times">${hfield(hc.reopen,3)}${hfield(hc.to,1)}</div><button class="link danger addBreak" data-act="drop-range">${hc.removeReopen}</button>`
     : `<div class="times">${hfield(hc.from,0)}${hfield(hc.to,1)}</div><button class="link addBreak" data-act="add-range">+ ${hc.addRange}</button>`) : ''}<small>${hc.repeat}</small>` : list}</div>
  <div class="err" id="hrErr" role="alert"></div>
  <button class="primary confirm" id="hrBtn" data-act="${day?'day-done':'hours-save'}">${day ? hc.done : hc.save}</button>`
 if (day) $('#hrOpen').onchange = e => { enabled = e.target.checked; drawHours() }
 d.querySelectorAll('[data-day]').forEach(b => b.onclick = () => { editing = Number(b.dataset.day); draft = [...(week[editing] || std)]; enabled = !!week[editing]; drawHours() })
 d.querySelectorAll('select[data-time]').forEach(el => el.onchange = () => { draft[el.dataset.time] = el.value; hvalidate() })
 hvalidate()
}
function openHours() { week = hours.slice(); editing = null; drawHours(); sheet('hrSheet').showModal() }

// day off / block hours sheet (proposal)
let dof
const dofDate = () => dof.day === 'today' ? todayDate : dof.day === 'tomorrow' ? new Date(2026, 11, 15) : new Date(...dof.other.split('-').map((v, i) => i === 1 ? v - 1 : +v))
function openDayOff() { dof = {whole: true, day: 'today', other: '2026-12-16', from: '14:00', to: '16:00'}; drawDayOff(); sheet('dofSheet').showModal() }
function drawDayOff() {
 const d = sheet('dofSheet'), c = {
  all: L('Toute la journée','All day','اليوم كله'), some: L('Quelques heures','Some hours','بعض الساعات'),
  today: L('Aujourd’hui','Today','اليوم'), tomorrow: L('Demain','Tomorrow','غدًا'), other: L('Autre date…','Other date…','تاريخ آخر…'),
 }
 const bad = !dof.whole && dof.to <= dof.from
 d.innerHTML = `${head('dofSheet', L('Fermer ou bloquer','Close or block','إغلاق أو إيقاف'), pillP)}
  <div class="seg" role="group"><button data-whole="1" aria-pressed="${dof.whole}">${c.all}</button><button data-whole="0" aria-pressed="${!dof.whole}">${c.some}</button></div>
  <b>${L('Date','Date','التاريخ')}</b>
  <div class="chips" role="group">${['today','tomorrow','other'].map(k => `<button data-dday="${k}" aria-pressed="${dof.day===k}">${c[k]}</button>`).join('')}</div>
  ${dof.day === 'other' ? `<input class="date" type="date" id="dofDate" min="2026-12-14" value="${dof.other}" aria-label="${L('Date','Date','التاريخ')}">` : ''}
  <div class="when">${fmtDate(dofDate(), true)}</div>
  ${dof.whole ? '' : `<div class="times"><label>${L('De','From','من')}<select dir="ltr" data-dt="from">${times15.map(v => `<option ${v===dof.from?'selected':''}>${v}</option>`).join('')}</select></label><label>${L('À','To','إلى')}<select dir="ltr" data-dt="to">${times15.map(v => `<option ${v===dof.to?'selected':''}>${v}</option>`).join('')}</select></label></div>`}
  ${dof.day === 'today' ? `<div class="warn" role="status">${L('2 rendez-vous ce jour-là. Les clients seront prévenus.','2 appointments that day. Clients will be notified.','موعدان في ذلك اليوم. سيتم إعلام الحرفاء.')}</div>` : ''}
  <div class="err" role="alert">${bad ? L('La fin doit suivre le début.','End must be after start.','يجب أن تكون النهاية بعد البداية.') : ''}</div>
  <button class="primary" data-act="dof-ok" ${bad?'disabled':''}>${dof.whole ? L('Fermer ce jour','Close this day','إغلاق هذا اليوم') : L('Bloquer ces heures','Block these hours','إيقاف هذه الساعات')}</button>`
 d.querySelectorAll('[data-whole]').forEach(b => b.onclick = () => { dof.whole = b.dataset.whole === '1'; drawDayOff() })
 d.querySelectorAll('[data-dday]').forEach(b => b.onclick = () => { dof.day = b.dataset.dday; drawDayOff() })
 d.querySelectorAll('[data-dt]').forEach(s => s.onchange = () => { dof[s.dataset.dt] = s.value; drawDayOff() })
 if ($('#dofDate')) $('#dofDate').onchange = e => { if (e.target.value) { dof.other = e.target.value; drawDayOff() } }
}

// share sheet
function openShare() { const d = sheet('shareSheet'); d.innerHTML = `${head('shareSheet', t.shareH)}${shareCard()}`; d.showModal() }

// ---------- pushed pages ----------
const pHead = (title, plus, share) => `<div class="phead"><button data-act="back" aria-label="${t.back}">${icon('bk')}</button><h1>${title}</h1>${plus ? `<button data-act="new-svc" aria-label="${t.addSvcA}">${icon('plus')}</button>` : share ? `<button class="hShare" data-act="qr" aria-label="${L('Partager mon salon','Share my salon','مشاركة صالوني')}">${icon('share')}</button>` : '<span class="sp"></span>'}</div>`
function renderPage() {
 let el = $('#page')
 if (!page) { el?.remove(); return }
 if (page === 'profile' && el && el.dataset.p === 'profile') return
 if (!el) { el = document.createElement('div'); el.id = 'page'; el.className = 'page'; document.body.append(el) }
 el.dataset.p = page
 if (page === 'services') {
  el.innerHTML = `${pHead(t.services, true)}<div class="pbody">${svcList()}${svcFoot()}</div>`
 } else if (page === 'offer') {
  el.innerHTML = `${pHead(t.offerRow)}<div class="pbody">${offerBlock()}</div>`
  syncOffer()
 } else {
  el.innerHTML = `${pHead(L('Infos du salon','Salon info','معلومات الصالون'), false, true)}<div class="pbody">
   <div class="photo"><div class="ph">${thumb}</div><div class="phr"><button class="link" data-act="photo">${L('Changer la photo','Change photo','تغيير الصورة')}</button>${pillU}</div></div>
   <label class="fld">${L('Nom du salon','Salon name','اسم الصالون')}<input id="pfName" value="${esc(state.name)}" maxlength="60" autocomplete="off"></label>
   <label class="fld">${L('Adresse','Address','العنوان')}<input id="pfAddr" value="${esc(state.addr)}" placeholder="${t.addAddr}" autocomplete="off"></label>
   <label class="fld">${L('Ville','City','المدينة')}<input id="pfCity" value="${esc(state.city)}" autocomplete="off"></label>
   <label class="fld">${L('Téléphone du salon','Salon phone','هاتف الصالون')}<input id="pfPhone" type="tel" dir="auto" value="${esc(state.phone)}" placeholder="${t.addPhone}" autocomplete="off"></label>
   <div class="fld" style="margin-top:16px">${L('Position du salon','Salon location','موقع الصالون')}<div class="loc"><b>📍 ${L('Avenue Habib Bourguiba, La Marsa','Avenue Habib Bourguiba, La Marsa','شارع الحبيب بورقيبة، المرسى')}</b><small>${L('Touchez le bouton quand vous êtes au salon.','Tap the button while you are at the salon.','اضغط على الزر وأنت في الصالون.')}</small><button class="link" data-act="locate">${L('Utiliser ma position actuelle','Use my current location','استخدام موقعي الحالي')}</button><a class="link" href="https://maps.apple.com/?ll=36.8782,10.3247&q=Salon%20Karim" target="_blank" rel="noopener">${L('Vérifier dans Plans','Check in Maps','التحقق في الخرائط')} ${lang==='ar'?'↖':'↗'}</a><small id="locMsg" role="status"></small></div></div>
   </div><div class="pfoot"><button class="primary" data-act="save-profile">${t.save}</button></div>`
 }
}
const openPage = p => { page = p; renderPage() }
const closePage = () => { page = null; renderPage(); render() }

// ---------- events ----------
document.addEventListener('click', e => {
 const b = e.target.closest('[data-act],[data-step]')
 if (!b) return
 if (b.dataset.step) { state.step = Number(b.dataset.step); syncOffer(); return }
 const a = b.dataset.act, id = Number(b.dataset.id)
 const acts = {
  hours: openHours, dayoff: openDayOff, services: () => openPage('services'), profile: () => openPage('profile'), offer: () => openPage('offer'),
  back: closePage, 'share-sheet': openShare,
  qr: openQr, logout: openLogout, 'out-cancel': () => sheet('outSheet').close(), 'out-confirm': () => { sheet('outSheet').close(); toast(L('Déconnecté (aperçu)','Signed out (preview)','تم تسجيل الخروج (معاينة)')) }, 'delete-account': openDelete, 'del-cancel': () => sheet('delSheet').close(), 'del-confirm': () => { sheet('delSheet').close(); toast(L('Compte supprimé (aperçu)','Account deleted (preview)','تم حذف الحساب (معاينة)')) },
  'share-invite': () => toast(L('Partage du téléphone : WhatsApp, Instagram… (aperçu)','Phone share sheet: WhatsApp, Instagram… (preview)','مشاركة الهاتف: واتساب، إنستغرام… (معاينة)')),
  'copy-code': () => { try { navigator.clipboard?.writeText(state.code.replace(' ', '')) } catch {} ; b.textContent = t.copied; setTimeout(() => b.textContent = t.copy, 1800) },
  client: () => toast(t.clientToast),
  'edit-svc': () => openService(id), 'new-svc': () => openService(null),
  'save-svc': saveService, 'del-ask': () => { sv.confirm = true; drawService() }, 'del-no': () => { sv.confirm = false; drawService() },
  'del-yes': () => { services = services.filter(x => x.id !== sv.id); $('#svcSheet').close(); refreshAll(); toast(L('Service supprimé','Service deleted','تم حذف الخدمة')) },
  'close-sheet': () => b.closest('dialog').close(),
  'add-range': () => { draft[2] = '13:00'; draft[3] = '14:00'; drawHours() }, 'drop-range': () => { draft.length = 2; drawHours() },
  'day-done': () => { week[editing] = enabled ? draft : null; editing = null; drawHours() },
  'hours-save': () => { hours = week; $('#hrSheet').close(); refreshAll(); toast(L('Horaires enregistrés','Hours saved','تم حفظ الأوقات')) },
  'dof-ok': () => { closures.push({date: dofDate(), whole: dof.whole, from: dof.from, to: dof.to}); closures.sort((x, y) => x.date - y.date); $('#dofSheet').close(); refreshAll(); toast(dof.whole ? L('Jour fermé','Day closed','تم إغلاق اليوم') : L('Heures bloquées','Hours blocked','تم إيقاف الساعات')) },
  'rm-closure': () => { closures.splice(Number(b.dataset.i), 1); refreshAll() },
  photo: () => toast(L('Aperçu : la photo ne se change pas ici.','Preview: the photo can’t be changed here.','معاينة: لا يمكن تغيير الصورة هنا.')),
  locate: () => { $('#locMsg').textContent = L('Position mise à jour.','Position updated.','تم تحديث الموقع.') },
  'save-profile': () => { Object.assign(state, {name: $('#pfName').value.trim() || state.name, addr: $('#pfAddr').value.trim(), city: $('#pfCity').value.trim() || state.city, phone: $('#pfPhone').value.trim()}); closePage(); toast(t.saved) },
 }
 acts[a]?.()
})
document.addEventListener('change', e => {
 const i = e.target
 if (i.dataset.svc) {
  const s = services.find(x => x.id === Number(i.dataset.svc)); s.on = i.checked
  document.querySelectorAll(`.svc[data-id="${s.id}"]`).forEach(r => r.classList.toggle('off', !s.on))
  refreshSummaries()
 } else if (i.dataset.offer) {
  const k = i.dataset.offer, other = k === 'appt' ? 'walk' : 'appt'
  if (!i.checked && !state[other]) { i.checked = true; showHint(); return }
  state[k] = i.checked; syncOffer()
 } else if (i.dataset.win !== undefined) state.win = Number(i.value)
})

render()
renderNav()
