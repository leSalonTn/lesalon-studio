const stages = ['both', 'appointments', 'walkins', 'closed', 'notimes']
const stage = stages.includes(params.get('stage')) ? params.get('stage') : 'both'
const salons = {
  karim: {img: 'salon-karim', name: L('Salon Karim', 'Salon Karim', 'صالون كريم'), meta: L('La Marsa · 0,8 km · ★ 4,7 (38)', 'La Marsa · 0.8 km · ★ 4.7 (38)', '<bdi>المرسى</bdi> · <bdi>0.8 كم</bdi> · <bdi>★ 4.7 (38)</bdi>')},
  ciseaux: {img: 'ciseaux', name: L('Les Ciseaux d’Or', 'Les Ciseaux d’Or', 'المقص الذهبي'), meta: L('Menzah 6 · 4,2 km · ★ 4,9 (103)', 'Menzah 6 · 4.2 km · ★ 4.9 (103)', '<bdi>المنزه 6</bdi> · <bdi>4.2 كم</bdi> · <bdi>★ 4.9 (103)</bdi>')},
  hedi: {img: 'chez-hedi', name: L('Chez Hedi', 'Chez Hedi', 'عند الهادي'), meta: L('Lac 2 · 3,1 km · ★ 4,8 (64)', 'Lac 2 · 3.1 km · ★ 4.8 (64)', '<bdi>البحيرة 2</bdi> · <bdi>3.1 كم</bdi> · <bdi>★ 4.8 (64)</bdi>')},
}
const salon = salons[{both: 'karim', appointments: 'ciseaux', walkins: 'hedi', closed: 'karim', notimes: 'ciseaux'}[stage]]
const t = {
  back: L('Retour', 'Back', 'رجوع'), share: L('Partager', 'Share', 'مشاركة'), fav: L('Favori', 'Favorite', 'المفضلة'),
  open: L('Ouvert · jusqu’à 20:00', 'Open · until 20:00', 'مفتوح · حتى 20:00'),
  closed: L('Fermé aujourd’hui · ouvre demain 09:00', 'Closed today · opens tomorrow 09:00', 'مغلق اليوم · يفتح غدًا 09:00'),
  walk: L('Sans RDV', 'Walk-ins', 'بدون موعد'),
  waiting3: L('3 en attente', '3 waiting', '3 في الانتظار'),
  waiting5: L('5 en attente', '5 waiting', '5 في الانتظار'),
  getSpot: L('Prendre mon tour', 'Get my spot', 'خذ دورك'),
  hint: L('Vous serez prévenu quand vous êtes 2e', 'We’ll tell you when you’re 2nd', 'نعلموك كي تولّي الثاني'),
  walkOff: L('Indisponible aujourd’hui', 'Unavailable today', 'غير متاح اليوم'),
  services: L('Prestations', 'Services', 'الخدمات'),
  pick: L('Choisir un horaire', 'Pick a time', 'اختر الوقت'),
  noTimes: L('Plus d’horaire ce jour-là', 'No times left on this day', 'ما عاد فما وقت في النهار هذا'),
  tryOther: L('Essayez une autre date.', 'Try another date.', 'جرّب تاريخ آخر.'),
  today: L('Aujourd’hui', 'Today', 'اليوم'), tomorrow: L('Demain', 'Tomorrow', 'غدًا'),
}
const svc = [
  [L('Coupe homme', 'Men’s haircut', 'حلاقة رجالية'), 30, 15],
  [L('Barbe', 'Beard trim', 'لحية'), 15, 8],
  [L('Coupe + barbe', 'Haircut + beard', 'حلاقة + لحية'), 45, 20],
]
const dayNames = L(['mar.', 'mer.', 'jeu.'], ['Tue', 'Wed', 'Thu'], ['الثلاثاء', 'الأربعاء', 'الخميس'])
const dayChip = (label, on, off) => `<button class="day${on ? ' on' : ''}"${off ? ' disabled' : ''}>${label}</button>`
const slots = (list, on) => `<div class="times" dir="ltr">${list.map(s => `<button class="time${s === on ? ' on' : ''}"><bdi>${s}</bdi></button>`).join('')}</div>`
const services = `<h2>${t.services}</h2><div>${svc.map(([n, d, p], i) => `<button class="svc"><span class="box${i ? '' : ' on'}">${i ? '' : ic('check')}</span><span class="txt"><b>${n}</b><small>${mins(d)}</small></span><span class="price">${money(p)}</span></button>`).join('')}</div>`
let walk = ''
if (stage === 'both') walk = `<div class="walk"><div><div class="lbl">${t.walk}</div><div class="num">${t.waiting3}</div></div><button class="btn ghost">${t.getSpot}</button></div>`
if (stage === 'walkins') walk = `<div class="walk big"><span class="lbl">${t.walk}</span><span class="num">${t.waiting5}</span><span class="hint">${t.hint}</span></div>`
if (stage === 'closed') walk = `<div class="walk off"><div><div class="lbl">${t.walk}</div><div class="num">${t.walkOff}</div></div></div>`
let times = ''
let cta = ''
const sample = ['14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00']
if (stage === 'both' || stage === 'appointments') {
  times = `<h2>${t.pick}</h2><div class="days">${dayChip(t.today, true)}${dayNames.map((d, i) => dayChip(d + ' ' + (15 + i))).join('')}</div>${slots(sample, '15:30')}`
  cta = `<button class="btn">${L('Demander', 'Request', 'اطلب')} <bdi>15:30</bdi> · ${money(15)}</button>`
}
if (stage === 'closed') {
  times = `<h2>${t.pick}</h2><div class="days">${dayChip(t.today, false, true)}${dayChip(t.tomorrow, true)}${dayNames.slice(1).map((d, i) => dayChip(d + ' ' + (16 + i))).join('')}</div>${slots(['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30'], '09:30')}`
  cta = `<button class="btn">${L('Demander', 'Request', 'اطلب')} <bdi>09:30</bdi> · ${money(15)}</button>`
}
if (stage === 'notimes') {
  times = `<h2>${t.pick}</h2><div class="days">${dayChip(t.today, true)}${dayNames.map((d, i) => dayChip(d + ' ' + (15 + i))).join('')}</div><section class="none"><img alt="" src="../icons/no-times.png"><strong>${t.noTimes}</strong><p>${t.tryOther}</p></section>`
  cta = `<button class="btn" disabled>${t.pick} · ${money(15)}</button>`
}
if (stage === 'walkins') cta = `<button class="btn">${t.getSpot} · ${money(15)}</button>`
$('#app').innerHTML = `
<div class="top"><button class="round" aria-label="${t.back}">${ic('back')}</button><div class="actions"><button class="round" aria-label="${t.share}">${ic('share')}</button><button class="round" id="heart" aria-label="${t.fav}" aria-pressed="false">${ic('heart')}</button></div></div>
<div class="head"><img src="../icons/${salon.img}.svg" alt=""><div class="info"><h1>${salon.name}</h1><span class="meta">${salon.meta}</span><span class="status${stage === 'closed' ? ' closed' : ''}">${stage === 'closed' ? t.closed : t.open}</span></div></div>
${walk}
<div class="scroll"><div class="body">${services}${times}</div></div>
<div class="cta">${cta}</div>`
document.title = salon.name + ' · ' + L('Page du salon', 'Salon page', 'صفحة الصالون')

