/* Favorites tab. variant a = same cards sorted by "useful now", b = ready-to-go cards, c = hero + compact rows.
   stage: guest | empty | list | undo | offline. Sample data only; nothing is saved. */
const variant = ['a', 'b', 'c'].includes(params.get('variant')) ? params.get('variant') : 'a'
const stage = ['guest', 'empty', 'list', 'undo', 'offline'].includes(params.get('stage')) ? params.get('stage') : 'list'
const t = {
  title: L('Favoris', 'Favorites', 'المفضلة'),
  sub: L('Disponibles d’abord', 'Available first', 'المتاحة أولًا'),
  offline: L('Reconnexion… statuts de <bdi>11:52</bdi>', 'Reconnecting… statuses from <bdi>11:52</bdi>', 'جارٍ إعادة الاتصال… حالة الساعة <bdi>11:52</bdi>'),
  removed: L('Retiré des favoris', 'Removed from favorites', 'تنحّى من المفضلة'),
  undo: L('Annuler', 'Undo', 'تراجع'),
  removeLabel: n => L(`Retirer ${n} des favoris`, `Remove ${n} from favorites`, `إزالة ${n} من المفضلة`),
  guestH: L('Retrouvez vos barbiers en un geste', 'Find your barbers in one tap', 'لقى حلاقك بلمسة'),
  guestP: L('Connectez-vous pour enregistrer vos salons préférés. Leur disponibilité s’affiche ici, en direct.', 'Sign in to save the salons you like. Their live availability shows up here.', 'سجّل الدخول باش تحفظ صالوناتك المفضلة. تلقى هنا حالتهم مباشرة.'),
  signIn: L('Se connecter', 'Sign in', 'تسجيل الدخول'),
  browse: L('Voir les salons', 'Browse salons', 'شوف الصالونات'),
  emptyH: L('Aucun favori pour l’instant', 'No favorites yet', 'ما عندكش مفضلة توّا'),
  emptyP: L('Touchez %h sur un salon pour le retrouver ici', 'Tap %h on a salon to find it here', 'المس %h على صالون باش تلقاه هنا'),
  find: L('Trouver un salon', 'Find a salon', 'لوّج على صالون'),
  getSpot: L('Prendre mon tour', 'Get my spot', 'خذ دورك'),
  request: L('Demander', 'Request', 'اطلب'),
  closedTom: L('Fermé · ouvre demain 9:00', 'Closed · opens tomorrow 9:00', 'مغلق · يفتح غدًا 9:00'),
  fastest: L('Le plus rapide', 'Fastest now', 'الأسرع توّا'),
  others: L('Autres favoris', 'Other favorites', 'مفضلة أخرى'),
  sample: L('Salons fictifs', 'Sample salons', 'صالونات تجريبية'),
  freeToday: L('Libre aujourd’hui', 'Free today', 'متاح اليوم'),
}
const km = n => L(String(n).replace('.', ',') + ' km', n + ' km', `<bdi>${n} كم</bdi>`)
const num = (fr, en, ar) => L(fr, en, ar)
/* kind: walk (open, walk-ins) | slot (open, appointments) | closed */
const DATA = [
  {id: 'karim', l: 'S', name: L('Salon Karim', 'Salon Karim', 'صالون كريم'), area: L('La Marsa', 'La Marsa', 'المرسى'), d: '0.8', r: '4.7 (38)', kind: 'walk', wait: 3},
  {id: 'sidi', l: 'S', name: L('Studio Sidi Bou', 'Studio Sidi Bou', 'ستوديو سيدي بو'), area: L('Sidi Bou Saïd', 'Sidi Bou Said', 'سيدي بوسعيد'), d: '1.4', r: '4.6 (27)', kind: 'walk', wait: 0},
  {id: 'hedi', l: 'C', name: L('Chez Hedi', 'Chez Hedi', 'عند الهادي'), area: L('Lac 2', 'Lac 2', 'البحيرة 2'), d: '3.1', r: '4.8 (64)', kind: 'walk', wait: 5},
  {id: 'ciseaux', l: 'L', name: L('Les Ciseaux d’Or', 'Les Ciseaux d’Or', 'المقص الذهبي'), area: L('Menzah 6', 'Menzah 6', 'المنزه 6'), d: '4.2', r: '4.9 (103)', kind: 'slot', slot: '12:30'},
  {id: 'fade', l: 'F', name: L('Fade Factory', 'Fade Factory', 'فايد فاكتوري'), area: L('Ariana', 'Ariana', 'أريانة'), d: '5.0', r: '4.5 (21)', kind: 'closed'},
]
/* "Useful now": open walk-ins by shortest wait, then soonest free slot today, then closed. */
const rank = s => s.kind === 'walk' ? s.wait : s.kind === 'slot' ? 100 : 1000
const sorted = DATA.slice().sort((a, b) => rank(a) - rank(b))
const waitTxt = n => n === 0 ? L('pas d’attente', 'no wait', 'بدون انتظار') : L(`${n} en attente`, `${n} waiting`, `${n} في الانتظار`)
const statusLine = s => s.kind === 'walk' ? `${L('Ouvert', 'Open', 'مفتوح')} · ${waitTxt(s.wait)}`
  : s.kind === 'slot' ? `${L('Libre à', 'Free at', 'متاح')} <bdi>${s.slot}</bdi>` : t.closedTom
