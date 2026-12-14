const params = new URLSearchParams(location.search);
const copy = {
  en: {
    login: 'Sign in with email', signup: 'Create an account', reset: 'Reset your password',
    name: 'Full name', namePlaceholder: 'Amine Ben Ali', missingName: 'Enter your name so the barber knows who is coming.',
    email: 'Email', password: 'Password', forgot: 'Forgot password?', back: 'Back to sign-in options',
    loginAction: 'Sign in', signupAction: 'Create account', resetAction: 'Send code',
    newClient: 'New to leSalon?', returning: 'Already have an account?', backToLogin: 'Back to sign in',
    show: 'Show password', hide: 'Hide password', badEmail: 'Enter a valid email address.',
    missingPassword: 'Enter your password.', loginStatus: 'Preview complete. Your booking would stay selected.',
    signupStatus: 'Preview complete. Email verification would come next.',
    resetStatus: 'Preview complete. A reset link would be sent if the account exists.',
    verify: 'Check your email', newpass: 'Enter code and new password', newPassword: 'New password',
    verifyAction: 'Verify', newpassAction: 'Save password', changeEmail: 'Change email',
    codeSent: (e) => `We sent a 6-digit code to <span dir="ltr">${e}</span>`,
    resendIn: (t) => `Didn't get it? Resend in <span dir="ltr">${t}</span>`, resend: 'Resend code',
    digit: (n) => `Digit ${n}`, badCode: "That code isn't right. Check the latest email.",
    verifyStatus: "Preview complete. You'd be signed in and your booking would stay selected.",
    newpassStatus: "Preview complete. Your password would be saved and you'd be signed in.",
    visit: 'Today · 15:30 · 30 min', price: '15 DT', hours: 'Open until 20:00', services: 'Services',
  },
  fr: {
    login: 'Connexion par e-mail', signup: 'Créer un compte', reset: 'Réinitialiser le mot de passe',
    name: 'Nom complet', namePlaceholder: 'Amine Ben Ali', missingName: 'Saisissez votre nom pour que le barbier sache qui vient.',
    email: 'E-mail', password: 'Mot de passe', forgot: 'Mot de passe oublié ?', back: 'Retour aux options de connexion',
    loginAction: 'Se connecter', signupAction: 'Créer mon compte', resetAction: 'Envoyer le code',
    newClient: 'Première fois sur leSalon ?', returning: 'Vous avez déjà un compte ?', backToLogin: 'Retour à la connexion',
    show: 'Afficher le mot de passe', hide: 'Masquer le mot de passe', badEmail: 'Saisissez une adresse e-mail valide.',
    missingPassword: 'Saisissez votre mot de passe.', loginStatus: 'Aperçu terminé. Votre créneau resterait sélectionné.',
    signupStatus: 'Aperçu terminé. La confirmation par e-mail viendrait ensuite.',
    resetStatus: 'Aperçu terminé. Un lien serait envoyé si le compte existe.',
    verify: 'Vérifiez vos e-mails', newpass: 'Code et nouveau mot de passe', newPassword: 'Nouveau mot de passe',
    verifyAction: 'Vérifier', newpassAction: 'Enregistrer', changeEmail: 'Changer d’e-mail',
    codeSent: (e) => `Nous avons envoyé un code à 6 chiffres à <span dir="ltr">${e}</span>`,
    resendIn: (t) => `Pas reçu ? Renvoyer dans <span dir="ltr">${t}</span>`, resend: 'Renvoyer le code',
    digit: (n) => `Chiffre ${n}`, badCode: 'Ce code est incorrect. Vérifiez le dernier e-mail.',
    verifyStatus: 'Aperçu terminé. Vous seriez connecté et votre créneau resterait sélectionné.',
    newpassStatus: 'Aperçu terminé. Votre mot de passe serait enregistré et vous seriez connecté.',
    visit: 'Aujourd’hui · 15:30 · 30 min', price: '15 DT', hours: 'Ouvert jusqu’à 20:00', services: 'Prestations',
  },
  ar: {
    login: 'الدخول بالبريد الإلكتروني', signup: 'إنشاء حساب', reset: 'إعادة تعيين كلمة السر',
    name: 'الاسم واللقب', namePlaceholder: 'أمين بن علي', missingName: 'أدخل اسمك باش الحلاق يعرف شكون جاي.',
    email: 'البريد الإلكتروني', password: 'كلمة السر', forgot: 'نسيت كلمة السر؟', back: 'الرجوع إلى خيارات الدخول',
    loginAction: 'تسجيل الدخول', signupAction: 'إنشاء حساب', resetAction: 'إرسال الرمز',
    newClient: 'أول مرة في leSalon؟', returning: 'عندك حساب؟', backToLogin: 'الرجوع إلى تسجيل الدخول',
    show: 'إظهار كلمة السر', hide: 'إخفاء كلمة السر', badEmail: 'أدخل بريدًا إلكترونيًا صالحًا.',
    missingPassword: 'أدخل كلمة السر.', loginStatus: 'انتهت المعاينة. يبقى موعدك محددًا.',
    signupStatus: 'انتهت المعاينة. الخطوة التالية هي تأكيد البريد الإلكتروني.',
    resetStatus: 'انتهت المعاينة. يُرسل رابط إذا كان الحساب موجودًا.',
    verify: 'تثبّت من بريدك الإلكتروني', newpass: 'الرمز وكلمة السر الجديدة', newPassword: 'كلمة السر الجديدة',
    verifyAction: 'تأكيد', newpassAction: 'حفظ كلمة السر', changeEmail: 'تغيير البريد الإلكتروني',
    codeSent: (e) => `أرسلنا رمزًا من 6 أرقام إلى <span dir="ltr">${e}</span>`,
    resendIn: (t) => `ما وصلك شيء؟ أعد الإرسال بعد <span dir="ltr">${t}</span>`, resend: 'إعادة إرسال الرمز',
    digit: (n) => `الرقم ${n}`, badCode: 'هذا الرمز غير صحيح. تأكد من آخر رسالة وصلتك.',
    verifyStatus: 'انتهت المعاينة. يتم تسجيل دخولك ويبقى موعدك محددًا.',
    newpassStatus: 'انتهت المعاينة. تُحفظ كلمة السر ويتم تسجيل دخولك.',
    visit: 'اليوم · 15:30 · 30 دقيقة', price: '15 د.ت', hours: 'مفتوح حتى 20:00', services: 'الخدمات',
  },
};

