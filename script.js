"use strict";

const CHRISTMAS_YEAR = 2026;
const ACCESS_KEY = "desembre-junts-2026-obert";

const days = [
  {
    title: "Lo dia que va començar tot",
    text: [
      "Lo 22 d’abril de 2025 és la data que has escrit per entrar aquí. Hi ha dates que apunto perquè no se m’obliden, i després hi ha esta, que me la sé de memòria i que encara ara me fa somriure quan la veig escrita.",
      "He fet este calendari perquè, si algun dia este desembre tens un ratet per a tu, també el pugues tindre per a natros. Obri una casella, posa una cançó si et ve de gust i queda’t aquí lo temps que vulgues. T’estimo molt, amor."
    ]
  },
  {
    title: "Un cabasset de cors",
    photo: "WhatsApp Image 2026-11-30 at 20.23.42 (1).jpeg",
    alt: "Natros dos ben arrimats al costat de la finestra, envoltats de cors rosats.",
    text: [
      "Mira que hi ha cors pintats a la foto, però jo sempre acabo mirant lo mateix trosset. Tu amb lo cap damunt meu i jo amb la mà a la cara, ben tranquil perquè estàs al meu costat.",
      "Si pogués tornar-hi un moment, m’hi quedaria un ratet més. Acostaria un poc lo braç perquè estigues més còmoda i deixaria lo mòbil a un costat. La foto ja la tenim. Ara voldria tornar a sentir com de bé s’està així, sense haver de dir res."
    ]
  },
  {
    title: "Bon dia, amor",
    text: [
      "M’agrada quan mos escrivim només per dir-mos bon dia. M’imagino que encara tens una mica de son, que mires lo mòbil amb un ull mig tancat, i me venen ganes de ser allà per donar-te’l en persona.",
      "Si avui tens pressa, guarda’t esta carta per després. T’espero aquí amb un bes ben llarg i un «com t’ha anat lo dia?» de veritat, d’aquells que et fan vindre ganes d’explicar-ho tot."
    ]
  },
  {
    title: "Lo món cap per avall",
    photo: "WhatsApp Image 2026-11-30 at 20.23.42 (2).jpeg",
    alt: "Un primer pla dels nostres ulls, un cap per amunt i l’altre cap per avall.",
    text: [
      "Entre les teues ulleres, la meua cara cap per avall i l’enquadrament que només mos deixa mig cap a cada un, ja tenim una altra foto que em fa riure només d’obrir-la. La guardaria mil vegades.",
      "Adoro que mos puguem posar així de tontos junts. I si d’aquí molts anys tornem a trobar esta foto, espero que primer mos agafe lo riure i que després provem de fer-la una altra vegada. A vore si llavors hi cabem sencers. Tampoc cal."
    ]
  },
  {
    title: "Te guardo lloc",
    text: [
      "Quan penso en un vespre bonic, moltes vegades és tan senzill com sentir que arribes, fer-te lloc al meu costat i que me contes qualsevol cosa que t’haja passat. M’agrada la cara que fas quan arribes a la millor part i veus que jo encara no sé què passarà.",
      "Si avui necessites un rato de tranquil·litat, te’l guardo. Pots contar-me hasta lo detall més menut o pots arrimar-te i quedar-te tan ampla. A mi ja me fa feliç tindre’t aquí."
    ]
  },
  {
    title: "Dins d’aquell mirall redó",
    photo: "WhatsApp Image 2026-11-30 at 20.23.42.jpeg",
    alt: "Natros abraçats dins del reflex d’un mirall redó.",
    text: [
      "A la foto es veu un munt de paret i, al mig, aquell mirall redó on mos vam fer cabre als dos. Tens lo cap arrimat al meu muscle i les nostres mans juntes, i jo només puc pensar en com de natural em surt buscar-te així.",
      "M’agradaria tindre un àlbum sencer de fotos com esta. De quan passem per davant d’un mirall, mos veiem junts i un dels dos s’atura un segon. Mentre l’altre treu lo mòbil, jo aprofito per abraçar-te un poc més fort."
    ]
  },
  {
    title: "Si avui fa fred",
    text: [
      "Si avui fa fred d’aquell que et deixa les mans gelades, ja saps que te les agafo. Posem una cançó, mos tapem bé i deixem que es faça tard sense anar mirant l’hora.",
      "Los dies que puc fer això amb tu sempre se’m fan curts. Quan ja toca marxar encara allargo la despedida un poc, com si afegint un altre bes pogués guanyar cinc minuts més."
    ]
  },
  {
    title: "Aquelles cares de no poder més",
    photo: "WhatsApp Image 2026-11-30 at 20.23.43.jpeg",
    alt: "Natros dos tapant-mos la boca i fent cara de contindre lo riure.",
    text: [
      "Me fa molta gràcia que estiguem tots dos amb les mans a la boca, com si amb això poguéssim dissimular res. Tu encara aguantes prou bé i jo ja tinc los ulls tan tancats que se’m veu a vindre de lluny.",
      "Hi ha dies que lo que més necessito és riure d’esta manera amb tu, hasta que ja ni sé ben bé per què havíem començat. Després provo de posar cara seriosa, te torno a mirar i sant tornem-hi. Me quedaria ahí tota la tarda."
    ]
  },
  {
    title: "Lo teu nom a la pantalla",
    text: [
      "Quan surt lo teu nom a la pantalla, hi ha un segon que m’encanta. Encara no he llegit res i ja tinc curiositat per saber si serà una foto, un àudio o una d’aquelles coses que només tu em contaries així.",
      "M’agrada que, encara que cadascú estigue fent la seua, de tant en tant mos fem lloc al mig del dia. T’envio esta carta com qui envia un missatge perquè sí. Estava pensant en tu."
    ]
  },
  {
    title: "Allí, al teu costat",
    photo: "WhatsApp Image 2026-11-30 at 20.34.37.jpeg",
    alt: "Natros asseguts entre la gent, amb lo meu braç al voltant teu.",
    text: [
      "Enmig de tota la gent i de totes les cadires, me fa goig vore’t tan a prop meu. Tu amb les mans damunt la bossa i jo amb lo braç per damunt teu, com si de tot lo lloc que hi havia aquell fos exactament on m’havia d’asseure.",
      "Vull estar al teu costat als dies que te fan il·lusió i sentir com me’ls contes quan ja han passat. I si en algun d’estos dies mos fem una foto, segurament d’aquí un temps me tornaré a fixar en lo mateix: que jo era allí i podia arrimar-me a tu."
    ]
  },
  {
    title: "Una carta per als dies llargs",
    text: [
      "Si algun dia arribes cansada i tens lo cap ple, pots quedar-te amb mi un ratet. Si vols parlar, t’escolto. Si tens ganes de deixar lo tema aparcat, me’n vinc a fer una volta amb tu, encara que només sigue per estirar les cames.",
      "T’estimo també quan estàs cansada, quan no trobes les paraules i quan l’únic que et ve de gust és que t’abrace. Te’n guardo una de llarga per quan mos veguem."
    ]
  },
  {
    title: "Per moltes més migdiades",
    photo: "WhatsApp Image 2026-11-30 at 20.34.38 (1).jpeg",
    alt: "Natros estirats amb los ulls tancats, entre un coixí verd i peluixos.",
    text: [
      "Entre lo coixí verd amb lo cor, tots los peluixos i la ganyota que faig jo, la foto ja tindria prou coses per mirar. Però la part que més m’agrada és vore’t amb los ulls tancats i lo cap recolzat damunt meu. Se t’hi veu tan a gust que em venen ganes de parlar més fluix només de mirar-la.",
      "Per moltes més migdiades així, amor. Si se m’adorm lo braç, ja espavilaré. M’estimo més aguantar un rato i que tu pugues dormir cinc minuts més."
    ]
  },
  {
    title: "L’última peça de sushi",
    photo: "Collage de sushi entre amigos.webp",
    alt: "Collage de quatre fotos de natros al restaurant i dels plats de sushi.",
    text: [
      "Jo fent-me l’ullet amb una peça de sushi, tu mirant lo mòbil amb tots los plats al davant, i a baix encara més menjar. Mirant estes fotos m’agafa gana, però també em tornen les ganes de tornar a tindre’t asseguda davant meu amb tota una taula per anar picant.",
      "Per molts més menjars junts, amor. Per allargar la sobretaula, per dir «prova això, que t’agradarà» abans que l’altre tinga temps de triar i per deixar-te l’última peça de la que més t’haja agradat. Si resulta que és també la meua preferida, ja en demanarem una altra ronda."
    ]
  },
  {
    title: "Un passeig amb tu",
    text: [
      "Un d’estos dies voldria anar a fer una volta amb tu sense haver de pensar on acabarem. Podem passar a vore les llums, agafar alguna cosa calenta i anar parlant hasta que ja no sapiguem com hem arribat a l’altre cap del carrer.",
      "Si hi ha un raconet bonic, para’m. Si vas explicant-me alguna cosa, segueix, que t’escolto. Si te geles, posa la mà a la meua butxaca amb la meua. Diuen poc, estes coses, però jo les recordo molt."
    ]
  },
  {
    title: "Al seient del costat",
    photo: "WhatsApp Image 2026-11-30 at 20.34.38.jpeg",
    alt: "Natros asseguts a l’autobús fent lo mateix posat amb la mà a la cara.",
    text: [
      "Dos seients d’autobús, dos cares de fer-mos los interessants i dos mans posades quasi igual. M’encanta que lo trajecte també haja acabat en una foto, i que cada vegada que la miro me fixe abans en la teua cara que en res de lo que hi ha al voltant.",
      "Per molts més viatges amb tu. Vull fer plans, vore coses i arribar cansat a casa amb tu al seient del costat. I si pel camí mos avorrim cinc minuts, ja mos inventarem la manera de fer lo burro una altra vegada."
    ]
  },
  {
    title: "Una cançó a mitges",
    text: [
      "Tria una cançó de la llista i escolta-la un ratet. Si estigués amb tu, et passaria un auricular perquè la poguéssem escoltar los dos. Segurament jo me posaria a taral·lejar abans d’hora.",
      "Un dia vull que fem una llista nova junts, amb totes les que mos fan pensar l’un en l’altra i alguna que només hi sigue perquè mos fa riure. Ja veurem qui acaba posant la mateixa tres vegades seguides."
    ]
  },
  {
    title: "Sota aquella làmpada",
    photo: "WhatsApp Image 2026-11-30 at 20.34.39 (1).jpeg",
    alt: "Tu i jo vestits de fosc sota una làmpada de cristall, amb tu mirant-me de costat.",
    text: [
      "La làmpada és enorme i brilla una barbaritat. Tot i així, quan miro la foto lo que veig primer és com me mires de costat, mentre jo faig lo serio amb los braços creuats. Tens una mirada que em desfà la posada en escena en dos segons.",
      "M’agrada quan mos arreglem i encara acabem fent fotos entre roba, mobles i tot lo que hi haja per l’habitació. Si tinc sort, després de la foto em tornes a mirar així i encara et puc dir en persona lo guapa que estàs."
    ]
  },
  {
    title: "Tinc ganes de vore’t",
    text: [
      "De vegades penso «tinc ganes de vore’t» a mitja tarda, pel simple fet que m’agradaria que fosses aquí. Per poder cridar-te des de l’altra punta de l’habitació perquè vingues a vore una tonteria o per donar-te un bes de passada.",
      "Si avui et dic que tinc ganes de vore’t i pareix que mos hem vist fa dos minuts, és que ja estic pensant en la pròxima vegada que obriràs la porta i et podré abraçar."
    ]
  },
  {
    title: "Aguanta, fem-ne una",
    photo: "WhatsApp Image 2026-11-30 at 20.34.39 (2).jpeg",
    alt: "Selfie al mirall, amb una cortina de fons i jo abraçant-te per darrere.",
    text: [
      "Tu amb lo mòbil a la mà i jo per darrere, amb los braços a la teua cintura i cara de fer lo tonto. M’agrada que estiguéssem tan a prop només perquè sí. La cortina i tot lo que hi ha penjat al costat quasi desapareixen quan miro les nostres mans.",
      "Per més fotos fetes entre un pla i l’altre, un segon abans de tornar a sortir per la porta. I per més abraçades com esta, d’aquelles que comencen perquè mos havíem de col·locar per a la foto i que jo aprofito per allargar."
    ]
  },
  {
    title: "Les coses que m’agraden de tu",
    text: [
      "M’agrada la teua cara quan t’estàs aguantant lo riure i ja saps que t’he vist. També quan estàs concentradíssima amb alguna cosa i m’he d’esperar un segon perquè deixes lo que estàs fent i me mires.",
      "I m’agrada moltíssim quan se t’escapa un somriure perquè m’has vist. Si algun dia em preguntes per què t’estava mirant, moltes vegades és perquè estava esperant just este moment."
    ]
  },
  {
    title: "Un dia sencer en quatre fotos",
    photo: "Collage de Nintendo, One Piece y Barça.webp",
    alt: "Collage amb la zona de Nintendo, una escena de One Piece, natros a l’autobús i un autobús del Barça.",
    text: [
      "Aquí hi ha de tot. Lo recinte de Nintendo vist des de dalt, los personatges de One Piece, l’autobús del Barça i natros dos al bus amb la nostra millor cara de circumstàncies. M’agrada que hages guardat també aquell tros de trajecte entre totes les coses que vam vore.",
      "Vull més dies així, d’acabar amb moltes fotos i amb els peus una mica cansats de tant voltar. Vull que em digues «mira allò!» i que mos hi arrimem a vore què és, encara que mos toque refer mig camí. I de tornada, si t’adorms al meu muscle, prometo quedar-me quiet."
    ]
  },
  {
    title: "Vint-i-dos",
    photo: "WhatsApp Image 2026-11-30 at 20.34.39 (3).jpeg",
    alt: "Jo et faig un bes al front mentre tu fas una foto al mirall.",
    text: [
      "He guardat este bes per al dia 22. Tu aguantes lo mòbil, jo t’agafo ben a prop i et faig un bes al front. Quan miro la foto quasi noto lo moment de tornar a aixecar lo cap i esperar que em mires.",
      "Lo 22 d’abril té lo seu lloc a banda, però em fa gràcia que també tinguem un 22 aquí enmig de Nadal. Tant de bo pogués sortir del calendari i fer-te un altre bes igual mentre lliges això. Quan mos veguem, me’l pots reclamar."
    ]
  },
  {
    title: "Avui trio jo el regal",
    text: [
      "Si pogués embolicar-te un regal fet de temps, et posaria dins una tarda sencera de fer lo que vulgues, una migdiada sense alarma i un parell d’hores abans de despedir-mos per poder tornar a dir «queda’t cinc minuts més».",
      "I com que això del paper de regal i les hores encara no ho tinc dominat, avui comencem pels cinc minuts. Quan mos toque marxar, mos en quedem cinc més. Lo llaç ja el posarem un altre dia."
    ]
  },
  {
    title: "La nit abans de Nadal",
    photo: "WhatsApp Image 2026-11-30 at 20.34.39 (4).jpeg",
    alt: "Natros drets davant d’un mirall amb marc de fusta, ben a prop l’un de l’altra.",
    text: [
      "Aquí sóc jo qui aguanta lo mòbil i tu estàs davant meu, tota guapa, amb lo jersei fosc i lo muscle descobert. Hi ha un fil de llum roja al fons del mirall. Ara que és desembre, la miro i me fa pensar en un vespre de Nadal, quan de fora encara arriben llums i a dins ja s’està bé.",
      "Esta nit, entre tot lo que toque fer, m’agradaria trobar un moment per a natros. Encara que sigue al passadís o abans de tancar la porta. M’arrimo com a la foto, t’agafo i et desitjo bon Nadal a cau d’orella."
    ]
  },
  {
    title: "Bon Nadal, vida meua",
    text: [
      "Bon Nadal, amor. Avui, quan tot vaja una mica de bòlit, espero que pugues seure a gust, menjar-te lo que més t’agrade i riure molt. Si mos podem vore, et penso estrènyer una bona estona.",
      "I quan tothom haja acabat de felicitar-se i el dia ja s’estigue apagant, encara et voldré dir una cosa més. Gràcies per fer-me lloc al teu Nadal. Jo, si puc, vull fer-te’n lloc a tots los meus."
    ]
  },
  {
    title: "Per molts més aniversaris",
    photo: "WhatsApp Image 2026-11-30 at 20.34.39 (5).jpeg",
    alt: "Natros sota lo cartell dels 18 anys, amb globus i una decoració rosa de festa.",
    text: [
      "Lo cartell dels 18, los globus escampats per terra i tu amb la banda posada. Quan miro la foto, m’alegra que en un dia de tanta festa mos quedéssem quiets un segon per poder guardar-mos-el. Ara el puc tornar a vore encara que tot allò de la paret ja estigue despenjat.",
      "Vull fer-te costat en molts més aniversaris, anar canviant lo número dels globus i dir-te «va, fem-mos-en una» abans que s’acabe la festa. Després segur que em torno a quedar mirant la foto amb la mateixa cara de content que faig aquí."
    ]
  },
  {
    title: "Un dia per quedar-mos a casa",
    text: [
      "Amb tu me ve de gust també lo pla de quedar-mos a casa. Triar què mirem, parar-ho a mitges per anar a buscar algo per menjar i tardar una altra mitja hora a tornar a posar-ho perquè ens hem quedat parlant.",
      "Si acabem la pel·lícula, fantàstic. Si te quedes adormida o arriba l’hora de sopar i encara anem per la meitat, ja tindrem l’excusa perfecta per repetir demà."
    ]
  },
  {
    title: "Maquillatge i cara de durs",
    photo: "WhatsApp Image 2026-11-30 at 20.34.39.jpeg",
    alt: "Natros vestits de negre amb la cara pintada, sota una làmpada de cristall.",
    text: [
      "Tu amb lo maquillatge de colors al front i lo nas pintat, jo amb les ratlles a la galta i aquella cara que faig de voler parèixer molt dur. Entrem los dos dins la foto ben convençuts del paper i, si la miro massa estona, encara em venen ganes de riure.",
      "Me fa il·lusió seguir fent estes coses amb tu. Una nit mos pintem la cara, una altra mos inventem un pla sobre la marxa, i quan toca fer la foto mos mirem de reüll a vore qui aguanta més sense riure. Jo no acostumo a durar gaire."
    ]
  },
  {
    title: "Gràcies per tots los ratets",
    text: [
      "Gràcies per tots los ratets que hem tret d’un dia qualsevol. Per quan ja teníem l’hora justa i encara mos hem quedat parlant a la porta. Per quan m’has fet lloc al teu costat amb un gest i m’hi he assegut com si no hi hagués cap altre lloc on volgués estar.",
      "A vegades em costa trobar les paraules a temps. Per això t’ho deixo aquí escrit, perquè quan vulgues ho tornes a llegir. M’ha fet molt feliç compartir totes estes estones amb tu."
    ]
  },
  {
    title: "Demà, abans de les dotze",
    text: [
      "Demà, abans de les dotze, vull pensar un moment en natros dos este any. Segur que me vindran al cap fotos que has vist aquí i un munt de coses que no vam arribar a fotografiar perquè estàvem massa entretinguts vivint-les.",
      "Si mos tenim a prop quan canvie l’any, busca’m amb la mà. I si estem lluny, mira lo mòbil quan passen les dotze. Segur que m’he quedat amb lo missatge escrit, esperant l’hora per enviar-te’l."
    ]
  },
  {
    title: "L’última porta, un altre any amb tu",
    text: [
      "Ja has arribat a l’última, amor. Ara pots tornar a la casella que més t’haja agradat, posar la teua cançó i quedar-te aquí lo rato que vulgues. A mi em costa tancar lo calendari perquè, mentre el feia, podia tornar un moment a cada una d’estes fotos amb tu.",
      "Per a l’any que entra, demano poder compartir-te un munt de tardes més. Vull més sushi, més viatges en bus amb cares absurdes, més migdiades entre peluixos i més besos al front. D’aquí un any, a vore quantes fotos noves tenim i quantes surten tortes de tant riure.",
      "Bon any, vida meua. T’estimo molt. · Aarón"
    ]
  }
];

