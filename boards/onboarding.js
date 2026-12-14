// Barber onboarding · design-only prototype (approved option A, three steps). Sample data only, nothing is saved.
// Uses screen-kit.js for params, lang, L, $ and ic. Large text comes from switches.js (zoom).
const stage = params.get('stage') || 'start'
const esc = v => String(v).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c])
const nb = '&nbsp;'
const ltr = v => `<bdi dir="ltr">${v}</bdi>`
const P = {
 back: '<path d="M15 6l-6 6 6 6"/>', chev: '<path d="m9 6 6 6-6 6"/>', plus: '<path d="M12 5v14M5 12h14"/>',
 check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', x: '<path d="m6 6 12 12M6 18 18 6"/>',
 calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4m-8 7h2m4 0h2m-8 3h2"/>',
 users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
 pin: '<path d="M12 21s-6-5.5-6-10.5a6 6 0 0 1 12 0C18 15.5 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/>',
 alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.2v.1"/>',
 share: '<path d="M12 15V3m0 0L8 7m4-4 4 4M5 12v8h14v-8"/>',
 qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 17h4v4h-4"/>',
 mail: '<path d="M3 5h18v14H3z M3 6l9 7 9-7"/>',
}
const s = (k, cls) => `<svg viewBox="0 0 24 24" aria-hidden="true"${cls ? ` class="${cls}"` : ''}>${P[k]}</svg>`
const GOOGLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.57c2.09-1.92 3.27-4.75 3.27-8.09Z"/><path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.99.66-2.25 1.05-3.72 1.05-2.86 0-5.29-1.93-6.16-4.53H2.16v2.84A11 11 0 0 0 12 23Z"/><path fill="#fbbc05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.16a11 11 0 0 0 0 9.88Z"/><path fill="#ea4335" d="M12 5.37c1.62 0 3.06.56 4.2 1.64l3.15-3.15A10.57 10.57 0 0 0 12 1a11 11 0 0 0-9.84 6.06L5.84 9.9A6.57 6.57 0 0 1 12 5.37Z"/></svg>'
const ios = root.dataset.platform === 'ios'

