const icon=path=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>'
const close='<button class="close" aria-label="Close">'+icon('M6 6l12 12M18 6L6 18')+'</button>'
const google='<button><svg viewBox="0 0 24 24"><path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.57c2.09-1.92 3.27-4.75 3.27-8.09Z"/><path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.99.66-2.25 1.05-3.72 1.05-2.86 0-5.29-1.93-6.16-4.53H2.16v2.84A11 11 0 0 0 12 23Z"/><path fill="#fbbc05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.16a11 11 0 0 0 0 9.88Z"/><path fill="#ea4335" d="M12 5.37c1.62 0 3.06.56 4.2 1.64l3.15-3.15A10.57 10.57 0 0 0 12 1a11 11 0 0 0-9.84 6.06L5.84 9.9A6.57 6.57 0 0 1 12 5.37Z"/></svg>Continue with Google</button>'
const email='<button class="primary">'+icon('M3 5h18v14H3z M3 6l9 7 9-7')+'Continue with email</button>'
const signup='<small>New to leSalon? <span class="link">Create an account</span></small>'
const params=new URLSearchParams(location.search)
const ios=params.get('platform')!=='android'
const apple=ios?'<button class="apple"><span aria-hidden="true"></span>Sign in with Apple</button>':''
const pages={
A:`<div id="salon"></div><div class="shade"></div><main><div class="grab"></div>${close}<h1>Sign in to book</h1><div class="booking"><img src="../icons/salon-karim.svg"><div><b>Salon Karim</b><br><span>Today · 15:30 · 30 min</span></div><strong>15 DT</strong></div>${apple}${google}${email}${signup}</main>`,
B:`<main>${close}<div class="brand"><img src="../icon.png"><b>leSalon</b></div><h1>Sign in</h1><p>Continue your booking at Salon Karim.</p><label>Email</label><div class="field">you@example.com</div><label>Password</label><div class="field">Enter your password ${icon('M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0')}</div><div class="forgot link">Forgot password?</div><button class="primary">Sign in</button><div class="or">or</div>${apple}${google}${signup}</main>`,
}
document.body.innerHTML=pages[document.body.className]+'<div class="bar"></div>'
const lang=params.get('lang')||'en'
const root=document.documentElement
root.dataset.platform=ios?'ios':'android'
root.lang=lang
if(lang==='ar' && params.get('font')==='almarai')root.dataset.font='almarai'
root.dir=lang==='ar'?'rtl':'ltr'
document.body.classList.add(params.get('theme')==='dark'?'dark':'light')
const strings=[
['Sign in with Apple','Se connecter avec Apple','تسجيل الدخول باستخدام Apple'],
['Close','Fermer','إغلاق'],
['Sign in to book','Se connecter pour réserver','سجّل الدخول للحجز'],
['Today · 15:30 · 30 min',"Aujourd’hui · 15:30 · 30 min",'اليوم · 15:30 · 30 دق'],
['15 DT','15 DT','15 د.ت'],
['Continue with Google','Continuer avec Google','المتابعة باستخدام Google'],
['Continue with email','Continuer par e-mail','المتابعة بالبريد الإلكتروني'],
['New to leSalon?','Nouveau sur leSalon ?','جديد في leSalon؟'],
['Create an account','Créer un compte','إنشاء حساب'],
['Sign in','Se connecter','تسجيل الدخول'],
['Continue your booking at Salon Karim.','Poursuivez votre réservation chez Salon Karim.','تابع حجزك في صالون كريم.'],
['Email','E-mail','البريد الإلكتروني'],
['Password','Mot de passe','كلمة المرور'],
['Enter your password','Votre mot de passe','أدخل كلمة المرور'],
['Forgot password?','Mot de passe oublié ?','نسيت كلمة المرور؟'],
['or','ou','أو'],
['Salon Karim','Salon Karim','صالون كريم'],
['La Marsa · 0.8 km · ★ 4.7 (38)','La Marsa · 0,8 km · ★ 4,7 (38)','المرسى · 0.8 كم · ★ 4.7 (38)'],
['Open until 20:00','Ouvert jusqu’à 20:00','مفتوح حتى 20:00'],
['Walk-ins','Sans RDV','قائمة الانتظار'],
['3 waiting','3 en attente','3 في الانتظار'],
['Get my spot','Prendre mon tour','انضمّ'],
['Services','Prestations','الخدمات'],
['Coupe homme','Coupe homme','قص شعر'],
['30 min','30 min','30 دق']
]
const dict=new Map(strings.map(row=>[row[0],row[{en:0,fr:1,ar:2}[lang]]]))
const frame=document.querySelector('#salon')
if(frame)frame.outerHTML=`<div class="back"><section><i>‹</i><i>↑</i><i>♡</i></section><section><img src="../icons/salon-karim.svg"><div><b>Salon Karim</b><br><span>La Marsa · 0.8 km · ★ 4.7 (38)</span><br><em>Open until 20:00</em></div></section><article><div><span>Walk-ins</span><br><strong>3 waiting</strong></div><button>Get my spot</button></article><h2>Services</h2><p><i></i><span>Coupe homme<br>30 min</span><strong>15 DT</strong></p></div>`
const nodes=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
while(nodes.nextNode()){
 const node=nodes.currentNode,key=node.data.trim()
 if(dict.has(key))node.data=node.data.replace(key,dict.get(key))
}
document.querySelector('.close').ariaLabel=dict.get('Close')

if (document.body.classList.contains('B')) {
  const back = document.querySelector('.close')
  back.innerHTML = icon('M15 5l-7 7 7 7')
  back.ariaLabel = {en:'Back',fr:'Retour',ar:'رجوع'}[lang]
}
