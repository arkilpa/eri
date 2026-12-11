"use strict";

const CHRISTMAS_YEAR = 2026;
const ACCESS_KEY = "desembre-junts-2026-obert";
const EARLY_DAY = 3;
const EARLY_ACCESS_KEY = "desembre-junts-2026-dia-3-anticipat";
const localPreview = (location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname))
  && new URLSearchParams(location.search).get("preview") === "1";

const days = [
  {
    title: "Per tu, Erika",
    text: [
      "Amor, aquest calendari va dedicat a tots els moments bonics que hem passat junts i a tots els que encara ens queden per passar. No hi ha paraules per explicar tot el bé que m’has fet durant aquest any i mig que portem de novios. T’ho estaré agraït tota la meva vida, encara que a vegades només em surti dir-te «t’estimo» i abraçar-te molt fort.",
      "Espero que disfrutes molt els 18 i que segueixquis sent igual d’única, especial i perfecta com ets sempre, amor meu. Tenia ganes de fer-te algo que poguessis obrir cada dia i que, ni que sigui un ratet, et fes sentir tot el que jo sento per tu. T’estimo moltíssim, Erika."
    ]
  },
  {
    title: "La nostra primera vegada al zoo",
    photo: "WhatsApp Image 2026-11-30 at 20.23.42 (1).jpeg",
    alt: "Natros dos ben arrimats al costat de la finestra, envoltats de cors rosats.",
    text: [
      "Encara me’n recordo del dia que vam anar amb tren a Barcelona, els dos juntets amb mon pare i mons germans. Era la meva primera vegada en un zoo i va ser amb tu. M’ho vaig passar súper bé veent tots els animalets, i sobretot fent lo tonto amb tu cada dos per tres. «Este ets tu», «no, mira aquell, que encara se pareix més a tu». Així ens podíem passar tot lo dia.",
      "Quan miro esta foto del tren em tornen les ganes de fer un altre dia així amb tu. Lo millor és que abans d’arribar ja ens ho estàvem passant bé. A la pròxima et deixo triar quin animalet soc jo, però jo trio el teu."
    ]
  },
  {
    title: "Tots els nostres divendres",
    text: [
      "Amor, també et volia agrair la teva companyia de cada dia. Los ratets que estem juntets jugant al Genshin o a l’Aniimo, rient per qualsevol cosa i a vegades enfadant-mos pel joc com si ens hi anés la vida. Al cap d’un rato ja tornem a fer lo tonto o volem fer una altra partida, i això sempre em fa gràcia.",
      "I tots els divendres que et quedes a dormir, que són de les coses que més ganes tinc que arribin. Ara que fa fred, podem estar els dos tapadets mirant pel·lis, súper juntets i abraçadets. Si al final sempre t'acabes adormint pero es una altra rao per a tornarla a vere i estar los dos juntets , este nadal hem de aprofitar per mirar diferents pelis.",
      "Ja que estem a part de vere percy este finde podriem veure alguna peli, aqui et deixo algunes sugerencies (PD : Tinc moltes ganes de anar a barcelona en tu)\n!"
    ]
  },
  {
    title: "Qui va fer esta foto?",
    photo: "WhatsApp Image 2026-11-30 at 20.23.42 (2).jpeg",
    alt: "Un primer pla dels nostres ulls, un cap per amunt i l’altre cap per avall.",
    text: [
      "Amor, encara me’n recordo d’esta foto. Si no va ser la primera, va ser de les primeres que mos vam fer junts. Estàvem los dos mirant cap avall a classe, si no m’equivoco, i ens la vam fer amb lo teu mòbil. M’agrada molt.",
      "També em recorda molt la playlist de Spotify que em vas fer. M’encanta escoltar totes les cançons boniques que hi vas posar pensant en mi. T’estimo moltíssim, bebè."
    ]
  },
  {
    title: "Vine, que et faig lloc",
    text: [
      "Quan estic estirat i vens a seure al meu costat, sempre tinc ganes que t’arrimis un poc més. I si ja estàs al costat meu, em surt abraçar-te igualment. Em dóna molta pau tindre’t així de prop, amor.",
      "Si avui tens un dia d’aquells que només tens ganes de quedar-te al sofà, jo m’hi apunto. Agafem una manta i alguna cosa per picar. Ja que estarem tan juntets, fem que coste una mica més aixecar-mos."
    ]
  },
  {
    title: "Una abraçada al mirall",
    photo: "WhatsApp Image 2026-11-30 at 20.23.42.jpeg",
    alt: "Natros abraçats dins del reflex d’un mirall redó.",
    text: [
      "Esta foto també va ser de les primeres que mos vam fer. Anàvem los dos matching i estàvem súper guapos. Cada vegada que penso en tu, penso: «Vaya sort he tingut de trobar una persona tan guapa, especial i única com tu».",
      "Espero estar sempre en tu i que mos puguem fer fotos com estes tota la vida. I ens hem de comprar més coses per anar matching, jeje. Te amo, amor."
    ]
  },
  {
    title: "La llum que més brilla",
    photo: "dia-07-llums.webp",
    alt: "Erika sota un sostre cobert de llums de Nadal daurades.",
    text: [
      "Aquí tenia una altra foto, però en esta que t’has fet avui enamores moltíssim. Brilles més que totes les llums que tens al darrere. Ja sé que t’ho he dit moltes vegades, però ja saps que ets la llum que més brilla, la que il·lumina els meus dies més foscos.",
      "Quan no tinc ganes de fer res ni d’estar en ningú, allí estàs tu, sempre al meu costat. T’ho estaré agraït tota la vida. T’estimo moltíssim, amor meu."
    ]
  },
   {
    title: "La primera foto junts",
    photo: "WhatsApp Image 2026-11-30 at 20.23.43.jpeg",
    alt: "Natros dos tapant-mos la boca i fent cara de contindre lo riure.",
    text: [
      "Esta foto m’agrada molt perquè diria que va ser la primera que mos vam fer. Encara me’n recordo que va ser a classe de Marisa. Estàvem mirant coses del llibre i, si no m’equivoco, jo estava allí davant passant les diapositives d’un PDF. Tu vas vindre a fer una foto a la pantalla o algo així, i al final mos vam fer esta foto junts.",
      "I ja que hi som, et vull tornar a donar les gràcies per tots los dies que vam passar junts, tant a primer de mitjà com a segon. M’ho vaig passar molt bé a classe en tu, amor meu. Vam treballar moltíssim i, entre una cosa i l’altra, també vam riure un munt. M’alegro molt d’haver coincidit en tu en esta vida, amor. T’estimo moltíssim."
    ]
  },
  {
    title: "Quan m’apareix el teu nom",
       text: [
      "Realment no sabia ben bé com dir-t’ho, amor. Al principi, quan mos vam començar a parlar, estava súper pendent del mòbil. Cada vegada que em sortia una notificació, mirava si eres tu per contestar-te ràpid. No sé, en part ja m’agradaves una mica, o dit d’una altra manera, m’interessaves. I com més parlàvem, més ganes tenia de seguir parlant en tu, de jugar, de quedar i d’anar a classe junts a riure i a fer faena.",
      "També vaig estar molt content el primer dia que vam quedar per anar al Bonicci. Ara ja no hi vols ni anar :( Que sàpigues que m’ho vaig passar molt bé i me’n recordaré sempre, bebesita. Vull seguir menjant en tu sempre, provar tots los menjars i, ja que hi som, viatjar a tots los llocs del món en tu. T’estimo moltíssim, bebè. Espero poder ser sempre gordito en tu."
    ]
  },
  {
    title: "Lo dia de la nostra graduació",
    photo: "WhatsApp Image 2026-11-30 at 20.34.37.jpeg",
    alt: "Natros a la graduació.",
       text: [
      "I com oblidar lo dia de la graduació, que anaves preciosa en lo vestidet marró, i jo en la teua camisa JASDHASJKDH. Me’n recordaré sempre de la nostra graduació junts.",
      "Després vam anar a sopar al parc, on feien allò de les hamburgueses, i vam acabar dormint juntets. M’ho vaig passar súper bé aquell dia. T’estimo molt, amor meu."
    ]
  },
  {
    title: "Quan tinguis un mal dia",
    text: [
      "Ja saps que sempre que hagis tingut un dia de merda, vine. Si tens ganes de desfogar-te, conta-m’ho tot, encara que comencis per una cosa i acabis parlant-me de una altra completament diferent o acabem rient. I si no vols parlar del tema simplement et ve de gust fer qualsevol altra cosa, també estic per tu",
      "Com si només necessites que t’abraci, ja està, amor. Et faig una abraçada de les llargues i mos quedem els dos junts trankilets igual que fas tu sempre que sapigues que hem tens per a tot i t'escoltare aunque sigui la mateixa cosa 1000 veguades. M’agrada poder estar amb tu també estos dies igual que tu estas per mi, t'estimo eri <3."
    ]
  },
  {
    title: "Per més migdiades juntets",
    photo: "WhatsApp Image 2026-11-30 at 20.34.38 (1).jpeg",
    alt: "Natros estirats amb los ulls tancats, entre un coixí verd i peluixos.",
    text: [
      "Esta foto amb lo coixí verd i tots los peluixos em fa molta gràcia. Tu tens los ulls tancats, súper tranquil·la, i jo, no sé per què, vaig pensar que traure la llengua era bona idea. Encara així és una de les que més m’agrada de vore.",
      "M’encanta quan t’adorms així al meu costat. Si se m’adorm lo braç, jo aguanto un ratet més, que em sap mal moure’m i despertar-te. I si em quedo adormit jo també, encara millor, amor."
    ]
  },
  {
    title: "Quan tornem a fer sushi?",
    photo: "Collage de sushi entre amigos.webp",
    alt: "Collage de quatre fotos de natros al restaurant i dels plats de sushi.",
    text: [
      "Mira que hi havia sushi damunt la taula i jo fent lo tonto amb una peça davant de l’ull. Tu amb lo mòbil i els plats al davant, i encara vam tindre temps de fer fotos a tot. Només de vore el collage ja em torna a entrar gana.",
      "Tinc ganes de tornar a anar a menjar sushi amb tu, amor. Demanem uns quants plats i fem allò de «prova este, que està boníssim» fins que ja no podem més. Si l’última peça és la teva preferida, te la deixo. Si també és la meva, demanem més i ja està."
    ]
  },
  {
    title: "Fem una volteta?",
    text: [
      "Un dia d’estos vull que anéssim a vore les llums i a fer una volteta sense pressa. Comprem algo calent pel camí i m’expliques lo que vulguis. Ja mos pensarem on anar mentre caminem.",
      "Si fa molt de fred, em dones la mà i la posem dins la butxaca de la jaqueta. I quan et digui «va, una foto», fes-me una mica de cas, que després m’agrada vore-les quan estic a casa."
    ]
  },
  {
    title: "Jo m’assec al teu costat",
    photo: "WhatsApp Image 2026-11-30 at 20.34.38.jpeg",
    alt: "Natros asseguts a l’autobús fent lo mateix posat amb la mà a la cara.",
    text: [
      "A la foto del bus fem la mateixa cara amb la mà al mateix lloc. No sé quin dels dos va copiar a l’altre, però mos ho vam prendre molt en sèrio. Em fa gràcia que entre totes les fotos també mos quedés esta.",
      "Vull més viatges amb tu, amor. D’estos que t’asseus al meu costat i abans que arranque el bus ja estem fent tonteries. I si de tornada t’entra son, t’arrimes i et quedes com vulguis. Jo ja sé estar quiet quan és per tu."
    ]
  },
  {
    title: "Una cançó per als dos",
    text: [
      "Si estigués amb tu ara et passaria un auricular i et diria «escolta esta». Segur que encara no hauríem arribat al tros que et volia ensenyar i jo ja l’estaria cantant fluixet o t’hauria tornat a tocar lo braç per dir-te «ara, ara».",
      "Un dia hem de fer una llista dels dos. Cadascú hi posa les que li agraden, i si jo poso la mateixa massa vegades, em pots prendre el mòbil. Després et toca a tu posar-ne una i a mi fer veure que no me la sé."
    ]
  },
  {
    title: "Com me mires aquí",
    photo: "WhatsApp Image 2026-11-30 at 20.34.39 (1).jpeg",
    alt: "Tu i jo vestits de fosc sota una làmpada de cristall, amb tu mirant-me de costat.",
    text: [
      "Jo amb los braços creuats fent-me el serio, la làmpada brillant per tot arreu i tu mirant-me de costat. No sé què devia fer jo per a que em miressis així, però m’encanta esta foto. I que guapa estàs, amor, de veritat.",
      "Quan mos arreglem i et veig preparada, sempre tinc ganes de dir-t’ho un altre cop. Si algun dia et dic «espera, que vull una foto», segurament és perquè t’acabo de vore i penso que me’n vull recordar."
    ]
  },
  {
    title: "Ja tinc ganes de tornar-te a vore",
    text: [
      "A vegades mos acabem de despedir i quan arribo a casa ja tinc ganes de vore’t un altre cop. Em passa sobretot quan havia pensat en fer-te un altre bes i ja havíem tancat la porta.",
      "Què hi farem, amor. Si et dic que et trobo a faltar encara que mos haguem vist fa res, és veritat. Quan mos tornéssim a vore, vine directa a abraçar-me. Ja m’encarrego jo del bes que faltava."
    ]
  },
  {
    title: "Vine, fem-mos-en una",
    photo: "WhatsApp Image 2026-11-30 at 20.34.39 (2).jpeg",
    alt: "Selfie al mirall, amb una cortina de fons i jo abraçant-te per darrere.",
    text: [
      "En esta foto del mirall tu fas cara normal i jo, per variar, estic fent lo tonto darrere teu. Però si mires les mans, em tens ben enganxat a la teva cintura. Lo de la ganyota ja ho sé fer sol. Lo d’abraçar-te així només ho vull fer amb tu.",
      "Si algun dia em dius «va, que només és una foto», deixa’m apretar-te un poquet més abans de marxar. La foto dura un segon i jo amb l’abraçada sempre en voldria algun més."
    ]
  },
  {
    title: "Coses teues que em fan tontet",
    text: [
      "M’encanta la cara que fas quan aguantes lo riure i saps perfectament que t’he pillat. També quan estàs concentradíssima amb algo i t’he de dir «amor» dos vegades perquè em miris. Quan finalment em mires, a vegades ni recordo què et volia dir.",
      "I quan et surt lo somriure només de vore’m, ja m’has guanyat. Si em preguntes «què mires?» segurament serà això. Deixa’m mirar-te un poquet més i després ja et contesto."
    ]
  },
  {
    title: "Nintendo, One Piece i tu",
    photo: "Collage de Nintendo, One Piece y Barça.webp",
    alt: "Collage amb la zona de Nintendo, una escena de One Piece, natros a l’autobús i un autobús del Barça.",
    text: [
      "M’encanta tot lo que hi hem acabat posant aquí. Nintendo, los de One Piece, el bus del Barça i natros fent aquella cara al bus de veritat. Quan miro el collage em vénen ganes de tornar a fer una sortideta així amb tu i aturar-mos cada dos minuts a mirar algo.",
      "Tinc moltes ganes de fer més plans d’estos, de tornar amb los peus cansats i tantes fotos que no sapiguéssim quina triar. I si em dius «mira allò!» quan ja estàvem anant cap a l’altra banda, ja hi tornem. Jo em quedo tan content si puc anar-hi amb tu."
    ]
  },
  {
    title: "Un altre 22 amb tu",
    photo: "WhatsApp Image 2026-11-30 at 20.34.39 (3).jpeg",
    alt: "Jo et faig un bes al front mentre tu fas una foto al mirall.",
    text: [
      "Per al dia 22 et volia guardar esta foto. Tu fent-la al mirall i jo fent-te un beset al front. Em fa gràcia que hi hagi un altre 22 al calendari per dir-te que et vull igual o més que aquell 22 d’abril.",
      "Si estiguessis aquí te’n faria un altre ara mateix, i segur que després en vindria algun més. Si estàs llegint això sola, quan em vegis vine a cobrar-los. T’estimo molt, amormeu."
    ]
  },
  {
    title: "El regal que et faria ara",
    text: [
      "Si et pogués regalar lo que em donés la gana, et regalaria un dia sencer per natros dos. Dormim fins tard, mirem algo tapadets, sortim si mos ve de gust. I quan arribe l’hora de despedir-mos, encara tenim temps per quedar-mos una mica més.",
      "Jo amb un dia així ja soc molt feliç, amor. Em fa molta gràcia que, encara que ens hàgim passat tota la tarda junts, al final sempre em surt lo «va, queda’t cinc minutets més»."
    ]
  },
  {
    title: "Esta nit et vull abraçar",
    photo: "WhatsApp Image 2026-11-30 at 20.34.39 (4).jpeg",
    alt: "Natros drets davant d’un mirall amb marc de fusta, ben a prop l’un de l’altra.",
    text: [
      "En esta foto jo aguanto lo mòbil i tu estàs davant meu amb lo jersei negre i aquella llum roja darrere. Me’n recordo que em feia molta il·lusió tindre una foto així amb tu. Encara em fa somriure cada vegada que la veig.",
      "Esta nit, quan tinguis un ratet entre tot lo de Nadal, pensa que tinc moltes ganes d’abraçar-te així de prop. Si mos veiem, t’agafo ben fort i et dic bon Nadal a l’orella. I després et faig un bes, que també toca."
    ]
  },
  {
    title: "Bon Nadal, Erika",
    text: [
      "Bon Nadal, amor meu. Espero que avui disfrutes molt, mengis lo que més t’agradi i riguis un munt. I si et veig, prepara’t, perquè et penso fer una abraçada d’aquelles que duren fins que un dels dos se’n cansa. Ja t’aviso que jo tardo.",
      "Em fa moltíssima il·lusió passar un altre Nadal amb tu. Gràcies per fer-m’hi lloc i per tots los moments junts que encara estem fent, fins i tot en dies que van plens de coses. T’estimo moltíssim, guapa."
    ]
  },
  {
    title: "Los teus 18",
    photo: "WhatsApp Image 2026-11-30 at 20.34.39 (5).jpeg",
    alt: "Natros sota lo cartell dels 18 anys, amb globus i una decoració rosa de festa.",
    text: [
      "M’agrada un munt mirar esta foto i vore’t amb la banda, los globus i el 18 darrere. Em feia il·lusió fer-mos una foto juntets en un dia tan teu, i ara em fa molta il·lusió tindre-la cada vegada que torno a mirar aquell dia.",
      "Espero de veritat que disfrutes molt els 18, amor. I jo espero estar al teu costat als 19 i als que vinguin després, molestant-te un poc perquè mos féssim una foto abans que s’acabi la festa. Després te l’ensenyo i em fas repetir-la perquè he sortit fent una cara rara."
    ]
  },
  {
    title: "Quedem a casa?",
    text: [
      "Avui voto per quedar-mos a casa. Triem una pel·li, agafem lo que tinguéssim de menjar i mos tapem. Si tardem mitja hora en triar perquè anem parlant, tampoc passa res. Per mi ja compta com a bon pla des de que arribes.",
      "I si a mitja pel·li et quedes adormida damunt meu, jo baixo el volum i ja la continuarem demà. Tinc la millor part aquí igualment, que ets tu, tota tapadeta i abraçadeta amb mi."
    ]
  },
  {
    title: "Qui fa més cara de dur?",
    photo: "WhatsApp Image 2026-11-30 at 20.34.39.jpeg",
    alt: "Natros vestits de negre amb la cara pintada, sota una làmpada de cristall.",
    text: [
      "Aquí tu tens lo nas pintat i els colors al front, i jo aquelles ratlles a la galta i una cara de dur que no enganyo a ningú. Només de pensar en qui dels dos devia començar a riure primer ja em fa gràcia.",
      "Vull fer més fotos així amb tu, amor. Fem un altre pla d’estos que mos acabem pintant la cara, i a la foto provem d’aguantar una mica més. Si em mires de reüll abans que dispari el mòbil, segurament perdo jo una altra vegada."
    ]
  },
  {
    title: "Gràcies per tots los ratets junts",
    text: [
      "Gràcies pels ratets que mos quedem parlant encara que ja faci estona que ens hem de despedir. Pels «vine, seu aquí» i pels dies que estava fent lo meu i em vas escriure i ja em vas alegrar la tarda.",
      "A vegades quan passa tot això ni et dic lo content que em fa. Ara t’ho dic tranquil·lament. M’ho passo súper bé amb tu en estes coses menudes, i em fa molta il·lusió pensar en totes les que encara mos queden."
    ]
  },
  {
    title: "Demà a les dotze, amor",
    text: [
      "Demà quan falti poquet per les dotze em sortirà pensar en tot lo que hem fet este any. Segur que me’n recordaré del zoo, dels divendres i de coses nostres que no vam arribar ni a fotografiar perquè estàvem fent lo tonto o teníem les mans ocupades abraçant-mos.",
      "Si estàs al meu costat quan canvie l’any, dóna’m la mà. I si estem lluny, mira lo mòbil a les dotze, que segurament tindré lo missatge escrit des de fa un rato. Si surt algun cor de més, conta’ls tots."
    ]
  },
  {
    title: "Bon any, amor meu",
    text: [
      "Erika, ja has arribat a l’última. M’ha fet moltíssima il·lusió preparar-te totes estes cosetes. Quan he tornat a mirar les fotos i a pensar què et volia dir, m’han entrat ganes de repetir mig calendari amb tu. Fins i tot les fotos on surto fent les cares més rares del món.",
      "Per este any que entra demano més divendres tapadets, més partides junts, més escapadetes i més plans de sushi. I si un dia no tenim cap pla, una tarda abraçadets també em fa moltíssim goig. Lo que més il·lusió em fa de tot això és que sigue amb tu.",
      "Bon any, Erika. T’estimo moltíssim, amor meu."
    ]
  }
];

