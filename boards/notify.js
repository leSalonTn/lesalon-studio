const params = new URLSearchParams(location.search);
const lang = ['fr', 'ar'].includes(params.get('lang')) ? params.get('lang') : 'en';
const variant = 'c'; // approved: compact alert card + sheet; A and B were removed
const android = params.get('platform') === 'android';
const root = document.documentElement;
root.lang = lang;
root.dir = lang === 'ar' ? 'rtl' : 'ltr';
root.dataset.theme = params.get('theme') === 'dark' ? 'dark' : 'light';
root.dataset.platform = android ? 'android' : 'ios';
document.body.className = variant;
const paths = {
  next: '<path d="m9 6 6 6-6 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  bell: '<path d="M5 10a7 7 0 0 1 14 0c0 5 2 5 2 7H3c0-2 2-2 2-7M10 20a2.2 2.2 0 0 0 4 0"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8.2v.1"/>',
};
const icon = key => `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[key]}</svg>`;
const t = {
  en: {
    title:'My spot', live:'Live', position:'Your position', hint:'Your position updates here. Wait for the barber to call you.',
    steps:['Joined','Waiting','Called','In service','Finished'], leave:'Give up my spot', back:'Back',
    ask:'Get notified when it’s your turn', mini:'Get notified when it’s your turn', close:'Close', why:'We’ll tell you when your position changes, when it’s your turn, and when the barber answers a booking.',
    yes:'Turn on notifications', later:'Not now',
    laterNote:'You can turn on notifications later in Profile.', on:'Notifications on',
    off:'Notifications are off.', settings:'Open Settings',
    iosTitle:'“leSalon” Would Like to Send You Notifications', iosText:'Notifications may include alerts, sounds and icon badges.', deny:'Don’t Allow', allow:'Allow',
    andTitle:'Allow leSalon to send you notifications?', andDeny:'Don’t allow',
  },
  fr: {
    title:'Mon tour', live:'En direct', position:'Votre position', hint:'Votre position est mise à jour ici. Attendez l’appel du barbier.',
    steps:['Inscription','En attente','Appel du barbier','En prestation','Terminé'], leave:'Annuler mon tour', back:'Retour',
    ask:'Soyez prévenu quand c’est votre tour', mini:'Être prévenu quand c’est mon tour', close:'Fermer', why:'Nous vous prévenons quand votre position change, quand c’est votre tour et quand le barbier répond à une réservation.',
    yes:'Activer les notifications', later:'Plus tard',
    laterNote:'Vous pourrez les activer plus tard dans Profil.', on:'Notifications activées',
    off:'Notifications désactivées.', settings:'Ouvrir les réglages',
    iosTitle:'« leSalon » souhaite vous envoyer des notifications', iosText:'Les notifications peuvent inclure des alertes, des sons et des pastilles d’icône.', deny:'Ne pas autoriser', allow:'Autoriser',
    andTitle:'Autoriser leSalon à vous envoyer des notifications ?', andDeny:'Ne pas autoriser',
  },
  ar: {
    title:'الطابور', live:'مباشر', position:'ترتيبك', hint:'ترتيبك يتحدّث هنا. استنّى الحلاّق يناديك.',
    steps:['دخلت للطابور','في الانتظار','الحلاّق يناديك','الخدمة بدات','الزيارة وفات'], leave:'اخرج من الطابور', back:'رجوع',
    ask:'نعلموك كي يجي دورك', mini:'نعلموك كي يجي دورك', close:'سكّر', why:'نعلموك كي يتبدّل ترتيبك، كي يجي دورك، وكي الحلاّق يجاوب على حجزك.',
    yes:'فعّل الإشعارات', later:'موش توّا',
    laterNote:'تنجم تفعّل الإشعارات بعد من حسابي.', on:'الإشعارات مفعّلة',
    off:'الإشعارات موقوفة.', settings:'افتح الإعدادات',
    iosTitle:'”leSalon“ يرغب في إرسال إشعارات إليك', iosText:'قد تتضمّن الإشعارات تنبيهات وأصواتًا وشارات على الأيقونة.', deny:'عدم السماح', allow:'السماح',
    andTitle:'السماح لـ leSalon بإرسال إشعارات إليك؟', andDeny:'عدم السماح',
  },
}[lang];
const context = params.get('context') === 'booking' ? 'booking' : 'queue';
// variant c: simpler copy (overrides), per context
if (variant === 'c') {
  const C = {
    fr: { m:'Recevoir une alerte pour mon tour', ask:'On vous prévient pour votre tour', why:'Vous recevez une alerte quand votre place avance et quand c’est à vous.',
      bm:'Recevoir une alerte quand le barbier répond', bask:'On vous prévient de sa réponse', bwhy:'Vous recevez une alerte quand le barbier accepte ou refuse, et 1 h avant le rendez-vous.',
      yes:'Activer les alertes', later:'Plus tard', on:'Alertes activées', off:'Alertes désactivées ·', settings:'Ouvrir les réglages', note:'Vous pouvez les activer plus tard dans Profil.',
      sent:'Demande envoyée', info:'Salon Karim · lun. 14 déc. · 14:00 · Coupe homme · 15 DT', status:'En attente de la réponse du barbier', view:'Voir mes réservations' },
    en: { m:'Get an alert for my turn', ask:'We’ll tell you when it’s your turn', why:'You get an alert when your place moves up and when it’s your turn.',
      bm:'Get an alert when the barber replies', bask:'We’ll tell you when the barber replies', bwhy:'You get an alert when the barber accepts or declines, and 1 hour before your appointment.',
      yes:'Turn on alerts', later:'Not now', on:'Alerts on', off:'Alerts off ·', settings:'Open Settings', note:'You can turn them on later in Profile.',
      sent:'Request sent', info:'Salon Karim · Mon, Dec 14 · 14:00 · Men’s haircut · 15 DT', status:'Waiting for the barber’s reply', view:'View my bookings' },
    ar: { m:'نعلموك كي يجي دورك', ask:'نعلموك كي يجي دورك', why:'توصلك تنبيه كي يتقدّم بلاصتك وكي يجي دورك.',
      bm:'نعلموك كي يجاوب الحلاّق', bask:'نعلموك بجوابو', bwhy:'توصلك تنبيه كي يقبل ولا يرفض الحلاّق، وساعة قبل الموعد.',
      yes:'فعّل التنبيهات', later:'موش توّا', on:'التنبيهات مفعّلة', off:'التنبيهات مسكّرة ·', settings:'افتح الإعدادات', note:'تنجم تفعّلهم بعد من الملف الشخصي.',
      sent:'الطلب تبعث', info:'صالون كريم · الإثنين 14 ديسمبر · 14:00 · قصّة رجالي · 15 د.ت', status:'في انتظار جواب الحلاّق', view:'شوف حجوزاتي' },
  }[lang];
  const b = context === 'booking';
  Object.assign(t, { mini: b ? C.bm : C.m, ask: b ? C.bask : C.ask, why: b ? C.bwhy : C.why, yes:C.yes, later:C.later, on:C.on, off:C.off, settings:C.settings, laterNote:C.note, sent:C.sent, info:C.info, status:C.status, view:C.view });
}
const $ = s => document.querySelector(s);
const main = $('main'), sheet = $('#sheet'), scrim = $('#scrim'), os = $('#os'), toast = $('#toast');
// state: ask | sheet (c only) | alert | allowed | denied | dismissed  (preview param allows opening a state directly)
let state = ['ask','sheet','alert','allowed','denied','dismissed'].includes(params.get('state')) ? params.get('state') : 'ask';
const steps = t.steps.map((label, i) => `<div class="stepRow ${i < 1 ? 'past' : i === 1 ? 'active' : ''}"><i>${i < 1 ? icon('check') : ''}</i>${label}</div>`).join('');
const note = (cls, ic, html) => `<div class="note ${cls}">${icon(ic)}<span>${html}</span></div>`;
const prompt = () => `<div class="bell">${icon('bell')}</div><h2>${t.ask}</h2><p>${t.why}</p><button class="go" data-do="ask">${t.yes}</button><button class="later" data-do="later">${t.later}</button>`;
function render() {
  const showPrompt = ['ask','sheet','alert'].includes(state);
  const mini = variant === 'c' && showPrompt ? `<div class="mini"><button class="open" data-do="open" aria-label="${t.mini}"><span class="bell">${icon('bell')}</span><span class="txt">${t.mini}</span><span class="chev">${icon('next')}</span></button><button class="sr" data-do="dismiss">${t.later}</button></div>` : '';
  const status = state === 'dismissed' ? note('', 'info', t.laterNote)
    : state === 'denied' ? note('denied', 'bell', `${t.off} <a data-do="settings" role="button" tabindex="0">${t.settings}</a>`)
    : state === 'allowed' ? note('ok', 'check', t.on) : '';
  if (variant === 'c' && context === 'booking') main.innerHTML = `<div class="top"><button class="back" aria-label="${t.back}">${icon('next')}</button></div>
<div class="done"><div class="emblem">${icon('check')}</div><h1>${t.sent}</h1><p class="info">${t.info}</p><p class="stat" role="status">${t.status}</p></div>
${mini}${status}
<button class="go2">${t.view}</button>`;
  else main.innerHTML = `<div class="top"><button class="back" aria-label="${t.back}">${icon('next')}</button><h1>${t.title}</h1></div>
<div class="line"><div class="shop"><img alt="" src="../icons/salon-karim.svg"><span><strong>Salon Karim</strong><small>La Marsa</small></span></div><span class="live">${t.live}</span></div>
<div class="position" role="status"><strong dir="ltr">#3</strong><h2>${t.position}</h2></div>
${mini}${status}
<div class="callout">${icon('clock')}<p>${t.hint}</p></div>
<div class="track">${steps}</div>
<button class="leave">${t.leave}</button>`;
  const sheetOpen = state === 'sheet' || state === 'alert';
  sheet.hidden = scrim.hidden = !sheetOpen;
  if (sheetOpen) sheet.innerHTML = `<div class="grip" ${variant === 'c' ? 'data-do="close" role="button" aria-label="' + t.close + '"' : ''}></div><div class="ask" style="display:contents">${prompt()}</div>`;
  if (sheetOpen) sheet.classList.add('ask');
  if (variant === 'c') scrim.dataset.do = 'close';
  os.hidden = state !== 'alert';
  if (state === 'alert') os.innerHTML = android
    ? `<div class="and" role="alertdialog">${icon('bell')}<h3>${t.andTitle}</h3><div class="btns"><button data-do="allow">${t.allow}</button><button data-do="deny">${t.andDeny}</button></div></div>`
    : `<div class="ios" role="alertdialog"><div class="body"><h3>${t.iosTitle}</h3><p>${t.iosText}</p></div><div class="btns"><button data-do="deny">${t.deny}</button><button data-do="allow">${t.allow}</button></div></div>`;
  toast.hidden = state !== 'allowed';
  if (!toast.hidden) toast.innerHTML = `${icon('check')}${t.on}`;
}
function act(a) {
  if (a === 'ask') state = 'alert';
  else if (a === 'open') state = 'sheet';
  else if (a === 'close') state = 'ask';
  else if (a === 'dismiss') state = 'dismissed';
  else if (a === 'later' && variant === 'c') {
    state = 'ask'; render();
    const el = document.querySelector('.mini');
    if (el) swipeDismiss(el, lang === 'ar' ? -1 : 1); else { state = 'dismissed'; render(); }
    return;
  }
  else if (a === 'later') state = 'dismissed';
  else if (a === 'allow') state = 'allowed';
  else if (a === 'deny') state = 'denied';
  else return;
  render();
  if (state === 'allowed') setTimeout(() => { toast.hidden = true; }, 2600);
}
let swipe = null, swallow = false;
const SW = { max: 0 };
function swipeDismiss(el, dir) {
  const w = el.offsetWidth, h = el.offsetHeight;
  el.style.transition = 'transform .22s ease-out, opacity .22s ease-out';
  el.style.transform = `translateX(${dir * w}px)`; el.style.opacity = '0';
  setTimeout(() => {
    el.style.transition = 'height .22s ease, margin .22s ease, min-height .22s ease';
    el.style.overflow = 'hidden'; el.style.height = h + 'px'; el.offsetHeight;
    el.style.height = '0'; el.style.minHeight = '0'; el.style.marginBlock = '-8px';
  }, 220);
  setTimeout(() => { state = 'dismissed'; render(); }, 460);
}
document.addEventListener('pointerdown', e => {
  const el = variant === 'c' && e.target.closest('.mini');
  if (!el || e.target.closest('.sr')) return;
  swipe = { el, x: e.clientX, y: e.clientY, t: performance.now(), dx: 0, on: false };
});
document.addEventListener('pointermove', e => {
  if (!swipe) return;
  const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y;
  if (!swipe.on) { if (Math.abs(dx) < 8 || Math.abs(dy) > Math.abs(dx)) return; swipe.on = true; try { swipe.el.setPointerCapture(e.pointerId); } catch (_) {} }
  swipe.dx = dx;
  swipe.el.style.transition = 'none';
  swipe.el.style.transform = `translateX(${dx}px)`;
  swipe.el.style.opacity = String(Math.max(.25, 1 - Math.abs(dx) / (swipe.el.offsetWidth * .9)));
});
function endSwipe(e) {
  if (!swipe) return;
  const s = swipe; swipe = null;
  if (!s.on) return;
  swallow = true; setTimeout(() => { swallow = false; }, 50);
  const w = s.el.offsetWidth, v = Math.abs(s.dx) / Math.max(1, performance.now() - s.t);
  if (Math.abs(s.dx) > w * .35 || (v > .6 && Math.abs(s.dx) > 30)) swipeDismiss(s.el, s.dx < 0 ? -1 : 1);
  else { s.el.style.transition = 'transform .3s cubic-bezier(.23,1,.32,1), opacity .2s'; s.el.style.transform = ''; s.el.style.opacity = ''; }
}
document.addEventListener('pointerup', endSwipe);
document.addEventListener('pointercancel', endSwipe);
document.addEventListener('click', e => { if (swallow) { e.stopPropagation(); e.preventDefault(); } }, true);
let dragY = null;
document.addEventListener('pointerdown', e => { if (e.target.closest('#sheet') && variant === 'c') dragY = e.clientY; });
document.addEventListener('pointerup', e => { if (dragY !== null && e.clientY - dragY > 60 && state === 'sheet') act('close'); dragY = null; });
document.addEventListener('click', e => {
  const el = e.target.closest('[data-do]');
  if (el) act(el.dataset.do);
});
render();
