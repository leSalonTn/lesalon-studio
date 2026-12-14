const params = new URLSearchParams(location.search);
const lang = ['fr', 'ar'].includes(params.get('lang')) ? params.get('lang') : 'en';
const variant = 'a'; // approved simple list; B and C were removed
const root = document.documentElement;
root.lang = lang;
root.dir = lang === 'ar' ? 'rtl' : 'ltr';
root.dataset.theme = params.get('theme') === 'dark' ? 'dark' : 'light';
root.dataset.platform = params.get('platform') === 'android' ? 'android' : 'ios';
document.body.className = variant;
const t = {
  en: {
    tabs: ['Barbers', 'Bookings', 'Saved', 'Profile'], name: 'Amine Ben Ali', initials: 'AB',
    info: 'Personal details', language: 'Language', locale: 'English', privacy: 'Privacy policy',
    terms: 'Terms of use', invite: 'Invite your barber', salon: 'I run a salon', free: 'Free for barbers',
    out: 'Sign out', question: 'Sign out of leSalon?', note: 'Sign back in to see your bookings and saved salons.', cancel: 'Cancel',
    guest: 'Welcome to leSalon', login: 'Sign in', prompt: 'Sign in to manage bookings and save your favorite salons.',
  },
  fr: {
    tabs: ['Barbiers', 'Réservations', 'Favoris', 'Profil'], name: 'Amine Ben Ali', initials: 'AB',
    info: 'Informations personnelles', language: 'Langue', locale: 'Français', privacy: 'Politique de confidentialité',
    terms: 'Conditions d’utilisation', invite: 'Inviter mon barbier', salon: 'J’ai un salon', free: 'Gratuit pour les barbiers',
    out: 'Se déconnecter', question: 'Se déconnecter de leSalon ?', note: 'Reconnectez-vous pour retrouver vos réservations et vos favoris.', cancel: 'Annuler',
    guest: 'Bienvenue sur leSalon', login: 'Se connecter', prompt: 'Connectez-vous pour gérer vos réservations et vos favoris.',
  },
  ar: {
    tabs: ['الحلاقين', 'حجوزاتي', 'المفضلة', 'حسابي'], name: 'أمين بن علي', initials: 'أ ب',
    info: 'المعلومات الشخصية', language: 'اللغة', locale: 'العربية', privacy: 'سياسة الخصوصية',
    terms: 'شروط الاستخدام', invite: 'ادعُ حلاّقك', salon: 'عندي صالون', free: 'مجاني للحلاقين',
    out: 'تسجيل الخروج', question: 'تسجيل الخروج من leSalon؟', note: 'سجّل الدخول من جديد للاطّلاع على حجوزاتك وصالوناتك المفضّلة.', cancel: 'إلغاء',
    guest: 'مرحبا بك في leSalon', login: 'تسجيل الدخول', prompt: 'سجّل الدخول لإدارة حجوزاتك وحفظ صالوناتك المفضّلة.',
  },
}[lang];
const paths = {
  person: '<circle cx="12" cy="7.5" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  language: '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.5" ry="9.5"/><path d="M3 12h18"/>',
  privacy: '<path d="M12 2 4 5v6q0 7 8 11 8-4 8-11V5zM8 12l3 3 5-6"/>',
  terms: '<path d="M14 2H5v20h14V7l-5-5v5h5M9 12h6m-6 4h5"/>',
  invite: '<path d="M12 15V2m-5 5 5-5 5 5M7 10H4v11h16V10h-3"/>',
  salon: '<path d="M4 11v10h16V11M2 8l2-5h16l2 5a3.33 3.33 0 0 1-6.67 0 3.33 3.33 0 0 1-6.66 0A3.33 3.33 0 0 1 2 8ZM9 21v-6h6v6"/>',
  out: '<path d="M10 3H4v18h6m-1-9h12m-5-5 5 5-5 5"/>',
  next: '<path d="m9 6 6 6-6 6"/>',
  scissors: '<circle cx="6" cy="6" r="3.4"/><circle cx="6" cy="18" r="3.4"/><path d="m8.5 8.5 12 12m-12-5 12-12"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4m-8 7h2m4 0h2m-8 3h2"/>',
  heart: '<path d="M12 21 4 13C-2 6 6-1 12 6c6-7 14 0 8 7Z"/>',
};
const icon = key => `<svg class="${key}" viewBox="0 0 24 24" aria-hidden="true">${paths[key]}</svg>`;
const $ = selector => document.querySelector(selector);
$('nav').innerHTML = t.tabs.map((text,i) => `<div><i>${icon(['scissors','calendar','heart','person'][i])}</i>${text}</div>`).join('');
const dialog = $('dialog');
$('h2').textContent = t.question;
$('dialog p').textContent = t.note;
$('[value=cancel]').textContent = t.cancel;
$('[value=out]').textContent = t.out;
function row(key) {
  return `<div class="row">${icon(key === 'info' ? 'person' : key)}<span>${t[key]}</span>${key === 'language' ? '<small>'+t.locale+'</small>' : ''}${icon('next')}</div>`;
}
const group = (...keys) => '<section>'+keys.map(row).join('')+'</section>';
function render(signedIn) {
  const identity = `<header><div class="avatar">${signedIn ? t.initials : icon('person')}</div>
    <div><strong>${signedIn ? t.name : t.guest}</strong>
    <small dir="${signedIn ? 'ltr' : root.dir}">${signedIn ? 'amine@example.com' : t.prompt}</small></div></header>`;
  const sign = `<button class="session ${signedIn ? 'exit' : 'login'}">${signedIn ? icon('out')+t.out : t.login}</button>`;
  const settings = signedIn ? ['info','language'] : ['language'];
  const legal = group('privacy','terms');
  const menu = group(...settings,'invite') + legal + group('salon');
  $('main').innerHTML = `<h1>${t.tabs[3]}</h1>` + identity + (signedIn ? '' : sign) + menu + (signedIn ? sign : '');
  $('.session').onclick = () => {
    if (!signedIn) return render(params.get('guest') !== '1');
    dialog.returnValue = '';
    dialog.showModal();
  };
}
dialog.onclose = () => { if (dialog.returnValue === 'out') render(false); };
render(params.get('guest') !== '1');