// ---------- copy ----------
const t = {
 back: L('Retour','Back','رجوع'),
 have: L('J’ai déjà un compte','I already have an account','لدي حساب بالفعل'),
 close: L('Fermer','Close','إغلاق'),
 title: L('Votre salon','Your salon','صالونك'),
 typeL: L('Type de salon','Salon type','نوع الصالون'),
 typeCap: L('Sert seulement à proposer des services. Vos clients ne le voient pas.','Only used to suggest services. Your clients don’t see it.','يُستعمل فقط لاقتراح الخدمات. لا يراه حرفاؤك.'),
 men: L('Hommes','Men','رجال'), women: L('Femmes','Women','نساء'), both: L('Les deux','Both','الاثنين'),
 svcH: L('Vos services','Your services','خدماتك'),
 svcHint: L('Cochez ce que vous faites. Les prix sont des exemples : mettez les vôtres.','Tick what you offer. Prices are examples: set your own.','حدّد ما تقدّمه. الأسعار أمثلة: ضع أسعارك.'),
 addSvc: L('Ajouter un service','Add a service','إضافة خدمة'),
 editHint: L('Touchez un nom pour modifier le service.','Tap a name to edit the service.','المس الاسم لتعديل الخدمة.'),
 price: L('Prix','Price','السعر'), dt: L('DT','DT','د.ت'),
 needPrice: L('Entrez un prix.','Enter a price.','أدخل السعر.'),
 needService: L('Cochez au moins un service.','Tick at least one service.','حدّد خدمة واحدة على الأقل.'),
 cont: L('Continuer','Continue','متابعة'), done: L('Terminé','Done','تم'),
 offerH: L('Ce que vous proposez','What you offer','ما تقدّمه'),
 appt: L('Rendez-vous','Appointments','المواعيد'),
 apptSub: L('Les clients demandent un créneau','Clients request a time slot','يطلب الحرفاء موعدًا'),
 walk: L('Sans RDV','Walk-ins','بدون موعد'),
 walkSub: L('Les clients prennent leur tour à distance','Clients get their spot remotely','يأخذ الحرفاء دورهم عن بُعد'),
 offerBoth: L('Rendez-vous et Sans RDV','Appointments and walk-ins','مواعيد وبدون موعد'),
 keepOne: L('Gardez au moins un des deux.','Keep at least one on.','أبقِ أحدهما على الأقل مفعّلًا.'),
 nameL: L('Nom du salon','Salon name','اسم الصالون'), namePh: L('Ex. Salon Karim','e.g. Salon Karim','مثال: صالون كريم'),
 needName: L('Entrez le nom du salon.','Enter the salon name.','أدخل اسم الصالون.'),
 cityL: L('Ville','City','المدينة'), cityPh: L('Ex. La Marsa','e.g. La Marsa','مثال: المرسى'),
 needCity: L('Entrez votre ville.','Enter your city.','أدخل مدينتك.'),
 usePos: L('Utiliser ma position actuelle','Use my current location','استخدام موقعي الحالي'),
 posOk: L('Position utilisée : La Marsa','Location used: La Marsa','تم استخدام الموقع: المرسى'),
 salonH: L('Votre salon','Your salon','صالونك'),
 hoursH: L('Horaires','Hours','أوقات العمل'),
 hoursEdit: L('Modifier les horaires','Edit hours','تعديل الأوقات'),
 createAcct: L('Créer mon compte','Create my account','إنشاء حسابي'),
 acctTitle: L('Créez votre compte pour publier votre salon','Create your account to publish your salon','أنشئ حسابك لنشر صالونك'),
 signinTitle: L('Connectez-vous','Sign in','سجّل الدخول'),
 signinSub: L('Si ce compte a déjà un salon, vous y arrivez directement.','If this account already has a salon, you go straight to it.','إذا كان لهذا الحساب صالون، ستنتقل إليه مباشرة.'),
 apple: L('Continuer avec Apple','Continue with Apple','المتابعة باستخدام Apple'),
 google: L('Continuer avec Google','Continue with Google','المتابعة باستخدام Google'),
 mail: L('Continuer par e-mail','Continue with email','المتابعة بالبريد الإلكتروني'),
 liveT: L('Votre salon est en ligne','Your salon is live','صالونك الآن على الإنترنت'),
 codeL: L('Votre code','Your code','رمزك'),
 codeNote: L('Partagez-le avec vos clients pour qu’ils retrouvent votre salon.','Share it with your clients so they can find your salon.','شاركه مع حرفائك ليجدوا صالونك.'),
 share: L('Partager','Share','مشاركة'), qr: L('Code QR','QR code','رمز QR'),
 goToday: L('Voir Aujourd’hui','Go to Today','الانتقال إلى «اليوم»'),
 backT: L('Bon retour','Welcome back','مرحبًا بعودتك'),
 backSub: L('Salon Karim est déjà lié à ce compte.','Salon Karim is already linked to this account.','صالون كريم مرتبط بهذا الحساب بالفعل.'),
 openToday: L('Ouvrir Aujourd’hui','Open Today','فتح «اليوم»'),
 edit: L('Modifier','Edit','تعديل'),
 sumT: L('Tout est prêt','All set','كل شيء جاهز'),
 sumSub: L('Vérifiez, puis créez votre compte pour publier.','Check, then create your account to publish.','راجع ثم أنشئ حسابك للنشر.'),
 greeting: L('Retour à l’accueil (aperçu)','Back to Welcome (preview)','الرجوع إلى الشاشة الأولى (معاينة)'),
 shared: L('Partage (aperçu)','Share (preview)','المشاركة (معاينة)'),
 saveB: L('Enregistrer','Save','حفظ'),
 delSvc: L('Supprimer le service','Delete service','حذف الخدمة'),
 svcName: L('Nom du service','Service name','اسم الخدمة'), cat: L('Catégorie','Category','الفئة'), dur: L('Durée','Duration','المدة'),
 needSvcName: L('Entrez un nom.','Enter a name.','أدخل اسمًا.'),
}
const mn = n => `${n} ${L('min','min','دق')}`
const cats = {
 coiffure: L('Coiffure','Haircut','حلاقة'), barbe: L('Barbe','Beard','لحية'), rasage: L('Rasage','Shave','الحلاقة بالموس'),
 coloration: L('Coloration','Coloring','صبغة'), soins: L('Soins cheveux','Hair care','العناية بالشعر'),
 evenement: L('Coiffure événement','Event styling','تسريحات المناسبات'), soin: L('Soin du visage','Facial','عناية بالوجه'), enfant: L('Enfant','Kids','أطفال'),
}
const SUG = {
 cutM: [L('Coupe homme','Men’s haircut','قص شعر رجالي'), 'coiffure'],
 fade: [L('Dégradé','Fade','تدريج'), 'coiffure'],
 beard: [L('Barbe','Beard','لحية'), 'barbe'],
 cutBeard: [L('Coupe + barbe','Haircut + beard','قص + لحية'), 'coiffure'],
 shave: [L('Rasage traditionnel','Traditional shave','حلاقة بالموس'), 'rasage'],
 kidsM: [L('Coupe enfant','Kids’ haircut','قص شعر الأطفال'), 'enfant'],
 brush: [L('Brushing','Blow-dry','براشينغ'), 'coiffure'],
 cutW: [L('Coupe femme','Women’s haircut','قص شعر نسائي'), 'coiffure'],
 cutBrush: [L('Coupe + brushing','Cut + blow-dry','قص + براشينغ'), 'coiffure'],
 color: [L('Couleur','Color','صبغة'), 'coloration'],
 hl: [L('Mèches / Balayage','Highlights / Balayage','ميش / بالاياج'), 'coloration'],
 keratin: [L('Lissage kératine','Keratin smoothing','كيراتين'), 'soins'],
 protein: [L('Soin protéine','Protein treatment','علاج بالبروتين'), 'soins'],
 chignon: [L('Chignon','Updo','شينيون'), 'evenement'],
}
const SETS = {
 men: [['cutM',30],['fade',30],['beard',15],['cutBeard',45],['shave',20],['kidsM',20]],
 women: [['brush',30],['cutW',45],['cutBrush',60],['color',90],['hl',120],['keratin',150],['protein',90],['chignon',60]],
 both: [['cutM',30],['cutW',45],['brush',30],['beard',15],['color',90],['kidsM',20]],
}
const sample = {cutM: '15', fade: '18', beard: '8', brush: '25', cutW: '30', cutBrush: '45', color: '70'}
// D82: starting prices from the Tunisian market research (D80), mid-range; the barber edits them. Kids' cut: estimate (no data found).
const DEFAULT_PRICE = {cutM: '15', fade: '20', beard: '10', cutBeard: '25', shave: '20', kidsM: '10',
 brush: '20', cutW: '40', cutBrush: '50', color: '80', hl: '200', keratin: '300', protein: '150', chignon: '80'}