const language = ['fr', 'ar'].includes(params.get('lang')) ? params.get('lang') : 'en';
const strings = copy[language];
const root = document.documentElement;
root.lang = language;
root.dir = language === 'ar' ? 'rtl' : 'ltr';
root.dataset.theme = params.get('theme') === 'dark' ? 'dark' : 'light';
root.dataset.platform = params.get('platform') === 'android' ? 'android' : 'ios';
root.dataset.layout = 'page'; // full-screen forms only; the sheet layout was removed

const $ = (selector) => document.querySelector(selector);
const form = $('form');
const name = $('#name');
const email = $('#email');
const password = $('#password');
const reveal = $('.reveal');
const heading = $('h1');
const conflict = $('#email-conflict');
const sampleEmail = 'amine@example.com';
const previewConflict = params.get('scenario') === 'existing-email';
const conflictText = {
  en: 'This email is already registered.',
  fr: 'Cette adresse e-mail est déjà utilisée.',
  ar: 'هذا البريد الإلكتروني مسجّل من قبل.',
};
function showConflict() {
  email.setAttribute('aria-invalid', 'true');
  email.setAttribute('aria-describedby', 'email-conflict');
  $('footer').hidden = true;
  conflict.hidden = false;
  setText('#email-conflict span', conflictText[language]);
  setText('#email-conflict button', strings.loginAction);
}
const feedback = $('.feedback');
const back = $('.back');
const setText = (selector, text) => { $(selector).textContent = text; };
const modes = ['login', 'signup', 'reset', 'verify', 'newpass'];
let mode = modes.includes(params.get('mode')) ? params.get('mode') : 'login';
const digits = [...document.querySelectorAll('.code input')];
const primary = $('.primary');
{
  const action = $('.form-action');
  action.append(feedback, primary);
  action.hidden = false;
}
const resendButton = $('.resend-button');
let seconds = 45;
let timer = null;
const code = () => digits.map((d) => d.value).join('');
const clock = () => `0:${String(seconds).padStart(2, '0')}`;
digits.forEach((d, i) => d.setAttribute('aria-label', strings.digit(i + 1)));

