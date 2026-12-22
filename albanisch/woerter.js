/* Wortliste. Eine Zeile = Schulalbanisch|Deutsch|Englisch|Norden|Abweichungen|Bild
   Norden gilt für Prishtina, Shkodër und Tirana. Mit "K:" davor gilt es nur für Kosovo.
   Abweichungen: S = Shkodër, T = Tirana, J = Süden (Vlora), mit Strichpunkt getrennt. */
const ROH = `
#fam
nënë|Mutter|mother|nanë|S:nânë
baba|Vater|father|babë
grua|Frau|woman|gru|S:grue|frau
burrë|Mann|man|burr
djalë|Junge|boy|djal|T:çun
vajzë|Mädchen|girl|çikë|T:gocë;J:çupë
fëmijë|Kind|child|fmi|T:kalama;J:kalama
foshnjë|Baby|baby|K:bebe
gjyshe|Oma|grandma|K:loke
gjysh|Opa|grandpa|K:babagjysh
xhaxha|Onkel (Bruder vom Vater)|uncle (father's brother)|mixhë|S:axhë;T:xhaxha
dhëndër|Bräutigam|groom|dhandër|S:dhândër
kushëri|Cousin|cousin|kusheri
vjehrrë|Schwiegermutter|mother-in-law|vjerrë
vjehërr|Schwiegervater|father-in-law|vjerr
#leute
njeri|Mensch|person|nieri|S:njeri
mysafir|Gast|guest|K:musafir
mbret|König|king|mret||koenig
mbretëreshë|Königin|queen|mretneshë
zonjë|Dame|lady|zojë
zotëri|Herr|gentleman|zotni
mjeshtër|Meister, Handwerker|craftsman|K:usta
mësues|Lehrer|teacher|msus|S:msues
nxënës|Schüler|pupil|nxanës|S:nxânës
fqinj|Nachbar|neighbour|komshi|S:fqi
shqiptar|Albaner|Albanian person|shqiptar|S:shqyptar
Shqipëri|Albanien|Albania|Shqipni|S:Shqypni
shqip|albanisch|Albanian (language)|shqip|S:shqyp
bari|Hirte|shepherd|çoban|J:çoban
bukëpjekës|Bäcker|baker|K:furrxhi
mjek|Arzt|doctor|doktor|J:doktor
#koerper
kokë|Kopf|head|kry|S:krye;T:kokë
sy|Auge|eye|sy|J:si|auge
gjuhë|Zunge, Sprache|tongue, language|guhë|S:gjuhë|zunge
gju|Knie|knee|gu|S:gjû
dhëmb|Zahn|tooth|dham|S:dhâmb|zahn
këmbë|Fuss, Bein|foot, leg|kamë|S:kâmbë|fuss
hundë|Nase|nose|hunë|S:hundë|nase
mjekër|Bart, Kinn|beard, chin|mjekërr
flokë|Haare|hair|flok
kockë|Knochen|bone|asht|T:kockë|knochen
bërryl|Ellbogen|elbow|brryl
fytyrë|Gesicht|face|ftyrë
mushkëri|Lunge|lungs|mushkni
mëlçi|Leber|liver|mëlqi
lëkurë|Haut|skin|lkurë
thua|Fingernagel|fingernail|thu|S:thue
zë|Stimme|voice|za|S:zâ
emër|Name|name|emën|S:êmën
mendje|Verstand|mind|men|S:mend
plagë|Wunde|wound|varrë
shëndet|Gesundheit|health|shnet|S:shndet
#essen
qumësht|Milch|milk|tamël|S:tâmbël|milch
ujë|Wasser|water|uj
vezë|Ei|egg|vo|S:voe;T:vezë;J:ve|ei
djathë|Käse|cheese|djath||kaese
gjalpë|Butter|butter|tlyen|T:gjalp
ajkë|Rahm|cream|K:mazë
sheqer|Zucker|sugar|K:sheçer
kripë|Salz|salt|krypë
piper|Pfeffer|pepper|K:biber
domate|Tomate|tomato|K:patllixhan||tomate
patëllxhan|Aubergine|aubergine|K:patllixhan i zi
patate|Kartoffel|potato|K:kompir||kartoffel
qepë|Zwiebel|onion|K:kep||zwiebel
hudhër|Knoblauch|garlic|K:hudër
fasule|Bohnen|beans|K:pasul|S:groshë
lakër|Kohl|cabbage|lakën
karotë|Rüebli|carrot|K:karrotë||ruebli
misër|Mais|corn|kollomoq|S:misër|mais
shalqi|Wassermelone|watermelon|K:bostan||melone
pjepër|Melone|melon|pjepën
kumbull|Pflaume|plum|kumull
gështenjë|Kastanie|chestnut|gshtejë
luleshtrydhe|Erdbeere|strawberry|dredhëz||erdbeere
mjaltë|Honig|honey|mjalt
brumë|Teig|dough|brum
fruta|Obst|fruit|K:pemë
supë|Suppe|soup|K:çorbë
akullore|Glace|ice cream|K:sladoled||glace
ëmbëlsirë|Süssigkeit|sweets|amëlsinë|S:âmbëlsinë
kafe|Kaffee|coffee|káfe
verë|Wein|wine|venë
lëng|Saft|juice|lang|S:lâng
makarona|Nudeln|pasta|makaronë
kërpudhë|Pilz|mushroom|kpurdhë|S:këpurdhë|pilz
vaj|Öl|oil|voj
#tier
kafshë|Tier|animal|shtazë
mace|Katze|cat|macë||katze
qen|Hund|dog|K:çen|S:qên|hund
zog|Vogel|bird|zog|J:zok|vogel
kalë|Pferd|horse|kal||pferd
gomar|Esel|donkey|K:magar||esel
dhi|Ziege|goat|dhi|S:dhî|ziege
qengj|Lamm|lamb|qingj||schaf
derr|Schwein|pig|thi|T:derr|schwein
lepur|Hase|rabbit|K:lepër||hase
ujk|Wolf|wolf|K:uk||wolf
dhelpër|Fuchs|fox|dhelpën||fuchs
ari|Bär|bear|ari|S:arî|baer
mi|Maus|mouse|mi|S:mî|maus
bretkosë|Frosch|frog|K:bretkoc||frosch
gjarpër|Schlange|snake|gjarpën||schlange
hardhucë|Eidechse|lizard|zhapi
krimb|Wurm|worm|krym||wurm
milingonë|Ameise|ant|thnegël||ameise
grerëz|Wespe|wasp|grenxë
mushkonjë|Mücke|mosquito|mushkojë
flutur|Schmetterling|butterfly|flutër||falter
gjel|Hahn|rooster|K:kokosh||hahn
rosë|Ente|duck|K:shotë||ente
shqiponjë|Adler|eagle|shqipe|S:shqype|adler
pëllumb|Taube|dove|pllum|S:pllumb|taube
dallëndyshe|Schwalbe|swallow|dallnyshe|S:dallandyshe
peshk|Fisch|fish|peshk|S:pishk|fisch
dem|Stier|bull|K:mzat||stier
cjap|Ziegenbock|billy goat|sqap
pendë|Feder|feather|penë|S:pêndë
#natur
hënë|Mond|moon|hanë|S:hânë|mond
diell|Sonne|sun|K:dill||sonne
yll|Stern|star|hyll||stern
qiell|Himmel|sky|K:qill
re|Wolke|cloud|re|S:rê|wolke
shi|Regen|rain|shi|S:shî
borë|Schnee|snow|borë|S:dborë|schnee
shkreptimë|Blitz|lightning|vetimë||blitz
gjëmim|Donner|thunder|gjamim
zjarr|Feuer|fire|zjarm||feuer
tym|Rauch|smoke|K:tim
rërë|Sand|sand|ranë|S:rânë
pyll|Wald|forest|K:mal
lumë|Fluss|river|lum
përrua|Bach|stream|prru|S:prrue
baltë|Schlamm|mud|lloç
pemë|Baum|tree|K:lis||baum
gjethe|Blatt|leaf|gjeth||blatt
trëndafil|Rose|rose|trandafil
dëllinjë|Wacholder|juniper|bërshê
shkëmb|Fels|rock|shkam|S:shkâmb
krua|Brunnen, Quelle|spring, fountain|kru|S:krue
hi|Asche|ash|hi|S:hî
thëngjill|Kohle|coal|thngjill|S:thangjill
dimër|Winter|winter|dimën
pranverë|Frühling|spring|pramverë
#haus
shtëpi|Haus|house|shpi||haus
dritare|Fenster|window|K:penxhere|S:dritore|fenster
dhomë|Zimmer|room|K:sobë|S:odë
karrige|Stuhl|chair|K:karrikë||stuhl
tryezë|Esstisch|table|sofër|T:tavolinë
krevat|Bett|bed|K:krevet|S:shtrat
jastëk|Kissen|pillow|jastëk|S:jastek
batanije|Wolldecke|blanket|K:qebe
qilim|Teppich|carpet|K:tepih
llambë|Lampe|lamp|K:llampë||lampe
çelës|Schlüssel|key|çels||schluessel
peshqir|Handtuch|towel|K:peshkir
pjatë|Teller|plate|K:tanir
tenxhere|Topf|pot|tenxhére
fshesë|Besen|broom|fshisë||besen
frigorifer|Kühlschrank|fridge|K:frixhider||kuehl
sobë|Ofen|stove|K:shporet
shkallë|Treppe|stairs|K:basamak
çati|Dach|roof|kulm|T:çati
dysheme|Fussboden|floor|K:patos
kopsht|Garten|garden|bahçe|T:kopsht
orë|Uhr|clock|sahat|T:orë|wecker
gërshërë|Schere|scissors|gershanë|S:gërshanë|schere
gjilpërë|Nadel|needle|gjylpanë|S:gjylpânë
pe|Faden|thread|pe|S:pê
çekiç|Hammer|hammer|çekan|T:çekiç|hammer
sëpatë|Axt|axe|spatë|S:sopatë
litar|Seil|rope|konop|T:litar
qiri|Kerze|candle|qiri|S:qirî|kerze
kambanë|Glocke|bell|kumonë|S:kumbonë|glocke
daulle|Trommel|drum|lodër|T:daulle|trommel
furçë|Bürste|brush|K:brushë
shkrepëse|Streichholz|match|shkrepsë
darë|Zange|pliers|danë
enë|Geschirr|dishes|K:enë|S:anë
#unterwegs
makinë|Auto|car|K:kerr||auto
aeroplan|Flugzeug|plane|K:avion||flugzeug
biçikletë|Velo|bicycle|K:biciklletë||velo
varkë|Boot|boat|barkë|T:varkë|schiff
rrugë|Strasse|street|rrugë|S:udhë
dyqan|Laden|shop|K:dugajë
para|Geld|money|pare
fshat|Dorf|village|katund|T:fshat
ndërtesë|Gebäude|building|nërtesë|S:ndërtesë
ndalesë|Haltestelle|stop|nalesë|S:ndalesë
vend|Ort, Platz|place|ven|S:vend
#kleider
këpucë|Schuh|shoe|kpucë||schuh
çorape|Socken|socks|K:çorapë||socke
pantallona|Hose|trousers|K:pantolla||hose
këmishë|Hemd|shirt|kmishë
bluzë|T-Shirt|T-shirt|K:maicë||shirt
kapelë|Hut|hat|K:shapkë
kapuç|Mütze|woolly hat|K:kapuq||muetze
dorashka|Handschuhe|gloves|dorëza
xhaketë|Jacke|jacket|K:jaknë
syze|Brille|glasses|K:gjyzlykë||brille
çadër|Regenschirm|umbrella|K:amrellë|S:ombrellë|schirm
rroba|Kleider|clothes|tesha
kopsë|Knopf|button|pullë|T:kopsë
rrip|Gürtel|belt|rryp
atlete|Turnschuhe|sneakers|K:patika
pizhame|Pyjama|pyjamas|K:pixhame
#zahl
një|eins|one|ni|S:nji
dy|zwei|two|dy|J:di
pesë|fünf|five|pes|S:pêsë
nëntë|neun|nine|nanë|S:nândë
dhjetë|zehn|ten|dhetë
njëmbëdhjetë|elf|eleven|nimdhetë|S:njimdhetë
dymbëdhjetë|zwölf|twelve|dymdhetë
trembëdhjetë|dreizehn|thirteen|tremdhetë
katërmbëdhjetë|vierzehn|fourteen|katërmdhetë
pesëmbëdhjetë|fünfzehn|fifteen|pesëmdhetë
gjashtëmbëdhjetë|sechzehn|sixteen|gjashtëmdhetë
shtatëmbëdhjetë|siebzehn|seventeen|shtatëmdhetë
tetëmbëdhjetë|achtzehn|eighteen|tetëmdhetë
nëntëmbëdhjetë|neunzehn|nineteen|nanëmdhetë|S:nândëmdhetë
njëzet|zwanzig|twenty|nizet|S:njizet
tridhjetë|dreissig|thirty|tridhetë
dyzet|vierzig|forty|K:katërdhetë
pesëdhjetë|fünfzig|fifty|pesëdhetë
gjashtëdhjetë|sechzig|sixty|gjashtëdhetë
shtatëdhjetë|siebzig|seventy|shtatëdhetë
tetëdhjetë|achtzig|eighty|tetëdhetë
nëntëdhjetë|neunzig|ninety|nanëdhetë|S:nândëdhetë
njëqind|hundert|hundred|niqind|S:njiqind
gjysmë|halb|half|gjysë
#zeit
mbrëmje|Abend|evening|mramje
mbrëmë|gestern Abend|last night|mram
tani|jetzt|now|tash|T:tani
pasnesër|übermorgen|day after tomorrow|masnesër
pasdite|Nachmittag|afternoon|masdite
muaj|Monat|month|muj|S:muej
e hënë|Montag|Monday|e hanë|S:e hânë
e enjte|Donnerstag|Thursday|e ejte
e diel|Sonntag|Sunday|e diellë
sivjet|dieses Jahr|this year|simjet
gjithmonë|immer|always|K:tanaherët
kurrë|nie|never|kurr
pastaj|dann, danach|then|mandej|T:pastaj
atëherë|damals, dann|back then|atëhere
përsëri|wieder|again|apet|T:prap
menjëherë|sofort|immediately|menjiherë
#wie
i madh|gross|big|i madh|J:i math
i gjatë|lang|long|i gatë|S:i gjatë
i shkurtër|kurz|short|i shkurt
i lartë|hoch|high|i naltë
i ulët|niedrig|low|i ultë
i rëndë|schwer|heavy|i ranë|S:i rândë
i lehtë|leicht|light, easy|i letë
i gjerë|breit|wide|i gjanë|S:i gjânë
i ëmbël|süss|sweet|i amël|S:i âmbël
i varfër|arm|poor|i vorfën
i ri|jung, neu|young, new|i ri|S:i rî
i nxehtë|heiss|hot|i nxetë
i ngrohtë|warm|warm|i ngroftë
i ftohtë|kalt|cold|i ftoftë
i gjelbër|grün|green|K:i gjelbërt
i kaltër|blau|blue|K:i kaltërt
i mprehtë|scharf|sharp|i mpreht
i mbushur|gefüllt|filled|i mushun
i lagur|nass|wet|i lagun
i pastër|sauber|clean|K:i pastërt
i lumtur|glücklich|happy|i lumtun
i mërzitur|traurig|sad|i mërzitun
i lodhur|müde|tired|i lodhun
i sëmurë|krank|ill|i smutë|S:i smundë
i shëndetshëm|gesund|healthy|i shnetshëm
i zgjuar|klug|clever|K:i menqum|S:i mençëm
i gëzueshëm|fröhlich|cheerful|i gzumshëm
i mrekullueshëm|wunderbar|wonderful|i mrekullushëm
i mjaftueshëm|genügend|sufficient|i mjaftushëm
i martuar|verheiratet|married|i martum
i majtë|linker|left|i majt
i hapur|offen|open|i hapun
i mbyllur|geschlossen|closed|i mshelun|S:i mbyllun
i humbur|verloren|lost|i hupun
i thyer|kaputt|broken|i thyem
i bërë|gemacht|done|i bamë|S:i bâmë
i pjekur|reif, gebacken|ripe, baked|i pjekun
i çmendur|verrückt|crazy|i çmenun|S:i çmendun
i vështirë|schwierig|difficult|K:i zorshëm
i verbër|blind|blind|i verbët
i shurdhër|taub|deaf|i shurdhët
i fshehur|versteckt|hidden|i mshehun
i zënë|besetzt|busy, taken|i zanë|S:i zânë
#klein
ne|wir|we|na
mua|mir, mich|me|mu|S:mue
është|ist|is|osht|S:âsht;T:asht
jemi|wir sind|we are|jena
janë|sie sind|they are|jan
kam|ich habe|I have|kom|S:kam
kemi|wir haben|we have|kena
kanë|sie haben|they have|kan
bëj|ich mache|I do, I make|boj|S:bâj
them|ich sage|I say|thom|S:tham
dua|ich will, ich liebe|I want, I love|du|S:due
mundem|ich kann|I can|muj|S:mujem
shoh|ich sehe|I see|shof|S:shoh
jap|ich gebe|I give|nap|T:jap
eci|ich gehe zu Fuss|I walk|hec|T:eci
flas|ich spreche|I speak|K:foli
çfarë|was|what|çka|S:shka;T:ça
si|wie|how|K:qysh
cili|welcher|which|cilli
këtu|hier|here|qitu|S:ktu;T:ktu
kështu|so|like this|qishtu|S:kshtu;T:kshtu
më|mehr|more|ma
në|in|in|n'
pas|nach, hinter|after, behind|mas
prapa|hinten|at the back|mrapa
brenda|drinnen|inside|mrena|S:mbrenda
lart|oben|up|nalt
afër|nah|near|ngat|T:afër
ndërmjet|zwischen|between|nërmjet|S:ndërmjet
askush|niemand|nobody|kërkush|T:asnjeri
asgjë|nichts|nothing|kurgjo|S:kurrgjâ
gjë|Ding, Sache|thing|gjo|S:gjâ
gjithë|alle, ganz|all|krejt|S:tanë;T:gjith
vetëm|nur|only|veç|T:vetëm
ndoshta|vielleicht|maybe|K:nashta
ngadalë|langsam|slowly|kadalë
njësoj|gleich|the same|nisoj|S:njisoj
#gruss
mirëmbrëma|Guten Abend|good evening|mirëmrama
të lutem|bitte|please|K:t'lutna
faleminderit|danke|thank you|falemnerit
tungjatjeta|hallo|hello|K:tung
si je?|wie geht es dir?|how are you?|K:qysh je?
të bëftë mirë|Guten Appetit|enjoy your meal|t'baftë mirë
më fal|Entschuldigung|sorry|m'fal
eja|komm|come|hajde|J:hajde
shiko|schau|look|kqyr|T:shif
#denken
mësim|Lektion, Unterricht|lesson|msim
mendim|Gedanke|thought|menim|S:mendim
mbiemër|Nachname|surname|mbiemën
mbledhje|Versammlung, Plusrechnen|meeting, addition|mledhje
këngë|Lied|song|kangë|S:kângë
gëzim|Freude|joy|gzim
ëndërr|Traum|dream|andërr|S:ândërr
laps|Farbstift|pencil|K:lapës||stift
dasmë|Hochzeit|wedding|dasëm
ndihmë|Hilfe|help|nimë|S:ndihmë
gjendje|Zustand|condition|gjenje|S:gjêndje
pjekuri|Reife|maturity|pjekuni
dashuri|Liebe|love|dashni
trimëri|Mut|bravery|trimni
fëmijëri|Kindheit|childhood|fmini
pleqëri|hohes Alter|old age|pleqni
gënjeshtër|Lüge|lie|rrenë
frikë|Angst|fear|K:tutë
urdhër|Befehl|order|urdhën
fund|Ende|end|fun|S:fund
dëm|Schaden|damage|dam
dëshirë|Wunsch|wish|dshirë
këshillë|Ratschlag|advice|kshillë
kënaqësi|Vergnügen|pleasure|knaqësi
dhimbje|Schmerz|pain|dhimje
përrallë|Märchen|fairy tale|prrallë
gjëegjëzë|Rätsel|riddle|gjagjëzë
ngjyrë|Farbe|colour|njyrë
nder|Ehre|honour|ner|S:nder
vrimë|Loch|hole|birë|T:vrimë
#tun
!shkuar|gehen|to go|shku|shkue
!ardhur|kommen|to come|ardhë
!punuar|arbeiten|to work|punu|punue
!kënduar|singen|to sing|knu|kndue
!lexuar|lesen|to read|lexu|lexue
!shkruar|schreiben|to write|shkru|shkrue
!mësuar|lernen|to learn|msu|msue
!treguar|zeigen, erzählen|to show, to tell|tregu|tregue
!takuar|treffen|to meet|taku|takue
!menduar|denken|to think|menu|mendue
!guxuar|sich trauen|to dare|guxu|guxue
!filluar|anfangen|to start|fillu|fillue
!kërkuar|suchen|to look for|kërku|kërkue
!harruar|vergessen|to forget|harru|harrue
!mbaruar|fertig machen|to finish|mbaru|mbarue
!larë|waschen|to wash|la
!ngrënë|essen|to eat|hangër
!pirë|trinken|to drink|pi
!fjetur|schlafen|to sleep|fjet
!parë|sehen|to see|pa
!bërë|machen|to do, to make|ba|bâ
!thënë|sagen|to say|thanë|thânë
!dhënë|geben|to give|dhanë|dhânë
!marrë|nehmen|to take|marr
!ditur|wissen|to know|dit
!folur|sprechen|to speak|fol
!qarë|weinen|to cry|kajt|kja
!qeshur|lachen|to laugh|kesh|qesh
!luajtur|spielen|to play|lujt|luejt
!mbajtur|halten|to hold|majt
!mbushur|füllen|to fill|mush
!blerë|kaufen|to buy|ble
!shitur|verkaufen|to sell|shit
!ndenjur|bleiben, sitzen|to stay, to sit|nejt|ndej
!ndihmuar|helfen|to help|nimu|ndihmue
!dashur|lieben, wollen|to love, to want|dasht
!hapur|öffnen|to open|hap
!mbyllur|schliessen|to close|mshel|mbyll
!vrapuar|rennen|to run|vrapu|vrapue
!kërcyer|springen, tanzen|to jump, to dance|kcy|kcye
!notuar|schwimmen|to swim|notu|notue
!ndërtuar|bauen|to build|nërtu|ndërtue
!gatuar|kochen|to cook|gatu|gatue
!fshirë|wischen|to wipe, to sweep|fshi
!ndezur|anzünden|to light|nez|ndez
!hequr|wegnehmen, ausziehen|to remove|hek|hjek
!vënë|hinstellen, legen|to put|vnu|vû
!zënë|fangen|to catch|zanë|zânë
!gjetur|finden|to find|gjet
!humbur|verlieren|to lose|hup
!kthyer|zurückkehren|to return|kthy|kthye
!hyrë|hineingehen|to go in|hi|hy
!dalë|hinausgehen|to go out|dal
!qenë|sein|to be|kanë|kenë
!pasur|haben|to have|pas
!pyetur|fragen|to ask|vet
!dëgjuar|hören|to hear|nigju|ndigjue
!kuptuar|verstehen|to understand|kuptu|kuptue
!dërguar|schicken|to send|dërgu|dërgue
!ftuar|einladen|to invite|ftu|ftue
!vizatuar|zeichnen|to draw|vizatu|vizatue
!shikuar|schauen|to look|kqyr
!prishur|kaputt machen|to break|prish
!rregulluar|flicken, ordnen|to fix|rregullu|rregullue
!paguar|bezahlen|to pay|pagu|pague
!shëtitur|spazieren|to go for a walk|shetit
!fluturuar|fliegen|to fly|fluturu|fluturue
!ndaluar|anhalten|to stop|nal|ndalue
!gëzuar|sich freuen|to be glad|gzu|gzue
!martuar|heiraten|to marry|martu|martue
!mbledhur|sammeln|to collect|mledh|mbledh
!qepur|nähen|to sew|qep
!prerë|schneiden|to cut|pre
!djegur|verbrennen|to burn|djeg
!zgjedhur|auswählen|to choose|zgjedh
!shtyrë|stossen|to push|shty
!pushuar|ausruhen|to rest|pushu|pushue
!zgjuar|aufwachen|to wake up|zgju|zgjue
!lidhur|binden|to tie|lidh
!provuar|probieren|to try|provu|provue
!ndryshuar|ändern|to change|nryshu|ndryshue
!sjellë|bringen|to bring|pru|prû
!hedhur|werfen|to throw|gjujt|gjuejt
!kujtuar|sich erinnern|to remember|kujtu|kujtue
!falënderuar|danken|to thank|falëmineru|falënderue
!numëruar|zählen|to count|numru|numrue
!besuar|glauben|to believe|besu|besue
!jetuar|leben|to live|jetu|jetue
!frikësuar|erschrecken|to frighten|frigu|frigue
!thirrur|rufen|to call|thirr
!puthur|küssen|to kiss|puth
!përqafuar|umarmen|to hug|përqafu|përqafue
!mbuluar|zudecken|to cover|mbulu|mbulue
!dorëzuar|abgeben|to hand in|dorëzu|dorëzue
!kontrolluar|kontrollieren|to check|kontrollu|kontrollue
!shpëtuar|retten|to save, to rescue|shpëtu|shpëtue
!pranuar|annehmen|to accept|pranu|pranue
!fituar|gewinnen|to win|fitu|fitue
!krahasuar|vergleichen|to compare|krahasu|krahasue
!shpjeguar|erklären|to explain|shpjegu|shpjegue
!përsëritur|wiederholen|to repeat|përsërit
!ngjitur|kleben, hinaufsteigen|to stick, to climb|njit|ngjit
!varur|aufhängen|to hang|var
!pjekur|backen|to bake|pjek
!zier|kochen (im Wasser)|to boil|zi|zie
!mbrojtur|beschützen|to protect|mrojt|mbrojt
!mbjellë|säen|to sow|mjell
!mbërritur|ankommen|to arrive|mrri|mbërri
!mbetur|übrig bleiben|to remain|met|mbet
!nisur|losfahren, beginnen|to set off|nis
!ndjekur|folgen|to follow|njek|ndjek
!shpresuar|hoffen|to hope|shpresu|shpresue
!urdhëruar|befehlen|to order|urdhnu|urdhnue
!shtruar|hinlegen, Tisch decken|to lay|shtru|shtrue
!studiuar|studieren|to study|studju|studiue
!telefonuar|telefonieren|to phone|telefonu|telefonue
!pastruar|putzen|to clean|pastru|pastrue
!shkarkuar|ausladen, herunterladen|to unload, to download|shkarku|shkarkue
!ngarkuar|beladen|to load|ngarku|ngarkue
!afruar|näher kommen|to come closer|afru|afrue
!larguar|weggehen|to move away|largu|largue
!kruar|kratzen|to scratch|kru|krue
!rruar|rasieren|to shave|rru|rrue
!shuar|löschen|to put out|shu|shue
!ngushëlluar|trösten|to comfort|ngushllu|ngushllue
!gabuar|sich irren|to be wrong|gabu|gabue
!lejuar|erlauben|to allow|leju|lejue
!organizuar|organisieren|to organise|organizu|organizue
!interesuar|interessieren|to interest|interesu|interesue
!rritur|wachsen|to grow|rrit
!ulur|sich setzen|to sit down|ul
!ngritur|aufheben|to lift|ngrit
!zbritur|hinuntersteigen|to go down|zdryp
!munguar|fehlen|to be missing|mungu|mungue
!ndarë|teilen|to share|da|dâ
!veshur|anziehen|to put on|vesh
!zhveshur|sich ausziehen|to undress|zhvesh
!lagur|nass machen|to wet|lag
!hipur|aufsteigen|to climb on|hyp
!fshehur|verstecken|to hide|mshef
!fikur|ausschalten|to switch off|fik
!pritur|warten|to wait|prit
!ecur|zu Fuss gehen|to walk|hec
!rënë|hinfallen|to fall|ra
!vizituar|besuchen|to visit|vizitu|vizitue
!krehur|kämmen|to comb|kreh
!lutur|bitten|to ask for|lut
!fotografuar|fotografieren|to take a photo|fotografu|fotografue
!përkthyer|übersetzen|to translate|përkthy|përkthye
!ushqyer|füttern|to feed|ushqy|ushqye
!lëvizur|bewegen|to move|lëviz
!bashkuar|verbinden|to join|bashku|bashkue
!trokitur|anklopfen|to knock|trokit
!rrëzuar|umwerfen|to knock over|rrëzu|rrëzue
!shijuar|geniessen|to enjoy|shiju|shijue
!premtuar|versprechen|to promise|premtu|premtue
!përgatitur|vorbereiten|to prepare|përgatit
`;
/* Nachgeschlagen im Geg-Wörterbuch der Universität Zürich (Buchstaben G, M, T und Wendungen) */
const BELEGT = new Set('gatë gati gatu gu guhë gru guxu gzim gzu gzumshëm gabu grah ma macë maicë majt mal makaronë mandej marr martu martum mas masdite masnesër mbiemën mbulu mbet met mbaru mbrojt mëlqi men menim menu menjiherë menqum mixhë mi mjaftushëm mjekërr mledh mledhje mjell mram mramje mrapa mrekullushëm mrena mrri mshel msim msu msus mu muj mujt mungu musafir mush mushun mushkni mirëmrama mzat mpreht myt tamël tash tanë tepih tesha tim tregu tremdhetë tridhetë tetëmdhetë tetëdhetë taku tung tutë tanaherët t\'lutna telefonu thirr ejte hanë dillë nanë shpi'.split(' '));
const THEMEN = { fam: ['Familie', 'Familja', 'Family'], leute: ['Leute', 'Njerëzit', 'People'], koerper: ['Körper', 'Trupi', 'Body'], essen: ['Essen', 'Ushqimi', 'Food'], tier: ['Tiere', 'Kafshët', 'Animals'], natur: ['Natur', 'Natyra', 'Nature'], haus: ['Zuhause', 'Shtëpia', 'Home'], unterwegs: ['Unterwegs', 'Rrugës', 'Out and about'], kleider: ['Kleider', 'Rrobat', 'Clothes'], zahl: ['Zahlen', 'Numrat', 'Numbers'], zeit: ['Zeit', 'Koha', 'Time'], wie: ['Wie etwas ist', 'Si është diçka', 'Describing words'], klein: ['Kleine Wörter', 'Fjalët e vogla', 'Little words'], gruss: ['Grüsse', 'Përshëndetjet', 'Greetings'], denken: ['Schule und Gefühle', 'Shkolla dhe ndjenjat', 'School and feelings'], tun: ['Was man tut', 'Çfarë bëjmë', 'Things we do'] };
const W = []; {
  let th = '';
  for (const z of ROH.trim().split('\n')) {
    if (z[0] === '#') { th = z.slice(1); continue; }
    let [std, de, en, nord = '', extra = '', bild = ''] = z.split('|');
    const f = { S: std, K: std, T: std, J: std };
    if (std[0] === '!') { std = 'për të ' + std.slice(1); f.J = std; f.K = f.T = 'me ' + nord; f.S = 'me ' + (extra || nord); }
    else {
      if (nord.startsWith('K:')) f.K = nord.slice(2); else if (nord) f.S = f.K = f.T = nord;
      extra.split(';').filter(Boolean).forEach(x => { f[x[0]] = x.slice(2); });
    }
    const kern = f.K.replace(/^(me|i|e) /, '');
    W.push({ id: W.length, std, de, en, f, th, bild, ok: BELEGT.has(kern) && f.K !== std });
  }
}
const REG = ['S', 'K', 'T', 'J'], ORT = { S: 'Shkodër', K: 'Prishtina', T: 'Tirana', J: 'Vlora' };
const anders = w => REG.filter(r => w.f[r] !== w.std);