const tracks = [
  { file: "Arctic Monkeys - I Wanna Be Yours.mp3", title: "I Wanna Be Yours" },
  { file: "Beach Weather - sex, drugs, etc. (Lyrics).mp3", title: "Sex, Drugs, Etc." },
  { file: "Depresión Sonora - Dos Adolescentes y su Primer Amor (1).mp3", title: "Dos Adolescentes y su Primer Amor" },
  { file: "Depresión Sonora - vivo del aire (Visualizer).mp3", title: "Vivo del Aire" },
  { file: "El Cuarteto de Nos - Enamorado tuyo (LetraLyrics).mp3", title: "Enamorado Tuyo" },
  { file: "nadal.mp3", title: "All I Want for Christmas Is You" },
  { file: "Sweet - Cigarettes After Sex.mp3", title: "Sweet" },
  { file: "YASSIR, l0rna - FALLING IN LOVE (Video Oficial).mp3", title: "Falling in Love" }
];

const icons = {
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  previous: '<path d="M7 5v14"/><path d="m18 5-9 7 9 7Z" fill="currentColor"/>',
  next: '<path d="M17 5v14"/><path d="m6 5 9 7-9 7Z" fill="currentColor"/>',
  play: '<path d="m8 5 12 7-12 7Z" fill="currentColor"/>',
  pause: '<path stroke-width="3" d="M9 5v14m6-14v14"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  volume: '<path d="M3 9h4l5-4v14l-5-4H3Zm13 0a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10"/>',
  mute: '<path d="M3 9h4l5-4v14l-5-4H3Zm13 1 4 4m0-4-4 4"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>'
};

