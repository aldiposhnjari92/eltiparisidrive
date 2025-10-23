import { Test } from "./types";

const pyetje: Test[] = [
  {
    id: 1,
    name: "Testi 1",
    questions: [
      {
        id: 1,
        question:
          "Ti ke punuar gjate gjith nates dhe do te kthehesh ne shtepi. Ne cilen pjese te udhetimit ka nje rrezik me te madh qe ty si vozites te zere gjumi gjate kohes qe je duke vozitur?",
        options: [
          "Kur kam arritur pothuajse ne shtepi.",
          "Ne fillim te udhetimit.",
          "Ne gjysmen e udhetimit.",
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 2,
        question: "Kur duhet te perdoresh borine?",
        options: [
          "Kur makina para meje nuk vozit edhe pse sinjali i trafikut tregon driten e jeshile (e gjelbert).",
          "Kur une do te parakaloj dy cikliste qe ngasin prane njeri-tjetrit ne nje rruge te ngushte.",
          "Kur makina para meje vozit aq ngadale saqe paraqet pengese per mua.",
          "Kur une dua te parakaloj nje kalores qe po kaleron ne rruge.",
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 3,
        question: "Si do te veproni kur te beheni gati per te parakaluar?",
        options: [
          "Duhet te bej parakalimin ne anen e djathte.",
          "Eshte e lejuar te bej parakalimin ne anen e majte ose te djathte ne varesi te situates.",
          "Gjithmone jam i detyruar te bej parakalimin ne anen e majte",
        ],
        correctAnswer: 1,
        image:
          "/assets/images/sinjalistika/rruga-me-kalime--ne-te-djathtas.jpg",
      },
      {
        id: 4,
        question: "Cfare vlen kur ti do hysh ne nje rrethrrotullim?",
        options: [
          "Automjetet ne rrethrrotullim kane detyrim te me japin perparesi mua.",
          "Une gjithmon duhet te kaloj para se te hyj ne rrethrrotullim.",
          "Une kam detyrim tu jap perparesi automjeteve qe gjenden brenda ne rrethrrotullim",
        ],
        correctAnswer: 2,
        image: null,
      },
      {
        id: 5,
        question: "Cfare pasojash shkakton dioksidi i karbonit?",
        options: [
          "Temperatura mesatare e tokes rritet",
          "Fusha magnetike e tokes forcohet.",
          "Temperatura mesatare e tokes ulet.",
          "Fusha magnetike e tokes dobesohet."
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 6,
        question: "Kur ndodhin shumica e aksidenteve per shkak te alkolit?",
        options: [
          "Diten e te gjith shenjetoreve",
          "Diten e Krishtlindjeve",
          "Diten e Pashkeve",
          "Diten e Festes se Mesveres"
        ],
        correctAnswer: 3,
        image: null,
      },
      {
        id: 7,
        question: "Nese perplaseni me nje automjet te parkuar nderkohe qe po levini prapa me automjetin tuaj si duhet te veproni? Cfare thon rregullat?",
        options: [
          "Ne radhe te pare duhet te kontraktoj policine nese eshte shkaktuar demtim ne ndonje nga automjetet e parkuara.",
          "Vetem nese demtimi eshte i madh, atehere une duhet te kontaktoj pronarin e makines.",
          "Une rrezikoj te me terhiqet patenta nese largohem nga vendodhja pa kontaktuar pronarin e makines.",
          "Mjafton qe une te kontaktoj pronarin e makines kur te arrij ne shtepi."
        ],
        correctAnswer: 2,
        image: null,
      },
      {
        id: 8,
        question: "Ti je i detyruar te ndalosh ne erresire per te nderruar gomen e makines. Cili ndricim eshte me i pershtatshmi te ndizet ne makine nderkohe qe je duke nderruar gomen?",
        options: [
          "Vetem sinjalizimi i ndritshem i rrezikut (ndricimi i te gjith treguesve te ndritshem te drejtimit)",
          "Vetem sinjalizimi i ndritshem i treguesit te djathte te drejtimit.",
          "Sinjalizimi i ndritshem i treguesit te djathte te drejtimit dhe dritat e parkimit",
          "Sinjalizimi i ndritshem i rrezikut dhe dritat e parkimit."
        ],
        correctAnswer: 3,
        image: null,
      },{
        id: 9,
        question: "Kur lejohet te perdoresh gomat me thumba?",
        options: [
          "1 tetor - 31 mars",
          "1 tetor - 15 prrill",
          "1 nentor - 31 mars",
          "1 nentor - 30 prrill"
        ],
        correctAnswer: 1,
        image: null,
      },{
        id: 10,
        question: "Ti je i perfshire ne nje aksident trafiku. A je i detyruar te sigurohesh qe te njoftohet policia per rastin?",
        options: [
          "Po, nese automjetet e perfshira nuk mund te largohen nga vendi.",
          "Jo, kurre.",
          "Po, nese ndonje person eshte lenduar dhe lendimi nuk eshte serioz.",
          "Po, une jam gjithmone i detyruar te njoftoj policine"
        ],
        correctAnswer: 0,
        image: null,
      },{
        id: 11,
        question: "Cfare duhet te besh kur ndjehesh i pergjumur?",
        options: [
          "Une rris shpejtesine per te arritur me shpejt ne destinacion.",
          "Rris ngrohjen ne makine per te qendruar zgjuar me lehte.",
          "E ndaloj makinen dhe bej nje pauze per te fjetur pak.",
          "E zvogeloj shpejtesine per te rritur aftesine time reaguese."
        ],
        correctAnswer: 2,
        image: null,
      },
      {
        id: 12,
        question: "Makinat e reja jane te pajisura me sistem me te mire sigurie. A ka ndonje disavantazh kjo?",
        options: [
          "Jo, sistemet e sigurise ne automjete jane vetem pozitive.",
          "Jo, kjo i lejon qe te gjithe shoferet te mund te perqendrohen me shume ne trafik.",
          "Po, mund te behet me e veshtire per te manovruar automjetin.",
          "Po, kjo mund te shkaktoje qe disa shofere te marrin rreziqe me te medha."
        ],
        correctAnswer: 3,
        image: null,
      },
      {
        id: 13,
        question: "Si duhet te silleni kur dikush eshte duke ju parakaluar?",
        options: [
          "Do e drejtoj makinen prane vijes anesore per te lehtesuar parakalimin.",
          "Do e drejtoj makinen prane vijes se mesit sepse tejkalimi eshte i papershtatshem.",
          "Do e rris shpejtesine e automjetit per te penguar tejkalimin."
        ],
        correctAnswer: 0,
        image: null,
      },{
        id: 14,
        question: "Ti vozit nje makine me rimorikio ne kushte dimerore te rruges. Cilat rregulla vlejne sa i perket gomave me thumba ne kombinimin e makines dhe rimorkios?",
        options: [
          "Nese rimorkio ka goma me thumba, duhet edhe makina te kete goma me thumba.",
          "Nese makina ka goma me thumba, duhet edhe rimorkio te kete goma me thumba."
        ],
        correctAnswer: 1,
        image: null,
      },
      {
        id: 15,
        question: "A mund te ndaloni ne autostrade dhe te merrni nje udhetare qe ben autostop?",
        options: [
          "Po, nese e ndez sinjalizimin e shndrritshem te rrezikut.",
          "Jo, eshte e ndaluar te ndaloni ne autostrade.",
          "Po, nese nuk ka trafik nga prapa.",
          "Po, nese shpejtesia maksimale e lejuar ne autostrade eshte 70/h."
        ],
        correctAnswer: 1,
        image: null,
      },{
        id: 16,
        question: "Kur afrohesh ne tunel si ndikohet shikimi yt?",
        options: [
          "Njeriu ka shikim me te mire prapa ne pasqyren anesore.",
          "Distanca e ndalimit behet me e shkurter.",
          "Njeriu ben levizje me te vogla dhe me te qeta ne timon.",
          "Ka nje rrezik me te madh qe te shkaktohet shikimi tunelor."
        ],
        correctAnswer: 3,
        image: null,
      },
      {
        id: 17,
        question: "Cili karburant kontribuon(ndikon) me pak ne efektin sere?",
        options: [
          "Bio-gazi",
          "Dieseli",
          "Gazi natyror",
          "Benzina"
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 18,
        question: "Ti ke konstatuar se amortizatoret e makines jane te konsumuar. Si ndikohet cilesia e kontaktit se gomes me rrugen nga kjo gje?",
        options: [
          "Drejtimi i makines behet me i veshtire.",
          "Distanca e frenimit te makines rritet edhe aftesia per te mbajtur drejtimin ne kthesa keqesohet.",
          "Sistemi i kunder-rreshqites pushon te funxionoje ne siperfaqe jo te rrafsheta te rruges.",
          "Shperndarja e frenimit te makines behet ne menyre te gabuar."
        ],
        correctAnswer: 1,
        image: null,
      },
      {
        id: 19,
        question: "Cfare do te thote kur sistemi i frenimit eshte hidraulik?",
        options: [
          "Qe ka dy qarqe te vecanta te frenimit.",
          "Qe shtypja e ajrit transferon forcen e frenimit.",
          "Qe nje shufer transferon forcen e frenimit.",
          "Qe nje leng frenimi transferon forcen e frenimit."
        ],
        correctAnswer: 3,
        image: null,
      },
      {
        id: 20,
        question: "Ne cilin mjedis te trafikut egziston rrezik i larte qe shoferi te lodhet(pergjumet)?",
        options: [
          "Ne nje rruge te gjere dhe te drejte rurale me trafik te paket.",
          "Ne nje rruge rurale te ngushte me kthesa dhe me trafik te paket.",
          "Ne nje rruge urbane te gjere me trafik te shumte.",
          "Ne rruget e trafikut te qytetit me trafik te paket."
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 21,
        question: "Ne cilen situate ekziston rreziku me i madh per nje aksident fatal me pasoje vdekjen?",
        options: [
          "Kur hyj ne nje autostrade.",
          "Kur hyj ne nje rrethrrotullim.",
          "Kur kthehem ne te djathte ne nje rruge 90-she.",
          "Kur kthehem ne te majte ne nje rruge 90-she."
        ],
        correctAnswer: 3,
        image: null,
      },
      {
        id: 22,
        question: "Ti me koleget tuaj jeni ne rrugen per ne male (bjeshke). Juve ju kane mbetur edhe dy ore udhetim dhe ti ndjehesh i lodhur pas disa oresh  ngasje te makines. Cfare eshte me e mira te besh ne menyre qe pjesa e mbetur e udhetimit te behet ne menyre sa me te sigurte te mundshme?",
        options: [
          "Une ia jap makinen per ngasjen ne vazhdim ndonjerit prej shokeve te mi te pushuar qe kane nje patente shoferi",
          "Hap nje dritare dhe vazhdoj te ngas makinen",
          "Une e ndaloj makinen dhe dale nga makina per njefare kohe per te levizur dhe pastaj vazhdoj ngasjen e makines",
          "Ve nje muzike ne radio dhe vazhdoj te ngas makinen"
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 23,
        question: "Cila menyre e ngasjes se makines mund te quhet ngasje defensive?",
        options: [
          "Kur gjithmone ngasim makinen ngadale per te qetesuar ritmin e trafikut",
          "Kur gjithmone ngasim me shpejtesi te larte per te ndjekur ritmin e trafikut",
          "Kur gjithmon e pershtasim shpejtesine per te qene te pergatitur per vepruar ne situata kritike"
        ],
        correctAnswer: 2,
        image: null,
      },
      {
        id: 24,
        question: "Cila eshte shpejtesia me e madhe e lejuar kur jeni duke rimorkuar(terhequr) me litare rimorkimi nje makine tjeter?",
        options: [
          "20km/h",
          "30km/h",
          "40km/h",
        ],
        correctAnswer: 1,
        image: null,
      },
      {
        id: 25,
        question: "Nese niveli i lengut te ftohjes ne makinen tende eshte i ulet si duhet te veprosh? A duhet ta shtosh me dicka tjeter apo vetem me uje te zakonshem?",
        options: [
          "Jo, vetem me uje.",
          "Po, me K-alkol(alkol karburatori).",
          "Po, me glikol.",
          "Po, T-alkol(alkol teknik)."
        ],
        correctAnswer: 2,
        image: null,
      },
      {
        id: 26,
        question: "Cilat nga sjelljet e meposhtme eshte me e rendesishme per te pasur informacionin e nevojshem ne trafik?",
        options: [
          "Qe une te mbaj shikimin tim te fiksuar shume perpara pergjate rruges.",
          "Qe une gjithmon te vozis me shpejtesi me te ulet sesa shpejtesia e lejuar.",
          "Qe une ta mbaj shikimin tim te levizshem dhe te drejtuar shume perpara pergjate rruges.",
          "Qe une gjithmon te jem gati per te frenuar ne menyre qe une te mund te ndaloj kur te jete e nevojshme."
        ],
        correctAnswer: 2,
        image: null,
      },
      {
        id: 27,
        question: "Ti ke marre nje ilac te ri nga mjeku. Kush eshte pergjegjes per vleresimin nese mund te ngasesh makinen kur je nen ndikimin e ilacit?",
        options: [
          "Farmacisti qe shet ilacin mjekesor.",
          "Shoqeria farmaceutike qe prodhon ilacin.",
          "Doktori qe me shkruan ilacin.",
          "Une vete."
        ],
        correctAnswer: 3,
        image: null,
      },
      {
        id: 28,
        question: "Ti huazon nje makine qe terheq me rrota te pasme ne vend te makines qe terheq me rrota te perparme me te cilen ti je i mesuar te ngasesh. Cili dallim eshte i rendesishem ta njihni kur je duke vozitur ne kushte te nje rruge te rreshqitshme?",
        options: [
          "Nje makine qe terheq me rrota te pasme zakonisht mund te kete ngecje me pjesen e parme te makines.",
          "Nje makine qe terheq me rrota te pasme zakonisht ka aftesi kapese me te mira ne pjerrtesi te kundert.",
          "Nje makine qe terheq me rrota te pasme zakonisht mund te kete ngecje me pjesen e prapme te makines."
        ],
        correctAnswer: 2,
        image: null,
      },
      {
        id: 29,
        question: "Te ka rastisur te jesh ndeshur me nje automjet te parkuar derisa po leviznit prapa me automjetin tend. Cfare thon rregullat?",
        options: [
          "Ne radhe te pare duhet te kontaktoj policine nese eshte shkaktuar ndonje demtim parkimi (ne ndonje nga automjetet e parkuara).",
          "Vetem nese demtimi eshte i madh, atehere une kam nevoje te kontaktoj pronarin e makines.",
          "Une rrezikoj te me terhiqet patenta e shoferit nese largohem nga vendodhja pa kontaktuar pronarin e makines.",
          "Mjafton qe une te kontaktoj pronarin e makines kur te arrij ne shtepi."
        ],
        correctAnswer: 2,
        image: null,
      },
      {
        id: 30,
        question: "Cili eshte dallimi midis rruges se rezervuar per qarkullimin e automjeteve motorrike dhe autostrades?",
        options: [
          "Ne rrugen e rezervuar per automjete motorrike eshte e lejuar te qendrosh.",
          "Ne rrugen e rezervuar per automjete motorrike mund te kete kryqezim ne (te njejtin) nivel.",
          "Ne rrugen e rezervuar per automjete motorrike lejohet te kthehesh ne krahun e kundert te drejtimit.",
          "Ne rrugen e rezervuar per automjete motorrike mund te kete automjete ne drejtim te kundert qe qarkullojne ne te njejten karrexhate (pjesa e rruges e destinuar per automjete)."
        ],
        correctAnswer: 3,
        image: null,
      },
      {
        id: 31,
        question: "Cliat nga keto masa jane masat me te mira nese deshiron te ulesh emitimin(clirimin) e dioksidit te karbonit nga vetura jote?",
        options: [
          "Une vozis me shpejtesine(marshin) me te vogel te mundshme.",
          "Une vozis me shpejtesine(marshin) me te madhe te mundshme.",
          "Une vozis me benzine me oktan te larte.",
          "Une vozis me benzine me oktan te ulet."
        ],
        correctAnswer: 1,
        image: null,
      },
      {
        id: 32,
        question: "Ti je duke vozitur ne nje rruge te drejte rurale dhe ti do kthehesh majtas. Cilit automjet qe qarkullon ne drejtimin e kundert eshte me e veshtire qe ti te vleresosh shpejtesine e vozitjes?",
        options: [
          "Nje autobuzi",
          "Nje traktori",
          "Nje bicikleteje me motorr",
          "Nje makine me shtepi-rimorkio"
        ],
        correctAnswer: 2,
        image: null,
      },
      {
        id: 33,
        question: "Ti je duke vozitur me 70 km/ore ne nje rruge rurale. Rrota ne anen e djathte te makines ka kaluar jashte buzes se asfaltit. Si duhet te veprosh?",
        options: [
          "Une mbaj shpejtesine e njejte dhe drejtoj me kujdes makinen lart ne rruge.",
          "Une frenoj ashper dhe drejtoj me kujdes makinen lart ne rruge.",
          "Une frenoj butesisht dhe kthej me force timonin per tu kthyer shpejt lart ne rruge.",
          "Liroj gazin dhe drejtoj me kujdes makinen lart ne rruge."
        ],
        correctAnswer: 3,
        image: null,
      },
      {
        id: 34,
        question: "Cilat nga keto veti tek nje shofer jane percaktuese ne menyre qe ai apo ajo te shmang aksidentet ne trafik?",
        options: [
          "Vetedije e larte per rreziqet",
          "Njohuri te mira te rregullave",
          "Shikim te mire",
          "Aftesi reagimi te shpejte"
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 35,
        question: "Te ka rastisur te perplasesh pertoke nje shenje rrugore dhe nuk mundesh vete ta ngresh prape. Ti ben ate qe eshte e mundur per te mos lene probleme per trafikun. A duhet te besh edhe ndonje gje me shume?",
        options: [
          "Po, une duhet te kontaktoj policine apo ate qe e ka vene shenjen dhe te joftoj se cfare ka ngjare",
          "Po, une duhet te kontaktoj informacionin e trafikut ne radiostacionin lokal dhe te joftoj se cfare ka ngjare",
          "Jo, une nuk kam nevoje te bej asgje me shume"
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 36,
        question: "Ti je duke vozitur ne nje rruge te drejte rurale dhe ti do te kthehesh majtas. Cilit automjet qe qarkullon ne drejtimin e kundert eshte me e veshtire qe ti vleresosh shpejtesine e vozitjes?",
        options: [
          "Nje autobuzi",
          "Nje traktori",
          "Nje bicikleteje me motorr",
          "Nje makine me shtepi-rimorkio"
        ],
        correctAnswer: 2,
        image: null,
      },
      {
        id: 37,
        question: "Je duke ngare(vozitur) 30km/ore ne kushtet rruge te thate. Ne kete rast distanca e frenimit eshte afersisht 6 metra. Sa e gjate do te behet distanca e frenimit nese ti rrit shpejtesine ne 90km/ore?",
        options: [
          "Afersisht 18 metra",
          "Afersisht 24 metra",
          "Afersisht 36 metra",
          "Afersisht 54 metra"
        ],
        correctAnswer: 3,
        image: null,
      },
      {
        id: 38,
        question: "Si ndikohet vozitja nese njeriu flet ne telefon nderkohe qe eshte duke vozitur makinen?",
        options: [
          "Njeriu ben levizje me te vogla dhe me te qeta ne timon.",
          "Distanca e nevojshme per ndalim behet me e shkurter.",
          "Koha e reagimit shkurtohet.",
          "Njeriu ka shikim me te keqe prapa ne pasqyren anesore."
        ],
        correctAnswer: 3,
        image: null,
      },
      {
        id: 39,
        question: "Ti perplasesh me nje dre qe vdes gjate perplasjes me veturen tuaj. Cfar duhet te besh?",
        options: [
          "E zhvendos drerin ne korsine e emergjences nese dreri eshte ne vend qe perben rrezik per trafikun dhe vozis tutje.",
          "E zhvendos drerin nese dreri eshte ne vend qe perben rrezik per trafikun dhe njoftoj radiostacionin aktual mbi aksidentin,",
          "E shenjoj vendin e aksidentit, e zhvendos drerin nese dreri eshte ne vend qe perbene rrezik per trafikun dhe njoftoj perplasjen ne polici.",
          "E shenjej vendin e aksidentit dhe pastaj e marr drerin me vete nga vendi i aksidentit."
        ],
        correctAnswer: 2,
        image: null,
      },
      {
        id: 40,
        question: "Ti do te nisesh vozitjen nga nje kryqezim ku ti ke qendruar ne vend dhe kushtet rrugore jane shum te rreshqitshme. Si duhet te besh ne menyre qe te nisesh levizjen sa me lehte?",
        options: [
          "Une e filloj vozitjen me shpejtesi(marsh) me te larte se normalisht.",
          "Une e terheq frenin e parkimit dhe e leshoj ate me ngadalesi ne te njejten kohe qe un i jap gazit me shume se normalisht.",
          "Une i jap gaz me shume se normalisht.",
          "Une e ngre nderruesin e shpejtesive(pedalin e nderrimit te marsheve) me shpejt se normalisht."
        ],
        correctAnswer: 1,
        image: null,
      },
      {
        id: 41,
        question: "Per cilat demtime vlen sigurimi i trafikut ne rastin e je perplasjeje? Cilat demtime mbulon ky lloj siguracioni?",
        options: [
          "Demtimet ne te gjitha automjetet pjesmarrese ne aksident.",
          "Vetem demtimet e automjetit tim.",
          "Vetem demtimet e automjetit te pales tjeter."
        ],
        correctAnswer: 2,
        image: null,
      },
      {
        id: 42,
        question: "Nje 20 vjecar ka disa pasagjere te se njejtes moshe. Ne cilen situate eshte rreziku me i madh per aksidente ne trafik?",
        options: [
          "Kur shoferi eshte nje mashkull qe ka femra si pasagjere.",
          "Kur shoferi eshte nje femer qe ka femra si pasagjere.",
          "Kur shoferi, eshte nje femer qe ka meshkuj si pasagjere.",
          "Kur shoferi eshte nje mashkull qe ka meshkuj si pasagjere."
        ],
        correctAnswer: 3,
        image: null,
      },
      {
        id: 43,
        question: "Cili pohim mbi kohen e reagimit eshte i sakte?",
        options: [
          "Ajo behete me e madhe kur shoferi eshte nen ndikimin e alkolit.",
          "Ajo behet me e shkurter ne shpejtesi te uleta.",
          "Ajo behet me e gjate ne kushte rrugore te rreshqiteshme."
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 44,
        question: "Nje person me demtim ne te pare(demtim ne shikim - i verber) qe perdor shkop te bardhe rri prane trotuarit. Ai zgjat shkopin perpara pjerrtas. Per cfare duhet te jesh i pergatitur se personi me shikim te demtuar ka ndermend te beje?",
        options: [
          "Te lus ndonjerin per ndihme",
          "Te kthehet ne drejtimin e kundert dhe te shkoje ne anen tjeter",
          "Te ece permbi rruge",
          "Te qendroje pa levizur dhe te me lejoje mua te kaloje me se pari"
        ],
        correctAnswer: 2,
        image: null,
      },
      {
        id: 45,
        question: "Si mund te zvogelosh harxhimin(konsumin) e karburantit te makines sate?",
        options: [
          "Une e shkyc kondicionimin e ajrit kur ajo eshte e pa nevojshme",
          "Une vozis me shtypje te ulet ne goma",
          "Une e perziej alkol te karburatorit ne benzine gjate stines dimerore"
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 46,
        question: "Cila thenie eshte e sakte ne lidhje me menyren si e mendojne shoferet e moshes se re aftesine e tyre per vozitje?",
        options: [
          "Shumica e shofereve te rinj meshkuj mendojne se ata vozisin me mire se mesatarja e shofereve te veturave.",
          "Shumica e shofereve te reja femra mendojne se ato vozisin me mire se mesatarja e shofereve te veturave.",
          "Te gjithe vozitesit e moshes se re(meshkuj e femra) mendojne se ato vozisin me mire se mesatarja e shofereve te veturave."
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 47,
        question: "Ti do te shkosh me veturen tende per te marre nje shok qe ka nevoje per karroce me rrota per levizje. A ke te drejte te futesh me makine ne kete rruge per ta marre personin ne fjale?",
        options: [
          "Jo, qarkullimi i te gjitha automjeteve rrugore eshte e ndaluar",
          "Po, nese nuk vozis me shpejtesi me te madhe se 30km/ore",
          "Jo, vetem personat qe kane pengesa ne levizje(handikape) eshte e lejuar te vozisi ne kete rruge",
          "Po, meqenese ai banon ne kete adrese"
        ],
        correctAnswer: 3,
        image: null,
      },
      {
        id: 48,
        question: "Cili nga pajisjet vijuese te vetures eshte me i rendesishmi per zvogelimin e rrezikut qe ti te lendohesh me rastin e perplasjes se nje automjeti me veturen tende nga ana e prapme?",
        options: [
          "Jasteku mbrojtes ne perplasje(Airbag)",
          "Frena ABS(sistem frenimi kunder bllokues)",
          "Mbeshtetes i kokes(mbeshtetesi i qafes)",
          "Sistemi kunder rreshqites(kunder shkarjes)"
        ],
        correctAnswer: 2,
        image: null,
      },
      {
        id: 49,
        question: "A ka automjete te gjera se 260cm te cilat jane te lejuara te qerkullojne ne rruge publike?",
        options: [
          "Po, por vetem automjete qe kane leje te posatshme",
          "Po, por vetem automjetet qe jane te shoqeruara me eskorte te policise",
          "Jo",
          "Po, pershembull mjete bujqesore"
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 50,
        question: "Ti afrohesh ne nje kryqezim ku ti duhet te japesh perparesi kalimi. Ne cfare menyre mund tu tregosh trafikanteve te tjere se ke ndermend tu japesh perparesi?",
        options: [
          "Une luaj koken dhe perpiqem te kem kontakt me sy me pjestaret e tjere te trafikut",
          "Une e ul shpejtesine ne kohen e duhur",
          "Une e vendos veturen ne anen e djathte"
        ],
        correctAnswer: 1,
        image: null,
      },
      {
        id: 51,
        question: "Si ndikohet shikimi i shoferit nese ai/ajo eshte ne ndikimin e alkolit?",
        options: [
          "Mprehtesia e shikimit zvogelohet dhe fusha e shikimit zgjerohet",
          "Mprehtesia e shikimit rritet dhe shoferi mund te ndjeje verbim me lehte",
          "Mprehtesia e shikimit zvogelohet dhe fusha e shikimit ngushtohet",
          "Mprehtesia e shikimit rritet dhe fusha e shikimit zvogelohet"
        ],
        correctAnswer: 2,
        image: null,
      },
      {
        id: 52,
        question: "Ti duhet te mbash distancen me automjetin perpara per arsye te shumta. Cila eshte arsyeja me e rendesishmja mjedisore(ambientaliste)?",
        options: [
          "Une mund te shmang ndalime te pa nevojshme per pershpejtime te panevojshme",
          "Partikuj(grimca) nga shtresa e rruges qe ngrihen nga automjeti qe qarkullon para meje nuk arrine te futen brenda ne makinen time",
          "Une mund te vozis me numer me te larte rrotullimesh(te motorrit)",
          "Une shmang futjen e gazrave te keqija ne makinen time"
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 53,
        question: "Ne rast te tejkalimit duhet te behen disa percaktime. Cili percaktim eshte me se shpeshti me i veshtiri per tu bere?",
        options: [
          "Shpejtesia e levizjes se automjetit ne drejtimin e kundert",
          "Gjatesise se distances se tejkalimit",
          "Aftesia e pershpejtimit(nxitimit) te vetures sime",
          "Nese trafikuesi pas meje do te planifikoje te bejne tejkalim njekohesisht"
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 54,
        question: "Si mund te dish se frenat ABS(sistem frenimi kunder bllokues) funxionon si duhet kur ben nje frenim te forte provues?",
        options: [
          "Une e ndjej se pedalja e frenimit eshte krejt e palevizshme dhe shoh qe i del tymi gomave te para",
          "Une e shoh qe llampa kontrolluese ABS vezullon(pulson) me ngjyre te kuqe",
          "Une degjoj nje tingull pulesues dhe ndjej vibrimet(dridhjet) nga pedalja e frenimit"
        ],
        correctAnswer: 2,
        image: null,
      },
      {
        id: 55,
        question: "A mund te shkurtosh kohen e nxehjes se katalizatorit kur do e ndezesh makinen ne dite te ftohte dhe ne kete menyre te zvogelosh lirimin e gazrave te demshem?",
        options: [
          "Po, duke perdorur ngrohes te motorrit",
          "Jo, nuk ka mundesi te shkurtohet koha e nxehjes se katalizatorit",
          "Po, duke rritur numrin e rrotullimeve te motorrit ne 3000 rrotullime per minute disa minuta para se te nisem nga vendi me makine",
          "Po, duke lejuar qe motorri te punoje ne boshllek disa minuta para se te nisem nga vendi me makine"
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 56,
        question: "Vetura ka pesuar avari ne motorr dhe ti detyrohesh te qendrosh ne erresire ne nje rruge qe nuk ka ndricim rruge. Cili ndricim, pervec sinjalizimit te ndritshem te rrezikut dhe drites se pasme, duhet te ndezesh ne veture kur je ndalur?",
        options: [
          "Driten e parkimit",
          "Dritat e gjata(dritat e plota - drita verbuese)",
          "Dritat e shkurtra(jo verbuese)"
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 57,
        question: "Ne cilen situate rreziku per aksident eshte me i madhi per shofere te moshes se re?",
        options: [
          "Kur shoferi ka pasagjere te moshes se re ne makine",
          "Kur shoferi eshte i vetem ne makine",
          "Kur shoferi e ka ndezur radion e makines me ze shume te larte"
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 58,
        question: "Ti deshiron te ushtrosh aftesine tende te manovrosh veturen ne kushte te rruges se rreshqitshme. Ku eshte vendi me i sigurte per ta bere kete gje?",
        options: [
          "Ne rruge ku trafiku nuk eshte i ngarkuar",
          "Ne vendparkime",
          "Ne zona banimi me vila",
          "Ne vende per trajnimin e shofereve"
        ],
        correctAnswer: 3,
        image: null,
      },
      {
        id: 59,
        question: "Ti je duke vozitur me 70 km ne ore ne nje rruge rurale. Rrota ne anen e djathte te makines ka kaluar jasht buzes se asfaltit. Si duhet te veprosh?",
        options: [
          "Une mbaj te njejten shpejtesi dhe drejtoj me kujdes makinen perseri ne rrug.",
          "Une frenoj fort dhe drejtoj makinen me kujdes ne rruge.",
          "Une frenoj butesisht dhe e kthej makinen me force perseri ne rruge",
          "Leshoj gazin dhe e drejtoj makinen me kujdes ne rruge"
        ],
        correctAnswer: 3,
        image: null,
      },
      {
        id: 60,
        question: "Kur je i detyruar te kesh montuar gomat e dimrit ne veturen tende?",
        options: [
          "1 nentor - 31 mars edhe nese nuk mbreterojne kushtet rrugore dimerore",
          "1 dhjetor - 31 mars nese mbreterojne kushtet rrugore dimerore",
          "1 dhjetor - 31 mars edhe nese nuk mbreterojne kushtet rrugore dimerore",
          "1 tetor - 30 prrill nese mbreterojne kushtet rrugore dimerore"
        ],
        correctAnswer: 1,
        image: null,
      },
      {
        id: 61,
        question: "Cili nga keta persona mund te ndikohet me se lehti nga presioni i grupit(shtytja grupore) ne rast te vozitjes se vetures?",
        options: [
          "Ai qe ka vetbesim te dobet",
          "Ai qe ka pervoje te gjate te vozitjes me veture",
          "Ai qe ka vetbesim te mire"
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 62,
        question: "Rruga ne te cilen je duke vozitur ka vetem nje korsi (shirit) qarkullim rrugor per secilin drejtimdhe nuk ka ndonje korsi (shirit) anesor emergjence. A eshte e lejuar te tejkalosh mu perpara nje kurrizi rrugor ku shikimi eshte i mbuluar nga kurrizi i rruges?",
        options: [
          "Jo",
          "Po, nese automjeti te cilin dua ta tejkaloj eshte nje traktor me rimorkio",
          "Po, nese shoferi ne te cilin une dua ta tejkaloj me jep shenje se nuk ka automjete qe qarkullojne nga drejtimi i kundert"
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 63,
        question: "Si mundesh ne menyre me te mire ta zvogelosh konsumin e karburantit?",
        options: [
          "Une mundohem tere kohen te vozit me rrotullime te medha te motorrit",
          "Une leshoj gazin ne kohe te mjaftueshme per tju shmangur frenimit",
          "Une perdor bllokimin e shpejtesis",
          "Une nderroj nje shpejtesi me te vogel ne te gjitha shpatet"
        ],
        correctAnswer: 1,
        image: null,
      },
      {
        id: 64,
        question: "A lejohet qe gjat tejkalimit te hipesh mbi vijen e mesit me ciftin e rrotave te majta ne te njejten kohe kur ke qarkullim trafiku nga krahu i kundert?",
        options: [
          "Jo, as edhe kur trafikanti nga drejtimi i kundert vozit ne korsine(shiritin) anesore te emergjences",
          "Po, nese automjeti ne te cilin do ta tejkaloj vozit pjeserisht ne korsine(shiritin) ne anesore te emergjences",
          "Po, nese automjeti nga drejtimi i kundert vozit pjeserisht ne korsine(shiritin) anesor te emergjences"
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 65,
        question: "Cila alternative jep radhen e drejte te renditjes per udhezimet e trafikut?",
        options: [
          "1. Shenjat e policit 2. Sinjalet e trafikut 3. Shenjat rrugore 4. Rregullat e trafikut",
          "1. Shenjat e policit 2. Shenjat rrugore 3. Rregullat e trafikut 4. Sinjalet e trafikut",
          "1. Shenjat e policit 2. Sinjalet e trafikut 3. Rregullat e trafikut 4. Shenjat rrugore",
          "1. Shenjat e policit 2. Rregullat e trafikut 3. Shenjat rrugore 4. Sinjalet e trafikut"
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 66,
        question: "A e ndikon menyra e vozitjes tende sasine e konsumimit(harxhimit) te gomave?",
        options: [
          "Jo",
          "Po, nese vozish me shpejtesi te madhe harxhohen gomat me pak sesa sikur te vozisja me shpejtesi te vogel",
          "Po, nese vozis me pershpejtime te forta dhe frenime te fortarritet konsumimi(harxhimi) i gomave"
        ],
        correctAnswer: 2,
        image: null,
      },
      {
        id: 67,
        question: "Ti do te transportosh nje objekt te rende ne nje rimorkio te mbuluar ne nje zone me banim te dendur. A duhet te besh sigurimin e ngarkeses(lidhjen) per objektin e ngarkuar?",
        options: [
          "Jo, meqenese une vozis ne zone me banim te dendur",
          "Jo, meqenese objekti eshte i rende atehere ai do te qendroj pa levizur(i fiksuar)",
          "Po, une gjithmon duhet ta siguroj ngarkesen",
          "Jo, meqenese rimorkioja eshte e mbuluar nga siper"
        ],
        correctAnswer: 2,
        image: null,
      },
      {
        id: 68,
        question: "Cili nga shoferet e meposhtem tregon shembuj te nderveprim te sigurte ne trafik?",
        options: [
          "Nje shofer qe gjithmone mban te drejten e tij sipas rregullave",
          "Nje shofer qe shkel kufizimet e shpejtesise per te ndjekur ritmin e trafikut",
          "Nje shofer qe ngadaleson automjetin per te treguar se ai ka detyrim te dhenies se perparesise"
        ],
        correctAnswer: 2,
        image: null,
      },
      {
        id: 69,
        question: "Shume shofere te rinj humben jeten ne trafik gjate neteve te fundjaves gjate stines se veres. Cila eshte arsyeja me rendomte qe ata humbin jeten?",
        options: [
          "Qe ata kane pire alkol",
          "Qe ata humbin jeten ne aksidente gjate tejkalimeve",
          "Qe ata jane te lodhur",
          "Qe ata perplasen me shtaze te egra"
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 70,
        question: "Ne cfare distance e shohim nje kembesor te veshur me reflexe me dritat e gjata",
        options: [
          "150m",
          "200m",
          "450m",
          "600m"
        ],
        correctAnswer: 2,
        image: null,
      },
    ],
  },
  {
    id: 2,
    name: "Testi 2",
    questions: [
      {
        id: 1,
        question: "Nga na vjen rreziku ne kete situate?",
        options: [
          "Nga mjetet para nesh",
          "Nga mjetet qe na vijne perballe",
          "Nga mjetet qe na vijne nga pas",
          "Nga mjetet qe na vijne nga ana e djathte"
        ],
        correctAnswer: 2,
        image: "/assets/images/test-2/pyetje-1.jpeg",
      },
      {
        id: 2,
        question: "Cfare ndalohet pas kesaj tabele?",
        options: [
          "Ndalohet qendrimi ne datat tek te muajit",
          "Ndalohet parkimi ne datat cift te muajit",
          "Ndalohet parkimi ne datat tek te muajit",
          "Ndalohet qendrimi ne datat cift te muajit"
        ],
        correctAnswer: 2,
        image: "/assets/images/test-2/pyetje-2.jpeg",
      },
      {
        id: 3,
        question: "Ne cilen date lejohet parkimi pa pagese pas tabeles?",
        options: [
          "25 gusht ne oren 09.00",
          "19 gusht ne oren 16.00",
          "13 gusht ne oren 18.00",
          "4 gusht ne oren 15.00"
        ],
        correctAnswer: 2,
        image: "/assets/images/test-2/pyetje-3.jpeg",
      },
      {
        id: 4,
        question: "Jeni duke ngare ne nje rruge me nje drejtim dhe shikoni kete shenje rrugore para jush.Cfare nenkupton kjo shenje?",
        options: [
          "Se shpejti une mundet te takoj automjete qe qarkullojne ne drejtim te kundert",
          "Automjetet nga drejtimi i kundert duhet te me japin mua perparesi kalimi",
          "Paralajmerim per trafik qe kryqezohet me ne",
          "Une duhet tu jap perparesi automjeteve nga drejtimi i kundert"
        ],
        correctAnswer: 0,
        image: "/assets/images/test-2/pyetje-4.jpeg",
      },
      {
        id: 5,
        question: "Si duhet te veprojme pas kesaj shenje rrugore?",
        options: [
          "Une duhet te perdor rregullin e gershetimit me trafikun tjeter",
          "Une duhet tu jap perparesi automjeteve nga ana e majte",
          "Une duhet tu jap perparesi automjeteve nga ana e djathte"
        ],
        correctAnswer: 0,
        image: "/assets/images/test-2/pyetje-5.jpeg",
      },
      {
        id: 6,
        question: "Si duhet te veproni pasi te kaloni kete shenje rrugore?",
        options: [
          "Mbaj te njejten shpejtesi dhe e drejtoj shikimin ne rruge me afer vetures se zakonisht",
          "Ul shpejtesine dhe e drejtoj shikimin ne anen e rruges me shpesh se zakonisht",
          "Mbaj te njejten shpejtesi dhe e drejtoj shikimin ne rruge shume me perpara se zakonisht"
        ],
        correctAnswer: 1,
        image: "/assets/images/test-2/pyetje-6.jpeg",
      },
      {
        id: 7,
        question: "Nje shofer dredhon shume rruges kur nget makinen pasi ka pire alkohol.Promiliteti i alkoholit ne gjakun e tij eshte me pak se 0.2 promile.A mundet te denohet ai per ngarje ne gjendje te dehur?",
        options: [
          "Jo",
          "Po,ne te gjitha rrethanat e ketilla",
          "Po,por vetem nese shkakton aksident"
        ],
        correctAnswer: 1,
        image: null,
      },
      {
        id: 8,
        question: "Po afroheni ne nje udhekryq ku nje autokolone ushtarake po ju nderpret rrugen.A keni te drejte te kaloni udhekryqin duke shfrytezuar hapesirat ndermjet autokolones?",
        options: [
          "Po,vetem nese polici ushtarak ne udhekryq me jep shenje kalimi",
          "Po,vetem nese polici rrugor me jep shenje kalimi",
          "Po.por vetem nese kaloj pa e penguar autokolonen",
          "Jo,me duhet te pres qe e gjithe autokolona te kaloj e para"
        ],
        correctAnswer: 3,
        image: null,
      },
      {
        id: 9,
        question: "Vetem 2 nga 10 kembesore mbeten gjalle nese perplasen nga nje veture me 50 km/h.Sa kembesore do mbijetonin nese do perplaseshin nga nje veture me 30km/h?",
        options: [
          "3 nga 10",
          "6 nga 10",
          "9 nga 10",
          "7 nga 10"
        ],
        correctAnswer: 2,
        image: null,
      },
      {
        id: 10,
        question: "Si quhet distanca qe nga momenti qe keni konstatuar rrezikun deri sa te ndaloni plotesisht makinen tuaj?",
        options: [
          "Distanca e ndalimit",
          "Distanca e frenimit",
          "Distanca e reagimit"
        ],
        correctAnswer: 0,
        image: null,
      },
      {
        id: 11,
        question: "Nje shofer ka ne veture shoket e tij te cilet e nxisin qe ai te ngasi me shpejt.Drejtuesi e rrit shpejtesine dhe del aksidentalisht nga rruga.Kush mba pergjegjesi juridike ne kete rast?",
        options: [
          "Pronari i makines",
          "Pasagjeret qe kane patente",
          "Te gjithe qe udhetojne me kete makine",
          "Vetem une"
        ],
        correctAnswer: 3,
        image: null,
      },
      {
        id: 12,
        question: "Po te shesesh makinen tek nje person privat,kush duhet te nenshkruaj fletedeklarimin e nderrimit te pronesise?",
        options: [
          "Vetem bleresi",
          "Te dy, shitesi dhe bleresi",
          "Vetem shitesi"
        ],
        correctAnswer: 1,
        image: null,
      },
      {
        id: 13,
        question: "Sa lejohet te jete gjeresia maksimale e nje automjeti personal kur qarkullon ne nje rruge publike?",
        options: [
          "240 cm",
          "280 cm",
          "260 cm",
          "220 cm"
        ],
        correctAnswer: 2,
        image: null,
      }
    ]
  }
];

export default pyetje
