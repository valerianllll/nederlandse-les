"""Generate high-contrast, square-crop-safe Open Graph cards in four languages."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import math
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'assets'
OUT.mkdir(exist_ok=True)
FONT_DIR=Path('/usr/share/fonts/truetype/artifacts/manrope')
BOLD=FONT_DIR/'Manrope_700Bold.ttf'
REG=FONT_DIR/'Manrope_400Regular.ttf'
C={
 'ru':('Тест по нидерландскому','Уровень и разбор ошибок','Бесплатно · Без регистрации'),
 'nl':('Niveautest Nederlands','Niveau en foutenanalyse','Gratis · Zonder account'),
 'uk':('Тест з нідерландської','Рівень і розбір помилок','Безкоштовно · Без реєстрації'),
 'en':('Dutch level test','Level and detailed feedback','Free · No account required')
}
def font(size,bold=True):
    return ImageFont.truetype(str(BOLD if bold else REG),size)
def text(d,xy,string,size,color,weight=True,maxw=None):
    f=font(size,weight)
    while maxw and d.textlength(string,font=f)>maxw:
        size-=1;f=font(size,weight)
    d.text(xy,string,font=f,fill=color,anchor='mm')
def rr(d,coords,r,fill,outline=None,width=1):
    d.rounded_rectangle(coords,radius=r,fill=fill,outline=outline,width=width)
for lang,(headline,sub,foot) in C.items():
    img=Image.new('RGB',(1200,630));px=img.load()
    # Restrained radial gradient, with the key text contained in a central 610px crop.
    for y in range(630):
        for x in range(1200):
            r=min(1,math.hypot((x-600)/760,(y-245)/620))
            px[x,y]=(round(27-10*r),round(81-22*r),round(64-16*r))
    d=ImageDraw.Draw(img)
    # Peripheral linework: an abstract paper stack / review card rather than fake results.
    for x,flip in [(115,1),(1085,-1)]:
        for i in range(4):
            w=166+30*i;h=275+38*i
            d.rounded_rectangle((x-w/2+flip*i*9,315-h/2,x+w/2+flip*i*9,315+h/2),radius=30+i*5,outline='#387462',width=2)
    d.ellipse((64,45,77,58),fill='#b7d79a');d.ellipse((1123,572,1136,585),fill='#b7d79a')
    # A quiet inset outline emphasizes the edges without boxing in the text.
    rr(d,(26,26,1174,604),29,None,'#507969',2)
    # Recognizable brand lockup, within small and square thumbnails.
    brand='Nederlandse Les';f=font(31);tw=d.textlength(brand,font=f)
    left=round((1200-(50+14+tw))/2)
    rr(d,(left,61,left+50,111),12,'#d9ecaf')
    text(d,(left+25,86),'NL.',24,'#163d31',True)
    d.text((left+64,86),brand,font=f,fill='#f3f8f2',anchor='lm')
    # Fine accent rule and high-contrast title.
    d.rounded_rectangle((567,132,633,136),radius=2,fill='#b7d79a')
    text(d,(600,192),headline,49,'#ffffff',True,596)
    text(d,(600,311),'A1–B2',140,'#d9ecaf',True,590)
    text(d,(600,421),sub,36,'#eff6ed',True,598)
    # Single concise benefit line; never includes artificial progress or test scores.
    rr(d,(315,486,885,550),32,'#214f41','#528473',2)
    text(d,(600,518),foot,27,'#f3f8f1',True,524)
    img.save(OUT/f'share-v2-{lang}.jpg',quality=90,optimize=True,progressive=False,subsampling=0)
