const params = new URLSearchParams(location.search)
const lang = ['fr', 'ar'].includes(params.get('lang')) ? params.get('lang') : 'en'
const variant = 'a' // approved chair + list; B and C were removed
const root = document.documentElement
root.lang = lang
root.dir = lang === 'ar' ? 'rtl' : 'ltr'
root.dataset.theme = params.get('theme') === 'dark' ? 'dark' : 'light'
root.dataset.platform = params.get('platform') === 'android' ? 'android' : 'ios'
document.body.className = 'v-' + variant
const soloWalk = params.get('mode') === 'walkins'
document.body.classList.toggle('solo',soloWalk)
root.classList.toggle('large',params.get('large')==='1')
const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches

const paths = {
 person: '<circle cx="12" cy="7.5" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 scissors: '<circle cx="6" cy="6" r="3.4"/><circle cx="6" cy="18" r="3.4"/><path d="m8.5 8.5 12 12m-12-5 12-12"/>',
 calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4m-8 7h2m4 0h2m-8 3h2"/>',
 clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
 check: '<path d="m5 12 4 4L19 6"/>',
 phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
 plus: '<path d="M12 5v14M5 12h14"/>',
 inbox: '<path d="M3 13l3-8h12l3 8v6H3zM3 13h5l1 3h6l1-3h5"/>',
 queue: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
 store: '<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 9M10 20v-5h4v5"/>',
 share: '<path d="M12 15V3m0 0L8 7m4-4 4 4M5 12v8h14v-8"/>',
 chev: '<path d="m9 6 6 6-6 6"/>',
 x: '<path d="M6 6l12 12M18 6 6 18"/>',
 pause: '<path d="M8 5v14M16 5v14"/>',
 info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8.5v.01"/>',
 trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
 grip: '<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"/>',
 userx: '<circle cx="9" cy="7.5" r="4"/><path d="M2 21a7 7 0 0 1 14 0M17 9l5 5m0-5-5 5"/>',
}
const icon = (key, cls = '') => `<svg class="${cls || key}" viewBox="0 0 24 24" aria-hidden="true">${paths[key]}</svg>`
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]))