/* Heart: save / unsave with a toast. heart = off | saved | added | removed | sheet (guest), set by the Favorites board. */
const heartMode = params.get('heart') || 'off'
const guest = heartMode === 'sheet' || params.get('guest') === '1'
const h = {
  add: L('Ajouté aux favoris', 'Added to favorites', 'تزاد للمفضلة'), rem: L('Retiré des favoris', 'Removed from favorites', 'تنحّى من المفضلة'),
  see: L('Voir', 'View', 'شوف'), undo: L('Annuler', 'Undo', 'تراجع'),
  addLbl: L('Ajouter aux favoris', 'Add to favorites', 'زيد للمفضلة'), remLbl: L('Retirer des favoris', 'Remove from favorites', 'احذف من المفضلة'),
  sheetT: L('Se connecter pour ajouter ce salon aux favoris', 'Sign in to save this salon', 'سجّل الدخول باش تزيد الصالون للمفضلة'),
  apple: L('Se connecter avec Apple', 'Sign in with Apple', 'تسجيل الدخول باستخدام Apple'), google: L('Continuer avec Google', 'Continue with Google', 'المتابعة باستخدام Google'),
  mail: L('Continuer par e-mail', 'Continue with email', 'المتابعة بالبريد الإلكتروني'), close: L('Fermer', 'Close', 'إغلاق'),
}
let saved = ['saved', 'added'].includes(heartMode), signedIn = !guest, toast = heartMode === 'added' ? 'add' : heartMode === 'removed' ? 'rem' : '', sheet = heartMode === 'sheet', hold = !!toast, pop = false, toastTimer
const googleSvg = '<svg viewBox="0 0 24 24" style="stroke:none;fill:none"><path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.57c2.09-1.92 3.27-4.75 3.27-8.09Z"/><path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.99.66-2.25 1.05-3.72 1.05-2.86 0-5.29-1.93-6.16-4.53H2.16v2.84A11 11 0 0 0 12 23Z"/><path fill="#fbbc05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.16a11 11 0 0 0 0 9.88Z"/><path fill="#ea4335" d="M12 5.37c1.62 0 3.06.56 4.2 1.64l3.15-3.15A10.57 10.57 0 0 0 12 1a11 11 0 0 0-9.84 6.06L5.84 9.9A6.57 6.57 0 0 1 12 5.37Z"/></svg>'
const xIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
const mailIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3zM3 6l9 7 9-7"/></svg>'
function paintHeart() {
  const b = $('#heart')
  b.classList.toggle('fav-on', saved)
  b.setAttribute('aria-pressed', saved)
  b.setAttribute('aria-label', saved ? h.remLbl : h.addLbl)
  if (pop) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); pop = false }
  document.querySelector('.toast')?.remove(); document.querySelector('.scrim')?.remove(); document.querySelector('.sheet')?.remove()
  const app = $('#app')
  if (toast) app.insertAdjacentHTML('beforeend', `<div class="toast" role="status"><span>${toast === 'add' ? h.add : h.rem}</span><button data-act="${toast}">${toast === 'add' ? h.see : h.undo}</button></div>`)
  if (sheet) app.insertAdjacentHTML('beforeend', `<div class="scrim"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="${h.sheetT}"><div class="grab"></div><button class="x" data-act="close" aria-label="${h.close}">${xIcon}</button><h2>${h.sheetT}</h2><div class="who"><img alt="" src="../icons/${salon.img}.svg"><div><b>${salon.name}</b><small>${salon.meta}</small></div></div>${document.documentElement.dataset.platform === 'ios' ? `<button class="sb apple" data-act="signin"><span aria-hidden="true"></span>${h.apple}</button>` : ''}<button class="sb" data-act="signin">${googleSvg}${h.google}</button><button class="sb main" data-act="signin">${mailIcon}${h.mail}</button></div>`)
}
function flash(kind) {
  clearTimeout(toastTimer); toast = kind; hold = false; paintHeart()
  toastTimer = setTimeout(() => { toast = ''; paintHeart() }, 4000)
}
$('#app').addEventListener('click', e => {
  const act = e.target.closest('[data-act]')?.dataset.act
  if (e.target.closest('#heart')) {
    if (!signedIn) { sheet = true; return paintHeart() }
    saved = !saved; pop = true; flash(saved ? 'add' : 'rem'); return
  }
  if (act === 'close') { sheet = false; return paintHeart() }
  if (act === 'signin') { sheet = false; signedIn = true; saved = true; pop = true; return flash('add') }
  if (act === 'rem') { saved = true; pop = true; clearTimeout(toastTimer); toast = ''; return paintHeart() }
  if (act === 'add') { clearTimeout(toastTimer); toast = ''; paintHeart() }
})
paintHeart()
