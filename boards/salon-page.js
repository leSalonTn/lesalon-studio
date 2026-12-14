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
<div class="top"><button class="round" aria-label="${t.back}">${ic('back')}</button><div class="actions"><button class="round" aria-label="${t.share}">${ic('share')}</button><button class="round" aria-label="${t.fav}">${ic('heart')}</button></div></div>
<div class="head"><img src="../icons/${salon.img}.svg" alt=""><div class="info"><h1>${salon.name}</h1><span class="meta">${salon.meta}</span><span class="status${stage === 'closed' ? ' closed' : ''}">${stage === 'closed' ? t.closed : t.open}</span></div></div>
${walk}
<div class="scroll"><div class="body">${services}${times}</div></div>
<div class="cta">${cta}</div>`
document.title = salon.name + ' · ' + L('Page du salon', 'Salon page', 'صفحة الصالون')