function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

const byId = (id) => document.getElementById(id);
const access = byId("access");
const calendar = byId("calendar");
const calendarStatus = byId("calendar-status");
const player = byId("player");
const accessForm = byId("access-form");
const secretDate = byId("secret-date");
const accessError = byId("access-error");
const dialog = byId("surprise");
const surpriseDate = byId("surprise-date");
const surpriseIcon = byId("surprise-icon");
const surpriseTitle = byId("surprise-title");
const surprisePhoto = byId("surprise-photo");
const photo = byId("photo");
const photoError = byId("photo-error");
const surpriseText = byId("surprise-text");
const audio = byId("audio");
const trackTitle = byId("track-title");
const previous = byId("previous");
const play = byId("play");
const next = byId("next");
const progress = byId("progress");
const elapsed = byId("elapsed");
const duration = byId("duration");
const volume = byId("volume");
const volumeIcon = byId("volume-icon");
const playlistToggle = byId("playlist-toggle");
const playlist = byId("playlist");
const trackList = byId("track-list");
const playerMessage = byId("player-message");
const canvas = byId("effects");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll("[data-icon]").forEach((button) => {
  button.innerHTML = icon(button.dataset.icon);
});

function localDays(date = new Date()) {
  const year = date.getFullYear();
  if (year < CHRISTMAS_YEAR || (year === CHRISTMAS_YEAR && date.getMonth() < 11)) {
    return { available: 0, today: 0 };
  }
  if (year > CHRISTMAS_YEAR) return { available: days.length, today: 0 };
  return { available: date.getDate(), today: date.getDate() };
}

