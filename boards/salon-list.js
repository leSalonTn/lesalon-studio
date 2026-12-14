const stage = params.get('stage') === 'nolocation' ? 'nolocation' : 'normal'
const near = stage === 'normal'
const t = {
  title: L('Barbiers près de vous', 'Barbers near you', 'حلاقين قريبين منك'),
  search: L('Salon, quartier ou code', 'Salon, area or code', 'صالون، حي أو رمز'),
  chips: L(['Ouvert', 'Sans RDV', 'Libre aujourd’hui'], ['Open now', 'Walk-ins', 'Free today'], ['مفتوح الآن', 'بدون موعد', 'متاح اليوم']),
  sample: L('Salons fictifs', 'Sample salons', 'صالونات تجريبية'),
  locate: L('Voir les barbiers les plus proches', 'See the closest barbers', 'شوف أقرب الحلاقين'),
  enable: L('Activer la localisation', 'Turn on location', 'فعّل الموقع'),
}
const km = n => near ? ' · ' + L(String(n).replace('.', ',') + ' km', n + ' km', `<bdi>${n} كم</bdi>`) : ''
const salons = [
  ['S', L('Salon Karim', 'Salon Karim', 'صالون كريم'), L('La Marsa', 'La Marsa', 'المرسى'), 0.8, '4.7 (38)', L('3 en attente', '3 waiting', '3 في الانتظار')],
  ['S', L('Studio Sidi Bou', 'Studio Sidi Bou', 'ستوديو سيدي بو'), L('Sidi Bou Saïd', 'Sidi Bou Said', 'سيدي بوسعيد'), 1.4, '4.6 (27)', L('Pas d’attente', 'No wait', 'بدون انتظار')],
  ['C', L('Chez Hedi', 'Chez Hedi', 'عند الهادي'), L('Lac 2', 'Lac 2', 'البحيرة 2'), 3.1, '4.8 (64)', L('5 en attente', '5 waiting', '5 في الانتظار')],
  ['L', L('Les Ciseaux d’Or', 'Les Ciseaux d’Or', 'المقص الذهبي'), L('Menzah 6', 'Menzah 6', 'المنزه 6'), 4.2, '4.9 (103)', L('Libre 12:30', 'Free 12:30', 'متاح 12:30')],
  ['F', L('Fade Factory', 'Fade Factory', 'فايد فاكتوري'), L('Ariana', 'Ariana', 'أريانة'), 5.0, '4.5 (21)', L('Fermé · ouvre 9:00', 'Closed · opens 9:00', 'مغلق · يفتح 9:00'), true],
]
const row = ([letter, name, area, d, rating, badge, closed]) => `<div class="salon"><div class="avatar">${lang === 'ar' ? name[0] : letter}</div><div class="txt"><b>${name}</b><small><bdi>${area}</bdi>${km(d.toFixed(1))} · <bdi>★ ${rating}</bdi></small></div><span class="pill${closed ? ' off' : ''}">${badge}</span></div>`
$('#app').innerHTML = `
<div class="hd"><h1>${t.title}</h1><div class="search">${ic('search')}${t.search}</div>
<div class="chips">${t.chips.map((c, i) => `<button class="chip${i === 0 ? ' on' : ''}">${c}</button>`).join('')}</div></div>
${near ? '' : `<div class="locate"><span>${t.locate}</span><button>${t.enable}</button></div>`}
<div class="scroll"><div class="list">${salons.slice(0, near ? 5 : 4).map(row).join('')}<span class="note">${t.sample}</span></div></div>
${tabBar(0)}`