const backParams = new URLSearchParams({
  lang: language, theme: root.dataset.theme, platform: root.dataset.platform,
});
back.href = 'SignB.html?' + backParams;
back.setAttribute('aria-label', strings.back);
setText('label[for="name"]', strings.name);
name.placeholder = strings.namePlaceholder;
setText('label[for="email"]', strings.email);
setText('label[for="password"]', strings.password);
setText('.forgot', strings.forgot);
setText('.visit', strings.visit);
setText('.price', strings.price);

function setPasswordVisible(visible) {
  password.type = visible ? 'text' : 'password';
  reveal.setAttribute('aria-pressed', String(visible));
  reveal.setAttribute('aria-label', visible ? strings.hide : strings.show);
}

function clearFeedback() {
  if (!conflict.hidden) {
    conflict.hidden = true;
    email.removeAttribute('aria-describedby');
    $('footer').hidden = mode === 'verify';
  }
  feedback.textContent = '';
  delete feedback.dataset.error;
  name.removeAttribute('aria-invalid');
  email.removeAttribute('aria-invalid');
  password.removeAttribute('aria-invalid');
  digits.forEach((d) => d.removeAttribute('aria-invalid'));
}

const label_email = $('label[for="email"]');

function paintResend() {
  const waiting = seconds > 0;
  $('.resend-text').hidden = !waiting;
  resendButton.hidden = waiting;
  resendButton.textContent = strings.resend;
  if (waiting) $('.resend-text').innerHTML = strings.resendIn(clock());
}
function stopTimer() { clearInterval(timer); timer = null; }
function startTimer() {
  stopTimer();
  seconds = 45;
  paintResend();
  timer = setInterval(() => {
    seconds = Math.max(0, seconds - 1);
    paintResend();
    if (!seconds) stopTimer();
  }, 1000);
}

function render() {
  const resetting = mode === 'reset';
  const signingUp = mode === 'signup';
  const coding = mode === 'verify' || mode === 'newpass';
  $('.form-brand').hidden = !(signingUp || mode === 'login');
  heading.textContent = strings[mode];
  document.title = strings[mode] + ' · leSalon';
  $('.name').hidden = !signingUp;
  email.hidden = label_email.hidden = coding;
  $('.password').hidden = resetting || mode === 'verify';
  setText('label[for="password"]', mode === 'newpass' ? strings.newPassword : strings.password);
  $('.forgot').hidden = mode !== 'login';
  $('.lede').hidden = $('.code').hidden = $('.resend').hidden = !coding;
  $('.fields').hidden = mode === 'verify';
  if (coding) {
    $('.lede').innerHTML = strings.codeSent(email.validity.valid && email.value ? email.value : 'amine@example.com');
    digits.forEach((d) => { d.value = ''; d.removeAttribute('aria-invalid'); });
    $('.change-email').hidden = mode !== 'verify';
    $('.change-email').textContent = strings.changeEmail;
    startTimer();
  } else stopTimer();
  setText('.primary', strings[mode + 'Action']);
  primary.disabled = coding;
  $('footer').hidden = mode === 'verify';
  setText('footer span', resetting || mode === 'newpass' ? '' : signingUp ? strings.returning : strings.newClient);
  setText('.switch', resetting || mode === 'newpass' ? strings.backToLogin : signingUp ? strings.loginAction : strings.signup);
  clearFeedback();
  setPasswordVisible(false);
}