function asset(folder, file) {
  return `./${folder}/${encodeURIComponent(file)}`;
}

const dayButtons = days.map((_, index) => {
  const day = index + 1;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "day";
  button.innerHTML = `<span class="day-mark" aria-hidden="true"></span><span class="day-number" aria-hidden="true">${day}</span>`;
  button.addEventListener("click", () => openDay(day, button));
  byId("days").append(button);
  return button;
});

let displayedDate = "";
let lastDayButton;

function refreshCalendar() {
  const { available, today } = localDays();
  const dateState = `${available}/${today}`;
  if (displayedDate === dateState) return;
  displayedDate = dateState;

  dayButtons.forEach((button, index) => {
    const day = index + 1;
    const locked = day > available;
    button.dataset.locked = locked;
    button.setAttribute("aria-label", `${day} de desembre${locked ? ", encara tancat" : ""}`);
    if (day === today) button.setAttribute("aria-current", "date");
    else button.removeAttribute("aria-current");
    button.firstElementChild.innerHTML = locked ? icon("lock") : "✦";
  });

  if (today) calendarStatus.textContent = `Avui és ${today} de desembre.`;
  else if (available) calendarStatus.textContent = "Totes les sorpreses ja són obertes.";
  else calendarStatus.textContent = "La primera sorpresa s’obri l’1 de desembre.";
}

