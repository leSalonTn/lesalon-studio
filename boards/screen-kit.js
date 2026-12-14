/* Shared helpers for the merged live boards: URL switches (theme, lang, platform), L(fr,en,ar), icons, tab bar. */
const params = new URLSearchParams(location.search)
const lang = ['fr', 'ar'].includes(params.get('lang')) ? params.get('lang') : 'en'
const root = document.documentElement
root.lang = lang
root.dir = lang === 'ar' ? 'rtl' : 'ltr'
root.dataset.theme = params.get('theme') === 'dark' ? 'dark' : 'light'
root.dataset.platform = params.get('platform') === 'android' ? 'android' : 'ios'
const L = (fr, en, ar) => ({fr, en, ar})[lang]
const $ = q => document.querySelector(q)
const ICONS = {
  back: '<path d="M15 6l-6 6 6 6"/>',
  share: '<path d="M12 15V4M8 8l4-4 4 4M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7"/>',
  heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
  check: '<path d="M6 12.5l4 4 8-9"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  scissors: '<path d="M6 3l9 12.3M18 3L9 15.3"/><circle cx="7.5" cy="18" r="3"/><circle cx="16.5" cy="18" r="3"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  person: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5.5 6.5-5.5s5.5 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.8c1.6.8 2.7 2.5 3 5.2"/>',
  nophone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/><path d="M3 3l18 18"/>',
  upload: '<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  pin: '<path d="M12 21s-6-5.5-6-10.5a6 6 0 0 1 12 0C18 15.500 12 21 12 21z"/><circle cx="12" cy="10.500" r="2.200"/>',
}
const ic = (key, size) => `<svg viewBox="0 0 24 24" aria-hidden="true"${size ? ` style="width:${size}px;height:${size}px"` : ''}>${ICONS[key]}</svg>`
const tabLabels = L(['Barbiers', 'Réservations', 'Favoris', 'Profil'], ['Barbers', 'Bookings', 'Saved', 'Profile'], ['الحلاقين', 'حجوزاتي', 'المفضلة', 'حسابي'])
const tabBar = (active = 0) => `<nav class="tabbar" aria-label="${L('Navigation', 'Main', 'التنقل')}">${tabLabels.map((label, i) => `<div class="${i === active ? 'on' : ''}"><i>${ic(['scissors', 'calendar', 'heart', 'person'][i])}</i>${label}</div>`).join('')}</nav><div class="bar"></div>`
const money = n => `<bdi>${n} ${L('DT', 'DT', 'د.ت')}</bdi>`
const mins = n => `<bdi>${n}</bdi> ${L('min', 'min', 'دقيقة')}`