const stCls = s => s.kind === 'closed' ? 'off' : s.kind === 'slot' ? 'slot' : ''
const meta = s => `<bdi>${s.area}</bdi> · ${km(s.d)} · <bdi>★ ${s.r}</bdi>`
const avatar = s => `<div class="avatar">${lang === 'ar' ? s.name[0] : s.l}</div>`
const heart = s => `<button class="hbtn" data-rm="${s.id}" aria-pressed="true" aria-label="${t.removeLabel(s.name)}">${ic('heart')}</button>`
const offline = stage === 'offline'

let favs = sorted.map(s => s.id)
let removed = null // {id, index}
let timer = null
if (stage === 'empty' || stage === 'guest') favs = []
if (stage === 'undo') { removed = {id: 'hedi', index: favs.indexOf('hedi')}; favs = favs.filter(i => i !== 'hedi') }
const get = id => DATA.find(s => s.id === id)

const rowA = s => `<div class="fav" data-id="${s.id}">${avatar(s)}<div class="txt"><b>${s.name}</b><small>${meta(s)}</small><span class="st ${stCls(s)}">${statusLine(s)}</span></div>${heart(s)}</div>`
const action = s => {
  if (s.kind === 'closed') return `<div class="closedbar">${ic('clock')}${t.closedTom}</div>`
  const dis = offline ? ' disabled' : ''
  if (s.kind === 'walk') return `<button class="go"${dis}><b>${t.getSpot}</b><small>${L('Ouvert', 'Open', 'مفتوح')} · ${waitTxt(s.wait)}</small></button>`
  return `<button class="go"${dis}><b>${t.request} <bdi>${s.slot}</bdi></b><small>${t.freeToday}</small></button>`
}
const cardB = s => `<div class="card" data-id="${s.id}"><div class="top row">${avatar(s)}<div class="txt"><b>${s.name}</b><small>${meta(s)}</small></div>${heart(s)}</div>${action(s)}</div>`
const heroC = s => `<div class="hero" data-id="${s.id}"><div class="tag">${ic('clock')}${t.fastest}</div><div class="top">${avatar(s)}<div class="txt"><b>${s.name}</b><small>${meta(s)}</small></div>${heart(s)}</div>${action(s)}</div>`
const miniC = s => `<div class="mini" data-id="${s.id}">${avatar(s)}<div class="txt"><b>${s.name}</b><span class="st ${stCls(s)}">${statusLine(s)}</span></div>${heart(s)}</div>`

function body() {
  if (stage === 'guest') return `<div class="empty"><div class="disc">${ic('heart')}</div><h2>${t.guestH}</h2><p>${t.guestP}</p><div class="acts"><button class="btn">${t.signIn}</button><button class="btn plain">${t.browse}</button></div></div>`
  if (!favs.length) return `<div class="empty"><div class="disc">${ic('heart')}</div><h2>${t.emptyH}</h2><p>${t.emptyP.replace('%h', ic('heart'))}</p><div class="acts"><button class="btn">${t.find}</button></div></div>`
  const list = favs.map(get)
  if (variant === 'a') return `<div class="scroll ${offline ? 'stale' : ''}"><div class="list pad">${list.map(rowA).join('')}<span class="note">${t.sample}</span></div></div>`
  if (variant === 'b') return `<div class="scroll ${offline ? 'stale' : ''}"><div class="cards">${list.map(cardB).join('')}<span class="note">${t.sample}</span></div></div>`
  const [first, ...rest] = list
  return `<div class="scroll ${offline ? 'stale' : ''}">${heroC(first)}${rest.length ? `<div class="h3">${t.others}</div><div class="rest">${rest.map(miniC).join('')}<span class="note">${t.sample}</span></div>` : ''}</div>`
}
function render() {
  const showHead = true
  const line = offline ? `<div class="live-line" role="status">${t.offline}</div>` : ''
  const sub = stage === 'guest' || !favs.length ? '' : `<span class="sub">${t.sub}</span>`
  $('#app').innerHTML = `<div class="hd"><h1>${t.title}</h1>${sub}</div>${line}${body()}${removed ? `<div class="toast" role="status"><span>${t.removed}</span><button data-undo>${t.undo}</button></div>` : ''}${tabBar(2)}`
}
function remove(id) {
  const index = favs.indexOf(id)
  const el = document.querySelector(`[data-id="${id}"]`)
  clearTimeout(timer)
  removed = {id, index}
  const finish = () => { favs = favs.filter(i => i !== id); render(); if (favs.length || true) timer = setTimeout(() => { removed = null; render() }, 4000) }
  if (el && !matchMedia('(prefers-reduced-motion: reduce)').matches) { el.classList.add('gone'); setTimeout(finish, 230) } else finish()
}
function undo() {
  clearTimeout(timer)
  if (!removed) return
  favs.splice(removed.index, 0, removed.id); removed = null; render()
}
$('#app').addEventListener('click', e => {
  const rm = e.target.closest('[data-rm]'); if (rm) return remove(rm.dataset.rm)
  if (e.target.closest('[data-undo]')) undo()
})
render()
document.title = t.title + ' · leSalon'
