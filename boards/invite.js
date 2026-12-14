const invitation = {
  fr: {
    label:'Inviter mes clients', title:'Exemple d’invitation',
    booking:'Demandez un rendez-vous chez Salon Karim à La Marsa sur leSalon.',
    walkin:'Prenez votre tour à distance chez Salon Karim à La Marsa sur leSalon.',
    copy:'Copier le message', done:'Message copié', close:'Fermer', manual:'Sélectionnez le texte pour le copier.'
  },
  en: {
    label:'Invite clients', title:'Sample invitation',
    booking:'Request an appointment at Salon Karim in La Marsa on leSalon.',
    walkin:'Get your spot at Salon Karim in La Marsa from home with leSalon.',
    copy:'Copy message', done:'Message copied', close:'Close', manual:'Select the text to copy it.'
  },
  ar: {
    label:'دعوة الحرفاء', title:'مثال على الدعوة',
    booking:'اطلب موعدًا في صالون كريم بالمرسى عبر leSalon.',
    walkin:'خذ دورك عن بُعد في صالون كريم بالمرسى عبر leSalon.',
    copy:'نسخ الرسالة', done:'تم نسخ الرسالة', close:'إغلاق', manual:'حدّد النص لنسخه.'
  }
}
function previewInvitation(lang, mode) {
  const t = invitation[lang]
  const dialog = document.createElement('dialog')
  dialog.id = 'invite'
  dialog.setAttribute('aria-labelledby','inviteTitle')
  dialog.innerHTML = `<h2 id="inviteTitle">${t.title}</h2><p>${t[mode]}</p>
    <button aria-live="polite">${t.copy}</button><button>${t.close}</button>`
  const [copy,close] = dialog.querySelectorAll('button')
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(t[mode])
      copy.textContent = t.done
    } catch {
      window.getSelection().selectAllChildren(dialog.querySelector('p'))
      copy.textContent = t.manual
    }
  }
  close.onclick = () => dialog.close()
  dialog.onclose = () => dialog.remove()
  document.body.append(dialog)
  dialog.showModal()
}