const T = {
 fr: {
  title: 'Clients sans RDV', live: 'En direct', reconnecting: 'Reconnexion…', pause: 'Pause',
  chair: 'Au fauteuil', waiting: 'En attente', walkin: 'Sur place', app: 'App', addWalk: 'Client sur place',
  next: 'Suivant', finish: n => `Terminer ${n}`, callN: n => `Appeler ${n}`, subBoth: (a, b) => `Terminer ${a} · appeler ${b}`,
  nobody: 'Personne n’attend', since: n => `Depuis ${n} min`, call: 'Appeler', noShow: 'Absent',
  remove: 'Retirer ce client', cancel: 'Annuler', undo: 'Annuler', called: n => `${n} appelé`, finished: n => `${n} terminé`,
  paused: 'En pause · pas de nouveaux clients', resume: 'Reprendre', offlineSub: 'Hors ligne',
  appt: 'RDV à 18:30 · Karim · dans 8 min', emptyText: 'Partagez votre salon pour permettre à vos clients de prendre leur tour à distance.', 
  then: 'Ensuite', now: 'Maintenant', name: 'Nom', phone: 'Téléphone (facultatif)', nameErr: 'Entrez un nom', total: 'Total', add: 'Ajouter un client',
  rmQ: n => `Annuler le tour de ${n} ?`, rmYes: 'Retirer', keep: 'Annuler', close: 'Fermer', free: 'Fauteuil libre', calling: n => `Appel de ${n}…`,
  waitingN: n => `${n} en attente`, namePh: 'Ex. Mehdi',
  move: 'Déplacer', moveUp: 'Monter d’une place', moveDown: 'Descendre d’une place', makeSecond: 'Mettre en 2e', movedUp: (n, k) => `${n} passe en ${k === 1 ? '1ʳᵉ' : k + 'ᵉ'} position`, movedDown: (n, k) => `${n} passe en ${k}ᵉ position · notification prévue`, rmBodyApp: 'Il recevra une notification.', rmBodyWalk: n => `Aucune notification ne sera envoyée à ${n}.`,
  svc: {cut: 'Coupe', beard: 'Barbe', both: 'Coupe + Barbe', face: 'Soin visage'}, cur: 'TND',
  tabs: ['Aujourd’hui', 'Demandes', 'Sans RDV', 'Salon']
 },
 en: {
  title: 'Walk-ins', live: 'Live', reconnecting: 'Reconnecting…', pause: 'Pause',
  chair: 'In the chair', waiting: 'Waiting', walkin: 'Walk-in', app: 'App', addWalk: 'Walk-in client',
  next: 'Next', finish: n => `Finish ${n}`, callN: n => `Call ${n}`, subBoth: (a, b) => `Finish ${a} · call ${b}`,
  nobody: 'Nobody waiting', since: n => `For ${n} min`, call: 'Call', noShow: 'No-show',
  remove: 'Remove client', cancel: 'Cancel', undo: 'Undo', called: n => `${n} called`, finished: n => `${n} finished`,
  paused: 'Paused · no new clients', resume: 'Resume', offlineSub: 'Offline',
  appt: 'Appointment at 18:30 · Karim · in 8 min', emptyText: 'Share your salon so clients can get a spot from home.', 
  then: 'Up next', now: 'Now', name: 'Name', phone: 'Phone (optional)', nameErr: 'Enter a name', total: 'Total', add: 'Add client',
  rmQ: n => `Remove ${n} from the walk-in list?`, rmYes: 'Remove', keep: 'Cancel', close: 'Close', free: 'Chair free', calling: n => `Calling ${n}…`,
  waitingN: n => `${n} waiting`, namePh: 'e.g. Mehdi',
  move: 'Move', moveUp: 'Move up one', moveDown: 'Move down one', makeSecond: 'Make 2nd', movedUp: (n, k) => `${n} moved to #${k}`, movedDown: (n, k) => `${n} moved to #${k} · they’ll be notified`, rmBodyApp: 'They’ll get a notification.', rmBodyWalk: n => `No notification will be sent to ${n}.`,
  svc: {cut: 'Haircut', beard: 'Beard', both: 'Haircut + Beard', face: 'Face care'}, cur: 'TND',
  tabs: ['Today', 'Requests', 'Walk-ins', 'Salon']
 },
 ar: {
  title: 'طابور الانتظار', live: 'مباشر', reconnecting: 'جارٍ إعادة الاتصال…', pause: 'إيقاف',
  chair: 'على الكرسي', waiting: 'في الانتظار', walkin: 'حاضر', app: 'تطبيق', addWalk: 'زبون حاضر',
  next: 'التالي', finish: n => `إنهاء ${n}`, callN: n => `نداء ${n}`, subBoth: (a, b) => `إنهاء ${a} · نداء ${b}`,
  nobody: 'لا أحد في الانتظار', since: n => `منذ ${n} دقيقة`, call: 'اتصال', noShow: 'لم يحضر',
  remove: 'إزالة من الطابور', cancel: 'إلغاء', undo: 'تراجع', called: n => `تم نداء ${n}`, finished: n => `انتهى ${n}`,
  paused: 'متوقف · لا زبائن جدد', resume: 'استئناف', offlineSub: 'غير متصل',
  appt: 'موعد 18:30 · Karim · بعد 8 دقائق', emptyText: 'شارك صالونك ليتمكن حرفاؤك من أخذ دورهم عن بُعد', 
  then: 'التالي بعده', now: 'الآن', name: 'الاسم', phone: 'الهاتف (اختياري)', nameErr: 'أدخل الاسم', total: 'المجموع', add: 'إضافة إلى الطابور',
  rmQ: n => `إزالة ${n} من الطابور؟`, rmYes: 'إزالة', keep: 'إلغاء', close: 'إغلاق', free: 'الكرسي فارغ', calling: n => `جارٍ الاتصال بـ ${n}…`,
  waitingN: n => `${n} في الانتظار`, namePh: 'مثال: مهدي',
  move: 'نقل', moveUp: 'إلى الأعلى بمركز', moveDown: 'إلى الأسفل بمركز', makeSecond: 'اجعله الثاني', movedUp: (n, k) => `تم نقل ${n} إلى رقم ${k}`, movedDown: (n, k) => `تم نقل ${n} إلى رقم ${k} · سيتم إعلامه`, rmBodyApp: 'سيصله إشعار.', rmBodyWalk: n => `${n} لا يستخدم التطبيق، لن يُرسل شيء.`,
  svc: {cut: 'قصّة', beard: 'لحية', both: 'قصّة + لحية', face: 'عناية بالوجه'}, cur: 'د.ت',
  tabs: ['اليوم', 'الطلبات', 'الطابور', 'الصالون']
 }
}[lang]

