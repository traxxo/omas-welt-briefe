/* Alle Briefe. Je Brief drei Seiten: [Bildausschnitt, {ru:[Titel,Text], de:[Titel,Text]}].
   Reihenfolge = Reihenfolge der Tage. Neue Briefe einfach hinten anhängen. */
const BRIEFE=[
{id:'meer',ort:{ru:'Корея',de:'Korea'},andenken:{ru:'ракушка',de:'eine Muschel'},
 seiten:[
 ['0 0 800 500',{ru:['Женщины моря','У берегов Южной Кореи есть остров Чеджу. Там женщины ныряют в море за моллюсками и морскими ежами. Их зовут хэнё, это значит «женщины моря».'],de:['Die Frauen des Meeres','Vor Südkorea liegt die Insel Jeju. Dort tauchen Frauen nach Muscheln und Seeigeln. Sie heißen Haenyeo, das bedeutet „Frauen des Meeres“.']}],
 ['190 215 400 250',{ru:['На одном дыхании','Они ныряют без баллонов с воздухом и задерживают дыхание на минуту, а то и дольше. Некоторым из них уже за восемьдесят!'],de:['Mit einem Atemzug','Sie tauchen ohne Atemflasche und halten die Luft eine Minute an, manchmal auch länger. Einige von ihnen sind schon über achtzig!']}],
 ['370 50 320 200',{ru:['Свист над водой','Когда они выныривают, слышен тонкий свист. Это их дыхание, его называют «сумбисори». С 2016 года культура хэнё входит в список наследия ЮНЕСКО.'],de:['Ein Pfiff über dem Wasser','Wenn sie auftauchen, hört man ein feines Pfeifen. Das ist ihr Atem, man nennt ihn „Sumbisori“. Seit 2016 steht die Kultur der Haenyeo auf der Kulturerbe-Liste der UNESCO.']}]],
 quellen:['https://ich.unesco.org/en/RL/culture-of-jeju-haenyeo-divers-01068','https://en.wikipedia.org/wiki/Haenyeo']},

{id:'honig',ort:{ru:'Цветущий луг',de:'Blumenwiese'},andenken:{ru:'баночка мёда',de:'ein Glas Honig'},
 seiten:[
 ['0 0 800 500',{ru:['Что прячется в баночке мёда','Чтобы собрать полкило мёда, пчёлы облетают около двух миллионов цветков. Целое море цветов в одной баночке!'],de:['Was in einem Honigglas steckt','Für ein Pfund Honig besuchen die Bienen rund zwei Millionen Blüten. Ein ganzes Blütenmeer in einem einzigen Glas!']}],
 ['220 130 400 250',{ru:['От цветка домой','Пчела собирает сладкий нектар и несёт его в улей. Там пчёлы передают капельку друг другу, и она понемногу густеет.'],de:['Von der Blüte nach Hause','Die Biene sammelt süßen Nektar und trägt ihn in den Stock. Dort geben die Bienen das Tröpfchen einander weiter, und es wird nach und nach dicker.']}],
 ['450 250 320 200',{ru:['Крышечка из воска','Пчёлы машут крылышками, чтобы лишняя вода испарилась. Когда мёд готов, они закрывают каждую ячейку крышечкой из воска. Совсем как хозяйка свои банки!'],de:['Ein Deckel aus Wachs','Die Bienen fächeln mit den Flügeln, damit das überflüssige Wasser verdunstet. Ist der Honig fertig, verschließen sie jede Zelle mit einem Deckel aus Wachs. Genau wie beim Einmachen!']}]],
 quellen:['https://www.planet-wissen.de/natur/insekten_und_spinnentiere/bienen/pwiehonig100.html']},

{id:'otter',ort:{ru:'Тихий океан',de:'Pazifik'},andenken:{ru:'маленький калан',de:'ein kleiner Seeotter'},
 seiten:[
 ['0 0 800 500',{ru:['За лапки, чтобы не потеряться','Каланы, или морские выдры, спят прямо на воде, лёжа на спине. Иногда они держатся за лапки, чтобы их не унесло друг от друга.'],de:['Pfötchen halten','Seeotter schlafen mitten auf dem Wasser, auf dem Rücken. Manchmal halten sie sich dabei an den Pfoten, damit sie nicht auseinandertreiben.']}],
 ['210 170 400 250',{ru:['Одеяло из водорослей','Перед сном калан заворачивается в длинные водоросли. Они держат его на месте, как якорь лодочку.'],de:['Eine Decke aus Seetang','Vor dem Schlafen wickelt sich der Seeotter in langen Seetang. Der hält ihn fest wie ein Anker ein kleines Boot.']}],
 ['240 190 320 200',{ru:['Самая тёплая шубка','У калана самый густой мех на свете. А под лапками есть складки, как кармашки: туда он прячет еду. Ракушки он раскалывает камнем.'],de:['Der wärmste Pelz','Der Seeotter hat das dichteste Fell der Welt. Unter den Armen hat er Hautfalten wie kleine Taschen, darin versteckt er sein Futter. Muscheln knackt er mit einem Stein.']}]],
 quellen:['https://www.ifaw.org/international/animals/sea-otters','https://www.discovermagazine.com/sea-otters-hold-hands-while-sleeping-and-they-even-cuddle-46115']},

{id:'schoko',ort:{ru:'Мексика',de:'Mexiko'},andenken:{ru:'чашка какао',de:'eine Tasse Kakao'},
 seiten:[
 ['0 0 800 500',{ru:['Шоколад, который пили','Очень долго шоколад не ели, а пили. Народы древней Мексики готовили из какао горький напиток с пышной пеной.'],de:['Schokolade zum Trinken','Sehr lange hat man Schokolade nicht gegessen, sondern getrunken. Die alten Völker Mexikos machten aus Kakao ein bitteres Getränk mit viel Schaum.']}],
 ['60 230 400 250',{ru:['Деньги, которые росли на дереве','Какао-бобы были так дороги, что ими платили на рынке. Одна старая запись говорит: за сто бобов давали индейку.'],de:['Geld, das am Baum wuchs','Kakaobohnen waren so wertvoll, dass man damit auf dem Markt bezahlte. In einer alten Liste steht: Für hundert Bohnen bekam man eine Truthenne.']}],
 ['400 230 400 250',{ru:['А сладким он стал потом','Сахар в шоколад стали добавлять, когда какао попало к европейцам. Так горький напиток понемногу превратился в любимую сладость.'],de:['Süß wurde sie erst später','Zucker kam erst dazu, als der Kakao zu den Europäern gelangte. So wurde aus dem bitteren Getränk nach und nach die Süßigkeit, die alle lieben.']}]],
 quellen:['https://www.smithsonianmag.com/history/archaeology-chocolate-180954243/','https://en.wikipedia.org/wiki/History_of_chocolate']},

{id:'kirsch',ort:{ru:'Япония',de:'Japan'},andenken:{ru:'веточка сакуры',de:'ein Kirschzweig'},
 seiten:[
 ['0 0 800 500',{ru:['Праздник цветущей вишни','Весной в Японии цветёт вишня, сакура. Люди выходят в парки, чтобы просто полюбоваться цветами. Этот обычай называется «ханами».'],de:['Das Fest der Kirschblüte','Im Frühling blühen in Japan die Kirschbäume. Dann gehen die Menschen in die Parks, einfach um die Blüten anzuschauen. Dieser Brauch heißt „Hanami“.']}],
 ['330 235 400 250',{ru:['Пикник под лепестками','Под деревьями расстилают покрывала и угощают друг друга. Места так любимы, что некоторые приходят занимать их рано утром.'],de:['Picknick unter Blütenblättern','Unter den Bäumen breitet man Decken aus und teilt das Essen. Die Plätze sind so beliebt, dass manche schon frühmorgens kommen, um einen zu sichern.']}],
 ['110 30 400 250',{ru:['Весна идёт по стране','Цветы держатся всего неделю или две. Сначала вишня расцветает на юге, потом всё севернее. По телевизору рассказывают, куда уже дошла весна.'],de:['Der Frühling wandert','Die Blüten halten nur ein bis zwei Wochen. Zuerst blüht es im Süden, dann immer weiter nördlich. Im Fernsehen wird erzählt, wo der Frühling gerade angekommen ist.']}]],
 quellen:['https://www.nps.gov/articles/hanami.htm','https://en.wikipedia.org/wiki/Hanami']},

{id:'licht',ort:{ru:'Крайний Север',de:'Hoher Norden'},andenken:{ru:'шар с северным сиянием',de:'eine Schneekugel mit Nordlicht'},
 seiten:[
 ['0 0 800 500',{ru:['Когда небо танцует','Далеко на севере в ясные тёмные ночи небо иногда начинает светиться. Это северное сияние.'],de:['Wenn der Himmel tanzt','Hoch im Norden beginnt der Himmel in klaren, dunklen Nächten manchmal zu leuchten. Das ist das Nordlicht.']}],
 ['60 10 480 300',{ru:['Привет от Солнца','Солнце посылает к нам крошечные частицы, солнечный ветер. Земля отводит его в сторону, и только у полюсов частицы легче попадают в воздух.'],de:['Ein Gruß von der Sonne','Die Sonne schickt winzige Teilchen zu uns, den Sonnenwind. Die Erde lenkt ihn ab, und nur an den Polen gelangen Teilchen leichter in die Luft.']}],
 ['270 230 400 250',{ru:['Почему оно зелёное','Высоко над нами, примерно в ста километрах, частицы встречают кислород. От этой встречи он светится зелёным светом.'],de:['Warum es grün ist','Hoch über uns, in etwa hundert Kilometern, treffen die Teilchen auf Sauerstoff. Von dieser Begegnung leuchtet er grün.']}]],
 quellen:['https://www.dlr.de/de/forschung-und-transfer/themen/weltraumwetter/polarlichter-die-besonderheit-der-polregionen','https://www.planet-wissen.de/natur/polarregionen/polarlicht/index.html']},

{id:'elefant',ort:{ru:'Кения',de:'Kenia'},andenken:{ru:'слонёнок',de:'ein kleiner Elefant'},
 seiten:[
 ['0 0 800 500',{ru:['Есть ли у слонов имена?','Похоже, что да! В 2024 году учёные рассказали: слоны в Кении, видимо, обращаются друг к другу особыми звуками, похожими на имена.'],de:['Haben Elefanten Namen?','Es sieht ganz so aus! 2024 berichteten Forscher: Elefanten in Kenia rufen einander offenbar mit besonderen Lauten, die wie Namen sind.']}],
 ['140 170 400 250',{ru:['«Это меня зовут!»','Слонам дали послушать записи. Услышав зов, обращённый к нему, слон отвечал охотнее и быстрее шёл на звук.'],de:['„Das bin ja ich!“','Man spielte den Elefanten Aufnahmen vor. Galt der Ruf ihm selbst, antwortete ein Elefant eher und ging schneller auf den Ton zu.']}],
 ['400 250 320 200',{ru:['Маленькая тайна','Какая часть звука и есть имя, учёные пока не знают. Может быть, имя слонёнку даёт мама, но это только догадка.'],de:['Ein kleines Geheimnis','Welcher Teil des Lautes der Name ist, wissen die Forscher noch nicht. Vielleicht gibt die Mutter dem Kleinen seinen Namen, aber das ist nur eine Vermutung.']}]],
 quellen:['https://www.npr.org/2024/06/07/nx-s1-4994426/wild-elephants-individual-names','https://www.pbs.org/newshour/science/african-elephants-address-one-another-by-unique-name-like-calls-new-study-suggests']},

{id:'gaehnen',ort:{ru:'Страна снов',de:'Land der Träume'},andenken:{ru:'сонная луна',de:'ein schläfriger Mond'},
 seiten:[
 ['0 0 800 500',{ru:['Почему мы зеваем?','Зевают люди, зевают и животные. А почему, точно не знает никто! Даже учёные до сих пор спорят.'],de:['Warum gähnen wir?','Menschen gähnen, und Tiere gähnen auch. Doch warum, das weiß niemand ganz genau! Sogar die Forscher streiten noch darüber.']}],
 ['230 200 400 250',{ru:['Зевота заразительна','Стоит одному зевнуть, и зевает вся комната. Иногда хватает только подумать об этом. Ну что, уже хочется?'],de:['Gähnen steckt an','Kaum gähnt einer, gähnt das ganze Zimmer. Manchmal reicht es schon, daran zu denken. Na, spürst du es schon?']}],
 ['60 20 400 250',{ru:['Самые маленькие зеваки','Малыши зевают ещё до рождения, в мамином животе. Есть догадка, что зевота немного охлаждает голову, но это ещё не доказано.'],de:['Die kleinsten Gähner','Babys gähnen schon vor der Geburt, im Bauch der Mutter. Es gibt die Vermutung, dass Gähnen den Kopf ein wenig kühlt, aber bewiesen ist das nicht.']}]],
 quellen:['https://askabiologist.asu.edu/questions/why-do-we-yawn','https://pubmed.ncbi.nlm.nih.gov/20382180/']},

{id:'jurte',ort:{ru:'Монголия',de:'Mongolei'},andenken:{ru:'маленькая юрта',de:'eine kleine Jurte'},
 seiten:[
 ['0 0 800 500',{ru:['Дом, который путешествует','В монгольских степях есть семьи, которые кочуют вместе со своими стадами. Их круглый дом, юрта, едет с ними.'],de:['Ein Haus auf Reisen','In den Steppen der Mongolei ziehen manche Familien mit ihren Herden umher. Ihr rundes Haus, die Jurte, reist mit.']}],
 ['210 170 400 250',{ru:['Собрать за пару часов','Стены складываются, как гармошка, а сверху ложится тёплый войлок. Чтобы поставить юрту, хватает примерно двух часов.'],de:['In zwei Stunden aufgebaut','Die Wände lassen sich zusammenfalten wie eine Ziehharmonika, darüber kommt warmer Filz. Nach etwa zwei Stunden steht die Jurte.']}],
 ['470 270 320 200',{ru:['Дело для всей семьи','Мужчины режут по дереву, женщины шьют и вместе со всеми валяют войлок. А дети смотрят на старших и учатся.'],de:['Alle helfen mit','Die Männer schnitzen das Holz, die Frauen nähen, und den Filz machen sie gemeinsam. Die Kinder schauen den Älteren zu und lernen.']}]],
 quellen:['https://ich.unesco.org/en/RL/traditional-craftsmanship-of-the-mongol-ger-and-its-associated-customs-00872','https://en.wikipedia.org/wiki/Yurt']},

{id:'pinguin',ort:{ru:'Антарктика',de:'Antarktis'},andenken:{ru:'пингвин с камешком',de:'ein Pinguin mit Steinchen'},
 seiten:[
 ['0 0 800 500',{ru:['Подарок из камешков','В Антарктике почти не из чего строить гнездо. Поэтому некоторые пингвины складывают его из маленьких камешков.'],de:['Ein Geschenk aus Steinchen','In der Antarktis gibt es kaum etwas für den Nestbau. Darum bauen manche Pinguine ihre Nester aus kleinen Steinen.']}],
 ['210 200 400 250',{ru:['Из клюва в клюв','Камешки чаще носит папа. Он передаёт их подруге прямо в клюв. А яйца лежат на камнях и не касаются мёрзлой земли.'],de:['Von Schnabel zu Schnabel','Meistens schleppt der Vater die Steine. Er reicht sie seiner Partnerin direkt in den Schnabel. So liegen die Eier nicht auf dem gefrorenen Boden.']}],
 ['480 230 320 200',{ru:['Хитрый сосед','Хороший камешек найти трудно. Поэтому пингвины иногда тихонько таскают их из соседнего гнезда!'],de:['Der freche Nachbar','Ein guter Stein ist schwer zu finden. Deshalb stibitzen Pinguine manchmal heimlich einen aus dem Nest nebenan!']}]],
 quellen:['https://www.discoverwildlife.com/animal-facts/birds/why-do-penguins-give-stones-to-each-other','https://antarcticsun.usap.gov/science/4684']},

{id:'pyramide',ort:{ru:'Египет',de:'Ägypten'},andenken:{ru:'маленькая пирамида',de:'eine kleine Pyramide'},
 seiten:[
 ['0 0 800 500',{ru:['Гора, которую сложили люди','Великую пирамиду в Египте построили примерно четыре с половиной тысячи лет назад. На неё ушло около 2,3 миллиона каменных блоков.'],de:['Ein Berg aus Menschenhand','Die Große Pyramide in Ägypten wurde vor rund viereinhalbtausend Jahren gebaut. Etwa 2,3 Millionen Steinblöcke stecken in ihr.']}],
 ['60 235 400 250',{ru:['Город строителей','Рядом с пирамидами археологи нашли целый посёлок, где жили строители. Там были свои дома и большие пекарни.'],de:['Die Stadt der Bauleute','Bei den Pyramiden fanden Archäologen eine ganze Siedlung der Bauleute, mit Wohnhäusern und großen Bäckereien.']}],
 ['60 265 320 200',{ru:['Что было на обед?','Строителей кормили хлебом и пивом, а ещё рыбой, чечевицей и мясом. Такая работа требовала сил!'],de:['Was gab es zu essen?','Die Bauleute bekamen Brot und Bier, dazu Fisch, Linsen und Fleisch. So eine Arbeit macht hungrig!']}]],
 quellen:['https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza','https://www.livescience.com/28961-ancient-giza-pyramid-builders-camp-unearthed.html']},

{id:'baum',ort:{ru:'Горы Калифорнии',de:'Berge in Kalifornien'},andenken:{ru:'сосновая шишка',de:'ein Kiefernzapfen'},
 seiten:[
 ['0 0 800 500',{ru:['Дерево старше пирамид','Высоко в горах Калифорнии растёт сосна по имени Мафусаил. Ей больше 4800 лет. Когда строили пирамиды, она уже зеленела!'],de:['Älter als die Pyramiden','Hoch in den Bergen Kaliforniens wächst eine Kiefer namens Methusalem. Sie ist über 4800 Jahre alt. Als die Pyramiden gebaut wurden, war sie schon grün!']}],
 ['230 210 400 250',{ru:['Как узнали её возраст','Каждый год дерево прибавляет одно кольцо. Учёные взяли тонкий столбик древесины и пересчитали кольца.'],de:['Woher man das weiß','Jedes Jahr wächst dem Baum ein Ring. Forscher entnahmen ein dünnes Holzstäbchen und zählten die Ringe.']}],
 ['200 60 400 250',{ru:['Секретный адрес','Где именно стоит эта сосна, лесники не говорят. Так они берегут её от лишних гостей.'],de:['Eine geheime Adresse','Wo genau die Kiefer steht, verraten die Förster nicht. So schützen sie den Baum vor zu vielen Besuchern.']}]],
 quellen:['https://en.wikipedia.org/wiki/Methuselah_(pine_tree)']},

{id:'duft',ort:{ru:'Тёплая кухня',de:'Warme Küche'},andenken:{ru:'яблочный пирог',de:'ein Apfelkuchen'},
 seiten:[
 ['0 0 800 500',{ru:['Запах, который помнит','Пахнет пирогом, и вдруг ты снова в детстве. Запахи умеют будить самые давние воспоминания.'],de:['Ein Duft, der sich erinnert','Es riecht nach Kuchen, und plötzlich ist man wieder Kind. Düfte können die ältesten Erinnerungen wecken.']}],
 ['210 170 400 250',{ru:['Короткая дорожка','В мозге запахи, чувства и память живут по соседству. Поэтому от запаха до воспоминания всего один шаг.'],de:['Ein kurzer Weg','Im Gehirn wohnen Düfte, Gefühle und Erinnerungen nah beieinander. Darum ist es vom Duft zur Erinnerung nur ein Schritt.']}],
 ['60 50 400 250',{ru:['А чем пахло твоё детство?','Воспоминания от запахов часто теплее, чем от картинок. Какой запах помнишь ты? Расскажи о нём нам, мы очень хотим послушать.'],de:['Wonach roch deine Kindheit?','Erinnerungen, die ein Duft weckt, sind oft gefühlvoller als die von Bildern. Welchen Duft weißt du noch? Erzähl uns davon, wir hören so gern zu.']}]],
 quellen:['https://health.clevelandclinic.org/smells-and-memory']},

{id:'venedig',ort:{ru:'Италия',de:'Italien'},andenken:{ru:'маленькая гондола',de:'eine kleine Gondel'},
 seiten:[
 ['0 0 800 500',{ru:['Город на воде','Венеция стоит на 118 маленьких островах. Между ними каналы, а соединяют их больше четырёхсот мостов.'],de:['Die Stadt im Wasser','Venedig steht auf 118 kleinen Inseln. Dazwischen liegen Kanäle, und mehr als vierhundert Brücken verbinden sie.']}],
 ['200 270 368 230',{ru:['Лес под домами','Дома держатся на деревянных сваях. Это стволы деревьев, которые вбили глубоко в ил, вплотную друг к другу.'],de:['Ein Wald unter den Häusern','Die Häuser stehen auf Holzpfählen. Das sind Baumstämme, die man dicht an dicht tief in den Schlamm geschlagen hat.']}],
 ['240 170 400 250',{ru:['Почему они не гниют?','В воде и иле почти нет воздуха, и дерево разрушается очень медленно. Поэтому город стоит уже много столетий.'],de:['Warum verfaulen sie nicht?','In Wasser und Schlamm gibt es kaum Luft, und das Holz zersetzt sich nur sehr langsam. Darum steht die Stadt schon seit vielen Jahrhunderten.']}]],
 quellen:['https://en.wikipedia.org/wiki/Venice','https://en.bb.lv/article/technologies/2025/10/18/mud-water-and-wood-what-system-has-helped-venice-avoid-sinking-for-over-1600-years-73817']},
/* Briefe 15 bis 30 */
{id:"baikal",ort:{"ru":"Байкал","de":"Baikalsee"},andenken:{"ru":"маленькая нерпа","de":"eine kleine Baikalrobbe"},
 seiten:[
 ["0 0 800 500",{ru:["Самое глубокое озеро","Байкал — самое глубокое озеро на Земле. От поверхности до дна 1642 метра! Ему около двадцати пяти миллионов лет, старше озера нет."],
  de:["Der tiefste See","Der Baikalsee ist der tiefste See der Erde. Von der Oberfläche bis zum Grund sind es 1642 Meter! Er ist etwa fünfundzwanzig Millionen Jahre alt, kein See ist älter."]}],
 ["200 270 368 230",{ru:["Тюлень, который живёт в озере","Здесь живёт нерпа, байкальский тюлень. Её дом — пресное озеро посреди Сибири, далеко от моря. Больше нигде на свете её нет."],
  de:["Eine Robbe, die im See lebt","Hier wohnt die Nerpa, die Baikalrobbe. Ihr Zuhause ist ein Süßwassersee mitten in Sibirien, weit weg vom Meer. Sonst gibt es sie nirgends auf der Welt."]}],
 ["500 330 256 160",{ru:["Окошко во льду","Зимой Байкал замерзает. Но нерпе нужно дышать, поэтому она держит во льду несколько отдушин. Вынырнет, вдохнёт и снова в глубину!"],
  de:["Ein Fensterchen im Eis","Im Winter friert der Baikalsee zu. Aber die Robbe muss atmen, darum hält sie im Eis einige Luftlöcher offen. Auftauchen, Luft holen und wieder hinab!"]}]],
 quellen:["https://en.wikipedia.org/wiki/Lake_Baikal","https://en.wikipedia.org/wiki/Baikal_seal"]},

{id:"tee",ort:{"ru":"Китай","de":"China"},andenken:{"ru":"чайник","de":"eine Teekanne"},
 seiten:[
 ["0 0 800 500",{ru:["Один куст, много чаёв","Зелёный чай, чёрный, белый — всё это листья одного и того же растения. Разный вкус получается от того, как обработали лист."],
  de:["Ein Strauch, viele Tees","Grüner Tee, schwarzer, weißer: Alles sind Blätter derselben Pflanze. Der Geschmack hängt davon ab, wie man das Blatt behandelt."]}],
 ["260 190 400 250",{ru:["Легенда о чае","В Китае рассказывают о мудром правителе по имени Шэнь-нун. Легенда говорит, что именно он открыл чай, и было это тысячи лет назад."],
  de:["Die Legende vom Tee","In China erzählt man von einem weisen Herrscher namens Shennong. Der Legende nach hat er den Tee entdeckt, und das war vor Tausenden von Jahren."]}],
 ["460 270 320 200",{ru:["Чай и самовар","В Россию чай попал в 1638 году как подарок царю Михаилу. Потом его везли из Китая караванами на верблюдах. А пили из самовара, всей семьёй."],
  de:["Tee und Samowar","Nach Russland kam der Tee 1638 als Geschenk für Zar Michail. Später brachten ihn Kamelkarawanen aus China. Getrunken wurde er aus dem Samowar, mit der ganzen Familie."]}]],
 quellen:["https://en.wikipedia.org/wiki/Tea","https://en.wikipedia.org/wiki/Camellia_sinensis"]},

{id:"kolibri",ort:{"ru":"Куба","de":"Kuba"},andenken:{"ru":"колибри","de":"ein Kolibri"},
 seiten:[
 ["0 0 800 500",{ru:["Самая маленькая птица","На Кубе живёт колибри-пчёлка. Это самая маленькая птица в мире: пять-шесть сантиметров вместе с клювом. Весит она около двух граммов!"],
  de:["Der kleinste Vogel","Auf Kuba lebt die Bienenelfe, ein Kolibri. Sie ist der kleinste Vogel der Welt: fünf bis sechs Zentimeter, mit Schnabel. Sie wiegt nur etwa zwei Gramm!"]}],
 ["170 130 400 250",{ru:["Висит в воздухе","Колибри зависает перед цветком и пьёт нектар. Маленькие колибри машут крыльями до девяноста девяти раз в секунду, поэтому крыльев почти не видно."],
  de:["In der Luft stehen","Ein Kolibri bleibt vor der Blüte in der Luft stehen und trinkt Nektar. Kleine Kolibris schlagen bis zu neunundneunzig Mal in der Sekunde mit den Flügeln. Darum sieht man sie kaum."]}],
 ["190 20 256 160",{ru:["Яйца как кофейные зёрна","Гнездо у колибри как крошечная чашечка. У колибри-пчёлки в нём всего два яйца, каждое размером с кофейное зёрнышко."],
  de:["Eier wie Kaffeebohnen","Das Nest der Kolibris ist wie ein winziges Tässchen. Bei der Bienenelfe liegen darin nur zwei Eier, jedes so groß wie eine Kaffeebohne."]}]],
 quellen:["https://en.wikipedia.org/wiki/Bee_hummingbird","https://en.wikipedia.org/wiki/Hummingbird"]},

{id:"matrjoschka",ort:{"ru":"Сергиев Посад","de":"Sergijew Possad"},andenken:{"ru":"матрёшка","de":"eine Matrjoschka"},
 seiten:[
 ["0 0 800 500",{ru:["Матрёшка моложе, чем кажется","Кажется, что матрёшка была всегда. А ей чуть больше ста лет! Первую сделали в 1890-х годах."],
  de:["Jünger, als man denkt","Man könnte meinen, die Matrjoschka gab es schon immer. Dabei ist sie nur gut hundert Jahre alt! Die erste entstand in den 1890er-Jahren."]}],
 ["120 180 400 250",{ru:["Токарь и художник","Токарь Василий Звёздочкин выточил её из дерева, а художник Сергей Малютин расписал. В первом наборе было восемь кукол."],
  de:["Drechsler und Maler","Der Drechsler Wassili Swjosdotschkin drechselte sie aus Holz, der Maler Sergei Maljutin bemalte sie. Der erste Satz hatte acht Puppen."]}],
 ["420 280 272 170",{ru:["Медаль в Париже","В 1900 году матрёшку показали на Всемирной выставке в Париже. Она получила бронзовую медаль, и скоро её полюбил весь мир."],
  de:["Eine Medaille in Paris","Im Jahr 1900 zeigte man die Matrjoschka auf der Weltausstellung in Paris. Sie bekam eine Bronzemedaille, und bald liebte sie die ganze Welt."]}]],
 quellen:["https://en.wikipedia.org/wiki/Matryoshka_doll"]},

{id:"lachen",ort:{"ru":"Весь мир","de":"Die ganze Welt"},andenken:{"ru":"смеющееся солнышко","de":"eine lachende Sonne"},
 seiten:[
 ["0 0 800 500",{ru:["Смех понятен всем","Люди говорят на тысячах языков, а смеются все одинаково понятно. Смех не нужно переводить!"],
  de:["Lachen versteht jeder","Die Menschen sprechen Tausende Sprachen, aber ein Lachen versteht jeder. Man muss es nicht übersetzen!"]}],
 ["230 40 340 212",{ru:["Смех заразителен","Один засмеялся, и вот уже хохочут все. Смех говорит другим: мы свои, нам вместе хорошо."],
  de:["Lachen steckt an","Einer lacht, und schon lachen alle. Ein Lachen sagt den anderen: Wir gehören zusammen, es ist schön mit euch."]}],
 ["180 260 368 230",{ru:["Малыши смеются рано","Говорить дети учатся долго. А смеяться начинают примерно в три-четыре месяца, задолго до первого слова."],
  de:["Babys lachen früh","Sprechen lernen Kinder lange. Lachen können sie schon mit etwa drei bis vier Monaten, lange vor dem ersten Wort."]}]],
 quellen:["https://en.wikipedia.org/wiki/Laughter","https://en.wikipedia.org/wiki/Laughter_in_animals"]},

{id:"rentier",ort:{"ru":"Лапландия","de":"Lappland"},andenken:{"ru":"северный олень","de":"ein Rentier"},
 seiten:[
 ["0 0 800 500",{ru:["Народ северных оленей","На самом севере Европы живут саамы. Они с давних времён пасут северных оленей и кочуют вслед за стадом."],
  de:["Das Volk der Rentiere","Ganz im Norden Europas leben die Samen. Seit alter Zeit hüten sie Rentiere und ziehen mit der Herde mit."]}],
 ["140 220 400 250",{ru:["Рога и у мамы тоже","У других оленей рога носят только самцы. А у северных оленей рога часто есть и у самок!"],
  de:["Auch die Mütter tragen Geweih","Bei anderen Hirschen tragen nur die Männchen ein Geweih. Bei den Rentieren haben oft auch die Weibchen eines!"]}],
 ["110 176 288 180",{ru:["Глаза меняют цвет","Летом глаза северного оленя отсвечивают золотом, а зимой синим. Так он лучше видит в долгую полярную ночь."],
  de:["Augen, die die Farbe wechseln","Im Sommer schimmern die Augen der Rentiere golden, im Winter blau. So sehen sie in der langen Polarnacht besser."]}]],
 quellen:["https://en.wikipedia.org/wiki/Reindeer","https://en.wikipedia.org/wiki/S%C3%A1mi_peoples"]},

{id:"wal",ort:{"ru":"Океан","de":"Ozean"},andenken:{"ru":"маленький кит","de":"ein kleiner Wal"},
 seiten:[
 ["0 0 800 500",{ru:["Кит, который поёт","Горбатый кит умеет петь! Поют самцы, и одна песня длится от четырёх до тридцати трёх минут."],
  de:["Der Wal, der singt","Der Buckelwal kann singen! Es singen die Männchen, und ein Lied dauert vier bis dreiunddreißig Minuten."]}],
 ["170 170 416 260",{ru:["Большой, как автобус","Горбатый кит вырастает до четырнадцати-семнадцати метров и весит до сорока тонн. А один плавник у него длиной в треть тела."],
  de:["Lang wie ein Bus","Ein Buckelwal wird vierzehn bis siebzehn Meter lang und bis zu vierzig Tonnen schwer. Eine einzige Brustflosse ist ein Drittel so lang wie der ganze Körper."]}],
 ["130 330 256 160",{ru:["Мама и малыш","Обычно рождается один китёнок. Это бывает зимой, в тёплых водах ближе к экватору. А летом киты плывут кормиться в холодные моря."],
  de:["Mutter und Kind","Meist kommt nur ein Kalb zur Welt. Das geschieht im Winter, in warmem Wasser näher am Äquator. Im Sommer schwimmen die Wale zum Fressen in kalte Meere."]}]],
 quellen:["https://en.wikipedia.org/wiki/Humpback_whale"]},

{id:"kaffee",ort:{"ru":"Эфиопия","de":"Äthiopien"},andenken:{"ru":"эфиопский кофейник","de":"eine äthiopische Kaffeekanne"},
 seiten:[
 ["0 0 800 500",{ru:["Козы, которые танцевали","Старая легенда говорит: в Эфиопии пастух Калди заметил, что его козы скачут как весёлые дети. Они наелись красных ягод с одного куста. Так люди узнали о кофе."],
  de:["Die Ziegen, die tanzten","Eine alte Legende erzählt: In Äthiopien sah der Hirte Kaldi, dass seine Ziegen herumsprangen wie fröhliche Kinder. Sie hatten rote Früchte von einem Strauch gefressen. So lernten die Menschen den Kaffee kennen."]}],
 ["100 200 288 180",{ru:["Зёрна прячутся в ягоде","Кофе растёт на кустах. Красные плоды похожи на вишни, а внутри прячутся зёрна. Сначала они зелёные, коричневыми их делает огонь."],
  de:["Bohnen in der Frucht","Kaffee wächst an Sträuchern. Die roten Früchte sehen aus wie Kirschen, und innen stecken die Bohnen. Zuerst sind sie grün, braun werden sie erst beim Rösten."]}],
 ["370 260 352 220",{ru:["Кофе для гостей","В Эфиопии кофе готовят не спеша, при гостях. Зёрна жарят, толкут и варят в глиняном кофейнике, который зовут джебена."],
  de:["Kaffee für Gäste","In Äthiopien bereitet man Kaffee in aller Ruhe zu, vor den Augen der Gäste. Die Bohnen werden geröstet, zerstoßen und in einer Tonkanne gekocht, der Dschäbäna."]}]],
 quellen:["https://en.wikipedia.org/wiki/Coffee","https://en.wikipedia.org/wiki/Kaldi"]},

{id:"taj",ort:{"ru":"Индия","de":"Indien"},andenken:{"ru":"маленький Тадж-Махал","de":"ein kleiner Taj Mahal"},
 seiten:[
 ["0 0 800 500",{ru:["Дворец из любви","В Индии стоит белый Тадж-Махал. Правитель Шах-Джахан построил его в память о любимой жене Мумтаз-Махал."],
  de:["Ein Bauwerk aus Liebe","In Indien steht der weiße Taj Mahal. Der Herrscher Shah Jahan ließ ihn zur Erinnerung an seine geliebte Frau Mumtaz Mahal bauen."]}],
 ["240 20 320 200",{ru:["Двадцать тысяч мастеров","Строить начали в 1632 году. Больше двадцати тысяч человек трудились здесь: каменщики, резчики, художники. Главное здание было готово через шестнадцать лет."],
  de:["Zwanzigtausend Meister","Der Bau begann 1632. Mehr als zwanzigtausend Menschen arbeiteten hier: Maurer, Steinmetze, Künstler. Nach sechzehn Jahren war das Hauptgebäude fertig."]}],
 ["200 290 336 210",{ru:["Цветы из камня","Стены сделаны из белого мрамора. В него вставлены цветные камешки, и из них сложены цветы, которые никогда не вянут."],
  de:["Blumen aus Stein","Die Wände sind aus weißem Marmor. Darin stecken bunte Edelsteine, und sie bilden Blumen, die niemals verwelken."]}]],
 quellen:["https://en.wikipedia.org/wiki/Taj_Mahal"]},

{id:"schnee",ort:{"ru":"Зимнее небо","de":"Winterhimmel"},andenken:{"ru":"снежинка","de":"eine Schneeflocke"},
 seiten:[
 ["0 0 800 500",{ru:["Две одинаковые? Вряд ли!","Каждая снежинка летит к земле своим путём и по дороге растёт по-своему. Поэтому найти две одинаковые почти невозможно."],
  de:["Zwei gleiche? Wohl kaum!","Jede Schneeflocke fällt auf ihrem eigenen Weg zur Erde und wächst dabei auf ihre Weise. Darum findet man fast nie zwei gleiche."]}],
 ["280 50 240 150",{ru:["Шесть лучей","У снежинки шесть лучей. Так складываются частички воды, когда замерзают: всегда шестиугольником."],
  de:["Sechs Strahlen","Eine Schneeflocke hat sechs Strahlen. So ordnen sich die Wasserteilchen beim Gefrieren: immer im Sechseck."]}],
 ["180 290 368 210",{ru:["Человек, который ловил снежинки","Американский фермер Уилсон Бентли в 1885 году сфотографировал снежинку под микроскопом. За свою жизнь он снял больше пяти тысяч!"],
  de:["Der Mann, der Flocken fing","Der amerikanische Farmer Wilson Bentley fotografierte 1885 eine Schneeflocke unter dem Mikroskop. In seinem Leben nahm er mehr als fünftausend auf!"]}]],
 quellen:["https://en.wikipedia.org/wiki/Snowflake","https://en.wikipedia.org/wiki/Wilson_Bentley"]},

{id:"tulpen",ort:{"ru":"Голландия","de":"Holland"},andenken:{"ru":"ветряная мельница","de":"eine Windmühle"},
 seiten:[
 ["0 0 800 500",{ru:["Тюльпан приехал издалека","Все думают, что тюльпаны из Голландии. А дикие тюльпаны растут в горах и степях Средней Азии! В Европу они попали через Турцию."],
  de:["Die Tulpe kam von weit her","Alle denken, Tulpen kommen aus Holland. Dabei wachsen wilde Tulpen in den Bergen und Steppen Zentralasiens! Nach Europa kamen sie über die Türkei."]}],
 ["240 330 272 170",{ru:["Луковица дороже золота","В 1630-х годах голландцы сошли с ума по тюльпанам. За одну редкую луковицу платили целое состояние. А в феврале 1637 года цены вдруг рухнули."],
  de:["Teurer als Gold","In den 1630er-Jahren waren die Holländer verrückt nach Tulpen. Für eine seltene Zwiebel zahlte man ein Vermögen. Doch im Februar 1637 stürzten die Preise plötzlich ab."]}],
 ["400 100 336 210",{ru:["Семь миллионов луковиц","В Голландии есть парк Кёкенхоф. Каждый год там сажают около семи миллионов луковиц, и весной всё цветёт."],
  de:["Sieben Millionen Zwiebeln","In Holland gibt es den Park Keukenhof. Jedes Jahr pflanzt man dort rund sieben Millionen Blumenzwiebeln, und im Frühling blüht alles."]}]],
 quellen:["https://en.wikipedia.org/wiki/Tulip","https://en.wikipedia.org/wiki/Tulip_mania","https://en.wikipedia.org/wiki/Keukenhof"]},

{id:"monarch",ort:{"ru":"Мексика","de":"Mexiko"},andenken:{"ru":"бабочка монарх","de":"ein Monarchfalter"},
 seiten:[
 ["0 0 800 500",{ru:["Бабочки, которые летят на юг","Осенью бабочки монархи летят из Канады и США зимовать в Мексику. Некоторые пролетают тысячи километров!"],
  de:["Falter, die in den Süden fliegen","Im Herbst fliegen Monarchfalter aus Kanada und den USA zum Überwintern nach Mexiko. Manche legen Tausende Kilometer zurück!"]}],
 ["0 40 320 200",{ru:["Деревья из бабочек","В горах Мексики они садятся на пихты, тесно друг к другу. Бабочек так много, что веток не видно, и дерево кажется оранжевым."],
  de:["Bäume voller Falter","In den Bergen Mexikos setzen sie sich dicht an dicht auf die Tannen. Es sind so viele, dass man die Zweige nicht mehr sieht und der Baum orange wirkt."]}],
 ["460 340 256 160",{ru:["Полосатая гусеница","Гусеница монарха жёлто-чёрно-белая. Ест она только одно растение, ваточник. А потом превращается в бабочку."],
  de:["Die gestreifte Raupe","Die Raupe des Monarchfalters ist gelb, schwarz und weiß. Sie frisst nur eine Pflanze, die Seidenpflanze. Danach verwandelt sie sich in einen Falter."]}]],
 quellen:["https://en.wikipedia.org/wiki/Monarch_butterfly","https://en.wikipedia.org/wiki/Monarch_butterfly_migration"]},

{id:"pizza",ort:{"ru":"Неаполь","de":"Neapel"},andenken:{"ru":"кусочек пиццы","de":"ein Stück Pizza"},
 seiten:[
 ["0 0 800 500",{ru:["Пицца для королевы","В 1889 году в Неаполь приехала королева Маргарита. Рассказывают, что пекарь Раффаэле Эспозито испёк для неё пиццу, и с тех пор она зовётся «Маргарита»."],
  de:["Eine Pizza für die Königin","1889 kam Königin Margherita nach Neapel. Man erzählt, dass der Bäcker Raffaele Esposito für sie eine Pizza buk, die seitdem „Margherita“ heißt."]}],
 ["220 330 352 170",{ru:["Красный, белый, зелёный","Помидоры красные, сыр моцарелла белый, базилик зелёный. Это цвета итальянского флага!"],
  de:["Rot, weiß, grün","Tomaten sind rot, Mozzarella ist weiß, Basilikum ist grün. Das sind die Farben der italienischen Flagge!"]}],
 ["400 236 400 250",{ru:["Полторы минуты в печи","Настоящую неаполитанскую пиццу пекут в дровяной печи. Там так жарко, что она готова за минуту или полторы."],
  de:["Anderthalb Minuten im Ofen","Echte neapolitanische Pizza backt man im Holzofen. Dort ist es so heiß, dass sie in ein bis anderthalb Minuten fertig ist."]}]],
 quellen:["https://en.wikipedia.org/wiki/Pizza","https://en.wikipedia.org/wiki/Neapolitan_pizza","https://en.wikipedia.org/wiki/Pizza_Margherita"]},

{id:"wald",ort:{"ru":"Лес","de":"Wald"},andenken:{"ru":"белочка с орешком","de":"ein Eichhörnchen mit Nuss"},
 seiten:[
 ["0 0 800 500",{ru:["Купание в лесу","В Японии есть красивое слово «синрин-ёку», купание в лесу. Воды не нужно! Просто гуляешь не спеша, смотришь, слушаешь и дышишь."],
  de:["Baden im Wald","In Japan gibt es ein schönes Wort: „Shinrin-yoku“, Waldbaden. Wasser braucht man keines! Man geht einfach langsam, schaut, lauscht und atmet."]}],
 ["50 150 336 210",{ru:["Кто там поёт?","Остановись и закрой глаза. Сколько разных звуков ты слышишь? Птица, ветер, шорох листьев. В лесу никогда не бывает совсем тихо."],
  de:["Wer singt da?","Bleib stehen und schließ die Augen. Wie viele Geräusche hörst du? Ein Vogel, der Wind, raschelnde Blätter. Ganz still ist es im Wald nie."]}],
 ["190 330 288 170",{ru:["Запасливая белка","Осенью белка прячет орехи на зиму. Найти удаётся не все. Из забытых орешков иногда вырастают новые деревья!"],
  de:["Das fleißige Eichhörnchen","Im Herbst versteckt das Eichhörnchen Nüsse für den Winter. Alle findet es nicht wieder. Aus vergessenen Nüssen wachsen manchmal neue Bäume!"]}]],
 quellen:["https://en.wikipedia.org/wiki/Forest_bathing","https://en.wikipedia.org/wiki/Phytoncide"]},

{id:"machu",ort:{"ru":"Перу","de":"Peru"},andenken:{"ru":"лама","de":"ein Lama"},
 seiten:[
 ["0 0 800 500",{ru:["Город в облаках","Высоко в горах Перу стоит древний город Мачу-Пикчу. Его построили инки около 1450 года, на высоте 2430 метров."],
  de:["Die Stadt in den Wolken","Hoch in den Bergen Perus liegt die alte Stadt Machu Picchu. Die Inka bauten sie um das Jahr 1450, auf 2430 Metern Höhe."]}],
 ["190 230 288 180",{ru:["Камни без цемента","Инки складывали стены без цемента. Камни обтёсаны так точно, что плотно прилегают друг к другу. Стены стоят уже больше пятисот лет."],
  de:["Steine ohne Mörtel","Die Inka bauten ihre schönsten Mauern ohne Mörtel. Die Steine sind so genau behauen, dass sie dicht aneinanderliegen. Die Mauern stehen seit über fünfhundert Jahren."]}],
 ["216 236 416 260",{ru:["Ламы у себя дома","По старым террасам гуляют ламы и щиплют траву. Инки возили на них грузы, а из шерсти делали тёплую одежду."],
  de:["Lamas sind hier zu Hause","Auf den alten Terrassen laufen Lamas herum und zupfen Gras. Die Inka ließen sie Lasten tragen und machten aus der Wolle warme Kleidung."]}]],
 quellen:["https://en.wikipedia.org/wiki/Machu_Picchu","https://en.wikipedia.org/wiki/Llama"]},

{id:"schwalbe",ort:{"ru":"Дом","de":"Zuhause"},andenken:{"ru":"гнездо с птенцами","de":"ein Nest mit Schwalbenkindern"},
 seiten:[
 ["0 0 800 500",{ru:["Письмо от Ласточки","Сегодня Ласточка рассказывает о себе. Она принесла тебе уже тридцать писем! А сама она одна из самых известных птиц на свете."],
  de:["Ein Brief von der Schwalbe","Heute erzählt die Schwalbe von sich selbst. Dreißig Briefe hat sie dir schon gebracht! Und sie gehört zu den bekanntesten Vögeln der Welt."]}],
 ["110 190 288 180",{ru:["Домик из глины","Ласточка лепит гнездо из комочков глины. Каждый комочек она приносит в клюве. Чаще всего гнездо прячется под крышей, рядом с людьми."],
  de:["Ein Häuschen aus Lehm","Die Schwalbe baut ihr Nest aus kleinen Lehmkugeln. Jede einzelne bringt sie im Schnabel herbei. Meist liegt das Nest unter einem Dach, ganz nah bei den Menschen."]}],
 ["380 130 384 240",{ru:["Дорога в Африку","Осенью наши ласточки улетают в тёплую Африку. А весной возвращаются за тысячи километров, часто к тому же самому дому."],
  de:["Der Weg nach Afrika","Im Herbst fliegen unsere Schwalben ins warme Afrika. Im Frühling kommen sie Tausende Kilometer zurück, oft zum selben Haus."]}]],
 quellen:["https://en.wikipedia.org/wiki/Barn_swallow"]},

{id:"achtstunden",ort:{"ru": "Австралия", "de": "Australien"},andenken:{"ru": "будильник", "de": "ein Wecker"},
 seiten:[
 ["0 0 800 500",{ru:["Восемь часов", "В 1856 году каменщики в Мельбурне отложили инструменты и пошли к парламенту. Они хотели работать восемь часов в день, а не десять. И добились своего, да ещё за ту же плату!"],
  de:["Acht Stunden", "Im Jahr 1856 legten Steinmetze in Melbourne ihr Werkzeug hin und zogen zum Parlament. Sie wollten acht Stunden am Tag arbeiten statt zehn. Und sie schafften es, sogar bei gleichem Lohn!"]}],
 ["214 160 314 196",{ru:["Три восьмёрки", "Девиз был простой: восемь часов на труд, восемь на отдых и восемь на сон. Его придумал ещё в 1817 году Роберт Оуэн. А ведь он сам был владельцем фабрики!"],
  de:["Dreimal die Acht", "Das Motto war einfach: acht Stunden für die Arbeit, acht für die Freizeit und acht für den Schlaf. Robert Owen hatte es schon 1817 geprägt. Dabei gehörte ihm selbst eine Fabrik!"]}],
 ["470 122 280 175",{ru:["Вечер для себя", "В Германии восьмичасовой день ввели в 1918 году, в России в 1917-м. Так у многих появился вечер: для семьи, для книги, для чая с подругой."],
  de:["Ein Abend für sich", "In Deutschland kam der Achtstundentag 1918, in Russland 1917. So bekamen viele einen Abend: für die Familie, für ein Buch, für einen Tee mit der Freundin."]}]],
 quellen:["https://en.wikipedia.org/wiki/Eight-hour_day", "https://ergo.slv.vic.gov.au/explore-history/fight-rights/workers-rights/winning-8-hour-day", "https://www.dhm.de/lemo/kapitel/weimarer-republik/industrie-und-wirtschaft/achtstundentag.html"]},

{id:"frauentag",ort:{"ru": "Дания", "de": "Dänemark"},andenken:{"ru": "веточка мимозы", "de": "ein Mimosenzweig"},
 seiten:[
 ["0 0 800 500",{ru:["Как придумали женский день", "В 1910 году в Копенгагене собрались женщины из разных стран. Клара Цеткин и её подруги предложили: пусть каждый год будет женский день! Тогда его точную дату ещё не назвали."],
  de:["Wie der Frauentag entstand", "1910 trafen sich in Kopenhagen Frauen aus vielen Ländern. Clara Zetkin und ihre Mitstreiterinnen schlugen vor: Jedes Jahr soll es einen Frauentag geben! Ein festes Datum hatte er damals noch nicht."]}],
 ["240 130 320 200",{ru:["Право голоса", "Главным желанием было право голосовать. В 1911 году на первый женский день вышло больше миллиона человек. В Германии женщины получили это право в 1918 году."],
  de:["Das Recht zu wählen", "Der größte Wunsch war das Wahlrecht. 1911 kamen zum ersten Frauentag über eine Million Menschen. In Deutschland bekamen die Frauen dieses Recht im Jahr 1918."]}],
 ["150 296 400 250",{ru:["Почему восьмое марта?", "8 марта 1917 года в Петрограде на улицу вышли работницы-ткачихи. Они просили хлеба и мира. В память об этом дне и выбрали дату, которую ты знаешь."],
  de:["Warum der 8. März?", "Am 8. März 1917 gingen in Petrograd Textilarbeiterinnen auf die Straße. Sie forderten Brot und Frieden. Zur Erinnerung an sie wählte man das Datum, das du kennst."]}]],
 quellen:["https://en.wikipedia.org/wiki/International_Women%27s_Day", "https://en.wikipedia.org/wiki/Clara_Zetkin", "https://en.wikipedia.org/wiki/Women%27s_suffrage"]},

{id:"laden",ort:{"ru": "Англия", "de": "England"},andenken:{"ru": "мешочек муки", "de": "ein Säckchen Mehl"},
 seiten:[
 ["0 0 800 500",{ru:["Магазин для своих", "Зимой 1844 года ткачи и другие рабочие английского города Рочдейл сложили свои сбережения. 21 декабря они открыли маленький магазин, который принадлежал им всем вместе."],
  de:["Ein Laden, der allen gehört", "Im Winter 1844 legten Weber und andere Arbeiter in der englischen Stadt Rochdale ihr Erspartes zusammen. Am 21. Dezember eröffneten sie einen kleinen Laden, der ihnen allen gemeinsam gehörte."]}],
 ["180 172 288 180",{ru:["Мука, масло, сахар", "Сначала на полках было совсем немного: масло, сахар, мука и овсяная крупа. Зато всё взвешивали честно. В те времена в муку иногда подмешивали мел!"],
  de:["Mehl, Butter, Zucker", "Anfangs lag nur wenig in den Regalen: Butter, Zucker, Mehl und Haferflocken. Dafür wurde ehrlich gewogen. Damals mischte mancher Händler Kreide ins Mehl!"]}],
 ["318 326 336 174",{ru:["Один человек, один голос", "Важные дела решали вместе, и у каждого был один голос, у богатого и у бедного. А прибыль делили: кто больше покупал, тот больше получал обратно."],
  de:["Ein Mensch, eine Stimme", "Wichtiges entschieden sie gemeinsam, und jeder hatte eine Stimme, ob reich oder arm. Den Gewinn teilten sie: Wer mehr einkaufte, bekam auch mehr zurück."]}]],
 quellen:["https://en.wikipedia.org/wiki/Rochdale_Society_of_Equitable_Pioneers", "https://en.wikipedia.org/wiki/Rochdale_Principles", "https://en.wikipedia.org/wiki/Cooperative"]},

{id:"wien",ort:{"ru": "Австрия", "de": "Österreich"},andenken:{"ru": "красный домик", "de": "ein rotes Häuschen"},
 seiten:[
 ["0 0 800 500",{ru:["Дом длиной в километр", "В Вене стоит дом длиной больше километра! Он называется Карл-Маркс-Хоф, его построили в 1927–1930 годах. В нём было 1382 квартиры, примерно для пяти тысяч человек."],
  de:["Ein Haus, einen Kilometer lang", "In Wien steht ein Haus, das über einen Kilometer lang ist! Es heißt Karl-Marx-Hof und wurde von 1927 bis 1930 gebaut. Es hatte 1382 Wohnungen für rund fünftausend Menschen."]}],
 ["10 320 320 180",{ru:["Прачечная и детский сад", "Раньше многие рабочие семьи жили в тесноте и сырости. А здесь были свет и воздух, прачечная, баня, детский сад и библиотека. И всё в одном дворе!"],
  de:["Waschküche und Kindergarten", "Vorher lebten viele Arbeiterfamilien eng und feucht. Hier gab es Licht und Luft, eine Wäscherei, ein Bad, einen Kindergarten und eine Bücherei. Und alles in einem Hof!"]}],
 ["440 320 320 180",{ru:["Больше всего места садам", "Дома занимали меньше пятой части участка. Всё остальное отдали под сады и детские площадки. Поэтому во дворах так зелено."],
  de:["Am meisten Platz für Gärten", "Die Häuser nahmen weniger als ein Fünftel der Fläche ein. Alles andere wurde zu Gärten und Spielplätzen. Darum ist es in den Höfen so grün."]}]],
 quellen:["https://en.wikipedia.org/wiki/Karl-Marx-Hof", "https://en.wikipedia.org/wiki/Red_Vienna", "https://en.wikipedia.org/wiki/Gemeindebau"]}];