function openDay(day, button) {
  refreshCalendar();
  const { available } = localDays();
  const locked = day > available;
  const entry = days[day - 1];
  lastDayButton = button;
  surpriseDate.textContent = `${day} de desembre`;
  surpriseIcon.textContent = locked ? "✧" : "❦";
  surpriseTitle.textContent = locked ? "Encara no toca, amor" : entry.title;
  photoError.hidden = true;
  surprisePhoto.hidden = locked || !entry.photo;
  if (surprisePhoto.hidden) {
    photo.removeAttribute("src");
    photo.alt = "";
  } else {
    photo.alt = entry.alt;
    photo.src = asset("fotos", entry.photo);
  }

  const paragraphs = locked
    ? [`Esta sorpresa s’obri lo ${day} de desembre. T’he guardat un trosset de natros per a aquell dia. Torna quan toque, amor.`]
    : entry.text;
  surpriseText.replaceChildren(...paragraphs.map((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    return p;
  }));

  setPlaylistOpen(false);
  dialog.showModal();
  dialog.scrollTop = 0;
  if (!locked) celebrate(day);
}

photo.addEventListener("error", () => {
  if (!surprisePhoto.hidden) {
    surprisePhoto.hidden = true;
    photoError.hidden = false;
  }
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

dialog.addEventListener("close", () => {
  stopCelebration();
  photo.removeAttribute("src");
  lastDayButton?.focus();
});

const trackButtons = tracks.map(({ title }, index) => {
  const item = document.createElement("li");
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = title;
  button.addEventListener("click", () => {
    selectTrack(index, true);
    setPlaylistOpen(false);
    playlistToggle.focus();
  });
  item.append(button);
  trackList.append(item);
  return button;
});

let trackIndex = 0;
let playRequest = 0;

function setPlaylistOpen(open) {
  playlist.hidden = !open;
  playlistToggle.setAttribute("aria-expanded", String(open));
}

playlistToggle.addEventListener("click", () => {
  const open = playlist.hidden;
  setPlaylistOpen(open);
  if (open) trackButtons[trackIndex].focus();
});

document.addEventListener("click", (event) => {
  if (!playlist.hidden && !player.contains(event.target)) setPlaylistOpen(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !playlist.hidden) {
    setPlaylistOpen(false);
    playlistToggle.focus();
  }
});

function showPlayerMessage(message = "") {
  playerMessage.textContent = message;
  playerMessage.hidden = !message;
}

function startAudio() {
  showPlayerMessage();
  const request = ++playRequest;
  audio.play().catch((error) => {
    if (request !== playRequest || error.name === "AbortError") return;
    if (error.name === "NotAllowedError") {
      showPlayerMessage("Prem Reproduir per posar la música.");
    } else {
      showPlayerMessage("Esta cançó no s’ha pogut posar. En pots triar una altra.");
    }
  });
}

function selectTrack(index, autoplay) {
  playRequest++;
  trackIndex = (index + tracks.length) % tracks.length;
  const track = tracks[trackIndex];
  trackTitle.textContent = track.title;
  trackButtons.forEach((button, i) => button.setAttribute("aria-current", String(i === trackIndex)));
  showPlayerMessage();
  audio.preload = "metadata";
  audio.src = asset("songs", track.file);
  updateTimeline();
  if (autoplay) startAudio();
}

previous.addEventListener("click", () => selectTrack(trackIndex - 1, true));
next.addEventListener("click", () => selectTrack(trackIndex + 1, true));
audio.addEventListener("ended", () => selectTrack(trackIndex + 1, true));

play.addEventListener("click", () => {
  if (audio.paused || audio.ended) startAudio();
  else {
    playRequest++;
    audio.pause();
  }
});

function updatePlayButton() {
  const playing = !audio.paused && !audio.ended;
  const label = playing ? "Posar en pausa" : "Reproduir";
  play.innerHTML = icon(playing ? "pause" : "play");
  play.setAttribute("aria-label", label);
  play.title = label;
}

function timeLabel(seconds) {
  const whole = Math.floor(seconds || 0);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

function updateTimeline() {
  const known = Number.isFinite(audio.duration) && audio.duration > 0;
  progress.disabled = !known;
  progress.max = known ? audio.duration : 1;
  progress.value = known ? audio.currentTime : 0;
  elapsed.textContent = timeLabel(known ? audio.currentTime : 0);
  duration.textContent = timeLabel(known ? audio.duration : 0);
  progress.setAttribute("aria-valuetext", `${elapsed.textContent} de ${duration.textContent}`);
}

progress.addEventListener("input", () => {
  if (!progress.disabled) audio.currentTime = Number(progress.value);
  updateTimeline();
});

function updateVolume() {
  const level = Number(volume.value);
  audio.volume = level;
  volumeIcon.innerHTML = icon(level > 0 ? "volume" : "mute");
  volume.setAttribute("aria-valuetext", `${Math.round(level * 100)} %`);
}

volume.addEventListener("input", updateVolume);
updateVolume();
["play", "pause", "ended", "emptied"].forEach((event) => audio.addEventListener(event, updatePlayButton));
["timeupdate", "loadedmetadata", "durationchange", "emptied"].forEach((event) => {
  audio.addEventListener(event, updateTimeline);
});
audio.addEventListener("error", () => {
  if (!player.hidden) showPlayerMessage("Esta cançó no s’ha pogut carregar. En pots triar una altra.");
});

function revealCalendar(fromForm) {
  refreshCalendar();
  calendar.hidden = false;
  player.hidden = false;
  document.documentElement.style.setProperty("--player-height", `${player.offsetHeight}px`);

  if (fromForm && !reducedMotion.matches) {
    access.inert = true;
    access.classList.add("leaving");
    access.addEventListener("animationend", () => { access.hidden = true; }, { once: true });
  } else {
    access.hidden = true;
  }

  selectTrack(0, fromForm);
  if (fromForm) byId("calendar-title").focus();
}

accessForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!/^(?:22042025|22\/04\/2025|22-04-2025)$/.test(secretDate.value.trim())) {
    secretDate.setAttribute("aria-invalid", "true");
    accessError.textContent = "Ai, amor, esta no és. Pensa en aquell dia d’abril i torna-ho a provar.";
    secretDate.focus();
    return;
  }

  try {
    localStorage.setItem(ACCESS_KEY, "sí");
  } catch {
    // Encara es pot obrir si lo navegador no deixa guardar l’accés.
  }
  revealCalendar(true);
});

