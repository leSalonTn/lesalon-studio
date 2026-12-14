// Mirror AnimatedSplash.tsx. Both paths live inside the translated shears group.
const left=document.querySelector('.left'),right=document.querySelector('.right')
const word=document.querySelector('strong'),overlay=document.querySelector('section')
const progress=(t,duration)=>Math.min(1,Math.max(0,t/duration))
const out=x=>1-(1-x)**3
let frame
function replay(){
 cancelAnimationFrame(frame)
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const start=performance.now()
 function draw(now){
  const t=now-start
  const angle=reduced?0:28*progress(t-100,150)**3*(1-progress(t-250,260))**3
  left.setAttribute('transform','rotate('+angle+')')
  right.setAttribute('transform','rotate('+(-angle)+')')
  const rise=reduced?0:out(progress(t-480,280))
  word.style.opacity=rise
  word.style.transform='translateY('+12*(1-rise)+'px)'
  const fade=reduced?progress(t,150):progress(t-1000,220)
  overlay.style.opacity=1-(fade<.5?2*fade*fade:1-2*(1-fade)**2)
  if(fade<1)frame=requestAnimationFrame(draw)
 }
 draw(start)
}
document.querySelector('main').onclick=replay
document.fonts.ready.then(replay)