if(soloWalk && lang==='fr') T.cur='DT'
if(lang==='ar') T.title=T.tabs[2]='بدون موعد'
const SERVICES = [
 {id: 'cut', price: 20, min: 30}, {id: 'beard', price: 10, min: 15},
 {id: 'both', price: 35, min: 45}, {id: 'face', price: 25, min: 30}
]
const money = n => `<span dir="ltr" style="white-space:nowrap">${n}\u00a0${T.cur}</span>`
const svcText = ids => ids.map(i => T.svc[i]).join(' · ')
const svcPrice = ids => ids.reduce((s, i) => s + SERVICES.find(x => x.id === i).price, 0)
const person = (id, name, svc, src, time, phone, extra = {}) => ({id, name, svc, src, time, phone, ...extra})

function seed(stage) {
 const sami = person(1, 'Sami B.', ['both'], 'app', '17:58', true, {since: 12})
 const ali = person(2, 'Ali M.', ['cut'], 'app', '18:12', true)
 const youssef = person(3, 'Youssef', ['beard'], 'walk', '18:20', false)
 const nour = person(4, 'Nour K.', ['both'], 'app', '18:31', true)
 const s = {earned: stage==="empty"?0:85, chair: sami, queue: [ali, youssef, nour], paused: false, offline: false, appt: false}
 if (stage === 'nochair') s.chair = null
 if (stage === 'last') s.queue = []
 if (stage === 'empty') { s.chair = null; s.queue = [] }
 if (stage === 'paused') s.paused = true
 if (stage === 'appt') s.appt = true
 if (stage === 'offline') s.offline = true
 return s
}
const STAGES = ['normal', 'nochair', 'last', 'empty', 'appt', 'paused', 'offline']
let S = seed(STAGES.includes(params.get('stage')) ? params.get('stage') : 'normal')
let nextId = 10, busy = false, snackTimer = 0, undoSnap = null

const main = document.querySelector('main'), nav = document.querySelector('nav')
const sheet = document.querySelector('#sheet'), scrim = document.querySelector('#scrim')
const navIcons = ['calendar', 'inbox', 'queue', 'store']
nav.innerHTML = T.tabs.map((l,i)=>soloWalk && i<2?'':`<div><i>${icon(navIcons[i])}</i>${l}</div>`).join('')

function earnings(){
 const labels={fr:['Gains du jour','Ce mois'],en:['Earned today','This month'],ar:['مداخيل اليوم','هذا الشهر']}[lang]
 const month=String(1155+S.earned).replace(/(\d)(\d{3})$/,'$1 $2')
 return `<section class="earnings">${labels.map((label,i)=>`<div>${label}<strong>${money(i?month:S.earned)}</strong></div>`).join('')}</section>`
}

