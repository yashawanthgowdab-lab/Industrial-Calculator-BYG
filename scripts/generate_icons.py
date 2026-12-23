"""Create installable native launcher icons and web icons from the bundled BYG artwork.
Use the rich generated logo in assets/icon-512.png when supplied; SVG fallback is generated from a few geometric primitives.
"""
from pathlib import Path
import math
from PIL import Image,ImageDraw,ImageFont
ROOT=Path(__file__).resolve().parents[1]
assets=ROOT/'www'/'assets';assets.mkdir(parents=True,exist_ok=True)
source=assets/'approved-byg-logo.jpg'
if not source.exists(): source=assets/'icon-512.png'
if source.exists(): base=Image.open(source).convert('RGB').resize((512,512),Image.Resampling.LANCZOS)
else:
    base=Image.new('RGB',(512,512),(7,18,33));d=ImageDraw.Draw(base)
    d.rounded_rectangle((8,8,504,504),radius=94,outline='#08c2ff',width=12)
    cx=256;cy=210
    for a in range(0,360,30):
        t=math.radians(a);x=cx+132*math.cos(t);y=cy+132*math.sin(t)
        d.ellipse((x-16,y-16,x+16,y+16),fill='#adcadb')
    d.ellipse((143,97,369,323),fill='#173047',outline='#d6e6f4',width=14)
    d.polygon([(184,155),(270,127),(342,163),(260,199)],fill='#c1d5e5')
    d.polygon([(184,155),(260,199),(260,279),(184,239)],fill='#5c84a5')
    d.polygon([(260,199),(342,163),(342,243),(260,279)],fill='#769fbd')
    d.ellipse((237,156,291,186),fill='#0b2034',outline='white',width=4)
    def f(sz,bold=True):
        for path in ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','/usr/share/fonts/truetype/liberation2/LiberationSans-Bold.ttf']:
            if Path(path).exists():return ImageFont.truetype(path,sz)
        return ImageFont.load_default()
    d.text((256,330),'BYG',anchor='mm',font=f(112),fill='#f1f6fc',stroke_width=1,stroke_fill='#8ba2b7')
    d.rounded_rectangle((74,391,438,443),radius=7,fill='#0566bc')
    d.text((256,417),'INDUSTRIAL CALC',anchor='mm',font=f(25),fill='white')
base.save(assets/'icon-512.png');base.resize((192,192),Image.Resampling.LANCZOS).save(assets/'icon-192.png')
android=ROOT/'android'/'app'/'src'/'main'/'res'
for name,px in {'mipmap-mdpi':48,'mipmap-hdpi':72,'mipmap-xhdpi':96,'mipmap-xxhdpi':144,'mipmap-xxxhdpi':192}.items():
    dest=android/name;dest.mkdir(parents=True,exist_ok=True)
    for n in ['ic_launcher.png','ic_launcher_round.png','ic_launcher_foreground.png']:
        base.resize((px,px),Image.Resampling.LANCZOS).save(dest/n)
# Google Play feature graphic
fimage=Image.new('RGB',(1024,500),(7,18,32));draw=ImageDraw.Draw(fimage)
for y in range(500):draw.line((0,y,1024,y),fill=(int(7+y*.014),int(25+y*.03),int(44+y*.045)))
icon=base.resize((370,370),Image.Resampling.LANCZOS);fimage.paste(icon,(32,65))
fonts=['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','/usr/share/fonts/truetype/liberation2/LiberationSans-Bold.ttf']
path=next((p for p in fonts if Path(p).exists()),None)
font=lambda size:ImageFont.truetype(path,size) if path else ImageFont.load_default()
draw.text((437,170),'INDUSTRIAL',font=font(58),fill='#e3f5ff')
draw.text((437,240),'CALCULATOR BYG',font=font(40),fill='#33d7ff')
draw.text((441,326),'MATERIAL  •  GEOMETRY  •  COSTING',font=font(19),fill='#a6c3d7')
fimage.save(assets/'feature-graphic.png')
print('Web icon, Android launchers, store feature graphic generated')