secretDate.addEventListener("input", () => {
  secretDate.removeAttribute("aria-invalid");
  accessError.textContent = "";
});

if (typeof ResizeObserver === "function") {
  new ResizeObserver(() => {
    if (!player.hidden) {
      document.documentElement.style.setProperty("--player-height", `${player.offsetHeight}px`);
    }
  }).observe(player);
}

window.addEventListener("focus", refreshCalendar);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) refreshCalendar();
});
window.setInterval(refreshCalendar, 15_000);

const effects = [
  { shape: "❄", motion: "snow", count: 44 },
  { shape: "✧", motion: "sparkle", count: 35 },
  { shape: "", motion: "confetti", count: 68 },
  { shape: "✦", motion: "comet", count: 21 },
  { shape: "✿", motion: "ribbon", count: 36 },
  { shape: "♥", motion: "heart", count: 33 },
  { shape: "✺", motion: "firework", count: 47 }
];
const palettes = [
  ["#ffffff", "#d9efff", "#9bc5e4", "#86adca"],
  ["#fff7bb", "#ffcf74", "#b57a36", "#e7a94f"],
  ["#dc7689", "#a42d52", "#47856e", "#d3a656"],
  ["#ffe1ac", "#ef859c", "#e87d61", "#f7ba6c"],
  ["#b5dfcd", "#53896e", "#90c3a9", "#edbc74"]
];