const clone = o => JSON.parse(JSON.stringify(o))
const badge = p => `<span class="badge ${p.src === 'walk' ? 'walk' : ''}">${p.src === 'walk' ? T.walkin : T.app}</span>`
const callBtn = p => p.phone ? `<button class="call" data-call="${p.id}" aria-label="${esc(T.call)} ${esc(p.name)}">${icon('phone')}</button>` : '<span class="ph"></span>'

function nextInfo() {
 const c = S.chair, n = S.queue[0]
 if (S.offline) return {label: c && n ? T.next : n ? T.callN(n.name.split(' ')[0]) : c ? T.finish(c.name.split(' ')[0]) : T.nobody, sub: T.offlineSub, off: true}
 if (c && n) return {label: T.next, sub: T.subBoth(f(c), f(n))}
 if (n) return {label: T.callN(f(n)), sub: ''}
 if (c) return {label: T.finish(f(c)), sub: T.nobody}
 return {label: T.nobody, sub: '', off: true}
}
function f(p) { return p.name.split(' ')[0] }

function header() {
 const live = `<span class="live ${S.offline ? 'offline' : S.paused ? 'paused' : ''}">${S.offline ? T.reconnecting : S.paused ? T.paused : T.live}</span>`
 if(soloWalk) return `<header class="hd"><h1>${T.title}</h1>${live}</header>`
 return `<header class="hd"><div class="ttl"><h1>${T.title}</h1>${live}</div><button class="sw" role="switch" aria-checked="${S.paused}" data-act="pause"><span>${T.pause}</span><i></i></button></header>`
}
function banners() {
 let h = ''
 if (S.appt) h += `<div class="banner" role="status">${icon('calendar')}<span>${T.appt}</span></div>`
 return h
}
function emptyBox() {
 return `<div class="emptyBox"><div class="disc">${icon('queue')}</div><h2>${T.nobody}</h2><p>${T.emptyText}</p><button class="sec" data-act="share">${icon('share')}${invitation[lang].label}</button></div>`
}
function rowA(p, i) {
 const g = esc(p.name)
 return `<div class="row" data-id="${p.id}"><button class="main" data-person="${p.id}"><span class="pos">${i + 1}</span><span class="txt"><span class="nm1"><bdi>${g}</bdi>${badge(p)}</span><span class="meta">${svcText(p.svc) || '—'} · <span dir="ltr">${p.time}</span>${p.svc.length ? ' · ' + money(svcPrice(p.svc)) : ''}</span></span></button>${callBtn(p)}<button class="trash" data-trash="${p.id}" aria-label="${esc(T.rmQ(p.name))}">${icon('trash')}</button><button class="grip" aria-label="${esc(T.move)} ${g}">${icon('grip')}</button></div>`
}
function chairMeta(p) {
 return `<span class="timer">${icon('clock')}${T.since(p.since ?? 1)}</span>`
}
function addSecondary() {
 return `<button class="sec" data-act="add">${icon('plus')}${T.addWalk}</button>`
}

function bodyA() {
 const c = S.chair, empty = !c && !S.queue.length
 let h = banners()
 if (c) h += `<button class="chairCard" data-person="${c.id}"><span class="info"><span class="lbl">${T.chair}</span><span class="nm"><bdi>${esc(c.name)}</bdi>${badge(c)}</span><span class="sub">${svcText(c.svc)} · ${money(svcPrice(c.svc))}</span>${chairMeta(c)}</span>${c.phone ? `<span class="call" data-call="${c.id}" role="button" aria-label="${esc(T.call)} ${esc(c.name)}" tabindex="0" style="display:grid;place-items:center;background:var(--bg)">${icon('phone')}</span>` : ''}</button>`
 else if (!empty) h += `<div class="free">${T.free}</div>`
 if (empty) return h + emptyBox() + addSecondary()
 if (S.queue.length) h += `<div class="secTitle"><span>${T.waiting} · ${S.queue.length}</span></div><div class="rows">${S.queue.map(rowA).join('')}</div>`
 return h + addSecondary()
}
function render(animate) {
 const info = nextInfo()
 const body = bodyA()
 main.innerHTML = header() + `<div class="scroll">${soloWalk?earnings():''}${body}</div><div class="dock"><div class="snack" hidden></div><button class="nextBtn" data-act="next" ${info.off ? 'disabled' : ''}>${info.label}${info.sub ? `<small>${info.sub}</small>` : ''}</button></div>`
 if (animate) main.querySelector('.chairCard')?.classList.add('in')
}

