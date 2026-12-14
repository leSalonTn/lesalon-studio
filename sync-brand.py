"""Refresh the editable design boards from the app's scissors paths."""
from pathlib import Path
import json,re,shutil
import utils.transport
import utils.session
app=Path('../leSalon-app/assets')
shutil.copyfile(app/'images/icon.png','icon.png')
m=json.loads((app/'scissors.json').read_text())
def mark(color,bg):
 return f'''<g id="shears" transform="translate(60 60)" fill="{color}">
 <path class="left" d="{m['left']}"/><path class="right" d="{m['right']}"/>
 <g stroke="{color}" fill="none" stroke-linejoin="round">
 <path d="{m['arms']}" stroke-width="11"/>
 <circle cx="-22" cy="33" r="16" stroke-width="7.6"/><circle cx="22" cy="33" r="16" stroke-width="7.6"/>
 <path d="{m['rest']}" stroke-width="4.6" stroke-linecap="round"/></g>
 <circle r="6"/><circle r="{m['pivot']}" fill="{bg}"/></g>'''
Path('icons/scissors.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">'+mark('currentColor','var(--bg)')+'</svg>')
for name in ['Main','EmptyListNone']:
 p=Path('boards/'+name+'.html')
 def replace(match):
  fills=re.findall('fill="(#[0-9a-fA-F]+)"',match[0])
  return mark(fills[0],fills[-1]).replace(' id="shears"',' class="shears"')
 s=re.sub(r'(?:<path d="M76 84|<g class="shears").*?(?=</svg>)',replace,p.read_text(),flags=re.S)
 p.write_text(s.replace('bold wedge scissors, blades up','barber scissors').replace('Splash: still image, then the blades close, open back, and the name rises (~1 s).','The blades snip once and the name rises into place.'))
for suffix,bg in [('', '#0B6E79'),('Dark','#0F2A2D')]:
 p=Path('boards/SplashVUp'+suffix+'.html')
 p.write_text('''<!doctype html><html lang="en"><meta charset="utf-8"><title>leSalon · Splash</title>
<link rel="stylesheet" href="../fonts/type.css"><style>
body{margin:0;background:BG;color:white;text-align:center}
main{height:844px;width:390px;position:relative}
svg{position:absolute;left:117px;top:344px}
strong{position:absolute;top:504px;left:0;width:100%;font:700 40px/48px Alexandria,sans-serif;opacity:0}
section{position:absolute;inset:0;background:BG}
iframe{width:100%;height:100%;border:none;pointer-events:none}main{cursor:pointer}
</style><main><iframe title="Welcome preview" tabindex="-1" src="Welcome.html?still=1"></iframe><section><svg width="156" height="156" viewBox="0 0 120 120">'''.replace('BG',bg).replace('Welcome.html?still=1','Welcome.html?still=1&amp;theme=dark' if suffix else 'Welcome.html?still=1')+mark('#fff',bg)+'''</svg><strong>leSalon</strong></section></main><script src="splash.js"></script></html>'''.replace('BG',bg))
