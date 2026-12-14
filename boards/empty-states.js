const stages = ['none', 'far', 'filter', 'welcome']
const stage = stages.includes(params.get('stage')) ? params.get('stage') : 'none'
const t = {
  title: L('Barbiers près de vous', 'Barbers near you', 'حلاقين قريبين منك'),
  search: L('Salon, quartier ou code', 'Salon, area or code', 'صالون، حي أو رمز'),
  chips: L(['Ouvert', 'Sans RDV', 'Libre aujourd’hui'], ['Open now', 'Walk-ins', 'Free today'], ['مفتوح الآن', 'بدون موعد', 'متاح اليوم']),
  invite: L('Inviter mon barbier', 'Invite my barber', 'ادعُ حلاقك'),
}
const header = filtered => `<div class="hd"><h1>${t.title}</h1><div class="search">${ic('search')}${t.search}</div><div class="chips">${t.chips.map((c, i) => `<button class="chip${filtered && i === 0 ? ' on' : ''}">${c}</button>`).join('')}</div></div>`
const mark = '<svg viewBox="0 0 120 120" aria-hidden="true" style="width:40px;height:40px;stroke:none"><g transform="translate(60 60)" fill="currentColor"><path d="M6 1 L-21 -48 L-30 -55 C-29 -42 -18 -16 -5 4 Z"/><path d="M-6 1 L21 -48 L30 -55 C29 -42 18 -16 5 4 Z"/><g stroke="currentColor" fill="none" stroke-linejoin="round"><path d="M-13 17 L0 -1 L13 17" stroke-width="11"/><circle cx="-22" cy="33" r="16" stroke-width="7.6"/><circle cx="22" cy="33" r="16" stroke-width="7.6"/><path d="M40 31 C45 35 51 33 54 29" stroke-width="4.6" stroke-linecap="round"/></g><circle r="6"/><circle r="3.4" fill="var(--tint)"/></g></svg>'
let html = ''
if (stage === 'none') {
  html = header(false) + `<div class="empty"><div class="disc">${mark}</div>
<h2>${L('leSalon démarre', 'leSalon is just starting', 'leSalon بدا توّا')}</h2>
<p>${L('Aucun barbier ne s’est encore inscrit près de chez vous. Invitez le vôtre, ou nous vous prévenons dès que le premier arrive.', 'No barber has joined in your area yet. Bring yours, or we’ll tell you when the first one joins.', 'ما فما حتى حلاق في منطقتك توّا. ادعُ حلاقك، ولا نعلموك كي يجي الأول.')}</p>
<div class="acts"><button class="btn">${ic('upload')}${t.invite}</button><button class="btn ghost">${ic('bell')}${L('Me prévenir', 'Notify me', 'نبّهني')}</button></div>
<button class="btn plain">${L('Je suis barbier · ajouter mon salon gratuitement', 'I’m a barber · add my salon free', 'أنا حلاق · أضف صالوني مجانًا')}</button></div>${tabBar(0)}`
}
if (stage === 'far') {
  const far = [['S', L('Salon Karim', 'Salon Karim', 'صالون كريم'), L('La Marsa', 'La Marsa', 'المرسى'), 14, L('3 en attente', '3 waiting', '3 في الانتظار')], ['C', L('Chez Hedi', 'Chez Hedi', 'عند الهادي'), L('Lac 2', 'Lac 2', 'البحيرة 2'), 17, L('Pas d’attente', 'No wait', 'بدون انتظار')]]
  html = header(false) + `<div class="scroll"><div class="far"><div class="empty"><div class="disc">${ic('pin')}</div>
<h2>${L('Pas encore de barbier leSalon près de vous', 'No barber on leSalon near you yet', 'ما فما حتى حلاق على leSalon قريب منك')}</h2>
<p>${L('Demandez à votre barbier de rejoindre leSalon. C’est gratuit pour lui, et vous réserverez sans appeler.', 'Ask your barber to join. It’s free for them, and you’ll book without calling.', 'اطلب من حلاقك ينضمّ. مجاني ليه، وتحجز بلا مكالمات.')}</p>
<div class="acts"><button class="btn">${ic('upload')}${t.invite}</button></div></div>
<h3>${L('Plus loin', 'Further away', 'أبعد')}</h3>
${far.map(([l, n, a, d, b]) => `<div class="salon"><div class="avatar">${lang === 'ar' ? n[0] : l}</div><div class="txt"><b>${n}</b><small><bdi>${a}</bdi> · ${L(d + ' km', d + ' km', `<bdi>${d} كم</bdi>`)}</small></div><span class="pill">${b}</span></div>`).join('')}
<span class="note">${L('Salons fictifs', 'Sample salons', 'صالونات تجريبية')}</span></div></div>${tabBar(0)}`
}
if (stage === 'filter') {
  html = header(true) + `<div class="empty filter"><div class="disc">${ic('clock')}</div>
<h2>${L('Aucun salon ouvert pour le moment', 'No salon is open right now', 'ما فماش صالون مفتوح توا')}</h2>
<p>${L('Le prochain ouvre à 9:00', 'The next one opens at 9:00', 'أقرب صالون يفتح على الساعة 9:00')}</p>
<div class="acts"><button class="btn ghost">${L('Effacer le filtre', 'Clear filter', 'امسح الفلتر')}</button></div></div>${tabBar(0)}`
}
if (stage === 'welcome') {
  const cards = [
    ['clock', L('Voir les créneaux libres', 'See free times', 'شوف الأوقات الفارغة'), L('Choisissez un créneau, sans aller-retour', 'Pick a slot, no back-and-forth', 'اختار وقت، بلا مراسلات')],
    ['users', L('Prenez votre tour de chez vous', 'Get your spot from home', 'خذ دورك من الدار'), L('Partez quand votre tour approche', 'Leave when it’s nearly your turn', 'اخرج كي يقرب دورك')],
    ['nophone', L('Sans coups de fil', 'No phone calls', 'بلا مكالمات'), L('Votre barbier confirme dans l’app', 'Your barber confirms in the app', 'الحلاق يؤكد في التطبيق')],
  ]
  html = `<div class="wel"><div><div class="brand">leSalon</div><p class="tag">${L('Votre barbier, sans coups de fil.', 'Your barber, without the phone calls.', 'حلاقك، بلا مكالمات.')}</p></div>
<div class="cards">${cards.map(([i, a, b]) => `<div class="card">${ic(i)}<div><b>${a}</b><small>${b}</small></div></div>`).join('')}</div></div>
<div class="wel-foot"><button class="btn">${L('Trouver un barbier', 'Find a barber', 'لقى حلاق')}</button><button class="btn ghost">${L('J’ai un salon', 'I run a salon', 'عندي صالون')}<small>${L('Gratuit · soyez le premier de votre quartier', 'Free · be the first in your area', 'مجاني · كن الأول في منطقتك')}</small></button></div><div class="bar"></div>`
}
$('#app').innerHTML = html
document.title = L('États vides', 'Empty states', 'حالات فارغة') + ' · leSalon'