function snack(msg, undo) {
 const el = main.querySelector('.snack')
 el.innerHTML = `<span>${msg}</span>${undo ? `<button data-act="undo">${T.undo}</button>` : ''}`
 el.hidden = false
 clearTimeout(snackTimer)
 snackTimer = setTimeout(() => { undoSnap = null; const e = main.querySelector('.snack'); if (e) e.hidden = true }, 5000)
}

function doNext() {
 if (busy || S.offline || (!S.chair && !S.queue.length)) return
 closeSheet()
 busy = true
 const snap = clone(S), c = S.chair, n = S.queue[0]
 const apply = () => {
  if(soloWalk && c) S.earned += svcPrice(c.svc)
  S.chair = S.queue.shift() || null
  if (S.chair) S.chair.since = 1
  undoSnap = snap
  render(true)
  snack(n ? T.called(f(n)) : T.finished(f(c)), true)
  busy = false
 }
 const el = main.querySelector('.chairCard')
 if (reduced || !c) apply()
 else { el?.classList.add('out'); setTimeout(apply, 210) }
}
function undo() {
 if (!undoSnap) return
 S = undoSnap; undoSnap = null
 clearTimeout(snackTimer)
 render(false)
}

function openSheet(html) {
 sheet.innerHTML = `<div class="grab"></div>${html}`
 sheet.hidden = scrim.hidden = false
}
function closeSheet() { sheet.hidden = scrim.hidden = true; sheet.innerHTML = '' }
scrim.onclick = closeSheet