function switchTo(nextMode) {
  mode = nextMode;
  password.value = '';
  render();
  heading.tabIndex = -1;
  heading.focus();
}

$('#email-conflict button').addEventListener('click', () => switchTo('login'));
form.addEventListener('input', (event) => {
  if (conflict.hidden || event.target === email) clearFeedback();
});
digits.forEach((d, i) => {
  d.addEventListener('input', () => {
    d.value = d.value.replace(/\D/g, '').slice(-1);
    if (d.value && digits[i + 1]) digits[i + 1].focus();
    primary.disabled = code().length < 6;
  });
  d.addEventListener('keydown', (event) => {
    if (event.key === 'Backspace' && !d.value && digits[i - 1]) { digits[i - 1].value = ''; digits[i - 1].focus(); primary.disabled = true; event.preventDefault(); }
    if (event.key === 'ArrowLeft' && digits[i - 1]) digits[i - 1].focus();
    if (event.key === 'ArrowRight' && digits[i + 1]) digits[i + 1].focus();
  });
  d.addEventListener('focus', () => d.select());
  d.addEventListener('paste', (event) => {
    const pasted = (event.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    event.preventDefault();
    digits.forEach((box, n) => { box.value = pasted[n] || box.value; });
    digits[Math.min(pasted.length, 6) - 1].focus();
    clearFeedback();
    primary.disabled = code().length < 6;
  });
});
resendButton.addEventListener('click', () => { digits.forEach((d) => { d.value = ''; }); primary.disabled = true; startTimer(); digits[0].focus(); });
$('.change-email').addEventListener('click', () => switchTo('signup'));
form.addEventListener('submit', (event) => {
  event.preventDefault();
  clearFeedback();
  if (mode === 'verify' || mode === 'newpass') {
    if (code().length < 6) return;
    if (code() === '000000') {
      digits.forEach((d) => d.setAttribute('aria-invalid', 'true'));
      feedback.dataset.error = '';
      feedback.textContent = strings.badCode;
      digits[0].focus();
      return;
    }
    if (mode === 'newpass' && !password.value) {
      password.setAttribute('aria-invalid', 'true');
      feedback.dataset.error = '';
      feedback.textContent = strings.missingPassword;
      password.focus();
      return;
    }
    feedback.textContent = strings[mode + 'Status'];
    return;
  }
  if (previewConflict && mode === 'signup' && email.value.trim().toLowerCase() === sampleEmail) {
    showConflict();
    email.focus();
    return;
  }
  const field = mode === 'signup' && !name.value.trim() ? name
    : !email.validity.valid ? email : mode !== 'reset' && !password.value ? password : null;
  if (field) {
    field.setAttribute('aria-invalid', 'true');
    feedback.dataset.error = '';
    feedback.textContent = field === name ? strings.missingName : field === email ? strings.badEmail : strings.missingPassword;
    field.focus();
    return;
  }
  if (mode === 'signup' || mode === 'reset') { switchTo(mode === 'signup' ? 'verify' : 'newpass'); return; }
  feedback.textContent = strings[mode + 'Status'];
  password.value = '';
  setPasswordVisible(false);
});
reveal.addEventListener('click', () => setPasswordVisible(password.type === 'password'));
$('.forgot').addEventListener('click', () => switchTo('reset'));
$('.switch').addEventListener('click', () => switchTo(mode === 'login' ? 'signup' : 'login'));
render();
if (previewConflict && mode === 'signup') {
  name.value = strings.namePlaceholder;
  email.value = sampleEmail;
  showConflict();
}
