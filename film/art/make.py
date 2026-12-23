import os
A={}
A['vera']=('#F4C430','''<path d="M58 128c-8-34 18-70 58-72 22-1 30 12 52 14 30 3 48 26 42 58-5 28 6 40-14 60-22 22-44 8-66 14-30 8-64-4-70-34-3-16 2-26-2-40z" fill="#FFFDF5"/><circle cx="132" cy="126" r="36" fill="#F08A1D"/><path d="M112 118a22 22 0 0 1 16-14" stroke="#FFD28A" stroke-width="8" stroke-linecap="round" fill="none"/>''')
A['yeti']=('#1F6F8B','''<path d="M40 176 92 70l28 34 24-52 74 124z" fill="#F2F7F7"/><path d="M144 52l74 124h-62l-22-54z" fill="#BFD9DE"/><path d="M92 70l28 34-10 72H40z" fill="#fff"/><rect x="0" y="176" width="256" height="80" fill="#143F52"/><path d="M60 196h90M110 216h84" stroke="#5FA3B5" stroke-width="8" stroke-linecap="round"/>''')
A['otto']=('#E9643B','''<rect x="106" y="54" width="46" height="140" rx="23" fill="#1F6B45"/><path d="M106 146H84a22 22 0 0 1-22-22v-18" stroke="#1F6B45" stroke-width="28" stroke-linecap="round" fill="none"/><path d="M152 126h20a20 20 0 0 0 20-20V92" stroke="#1F6B45" stroke-width="28" stroke-linecap="round" fill="none"/><path d="M129 74v96M118 90v70M140 90v70" stroke="#7CC08F" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 14"/><rect x="0" y="186" width="256" height="70" fill="#F3C98B"/>''')
A['juno']=('#F7E9D0','''<circle cx="128" cy="128" r="84" fill="#F28C1B"/><circle cx="128" cy="128" r="72" fill="#FFF3DC"/>'''+''.join(f'<path d="M128 118 L104 70 A60 60 0 0 1 152 70 Z" fill="#F6A233" stroke="#F6A233" stroke-width="6" stroke-linejoin="round" transform="rotate({i*60} 128 128)"/>' for i in range(6)))
A['pylon']=('#2B2D33','''<path d="M112 48h32l40 140H72z" fill="#F0522B"/><path d="M103.400 78h49.200l9 32H94.400zM86 140h84l9 32H77z" fill="#F6F3EC"/><rect x="48" y="186" width="160" height="24" rx="6" fill="#F0522B"/>''')
A['maya']=('#F5B8C4','''<path d="M46 128c26-50 92-58 132-14l36-32v92l-36-32c-40 44-106 36-132-14z" fill="#C8283B"/><path d="M96 84c14 30 14 58 0 88" stroke="#F5B8C4" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="76" cy="118" r="9" fill="#fff"/><circle cx="75" cy="118" r="4" fill="#1b1b1b"/><path d="M122 112c8 10 8 22 0 32M146 112c8 10 8 22 0 32" stroke="#8F1727" stroke-width="7" fill="none" stroke-linecap="round"/>''')
A['liam']=('#3D8C5A','''<circle cx="128" cy="128" r="84" fill="#17181B"/><circle cx="128" cy="116" r="40" fill="#F7F4EC"/><circle cx="128" cy="103" r="10" fill="none" stroke="#17181B" stroke-width="8"/><circle cx="128" cy="126" r="13" fill="none" stroke="#17181B" stroke-width="8"/>''')
for n,(bg,b) in A.items():
    open(f'{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><rect width="256" height="256" fill="{bg}"/>{b}</svg>')
# minigolf, seen from above
hole='''<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080" font-family="Bahnschrift,Arial" font-weight="600">
<rect width="1920" height="1080" fill="#D8C48F"/>
<g fill="#C7B178">'''+''.join(f'<circle cx="{(i*i*397+i*61)%1920}" cy="{(i*i*223+i*137)%1080}" r="{5+i%4*3}"/>' for i in range(90))+'''</g>
<path d="M200 820V300a90 90 0 0 1 90-90h760a90 90 0 0 1 90 90v190h330a90 90 0 0 1 90 90v240a90 90 0 0 1-90 90H880a90 90 0 0 1-90-90V560H560v260a90 90 0 0 1-90 90H290a90 90 0 0 1-90-90z" fill="#3E9A5C" stroke="#7A4326" stroke-width="30" stroke-linejoin="round"/>
<path d="M215 700h330v90H215zM215 520h330v90H215zM215 340h575v90H215zM870 225h110v335H870zM1140 505h110v390h-110zM1360 505h110v390h-110z" fill="#48A868" opacity=".7"/>
<g><rect x="800" y="225" width="26" height="150" fill="#7A4326"/><rect x="1230" y="730" width="30" height="165" fill="#7A4326"/>
<path d="M660 250c70 10 90 60 60 110s-120 40-130-10 10-110 70-100z" fill="#E9D7A2"/><path d="M930 690c60-10 110 20 100 70s-70 80-120 60-50-120 20-130z" fill="#4AA3C7"/><path d="M930 740c30-16 50 10 76-4M915 780c30-16 50 10 76-4" stroke="#BFE3EE" stroke-width="7" fill="none" stroke-linecap="round"/></g>
<g stroke-linecap="round"><path d="M372 800V520L690 470 1010 300 1060 560 1330 640" fill="none" stroke="#FFF8E4" stroke-width="7" stroke-dasharray="4 24"/></g>
<circle cx="1440" cy="690" r="20" fill="#16261B"/><path d="M1440 690V520" stroke="#F6F3EC" stroke-width="9"/><path d="M1443 520l104 34-104 38z" fill="#E4472B"/>
<circle cx="1330" cy="640" r="17" fill="#FFFDF5"/><circle cx="1312" cy="800" r="17" fill="#F4C430"/><circle cx="372" cy="800" r="17" fill="#F5B8C4"/><circle cx="1096" cy="430" r="17" fill="#F0522B"/>
<g><circle cx="1690" cy="250" r="96" fill="#2F7F4C"/><circle cx="1750" cy="320" r="76" fill="#3A9159"/><circle cx="90" cy="150" r="80" fill="#2F7F4C"/><circle cx="660" cy="760" r="58" fill="#3A9159"/><circle cx="1720" cy="980" r="110" fill="#2F7F4C"/></g>
<g><rect x="1050" y="48" width="520" height="70" fill="#17181B"/><text x="1078" y="95" font-size="36" fill="#F4C430">HOLE 7</text><text x="1242" y="95" font-size="36" fill="#fff">PAR 3, Otto to putt</text></g></svg>'''
open('graphite-scoreboard.svg','w').write(hole)
