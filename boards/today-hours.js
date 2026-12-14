// Studio fixture: Monday 14 December, 10:10 in Tunis. No persistence.
if (stage === 'closed') {
  const days = L(
    ['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'],
    ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
    ['الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت','الأحد']
  )
  const c = {
    title:L('Horaires du salon','Salon hours','أوقات العمل'),
    once:L('Aujourd’hui','Today only','اليوم فقط'),
    weekly:L('Chaque semaine','Weekly','كل أسبوع'),
    date:L('Lundi 14 décembre','Monday, 14 December','الاثنين 14 ديسمبر'),
    hint:L('Les autres lundis restent fermés.','Other Mondays stay closed.','يبقى الصالون مغلقًا بقية أيام الاثنين.'),
    from:L('Ouverture','Opens','الفتح'), to:L('Fermeture','Closes','الإغلاق'),
    closed:L('Fermé','Closed','مغلق'),
    save:L('Enregistrer','Save changes','حفظ التغييرات'),
    open:L('Ouvrir aujourd’hui','Open today','فتح الصالون اليوم'),
    cancel:L('Annuler','Cancel','إلغاء'),done:L('Valider','Done','تأكيد'),
    invalid:L('La fermeture doit suivre l’ouverture.','Closing time must be after opening.','يجب أن يكون الإغلاق بعد الفتح.'),
    past:L('Choisissez une fermeture après 10:10.','Choose a closing time after 10:10.','اختر وقت إغلاق بعد 10:10.'),
    repeat:L('Ce changement se répète chaque semaine.','This change repeats every week.','يتكرّر هذا التغيير كل أسبوع.'),
    edit:L('Modifier les horaires','Edit hours','تعديل أوقات العمل'),
    changed:L('Modifié','Edited','تعديل'),
    openDay:L('Jour d’ouverture','Open on this day','يوم عمل'),
    addBreak:L('Ajouter une pause','Add a break','إضافة استراحة'),
    breakLabel:L('Pause','Break','استراحة'),
    addRange:L('Ajouter une réouverture','Add a reopening','إضافة إعادة فتح'),
    reopen:L('Réouverture','Reopens','إعادة الفتح'),
    removeReopen:L('Retirer la réouverture','Remove the reopening','إزالة إعادة الفتح'),
    remove:L('Retirer','Remove','إزالة'),
    breakFrom:L('Début','Starts','البداية'), breakTo:L('Fin','Ends','النهاية'),
    breakInside:L('La pause doit être pendant l’ouverture.','The break must be within opening hours.','يجب أن تكون الاستراحة ضمن أوقات العمل.'),
    rangeAfter:L('La réouverture doit être après la fermeture.','Reopening must be after closing.','يجب أن تكون إعادة الفتح بعد الإغلاق.'),
  }
  // Lunch break proposal: ?brk=pause (a break inside the day) or ?brk=range (a second time range).
  const brk = params.get('brk')==='range' ? 'range' : 'pause'
  const sheet = document.createElement('dialog')
  sheet.id='hours'
  sheet.setAttribute('aria-labelledby','hoursTitle')
  document.body.append(sheet)
  const standard=['09:00','18:00']
  let schedule=[null,['08:00','17:00','12:00','14:00'],standard,standard,['09:00','13:00'],['09:00','19:00'],null]
  let special=null, week, today, weekly, editing, draft, enabled
  const changed=i=>String(week[i])!==String(schedule[i])
  const period=range=>range?`<bdi dir="ltr">${range[2]?`${range[0]} – ${range[2]} · ${range[3]} – ${range[1]}`:`${range[0]} – ${range[1]}`}</bdi>`:c.closed
  const active=()=>editing!==null?draft:today
  const times=Array.from({length:96},(_,i)=>String(Math.floor(i/4)).padStart(2,'0')+':'+String(i%4*15).padStart(2,'0'))
  function field(label,i){
    return `<label>${label}<select dir="ltr" data-time="${i}">${times.map(v=>`<option ${v===active()[i]?'selected':''}>${v}</option>`).join('')}</select></label>`
  }
  function validate(){
    const [from,to,bf,bt]=active()
    const editingDay=editing!==null && enabled
    const breakBad=editingDay && bf && (bt<=bf || bf<=from || bt>=to)
    const message=weekly && (editing===null || !enabled)?'':to<=from?c.invalid:breakBad?(brk==='range'?c.rangeAfter:c.breakInside):!weekly && to<='10:10'?c.past:''
    $('#hoursError').textContent=message
    $('#hours .confirm').disabled=!!message || (weekly && editing===null && !week.some((_,i)=>changed(i)))
  }
  function draw(){
    const day=editing!==null
    const list=weekly && !day
    const title=day?days[editing]:c.title
    const controls=day?`<label class="toggleDay">${c.openDay}<input type="checkbox" role="switch" ${enabled?'checked':''}></label>`:
      `<div class="scope"><button id="once" aria-pressed="${!weekly}">${c.once}</button><button id="weekly" aria-pressed="${weekly}">${c.weekly}</button></div>`
    const rows=days.map((name,i)=>`<button data-day="${i}" class="${changed(i)?'edited':''}">
      <span>${name}${changed(i)?`<small>${c.changed}</small>`:''}</span><span>${period(week[i])}</span>${icon('chev')}</button>`).join('')
    sheet.innerHTML=`<div class="handle"></div><div class="sheetTitle"><h2 id="hoursTitle">${title}</h2>
      <button id="dismiss" aria-label="${c.cancel}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg></button></div>
      ${controls}
      <div class="hoursBody">${list?rows:`${day?'':`<b>${c.date}</b>`}
        ${!day||enabled?(day&&brk==='range'&&draft[2]
          ? `<div class="times">${field(c.from,0)}${field(c.to,2)}</div>
             <div class="times reopen">${field(c.reopen,3)}${field(c.to,1)}</div>
             <button class="link danger" id="dropBreak">${c.removeReopen}</button>`
          : `<div class="times">${field(c.from,0)}${field(c.to,1)}</div>`):''}
        ${day&&enabled&&brk==='pause'&&draft[2]?`<div class="breakRow"><b>${c.breakLabel}</b><button class="link danger" id="dropBreak">${c.remove}</button></div>
          <div class="times">${field(c.breakFrom,2)}${field(c.breakTo,3)}</div>`:''}
        ${day&&enabled&&!draft[2]?`<button class="link addBreak" id="addBreak">+ ${brk==='range'?c.addRange:c.addBreak}</button>`:''}
        <small>${day?c.repeat:schedule[0]?L('Vos horaires habituels restent inchangés.','Your weekly hours stay the same.','لا يتغيّر جدولك الأسبوعي.'):c.hint}</small>`}</div>
      <small id="hoursError" role="alert"></small>
      <button class="confirm" id="${day?'doneDay':'saveHours'}">${day?c.done:weekly?c.save:c.open}</button>`
    $('#dismiss').onclick=()=>{if(day){editing=null; draw()}else sheet.close()}
    if(day){
      $('.toggleDay input').onchange=e=>{enabled=e.target.checked;draw()}
      if($('#addBreak')) $('#addBreak').onclick=()=>{draft[2]='12:00';draft[3]='14:00';draw()}
      if($('#dropBreak')) $('#dropBreak').onclick=()=>{draft.length=2;draw()}
    }else{
      for(const id of ['once','weekly']) $('#'+id).onclick=()=>{weekly=id==='weekly';draw()}
    }
    sheet.querySelectorAll('[data-day]').forEach(button=>button.onclick=()=>{
      editing=Number(button.dataset.day)
      draft=[...(week[editing]||standard)]
      enabled=!!week[editing]
      draw()
    })
    sheet.querySelectorAll('select').forEach(el=>el.onchange=()=>{active()[el.dataset.time]=el.value;validate()})
    $('#hours .confirm').onclick=()=>{
      if(day){week[editing]=enabled?draft:null;editing=null;draw();return}
      if(weekly) schedule=week
      else special=today
      sheet.close()
      const range=special||schedule[0]
      const available=range && range[1]>'10:10'
      $('.rest').outerHTML=rest(!available)
      if(available){
        $('#shareInvite').insertAdjacentHTML('afterend',`<button id="savedHours" aria-label="${c.edit} · ${range.join(' – ')}">${period(range)} ${icon('chev')}</button>`)
        $('#savedHours').onclick=start
        $('#shareInvite').focus({preventScroll:true})
      }else{
        if(range) $('.rest small').textContent=L('Les horaires du jour sont terminés.','Today’s hours have ended.','انتهت أوقات العمل اليوم.')
        $('#openHours').onclick=start
        $('#openHours').focus({preventScroll:true})
      }
      $('main').scrollTop=0
    }
    validate()
  }
  function start(){
    week=schedule.slice()
    today=[...(special||schedule[0]||['10:15','18:00'])]
    weekly=!!schedule[0] && !special
    editing=null
    draw()
    sheet.showModal()
  }
  $('#openHours').onclick=start
  sheet.onclick=e=>{if(e.target===sheet && e.clientY<sheet.getBoundingClientRect().top)sheet.close()}
}