function findPerson(id) {
 if (S.chair?.id === id) return {p: S.chair, chair: true}
 const p = S.queue.find(x => x.id === id)
 return p ? {p, chair: false} : null
}
function actionSheet(id) {
 const r = findPerson(id); if (!r) return
 const {p, chair} = r
 openSheet(`<div class="sh-body"><div class="who"><b><bdi>${esc(p.name)}</bdi></b><span>${svcText(p.svc)}${p.svc.length ? ' · ' : ''}${money(svcPrice(p.svc))}</span></div><div class="lst">
 ${p.phone ? `<button class="act" data-call="${p.id}">${icon('phone')}${T.call}</button>` : ''}
 ${chair ? `<button class="act" data-do="noshow" data-id="${p.id}">${icon('userx')}${T.noShow}</button>` : `${S.queue.length > 1 ? `<button class="act" data-do="moveSheet" data-id="${p.id}">${icon('grip')}${T.move}</button>` : ''}<button class="act red" data-do="confirmRemove" data-id="${p.id}">${icon('trash')}${T.remove}</button>`}
 </div></div><div class="sh-foot"><button class="act cancel" data-act="close">${T.cancel}</button></div>`)
}
function confirmSheet(id) {
 const r = findPerson(id); if (!r) return
 const n = f(r.p)
 openSheet(`<div class="sh-body"><div class="who"><b>${T.rmQ(`<bdi>${esc(n)}</bdi>`)}</b><span>${r.p.src === 'app' ? T.rmBodyApp : T.rmBodyWalk(`<bdi>${esc(n)}</bdi>`)}</span></div></div><div class="sh-foot pair"><button class="act cancel" data-act="close">${T.keep}</button><button class="act red solid" data-do="remove" data-id="${id}">${T.rmYes}</button></div>`)
}
function moveSheet(id) {
 const i = S.queue.findIndex(x => x.id === id); if (i < 0) return
 const o = (mv, label) => `<button class="act" data-do="move" data-mv="${mv}" data-id="${id}">${label}</button>`
 openSheet(`<div class="sh-body"><div class="who"><b>${T.move} · <bdi>${esc(f(S.queue[i]))}</bdi></b></div><div class="lst">${i > 0 ? o('up', T.moveUp) : ''}${i < S.queue.length - 1 ? o('down', T.moveDown) : ''}${i >= 2 ? o('second', T.makeSecond) : ''}</div></div><div class="sh-foot"><button class="act cancel" data-act="close">${T.cancel}</button></div>`)
}
function movePerson(from, to) {
 if (from === to) return
 const [p] = S.queue.splice(from, 1)
 S.queue.splice(to, 0, p)
 undoSnap = null
 closeSheet(); render(false)
 snack(to > from ? (p.src === 'app' ? T.movedDown(f(p), to + 1) : T.movedUp(f(p), to + 1)) : T.movedUp(f(p), to + 1), false)
}
function removeRow(id) {
 closeSheet()
 const el = main.querySelector(`.row[data-id="${id}"]`)
 const done = () => { S.queue = S.queue.filter(x => x.id !== id); undoSnap = null; render(false) }
 if (!el || reduced) return done()
 el.style.height = el.offsetHeight + 'px'
 void el.offsetHeight
 el.classList.add('collapse')
 setTimeout(done, 240)
}
let drag = null
document.addEventListener('pointerdown', e => {
 const g = e.target.closest('.grip'); if (!g || busy) return
 e.preventDefault()
 const el = g.closest('.row'), rows = [...el.parentElement.children], from = rows.indexOf(el)
 const rects = rows.map(r => r.getBoundingClientRect())
 drag = {el, rows, from, to: from, startY: e.clientY, rects, step: rects[from].height + 8}
 g.setPointerCapture(e.pointerId)
 el.classList.add('lift'); rows.forEach(r => r !== el && r.classList.add('shift'))
})
document.addEventListener('pointermove', e => {
 if (!drag) return
 const d = drag, dy = e.clientY - d.startY
 d.el.style.transform = `translateY(${dy}px) scale(1.02)`
 const c = d.rects[d.from].top + d.rects[d.from].height / 2 + dy
 let to = 0
 d.rows.forEach((r, j) => { if (j !== d.from && d.rects[j].top + d.rects[j].height / 2 < c) to++ })
 d.to = to
 d.rows.forEach((r, j) => {
  if (j === d.from) return
  const y = d.from < to && j > d.from && j <= to ? -d.step : d.from > to && j >= to && j < d.from ? d.step : 0
  r.style.transform = y ? `translateY(${y}px)` : ''
 })
})
function endDrag(e, cancel) {
 if (!drag) return
 const d = drag; drag = null
 d.rows.forEach(r => { r.style.transform = ''; r.classList.remove('lift', 'shift') })
 if (!cancel) movePerson(d.from, d.to)
}
document.addEventListener('pointerup', e => endDrag(e, false))
document.addEventListener('pointercancel', e => endDrag(e, true))
function listSheet() {
 openSheet(`<div class="sh-hd"><h2>${T.waiting} · ${S.queue.length}</h2><button class="x" data-act="close" aria-label="${esc(T.close)}">${icon('x')}</button></div><div class="sh-body"><div class="rows">${S.queue.map(row).join('')}</div></div><div class="sh-foot"><button class="sec" data-act="add">${icon('plus')}${T.addWalk}</button></div>`)
}
let draft = null
function addSheet(showErr) {
 draft = draft || {name: '', phone: '', svc: ['cut']}
 const total = svcPrice(draft.svc), mins = draft.svc.reduce((s, i) => s + SERVICES.find(x => x.id === i).min, 0)
 openSheet(`<div class="sh-hd"><h2>${T.addWalk}</h2><button class="x" data-act="close" aria-label="${esc(T.close)}">${icon('x')}</button></div>
 <div class="sh-body">
 <div class="fld ${showErr ? 'bad' : ''}"><div class="row1"><label for="nm">${T.name}</label>${showErr ? `<span class="err" role="alert">${T.nameErr}</span>` : ''}</div><input id="nm" autocomplete="off" placeholder="${esc(T.namePh)}" value="${esc(draft.name)}" ${showErr ? 'aria-invalid="true"' : ''}></div>
 <div class="fld"><div class="row1"><label for="ph">${T.phone}</label></div><input id="ph" type="tel" inputmode="tel" dir="ltr" placeholder="+216 …" value="${esc(draft.phone)}" style="text-align:start"></div>
 <div class="svcs" role="group">${SERVICES.map(s => `<button class="svc" role="checkbox" aria-checked="${draft.svc.includes(s.id)}" data-svc="${s.id}"><span class="cb">${icon('check')}</span><span class="t"><b>${T.svc[s.id]}</b><span>${s.price} ${T.cur} · ${s.min} min</span></span></button>`).join('')}</div>
 <div class="totalLine"><span>${T.total}</span><span dir="ltr">${total} ${T.cur} · ${mins} min</span></div>
 </div><div class="sh-foot"><button class="primary" data-do="addConfirm">${T.add}</button></div>`)
}
function submitAdd() {
 const name = sheet.querySelector('#nm').value.trim(), phone = sheet.querySelector('#ph').value.trim()
 draft.name = name; draft.phone = phone
 if (!name) { addSheet(true); sheet.querySelector('#nm').focus(); return }
 const now = new Date(); const time = '18:' + String(40 + S.queue.length).padStart(2, '0')
 S.queue.push(person(nextId++, name, draft.svc.slice(), 'walk', time, !!phone))
 draft = null
 closeSheet(); render(false)
 const sc = main.querySelector('.scroll'); sc.scrollTop = sc.scrollHeight
}

