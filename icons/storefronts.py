"""Generate stable salon placeholders from a salon key, shared across locales."""
from pathlib import Path
from hashlib import sha256
palettes=[('#D9F1EF','#085960','#158A91','#FFF8E6'),('#F6E8D6','#763B2B','#C46442','#FFF8E6'),('#E0EFFB','#184D76','#498CC5','#FFFDF5')]
for key in ('salon-karim','chez-hedi'):
    seed=int(sha256(key.encode()).hexdigest(),16)
    bg,ink,accent,light=palettes[seed%len(palettes)]
    print(key,accent)
    stripes=''.join(f'<path fill="{accent if i%2==0 else light}" d="M{11+6*i} 15h6L{7+(i+1)*50/7} 25v1a3.57 3.57 0 0 1-7.14 0v-1Z"/>' for i in range(7))
    Path(__file__).with_name(key+'.svg').write_text(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
<rect width="64" height="64" rx="16" fill="{bg}"/>
<path fill="{ink}" opacity=".12" d="M12 26h43v28H12z"/>
<rect x="11" y="21" width="42" height="31" rx="2" fill="{light}"/>
<path fill="{ink}" d="M16 52V39a7 7 0 0 1 14 0v13z"/>
<circle cx="27" cy="44" r="1" fill="{light}"/>
<rect x="34" y="33" width="14" height="14" rx="2" fill="{ink}"/>
<path stroke="{bg}" stroke-width="1.5" stroke-linecap="round" d="M37 39l3-3m-2 7 6-6"/>
<path stroke="{accent}" stroke-width="2" stroke-linecap="round" d="M34 48h14"/>
<path stroke="{ink}" stroke-width="2.5" stroke-linecap="round" d="M9 52h46M13 14h38"/>
<path fill="{ink}" opacity=".14" d="M11 23h42v8H11z"/>
{stripes}
<path fill="{ink}" opacity=".15" d="M7 25h50v1H7z"/>
</svg>''')
