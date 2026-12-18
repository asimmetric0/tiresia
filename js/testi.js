/* Tiresia — biblioteca dei testi (originali). */
(function () {
  const SEGNI = [
    { k: 'ariete', n: 'Ariete', el: 'fuoco', mod: 'cardinale', gov: 'marte', motto: 'Io comincio', corpo: 'la testa',
      modo: 'in modo diretto, impulsivo e combattivo', dono: 'il coraggio del primo passo', ombra: "l'impazienza",
      sole: "Il tuo centro è l'inizio. Con il Sole in Ariete l'identità si accende nell'atto stesso del fare: capisci chi sei mentre ti butti, non prima. Hai una franchezza quasi infantile, il gusto della sfida e un'intolleranza fisica per le attese. Il Sole qui è esaltato: la volontà è limpida, l'energia generosa. La lezione è restare quando il fuoco della novità si abbassa: è lì che il coraggio diventa carattere.",
      luna: "Le emozioni arrivano come fiammate: improvvise, totali, spesso già passate quando gli altri iniziano a reagire. Ti rassicura muoverti, avere un problema da risolvere, sentirti in grado di difenderti. La vulnerabilità ti mette a disagio e allora a volte la travesti da rabbia. Nutrirti significa concederti sport, aria aperta e il diritto di dire subito ciò che senti.",
      asc: "Entri nelle stanze come se avessi appena deciso qualcosa. La prima impressione che lasci è di energia, rapidità, una spigolosità affascinante. Il passo è svelto, lo sguardo diretto. Gli altri ti percepiscono come chi apre le danze: la tua sfida è non scambiare ogni incontro per una gara." },
    { k: 'toro', n: 'Toro', el: 'terra', mod: 'fisso', gov: 'venere', motto: 'Io possiedo', corpo: 'la gola',
      modo: 'in modo lento, concreto e sensuale', dono: 'la costanza', ombra: 'la testardaggine',
      sole: "La tua natura è durare. Il Sole in Toro costruisce un'identità lenta, sensuale, ancorata a ciò che si può toccare: il cibo buono, un tessuto pesante, un conto che respira. Hai una pazienza che gli altri scambiano per pigrizia, finché non scoprono che non ti sposti di un millimetro. La tua bellezza sta nella fedeltà a ciò che ami. La lezione è distinguere la coerenza dalla paura di cambiare.",
      luna: "La sicurezza emotiva passa dal corpo: dormire bene, mangiare bene, avere attorno oggetti amati e persone che non cambiano idea ogni settimana. È una delle Lune più stabili dello zodiaco, qui in esaltazione, e sa offrire una calma che consola chi ti sta vicino. Il rischio è l'attaccamento: alle abitudini, alle cose, ai rancori custoditi come argenteria di famiglia.",
      asc: "Lasci un'impressione di calma solida, quasi vegetale. Ti muovi senza fretta, hai spesso una voce piacevole e un gusto istintivo per ciò che è bello e ben fatto. Gli altri si fidano prima ancora di conoscerti. La tua sfida è lasciar entrare il nuovo senza viverlo come un'invasione." },
    { k: 'gemelli', n: 'Gemelli', el: 'aria', mod: 'mobile', gov: 'mercurio', motto: 'Io penso', corpo: 'le mani e i polmoni',
      modo: 'in modo curioso, rapido e versatile', dono: 'la versatilità', ombra: 'la dispersione',
      sole: "La tua identità è plurale. Il Sole in Gemelli vive di connessioni: idee, parole, persone, coincidenze. Impari in fretta, ti annoi ancora più in fretta e possiedi il raro talento di rendere leggero ciò che è complicato. Non è incoerenza: è molteplicità. La lezione è scegliere alcune strade e percorrerle fino in fondo, anche quando la curiosità ti tira altrove.",
      luna: "Elabori le emozioni parlandone, scrivendone, dando loro un nome. Una conversazione brillante ti nutre quanto un abbraccio, e il silenzio prolungato ti agita. L'umore è mobile e cambia con il paesaggio. Il rischio è razionalizzare ciò che andrebbe semplicemente sentito: non tutto deve diventare un pensiero per essere vero.",
      asc: "Arrivi con una domanda, una battuta, uno sguardo che corre ovunque. Sembri più giovane della tua età e dai l'impressione di sapere sempre qualcosa di interessante. Gesti vivaci, mani che parlano. La tua sfida è lasciarti conoscere oltre la superficie scintillante della conversazione." },
    { k: 'cancro', n: 'Cancro', el: 'acqua', mod: 'cardinale', gov: 'luna', motto: 'Io sento', corpo: 'il petto e lo stomaco',
      modo: 'in modo protettivo, emotivo e intuitivo', dono: 'la cura', ombra: 'la permalosità',
      sole: "Il tuo centro è il nido. Con il Sole in Cancro l'identità si forma attorno a ciò che proteggi: una famiglia, una casa, un gruppo scelto, una memoria. Hai un guscio duro e un interno tenerissimo, un'intuizione quasi materna per i bisogni altrui e una memoria emotiva che non dimentica nulla. La lezione è prenderti cura senza trattenere.",
      luna: "Qui la Luna è a casa propria: le emozioni sono profonde, mareali, sensibilissime all'atmosfera. Senti ciò che gli altri provano prima che lo dicano. Hai bisogno di radici, di rituali domestici, di un luogo dove tornare. Il rischio è chiuderti nel guscio quando qualcosa ti ferisce e governare gli altri con la nostalgia.",
      asc: "Lasci un'impressione di dolcezza riservata. All'inizio osservi, misuri la temperatura emotiva della stanza, poi ti apri con un calore sorprendente. Il volto è espressivo, lunare. La tua sfida è non lasciare che la prudenza diventi diffidenza." },
    { k: 'leone', n: 'Leone', el: 'fuoco', mod: 'fisso', gov: 'sole', motto: 'Io voglio', corpo: 'il cuore e la schiena',
      modo: 'in modo generoso, fiero e teatrale', dono: 'il calore', ombra: "l'orgoglio",
      sole: "Il Sole è nel suo domicilio: brillare è la tua funzione naturale. Hai bisogno di creare, di essere vista la tua opera, di mettere cuore in ciò che fai. Generosità teatrale, lealtà feroce, un senso innato della dignità. Non è vanità: è il desiderio che la vita sia all'altezza di una festa. La lezione è amare anche quando nessuno applaude.",
      luna: "Ti senti al sicuro quando qualcuno ti guarda con ammirazione e affetto sinceri. Le emozioni sono calde, generose, un po' drammatiche. Ti nutre il gioco, la creatività, sentirti necessario il cuore di chi ami. Il rischio è l'orgoglio: a volte preferisci un silenzio regale a una semplice richiesta d'aiuto.",
      asc: "Hai presenza. Anche quando non parli la stanza si accorge di te: una cura nel portamento, nei capelli, nel modo di occupare lo spazio. Lasci un'impressione di calore e di sicurezza. La tua sfida è lasciare spazio alla luce degli altri senza sentirti in ombra." },
    { k: 'vergine', n: 'Vergine', el: 'terra', mod: 'mobile', gov: 'mercurio', motto: 'Io analizzo', corpo: "l'intestino e il sistema nervoso",
      modo: 'in modo preciso, analitico e utile', dono: 'il discernimento', ombra: "l'ipercritica",
      sole: "Il tuo talento è il dettaglio che salva l'insieme. Il Sole in Vergine costruisce un'identità fatta di competenza, utilità, discernimento. Vedi subito ciò che non funziona e sai come ripararlo. Sotto il riserbo c'è una sensibilità fine e un desiderio profondo di pulizia, nel senso di cose fatte bene. La lezione è essere gentile con te quanto lo sei con il tuo lavoro.",
      luna: "Ti calma mettere ordine: una lista, un cassetto, una routine. Le emozioni passano dal corpo e dalla mente analitica, e quando l'ansia sale aumenta anche l'efficienza. Esprimi affetto con gesti concreti più che con le parole. Il rischio è l'autocritica costante: non sei un progetto da correggere.",
      asc: "Lasci un'impressione di misura e precisione: abiti curati senza eccesso, uno sguardo attento che nota tutto. All'inizio mostri riserbo, poi emerge un umorismo secco e affettuoso. La tua sfida è non ridurre gli incontri a una valutazione." },
    { k: 'bilancia', n: 'Bilancia', el: 'aria', mod: 'cardinale', gov: 'venere', motto: 'Io equilibro', corpo: 'i reni e la pelle',
      modo: 'in modo armonioso, diplomatico ed estetico', dono: 'il senso della misura', ombra: "l'indecisione",
      sole: "Il tuo centro è la relazione. Il Sole in Bilancia, dove è in caduta e deve quindi conquistarsi la propria luce, cerca sé stesso nel dialogo, nell'equilibrio, nella bellezza delle forme. Hai un senso estetico raffinato e un'intelligenza diplomatica; detesti la volgarità e l'ingiustizia. La lezione è scegliere anche quando scegliere scontenta qualcuno.",
      luna: "Ti senti al sicuro in un ambiente armonioso e in buona compagnia. I conflitti ti turbano fisicamente: tendi a mediare, ad addolcire, a sacrificare il tuo bisogno per la pace. Ti nutre la bellezza: musica, fiori, una tavola apparecchiata bene. Il rischio è non sapere più cosa provi tu, a prescindere dall'altro.",
      asc: "Lasci un'impressione di grazia ed equilibrio: sorriso facile, modi gentili, un'eleganza che sembra naturale. Le persone si sentono a proprio agio con te. La tua sfida è mostrare anche gli spigoli: piacere a tutti è un mestiere faticoso." },
    { k: 'scorpione', n: 'Scorpione', el: 'acqua', mod: 'fisso', gov: 'plutone', motto: 'Io desidero', corpo: 'gli organi della generazione',
      modo: 'in modo intenso, strategico e profondo', dono: 'la profondità', ombra: 'il controllo',
      sole: "Vivi in profondità o non vivi affatto. Il Sole in Scorpione cerca la verità sotto la superficie: nelle persone, nei desideri, nei segreti. Hai un'intensità magnetica, una memoria lunga e il raro coraggio di attraversare le crisi invece di aggirarle. Rinasci più volte nella stessa vita. La lezione è fidarti senza dover prima mettere alla prova tutto e tutti.",
      luna: "La Luna qui è in caduta: le emozioni sono potenti, sotterranee, difficili da mostrare. Senti tutto, ma lo custodisci. Ti nutre l'intimità vera, quella in cui nessuno recita. Il rischio è il controllo: sospettare tradimenti, trattenere rancori, preferire la perdita al rischio di esporti.",
      asc: "Lasci un'impressione di intensità silenziosa. Lo sguardo pesa, osserva, legge. Gli altri avvertono un magnetismo che attrae o intimidisce, raramente lascia indifferenti. La tua sfida è abbassare le difese con chi lo merita." },
    { k: 'sagittario', n: 'Sagittario', el: 'fuoco', mod: 'mobile', gov: 'giove', motto: 'Io comprendo', corpo: 'le cosce e il fegato',
      modo: 'in modo entusiasta, libero e filosofico', dono: "l'ottimismo", ombra: "l'eccesso",
      sole: "Il tuo centro è l'orizzonte. Il Sole in Sagittario cerca senso, viaggio, verità più grandi della vita quotidiana. Hai un ottimismo contagioso, una franchezza che a volte ferisce senza volerlo e una fame inesauribile di esperienze e di idee. La lezione è scoprire che la libertà più vasta si trova anche restando, approfondendo ciò che hai già.",
      luna: "Ti senti al sicuro quando hai spazio: fisico, mentale, emotivo. Le emozioni si sciolgono in movimento, in una risata, in un progetto lontano. Ti nutre imparare e scoprire. Il rischio è scappare in avanti: trasformare ogni malinconia in un biglietto per altrove.",
      asc: "Lasci un'impressione di apertura e di allegria. I modi sono franchi, entusiasti, i gesti un po' teatrali. Gli altri ti vedono come una persona fortunata e avventurosa. La tua sfida è mantenere le promesse fatte nell'entusiasmo." },
    { k: 'capricorno', n: 'Capricorno', el: 'terra', mod: 'cardinale', gov: 'saturno', motto: 'Io costruisco', corpo: 'le ossa e le ginocchia',
      modo: 'in modo disciplinato, ambizioso e paziente', dono: 'la tenuta', ombra: 'la rigidità',
      sole: "Il tuo centro è la montagna. Il Sole in Capricorno costruisce un'identità sul tempo, sulla responsabilità, sui risultati. Hai un umorismo asciutto, una resistenza fuori dal comune e la capacità di pensare a dieci anni di distanza. Spesso migliori con gli anni, come certi vini e certe case. La lezione è concederti la tenerezza senza considerarla un lusso.",
      luna: "La Luna qui è in esilio: le emozioni vengono amministrate più che espresse. Ti rassicura avere il controllo, un piano, una struttura. Mostri affetto con la presenza e l'affidabilità. Il rischio è crescere troppo in fretta e trattare i tuoi bisogni come debolezze da gestire.",
      asc: "Lasci un'impressione di serietà e compostezza: eleganza sobria, poche parole scelte bene, un'aria di competenza. Da giovane sembri più grande; con gli anni, sorprendentemente, più giovane. La tua sfida è lasciarti vedere anche nei giorni in cui non hai tutto sotto controllo." },
    { k: 'acquario', n: 'Acquario', el: 'aria', mod: 'fisso', gov: 'urano', motto: 'Io so', corpo: 'le caviglie e la circolazione',
      modo: 'in modo originale, indipendente e visionario', dono: "l'inventiva", ombra: 'il distacco',
      sole: "Il tuo centro è il futuro. Il Sole in Acquario, in esilio e quindi un Sole che brilla per gli altri più che per sé, cerca libertà, originalità, una visione collettiva. Pensi in modo laterale, difendi le cause prima che diventino di moda e hai amicizie di ogni tipo. La lezione è scoprire che l'intimità non minaccia la tua indipendenza.",
      luna: "Le emozioni passano dal filtro della mente: le osservi con il distacco di chi studia un fenomeno. Ti senti al sicuro tra amici, nei gruppi, negli spazi dove nessuno ti chiede di essere convenzionale. Il rischio è congelare ciò che senti per paura di dipendere da qualcuno.",
      asc: "Lasci un'impressione di originalità: un dettaglio insolito nello stile, idee sorprendenti, una cordialità che resta un po' distante. Le persone si incuriosiscono di te prima ancora di affezionarsi. La tua sfida è lasciare che qualcuno ti conosca da vicino." },
    { k: 'pesci', n: 'Pesci', el: 'acqua', mod: 'mobile', gov: 'nettuno', motto: 'Io credo', corpo: 'i piedi',
      modo: 'in modo empatico, intuitivo e fluido', dono: 'la compassione', ombra: 'la confusione',
      sole: "Il tuo centro è l'oceano. Il Sole in Pesci vive di empatia, immaginazione, permeabilità: senti il mondo come una marea che entra dalla pelle. Hai un talento per l'arte, la cura, la spiritualità, e una compassione che non giudica. La lezione è darti dei confini: puoi amare il mare senza annegarci.",
      luna: "Le emozioni sono vaste e porose: assorbi gli umori altrui come una spugna. Ti nutrono la musica, l'acqua, il sogno, i momenti di solitudine in cui ricarichi la tua sensibilità. Il rischio è la fuga: nelle fantasie, nel sacrificio, in tutto ciò che anestetizza.",
      asc: "Lasci un'impressione sognante e gentile: sguardo liquido, modi morbidi, una qualità camaleontica che si adatta a chi hai davanti. Gli altri ti confidano segreti senza sapere perché. La tua sfida è ricordarti dove finisci tu e dove comincia l'altro." }
  ];
  // piccole correzioni di stile al Leone
  SEGNI[4].sole = "Il Sole è nel suo domicilio: brillare è la tua funzione naturale. Hai bisogno di creare, di mostrare la tua opera, di mettere cuore in ciò che fai. Generosità teatrale, lealtà feroce, un senso innato della dignità. Non è vanità: è il desiderio che la vita sia all'altezza di una festa. La lezione è amare anche quando nessuno applaude.";
  SEGNI[4].luna = "Ti senti al sicuro quando qualcuno ti guarda con ammirazione e affetto sinceri. Le emozioni sono calde, generose, un po' drammatiche. Ti nutre il gioco, la creatività, il sentirti indispensabile a chi ami. Il rischio è l'orgoglio: a volte preferisci un silenzio regale a una semplice richiesta d'aiuto.";

  const PIANETI = {
    sole: { n: 'Sole', f: 0, essenza: 'la volontà e il senso di sé', verbo: 'cerchi di brillare e di riconoscerti', tocca: 'la tua identità e la tua vitalità', porta: 'luce, attenzione e voglia di esserci', durata: 'un tema di qualche giorno' },
    luna: { n: 'Luna', f: 1, essenza: "il bisogno emotivo e l'istinto di protezione", verbo: 'cerchi nutrimento e sicurezza emotiva', tocca: 'il tuo mondo emotivo', porta: "un'onda di umore che dura poche ore", durata: 'un effetto di poche ore' },
    mercurio: { n: 'Mercurio', f: 0, essenza: 'la mente e la parola', verbo: 'pensi, impari e comunichi', tocca: 'la tua mente e il tuo modo di parlare', porta: 'pensieri, messaggi e conversazioni', durata: 'un tema di uno o due giorni' },
    venere: { n: 'Venere', f: 1, essenza: 'il desiderio di bellezza e di legame', verbo: 'ami, attrai e cerchi armonia', tocca: 'i tuoi affetti e il tuo gusto', porta: 'piacere, affetto e voglia di bellezza', durata: 'un tema di due o tre giorni' },
    marte: { n: 'Marte', f: 0, essenza: 'la spinta ad agire e a desiderare', verbo: 'combatti, desideri e prendi iniziativa', tocca: 'la tua energia e il tuo desiderio', porta: 'carburante, desiderio e attrito', durata: 'un tema di alcuni giorni' },
    giove: { n: 'Giove', f: 0, essenza: 'la fiducia e il bisogno di crescere', verbo: 'trovi fortuna, senso e generosità', tocca: 'la tua fiducia e le tue speranze', porta: 'espansione, opportunità e ottimismo', durata: 'un tema di settimane' },
    saturno: { n: 'Saturno', f: 0, essenza: 'il senso del limite e della responsabilità', verbo: 'incontri prove, regole e maturità', tocca: 'le tue strutture e i tuoi doveri', porta: 'prove lente, limiti e serietà', durata: 'un tema di mesi' },
    urano: { n: 'Urano', f: 0, essenza: 'il bisogno di libertà e di rottura', verbo: 'vivi scosse, risvegli e invenzioni', tocca: 'il tuo bisogno di libertà', porta: 'imprevisti, risvegli e colpi di scena', durata: 'un tema di mesi' },
    nettuno: { n: 'Nettuno', f: 0, essenza: "l'immaginazione e il desiderio di dissolverti", verbo: 'sogni, idealizzi e a volte ti confondi', tocca: 'i tuoi sogni e i tuoi ideali', porta: 'nebbia, ispirazione e nostalgia', durata: 'un tema di mesi' },
    plutone: { n: 'Plutone', f: 0, essenza: 'il potere di trasformazione e la parte nascosta', verbo: 'attraversi crisi, rinascite e intensità', tocca: 'il tuo potere personale', porta: 'trasformazioni profonde e verità scomode', durata: 'un tema di anni, che oggi si fa sentire' },
    nodo: { n: 'Nodo Nord', f: 0, essenza: 'la direzione evolutiva', verbo: 'trovi la tua direzione di crescita', tocca: 'la tua direzione di vita', porta: '', durata: '' },
    asc: { n: 'Ascendente', f: 0, essenza: 'il modo in cui ti presenti al mondo', verbo: '', tocca: 'il tuo modo di presentarti', porta: '', durata: '' },
    mc: { n: 'Medio Cielo', f: 0, essenza: 'la vocazione e lo sguardo pubblico', verbo: '', tocca: 'la tua carriera e la tua immagine pubblica', porta: '', durata: '' },
    fortuna: { n: 'Parte di Fortuna', f: 1, essenza: 'il punto in cui corpo e anima si accordano', verbo: 'trovi agio, salute e piccola fortuna', tocca: '', porta: '', durata: '' }
  };

  const IN_SEGNO = {
    mercurio: [
      "Pensi in fretta e parli prima di finire di pensare. Mente polemica, brillante nelle decisioni rapide, impaziente con i giri di parole. Impari facendo.",
      "Mente lenta solo in apparenza: assimili con calma e ricordi per sempre. Ragioni in modo pratico, diffidi delle teorie che non si toccano e hai una voce che conta quanto le parole.",
      "Mercurio è a casa: mente rapidissima, ironica, poliglotta per natura. Colleghi informazioni lontane e sai raccontarle. Il rischio è sapere un po' di tutto e troppo poco di qualcosa.",
      "Pensi con la memoria e con il cuore. Ricordi le parole esatte di conversazioni di anni fa, soprattutto quelle che hanno fatto male. Comunichi in modo indiretto, sensibile al tono più che al contenuto.",
      "Parli per convincere e per incantare. Pensiero creativo, sicuro, a volte categorico. Sai raccontare una storia in modo che tutti ascoltino; fatichi ad ammettere di aver cambiato idea.",
      "Mercurio è in domicilio ed esaltazione insieme: mente analitica, precisa, capace di classificare il caos. Scrivi bene e correggi meglio. Attenzione a non trasformare ogni pensiero in un controllo qualità.",
      "Pensi in coppia: ti serve un interlocutore per capire cosa pensi. Mente diplomatica, elegante, capace di vedere tutti i lati di una questione. Le decisioni, però, possono restare sospese a lungo.",
      "Mente investigativa: cerchi il movente dietro ogni frase. Parli poco e con precisione chirurgica, custodisci i segreti, intuisci le bugie. Le tue parole sanno ferire quanto guarire.",
      "Mercurio è in esilio: pensi in grande, a volte a scapito dei dettagli. Mente filosofica, curiosa di culture e sistemi di senso; parli con franchezza ed entusiasmo, a volte esagerando.",
      "Pensiero strutturato, strategico, scettico. Comunichi con poche parole utili e un umorismo secco. Impari lentamente e solidamente, preferisci le competenze ai talenti improvvisati.",
      "Mente originale, sistemica, spesso in anticipo sui tempi. Ragioni per principi e idee astratte; ti appassionano scienza, tecnologia, utopie. A volte la logica scavalca l'empatia.",
      "Mercurio è in esilio e in caduta: pensi per immagini, analogie, intuizioni. La logica lineare ti annoia, la poesia ti parla. Capisci più di quanto riesci a spiegare."
    ],
    venere: [
      "Venere è in esilio: ami con slancio e impazienza, ti piace conquistare e ti annoia ciò che è troppo facile. Gusto per lo stile audace e i colori vivi. In amore serve spazio per la sfida.",
      "Venere è a casa: sensualità lenta, fedeltà, un gusto infallibile per la qualità. Ami attraverso i cinque sensi: cibo, profumo, pelle, musica. La gelosia è la tassa sul tuo attaccamento.",
      "Ami con la mente: la seduzione passa dalla conversazione, dall'ironia, dai messaggi alle due di notte. Ti servono varietà e leggerezza; la noia è il vero tradimento.",
      "Ami prendendoti cura: cucinare, ricordare, proteggere. Cerchi un legame che somigli a una casa. Sei sensibile al minimo raffreddamento e tendi a ritirarti per paura del rifiuto.",
      "Ami in grande e desideri essere ricambiato con la stessa grandezza: gesti, dediche, lealtà dichiarata. Gusto per il lusso e il teatro; l'amore per te è una forma di creazione.",
      "Venere è in caduta: ami con discrezione e attraverso dettagli concreti, ricordando ciò di cui l'altro ha bisogno prima che lo chieda. Fatichi a lasciarti andare finché non ti senti al sicuro.",
      "Venere è a casa: romantica, raffinata, diplomatica. Ami la bellezza delle forme e la reciprocità. La coppia è per te uno spazio estetico ed etico insieme.",
      "Venere è in esilio: ami in modo totale, magnetico, a volte possessivo. Le relazioni tiepide non ti interessano: cerchi fusione, verità, intensità. Il tradimento è imperdonabile.",
      "Ami la libertà quanto la persona amata. Ti attraggono stranieri, avventure, menti diverse dalla tua. Porti generosità e allegria, ma le gabbie dorate ti fanno scappare.",
      "Ami con serietà e lungimiranza: lenta a concedersi, Venere qui costruisce legami che durano decenni. Gusto classico e sobrio per le cose che invecchiano bene.",
      "Ami in modo anticonvenzionale: l'amicizia è la base di tutto, la libertà una condizione. Ti attrae chi è diverso e imprevedibile; la gelosia ti spaventa più della distanza.",
      "Venere è in esaltazione: amore romantico, compassionevole, quasi mistico. Sai amare senza condizioni e vedere il meglio negli altri. Il rischio è idealizzare chi non lo merita."
    ],
    marte: [
      "Marte è a casa: energia esplosiva, competitiva, diretta. Agisci d'istinto e reagisci subito; la rabbia arriva forte e se ne va in fretta. Perfetto per iniziare, meno per concludere.",
      "Marte è in esilio: lento ad accendersi, impossibile da fermare. Agisci con costanza e determinazione, difendi ciò che possiedi. Quando la rabbia arriva davvero, è un terremoto.",
      "Agisci con la parola e con l'intelligenza: dibattiti, battute, mille progetti in parallelo. L'energia è nervosa e discontinua; il rischio è disperderti in troppe direzioni.",
      "Marte è in caduta: l'aggressività si muove in modo indiretto, protettivo, a volte passivo. Combatti con ferocia per chi ami e per la tua casa, ma fatichi a farlo per te.",
      "Agisci con orgoglio, generosità e senso dello spettacolo. L'energia è calda, creativa, sostenuta dal cuore. Sei una guida naturale; l'umiliazione è l'unica cosa che non perdoni.",
      "Energia precisa, metodica, orientata al servizio. Lavori sodo e bene, e sai trasformare l'irritazione in efficienza. Attenzione a non disperdere la forza in mille piccoli dettagli.",
      "Marte è in esilio: agisci in relazione agli altri e cerchi consenso prima di muoverti. Combatti per la giustizia e per la bellezza; la rabbia diretta ti mette a disagio.",
      "Marte è a casa per tradizione: energia profonda, strategica, inesauribile. Non dimentichi, non molli, sai aspettare il momento giusto. Il desiderio è intenso e totale.",
      "Energia entusiasta, avventurosa, idealista. Combatti per le tue convinzioni e per la libertà; ti muovi meglio con un grande obiettivo all'orizzonte. Pazienza non pervenuta.",
      "Marte è in esaltazione: energia disciplinata, ambiziosa, inarrestabile nel lungo periodo. Sai incanalare la forza in obiettivi concreti. La rabbia diventa fredda e strategica.",
      "Agisci in modo indipendente e anticonvenzionale, spesso per una causa collettiva. L'energia è intellettuale, ribelle, a scatti. Non sopporti ordini che non capisci.",
      "Energia fluida, intuitiva, a volte sfuggente. Agisci per ispirazione più che per piano e sai muoverti tra gli ostacoli come l'acqua. Il rischio è evitare il conflitto finché non esplode."
    ],
    giove: [
      "La fortuna arriva quando osi per primo: cresci attraverso l'iniziativa, il coraggio, le partenze.",
      "Abbondanza materiale e sensoriale: cresci costruendo sicurezza con pazienza, e la fortuna premia la costanza.",
      "Giove è in esilio: ti espandi attraverso idee, contatti, viaggi brevi. Il rischio è disperdere la fortuna in troppi rivoli.",
      "Giove è in esaltazione: generosità emotiva, protezione, fortuna legata alla famiglia, alla casa, alle radici.",
      "Magnanimità e fiducia creativa: cresci quando ti esprimi con il cuore e quando hai il coraggio di farti vedere.",
      "Giove è in esilio: la fortuna sta nei dettagli, nel lavoro ben fatto, nella cura quotidiana.",
      "Cresci attraverso le relazioni, i contratti, la bellezza condivisa: gli altri sono la tua fortuna.",
      "Ti espandi attraverso la profondità: risorse condivise, psicologia, crisi da cui esci più ricco di senso.",
      "Giove è a casa: ottimismo, saggezza, viaggi e studi capaci di cambiarti la vita.",
      "Giove è in caduta: la fortuna è costruita, non regalata. Cresci con disciplina e premi tardivi ma solidi.",
      "Fiducia nel futuro e nella comunità: la fortuna passa da amicizie, gruppi, idee nuove.",
      "Giove è a casa per tradizione: compassione, fede, generosità senza confini, una protezione invisibile."
    ],
    saturno: [
      "Saturno è in caduta: impari a dosare l'impulso, e la maturità arriva imparando a fare da te.",
      "La lezione riguarda la sicurezza materiale e il valore personale: costruisci lentamente ciò che nessuno potrà toglierti.",
      "Disciplina mentale: impari a pensare con rigore, a pesare le parole, a studiare a lungo una cosa sola.",
      "Saturno è in esilio: lezioni legate alla famiglia e al bisogno di protezione emotiva, imparando a essere casa per te.",
      "Saturno è in esilio: la sfida è esprimerti senza paura del giudizio; la creatività chiede coraggio e mestiere.",
      "Perfezionismo e senso del dovere: la maturità sta nell'accettare l'imperfetto e nel lavoro ben fatto, non impeccabile.",
      "Saturno è in esaltazione: senso di giustizia, relazioni serie, impegni pensati per durare.",
      "Lezioni sul controllo e sulla fiducia: trasformi la paura in una forza quieta e inattaccabile.",
      "Le tue convinzioni vengono messe alla prova finché non diventano una filosofia solida e tua.",
      "Saturno è a casa: ambizione strutturata, responsabilità precoci, una tenuta fuori dal comune.",
      "Saturno è a casa per tradizione: disciplina messa al servizio di un'idea collettiva e di un futuro migliore.",
      "Impari a dare forma ai sogni e a tracciare confini sani tra empatia e sacrificio."
    ],
    urano: ['la rivoluzione dell\'individuo e del coraggio personale', 'una rivoluzione del denaro, del corpo e del rapporto con la terra', 'una rivoluzione delle comunicazioni e del sapere', 'nuovi modelli di famiglia e di appartenenza', 'la libertà creativa ed espressiva', 'innovazioni nel lavoro, nei rituali quotidiani e nella salute', 'nuove forme di coppia e di patto', 'tabù infranti su sesso, potere e morte', 'una rivoluzione delle idee, delle fedi e dei viaggi', 'una scossa alle istituzioni e alle carriere', 'Urano è a casa: una visione tecnologica, collettiva, futurista', 'un risveglio spirituale e artistico'],
    nettuno: ["ideali combattivi e una spiritualità d'azione", 'il sogno di una bellezza naturale e di una sicurezza duratura', 'immaginazione verbale e sogni fatti di parole e reti', 'il sogno della patria e della famiglia', 'il fascino del glamour e del grande spettacolo', "l'idealismo del servizio e della cura", "il sogno dell'amore romantico e della pace", "l'attrazione per l'occulto, l'intensità e la psiche", 'una ricerca spirituale fatta di viaggi interiori ed esteriori', 'la dissoluzione delle vecchie strutture e il sogno di nuove', 'utopie collettive e sogni digitali', 'Nettuno è a casa: sensibilità oceanica e immaginazione senza bordi'],
    plutone: ["la trasformazione dell'individuo e della volontà", 'la trasformazione del valore e delle risorse', "la trasformazione dell'informazione e del linguaggio", 'la trasformazione della famiglia e della nazione', "il potere dell'individuo e dell'espressione di sé", 'la trasformazione del lavoro, della tecnica e della salute', 'la trasformazione delle relazioni e del contratto sociale', 'Plutone è a casa: intensità, tabù svelati, rinascite profonde', 'la crisi e la rinascita delle credenze', 'la trasformazione del potere e delle istituzioni', 'una rivoluzione delle reti e del collettivo', 'la dissoluzione dei confini e una spiritualità nuova'],
    nodo: [
      "Cresci imparando l'autonomia e il coraggio di scegliere per te, lasciando la dipendenza dal consenso altrui.",
      'Cresci imparando la semplicità, il valore delle cose lente e la stabilità, lasciando le crisi come abitudine.',
      "Cresci imparando la curiosità, l'ascolto e le domande, lasciando le verità già pronte.",
      "Cresci imparando la vulnerabilità e la cura, lasciando l'armatura del controllo e del ruolo pubblico.",
      'Cresci imparando a brillare e a creare per gioia, lasciando la protezione anonima del gruppo.',
      "Cresci imparando l'ordine, il servizio e la cura del corpo, lasciando la fuga nel sogno.",
      'Cresci imparando la collaborazione e la diplomazia, lasciando il fare tutto da te.',
      "Cresci imparando l'intimità profonda e la trasformazione, lasciando l'attaccamento al comfort.",
      'Cresci imparando la fiducia e una visione più ampia, lasciando la dispersione nei dettagli e nelle chiacchiere.',
      "Cresci imparando la responsabilità e l'ambizione, lasciando la nostalgia del nido.",
      'Cresci imparando a servire una causa collettiva, lasciando il bisogno di essere al centro.',
      'Cresci imparando la resa, la fede e la compassione, lasciando il perfezionismo e il controllo.'
    ]
  };

  const CASE = [
    { t: 'Il sé e il corpo', dove: 'nella tua persona, nel corpo e nel modo in cui ti presenti', testo: "È la soglia del tema: temperamento, vitalità, la prima impressione che lasci. Ciò che vive qui si vede subito, anche quando vorresti nasconderlo." },
    { t: 'Il denaro e il valore', dove: 'nelle risorse, nel denaro e nel senso del tuo valore', testo: "Parla di ciò che possiedi e di ciò che sai fare con le tue mani: guadagni, talenti, autostima. È la casa della sicurezza concreta." },
    { t: 'La parola e i vicini', dove: 'nella comunicazione, negli studi, con fratelli, sorelle e vicini', testo: "Il territorio della mente quotidiana: conversazioni, messaggi, brevi viaggi, apprendimento. Il quartiere come piccolo universo." },
    { t: 'Le radici', dove: 'nella casa, nella famiglia e nelle origini', testo: "Il fondo del cielo: la casa dove sei cresciuto e quella che costruisci, la memoria familiare, ciò che ti fa sentire al sicuro." },
    { t: 'Il piacere e la creazione', dove: "nell'amore, nel gioco, nella creatività e nei figli", testo: "La casa della gioia: flirt, arte, vacanze, rischi presi per divertimento. Ciò che crei perché ti fa battere il cuore." },
    { t: 'Il quotidiano e la salute', dove: 'nel lavoro di ogni giorno, nelle abitudini e nella salute', testo: "Routine, colleghi, animali domestici, il corpo come strumento. Qui si impara che la vita è fatta soprattutto di martedì." },
    { t: "L'altro", dove: 'nella coppia, nei soci e negli incontri decisivi', testo: "Il punto opposto all'Ascendente: chi ti attrae, chi ti completa, chi ti sfida. Contratti, matrimoni, avversari dichiarati." },
    { t: 'Le profondità', dove: 'nelle risorse condivise, nella sessualità e nelle trasformazioni', testo: "Eredità, debiti, intimità, crisi. La casa dove si muore un po' per rinascere: psicologia, segreti, potere condiviso." },
    { t: "L'orizzonte", dove: 'nei viaggi, negli studi superiori e nella ricerca di senso', testo: "Università, lingue straniere, fede, filosofia, editoria. Tutto ciò che allarga la mappa del mondo che conosci." },
    { t: 'La vocazione', dove: "nella carriera, nell'immagine pubblica e nelle ambizioni", testo: "La cima del cielo: reputazione, mestiere, ciò per cui vuoi essere ricordato. Il tuo contributo visibile al mondo." },
    { t: 'Le alleanze', dove: 'nelle amicizie, nei gruppi e nei progetti futuri', testo: "Amici, reti, comunità, speranze. La casa dei sogni condivisi e delle persone che scegli come famiglia." },
    { t: 'Il nascosto', dove: "nell'inconscio, nella solitudine e dietro le quinte", testo: "Ritiri, sogni, ospedali e monasteri, ciò che non mostri. La casa più spirituale: qui si custodisce e si lascia andare." }
  ];
  CASE[3].testo = "Il fondo del cielo: la casa dell'infanzia e quella che costruisci, la memoria familiare, ciò che ti fa sentire al sicuro.";
  CASE[9].testo = "La cima del cielo: reputazione, mestiere, ciò per cui vorresti essere ricordato. Il tuo contributo visibile al mondo.";

  const ASPETTI = {
    cong: { n: 'Congiunzione', ang: 0, natura: 'fusione', tono: 0, frase: (a, b) => `${a} e ${b} sono legati a doppio filo: dove si muove l'uno si muove anche l'altro. È un punto di forte concentrazione del tema, una firma personale.` },
    sest: { n: 'Sestile', ang: 60, natura: 'opportunità', tono: 1, frase: (a, b) => `${a} e ${b} collaborano volentieri: basta una piccola spinta, un'occasione colta, perché si aiutino a vicenda.` },
    quad: { n: 'Quadratura', ang: 90, natura: 'tensione', tono: -1, frase: (a, b) => `${a} e ${b} si contendono lo spazio. Ne nasce un attrito che può logorare o diventare il tuo motore più potente: la crescita passa da qui.` },
    trig: { n: 'Trigono', ang: 120, natura: 'armonia', tono: 1, frase: (a, b) => `${a} e ${b} scorrono insieme con naturalezza: è un talento innato, quasi invisibile, che vale la pena usare con consapevolezza.` },
    quin: { n: 'Quinconce', ang: 150, natura: 'aggiustamento', tono: -0.5, frase: (a, b) => `${a} e ${b} parlano lingue diverse: chiedono aggiustamenti continui, piccoli compromessi, un'attenzione costante.` },
    opp: { n: 'Opposizione', ang: 180, natura: 'polarità', tono: -1, frase: (a, b) => `${a} e ${b} si fronteggiano come due estremi: tendi a oscillare o ad attribuire uno dei due agli altri. La maturità sta nel tenerli entrambi.` }
  };

  const COPPIE = {
    'sole|luna': { c: "La nascita cade vicino a una Luna nuova: identità compatta, istintiva, centrata su un unico grande desiderio.", a: 'Volontà e bisogni vanno d\'accordo: ciò che vuoi e ciò che ti fa stare bene coincidono spesso.', t: 'Ciò che vuoi e ciò di cui hai bisogno tirano in direzioni diverse: un dialogo interiore da curare con pazienza.' },
    'sole|saturno': { c: 'Serietà precoce e una resistenza enorme: il tempo lavora per te.', a: 'Disciplina naturale, autorevolezza, capacità di durare.', t: 'Un senso di inadeguatezza da trasformare in maestria: la fiducia si costruisce con gli anni, e regge.' },
    'luna|saturno': { c: 'Emozioni sorvegliate, imparate presto a contenere: la tenerezza è un territorio da riconquistare.', a: 'Emozioni stabili e affidabili, una capacità rara di proteggere.', t: 'Una certa freddezza appresa presto: concederti tenerezza è un lavoro, bellissimo, da fare.' },
    'venere|marte': { c: 'Sensualità e carisma: desiderio e affetto si fondono in un magnetismo evidente.', a: 'Equilibrio tra dare e prendere in amore, fascino naturale.', t: 'Passione intensa e conflittuale: ti attrae ciò che ti sfida.' },
    'sole|giove': { c: 'Un ottimismo radioso e una fiducia che apre porte.', a: 'Fiducia, generosità e una certa fortuna naturale.', t: 'Tendenza all\'eccesso e alle promesse troppo grandi.' },
    'luna|plutone': { c: 'Emozioni vulcaniche e un istinto psicologico infallibile.', a: 'Profondità emotiva e capacità di rigenerarti dopo ogni crisi.', t: 'Emozioni estreme e bisogno di controllo nei legami intimi.' },
    'venere|plutone': { c: 'Amori totalizzanti, magnetismo irresistibile.', a: 'Amore trasformativo, fascino che lascia il segno.', t: 'Amori ossessivi e gelosie: legami che cambiano per sempre.' },
    'mercurio|nettuno': { c: 'Mente visionaria, porosa, poetica.', a: 'Immaginazione verbale, intuito, talento poetico.', t: 'Distrazione e fraintendimenti: scrivi le cose importanti.' },
    'marte|saturno': { c: 'Forza trattenuta che diventa resistenza ostinata.', a: 'Resistenza e disciplina nell\'azione.', t: 'Frustrazione ed energia bloccata che chiedono strategia, non forza bruta.' },
    'sole|urano': { c: 'Originalità evidente, carisma eccentrico.', a: 'Intuizioni improvvise e un carisma fuori dal comune.', t: 'Un bisogno di libertà che rompe gli equilibri, anche i tuoi.' },
    'venere|urano': { c: 'Gusto originale, amori fuori dagli schemi.', a: 'Amori liberi e creativi, fascino imprevedibile.', t: 'Attrazione per l\'instabile: colpi di fulmine e fughe improvvise.' },
    'luna|nettuno': { c: 'Sensibilità medianica, empatia senza bordi.', a: 'Empatia, immaginazione, sensibilità artistica.', t: 'Confini emotivi porosi e tendenza a idealizzare chi ami.' },
    'sole|plutone': { c: 'Volontà intensa e magnetica, capacità di rinascere.', a: 'Forza di volontà e una notevole capacità di rinascita.', t: 'Lotte di potere e trasformazioni profonde dell\'identità.' },
    'mercurio|saturno': { c: 'Mente seria, profonda, lenta e precisa.', a: 'Mente strutturata e affidabile, pensiero che dura.', t: 'Autocritica nel pensare e nel parlare: la tua voce merita fiducia.' },
    'luna|venere': { c: 'Dolcezza, grazia e un bisogno di armonia che si vede.', a: 'Affettuosità naturale e un dono per la bellezza domestica.', t: 'Bisogno d\'affetto e desiderio di piacere non sempre coincidono.' },
    'marte|plutone': { c: 'Forza enorme, quasi inesauribile.', a: 'Determinazione e capacità di rigenerare le energie.', t: 'Una rabbia potente da incanalare in imprese all\'altezza.' },
    'sole|marte': { c: 'Vitalità, coraggio, un fuoco evidente.', a: 'Vitalità e coraggio a disposizione della volontà.', t: 'Impulsività e conflitti, energia che chiede una direzione.' },
    'luna|marte': { c: 'Reazioni immediate e un istinto di difesa fortissimo.', a: 'Coraggio emotivo e reazioni pronte.', t: 'Irritabilità ed emozioni che si accendono in un attimo.' },
    'giove|saturno': { c: 'Senso della realtà e grandi visioni nella stessa mano.', a: 'Equilibrio tra espansione e prudenza.', t: 'Un\'oscillazione costante tra slancio e freno.' },
    'sole|mercurio': { c: 'Mente e identità coincidono: pensi ciò che sei, e lo dici.', a: '', t: '' },
    'mercurio|venere': { c: 'Parola gentile, gusto per le lettere e per il bello.', a: 'Grazia nel parlare e nello scrivere.', t: '' },
    'sole|venere': { c: 'Fascino e gusto estetico al centro dell\'identità.', a: '', t: '' },
    'sole|nettuno': { c: 'Identità sognante, sensibile, artistica.', a: 'Immaginazione e compassione al servizio della volontà.', t: 'Confusione sull\'identità: chiarezza e confini sono medicine.' },
    'luna|urano': { c: 'Emozioni elettriche, bisogno di libertà affettiva.', a: 'Intuizione emotiva e apertura al nuovo.', t: 'Sbalzi d\'umore e bisogno di spazio improvviso.' },
    'venere|saturno': { c: 'Amore serio, fedele, a volte timoroso.', a: 'Lealtà e legami che durano.', t: 'Paura del rifiuto: l\'amore va concesso a te prima che agli altri.' },
    'venere|nettuno': { c: 'Amore romantico e un gusto da sognatore.', a: 'Romanticismo e talento artistico.', t: 'Illusioni amorose: guarda le persone come sono.' },
    'marte|urano': { c: 'Energia elettrica, scatti improvvisi.', a: 'Coraggio innovativo e riflessi rapidi.', t: 'Impulsi improvvisi: attenzione a fretta e incidenti.' },
    'marte|nettuno': { c: 'Azione ispirata, a volte confusa.', a: 'Azione ispirata e compassionevole.', t: 'Energia dispersa: chiarisci cosa vuoi davvero.' },
    'mercurio|urano': { c: 'Mente geniale e veloce.', a: 'Intuizioni brillanti e originali.', t: 'Nervosismo e pensieri a scatti.' },
    'mercurio|plutone': { c: 'Mente penetrante, da investigatore.', a: 'Pensiero profondo e persuasivo.', t: 'Ossessioni mentali e parole taglienti.' },
    'luna|giove': { c: 'Generosità emotiva e ottimismo.', a: 'Calore e protezione naturale.', t: 'Eccessi emotivi e promesse di cuore troppo grandi.' },
    'venere|giove': { c: 'Grazia, abbondanza, gusto per la festa.', a: 'Fortuna in amore e nella bellezza.', t: 'Indulgenza ed eccessi piacevoli.' }
  };

  const DIGNITA = {
    domicilio: 'In domicilio: il pianeta è a casa sua ed esprime la propria natura con pienezza e naturalezza.',
    esaltazione: 'In esaltazione: il pianeta è un ospite d\'onore; la sua parte migliore viene amplificata.',
    esilio: 'In esilio: il pianeta lavora in territorio straniero e deve inventarsi strade meno ovvie, spesso più originali.',
    caduta: 'In caduta: il pianeta si sente fuori posto e tende a esprimersi con fatica; la consapevolezza lo trasforma in una risorsa sottile.'
  };
  const DOMICILI = { sole: [4], luna: [3], mercurio: [2, 5], venere: [1, 6], marte: [0, 7], giove: [8, 11], saturno: [9, 10], urano: [10], nettuno: [11], plutone: [7] };
  const ESALT = { sole: 0, luna: 1, mercurio: 5, venere: 11, marte: 9, giove: 3, saturno: 6 };
  function dignita(k, s) {
    if (DOMICILI[k]?.includes(s)) return 'domicilio';
    if (ESALT[k] === s) return 'esaltazione';
    if (DOMICILI[k]?.some(d => (d + 6) % 12 === s)) return 'esilio';
    if (ESALT[k] !== undefined && (ESALT[k] + 6) % 12 === s) return 'caduta';
    return '';
  }

  const FASI = [
    { n: 'Luna nuova', v: 'Semina', t: "Il cielo è buio e fertile. È il momento delle intenzioni: scrivile, non annunciarle. Ciò che pianti ora cresce in silenzio." },
    { n: 'Luna crescente', v: 'Costruisci', t: "La luce torna e con lei la voglia di fare. Primi passi concreti, piccole prove, telefonate da fare." },
    { n: 'Primo quarto', v: 'Decidi', t: "Metà luce, metà ombra: arriva il primo ostacolo. Non è un segnale di stop, è una domanda: quanto lo vuoi?" },
    { n: 'Gibbosa crescente', v: 'Rifinisci', t: "Quasi piena: è il momento di correggere, lucidare, aggiustare il tiro prima del culmine." },
    { n: 'Luna piena', v: 'Raccogli', t: "Tutto è illuminato, anche ciò che preferiresti non vedere. Emozioni alte, verità che emergono, feste e lacrime." },
    { n: 'Gibbosa calante', v: 'Condividi', t: "Dopo il culmine viene il racconto: insegna, ringrazia, distribuisci ciò che hai raccolto." },
    { n: 'Ultimo quarto', v: 'Lascia', t: "Crisi di coscienza: cosa non ti serve più? Sgombra, chiudi, perdona. Fai spazio." },
    { n: 'Luna balsamica', v: 'Riposa', t: "L'ultima falce prima del buio. Dormi di più, sogna, ritirati. Il nuovo ciclo si prepara nel riposo." }
  ];

  const LUNA_OGGI = [
    'La Luna in Ariete accende la giornata collettiva: impulsi, inizi, poca pazienza. Bene lo sport e le decisioni rapide, male le discussioni a stomaco vuoto.',
    'La Luna in Toro rallenta tutto e lo rende più dolce: corpo, cibo, piaceri semplici. Giornata buona per costruire e per non cambiare idea.',
    'La Luna in Gemelli moltiplica messaggi, incontri e distrazioni. Curiosità alta, concentrazione bassa: scegli due cose e falle bene.',
    'La Luna in Cancro, a casa sua, porta l\'umore collettivo verso l\'intimità: nostalgia, cucina, famiglia. La sensibilità è a fior di pelle.',
    'La Luna in Leone chiede palcoscenico, calore e riconoscimento. Giornata generosa e un po\' teatrale: fatti vedere e fai sentire visto qualcuno.',
    'La Luna in Vergine mette ordine: liste, pulizie, piccoli miglioramenti. Ottima per il lavoro preciso, meno per i romanticismi.',
    'La Luna in Bilancia cerca armonia, bellezza e compagnia. Si media, si ricuce, si esce a cena. Evita le decisioni da sola o da solo: oggi si pensa in coppia.',
    'La Luna in Scorpione abbassa le luci e alza l\'intensità: segreti, desideri, verità dette sottovoce. Giornata potente, non leggera.',
    'La Luna in Sagittario apre le finestre: voglia di partire, di ridere, di capire il senso. Ottimismo contagioso, promesse da non prendere alla lettera.',
    'La Luna in Capricorno fa sul serio: ambizione, responsabilità, emozioni tenute in ordine. Giornata produttiva, un po\' fredda.',
    'La Luna in Acquario raffredda e illumina: amicizie, idee, piccole ribellioni. Le emozioni passano dalla testa, e va bene così.',
    'La Luna in Pesci scioglie i contorni: sogni, intuizioni, stanchezza dolce. Bene arte, musica e acqua; male le scadenze.'
  ];
  LUNA_OGGI[6] = 'La Luna in Bilancia cerca armonia, bellezza e compagnia. Si media, si ricuce, si esce a cena. Le decisioni oggi si prendono meglio in due.';

  const RETRO = {
    mercurio: 'Mercurio retrogrado: rileggi, ricontrolla, ritorna. Ottimo per rivedere progetti e ritrovare persone; meno per firmare al buio.',
    venere: 'Venere retrograda: tornano ex, gusti dimenticati, domande sul valore. Non è il momento ideale per stravolgere il look.',
    marte: 'Marte retrogrado: l\'energia si ripiega. Frustrazioni utili per capire dove stai spingendo invano.',
    giove: 'Giove retrogrado: la crescita diventa interiore, la fortuna si rivede da dentro.',
    saturno: 'Saturno retrogrado: si ripassano le lezioni e i doveri lasciati a metà.',
    urano: 'Urano retrogrado: le rivoluzioni si preparano in segreto.',
    nettuno: 'Nettuno retrogrado: la nebbia si alza un poco, le illusioni si vedono meglio.',
    plutone: 'Plutone retrogrado: la trasformazione scende sotto terra, nelle radici.'
  };

  const ELEMENTI = {
    fuoco: { n: 'Fuoco', dom: 'Il fuoco domina: entusiasmo, iniziativa, bisogno di accendere le cose e le persone.', car: "Poco fuoco: l'entusiasmo va coltivato; il movimento fisico e le piccole sfide aiutano." },
    terra: { n: 'Terra', dom: 'La terra domina: concretezza, pazienza, un senso infallibile della realtà.', car: 'Poca terra: il corpo e le abitudini concrete diventano medicina.' },
    aria: { n: 'Aria', dom: "L'aria domina: idee, relazioni, parole. Vivi molto nella mente e nei legami.", car: 'Poca aria: prendere distanza e dare un nome a ciò che senti è un esercizio prezioso.' },
    acqua: { n: 'Acqua', dom: "L'acqua domina: sensibilità, memoria, intuito. Senti prima di capire.", car: 'Poca acqua: le emozioni ci sono, ma chiedono tempo per farsi riconoscere.' }
  };
  const MODALITA = {
    cardinale: { n: 'Cardinale', dom: 'Prevale la modalità cardinale: sai avviare, aprire strade, prendere iniziative.' },
    fisso: { n: 'Fissa', dom: 'Prevale la modalità fissa: sai tenere, consolidare, resistere nel tempo.' },
    mobile: { n: 'Mobile', dom: 'Prevale la modalità mobile: sai adattarti, tradurre, trasformare.' }
  };

  const AFORISMI = {
    a: [
      'Oggi la gentilezza ti apre più porte della strategia.', 'Ciò che cerchi sta già camminando verso di te, con passo lento.',
      'Hai il permesso di godertela senza prima meritarla.', 'La fortuna è un\'abitudine: prendila oggi.',
      'Dì sì a qualcosa di piccolo e luminoso.', 'Il tuo fascino oggi non fa rumore, ma si sente.',
      'Le cose semplici sono pronte a sembrarti eccezionali.', 'Sei più amabile di quanto ti racconti lo specchio al mattino.',
      'Un invito accettato può cambiare il colore della settimana.', 'Lascia che qualcuno ti offra il caffè.',
      'Il tempo oggi è dalla tua parte. Non sprecarlo a dubitare.', 'Basta un passo, e il posto diventa quello giusto.',
      'La tua voce ha il volume perfetto, oggi.', 'Fai pace con una cosa che avevi deciso di odiare.',
      'Oggi i ponti reggono il peso.', 'C\'è oro nel quotidiano. Guarda in basso.'
    ],
    t: [
      'Non tutto ciò che è urgente è importante.', 'La rabbia è un\'informazione, non un\'istruzione.',
      'Il tuo silenzio sta già parlando: scegli cosa dice.', 'Una porta chiusa resta comunque una porta.',
      'Non devi vincere questa conversazione.', 'Ciò che rimandi ti aspetta con pazienza, non con rancore.',
      'Oggi il limite è il tuo insegnante più severo e più onesto.', 'La stanchezza è una lettera: aprila.',
      'Chi ti mette alla prova ti sta anche prendendo sul serio.', 'Il controllo è una coperta troppo corta.',
      'Non confondere la nostalgia con un piano.', 'Il disordine fuori chiede ordine dentro, non il contrario.',
      'Rispondi domani. Oggi ascolta.', 'La pressione fa i diamanti, ma anche le crepe: scegli.',
      'Puoi avere ragione o avere pace. Oggi forse non entrambe.', 'La voglia di fuggire indica esattamente dove restare.'
    ],
    n: [
      'Non tutto ciò che è lento è fermo.', 'Lascia che qualcuno ti veda a metà dell\'opera.',
      'Il desiderio non è un difetto di progettazione.', 'Oggi conta più la domanda della risposta.',
      'Sei una stanza con molte finestre: aprine una.', 'Il dettaglio che ignori è quello che ti cerca.',
      'Riposare è un verbo attivo.', 'Ciò che ripeti diventa ciò che sei.',
      'La curiosità è una forma di coraggio educato.', 'Scrivi a mano qualcosa che vuoi ricordare.',
      'L\'abitudine è un rito che ha dimenticato il suo dio.', 'Ogni cassetto riordinato è una piccola preghiera.',
      'Oggi l\'intuito è più veloce della logica, non più saggio.', 'Qualcuno ti pensa con affetto. Non saprai mai chi.',
      'Concediti la bellezza senza chiedere il permesso.', 'Ascolta la canzone fino alla fine.'
    ]
  };

  const SI = {
    fuoco: ['iniziare', 'il rossetto rosso', 'dire la cosa ovvia', 'correre all\'alba', 'i biglietti dell\'ultimo minuto', 'le spezie', 'il primo ballo', 'brindare a te', 'una sfida amichevole', 'il sole in faccia'],
    terra: ['il velluto', 'il pane caldo', 'il conto in ordine', 'i fiori di stagione', 'camminare scalzi', 'un bagno lungo', 'il lino stirato', 'piantare qualcosa', 'dormire otto ore', 'la spesa al mercato'],
    aria: ['le lettere scritte a mano', 'un museo in solitudine', 'le parole nuove', 'telefonare invece di scrivere', 'la finestra aperta', 'un libro di poesie', 'le domande ingenue', 'le mappe', 'un caffè con chi non vedi da anni', 'cambiare tragitto'],
    acqua: ['piangere al cinema', 'il mare d\'inverno', 'le zuppe', 'chiamare casa', 'le candele', 'sognare a occhi aperti', 'le canzoni vecchie', 'un tè con chi ti conosce da sempre', 'il bagno con il sale', 'dire ti voglio bene per primo']
  };
  const NO = {
    fuoco: ['le guerre di principio', 'rispondere di getto', 'la terza tazza di caffè', 'competere con chi ami', 'comprare per noia', 'promettere troppo', 'guidare con rabbia', 'l\'ultima parola'],
    terra: ['l\'acquisto impulsivo', 'la pigrizia travestita da pace', 'il perfezionismo', 'saltare la cena', 'il frigo aperto per noia', 'il lavoro dopo le nove di sera', 'le abitudini che non scegli più', 'contare le calorie dei sentimenti'],
    aria: ['gli screenshot', 'le chat di gruppo', 'lo scroll prima di dormire', 'spiegare troppo', 'le promesse vaghe', 'il sarcasmo', 'avere un\'opinione su tutto', 'leggere i commenti'],
    acqua: ['rileggere vecchi messaggi', 'la gelosia retroattiva', 'assorbire i drammi altrui', 'il vino come anestesia', 'controllare il profilo dell\'ex', 'salvare chi non vuole essere salvato', 'il silenzio punitivo', 'l\'autocommiserazione']
  };
  const SI_TONO = { a: ['dire sì', 'gli inviti', 'il dessert', 'farti fotografare'], t: ['il silenzio strategico', 'camminare prima di decidere', 'un no gentile', 'la palestra'] };
  const NO_TONO = { a: ['la falsa modestia', 'rimandare il piacere'], t: ['le firme frettolose', 'i processi alle intenzioni', 'i messaggi dopo mezzanotte'] };

  const VERBI_TR = { cong: 'abbraccia', sest: 'stuzzica', trig: 'sostiene', quad: 'mette alla prova', opp: 'fronteggia' };
  const CONSIGLI = {
    luna: { a: 'Segui l\'umore: oggi sa dove andare.', t: 'Non prendere decisioni sull\'onda di un\'emozione di passaggio.' },
    sole: { a: 'Fatti vedere: la luce oggi ti trova bene.', t: 'Non tutto ruota attorno a te, ed è un sollievo.' },
    mercurio: { a: 'Scrivi quel messaggio, fai quella telefonata.', t: 'Rileggi prima di inviare. Due volte.' },
    venere: { a: 'Concediti un piacere e una gentilezza da regalare.', t: 'Non comprare affetto con regali o concessioni.' },
    marte: { a: 'Muoviti: oggi l\'energia è un alleato.', t: 'Sfoga in movimento ciò che non vuoi dire con rabbia.' },
    giove: { a: 'Pensa in grande: le porte sono socchiuse.', t: 'Attenzione agli eccessi: di cibo, di spese, di promesse.' },
    saturno: { a: 'Costruisci qualcosa che duri: oggi il lavoro paga.', t: 'Accetta il limite: è la forma che darà valore al contenuto.' },
    urano: { a: 'Prova qualcosa di nuovo, anche minuscolo.', t: 'Lascia spazio all\'imprevisto invece di combatterlo.' },
    nettuno: { a: 'Ascolta i sogni e l\'arte: parlano di te.', t: 'Verifica i fatti prima di fidarti delle impressioni.' },
    plutone: { a: 'Lascia andare ciò che hai già superato.', t: 'Non trattenere per paura: la trasformazione avviene comunque.' }
  };

  const AREE = [
    { k: 'amore', n: 'Amore & desiderio', nat: ['venere', 'luna', 'marte'], tr: ['venere', 'marte', 'luna'], case: [5, 7, 8], col: 'var(--lilla)' },
    { k: 'lavoro', n: 'Lavoro & ambizione', nat: ['sole', 'saturno', 'mc'], tr: ['saturno', 'sole', 'giove', 'marte'], case: [6, 10, 2], col: 'var(--oro)' },
    { k: 'mente', n: 'Mente & parola', nat: ['mercurio'], tr: ['mercurio', 'urano'], case: [3, 9], col: 'var(--oliva)' },
    { k: 'corpo', n: 'Corpo & energia', nat: ['marte', 'sole', 'asc'], tr: ['marte', 'sole'], case: [1, 6], col: 'var(--sangue)' },
    { k: 'radici', n: 'Casa & radici', nat: ['luna'], tr: ['luna', 'saturno'], case: [4, 12], col: 'var(--terra)' }
  ];

  const SINASTRIA = {
    cat: [
      { k: 'attrazione', n: 'Attrazione', p: ['venere', 'marte', 'plutone', 'sole'], alto: 'Una corrente fisica evidente: ci si cerca, ci si accende, ci si ricorda.', medio: 'Un\'attrazione che cresce con la conoscenza più che al primo sguardo.', basso: 'Poca chimica immediata: il legame passa da altre strade, più quiete.' },
      { k: 'dialogo', n: 'Dialogo', p: ['mercurio'], alto: 'Le parole scorrono: conversazioni lunghe, battute che si capiscono al volo.', medio: 'Ci si capisce con un po\' di traduzione reciproca.', basso: 'Linguaggi diversi: utile chiarire spesso, e non dare nulla per scontato.' },
      { k: 'tenerezza', n: 'Tenerezza', p: ['luna', 'venere'], alto: 'Ci si sente a casa: un affetto che consola senza bisogno di spiegazioni.', medio: 'La tenerezza c\'è, ma ha bisogno di gesti chiari e di tempo.', basso: 'Bisogni emotivi diversi: imparare l\'alfabeto dell\'altro è la chiave.' },
      { k: 'durata', n: 'Durata', p: ['saturno'], alto: 'Un legame con radici: impegno, lealtà, la sensazione di poter costruire.', medio: 'Una relazione che regge se viene curata con costanza.', basso: 'Più fuoco che fondamenta: un incontro da vivere nel presente.' },
      { k: 'crescita', n: 'Crescita', p: ['giove', 'urano', 'nodo'], alto: 'Insieme vi allargate: viaggi, idee, una fortuna che si moltiplica.', medio: 'Vi stimolate a tratti: ogni tanto uno apre una finestra all\'altro.', basso: 'Pochi stimoli nuovi: tocca a voi inventarli.' }
    ]
  };

  const EVENTI = {
    ingresso: {
      sole: s => `Cambia la stagione: il Sole entra in ${s.n} e l'umore collettivo si fa ${s.modo.replace('in modo ', '')}.`,
      mercurio: s => `I pensieri cambiano registro: la mente collettiva lavora ${s.modo}.`,
      venere: s => `Cambia il gusto dell'amore: si ama e si desidera ${s.modo}.`,
      marte: s => `Cambia il modo di combattere: l'energia si muove ${s.modo}.`,
      giove: s => `Per circa un anno la fortuna parla la lingua di ${s.n}.`,
      saturno: s => `Per due anni e mezzo le prove e le responsabilità prendono il volto di ${s.n}.`,
      urano: s => `Una generazione di rivoluzioni nel segno di ${s.n}.`,
      nettuno: s => `Un sogno collettivo nuovo, nel segno di ${s.n}.`,
      plutone: s => `Una trasformazione lunga e profonda nel segno di ${s.n}.`
    },
    q: ['Luna nuova', 'Primo quarto', 'Luna piena', 'Ultimo quarto'],
    qt: ['Semina un\'intenzione legata a', 'Prendi una decisione su', 'Raccogli e lascia emergere', 'Lascia andare ciò che non serve in'],
    eclissi: { sole: 'Eclissi di Sole: un inizio che arriva senza chiedere permesso.', luna: 'Eclissi di Luna: un finale emotivo, una verità che si illumina.' }
  };

  window.Testi = { SEGNI, PIANETI, IN_SEGNO, CASE, ASPETTI, COPPIE, DIGNITA, dignita, FASI, LUNA_OGGI, RETRO, ELEMENTI, MODALITA, AFORISMI, SI, NO, SI_TONO, NO_TONO, VERBI_TR, CONSIGLI, AREE, SINASTRIA, EVENTI };
})();
