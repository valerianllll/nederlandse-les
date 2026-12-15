"""Generate the project's original, typographic social cards and icons."""
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import math
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'assets'
OUT.mkdir(exist_ok=True)
FONT='/usr/share/fonts/truetype/artifacts/manrope/Manrope_700Bold.ttf'
REG='/usr/share/fonts/truetype/artifacts/manrope/Manrope_400Regular.ttf'
def font(size,bold=True):
    return ImageFont.truetype(FONT if bold else REG,size)
def txt(d,xy,s,size,fill,bold=True,anchor=None):
    d.text(xy,s,font=font(size,bold),fill=fill,anchor=anchor)
def rounded(d, xy, radius, fill, outline=None, width=1):
    d.rounded_rectangle(xy,radius=radius,fill=fill,outline=outline,width=width)
def logo(d,x,y,size,fill='#153f33',white='#ffffff'):
    rounded(d,(x,y,x+size,y+size),round(size*.23),fill)
    txt(d,(x+size*.46,y+size*.49),'NL',round(size*.46),white,True,'mm')
    r=max(2,round(size*.045));d.ellipse((x+size*.81-r,y+size*.80-r,x+size*.81+r,y+size*.80+r),fill='#d9ecaf')
copies={
 'ru':('Узнайте свой уровень','Поймите свои ошибки','Нидерландский · A1–B2','Тест с персональным разбором','Грамматика','Лексика','Чтение','Аудирование'),
 'nl':('Ontdek je niveau','Begrijp je fouten','Nederlands · A1–B2','Test met persoonlijke uitleg','Grammatica','Woordenschat','Lezen','Luisteren'),
 'uk':('Дізнайтеся свій рівень','Зрозумійте свої помилки','Нідерландська · A1–B2','Тест із персональним розбором','Граматика','Лексика','Читання','Аудіювання'),
 'en':('Discover your level','Understand your mistakes','Dutch · A1–B2','Test with personal feedback','Grammar','Vocabulary','Reading','Listening')
}
for lang,arr in copies.items():
    img=Image.new('RGB',(1200,630),'#f5f7f0');d=ImageDraw.Draw(img)
    # Large brand, clean typography and a readable graphic at mobile preview sizes.
    rounded(d,(25,25,1175,605),32,'#ffffff','#dce7dc',2)
    logo(d,65,58,66)
    txt(d,(151,61),'Nederlandse Les',31,'#153f33')
    txt(d,(151,102),'NT2 Niveautest',21,'#667b6e',False)
    txt(d,(66,163),arr[2],25,'#326b53')
    # Fit headline lines independently.
    for y,line in [(207,arr[0]),(285,arr[1])]:
        size=57
        while d.textlength(line,font=font(size))>720:size-=1
        txt(d,(62,y),line,size,'#173c30')
    txt(d,(67,405),arr[3],28,'#536c60',False)
    rounded(d,(67,473,367,539),16,'#24654f')
    txt(d,(217,506),'A1  ·  A2  ·  B1  ·  B2',25,'#ffffff',True,'mm')
    # illustration of the report without fabricated statistics or numerical scores
    rounded(d,(820,66,1136,563),25,'#153f33')
    txt(d,(978,125),'A1–B2',51,'#d9ecaf',True,'mm')
    d.line((851,165,1104,165),fill='#426a59',width=2)
    for i,skill in enumerate(arr[4:]):
        yy=191+i*85
        rounded(d,(850,yy,1106,yy+63),12,'#275347')
        rounded(d,(866,yy+16,896,yy+46),9,'#d9ecaf')
        d.line((874,yy+31,880,yy+37,889,yy+23),fill='#153f33',width=3)
        size=22
        while d.textlength(skill,font=font(size))>185:size-=1
        txt(d,(908,yy+17),skill,size,'#f3f8f0')
    img.save(OUT/f'preview-{lang}.jpg',quality=92,optimize=True,progressive=True)
for size,name in [(32,'favicon-32.png'),(180,'apple-touch-icon.png'),(192,'icon-192.png')]:
    img=Image.new('RGB',(size,size),'#f5f7f0');d=ImageDraw.Draw(img)
    margin=max(1,round(size*.035));logo(d,margin,margin,size-2*margin)
    img.save(OUT/name,optimize=True)