const tracks = [
  { file: "Arctic Monkeys - I Wanna Be Yours.mp3", title: "I Wanna Be Yours", artist: "Arctic Monkeys" },
  { file: "Beach Weather - sex, drugs, etc. (Lyrics).mp3", title: "Sex, Drugs, Etc.", artist: "Beach Weather" },
  { file: "Depresión Sonora - Dos Adolescentes y su Primer Amor (1).mp3", title: "Dos Adolescentes y su Primer Amor", artist: "Depresión Sonora" },
  { file: "Depresión Sonora - vivo del aire (Visualizer).mp3", title: "Vivo del Aire", artist: "Depresión Sonora" },
  { file: "El Cuarteto de Nos - Enamorado tuyo (LetraLyrics).mp3", title: "Enamorado Tuyo", artist: "El Cuarteto de Nos" },
  { file: "nadal.mp3", title: "All I Want for Christmas Is You", artist: "Mariah Carey" },
  { file: "Sweet - Cigarettes After Sex.mp3", title: "Sweet", artist: "Cigarettes After Sex" },
  { file: "YASSIR, l0rna - FALLING IN LOVE (Video Oficial).mp3", title: "Falling in Love", artist: "YASSIR, l0rna" }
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
const earlyInvite = byId("early-invite");
const earlyOpen = byId("early-open");
const earlyForm = byId("early-form");
const earlyAnswer = byId("early-answer");
const earlyError = byId("early-error");
const movieGifts = byId("movie-gifts");
const movieBoxes = movieGifts.querySelectorAll("details");
const audio = byId("audio");
const trackTitle = byId("track-title");
const trackArtist = byId("track-artist");
const dayPrevious = byId("day-previous");
const dayNext = byId("day-next");
const surpriseSignature = byId("surprise-signature");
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

let earlyUnlocked = false;
try {
  earlyUnlocked = localStorage.getItem(EARLY_ACCESS_KEY) === "sí";
} catch {
  // El dia es pot desbloquejar durant la visita.
}

function localDays(date = new Date()) {
  if (localPreview) return { available: days.length, today: 0 };
  const year = date.getFullYear();
  if (year < CHRISTMAS_YEAR || (year === CHRISTMAS_YEAR && date.getMonth() < 11)) {
    return { available: 0, today: 0 };
  }
  if (year > CHRISTMAS_YEAR) return { available: days.length, today: 0 };
  const today = date.getDate();
  const earlyDay = today === EARLY_DAY - 1;
  return {
    today,
    available: earlyDay && earlyUnlocked ? EARLY_DAY : today,
    canOpenEarly: earlyDay && !earlyUnlocked
  };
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
let currentDay = 1;
let photoAlternatives = [];

function refreshCalendar() {
  const { available, today, canOpenEarly } = localDays();
  const dateState = `${available}/${today}`;
  if (displayedDate === dateState) return;
  displayedDate = dateState;
  earlyInvite.hidden = !canOpenEarly;

  dayButtons.forEach((button, index) => {
    const day = index + 1;
    const locked = day > available;
    button.dataset.locked = locked;
    const label = canOpenEarly && day === EARLY_DAY ? ", es pot obrir amb una endevinalla" : locked ? ", encara tancat" : "";
    button.setAttribute("aria-label", `${day} de desembre${label}`);
    if (day === today) button.setAttribute("aria-current", "date");
    else button.removeAttribute("aria-current");
    button.firstElementChild.innerHTML = locked ? icon("lock") : "✦";
  });

  if (localPreview) calendarStatus.textContent = "Previsualització · 31 dies oberts";
  else if (today) calendarStatus.textContent = `Avui és ${today} de desembre.`;
  else if (available) calendarStatus.textContent = "Totes les sorpreses ja són obertes.";
  else calendarStatus.textContent = "La primera sorpresa s’obri l’1 de desembre.";

  if (!canOpenEarly && dialog.open && !earlyForm.hidden) openDay(EARLY_DAY, dayButtons[EARLY_DAY - 1]);
}

function openDay(day, button) {
  const { available, canOpenEarly } = localDays();
  const locked = day > available;
  const showRiddle = day === EARLY_DAY && canOpenEarly;
  const entry = days[day - 1];
  lastDayButton = button;
  currentDay = day;
  earlyForm.hidden = !showRiddle;
  earlyAnswer.value = "";
  clearEarlyError();
  movieGifts.hidden = locked || day !== 3;
  movieBoxes.forEach((box) => { box.open = false; });
  surpriseDate.textContent = `${day} de desembre`;
  surpriseIcon.textContent = locked ? "✧" : "♥";
  const hasPhoto = !locked && Boolean(entry.photo);
  dialog.dataset.layout = locked ? "locked" : hasPhoto ? "photo" : "letter";
  dialog.dataset.accent = String((day - 1) % 4);
  surpriseSignature.hidden = locked;
  dayPrevious.disabled = locked || day === 1;
  dayNext.disabled = locked || day >= available;
  photoAlternatives = hasPhoto
    ? ["jpg", "jpeg", "webp"].map((extension) => entry.photo.replace(/\.[^.]+$/, "." + extension))
      .filter((name) => name !== entry.photo)
    : [];
  surpriseTitle.textContent = showRiddle ? "Una endevinalla per a tu" : locked ? "Encara no toca, amor" : entry.title;
  photoError.hidden = true;
  surprisePhoto.hidden = locked || !entry.photo;
  if (surprisePhoto.hidden) {
    photo.removeAttribute("src");
    photo.alt = "";
  } else {
    photo.alt = entry.alt;
    photo.src = asset("fotos", entry.photo);
  }

  const paragraphs = showRiddle ? [byId("early-message").textContent] : locked
    ? [`Esta sorpresa s’obri lo ${day} de desembre. T’he preparat algo per a aquell dia. Quan arribe, torna a obrir-la, amor.`]
    : entry.text;
  surpriseText.replaceChildren(...paragraphs.map((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    return p;
  }));

  setPlaylistOpen(false);
  if (!dialog.open) dialog.showModal();
  else surpriseTitle.focus({ preventScroll: true });
  dialog.scrollTop = 0;
  if (showRiddle) earlyAnswer.focus();
  if (locked) stopCelebration();
  else celebrate(day);
}

function clearEarlyError() {
  earlyAnswer.removeAttribute("aria-invalid");
  earlyError.textContent = "";
}

earlyOpen.addEventListener("click", () => openDay(EARLY_DAY, dayButtons[EARLY_DAY - 1]));
earlyAnswer.addEventListener("input", clearEarlyError);
movieGifts.addEventListener("toggle", (event) => {
  if (event.target.open && dialog.open && !movieGifts.hidden) celebrate(3);
}, true);

earlyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!localDays().canOpenEarly || currentDay !== EARLY_DAY) {
    refreshCalendar();
    return;
  }

  const answer = earlyAnswer.value.toLowerCase().normalize("NFD")
    .replace(/\p{M}/gu, "").replace(/[^a-z]+/g, " ").trim().replace(/^(?:el|un) /, "");
  if (!/^(?:(?:(?:perro|perrito|gos|gosset)\s*)?sal(?:chich|chic|chitx|xitx)a|teckel|tekel|dachshund)$/.test(answer)) {
    earlyAnswer.setAttribute("aria-invalid", "true");
    earlyError.textContent = "Mmm… prova una altra raça, amor!";
    earlyAnswer.focus();
    return;
  }

  earlyUnlocked = true;
  refreshCalendar();
  try {
    localStorage.setItem(EARLY_ACCESS_KEY, "sí");
  } catch {
    // El dia queda obert durant aquesta visita.
  }
});