function remove(id, noshow) {
 if (S.chair?.id === id) S.chair = null
 else S.queue = S.queue.filter(x => x.id !== id)
 closeSheet(); render(false)
}

document.addEventListener('click', e => {
 const t = e.target
 const call = t.closest('[data-call]')
 if (call) {
  e.stopPropagation()
  const r = findPerson(+call.dataset.call); closeSheet()
  if (r) snack(T.calling(esc(f(r.p))), false)
  return
 }
 const doEl = t.closest('[data-do]')
 if (doEl) {
  const id = +doEl.dataset.id
  ;({noshow: () => remove(id), remove: () => removeRow(id), confirmRemove: () => confirmSheet(id), moveSheet: () => moveSheet(id), move: () => { const i = S.queue.findIndex(x => x.id === id); movePerson(i, {up: i - 1, down: i + 1, second: 1}[doEl.dataset.mv]) }, addConfirm: submitAdd})[doEl.dataset.do]()
  return
 }
 const svc = t.closest('[data-svc]')
 if (svc) {
  draft.name = sheet.querySelector('#nm').value; draft.phone = sheet.querySelector('#ph').value
  const id = svc.dataset.svc
  draft.svc = draft.svc.includes(id) ? draft.svc.filter(x => x !== id) : [...draft.svc, id]
  const err = !!sheet.querySelector('.err'); addSheet(err)
  return
 }
 const tr = t.closest('[data-trash]')
 if (tr) { confirmSheet(+tr.dataset.trash); return }
 const act = t.closest('[data-act]')
 if (act) {
  ({
   next: doNext, undo, close: closeSheet,
   pause: () => { S.paused = !S.paused; render(false) },
   resume: () => { S.paused = false; render(false) },
   add: () => { closeSheet(); draft = null; addSheet(false) },
   list: listSheet,
   share: () => previewInvitation(lang, 'walkin'),
  })[act.dataset.act]()
  return
 }
 const pr = t.closest('[data-person]')
 if (pr) actionSheet(+pr.dataset.person)
})
render(false)
