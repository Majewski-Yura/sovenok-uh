'use strict';
((root)=>{
const own=(x,k)=>Object.prototype.hasOwnProperty.call(x,k);
const check=(s,x)=>{
 if(s.type==='pick')return x===s.answer;
 if(s.type==='build')return Array.isArray(x)&&x.length===s.answer.length&&x.every((id,i)=>s.answer[i]===id);
 return !!x&&Object.keys(x).length===s.options.length&&s.options.every(t=>own(x,t.id)&&x[t.id]===s.answer[t.id]);
};
const allowed=(lessons,earned,i)=>i===0||earned.has(lessons[i-1].id);
const key=/^be-(0[1-9]|[1-3]\d|4[0-2])$/;
const extras=[["leaf","На дрэве зялёны, увосень жоўты.","л/і/ст","ы","Дзе «і» стаіць у канцы слова?","санкі/сініца/пірог","іголка/ліст/санкі","пачатак/сярэдзіна/канец"],["guitar","На ёй іграюць, перабіраючы струны.","гі/та/ра","га","У якім слове знік апостраф?","сямя/гара/чай","ча_ка/сям_я/_тара","й/’/гі"],["door","Яны адчыняюцца, калі ўваходзіш у пакой.","дз/ве/ры","дж","Знайдзі слова з дж.","джмель/дзень/цукар","во_к/_ед/_ала","ў/дз/дж"],["paper","Дзяўчынку завуць Аня. Падпішы яе ліст.","А/н/я","а","Якое імя трэба выправіць?","міша/Лена/Вера","а/б/в","арбуз/бусел/вожык"],["tree","Пачні са слова «Мы». Куды ідзём?","Мы/ідзём/у/лес.","ў","Дзе пасля галоснай стаіць «ў»?","пайшлі ў парк/ідзём у парк/У парку","Мы _ лесе./Ён _ лесе./_ лесе ціха.","ў/у/У"],["flower","Белыя пялёсткі і жоўтая сярэдзінка. Складзі назву кветкі.","ра/мо/нак","ру","Знайдзі слова з трыма складамі.","рамонак/ружа/мак","мак/ружа/рамонак","1/2/3"],["spring-buds","Пасля зімы прыходзіць…","в/я/сна́","е","Знайдзі памылку ў подпісе.","весна́/вада́/зіма́","в_сна́/н_га́/во́д_","я/а/ы"],["sun","Ён пачынаецца раніцай, а заканчваецца ўвечары.","дз/е/нь","д","Дзе першы гук мяккі?","лес/лук/лыжы","_юба/_ень/_ак","дз/ц/р"],["bug","Маленькі, з шасцю лапкамі, гудзе над травой.","ж/у/к","ш","Дзе першы гук звонкі?","дом/том/кот","[б]/[д]/[з]","[п]/[т]/[с]"],["seed","З яго пачынае расці расліна.","на/се/нн/е","н","Дзе патрэбны мяккі знак?","пен_/сям_я/надвор_е","жы_ё/збо_а/насе_е","цц/жж/нн"],["cat","Кот схаваўся. Пачні з назвы жывёлы і скажы, дзе ён.","Кот/пад/сталом.","да","Якое слова адказвае на пытанне «хто?»","бусел/гняздо/дрэва","бусел/стол/пад сталом","Хто?/Што?/Дзе?"],["boat","Пачні з колеру. Што робіць човен на вадзе?","Белы/човен/плыве.","плывуць.","Знайдзі дзеянне ў сказе «Сіні човен плыве».","плыве/сіні/човен","белы/човен/плыве","Які?/Што?/Што робіць?"],["speech","Топа шукае мяч. Пачні пытанне са слова «Дзе».","Дзе/мой/мяч/?",".","Які сказ трэба чытаць як пытанне?","Дзе мяч?/Вось мяч./Ура!","Дзе кот/Кот спіць/Ура, мы выйгралі","?/. /!"],["seed","Расстаў падзеі ад зярнятка да кветкі.","Пасеялі зярнятка./З’явіўся парастак./Расцвіла кветка.","Пайшлі на каток.","Які сказ не пра сад?","Мы плылі па моры./У садзе яблыні./Мы збіралі яблыкі.","Зярнятка/Парастак/Кветка","Пачатак/Сярэдзіна/Канец"],["scarf","Яго завязваюць на шыі, калі холадна.","ша/лі/к","лы","Якое слова без літары і?","шапка/шалік/рукавіцы","_ней/кн_га/санк_","і спачатку/і ўнутры/і ў канцы"],["house","Уваход у шматпавярховы дом — гэта…","пад/’/езд","ь","У якім слове знак стаіць не на месцы?","пад’е’зд/сям’я/з’ява","_ра/_тара/_ай","га/гі/ч"],["tree","У парку на ёй можна сядзець.","ла/ў/ка","у","Якое слова пачынаецца з дз?","дзень/джэм/цень","_ень/_эм/_укар","дз/дж/ц"],["book","Расстаў назвы па алфавіце. Пачні з а.","аловак/бусел/воблака","—","На якім канверце імя напісалі з малой літары?","алесь/Пятро/Ганна","А/М/Я","Алесь/Маша/Ян"],["house","Пачні з імя. Ух засталася дома.","Ух/у/хаце.","ў","Дзе трэба выправіць прыназоўнік?","Топа у садзе./Ух у садзе./Мы ў садзе.","стол/вада/вясёлка","1 галосная/2 галосныя/3 галосныя"],["sun","У небе свеціць. Складзі назву з дзвюх частак.","сон/ца","са","У якім слове толькі адзін склад?","дзень/сонца/воблака","лес/сасна/асіна","1 склад/2 склады/3 склады"],["house","Адзін дом, а калі іх шмат?","д/а/мы́","о","Знайдзі слова з памылкай.","столы́/дамы́/масты́","до́м/дамы́/мядо́к","д_м/д_мы́/м_до́к"],["tree","Тут расце шмат дрэў. Пачні з мяккага гука.","л/е/с","о","Дзе першы гук цвёрды?","нос/нітка/неба","_ень/_юба/_юдзі","ц/дз/л"],["hat","Грэе галаву зімой.","ша/п/ка","б","У якім слове першы гук глухі?","парта/дошка/бусел","[ж]/[г]/[в]","[ш]/[х]/[ф]"],["flower","Вясёлае свята, калі двое бяруць шлюб.","вя/се/лл/е","л","Дзе падвоеная літара прапушчана?","вяселе/жыццё/збожжа","кало_е/вясе_е/суме_е","сс/лл/нн"],["window","Пачні з назвы птушкі. Яна побач з акном.","Сава/каля/акна.","пад","Дзе прыназоўнік зліпся са словам?","каляакна/за акном/пад акном","Воўк/Акно/Каля акна","Хто?/Што?/Дзе?"],["flower","Пачні з колеру. Мак раскрыў пялёсткі.","Чырвоны/мак/цвіце.","цвітуць.","У сказе «Цёплы вецер дзьме» знайдзі прымету.","цёплы/вецер/дзьме","спрытная/вавёрка/скача","Якая?/Хто?/Што робіць?"],["book","Складзі паведамленне. Пачні з імя героя.","Топа/чытае/кнігу/.","?","Дзе прапусцілі вялікую літару?","сонца свеціць./Снег ідзе./Вецер дзьме.","Хто там/Ідзе дождж/Ура, канікулы","?/./!"],["cloud","Расстаў падзеі па часе. Як узнікла лужына?","Набегла хмара./Прайшоў дождж./На сцежцы засталася лужына.","Узышоў месяц.","Хмара прынесла дождж. Потым засталіся лужыны. Які загаловак падыдзе?","Пасля дажджу/У бібліятэцы/Зімовы лес","Хмара/Дождж/Лужына","Спачатку/Потым/У канцы"],["book","З яе чытаюць казкі. Пачні з к.","к/ні/га","ны","Дзе літара і сустракаецца двойчы?","фінік/кіт/шапка","іней/кіт/званкі","і спачатку/і ўнутры/і ў канцы"],["paper","На дошцы вісіць паведамленне для ўсіх. Адным словам…","аб/’/ява","ь","Дзе прапушчаны апостраф?","абява/гітара/чарніла","_ра/_пс/_эрвень","га/гі/ч"],["music","Гэта музыка. Збяры слова, якое пачынаецца з дж.","дж/а/з","дз","Дзе літара ў напісана правільна?","воўк/вуок/воук","_юба/_аз/_эгла","дз/дж/ц"],["paper","Падпішы паштоўку імем Мікола.","Мі/ко/ла","мі","Якое імя трэба выправіць?","алена/Ян/Вера","Г/Д/Е","гарох/дом/елка"],["flower","Наста любуецца кветкамі. Пачні з яе імя.","Наста/ў/садзе.","у","Дзе ў пачатку сказа памылка?","Ў садзе ружы./У садзе ружы./Там ружы.","мак/ружа/лілея","1 галосная/2 галосныя/3 галосныя"],["moon","Пасля ночы настае… Збяры слова з трох складоў.","ра/ні/ца","ны","Дзе слова падзелена на склады?","ва-да/в-ада/вад-а","ноч/вечар/раніца","1 склад/2 склады/3 склады"],["snow","Калі вада замярзае, з’яўляецца лёд. Маленькі кавалачак лёду — гэта…","л/я/до́к","е","Дзе памылка?","сосна́/сястра́/сасна́","во́з/вазы́/сястра́","в_з/в_зы́/с_стра́"],["chick","Чым птушка хапае зярняткі? Збяры назву з дз.","дз/ю/ба","ц","У якім слове першы гук мяккі?","нітка/нара/нос","_ірка/_ішыня/_ецер","дз/ц/в"],["water","Якім стаў кубак пасля мыцця?","ч/ы/сты","і","Выберы слова з памылкай.","чісты/чысты/шыны","[з]/[б]/[д]","[с]/[п]/[т]"],["tree","Усе галіны дрэва разам — гэта…","га/лл/ё","л","Якое слова напісана без памылкі?","галлё/галё/галльё","сме_е/збо_а/га_ё","цц/жж/лл"],["cat","Кот схаваўся за дрэвам. Пачні з назвы жывёлы.","Кот/за/дрэвам.","каля","Знайдзі памылку ў запісцы.","задрэвам/за дрэвам/пад дрэвам","Заяц/Мяч/За дрэвам","Хто?/Што?/Дзе?"],["cat","Пачні з прыметы. Кот хоча спаць.","Сонны/кот/пазяхае.","пазяхаюць.","Якое слова апісвае аловак у сказе «Сіні аловак ляжыць»?","сіні/аловак/ляжыць","высокая/елка/расце","Якая?/Што?/Што робіць?"],["paper","Спытай пра сшытак. Пачні са слова «Чый».","Чый/гэта/сшытак/?",".","Які сказ перадае радасць?","Ура, вясна!/Калі вясна?/Прыйшла вясна.","Хто піша/Топа піша/Як прыгожа","?/./!"],["pencil","Як з’явіўся малюнак? Збяры аповед.","Спачатку ўзялі паперу./Потым намалявалі лес./Нарэшце павесілі малюнак.","Пачалася зіма.","Які сказ не пра маляванне?","Бусел знайшоў жабу./Топа ўзяў аловак./Ух адкрыла альбом.","Узялі паперу/Намалявалі лес/Павесілі малюнак","Спачатку/Потым/Нарэшце"]];
function mix(a){
 const b=a.slice();for(let j=b.length-1;j>0;j--){const i=Math.floor(Math.random()*(j+1));[b[i],b[j]]=[b[j],b[i]]}return b
}
function prepare(data){
 const lessons=JSON.parse(JSON.stringify(data).replaceAll('вікно','акно').replaceAll('цапля','цукар').replaceAll('вы́мавіць','вымавіць').replaceAll('радуга','вясёлка').replaceAll('волле','галлё').replaceAll('сё́','сё').replaceAll('Сё́','Сё'));
 for(const [j,l] of lessons.entries()){
  const num=j+1,steps=l.steps;
  if(num===1){Object.assign(steps[1].options[3],{text:'нітка',icon:'needle'});delete steps[1].options[3].icon;steps[2].prompt='На канверце сцёрлася літара. Аднаві слова «л_ст» з трох картак.'}
  if(num===2)steps[2].prompt='Вярні першую літару ў назвы напою, гары і фрукта.';
  if(num===5)steps[2].prompt='Мы вырашылі пайсці ў лес. Складзі сказ са слоў «Мы пайшлі…».';
  if(num===6){steps[2].options[4].text='ша';steps[1].success='Параўнай націск у словах гру́ша, вада́ і акно́.'}
  if(num===7){steps[2].prompt='Сёстры — с_стра́. Збяры другое слова з трох картак.';steps[0].groups[0].text='Без пропуску'}
  if(num===17){steps[2].options[0].text='к';steps[2].success='У слове «крот» першая літара к, другая — р.'}
  if(num===19||num===33){steps[0].prompt='Якая з гэтых літар абазначае галосны гук?';steps[0].hint='Гласный звук можно протянуть голосом без преграды.'}
  if(num===27){l.exam[1].prompt='Як запісаць пытанне «калі пачнецца дождж…»?';l.exam[1].options[1].text='калі пачнецца дождж?'}
  if(num===28)steps[1].prompt='Што адбылося першым? Топа знайшоў канверт, паглядзеў на адрас і аддаў канверт Ух.';
  if(num===30){const x=l.exam[0];x.prompt='Як падпісаць малюнак з пёрамі?';x.options.forEach((o,i)=>o.text=['пер’е','перье','пер’е’'][i]);x.success='Пішам «пер’е» з апострафам.'}
  if(num===17||num===31){steps[0].prompt='Якая літара мае дужку над сабой у слове «'+(num===17?'лаўка':'каўш')+'»?';steps[3].prompt='Якімі літарамі запісаны першы гук у слове «'+(num===17?'дзірка':'дзюба')+'»?'}
  for(const s of [...steps,...l.exam]){
   s.prompt=s.prompt.split(' Карткі:')[0].replace(/Якое слова ў наборы «.*?» мае літару і[?]/,'У якім слове ёсць літара «і»?').replace(' устаў літару',' ўстаў літару');
   if(s.type==='pick'&&/Якія дзве літары/.test(s.prompt))s.prompt=s.prompt.replace('Якія дзве літары','Якія дзве аднолькавыя літары');
  }
  const [pic,prompt,chunks,extra,question,choices,left,right]=extras[j];
  const split=s=>s.split('/').map(v=>v.trim()),cards=(a,k)=>a.map((text,i)=>({text,id:k+i}));
  const pieces=split(chunks),whole=pieces.join(pieces.some(v=>v.endsWith('.')||v.includes(' ')||j===18||j===32)||pieces.includes('?')||pieces.includes('.')?' ':'').replace(/ ([?.])/g,'$1');
  const build={type:'build',prompt,options:cards([...pieces,...(extra==='—'?[]:[extra])],'x'),answer:pieces.map((_,i)=>'x'+i),hint:'Начни с карточки «'+pieces[0]+'».',success:extra==='—'?'Парадак правільны!':'Атрымалася — '+whole,scene:'post',pic};
  const spot={type:'pick',prompt:question,options:cards(split(choices),'x'),answer:'x0',hint:'Перечитай вопрос. Сравни «'+split(choices)[0]+'» и «'+split(choices)[2]+'».',success:'Адказ — '+split(choices)[0],scene:'detect'};
  const match={type:'match',options:cards(split(left),'x'),groups:cards(split(right),'g'),answer:{x0:'g0',x1:'g1',x2:'g2'},scene:'post',hint:'Первая подсказка — «'+split(left)[0]+'» и «'+split(right)[0]+'».',success:'Усе тры пары на месцы!',prompt:['Дзе ў слове літара «і»?','Устаў прапушчаныя літары і знакі.','Запоўні пропускі.','Злучы словы і першыя літары.','Падбяры літары да кожнага сказа.','Колькі складоў у кожным слове?','Вярні літары на месцы.','Дапоўні словы.','Злучы звонкія гукі з парнымі глухімі.','Якія літары зніклі?','Падбяры пытанне да кожнай карткі.','Злучы кожнае слова з пытаннем.','Як скончыць пытанне, паведамленне і вокліч?','Як развіваецца гісторыя?'][j%14]};
  if(j===0||j===14||j===28)match.prompt='Вызнач месца літары «і» ў кожным слове.';
  if(j===15||j===29)match.prompt='Дапоўні пачаткі слоў.';
  if(j===1)match.prompt='Аднаві словы «чайка», «сям’я» і «гітара».';
  if(j===2)match.prompt='Аднаві словы «воўк», «дзед» і «джала».';
  if(j===7)match.prompt='Аднаві словы «дзюба», «цень» і «рак».';
  if(j===18||j===32)match.prompt='Колькі галосных літар у кожным слове?';
  if(j===12||j===26||j===40)match.prompt='Знайдзі пытанне, паведамленне і вокліч. Пастаў знакі.';
  if(j===17)build.success='Алфавітны парадак — аловак, бусел, воблака.';
  if(j===6)match.prompt='Якая літара патрэбная ў кожным слове?';
  if(j===20||j===34)match.prompt='Злучы кожнае слова з яго запісам з пропускам.';
  const [a,b,c,d]=steps;l.steps=[a,build,b,match,c,spot,d];
  for(const [i,s] of l.steps.entries())s.id=l.id+'-'+(i+1);
 }
 return lessons;
}

function validate(data){if(!Array.isArray(data)||![14,42].includes(data.length))throw Error('lesson count');
 const modes=['pick','build','sort','match'];
 for(const [i,l] of data.entries()){
  if(l.id!=='be-'+String(i+1).padStart(2,'0')||l.steps.length!==7||l.exam.length!==2)throw Error(l.id);
  for(const s of [...l.steps,...l.exam]){
   if(!modes.includes(s.type)||!s.prompt||!s.hint||!s.success||!s.id||s.options.length<2)throw Error(l.id+' / '+s.id);
   const ids=new Set(s.options.map(x=>x.id));if(ids.size!==s.options.length||s.options.some(x=>!x.text))throw Error(s.id+' options');
   if(s.type==='build'&&(!Array.isArray(s.answer)||new Set(s.answer).size!==s.answer.length||s.answer.some(x=>!ids.has(x))))throw Error(s.id+' build');
   if(s.type==='pick'&&!ids.has(s.answer))throw Error(s.id+' pick');
   if(s.type==='sort'||s.type==='match'){
    const groups=new Set(s.groups.map(x=>x.id));
    if(groups.size!==s.groups.length||Object.keys(s.answer).length!==ids.size||Object.entries(s.answer).some(([k,v])=>!ids.has(k)||!groups.has(v)))throw Error(s.id+' groups');
    if(s.type==='match'&&new Set(Object.values(s.answer)).size!==ids.size)throw Error(s.id+' pairs');
   }
  }
 }
 return data;
}
if(typeof module!=='undefined')module.exports={check,allowed,validate,prepare};
if(!root.document)return;
const d=root.document, lessons=validate(prepare(root.BE_LESSONS)), app=d.getElementById('studio'), wallet=d.getElementById('wallet');
const embedded=root.parent!==root, origin=location.origin, earned=new Set();
let ix=-1,n=0,view='home',mode='practice',selected=null,row=[],placed={},locked=false,correct=false,score=0,showHint=false,feedback='',busReady=false;
let pending=null,rewardText='',celebrate=false,seen=0;
const scenes=['letters','mail','forest','workshop','story'];
const tint=['lav','lime','peach','blue'];
const sv='http://www.w3.org/2000/svg';
const STAR='M18 1l8 13 14 4-10 10 2 14-13-7-13 5 3-14L1 16l14-3 3-12z';
const motifs={
 leaf:['#dafa74','M5 26Q8 4 35 5Q36 32 11 32L5 37M10 30L27 14'],
 needle:['#cbbbfd','M7 36L28 8Q36 0 38 6Q40 10 33 17L7 36ZM29 10l4-3'],
 window:['#dcecff','M6 6h28v28H6zM20 6v28M6 20h28'],
 owl:['#8be1e4','M6 10l7 4q7-3 14 0l7-4v19q-1 9-14 9T6 29ZM12 22h1m14 0h1m-10 4h4'],
 dragon:['#dafa74','M6 27Q9 14 18 13l2-6 5 7 8 1 4 9-8 8H11Z M25 21h1'],
 letter:['#fbd1c1','M5 9h30v23H5zM5 10l15 13 15-13'],
 star:['#ffdc79',STAR],book:['#cbbbfd','M20 36Q13 30 4 32V10q10-2 16 4 6-6 16-4v22q-9-2-16 4Zm0 0V14'],
 house:['#fbd1c1','M4 19L20 5l16 14M8 17v19h24V17m-15 19V25h7v11'],
 sun:['#ffdc79','M29 20a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-16v4m0 24v4M4 20h4m24 0h4M8 8l3 3m18 18 3 3m0-24-3 3m-18 18-3 3'],
 cloud:['#dcecff','M12 31Q4 31 4 24q0-6 7-7 0-9 9-9 8 0 10 8 7 0 7 8 0 7-8 7Z'],
 water:['#a8d8fc','M20 5Q9 22 9 27a11 11 0 0 0 22 0Q31 22 20 5Z'],
 path:['#fbd1c1','M8 35q23-6 10-12T31 6h7q-22 10-8 16T21 37Z'],
 pencil:['#ffdc79','M6 34l2-11L28 4l8 9-21 20Z M8 23l7 10m8-22 8 9'],
 moon:['#ffdc79','M30 34A16 16 0 1 1 18 5q-6 22 12 29Z'],
 apple:['#fba8a4','M20 13Q6 5 5 22q1 17 11 15l4-2 4 2q10 2 11-15-1-17-15-9Zm0-1q0-5 6-8'],
 bird:['#cbbbfd','M5 14l9 6q1-10 11-10 8 0 9 8l4 3-5 2q-2 12-15 12Q9 32 5 14Z'],
 cup:['#fbd1c1','M7 14h23v10a12 12 0 0 1-23 0Zm23 3h5v6l-5 3M5 35h31'],
 fish:['#a8d8fc','M4 20q12-16 24-5l8-6v21l-8-6Q16 37 4 20Zm7 0h1'],
 tree:['#dafa74','M17 37v-8m6 8v-8M20 4q-7 5-7 9-8 3-7 10 2 7 14 7 12 0 14-7 1-7-7-10 0-4-7-9Z'],
 flower:['#fba8cf','M19 37V27m0 6-9-4m9 4 8-4M19 11q-7-10-11-3-2 4 5 8-5 6 1 9 4 1 5-5 3 6 8 4 6-3-1-8 6-4 2-8-5-6-9 3Z'],
 bag:['#fbd1c1','M7 13h26l3 23H4zm7 2V9a6 6 0 0 1 12 0v6'],
 key:['#ffdc79','M14 20a8 8 0 1 1 7-10 8 8 0 0 1-7 10Zm5-3 15 15-3 4-3-3-2 2-4-4 2-2-8-8'],
 "school-spark":["#ffdc79","M18 3l1 7m0 20v7M3 20h7m20 0h7M7 7l6 6m14 14 6 6M32 7l-5 6M13 27l-6 6M20 11q1 8 9 9-8 1-9 9-1-8-9-9 8-1 9-9Z"],
 "school-orchard":["#dafa74","M17 36v-7m8 7v-7M20 6q-9 1-9 8-7 1-7 8 3 10 15 6 12 4 16-5 1-6-6-8 0-8-9-9ZM13 17h2m5-5h2m3 10h2"],
 "school-branch":["#f0d9af","M5 33q14-13 29-21M16 24l-2-9m8 4 7 4m-1-8 1-7M31 9q2-6 7-5-1 6-7 5ZM11 16q-8-3-8-10 7-1 11 8"],
 "school-forest":["#dafa74","M6 34v-5m13 5v-6m13 6v-6M6 11l-5 9h3l-3 8h10l-3-8h3Zm13-6-7 13h4l-5 10h16l-5-10h4Zm13 6-6 10h3l-4 8h14l-4-8h3Z"],
 "school-stump":["#f0d9af","M9 16v13q-2 4-6 5l9 2 11-2 13 2q-4-4-5-9V16M9 16c0-8 22-8 22 0s-22 7-22 0Zm5 0c0-4 12-4 12 0s-12 4-12 0Zm3 12v4m9-7v5"],
 "school-nest":["#f0d9af","M4 23q2 12 16 12 13 0 16-12-15-4-32 0Zm2 3 27 4M10 31l22-5M12 23q-5-12 2-13 5 2 4 12m5-1q-1-12 5-11 6 3 1 12"],
 "school-river":["#a8d8fc","M13 5q6 6 2 11t2 9q6 4 1 10h12q7-10-1-13-6-3-3-7t-1-10ZM17 9q5 3 4 6m0 10q5 3 4 7"],
 "school-swim":["#a8d8fc","M9 14q5-4 8 0 3 5-2 7-6 2-7-3Zm9 8 8-10 7 5m-30 9q5-4 10 0t10 0 10 0m-30 8q5-4 10 0t10 0 10 0"],
 "school-feeder":["#f0d9af","M4 7q14 1 30-2M20 7v8m-9 9 9-9 10 9Zm2 0v7h14v-7m-21 8h22m-15-3h2m2 0h2"],
 "school-birds-feeder":["#cbbbfd","M21 7v7m-7 7 7-7 8 7Zm1 0v9h13v-9m-16 10h20M3 20l5 2q1-6 6-5l3 2-4 3q-2 6-9 4Zm31-7 4-2m-5 8 5-1"],
 "school-key-leaf":["#dafa74","M5 29Q0 6 24 6 23 25 7 30Zm-1 4 15-19M21 32a6 6 0 1 1 4-10 6 6 0 0 1-4 10Zm5-4 10-6 2 4-3 2-2-2-2 2 1 2-3 2"]
};
function e(tag,c,text){const a=d.createElement(tag);if(c)a.className=c;if(text)a.textContent=text;return a}
const p=(text,c)=>e('p',c,text);
function b(text,fn,klass='ghost',id){const a=e('button',klass,text);a.type='button';a.addEventListener('click',fn);if(id)a.dataset.key=id;return a}
function link(url,label,klass){const a=e('a',klass,label);a.href=url;return a}
function icon(n,cls){const g=d.createElementNS(sv,'svg');g.setAttribute('viewBox',n==='star'?'0 0 42 45':'0 0 40 40');g.setAttribute('aria-hidden','true');if(cls)g.setAttribute('class',cls);
 const [fill,coords]=motifs[n]??motifs.star, path=d.createElementNS(sv,'path');path.setAttribute('d',coords);if(n!=='star')path.setAttribute('fill',fill);g.append(path);return g}
function put(el,...nodes){el.append(...nodes);return el}
function heading(tag,text,cls){const h=e(tag,cls,text);h.tabIndex=-1;return h}
function focus(v){requestAnimationFrame(()=>{if(v?.isConnected)v.focus({preventScroll:true})})}
function send(action,lesson){if(embedded&&/^https?:$/.test(location.protocol))root.parent.postMessage(lesson?{type:'topouh-be:request',action,lesson}:{type:'topouh-be:request',action},origin)}
function cardColors(a){return tint[a%tint.length]}
function friendly(text,lang){const panel=e('div','bubble');const body=p(text);if(lang)body.lang=lang;return put(panel,e('b','','Ух кажа'),body)}
function art(){
 const figure=e('div','scene topouh-course-scenery');figure.setAttribute('aria-hidden','true');
 const uh=e('img','topouh-belarusian-scenery');
 uh.src='belarusian-assets/course-scenes-v4/be.svg?v=paired-eyes';uh.alt='';uh.width=640;uh.height=340;
 return put(figure,uh);
}
function reset(){selected=null;row=[];placed={};locked=false;correct=false;showHint=false;feedback='';celebrate=false}
function anchor(h){try{history.replaceState(null,'',location.pathname+location.search+h)}catch(_){}}
function go(state,focusTitle=true){view=state;paint(focusTitle);if(focusTitle)root.scrollTo(0,0)}
/* topouh-belarusian-dashboard-v1 */
function showHome(){
 quiet();root.TopouhAudio?.duck(false);
 if(embedded&&/^https?:$/.test(location.protocol)){send('catalogue');return}
 ix=-1;anchor('#');go('home');
}
function intro(i){if(!allowed(lessons,earned,i))return;quiet();ix=i;anchor('#'+lessons[ix].id);go('intro');say('hello')}
function start(which){quiet();turn++;mode=which;n=0;score=0;reset();readyStep()}
function routeFromURL(){const id=location.hash.slice(1)||new URL(location.href).searchParams.get('lesson');if(key.test(id??'')){const j=lessons.findIndex(x=>x.id===id);if(j>=0&&allowed(lessons,earned,j)){intro(j);return}}paint(false)}
function walletPaint(){wallet.hidden=!busReady}
function overlay(){const g=e('span','spark');g.setAttribute('aria-hidden','true');return put(g,icon('star'),icon('star'),icon('star'))}
function hero(){
 const first=lessons.findIndex((l,i)=>allowed(lessons,earned,i)&&!earned.has(l.id));
 const h=heading('h1','Беларуская');h.append(d.createTextNode(' '),e('em','','мова'));
 const hero=put(e('section','hero'),put(e('div','hero-copy'),e('span','eyebrow','АДКРЫЦЦІ З УХ / 2 КЛАС'),h,p('Рамантуй шыльды, збірай словы і разгадвай запіскі разам з Ух.'),b(first===-1?'Паўтарыць з Ух':'У падарожжа →',()=>intro(Math.max(0,first)),'primary')),art());
 const hd=put(e('div','module-head'),put(e('div'),e('h2','','Твае тэмы'),p('Пасля кожнай тэмы — два новыя заданні для праверкі.')),e('strong','award-pill','✦ '+earned.size+' / '+lessons.length+' пройдзена'));
 const grid=e('div','lesson-grid');
 lessons.forEach((l,i)=>{
  const module=l.module==='Закрепление'?'Замацаванне':l.module==='Применение'?'Прымяненне':'Асновы';
  if(i===0||l.module!==lessons[i-1].module)grid.append(e('h3','curriculum-group',module));
  const passed=earned.has(l.id),open=allowed(lessons,earned,i);
  const card=b('',()=>intro(i),'lesson-card card-'+cardColors(i)+(passed?' earned':''));card.disabled=!open;
  const emblem=icon('star','mini-star');if(!open)emblem.classList.add('locked-star');
  put(card,put(e('span','lesson-card-head'),e('span','',String(i+1).padStart(2,'0')+' / '+(passed?'ПРОЙДЗЕНА':open?'МОЖНА ПАЧАЦЬ':'ЗАКРЫТА')),emblem),e('strong','',l.title),e('small','',open?l.mission:'Адкрыецца пасля праверкі папярэдняй тэмы.'),put(e('span','card-end'),e('span','',passed?'Ужо ў скарбонцы':open?'Да 3 зорачак':'Спачатку папярэдняя тэма'),e('b','',open?'↗':'·')));
  grid.append(card);
 });
 app.append(hero,hd,grid);return h;
}
function layout(l,tag,scene,label,lang,storyRef){
 const nav=put(e('nav','lesson-nav'),b('← Усе тэмы',showHome),e('span','label','Тэма '+String(ix+1).padStart(2,'0')+' / '+lessons.length));
 const side=put(e('aside','sider'+(celebrate?' cheer':'')),storyRef?root.TopouhTaskStory.figure(storyRef):art(),friendly(tag,lang));
 if(celebrate)side.firstChild.append(overlay());
 const paper=e('section','paper'),wrap=put(e('div','workspace'+(view==='result'?' result':'')+(storyRef?' be-story-workspace':'')),paper,side);
 app.append(nav,wrap);return paper;
}
function introPanel(){
 const l=lessons[ix],paper=layout(l,l.intro,l.steps[0].scene??scenes[ix%5],ix===0?'І і':'✧');
 const h=heading('h1',l.title);
 put(paper,e('span','typepill',earned.has(l.id)?'✦ Ужо пройдзена':'✦ Новая тэма'),h,p(l.goal,'intro'),p(l.mission,'mission'),put(e('div','actions'),b('Да заданняў →',()=>start('practice'),'primary'),e('span','award-pill','7 заданняў · праверка 2 з 2')),p(l.source,'source'));
 return h;
}
const labels={pick:'Выбар',build:'Збяры',sort:'Пасартуй',match:'Злучы пары'};
const texts={pick:'Выберы адзін варыянт.',build:'Націскай на карткі ў патрэбным парадку. Націсні картку ў радку, каб вярнуць яе.',sort:'Спачатку выберы картку, потым яе групу. Каб перакласці, выберы картку яшчэ раз.',match:'Выберы картку злева, потым пару справа. Пару можна змяніць.'};
function rerender(k){paint(false);if(k){const target=[...app.querySelectorAll('button[data-key]')].find(x=>x.dataset.key===k&&!x.disabled);focus(target??app.querySelector('button.check:not(:disabled)'))}}
function activeTile(t,fn,isOn,isDisabled,k){const token=b('',fn,'token',k);if(t.icon)token.append(icon(t.icon));token.append(e('span','',t.text));token.setAttribute('aria-pressed',String(isOn));token.disabled=isDisabled;return token}
let turn=0,advance,fx,talk,bed,auto=false,voiceKey='',gesture=null,skip=false;
const prefs=()=>root.TopouhAudio?.get()||{effects:true,music:true};
const visible=()=>!d.hidden&&!root.frameElement?.hidden;
const noise=(key,vol=.24)=>{
 if(!visible()||!prefs().effects||!root.BeVoice?.[key])return;
 fx?.pause();fx=new Audio(root.BeVoice[key]);fx.volume=vol;fx.play().catch(()=>{});
};
function hush(){if(talk){talk.onended=null;talk.pause();talk=null}}
function say(k){
 hush();if(!visible()||!prefs().effects||!root.BeVoice?.[k])return;
 talk=new Audio(root.BeVoice[k]);talk.volume=.91;talk.play().catch(()=>{})
}
function background(){
 const active=visible()&&['task','result','exam','intro'].includes(view);
 root.TopouhAudio?.duck(active);
 if(!active||!prefs().effects||!prefs().music||!root.BeVoice?.fxfield){bed?.pause();return}
 if(!bed){bed=new Audio(root.BeVoice.fxfield);bed.loop=true;bed.volume=.015}
 if(bed.paused)bed.play().catch(()=>{})
}
function cancel(){clearTimeout(advance);auto=false;app.querySelector('[data-key="pause"]')?.remove()}
function quiet(){cancel();hush();fx?.pause();gesture?.()}
function react(){if(!visible()||!prefs().effects)quiet();background()}
root.addEventListener('pagehide',()=>{quiet();bed?.pause();root.TopouhAudio?.duck(false)});
d.addEventListener('visibilitychange',react);root.addEventListener('topouh-audio-change',react);
if(root.frameElement){root.parent.addEventListener('topouh-audio-change',react);new MutationObserver(react).observe(root.frameElement,{attributes:true,attributeFilter:['hidden']})}
function mascot(i){const img=e('img','friend');img.alt='';img.draggable=false;img.src=portraits[i];return img}
function image(id){
 const svg=d.createElementNS(sv,'svg'),use=d.createElementNS(sv,'use');svg.setAttribute('class','stamp');svg.setAttribute('aria-hidden','true');svg.setAttribute('viewBox','0 0 64 64');use.setAttribute('href','belarusian-assets/workshop-icons.svg#vis-'+id);svg.append(use);return svg
}
const portraits=['belarusian-assets/ukh-guide.svg','belarusian-assets/ukh-celebrate.svg','belarusian-assets/ukh.svg','belarusian-assets/topa.svg'];
function celebrateAt(panel,label){if(!panel)return;panel.querySelector('.joy-tag')?.remove();const tag=e('strong','joy-tag','★ '+label);tag.setAttribute('role','status');panel.append(tag,overlay());setTimeout(()=>tag.remove(),1800)}
const praise=[['great','Малайчына!'],['excellent','Выдатна!'],['nice','Цудоўна!'],['right','Брава!']];
function step(){return lessons[ix][mode==='exam'?'exam':'steps'][n]}
function readyStep(){
 const s=step();
 s.options=mix(s.options);if(s.groups)s.groups=mix(s.groups);
 if(s.type==='build'&&s.answer.every((x,i)=>s.options[i].id===x))s.options.push(s.options.shift());
 if(s.type==='match'&&s.groups.every((x,i)=>s.answer[s.options[i].id]===x.id))s.groups.push(s.groups.shift());
 voiceKey=mode==='exam'?'':s.type==='match'?'pair':s.type==='build'&&s.pic&&[0,1,2,5,6,7,8,9].includes(ix%14)&&ix!==17?'word':s.type==='pick'?'pick':'';
 if(s.type==='build'&&s.pic&&[3,4,10,11,12,13].includes(ix%14))voiceKey='read';
 go('task');say(voiceKey)
}
function nextStep(){
 if(!locked||view!=='task')return;
 quiet();if(n+1<(mode==='exam'?2:7)){n++;reset();readyStep();return}
 if(mode==='practice'){go('exam');say('exam')}else finish();
}
function submit(){
 if(locked)return;
 const s=step(),value=s.type==='pick'?selected:s.type==='build'?row:placed;
 correct=check(s,value);locked=correct||mode==='exam';showHint=false;selected=s.type==='pick'?selected:null;
 if(correct){
  score++;feedback=s.success;celebrate=true;auto=true
 }else{feedback=locked?s.success:'Паспрабуй яшчэ раз. '+(s.type==='pick'?'Выберы іншую картку.':'Выпраў выдзеленыя карткі.')}
 rerender(locked?'next':'hint');
 if(correct){
  const [key,label]=praise[(ix+turn+n+(mode==='exam'?7:0))%praise.length];
  const panel=app.querySelector('.island');
  celebrateAt(panel,label);noise('fxstar');say(key);
  advance=setTimeout(()=>{if(auto&&visible())nextStep()},Math.min(6500,Math.max(2600,1100+feedback.length*47)))
 }else{noise('fxoops');if(!locked)say('retry');else hush()}
}
function place(s,id,group){
 if(locked||!s.options.some(o=>o.id===id))return;
 if(s.type==='build'){
  if(row.includes(id)||row.length>=s.answer.length)return;
  row.push(id)
 }else if(group){
  if(!s.groups.some(g=>g.id===group))return;
  if(s.type==='match'){const old=placed[id];for(const k in placed)if(k!==id&&placed[k]===group){if(old)placed[k]=old;else delete placed[k]}}
  placed[id]=group;selected=null
 }else if(s.type==='pick')selected=id;
 else if(selected===id){delete placed[id];selected=null}
 else selected=id;
 feedback='';showHint=false;noise('fxtap',.14);rerender('opt-'+id)
}
function grab(el,s,id){
 el.classList.add('movable');
 el.onpointerdown=ev=>{
  if(!ev.isPrimary||ev.button!==0||locked||el.disabled)return;
  const x=ev.clientX,y=ev.clientY;let ghost,target;
  el.setPointerCapture(ev.pointerId);
  const point=evt=>d.elementFromPoint(evt.clientX,evt.clientY)?.closest('[data-bin]');
  el.onpointermove=evt=>{
   if(!ghost&&Math.hypot(evt.clientX-x,evt.clientY-y)<7)return;
   if(!ghost){ghost=el.cloneNode(true);ghost.classList.add('flying');ghost.removeAttribute('data-key');app.append(ghost)}
   ghost.style.left=evt.clientX+'px';ghost.style.top=evt.clientY+'px';target?.classList.remove('over');target=point(evt);target?.classList.add('over')
  };
  const end=evt=>{
   el.onpointerup=el.onpointercancel=el.onlostpointercapture=el.onpointermove=null;gesture=null;
   if(!ghost)return;
   const dest=evt?.type==='pointerup'?point(evt):null;
   ghost.remove();target?.classList.remove('over');skip=true;setTimeout(()=>skip=false,0);
   if(dest)place(s,id,dest.dataset.bin)
  };
  gesture=end;el.onpointerup=el.onpointercancel=el.onlostpointercapture=end;
 }
}
function taskPanel(){
 const l=lessons[ix],s=step(),exam=mode==='exam',build=s.type==='build',pick=s.type==='pick',bins=!!s.groups;
 const nav=put(e('nav','coursebar'),b('← Усе тэмы',showHome,'ghost','back'),e('b','',exam?'Міні-экзамен':l.title));
 const mute=b(prefs().effects?'Гук ✓':'Без гуку',()=>{root.TopouhAudio?.set('effects',!prefs().effects);if(prefs().effects&&!locked)say(voiceKey);cancel();rerender('sound')},'ghost','sound');nav.append(mute);
 const track=e('div','be-track');track.setAttribute('aria-label','Крок '+(exam?n+8:n+1)+' з 9');
 for(let i=0;i<9;i++)track.append(e('i',i<(exam?n+7:n)?'done':i===(exam?n+7:n)?'now':''));
 const island=e('section','island zone'+(ix%3)),h=heading('h2',s.prompt);
 const stamp=put(e('div','letterhead'),mascot(s.scene==='detect'?3:correct?1:0),put(e('div'),e('small','',exam?'Праверка · '+(n+1)+' з 2':(s.scene==='detect'?'Правер Топу':s.scene==='post'?'Лясная пошта':labels[s.type])+' · '+(n+1)+' з 7'),h));
 if(s.pic)stamp.append(image(s.pic));
 island.append(stamp);
 const byId=id=>s.options.find(o=>o.id===id);
 const missing=feedback&&!correct;
 if(build){
  const dest=e('div','assembly');dest.dataset.bin='row';
  for(const [i,id] of row.entries()){
   const token=b(byId(id).text,()=>{if(locked)return;row.splice(i,1);feedback='';rerender('opt-'+id)},'piece '+(missing&&id!==s.answer[i]?'wrong':''),'placed-'+id);
   token.disabled=locked;dest.append(token)
  }
  for(let i=row.length;i<s.answer.length;i++)dest.append(e('span','slot',String(i+1)));
  island.append(dest)
 }
 const deck=e('div','deck '+(pick?'answers':'')+(s.options.length>4?' many':''));
 for(const t of s.options){
  const button=b('',()=>{if(!skip)place(s,t.id)},'piece'+(selected===t.id?' chosen':'')+(build&&row.includes(t.id)?' used':'')+(pick&&locked&&t.id===s.answer?' right':'')+(missing&&(pick?selected===t.id:bins&&placed[t.id]!==s.answer[t.id])?' wrong':''),'opt-'+t.id);
  button.disabled=locked||(build&&(row.includes(t.id)||row.length===s.answer.length));button.setAttribute('aria-pressed',String(selected===t.id));
  if(t.icon)button.append(icon(t.icon,'mark'));
  button.append(e('span','',t.text));
  if(bins&&placed[t.id])button.append(e('small','picked',s.groups.find(g=>g.id===placed[t.id]).text));
  if(!pick)grab(button,s,t.id);deck.append(button)
 }
 island.append(deck);
 if(bins){
  const groups=e('div','shelves');
  for(const g of s.groups){
   const bin=b('',()=>{if(selected)place(s,selected,g.id)},'shelf','group-'+g.id);bin.disabled=locked;bin.dataset.bin=g.id;
   const given=s.options.filter(o=>placed[o.id]===g.id).map(o=>o.text);
   put(bin,e('b','',g.text),e('span','',given.length?given.join(' · '):'+'));groups.append(bin)
  }
  island.append(groups)
 }
 const help=pick?'Выберы адзін адказ.':build?'Націскай па парадку або цягні карткі ў радок. Націск на картку ў радку верне яе.':'Перацягні картку або націсні на яе і на патрэбную групу.';
 const bar=e('div','below'),note=e('span','remark',showHint?s.hint:feedback||help);
 note.setAttribute('role','status');if(showHint)note.lang='ru';
 const controls=e('div','tools');
 if(!locked){
  if(!exam){if(voiceKey&&prefs().effects){const replay=b('↻',()=>say(voiceKey),'ghost','voice');replay.setAttribute('aria-label','Паўтарыць услых');controls.append(replay)}
   controls.append(b(showHint?'Схаваць':'Падказка',()=>{showHint=!showHint;rerender('hint')},'ghost','hint'));
   if(!pick)controls.append(b('Ачысціць',()=>{reset();rerender('reset')},'ghost','reset'))
  }
  const checkBtn=b('Праверыць',submit,'primary','check');checkBtn.disabled=pick?!selected:build?row.length!==s.answer.length:Object.keys(placed).length!==s.options.length;controls.append(checkBtn)
 }else{
  if(auto)controls.append(b('Ⅱ Паўза',()=>{cancel();focus(controls.lastChild)},'ghost','pause'));
  controls.append(b(exam&&n===1?'Вынік →':!exam&&n===6?'Да праверкі →':'Далей →',nextStep,'primary','next'))
 }
 put(bar,mascot(s.scene==='detect'?0:3),note,controls);
 app.append(nav,track,island,bar);return h
}

function examIntro(){
 const l=lessons[ix],panel=layout(l,'Якая ты ўважлівая! Цяпер — два новыя заданні.','letters','✦'),h=heading('h1','Міні-экзамен');
 put(panel,e('span','typepill','Трэніроўка пройдзена'),h,p('Адкажы правільна на абодва заданні, каб адкрыць наступную тэму. Калі нешта не атрымаецца, можна паўтарыць.','intro'),put(e('div','actions'),b('Пачаць праверку →',()=>start('exam'),'primary'),b('Паўтарыць трэніроўку',()=>start('practice'))));
 return h;
}
function finish(){
 const l=lessons[ix],pass=score===l.exam.length;rewardText='';
 if(pass&&!embedded){earned.add(l.id);rewardText='Тэма адкрыта ў гэтым сеансе.'}
 else if(pass){pending=l.id;rewardText=earned.has(l.id)?'Зорачкі ўжо былі налічаны.':'Залічваем вынік…';send('complete',l.id)}
 go('result');if(pass){celebrateAt(app.querySelector('.paper'),'Малайчына!');noise('fxwin');say('win')}
}
function resultPanel(){
 const l=lessons[ix],pass=score===l.exam.length, paper=layout(l,pass?'Супер! У цябе атрымалася.':'Памылкі — частка навучання. Патрэніруемся і паспрабуем яшчэ.','story','✦');
 const h=heading('h1',pass?'Тэма пройдзена!':'Яшчэ адна спроба?');
 const res=p(pass?rewardText:score+' з '+l.exam.length+' правільна','result-award');res.id='award-status';res.setAttribute('role','status');put(paper,e('span','typepill',pass?score+' / '+l.exam.length+' · Праверка пройдзена':'Праверка'),h,...(pass?[e('div','be-trophy','🏆')]:[]),res,
 p(pass?'Зорачкі можна выдаткаваць на рэчы для Ух.':'Паглядзі, як працуюць заданні, і вярніся на праверку. Залічваецца 2 з 2.','result-note'));
 const actions=e('div','actions');
 if(pass&&ix+1<lessons.length&&allowed(lessons,earned,ix+1))actions.append(b('Наступная тэма →',()=>intro(ix+1),'primary','result-next'));
 if(pass&&busReady)actions.append(b('У краму Ух',()=>send('shop'),'soft','result-shop'));
 if(!pass)actions.append(b('Паўтарыць трэніроўку',()=>start('practice'),'primary','result-review'),b('Паўтарыць праверку',()=>start('exam'),'ghost','result-retry'));
 actions.append(b('Усе тэмы',showHome,'ghost','result-all'));paper.append(actions);return h;
}
function paint(focusTitle){
 app.replaceChildren();walletPaint();
 const h=view==='home'?hero():view==='intro'?introPanel():view==='task'?taskPanel():view==='exam'?examIntro():resultPanel();
 background();if(focusTitle)focus(h);
}
root.addEventListener('message',ev=>{
 const s=ev.data;if(!embedded||ev.source!==root.parent||ev.origin!==origin||!s||s.type!=='topouh-be:state'||!['snapshot','awarded'].includes(s.action)||!Number.isFinite(s.stars)||!Array.isArray(s.earned))return;
 const currentFocus=d.activeElement?.dataset?.key;
 busReady=true;d.getElementById('balance').textContent=String(s.stars);earned.clear();for(const id of s.earned)if(key.test(id))earned.add(id);
 if(s.action==='awarded'&&pending===s.lesson){
  pending=null;rewardText=s.delta===3?'+3 зорачкі ў скарбонку':earned.has(s.lesson)?'Зорачкі ўжо былі налічаны.':'Не ўдалося залічыць. Вярніся да папярэдняй тэмы.';celebrate=s.delta===3;
  rerender(currentFocus);if(s.delta===3)celebrateAt(app.querySelector('.paper'),'Малайчына!');return;
 }
 if(++seen===1&&view==='home'){routeFromURL();return}
 if(view==='home'||view==='result')rerender(currentFocus);else walletPaint();
});
// topouh-shared-brand-v1: logo link navigates site home natively; studio/back/shop handlers stay unchanged.
wallet.addEventListener('click',()=>send('shop'));
paint(false);if(embedded)send('ready');else routeFromURL();
})(typeof window==='undefined'?globalThis:window);