let effectFrame = 0;
let lastEffect = -1;
const timesOpened = days.map(() => 0);

function stopCelebration() {
  cancelAnimationFrame(effectFrame);
  canvas.width = canvas.width;
}

function celebrate(day) {
  stopCelebration();
  if (reducedMotion.matches) return;
  const context = canvas.getContext("2d");
  if (!context) return;

  const opening = timesOpened[day - 1]++;
  let effectIndex = (day - 1 + opening) % effects.length;
  if (effectIndex === lastEffect) effectIndex = (effectIndex + 1) % effects.length;
  lastEffect = effectIndex;
  const { motion, count, shape } = effects[effectIndex];
  const colors = palettes[(Math.floor((day - 1) / effects.length) + effectIndex + opening) % palettes.length];
  const width = window.innerWidth;
  const height = window.innerHeight;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  context.scale(ratio, ratio);

  const particles = Array.from({ length: count }, (_, index) => {
    const angle = Math.random() * Math.PI * 2;
    const power = .07 + Math.random() * .22;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      size: 6 + Math.random() * 17,
      color: colors[index % colors.length],
      delay: Math.random() * (motion === "sparkle" ? 675 : 450),
      phase: angle,
      vx: Math.cos(angle) * power,
      vy: Math.sin(angle) * power
    };
  });

  const start = performance.now();

  function frame(now) {
    const time = now - start;
    context.clearRect(0, 0, width, height);

    for (const particle of particles) {
      const age = time - particle.delay;
      if (age < 0 || age > 1300) continue;
      const { phase, color, size, vx, vy } = particle;
      let { x, y } = particle;
      let rotation = phase / 3;
      let alpha = Math.min(1, age / 160, (1300 - age) / 420);

      switch (motion) {
        case "snow":
          x += Math.sin(age / 185 + phase) * 25;
          y = y * .72 - 40 + age * (.08 + size / 160);
          rotation += age / 650;
          break;
        case "sparkle":
          alpha *= .22 + .78 * Math.abs(Math.sin(age / 135 + phase));
          rotation += age / 1200;
          break;
        case "confetti":
          x = width / 2 + vx * age * 1.65;
          y = height * .37 - Math.abs(vy) * age + age * age * .00029;
          rotation += age / 125;
          break;
        case "comet":
          x = x * .87 + age * .38 - 65;
          y = y * .66 + age * .2 - 75;
          rotation = .48;
          break;
        case "ribbon":
          x = width / 2 + vx * age * 1.4;
          y = height * .48 + vy * age + Math.sin(age / 135 + phase) * 32;
          rotation += age / 180;
          break;
        case "heart":
          x += Math.sin(age / 220 + phase) * 34;
          y = height * .82 + y / 4 - age * (.1 + size / 180);
          rotation = Math.sin(phase + age / 320) * .28;
          break;
        case "firework":
          x = (phase < Math.PI ? width * .33 : width * .67) + vx * age * .86;
          y = height * (.27 + .15 * Math.cos(phase)) + vy * age + age * age * .00011;
          rotation += age / 420;
          break;
      }

      context.save();
      context.translate(x, y);
      context.rotate(rotation);
      context.globalAlpha = alpha;
      context.fillStyle = color;
      if (motion === "comet") {
        const trail = context.createLinearGradient(-size * 5, 0, 0, 0);
        trail.addColorStop(0, "transparent");
        trail.addColorStop(1, color);
        context.fillStyle = trail;
        context.fillRect(-size * 5, -1, size * 5, 2);
        context.fillStyle = color;
      }
      if (shape) {
        context.font = `${size}px Georgia, serif`;
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText(shape, 0, 0);
      } else {
        context.fillRect(-size / 3, -size / 6, size / 1.5, size / 3);
      }
      context.restore();
    }

    if (time < 2000) effectFrame = requestAnimationFrame(frame);
    else context.clearRect(0, 0, width, height);
  }

  effectFrame = requestAnimationFrame(frame);
}

let savedAccess = false;
try {
  savedAccess = localStorage.getItem(ACCESS_KEY) === "sí";
} catch {
  // La data es pot tornar a posar en esta visita.
}
if (savedAccess) revealCalendar(false);
