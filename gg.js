/* Grammatika o'yinlari (ingliz). Kalit = mavzu tartibi (gramatika.js dagi indeks). */
window.GGAME={
0:[
 {t:"say",e:"📦",h:"Inglizchada so'z oldida kichik so'z turadi",x:["**a book** — bitta kitob","**an apple** — bitta olma","**the sun** — quyosh","O'zbekchada bunday so'z yo'q, shuning uchun g'alati tuyuladi. Lekin qoida juda oddiy!"]},
 {t:"say",e:"🔤",h:"Avval: unli harflar",x:["Inglizchada **5 ta unli** harf bor: **a e i o u**","Qolgan hamma harf — **undosh**: b c d f g h k l m n p r s t v w x y z","Farqi: unlini cho'zib aytsa bo'ladi (**aaaa**, **oooo**)."]},
 {t:"mc",q:"Qaysi harf **unli**?",o:["e","b","t"],w:"**e** — unli (a e i o u). b va t — undosh."},
 {t:"mc",q:"**apple** qaysi harf bilan boshlanadi?",o:["a — unli","p — undosh","l — undosh"],w:"apple → birinchi harf **a**, u unli."},
 {t:"say",e:"🅰️",h:"a yoki an?",x:["So'z **undosh** bilan boshlansa → **a**","So'z **unli** bilan boshlansa → **an**","Nega? «a apple» deyish qiyin, «**an** apple» — silliq!"],ex:[["a book","bitta kitob"],["a dog","bitta it"],["an apple","bitta olma"],["an egg","bitta tuxum"]]},
 {t:"sort",h:"a yoki an?",bins:[["a",""],["an",""]],why:["**Undosh** bilan boshlanadi → **a**","**Unli** bilan boshlanadi → **an**"],
  items:[["book",0,"kitob"],["apple",1,"olma"],["cat",0,"mushuk"],["egg",1,"tuxum"],["dog",0,"it"],["orange",1,"apelsin"],["car",0,"mashina"],["umbrella",1,"soyabon"],["house",0,"uy"],["idea",1,"fikr"]]},
 {t:"say",e:"👉",h:"the — «o'sha», ikkalamiz biladigan narsa",x:["Birinchi marta aytsak → **a**: I have **a** cat.","Keyin o'sha mushuk haqida → **the**: **The** cat is black.","Dunyoda bitta bo'lgan narsa ham doim **the**: **the sun**, **the moon**."],ex:[["I have a cat. The cat is black.","Mening mushugim bor. O'sha mushuk qora."]]},
 {t:"mc",q:"I see ___ sun.",o:["the","a","an"],w:"Quyosh bitta → **the**"},
 {t:"mc",q:"I have a dog. ___ dog is big.",o:["The","A","An"],w:"Itni ikkinchi marta aytyapmiz (o'sha it) → **The**"},
 {t:"mc",q:"She has ___ orange.",o:["an","a","the"],w:"orange unli **o** bilan boshlanadi → **an**"},
 {t:"boss"}
],
1:[
 {t:"say",e:"🙋",h:"Olmosh — ism o'rniga so'z",x:["«Ali o'qiyapti. **Ali** uyda.» — zerikarli!","«Ali o'qiyapti. **U** uyda.» — yaxshi!","Mana shu **men, sen, u, biz** — olmosh."]},
 {t:"say",e:"👥",h:"Hammasi 7 ta",x:["Bosib eshiting 👇"],ex:[["I","men"],["you","sen / siz"],["he","u (erkak)"],["she","u (ayol)"],["it","u (narsa, hayvon)"],["we","biz"],["they","ular"]]},
 {t:"flash",h:"Inglizchasini toping!",items:[["men","I","we","you"],["biz","we","they","I"],["ular","they","he","we"],["u (ayol)","she","he","it"],["u (erkak)","he","she","it"]]},
 {t:"say",e:"👫",h:"O'zbekchada «u» — inglizchada uchta!",x:["**he** — erkak: brother, father","**she** — ayol: sister, mother","**it** — narsa yoki hayvon: book, cat"],ex:[["My father is home. He is home.","Otam uyda. U uyda."],["The book is new. It is new.","Kitob yangi. U yangi."]]},
 {t:"mc",q:"My mother works. ___ works.",o:["She","He","It"],w:"mother — ayol → **she**"},
 {t:"mc",q:"The book is here. ___ is new.",o:["It","She","He"],w:"Kitob — narsa → **it**"},
 {t:"mc",q:"My brother is tall. ___ is tall.",o:["He","She","It"],w:"brother — erkak → **he**"},
 {t:"say",e:"✨",h:"I doim katta harf bilan!",x:["**I** (men) — gapning o'rtasida ham doim **katta** harf.","**you** esa ham «sen», ham «siz» — inglizchada farqi yo'q."]},
 {t:"boss"}
],
2:[
 {t:"say",e:"🧩",h:"To be — «...man, ...san, ...dir»",x:["O'zbekchada: talaba**man**, talaba**san**, talaba**dir**.","Inglizchada bu qo'shimcha alohida so'z: **am / is / are**."],ex:[["I am a student.","Men talabaman."],["She is a doctor.","U shifokor."]]},
 {t:"say",e:"📋",h:"Kimga qaysi biri?",x:["**I** → **am**","**he / she / it** → **is** (bitta odam yoki narsa)","**you / we / they** → **are** (ko'p yoki «siz»)"],ex:[["I am happy.","Men xursandman."],["He is at home.","U uyda."],["We are friends.","Biz do'stmiz."]]},
 {t:"sort",h:"am, is yoki are?",bins:[["am",""],["is",""],["are",""]],why:["Faqat **I** → am","Bitta odam yoki narsa → **is**","Ko'plik yoki **you** → **are**"],
  items:[["I",0,"men"],["he",1,"u (erkak)"],["they",2,"ular"],["she",1,"u (ayol)"],["we",2,"biz"],["it",1,"u (narsa)"],["you",2,"sen / siz"],["my mother",1,"onam"],["the cats",2,"mushuklar"]]},
 {t:"mc",q:"She ___ a teacher.",o:["is","am","are"],w:"she → **is**"},
 {t:"mc",q:"They ___ at school.",o:["are","is","am"],w:"they → **are**"},
 {t:"say",e:"⚡",h:"Qisqa shakl — tez gapirish uchun",x:["I am → **I'm**","he is → **he's**","they are → **they're**","Gapirganda doim qisqasi ishlatiladi."],ex:[["I'm fine.","Men yaxshiman."],["She's here.","U shu yerda."]]},
 {t:"mc",q:"**I'm** = ?",o:["I am","I is","I are"],w:"I'm = I **am**"},
 {t:"boss"}
]};
