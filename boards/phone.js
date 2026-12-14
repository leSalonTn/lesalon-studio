const params = new URLSearchParams(location.search);
const lang = ['fr','ar'].includes(params.get('lang')) ? params.get('lang') : 'en';
const queue = params.get('visit') === 'queue';
const root = document.documentElement;
root.lang = lang;
root.dir = lang === 'ar' ? 'rtl' : 'ltr';
root.classList.toggle('dark', params.get('theme') === 'dark');
document.body.className = 'a editing ' + (params.get('platform') === 'android' ? 'android' : 'ios');
const copy = {
  en: {
    title:'Your phone number', label:'Phone number (required)', prefix:'Country code',
    booking:'Today · 15:30 · 30 min', queue:'Walk-ins · 30 min',
    why:queue ? 'Your barber needs a number to reach you about your turn.' : 'Your barber needs a number to reach you about your appointment.',
    hint:'We’ll save this number for future visits.',
    action:'Save and continue', error:'Enter your phone number to continue.', invalid:'Check the country code and number.',
    next:queue ? 'Review your spot' : 'Review your booking', demo:'Preview only. Nothing was saved or sent.', again:'Edit number',
    services:'Services', service:'Haircut', back:'Back', erase:'Delete digit', hide:'Hide keyboard',
  },
  fr: {
    title:'Votre numéro', label:'Téléphone (obligatoire)', prefix:'Indicatif du pays',
    booking:'Aujourd’hui · 15:30 · 30 min', queue:'Sans RDV · 30 min',
    why:queue ? 'Votre barbier pourra vous contacter quand votre tour approche.' : 'Votre barbier pourra vous contacter au sujet de votre rendez-vous.',
    hint:'Nous garderons ce numéro pour vos prochaines visites.',
    action:'Enregistrer et continuer', error:'Saisissez votre numéro pour continuer.', invalid:'Vérifiez l’indicatif et le numéro.',
    next:queue ? 'Vérifier votre place' : 'Vérifier votre réservation', demo:'Aperçu uniquement. Rien n’a été enregistré ni envoyé.', again:'Modifier le numéro',
    services:'Prestations', service:'Coupe homme', back:'Retour', erase:'Effacer un chiffre', hide:'Masquer le clavier',
  },
  ar: {
    title:'رقم هاتفك', label:'رقم الهاتف (إجباري)', prefix:'رمز البلد',
    booking:'اليوم · 15:30 · 30 دقيقة', queue:'قائمة الانتظار · 30 دقيقة',
    why:queue ? 'باش ينجم الحلاّق يكلّمك وقت يقرّب دورك.' : 'باش ينجم الحلاّق يكلّمك بخصوص موعدك.',
    hint:'باش نحفظوا الرقم هذا لزياراتك الجاية.',
    action:'حفظ ومتابعة', error:'أدخل رقم هاتفك للمتابعة.', invalid:'تثبّت من رمز البلد ورقم الهاتف.',
    next:queue ? 'مراجعة طلب الانضمام' : 'مراجعة الحجز', demo:'هذه معاينة فقط. لم يتم حفظ أو إرسال أي بيانات.', again:'تعديل الرقم',
    services:'الخدمات', service:'قصّ الشعر', back:'رجوع', erase:'حذف رقم', hide:'إخفاء لوحة المفاتيح',
  },
}[lang];
const $ = selector => document.querySelector(selector);
const number = $('#number'), prefix = $('#prefix'), error = $('#error'), form = $('form');
const action = $('#continue'), pad = $('#pad');
for (const [selector, value] of Object.entries({
  h1:copy.title, label:copy.label, '#visit':queue ? copy.queue : copy.booking,
  '#services':copy.services, '#service':copy.service, '#reason':copy.why, '#hint':copy.hint,
  '#continue':copy.action, '#back':'×', '.success strong':copy.next, '.success p':copy.demo,
})) $(selector).textContent = value;
prefix.setAttribute('aria-label',copy.prefix);
$('#back').setAttribute('aria-label',copy.back);
let active = number;
const edit = show => document.body.classList.toggle('editing', show);
function clearError() {
  error.textContent = '';
  for (const field of [number,prefix]) field.removeAttribute('aria-invalid');
}
for (const field of [number,prefix]) {
  field.addEventListener('focus', () => {active = field; edit(true)});
  field.addEventListener('input', () => {
    clearError();
    const digits = field.value.replace(/[٠-٩]/g, d => String(d.charCodeAt(0)-1632)).replace(/[^0-9]/g,'');
    field.value = field === prefix ? '+'+digits.slice(0,3) : digits;
  });
}
for (const key of ['1','2','3','4','5','6','7','8','9','⌄','0','⌫']) {
  const button = document.createElement('button');
  button.textContent = key;
  button.setAttribute('aria-label',key === '⌫' ? copy.erase : key === '⌄' ? copy.hide : key);
  button.onclick = () => {
    if (key === '⌄') { edit(false); return; }
    active.focus();
    if (key === '⌫') active.value = active.value.slice(0,-1);
    else if (active.value.length < active.maxLength) active.value += key;
    active.dispatchEvent(new Event('input'));
  };
  pad.append(button);
}
function review(show) {
  edit(!show);
  form.hidden = $('#reason').hidden = show;
  $('.success').hidden = !show;
  action.textContent = show ? copy.again : copy.action;
}
$('#back').onclick = () => {
  if (form.hidden) review(false);
  else { clearError(); edit(false); }
};
form.onsubmit = event => {
  event.preventDefault();
  if (form.hidden) { review(false); return; }
  const length = prefix.value.length - 1 + number.value.length;
  if (!number.value || prefix.value.length < 2 || length < 6 || length > 20) {
    error.textContent = number.value ? copy.invalid : copy.error;
    const target = prefix.value.length < 2 ? prefix : number;
    target.setAttribute('aria-invalid','true');
    target.focus();
    return;
  }
  review(true);
};
