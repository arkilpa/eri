"use strict";

const renderLoveDay = (() => {
  const phrases = [
    ["ca", "T’estimo"], ["es", "Te amo"], ["en", "I love you"],
    ["it", "Ti amo"], ["fr", "Je t’aime"], ["pt", "Amo-te"],
    ["es", "Te amo"], ["de", "Ich liebe dich"], ["gl", "Quérote"],
    ["nl", "Ik hou van je"], ["ca", "T’estimo"], ["ja", "愛してる"],
    ["eu", "Maite zaitut"], ["it", "Ti amo"], ["ro", "Te iubesc"],
    ["sv", "Jag älskar dig"], ["es", "Te amo"], ["el", "Σ’ αγαπώ"],
    ["pl", "Kocham cię"], ["ary", "كنبغيك"], ["fr", "Je t’aime"],
    ["en", "I love you"], ["cs", "Miluji tě"], ["uk", "Я тебе кохаю"],
    ["ca", "T’estimo"], ["ko", "사랑해"], ["ga", "Tá grá agam duit"],
    ["fi", "Rakastan sinua"], ["da", "Jeg elsker dig"], ["it", "Ti amo"],
    ["es", "Te amo"], ["fr", "Je t’aime"]
  ];
  const colors = ["#ff408d", "#ff76ee", "#b58cff", "#62deff",
    "#6dffa7", "#f7f764", "#ffc254", "#ff6d86"];

  const styles = document.createElement("style");
  styles.textContent = `
    #surprise:has(.love-scroll) {
      width: min(96vw, 104rem); max-width: none; max-height: 95dvh;
      overflow: auto; background: #100820; border-color: #70418f; color: #fff3fe;
    }
    #surprise:has(.love-scroll) .memory-letter {
      padding: clamp(.85rem, 2.2vw, 1.65rem); background: transparent;
    }
    #surprise:has(.love-scroll) .memory-heading {
      display: flex; flex-wrap: wrap; align-items: center; gap: .45rem .7rem;
      padding-right: 2.9rem; margin-bottom: .65rem;
    }
    #surprise:has(.love-scroll) .memory-heading h2 {
      margin: 0; font-size: clamp(1.05rem, 2.6vw, 1.65rem);
    }
    #surprise:has(.love-scroll) .memory-heading .eyebrow,
    #surprise:has(.love-scroll) .memory-icon,
    #surprise:has(.love-scroll) .memory-signature {
      color: #ffbce8; border-color: #9c67af;
    }
    #surprise:has(.love-scroll) .memory-icon { margin: 0; }
    #surprise:has(.love-scroll) .memory-signature { margin-top: .65rem; }
    #surprise:has(.love-scroll) .surprise-text { max-width: none; }
    #surprise:has(.love-scroll) .memory-nav { margin-top: .55rem; }
    .love-scroll { min-width: 0; }
    .love-scroll-window {
      position: relative; overflow: hidden; isolation: isolate;
      height: clamp(14rem, 69vh, 58rem);
      height: clamp(14rem, 69dvh, 58rem);
      border: 1px solid #7d439c; border-radius: clamp(.65rem, 2vw, 1.35rem);
      background: radial-gradient(ellipse at 14% 30%, #441075, transparent 56%),
        radial-gradient(ellipse at 84% 72%, #451951, transparent 55%), #130923;
      box-shadow: inset 0 0 4rem #0007;
    }
    .love-scroll-window::after {
      content: ""; pointer-events: none; position: absolute; inset: 0;
      background: linear-gradient(180deg, #130923ed, transparent 13%, transparent 85%, #130923ed);
    }
    .love-scroll-track {
      display: flex; flex-direction: column;
      animation: love-scroll-down 22s linear infinite !important;
    }
    .love-scroll-track[data-paused="true"] { animation-play-state: paused !important; }
    .love-scroll-track[data-still="true"] { animation: none !important; }
    .love-scroll-row {
      height: clamp(1.5rem, 4.2vw, 3.9rem); display: grid; align-items: center;
      grid-template-columns: minmax(0, 1fr) minmax(0, 2.15fr) minmax(0, 1fr);
      direction: ltr; text-align: center; white-space: nowrap; color: var(--color);
      font: 800 clamp(1rem, 3.6vw, 3.65rem)/1 ui-monospace, "Courier New", monospace;
    }
    .love-scroll-word {
      display: block; transform: translateX(var(--offset));
      text-shadow: 0 0 .45em currentColor;
    }
    .love-scroll-echo {
      display: block; font-size: .64em; opacity: .53;
      transform: translateX(var(--echo-offset));
    }
    .love-scroll-control {
      display: block; margin: .55rem auto 0; min-height: 2rem; padding: .35rem .85rem;
      color: #fff0fb; background: #35174b; border: 1px solid #9261a6;
      border-radius: 999px; font: 650 .8rem/1.2 system-ui, sans-serif; cursor: pointer;
    }
    .love-scroll-control:hover { background: #4a205c; }
    .love-scroll-control:focus-visible { outline: 2px solid #ffc8f4; outline-offset: 3px; }
    @keyframes love-scroll-down {
      to { transform: translateY(-50%); }
    }
    @media (max-width: 620px) {
      .love-scroll-row { grid-template-columns: minmax(0, 1fr); font-size: clamp(1rem, 5vw, 1.8rem); }
      .love-scroll-echo { display: none; }
    }
    @media (max-height: 560px) {
      .love-scroll-window { height: max(11rem, 55dvh); }
    }
  `;
  document.head.append(styles);

  function makeRows() {
    const group = document.createElement("div");
    for (let index = 0; index < 64; index++) {
      const phraseIndex = index % phrases.length;
      const [language, phrase] = phrases[phraseIndex];
      const row = document.createElement("div");
      const wave = Math.sin(index * Math.PI / 16);
      row.className = "love-scroll-row";
      row.style.setProperty("--offset", `${wave * 23}%`);
      row.style.setProperty("--echo-offset", `${wave * -17}%`);
      row.style.setProperty("--color", colors[(index + Math.floor(index / 8)) % colors.length]);

      const word = document.createElement("bdi");
      word.className = "love-scroll-word";
      word.lang = language;
      word.textContent = `${phrase} ${index % 2 ? "♥" : "♡"}`;
      const left = document.createElement("span");
      left.className = "love-scroll-echo";
      left.textContent = index % 4 === 0 ? "♡ ♡" : "TE AMO";
      const right = left.cloneNode(true);
      right.textContent = index % 3 === 0 ? "T’ESTIMO" : "♥ TE AMO";
      row.append(left, word, right);
      group.append(row);
    }
    return group;
  }

  return function renderLoveDay(container) {
    const section = document.createElement("section");
    section.className = "love-scroll";
    section.setAttribute("aria-label", "T’estimo, Erika, en moltes llengües");

    const windowElement = document.createElement("div");
    windowElement.className = "love-scroll-window";
    windowElement.setAttribute("aria-hidden", "true");
    const track = document.createElement("div");
    track.className = "love-scroll-track";
    const rows = makeRows();
    track.append(rows, rows.cloneNode(true));
    windowElement.append(track);

    const control = document.createElement("button");
    control.type = "button";
    control.className = "love-scroll-control";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let paused = reduced.matches;
    track.dataset.still = String(paused);
    function updateControl() {
      track.dataset.paused = String(paused);
      control.textContent = paused ? "Engegar el moviment" : "Pausar el moviment";
    }
    control.addEventListener("click", () => {
      paused = !paused;
      track.dataset.still = "false";
      updateControl();
    });
    updateControl();

    section.append(windowElement, control);
    container.replaceChildren(section);
  };
})();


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
    alt: "Natros asseguts entre la gent, amb lo meu braç al voltant teu.",
    text: [
      "I com oblidar lo dia de la graduació, que anaves preciosa en lo vestidet marró, i jo en la teua camisa JASDHASJKDH. Me’n recordaré sempre de la nostra graduació junts.",
      "Després vam anar a sopar al parc, on feien allò de les hamburgueses, i vam acabar dormint juntets. M’ho vaig passar súper bé aquell dia. T’estimo molt, amor meu."
    ]
  },
  {
    title: "Si tens un dia de merda",
    text: [
      "Si avui has tingut un dia de merda, vine. Si tens ganes de desfogar-te, conta-m’ho tot, encara que comencis per una cosa i acabis parlant-me de deu. I si estàs farta del tema i et ve de gust fer qualsevol altra cosa, també m’hi apunto.",
      "I si només necessites que t’abraci, ja està, amor. Et faig una abraçada de les llargues i mos quedem tranquilets. M’agrada poder estar amb tu també estos dies."
    ]
  },
  {
    title: "Per més migdiades juntets",
    photo: "WhatsApp Image 2026-11-30 at 20.34.38 (1).jpeg",
    alt: "Natros estirats amb los ulls tancats, entre un coixí verd i peluixos.",
    text: [
      "Esta foto a casa teua fent los morts em fa molta gràcia. M’agrada moltíssim i em recorda les migdiades que fem los dos.",
      "Mira que mai m’ha agradat fer-ne, però des que estic en tu, em gito al llit, t’abraço i simplement se’m tanquen los ulls. Lo simple fet d’estar en tu em transmet felicitat, amor."
    ]
  },
  {
    title: "Quan tornem a fer sushi?",
    photo: "Collage de sushi entre amigos.webp",
    alt: "Collage de quatre fotos de natros al restaurant i dels plats de sushi.",
    text: [
      "Ja saps que m’encanta menjar, però menjar en tu és una altra cosa. És com si disfrutés lo doble de tot, i quan anem al sushi los dos i mos posem gorditos, m’agrada moltíssim.",
      "Hem de tornar estos Nadals, amor. I te faré una foto com la que me vas fer tu amb lo sushi a la mà. M’encanta com queda. Així podrem tindre una foto dels dos, chulii."
    ]
  },
  {
    title: "Fem una volteta?",
    text: [
      "Això més que dir-te algo és una proposta per a estos Nadals. Vull que anéssim un dia a Barcelona, Reus o Tarragona a passar lo dia los dos junts.",
      "Podem anar de compres, menjar algo súper bo per dinar i, després, anar a vore les llums de Nadal los dos juntets i pegar una volteta."
    ]
  },
  {
    title: "Jo m’assec al teu costat",
    photo: "WhatsApp Image 2026-11-30 at 20.34.38.jpeg",
    alt: "Natros asseguts a l’autobús fent lo mateix posat amb la mà a la cara.",
    text: [
      "En esta foto sortim los dos al bus. També va ser de les primeres vegades que vam anar a algun lloc al bus los dos juntets. Me’n recordo que m’encantava anar en tu i em segueix encantant.",
      "Gitar-mos los dos juntets i fer una mini siesteta o simplement agafar-mos de la mà sempre m’ha encantat, amor meu. T’estimo moltíssim. Tinc moltes ganes d’anar en tu a qualsevol lloc."
    ]
  },
  {
    title: "La música que m’has ensenyat",
    text: [
      "Una de les coses que m’has fet descobrir és tot lo món de la música. Jo ja n’escoltava un poquet, però amb tu he vist que et pots endinsar molt més en les cançons i que poden tindre molt més significat del que em pensava. Encara que en algunes coses tenim gustos diferents, gràcies a tu ara escolto molta més música i la disfruto molt més.",
      "Me’n recordo que una de les primeres cançons que em vas dedicar, si no va ser la primera, va ser «Dos adolescentes y su primer amor». I és que literalment som naltros. Vull seguir escoltant música en tu i deixant-te un auricular al bus, encara que a vegades no el vulguis, jeje. T’estimo moltíssim, gordita."
    ]
  },
  {
    title: "Lo nostre primer Halloween junts",
    photo: "WhatsApp Image 2026-11-30 at 20.34.39 (1).jpeg",
    alt: "Tu i jo vestits de fosc sota una làmpada de cristall, amb tu mirant-me de costat.",
    text: [
      "Encara me’n recordo de com de bé m’ho vaig passar aquell dia. Ja sé que fa poquet, però ja tinc ganes de repetir-ho. La pizza que vam fer i tot lo menjar estava boníssim. Vam menjar un munt i mos vam posar ben gorditos, jeje.",
      "Després mos vam vestir i vam intentar fer algunes fotos. No mos van acabar de sortir del tot bé, però a mi m’encanten igualment. I anaves guapíssima en este vestit marró i amb lo maquillatge perfecte. Ets la millor, guapíssima. T’estimo moltíssim, amor meu."
    ]
  },
  {
    title: "Ja tinc ganes de tornar-te a vore",
    text: [
      "A vegades mos acabem de despedir i, quan encara estic de camí cap a casa, ja estic pensant en lo besito que t’acabo de fer. Hi ha dies que encara no he tancat ni la porta de casa i ja et trobo a faltar. Ja tinc ganes de tornar-te a abraçar i de parlar en tu.",
      "I mira que parlem quasi cada dia, però igualment tinc ganes de tindre’t al costat, d’abraçar-te i de consolar-te quan ho necessites. Ets la millor persona del món i lo millor que m’ha passat a la vida. T’estimo moltíssim, amor meu."
    ]
  },
  {
    title: "Vine, fem-mos-en una",
    photo: "WhatsApp Image 2026-11-30 at 20.34.39 (2).jpeg",
    alt: "Selfie al mirall, amb una cortina de fons i jo abraçant-te per darrere.",
    text: [
      "Esta foto ens la van fer un dia que vam anar a Tarragona amb ton pare. Me’n recordo que aquell dia estava superindecís amb la sudadera blanca que es veu al fons. Tu em vas animar a comprar-me-la i al final te vaig fer cas. Ara m’agrada moltíssim.",
      "També vull aprofitar per donar-vos les gràcies a tu, a ton pare, a ta mare i a tota la teua família per tot lo que heu fet per mi. Gràcies per tots los dinars a què m’heu convidat, per tots los llocs on hem anat i per tots los ratets que hem passat junts. Tot això m’ha fet molta il·lusió i espero poder seguir disfrutant de molts més dies així amb vatros.",
      "Moltes gràcies, amor meu. T’estimo moltíssim."
    ]
  },
  {
    title: "Coses teues que em fan tontet",
    text: [
      "Una altra cosa que m’agrada molt fer en tu és mirar sèries i pel·lis. Ets una gordita i molts dies t’acabes adormint a mitja pel·li, però igualment m’encanta mirar-les amb tu.",
      "Me’n recordo que la primera sèrie que vam vore junts va ser Arcane. Feia temps que la volia vore i mai m’animava. Quan em vas dir que l’havies començat i que volies seguir mirant-la amb mi, em vaig ficar molt content, amor meu.",
      "Ets la millor girlfriend del món i t’estimo infinitament infinit. Vull seguir mirant pel·lis i sèries en tu i anar molt més al cine junts. Encara que hi anéssim amb més gent, a mi lo que més m’agrada és seure al teu costat. Te amo, bebecita."
    ]
  },
  {
    title: "Nintendo, One Piece i tu",
    photo: "Collage de Nintendo, One Piece y Barça.webp",
    alt: "Collage amb la zona de Nintendo, una escena de One Piece, natros a l’autobús i un autobús del Barça.",
    text: [
      "Mai havia anat a un Saló del Manga i gràcies a tu, que em vas voler acompanyar, hi vaig acabar anant. M’ho vaig passar súper bé, amor meu. Encara m’encanta la figura de Luffy que em vaig comprar aquell dia. Tinc moltes ganes de tornar-hi en tu.",
      "També me’n recordo de la volta que vam fer per Barcelona. Vam anar al centre comercial, vam comprar unes cosetes i encara vam tindre temps de passar pel camp del Barça. I tot això en un matí! Va ser un matí de no parar i m’ho vaig passar molt bé. Gràcies per vindre en mi, amor meu. Vull repetir dies així i anar a molts més llocs amb tu."
    ]
  },
  {
    title: "Un altre 22 amb tu",
    photo: "WhatsApp Image 2026-11-30 at 20.34.39 (3).jpeg",
    alt: "Jo et faig un bes al front mentre tu fas una foto al mirall.",
    text: [
      "Esta foto mos la vam fer perquè tu em vas dir de fer-la. A tu t’agrada bastant i jo encara no sé si és la cara que faig o com em queda lo coll, però cada vegada que la miro em quedo pensant lo guapíssima que surts tu. Com a totes les fotos, vaja.",
      "Quan et maquilles estàs súper guapa i sense maquillar també estàs divina. I per molt que diguis que no, tens molt de maneig fent fotos. Sempre trobes l’angle, amor. T’estimo moltíssim."
    ]
  },
  {
    title: "El regal que et faria ara",
    text: [
      "Aquí aprofito per dir-te que tinc un munt de regals pensats per a tu, amor. A vegades veig alguna cosa i penso «això li encantaria a l’Erika», i ja em venen ganes de comprar-t’ho només per vore la cara que fas quan ho obres. I de plans també en tinc un munt. Vull anar a molts més llocs amb tu, provar menjars nous i fer totes aquelles coses que sempre diem «algun dia ho farem».",
      "També em fa molta il·lusió pensar en tots los plans que podrem fer quan siguéssim més grans. I mentrestant, jo ja soc feliç quedant per sopar algo bo o mirant una pel·li juntets, encara que t’acabis adormint, jeje. Que sàpigues que ets la millor nòvia del món i que tinc moltes ganes de fer totes estes coses en tu. T’estimo moltíssim, amor meu."
    ]
  },
  {
    title: "Esta nit et vull abraçar",
    photo: "WhatsApp Image 2026-11-30 at 20.34.39 (4).jpeg",
    alt: "Natros drets davant d’un mirall amb marc de fusta, ben a prop l’un de l’altra.",
    text: [
      "Esta foto mos la vam fer lo mateix dia que la del 22, però esta m’agrada molt més. M’encanta com quedem los dos. Bé, sobretot com quedes tu, que sempre surts guapíssima. I lo teu espill és molt bonic per fer-mos fotos, també t’ho dic, jeje.",
      "M’encanta que moltes vegades sigues tu qui em diga «va, fem-mos una foto». A mi a vegades em costa un poquet demanar-ho perquè em fa vergonya, però m’encanta fer-me fotos en tu. I penjar-les també, depèn de quina, jajaja. Després les torno a mirar i penso que sort que em vas dir de fer-la, amor meu."
    ]
  },
  {
    title: "Bon Nadal, Erika",
    text: [
      "Bon Nadal, amor meu. Espero que avui disfrutes molt i que ho passes amb tota la il·lusió que et fa Nadal. A mi em fa moltíssima il·lusió passar estos Nadals en tu, i també pensar en tots los que vindran.",
      "Algun dia, quan siguéssim més grans, vull decorar la nostra caseta en tu. Posar l’arbre i les llumetes, fer cagar lo tió i, més avant, quan tinguéssim bebès, deixar-los los regals baix de l’arbre i vore quina cara fan quan es desperten i els troben. Només de pensar-hi ja em fa moltíssima il·lusió, amor.",
      "Que sàpigues que ets la millor nòvia del món. T’estimo moltíssim i tinc moltes ganes de passar tots estos Nadals al teu costat."
    ]
  },
  {
    title: "Los teus 18",
    photo: "WhatsApp Image 2026-11-30 at 20.34.39 (5).jpeg",
    alt: "Natros sota lo cartell dels 18 anys, amb globus i una decoració rosa de festa.",
    text: [
      "Esta foto és del teu cumple. Fa no res, però no saps lo que em va costar guardar-te la sorpresa. Cada vegada que et preparo un regal o alguna coseta, em fa tanta il·lusió que tinc ganes de contar-t’ho de seguida. Ja ho saps, sempre t’ho acabo contant tot i això de guardar-te secrets em costa un munt, jeje.",
      "Espero que t’ho passessis súper bé aquell dia i que la sorpreseta t’agafés desprevinguda. I estaves guapíssima amb lo makeup que al final et vas fer, encara que al principi no volies. M’encanta tindre esta foto dels dos del dia que vas fer 18 anys. T’estimo molt, amor meu."
    ]
  },
  {
    title: "Quedem a casa?",
    text: [
      "Encara me’n recordo de tots estos dimecres que sortíem més pronte de classe i et quedaves amb mi fins que era l’hora d’anar amb ma mare. A vegades pegàvem una volteta pel parc i altres dies fèiem qualsevol cosa per passar l’estona. Jo estava molt content que et quedessis i sempre t’ho agrairé, gordita meua.",
      "Gràcies per tots estos dimecres i per tots los dies que vinc a casa teua o vens tu a casa meua. A vegades només mos gitem un rato i xerrem de qualsevol cosa, i quan toca marxar sempre penso que m’hi quedaria un poquet més. M’encanta estar los dos juntets així. T’estimo moltíssim."
    ]
  },
  {
    title: "Qui fa més cara de dur?",
    photo: "WhatsApp Image 2026-11-30 at 20.34.39.jpeg",
    alt: "Natros vestits de negre amb la cara pintada, sota una làmpada de cristall.",
    text: [
      "Esta foto també mos la vam fer lo dia de Halloween. Potser m’agrada una mica més que l’altra, tot i que faig una cara de tonto que em fa riure cada vegada que la miro. Em va encantar lo maquillatge que em vas fer, i tu anaves guapíssima. Ja sé que t’ho vaig dir al dia 17, però és que miro esta foto i em tornen a vindre ganes de dir-t’ho.",
      "I al final encara no sé si vam arribar a mirar cap pel·li. Jo diria que no, perquè sempre diem «ara la posem» i mos quedem xerrant o fent qualsevol altra cosa fins que ja ni mos en recordem. I a mi això també m’agrada molt, perquè després me’n recordo de com de bé m’ho vaig passar aquella nit en tu i de la pel·li ni sé quina volíem mirar. T’estimo, amor meu."
    ]
  },
  {
    title: "Gràcies per tots los ratets junts",
    text: [
      "Ja s’acaba este calendari i estic molt content d’haver-te’l fet, amor meu. M’ha costat bastant preparar-lo. Hi ha dies que he canviat lo text més d’una vegada perquè no acabava de trobar com dir-te lo que volia. Però vore la il·lusió que et feia obrir cada dia m’ha fet pensar que ha valgut molt la pena.",
      "M’encanta vore la il·lusió que et fan les coses que et preparo. Per a mi això ja és un regal, i també és per això que sempre tinc ganes de fer-te’n més. Espero que t’hagi agradat molt anar obrint lo calendari i recordar amb mi totes estes coses que hem viscut junts.",
      "I encara queden dos dies, jeje. Demà tens una sorpreseta i l’últim dia te n’he guardat una altra que crec que t’agradarà molt. T’estimo moltíssim, amor meu."
    ]
  },
  {
    title: "Te amo, Erika",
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
  if (day === 31 && !locked) {
    if (dialog.open) dialog.close();
    setPlaylistOpen(false);
    window.openCarta31(entry);
    return;
  }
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

  if (day === 30 && !locked) renderLoveDay(surpriseText);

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