photo.addEventListener("error", () => {
  if (surprisePhoto.hidden) return;
  const alternative = photoAlternatives.shift();
  if (alternative) {
    photo.src = asset("fotos", alternative);
    return;
  }
  surprisePhoto.hidden = true;
  dialog.dataset.layout = "letter";
  photoError.hidden = false;
});

dayPrevious.addEventListener("click", () => openDay(currentDay - 1, dayButtons[currentDay - 2]));
dayNext.addEventListener("click", () => openDay(currentDay + 1, dayButtons[currentDay]));

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

dialog.addEventListener("close", () => {
  stopCelebration();
  surprisePhoto.hidden = true;
  photoAlternatives = [];
  photo.removeAttribute("src");
  lastDayButton?.focus();
});

byId("track-count").textContent = tracks.length + " cançons";

const trackButtons = tracks.map(({ title, artist }, index) => {
  const item = document.createElement("li");
  const button = document.createElement("button");
  button.type = "button";
  const number = document.createElement("span");
  number.className = "playlist-number";
  number.textContent = String(index + 1).padStart(2, "0");
  number.setAttribute("aria-hidden", "true");
  const description = document.createElement("span");
  const name = document.createElement("strong");
  name.textContent = title;
  const subtitle = document.createElement("small");
  subtitle.textContent = artist;
  description.append(name, subtitle);
  button.append(number, description);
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
  trackArtist.textContent = track.artist;
  player.dataset.track = String(trackIndex % 4);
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
  player.dataset.playing = String(playing);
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
  progress.style.setProperty("--fill", (known ? audio.currentTime / audio.duration * 100 : 0) + "%");
  elapsed.textContent = timeLabel(known ? audio.currentTime : 0);
  duration.textContent = timeLabel(known ? audio.duration : 0);
  progress.setAttribute("aria-valuetext", `${elapsed.textContent} de ${duration.textContent}`);
}

progress.addEventListener("input", () => {
  if (!progress.disabled) audio.currentTime = Number(progress.value);
  updateTimeline();
});

let previousVolume = Number(volume.value);

function updateVolume() {
  const level = Number(volume.value);
  audio.volume = level;
  if (level > 0) previousVolume = level;
  volume.style.setProperty("--fill", level * 100 + "%");
  const label = level > 0 ? "Silenciar" : "Activar lo so";
  volumeIcon.setAttribute("aria-label", label);
  volumeIcon.title = label;
  volumeIcon.innerHTML = icon(level > 0 ? "volume" : "mute");
  volume.setAttribute("aria-valuetext", `${Math.round(level * 100)} %`);
}

volume.addEventListener("input", updateVolume);
volumeIcon.addEventListener("click", () => {
  volume.value = Number(volume.value) > 0 ? 0 : previousVolume || .28;
  updateVolume();
});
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
  let effectIndex = day === 3 ? 0 : (day - 1 + opening) % effects.length;
  if (day !== 3 && effectIndex === lastEffect) effectIndex = (effectIndex + 1) % effects.length;
  lastEffect = effectIndex;
  const { motion, count, shape } = effects[effectIndex];
  const colors = motion === "snow" ? palettes[0] : palettes[(Math.floor((day - 1) / effects.length) + effectIndex + opening) % palettes.length];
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
if (localPreview || savedAccess) revealCalendar(false);
