s=open('src.html').read()
for k,f in [('/*TEXT*/','text_base.js'),('/*ART*/','art.js'),('/*ENGINE*/','engine1.js'),('/*AUDIO*/','audio1.js'),('/*STORY*/','story_text.js'),('/*GAME*/','game.js'),('/*MINI*/','mini.js'),('/*PORT2*/','port2.js'),('/*WORLD*/','world.js'),('/*JUICE*/','juice.js'),('/*RUSH*/','rush.js'),('/*EXTRA*/','extra.js'),('/*LIFE3*/','life3.js'),('/*V18*/','v18.js'),('/*V19*/','v19.js'),('/*V20*/','v20.js'),('/*V21T*/','v21t.js'),('/*V21*/','v21.js'),('/*V21UI*/','v21ui.js'),('/*V21W*/','v21w.js'),('/*V21ADS*/','v21ads.js'),('/*V21APP*/','v21app.js'),('/*V22ART*/','v22art.js'),('/*V22LIFE*/','v22life.js'),('/*V30WEEK*/','v30week.js'),('/*V30OPS*/','v30ops.js'),('/*V30PEOPLE*/','v30people.js'),('/*V30WX*/','v30wx.js'),('/*V30FLASH*/','v30flash.js'),('/*V30PHONE*/','v30phone.js'),('/*V31*/','v31.js'),('/*V32*/','v32.js'),('/*V33TEXT*/','v33text.js'),('/*V33MAP*/','v33map.js'),('/*V33MECH*/','v33mech.js'),('/*V33ART*/','v33art.js'),('/*V33Z*/','v33z.js'),('/*V34ANIM*/','v34anim.js'),('/*V34INT*/','v34int.js'),('/*V34ART*/','v34art.js'),('/*V34MARKET*/','v34market.js'),('/*V34GLOBAL*/','v34global.js'),('/*V34Z*/','v34z.js'),('/*FONTS*/','fonts.css')]:
    assert k in s,k
    s=s.replace(k,open(f).read(),1)
import sys
open(sys.argv[1] if len(sys.argv)>1 else 'index.html','w').write(s)
print(len(s))