const shortDays = L(['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'],['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],['الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت','الأحد'])
const days = L(['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'],['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],['الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت','الأحد'])
const std = ['09:00','19:00']

// ---------- state ----------
const S = {
 type: 'men', svcs: [], appt: true, walk: true, name: '', city: '', cityPos: false,
 hours: [std,std,std,std,std,std,null].map(r => r && [...r]), step: 0, sheet: null, show: false, done: null, ret: false, nid: 1,
}
const SCREENS = ['svc', 'salon', 'sum']
const priceOf = {}
function buildSvcs() {
 const custom = S.svcs.filter(x => x.custom)
 S.svcs = SETS[S.type].map(([k, dur], i) => ({key: k, name: SUG[k][0], cat: SUG[k][1], dur, on: i < 3, price: priceOf[k] ?? DEFAULT_PRICE[k] ?? ''})).concat(custom)
}
buildSvcs()
const validPrice = v => { const n = parseFloat(String(v).replace(',', '.')); return !isNaN(n) && n >= 0 }
const ticked = () => S.svcs.filter(x => x.on)
const missingPrices = () => ticked().filter(x => !validPrice(x.price))
const nameBad = () => S.show && !S.name.trim()
const cityBad = () => S.show && !S.city.trim()
const period = r => r ? ltr(r[2] ? `${r[0]} – ${r[2]} · ${r[3]} – ${r[1]}` : `${r[0]} – ${r[1]}`) : ''
const sameWeek = () => S.hours.slice(0,6).every(r => r && String(r) === String(S.hours[0])) && !S.hours[6]
const hoursSummary = () => sameWeek() ? `${L('Lun–Sam','Mon–Sat','الاثنين – السبت')} ${period(S.hours[0])} · ${shortDays[6]} ${L('fermé','closed','مغلق')}` : L('Horaires personnalisés','Custom hours','أوقات مخصصة')
const nSvc = n => n === 0 ? L('Aucun service','No service','لا خدمة') : L(`${n} service${n>1?'s':''}`, `${n} service${n>1?'s':''}`, n === 1 ? 'خدمة واحدة' : n === 2 ? 'خدمتان' : n <= 10 ? `${n} خدمات` : `${n} خدمة`)
const nSel = n => L(`${n} sélectionné${n>1?'s':''}`, `${n} selected`, `${n} محدّدة`)
const offerText = () => S.appt && S.walk ? t.offerBoth : S.appt ? t.appt : t.walk
const typeText = () => t[S.type]

// ---------- pieces ----------
const topbar = (n, total) => `<header class="top"><button class="round back" data-act="back" aria-label="${t.back}">${s('back')}</button><span class="prog"><bdi dir="ltr">${n}/${total}</bdi></span></header><div class="track" role="progressbar" aria-label="${n}/${total}" aria-valuemin="1" aria-valuemax="${total}" aria-valuenow="${n}"><i style="width:${n/total*100}%"></i></div>`
const dock = (label, act, status, extra) => `<div class="dock">${status || ''}<button class="btn" data-act="${act}">${label}</button>${extra || ''}</div>`
const seg = () => `<div class="seg" role="group" aria-label="${t.typeL}">${['men','women','both'].map(k => `<button data-act="type" data-v="${k}" aria-pressed="${S.type === k}">${t[k]}</button>`).join('')}</div>`
const errLine = (txt, cls) => `<p class="${cls}" role="alert">${s('alert')}<span>${txt}</span></p>`

function svcRow(x) {
 const bad = S.show && x.on && !validPrice(x.price)
 return `<div class="svc ${x.on ? 'on' : ''} ${bad ? 'err' : ''}" data-k="${x.key}">
  <label class="chk"><input type="checkbox" data-act="tick" data-k="${x.key}" ${x.on ? 'checked' : ''} aria-label="${esc(x.name)}">${s('check')}</label>
  <button class="sname" data-act="edit-svc" data-k="${x.key}"><b>${esc(x.name)}</b><small>${cats[x.cat]} · ${mn(x.dur)}</small></button>
  ${x.on ? `<span class="pbox"><input class="pin" data-k="${x.key}" inputmode="decimal" enterkeyhint="done" autocomplete="off" placeholder="${t.price}" value="${esc(x.price)}" aria-label="${t.price} · ${esc(x.name)}" ${bad ? `aria-invalid="true"` : ''}><em>${t.dt}</em></span>` : ''}
  <p class="rerr" role="alert" ${bad ? '' : 'hidden'}>${s('alert')}<span>${t.needPrice}</span></p></div>`
}
const svcBlock = () => `<h2 class="sec" id="sec-svc">${t.svcH}<em>${nSel(ticked().length)}</em></h2><p class="cap">${t.svcHint}</p>
 <div class="group" id="svcList">${S.svcs.map(svcRow).join('')}<button class="add" data-act="add-svc">${s('plus')}${t.addSvc}</button></div>
 <p class="listerr-host">${S.show && ticked().length === 0 ? errLine(t.needService, 'listerr') : ''}</p>
 <p class="cap">${t.editHint}</p>`
const offerCard = (k, icon, title, sub) => `<button class="card" role="checkbox" aria-checked="${S[k]}" data-act="offer" data-v="${k}"><span class="ico">${s(icon)}</span><span class="tx"><b>${title}</b><small>${sub}</small></span><span class="tick">${s('check')}</span></button>`
const offerBlock = () => `<div class="cards">${offerCard('appt','calendar',t.appt,t.apptSub)}${offerCard('walk','users',t.walk,t.walkSub)}</div><p class="hint" id="keepOne" role="status" hidden>${t.keepOne}</p>`
const fields = () => `<label class="fld"><span class="l">${t.nameL}</span><input class="in ${nameBad() ? 'bad' : ''}" id="fName" value="${esc(S.name)}" placeholder="${t.namePh}" autocomplete="off" enterkeyhint="next" ${nameBad() ? 'aria-invalid="true"' : ''}></label>
 <div class="ferr" id="eName" role="alert" ${nameBad() ? '' : 'hidden'}>${s('alert')}<span>${t.needName}</span></div>
 <label class="fld"><span class="l">${t.cityL}</span><input class="in ${cityBad() ? 'bad' : ''}" id="fCity" value="${esc(S.city)}" placeholder="${t.cityPh}" autocomplete="off" enterkeyhint="done" ${cityBad() ? 'aria-invalid="true"' : ''}></label>
 <div class="ferr" id="eCity" role="alert" ${cityBad() ? '' : 'hidden'}>${s('alert')}<span>${t.needCity}</span></div>
 <button class="pos ${S.cityPos ? 'done' : ''}" data-act="pos">${s('pin')}${S.cityPos ? t.posOk : t.usePos}</button>`
const hoursRow = () => `<div class="group"><button class="li" data-act="hours"><span class="rt"><b>${t.hoursH}</b><small>${hoursSummary()}</small></span>${s('chev', 'chev')}</button></div>`

// screens
function screen(id) {
 const n = SCREENS.indexOf(id) + 1, total = 3
 if (id === 'svc') return `${topbar(n, total)}<div class="scroll"><h1>${t.title}</h1>${seg()}<p class="cap">${t.typeCap}</p>${svcBlock()}</div>${dock(t.cont, 'next', '', `<button class="btn plain have2" data-act="have">${t.have}</button>`)}`
 if (id === 'salon') return `${topbar(n, total)}<div class="scroll"><h1>${L('Nom, lieu et horaires','Name, place and hours','الاسم والمكان والأوقات')}</h1>${fields()}<h2 class="sec">${t.offerH}</h2>${offerBlock()}<h2 class="sec">${t.hoursH}</h2>${hoursRow()}</div>${dock(S.ret ? t.done : t.cont, 'next')}`
 return summary(n, total)
}
function summary(n, total) {
 const row = (label, val, sub, go) => `<div class="li"><span class="rt"><small>${label}</small><b>${val}</b>${sub ? `<span class="sm">${sub}</span>` : ''}</span><button class="edit" data-act="goto" data-v="${go}" aria-label="${t.edit} · ${label}">${t.edit}</button></div>`
  return `${topbar(n, total)}<div class="scroll recap"><h1>${t.sumT}</h1><p class="sub">${t.sumSub}</p><div class="group" style="margin-top:20px">
  ${row(t.salonH, `${esc(S.name || '—')} · ${esc(S.city || '—')}`, '', 'salon')}
  ${row(t.offerH, offerText(), '', 'salon')}
  ${row(t.svcH, nSvc(ticked().length), typeText(), 'svc')}
  ${row(t.hoursH, hoursSummary(), '', 'salon')}</div></div>${dock(t.createAcct, 'acct')}`
}
function live() {
 return `<div class="live"><div class="ok">${s('check')}</div><h1>${t.liveT}</h1><p class="sub">${esc(S.name || 'Salon Karim')} · ${esc(S.city || 'La Marsa')}</p>
  <div class="codecard"><small>${t.codeL}</small><strong>${ltr('494' + nb + '605')}</strong><p>${t.codeNote}</p></div>
  <div class="pair"><button class="btn sec2" data-act="share">${s('share')}${t.share}</button><button class="btn sec2" data-act="qr">${s('qr')}${t.qr}</button></div></div>
  ${dock(t.goToday, 'today')}`
}
function existing() {
 return `<div class="live"><div class="ok">${s('check')}</div><h1>${t.backT}</h1><p class="sub">${t.backSub}</p></div>${dock(t.openToday, 'today')}`
}
function view() {
  if (S.done === 'live') return live()
  if (S.done === 'back') return existing()
  return screen(SCREENS[S.step])
}

// ---------- sheets ----------
const xBtn = `<button class="x" data-act="close-sheet" aria-label="${t.close}">${s('x')}</button>`
const shead = (title, sub) => `<div class="handle"></div><div class="shead"><h2 class="alx" id="sT">${title}</h2>${xBtn}</div>${sub ? `<p class="sub" style="margin-top:6px">${sub}</p>` : ''}`
function openSheet(kind) { S.sheet = kind; paintSheet() }
function closeSheet() { S.sheet = null; $('#host').innerHTML = '' }
function paintSheet() {
 const k = S.sheet
 let body = ''
 if (k === 'acct' || k === 'signin') {
  body = `${shead(k === 'acct' ? t.acctTitle : t.signinTitle, k === 'signin' ? t.signinSub : '')}
   <div class="provs">${ios ? `<button class="btn prov apple" data-act="provider"><span class="ap" aria-hidden="true"></span>${t.apple}</button>` : ''}<button class="btn prov" data-act="provider">${GOOGLE}${t.google}</button><button class="btn prov mail" data-act="provider">${s('mail')}${t.mail}</button></div>`
 } else if (k === 'qr') body = qrSheet()
 else if (k === 'svc') body = svcSheet()
 else if (k === 'hours') body = hoursSheet()
 $('#host').innerHTML = `<div class="scrim" data-act="scrim"></div><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sT">${body}</div>`
 bindSheet()
}
function qrSvg() {
 const n = 25, cells = []; let seed = 494605
 const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
 const finder = (x, y) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7)
 for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { if (finder(x, y)) continue; if (rnd() > .52) cells.push(`<rect x="${x}" y="${y}" width="1" height="1"/>`) }
 const fz = (x, y) => `<path d="M${x} ${y}h7v7h-7z M${x+1} ${y+1}v5h5v-5z" fill-rule="evenodd"/><rect x="${x+2}" y="${y+2}" width="3" height="3"/>`
 return `<svg class="qrImg" viewBox="-2 -2 ${n+4} ${n+4}" role="img" aria-label="${t.qr}"><rect x="-2" y="-2" width="${n+4}" height="${n+4}" fill="#fff"/><g fill="#000">${cells.join('')}${fz(0,0)}${fz(n-7,0)}${fz(0,n-7)}</g></svg>`
}
const qrSheet = () => `${shead(L('Mon code QR','My QR code','رمز QR الخاص بي'))}<div class="sbody"><div class="qrBox">${qrSvg()}<b>${esc(S.name || 'Salon Karim')}</b><span>${t.codeL.replace(/^./, c => c)} ${ltr('494' + nb + '605')}</span><small>${L('Montrez-le à vos clients : ils le scannent avec l’appareil photo pour ouvrir votre salon.','Show it to your clients: they scan it with the camera to open your salon.','اعرضه على حرفائك: يمسحونه بالكاميرا لفتح صالونك.')}</small></div></div>`

// service sheet
let sv = null
function openService(key) {
 const x = S.svcs.find(v => v.key === key)
 sv = x ? {key, name: x.name, cat: x.cat, dur: x.dur, edit: true} : {key: null, name: '', cat: 'coiffure', dur: 30, edit: false}
 openSheet('svc'); if (!x) $('#svName')?.focus()
}
const pickSel = (id, opts, val, label) => `<span class="pick"><select id="${id}" aria-label="${label}">${opts.map(([v, l]) => `<option value="${v}" ${String(v) === String(val) ? 'selected' : ''}>${l}</option>`).join('')}</select>${s('chev')}</span>`
function svcSheet() {
 return `${shead(sv.edit ? L('Modifier le service','Edit service','تعديل الخدمة') : t.addSvc)}<div class="sbody">
  <label class="fld"><span class="l">${t.svcName}</span><input class="in" id="svName" value="${esc(sv.name)}" autocomplete="off"></label>
  <div class="two"><label class="fld"><span class="l">${t.cat}</span>${pickSel('svCat', Object.entries(cats), sv.cat, t.cat)}</label>
  <label class="fld"><span class="l">${t.dur}</span>${pickSel('svDur', Array.from({length: 48}, (_, i) => [(i+1)*5, mn((i+1)*5)]), sv.dur, t.dur)}</label></div>
  <div class="err" id="svErr" role="alert"></div></div>
  <button class="btn" data-act="save-svc">${t.saveB}</button>${sv.edit ? `<button class="btn plain" style="color:var(--red)" data-act="del-svc">${t.delSvc}</button>` : ''}`
}
function saveService() {
 const name = $('#svName').value.trim()
 if (!name) { $('#svErr').textContent = t.needSvcName; return }
 const cat = $('#svCat').value, dur = Number($('#svDur').value)
 if (sv.edit) Object.assign(S.svcs.find(v => v.key === sv.key), {name, cat, dur})
 else S.svcs.push({key: 'c' + S.nid++, custom: true, name, cat, dur, on: true, price: ''})
 closeSheet(); render(true)
 if (!sv.edit) { const ins = document.querySelectorAll('.pin'); ins[ins.length - 1]?.focus() }
}

// hours sheet (weekly part of the Salon tab sheet)
const hc = {
 title: L('Horaires du salon','Salon hours','أوقات العمل'), note: L('Horaires de chaque semaine','Hours for every week','أوقات العمل لكل أسبوع'),
 from: L('Ouverture','Opens','الفتح'), to: L('Fermeture','Closes','الإغلاق'), save: t.saveB, done: L('Valider','Done','تأكيد'),
 invalid: L('La fermeture doit suivre l’ouverture.','Closing time must be after opening.','يجب أن يكون الإغلاق بعد الفتح.'),
 repeat: L('Ce changement se répète chaque semaine.','This change repeats every week.','يتكرّر هذا التغيير كل أسبوع.'),
 openDay: L('Jour d’ouverture','Open on this day','يوم عمل'), closed: L('Fermé','Closed','مغلق'),
 addRange: L('Ajouter une réouverture','Add a reopening','إضافة إعادة فتح'), reopen: L('Réouverture','Reopens','إعادة الفتح'),
 removeReopen: L('Retirer la réouverture','Remove the reopening','إزالة إعادة الفتح'),
 rangeAfter: L('La réouverture doit être après la fermeture.','Reopening must be after closing.','يجب أن تكون إعادة الفتح بعد الإغلاق.'),
}
const times15 = Array.from({length: 96}, (_, i) => String(Math.floor(i/4)).padStart(2,'0') + ':' + String(i%4*15).padStart(2,'0'))
let week, editing, draft, enabled
const changedDay = i => String(week[i]) !== String(S.hours[i])
const hfield = (label, i) => `<label>${label}<select dir="ltr" data-time="${i}">${times15.map(v => `<option ${v === draft[i] ? 'selected' : ''}>${v}</option>`).join('')}</select></label>`
function hoursSheet() {
 const day = editing !== null
 const list = days.map((name, i) => `<button class="dayrow" data-day="${i}"><span>${name}</span><span>${week[i] ? period(week[i]) : hc.closed}</span>${s('chev', 'chev')}</button>`).join('')
 return `${shead(day ? days[editing] : hc.title)}${day ? `<label class="toggleDay">${hc.openDay}<span class="sw"><input type="checkbox" role="switch" id="hrOpen" ${enabled ? 'checked' : ''} aria-label="${hc.openDay}"><i></i></span></label>` : `<p class="cap" style="margin-top:2px">${hc.note}</p>`}
  <div class="sbody">${day ? `${enabled ? (draft[2]
   ? `<div class="times">${hfield(hc.from,0)}${hfield(hc.to,2)}</div><div class="times">${hfield(hc.reopen,3)}${hfield(hc.to,1)}</div><button class="link danger" data-act="drop-range">${hc.removeReopen}</button>`
   : `<div class="times">${hfield(hc.from,0)}${hfield(hc.to,1)}</div><button class="link" data-act="add-range">+ ${hc.addRange}</button>`) : ''}<p class="cap">${hc.repeat}</p>` : list}</div>
  <div class="err" id="hrErr" role="alert"></div><button class="btn" id="hrBtn" data-act="${day ? 'day-done' : 'hours-save'}">${day ? hc.done : hc.save}</button>`
}
function hvalidate() {
 let msg = ''
 if (editing !== null && enabled) { const [from, to, bf, bt] = draft; msg = to <= from ? hc.invalid : (bf && (bt <= bf || bf <= from || bt >= to)) ? hc.rangeAfter : '' }
 $('#hrErr').textContent = msg
 $('#hrBtn').disabled = !!msg || (editing === null && !week.some((_, i) => changedDay(i)))
}
function redrawHours() {
 $('#host .sheet').innerHTML = hoursSheet(); bindSheet(); hvalidate()
}
function openHours() { week = S.hours.slice(); editing = null; openSheet('hours'); hvalidate() }

// ---------- behaviour ----------
let toastT
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => el.hidden = true, 2200) }
function render(keep) {
 const sc = $('.scroll') || $('.live'), top = keep && sc ? sc.scrollTop : 0
 $('#app').innerHTML = view()
 const n = $('.scroll'); if (n) n.scrollTop = top
}
function scrollToFirstError() {
 const el = document.querySelector('.svc.err, .in.bad, .listerr')
 el?.scrollIntoView({block: 'center'})
}
function refreshErrors() {
 if (!S.show) return
 document.querySelectorAll('.svc').forEach(r => {
  const x = S.svcs.find(v => v.key === r.dataset.k), bad = x && x.on && !validPrice(x.price)
  r.classList.toggle('err', bad); r.querySelector('.rerr').hidden = !bad
  const inp = r.querySelector('.pin'); if (inp) bad ? inp.setAttribute('aria-invalid', 'true') : inp.removeAttribute('aria-invalid')
 })
 const set = (id, eid, bad) => { $(id)?.classList.toggle('bad', bad); if ($(eid)) $(eid).hidden = !bad }
 set('#fName', '#eName', !S.name.trim()); set('#fCity', '#eCity', !S.city.trim())
}
const okSvc = () => ticked().length > 0 && !missingPrices().length
const okSalon = () => S.name.trim() && S.city.trim()
function validate(id) {
 if (id === 'svc') return okSvc()
 if (id === 'salon') return okSalon()
 return true
}
function go(to) { S.step = to; S.show = false; render(false); if (SCREENS[S.step] === 'sum') openSheet('acct') }
function next() {
 const id = SCREENS[S.step]
 if (!validate(id)) { S.show = true; render(true); scrollToFirstError(); return }
 if (S.ret) { S.ret = false; return go(SCREENS.indexOf('sum')) }
 go(S.step + 1)
}
function acct() {
 openSheet('acct')
}
const actions = {
 back() { if (S.done) return; if (S.step === 0) return toast(t.greeting); S.ret = false; go(S.step - 1) },
 have() { openSheet('signin') },
 type(el) { const k = el.dataset.v; if (S.type !== k) { S.svcs.forEach(x => priceOf[x.key] = x.price); S.type = k; buildSvcs() } render(true) },
 offer(el) {
  const k = el.dataset.v, other = k === 'appt' ? 'walk' : 'appt'
  if (S[k] && !S[other]) { $('#keepOne').hidden = false; return }
  S[k] = !S[k]; render(true)
 },
 pos() { S.city = 'La Marsa'; S.cityPos = true; S.show && refreshErrors(); render(true) },
 hours() { openHours() },
 'add-svc'() { openService(null) },
 'edit-svc'(el) { openService(el.dataset.k) },
 'save-svc': saveService,
 'del-svc'() { S.svcs = S.svcs.filter(v => v.key !== sv.key); closeSheet(); render(true) },
 next, acct,
 goto(el) { S.ret = true; S.sheet = null; $('#host').innerHTML = ''; const id = el.dataset.v; go(SCREENS.indexOf(id)) },
 provider() { closeSheet(); S.done = S.sheetWas === 'signin' ? 'back' : 'live'; render(false) },
 'close-sheet'() { closeSheet() },
 scrim() { closeSheet() },
 share() { toast(t.shared) }, qr() { openSheet('qr') },
 today() { toast(L('Ouverture de Aujourd’hui (aperçu)', 'Opening Today (preview)', 'فتح «اليوم» (معاينة)')) },
 'add-range'() { draft[2] = '13:00'; draft[3] = '14:00'; redrawHours() },
 'drop-range'() { draft.length = 2; redrawHours() },
 'day-done'() { week[editing] = enabled ? draft : null; editing = null; redrawHours() },
 'hours-save'() { S.hours = week; closeSheet(); render(true); toast(L('Horaires enregistrés', 'Hours saved', 'تم حفظ الأوقات')) },
}
document.addEventListener('click', e => {
 const el = e.target.closest('[data-act]'); if (!el || el.tagName === 'INPUT') return
 if (el.dataset.act === 'scrim' && e.target !== el) return
 if (el.dataset.act === 'provider') S.sheetWas = S.sheet
 actions[el.dataset.act]?.(el)
})
document.addEventListener('change', e => {
 const el = e.target
 if (el.dataset?.act === 'tick') { const x = S.svcs.find(v => v.key === el.dataset.k); x.on = el.checked; render(true); if (el.checked) document.querySelector(`.pin[data-k="${x.key}"]`)?.focus() }
})
document.addEventListener('input', e => {
 const el = e.target
 if (el.classList.contains('pin')) { const x = S.svcs.find(v => v.key === el.dataset.k); x.price = el.value; priceOf[x.key] = el.value; refreshErrors() }
 else if (el.id === 'fName') { S.name = el.value; refreshErrors() }
 else if (el.id === 'fCity') { S.city = el.value; S.cityPos = false; refreshErrors() }
})
function bindSheet() {
 const h = $('#host')
 h.querySelectorAll('[data-day]').forEach(b => b.onclick = () => { editing = Number(b.dataset.day); draft = [...(week[editing] || std)]; enabled = !!week[editing]; redrawHours() })
 h.querySelectorAll('select[data-time]').forEach(el => el.onchange = () => { draft[el.dataset.time] = el.value; hvalidate() })
 const o = h.querySelector('#hrOpen'); if (o) o.onchange = () => { enabled = o.checked; redrawHours() }
}
document.addEventListener('focusin', e => { if (e.target.matches('input:not([type=checkbox]),select')) document.body.classList.add('kbd') })
document.addEventListener('focusout', () => document.body.classList.remove('kbd'))
document.addEventListener('keydown', e => { if (e.key === 'Escape' && S.sheet) closeSheet() })

// ---------- stages ----------
function fillPrices() { S.svcs.forEach(x => { if (x.on) { x.price = sample[x.key] || '20'; priceOf[x.key] = x.price } }) }
function fillSalon() { S.name = 'Salon Karim'; S.city = 'La Marsa' }
function applyStage() {
 const st = stage
 const last = SCREENS.length - 1
 const stepFor = {start: 0, salon: 1, account: last, errorsname: 1, summary: last}
 if (['services', 'salon', 'account', 'success', 'errorsname', 'summary'].includes(st)) fillPrices()
 if (['salon', 'account', 'success', 'summary'].includes(st)) fillSalon()
 if (st === 'errorsname') S.city = 'La Marsa'
 if (st === 'errors' || st === 'errorsname') S.show = true
 S.step = stepFor[st] ?? 0
 if (st === 'success') S.done = 'live'
 if (st === 'existing') S.done = 'back'
 render(false)
 if (st === 'services') {
  const sc = $('.scroll'), el = $('#sec-svc')
  if (sc && el) sc.scrollTop = sc.scrollTop + el.getBoundingClientRect().top - sc.getBoundingClientRect().top - 8
 }
 if (st === 'errors' || st === 'errorsname') scrollToFirstError()
 if (st === 'account') openSheet('acct')
 else if (st === 'signin') openSheet('signin')
 else if (SCREENS[S.step] === 'sum' && !S.done) openSheet('acct')
}
applyStage()
if (stage === 'kbd') $('.pin')?.focus()
