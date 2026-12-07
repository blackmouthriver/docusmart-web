// Guías del lote 6 (W-101) en italiano: textos y textos alternativos de sus capturas.
export default {
  guides: {
    'quitar-la-contrasena-de-un-pdf': {
      slug: 'togliere-la-password-da-un-pdf',
      title: 'Come togliere la password da un PDF, gratis e senza caricarlo | DocuSmart',
      description:
        'Togli la password da un PDF di cui conosci la chiave, o le restrizioni che non lasciano stampare né copiare. Gratis, senza registrazione e senza caricare il file online.',
      h1: 'Come togliere la password da un PDF',
      lead: "Estratti conto, fatture e certificati arrivano spesso con una password. Se il PDF è tuo e conosci già la chiave, qui la togli una volta sola e smetti di digitarla ogni volta che lo apri.",
      sections: [
        {
          h2: 'A cosa serve',
          body: [
            "Digitare la password ogni volta che apri un documento stanca, e alcuni programmi non la chiedono nemmeno: semplicemente non aprono il file. Ci sono anche PDF che si aprono senza problemi ma non lasciano stampare né copiare il testo. Sbloccare PDF ti dà una copia che si apre, si stampa e si copia come qualsiasi altro PDF.",
          ],
        },
        {
          h2: 'Passo passo',
          body: [
            "Apri [Sbloccare PDF](/desbloquear-pdf) e tocca per selezionare un PDF, oppure trascinalo sulla pagina. DocuSmart controlla subito che tipo di protezione ha.",
            "Se chiede una password per aprirsi, scrivila in **Password del PDF** (con l'icona dell'occhio vedi quello che scrivi) e premi **Sblocca PDF**. Vedrai **Ecco il tuo PDF sbloccato**, con l'originale e la copia affiancati, come nell'immagine.",
            "Controlla la copia, cambia il nome se vuoi e premi **Scarica**, oppure inviala con **Condividi**, **Google Drive** o **Dropbox**. Di base si chiama come l'originale, con «-sbloccato» alla fine.",
          ],
        },
        {
          h2: 'Password o restrizioni',
          body: [
            'Quando scegli il file, DocuSmart ti dice quale di questi casi è il tuo:',
            { ul: [
              "**Password di apertura**: senza di essa il PDF non si può leggere. Devi conoscerla: DocuSmart non la indovina né la aggira.",
              "**Solo restrizioni**: il PDF si apre senza password, ma non lascia stampare o copiare. Te lo segnala e basta premere **Sblocca PDF**, senza scrivere niente.",
              '**Senza protezione**: ti dice che non serve sbloccarlo.',
            ] },
            'Nei primi due casi, la copia resta senza password e senza restrizioni.',
            { tip: "Se compare «La password non è corretta.», controlla maiuscole e minuscole e che non ci siano spazi in più, e riprova. Se non la ricordi, cercala nell'email o nel messaggio con cui ti è arrivato il PDF." },
          ],
        },
        {
          h2: 'Quando conviene toglierla',
          body: [
            "Toglila dai documenti che tieni sul tuo dispositivo e apri spesso, o prima di usare un altro strumento: se convertendo, estraendo o passando l'OCR un PDF ti dice «Questo PDF ha una password», sbloccalo prima qui.",
            "Se devi inoltrare il documento per email o in chat, pensaci due volte: senza password, chiunque lo riceva può aprirlo. Puoi metterne una nuova con [Proteggere PDF](/proteger-pdf). Usa questo strumento solo con documenti tuoi o che hai il diritto di modificare.",
          ],
        },
        {
          h2: 'Il tuo PDF e la tua password non lasciano il dispositivo',
          body: [
            'Lo sblocco avviene nel tuo browser: né il PDF né la password vengono inviati a nessun server.',
          ],
        },
      ],
      steps: [
        { name: 'Scegli il PDF', text: 'Vai su docusmart.online/it/sbloccare-pdf e scegli il PDF protetto.' },
        { name: 'Scrivi la password', text: 'Solo se il PDF la chiede per aprirsi.' },
        { name: 'Sblocca', text: 'Premi Sblocca PDF.' },
        { name: 'Scarica', text: 'Controlla la copia senza password e scaricala.' },
      ],
      faq: [
        ['Posso aprire un PDF se non conosco la password?', "No. Per togliere la password di apertura devi conoscerla. Quello che si può togliere senza password sono le restrizioni di stampa e copia."],
        ["Il PDF originale viene modificato?", "No. Scarichi una copia senza password; l'originale resta com'è."],
        ['La password viene inviata da qualche parte?', 'No. Tutto avviene nel tuo browser: né il PDF né la password lasciano il tuo dispositivo.'],
      ],
    },
    'hacer-una-foto-tamano-documento': {
      slug: 'fare-una-foto-tessera',
      title: 'Come fare una foto tessera o per il passaporto, con sfondo bianco | DocuSmart',
      description:
        'Fai la tua foto per passaporto, visto, carta d\'identità o tesserino: 3,5 × 4,5 cm, 2 × 2 in o altra misura, con sfondo bianco e un foglio 10 × 15 cm da stampare. Gratis e senza caricarla.',
      h1: 'Come fare una foto tessera',
      lead: "Per il passaporto, un visto, la carta d'identità o il tesserino di lavoro ti chiedono una foto di misura esatta, quasi sempre con sfondo bianco. Qui la fai con una foto del cellulare e la lasci pronta da inviare o stampare.",
      sections: [
        {
          h2: 'A cosa serve',
          body: [
            "Andare da un fotografo richiede tempo, e molte pratiche online chiedono di caricare la foto come file. Con Foto tessera ritagli la tua foto nella proporzione esatta, cambi lo sfondo e ottieni un JPG che si stampa nella misura corretta, da solo o con più copie su un foglio.",
          ],
        },
        {
          h2: 'Passo passo',
          body: [
            "Apri [Foto tessera](/foto-tamano-documento) e tocca per scegliere un'immagine: una foto frontale, con buona luce e il viso scoperto. Va bene anche una del cellulare.",
            "In **Misura** scegli quella che ti chiedono e inquadra il viso: la testa centrata, con le spalle e un po' di spazio sopra. Trascina il riquadro o premi **Inquadra automaticamente** perché lo posizioni l'IA, come nell'immagine. Sotto vedi come verrà stampata, per esempio «35 × 45 mm (413 × 531 px a 300 dpi)».",
            "Scegli lo **Sfondo** e il **Risultato**, e premi **Crea foto**. Vedrai **Ecco la tua foto tessera**: controllala e premi **Scarica**.",
            { tip: "Se l'inquadratura automatica non trova una persona, te lo segnala: regola il riquadro a mano. Con **Ripristina** torna alla posizione iniziale." },
          ],
        },
        {
          h2: 'Quale misura scegliere',
          body: [
            { ul: [
              '**3,5 × 4,5 cm**: la più usata per passaporti e visti.',
              '**5 × 5 cm (2 × 2 in)**: quella richiesta per il visto degli Stati Uniti.',
              "**3 × 4 cm**: molte carte d'identità e tessere.",
              '**4 × 5 cm** e **2,5 × 3 cm**: altre misure frequenti.',
              "**Altra misura**: scrivi la **Larghezza (mm)** e l'**Altezza (mm)**, tra 10 e 150 mm.",
            ] },
            "Ogni ente ha le sue regole: alcuni esigono una misura, uno sfondo o un'espressione specifici. Controllale prima di creare la foto.",
          ],
        },
        {
          h2: 'Lo sfondo e il foglio da stampare',
          body: [
            { ul: [
              "**Bianco**: l'IA separa la persona dallo sfondo e ne mette uno bianco.",
              "**Colore**: lo stesso, con il **Colore dello sfondo** che scegli, per esempio azzurro.",
              "**Originale**: lascia lo sfondo della tua foto, se è già quello richiesto.",
            ] },
            "Con **Bianco**, **Colore** o **Inquadra automaticamente**, la prima volta viene scaricato il modello di IA (circa 86 MB) da docusmart.online, che resta salvato nel tuo browser per le volte successive. Con **Originale** non si scarica niente.",
            "In **Risultato**, **Foto singola** ti dà una sola foto, ideale da caricare in un modulo. **Foglio 10 × 15 cm** mette tutte le copie che entrano in carta fotografica di quel formato, con una linea leggera per ritagliare: con la misura 3,5 × 4,5 cm ne escono 8. Entrambe si salvano in JPG a 300 dpi, con la risoluzione indicata nel file, perché si stampino nella misura esatta.",
            { tip: "Quando stampi il foglio, scegli le dimensioni reali (100%) e non «adatta alla pagina», altrimenti le foto usciranno più piccole o più grandi." },
          ],
        },
        {
          h2: 'La tua foto non lascia il dispositivo',
          body: [
            "Tutto, compresa l'IA che cambia lo sfondo, avviene nel tuo browser: la foto non viene caricata su nessun server. Inoltre si eliminano i dati nascosti della foto (EXIF), come la posizione GPS.",
          ],
        },
      ],
      steps: [
        { name: 'Scegli la foto', text: 'Vai su docusmart.online/it/foto-tessera e scegli una foto frontale.' },
        { name: 'Scegli la misura', text: '3,5 × 4,5 cm, 5 × 5 cm, 3 × 4 cm o altra, e inquadra il viso.' },
        { name: 'Scegli lo sfondo', text: 'Bianco, colorato o originale, e se vuoi la foto singola o il foglio 10 × 15 cm.' },
        { name: 'Crea la foto', text: 'Premi Crea foto e scaricala.' },
      ],
      faq: [
        ['Quale misura mi serve?', "Dipende dal documento e dal Paese. 3,5 × 4,5 cm è la più usata per passaporti e visti; il visto degli Stati Uniti chiede 5 × 5 cm (2 × 2 in). Controlla sempre i requisiti dell'ente."],
        ['Quante foto escono nel foglio 10 × 15 cm?', 'Tutte quelle che entrano secondo la misura: con 3,5 × 4,5 cm sono 8. Lo strumento ti dice quante copie usciranno prima di crearlo.'],
        ['Perché la prima volta ci mette di più?', "Perché scarica il modello di IA che cambia lo sfondo. Poi resta salvato nel tuo browser. Se scegli lo sfondo Originale, non viene scaricato."],
      ],
    },
    'resumir-un-pdf': {
      slug: 'riassumere-un-pdf',
      title: 'Come riassumere un PDF: idee principali e parole chiave, gratis | DocuSmart',
      description:
        'Riassumi un PDF, un Word o un testo in pochi secondi: scegli la lunghezza, guarda le parole chiave e scarica il riassunto in .txt o Word. Gratis e senza caricare il documento.',
      h1: 'Come riassumere un PDF',
      lead: "Una relazione di 30 pagine, un articolo per la scuola, un verbale lungo: con Riassumere PDF estrai le frasi che concentrano le idee principali e decidi che cosa vale la pena leggere per intero.",
      sections: [
        {
          h2: 'A cosa serve',
          body: [
            "Non sempre c'è tempo di leggere un documento intero per sapere di che cosa parla. Un riassunto ti dà l'idea generale in un paio di minuti, ti aiuta a ripassare prima di un esame o a decidere quali parti di una relazione leggere con calma.",
          ],
        },
        {
          h2: 'Passo passo',
          body: [
            "Apri [Riassumere PDF](/resumir-pdf) e tocca per selezionare un PDF, un Word (.docx) o un .txt, oppure trascinalo sulla pagina. Se hai il testo copiato, incollalo in **Oppure incolla il testo**.",
            "Scegli la **Lunghezza del riassunto** e premi **Riassumi**. In pochi secondi compare il **Riassunto**, con quante parole aveva il documento, quante ne sono rimaste e i minuti di lettura, come nell'immagine.",
            "Sopra il riassunto vedrai le **Parole chiave**. Scegli il **Formato**, **Elenco puntato** o **Paragrafi**, e premi **Copia** oppure scaricalo in **.txt** o **Word (.docx)**.",
          ],
        },
        {
          h2: 'Quale lunghezza scegliere',
          body: [
            { ul: [
              '**Breve**: da 3 a 7 frasi, per sapere di che cosa parla.',
              '**Medio**: da 5 a 15 frasi, il punto di partenza.',
              '**Lungo**: da 8 a 30 frasi, per ripassare più nel dettaglio.',
            ] },
            "Il numero esatto dipende dalla lunghezza del documento. Se cambi la lunghezza dopo aver riassunto, il riassunto si aggiorna all'istante, senza premere di nuovo **Riassumi**.",
          ],
        },
        {
          h2: 'Come viene costruito il riassunto',
          body: [
            "È un riassunto estrattivo: DocuSmart sceglie le frasi più rappresentative del documento stesso, senza inventare testo. Le mostra nello stesso ordine in cui compaiono nell'originale e salta quelle che ripetono quasi la stessa cosa. In un PDF, inoltre, lascia fuori intestazioni, piè di pagina e numeri di pagina che si ripetono su ogni foglio.",
            "Servono almeno 20 parole; con meno, ti avvisa che non c'è abbastanza testo da riassumere.",
            { tip: 'Usalo per orientarti, non per firmare o decidere: in un contratto o una fattura, leggi per intero le parti con date, importi e condizioni.' },
          ],
        },
        {
          h2: 'Se il PDF è scansionato',
          body: [
            "Un PDF scansionato non ha testo, solo immagini delle pagine. DocuSmart lo rileva e ti offre **Riconosci e riassumi**: legge il testo con l'OCR nel tuo browser e lo riassume nello stesso passaggio. Se vuoi anche il testo completo, usa [OCR: riconoscere il testo](/ocr-pdf), e se il PDF ha già del testo, [Da PDF a testo](/pdf-a-texto).",
          ],
        },
        {
          h2: 'Il tuo documento non lascia il dispositivo',
          body: [
            "Il riassunto si fa nel tuo browser: il documento non viene caricato su nessun server né salvato. È importante con quello che di solito si riassume, come relazioni interne, contratti o appunti.",
          ],
        },
      ],
      steps: [
        { name: 'Scegli il documento', text: 'Vai su docusmart.online/it/riassumere-pdf e scegli un PDF, un Word o un .txt, oppure incolla il testo.' },
        { name: 'Scegli la lunghezza', text: 'Breve, Medio o Lungo.' },
        { name: 'Riassumi', text: 'Premi Riassumi e leggi le idee principali e le parole chiave.' },
        { name: 'Salvalo', text: 'Copialo o scaricalo in .txt o Word.' },
      ],
      faq: [
        ['Inventa del testo?', 'No. È un riassunto estrattivo: ogni frase del riassunto si trova nel documento originale.'],
        ['Funziona con i PDF scansionati?', "Sì. Premi Riconosci e riassumi: legge il testo con l'OCR nel tuo browser e lo riassume nello stesso passaggio."],
        ['Quali file accetta?', 'PDF, Word (.docx) e .txt. Puoi anche incollare il testo direttamente.'],
      ],
    },
    'poner-marca-de-agua-a-una-foto': {
      slug: 'mettere-una-filigrana-su-una-foto',
      title: 'Come mettere una filigrana su una foto: testo o logo, gratis | DocuSmart',
      description:
        "Metti il tuo nome o il tuo logo sulle tue foto: in un angolo, al centro, in diagonale o a mosaico, con la dimensione e l'opacità che vuoi, su tante insieme. Senza caricarle.",
      h1: 'Come mettere una filigrana su una foto',
      lead: "Le foto dei tuoi prodotti, di un immobile che affitti o del tuo lavoro girano su social e chat. Con una filigrana portano il tuo nome o il tuo logo, e qui la metti su tutte in una volta.",
      sections: [
        {
          h2: 'A cosa serve',
          body: [
            "Una filigrana chiarisce di chi è la foto e rende più difficile che un altro la usi come sua. Serve anche a segnare la copia di un documento che invii, per esempio con «Solo per la pratica d'affitto», perché non venga usata per altro.",
          ],
        },
        {
          h2: 'Passo passo',
          body: [
            'Apri [Filigrana sulle immagini](/marca-de-agua-imagen) e tocca per scegliere una o più immagini: JPG, PNG, WebP, HEIC, GIF o BMP.',
            "In **Marchio**, scegli **Testo** e scrivilo in **Testo della filigrana**, con il suo **Colore**; oppure scegli **Logo** e premi **Scegli logo**. Regola la **Posizione**, la **Dimensione** e l'**Opacità** guardando l'anteprima, come nell'immagine.",
            "Premi **Applica filigrana** (con più foto, il pulsante dice quante sono). Confronta il prima e il dopo, e scarica ogni immagine con il suo pulsante o tutte insieme in uno ZIP.",
          ],
        },
        {
          h2: 'Dove metterla',
          body: [
            { ul: [
              "**Un angolo o un bordo**: in alto, al centro o in basso, a sinistra o a destra. Di base è **In basso a destra**; disturba poco, ma è facile da ritagliare.",
              '**In diagonale**: una sola filigrana grande, inclinata al centro della foto.',
              "**A mosaico (ripetuta)**: la filigrana si ripete inclinata su tutta la foto. È la più difficile da togliere, per questo si usa nelle foto di prodotti, immobili e copie di documenti.",
            ] },
            "La **Dimensione** va dal 5% al 90% della larghezza della foto, e l'**Opacità** dal 10% al 100%: con meno opacità la filigrana si vede più trasparente.",
            { tip: 'Il testo ha una leggera ombra del colore opposto, così si legge sia sulle foto chiare sia su quelle scure. Puoi scrivere fino a 80 caratteri.' },
          ],
        },
        {
          h2: 'Con il tuo logo e su tante foto',
          body: [
            "Il logo può essere PNG, WebP, JPG o SVG; un PNG con sfondo trasparente rende meglio. Con più foto, l'anteprima mostra la prima e la stessa filigrana viene applicata a tutte. Siccome la dimensione si calcola in base alla larghezza di ogni immagine, la filigrana si vede uguale su foto grandi e piccole, verticali od orizzontali.",
            "Ogni foto mantiene le sue dimensioni in pixel. JPG, PNG e WebP mantengono il loro formato, le HEIC dell'iPhone si salvano in JPG e gli altri formati in PNG. Se poi ti serve che pesino meno, usa [Comprimere immagine](/comprimir-imagen). Per mettere una filigrana su un documento PDF, usa [Filigrana PDF](/marca-de-agua-pdf).",
          ],
        },
        {
          h2: 'Le tue foto non lasciano il dispositivo',
          body: [
            "La filigrana viene applicata nel tuo browser: né le tue foto né il tuo logo vengono caricati su nessun server. Inoltre si eliminano i dati nascosti della foto (EXIF), come la posizione GPS.",
          ],
        },
      ],
      steps: [
        { name: 'Scegli le foto', text: 'Vai su docusmart.online/it/filigrana-immagine e scegli una o più immagini.' },
        { name: 'Crea la filigrana', text: 'Scrivi il testo o scegli il tuo logo.' },
        { name: 'Regolala', text: "Scegli la posizione, la dimensione e l'opacità guardando l'anteprima." },
        { name: 'Applicala', text: 'Premi Applica filigrana e scarica le immagini.' },
      ],
      faq: [
        ['Posso usare il mio logo?', 'Sì. Scegli Logo e caricalo; un PNG con sfondo trasparente rende meglio.'],
        ['Quale posizione protegge di più?', 'A mosaico: la filigrana si ripete su tutta la foto ed è molto più difficile da togliere di una in un angolo.'],
        ['Posso metterla su più foto insieme?', 'Sì. Sceglile tutte: la stessa filigrana viene applicata a ognuna e le scarichi insieme in uno ZIP.'],
      ],
    },
    'convertir-un-pdf-a-powerpoint': {
      slug: 'convertire-un-pdf-in-powerpoint',
      title: 'Come convertire un PDF in PowerPoint per presentarlo, gratis | DocuSmart',
      description:
        'Trasforma un PDF in PowerPoint (.pptx): ogni pagina diventa una diapositiva identica all\'originale, pronta da presentare. Gratis e senza caricare il file.',
      h1: 'Come convertire un PDF in PowerPoint',
      lead: "Ti hanno mandato una relazione o una lezione in PDF e devi presentarla in una riunione. Qui la trasformi in una presentazione PowerPoint, con una diapositiva per pagina.",
      sections: [
        {
          h2: 'A cosa serve',
          body: [
            "Un PDF non è comodo da presentare: bisogna fare zoom e scorrere la pagina. In PowerPoint vai avanti diapositiva per diapositiva a schermo intero, e in più puoi aggiungere una copertina, note per te o nuove diapositive tra le pagine.",
          ],
        },
        {
          h2: 'Passo passo',
          body: [
            "Apri [PDF in PowerPoint](/pdf-a-powerpoint) e tocca per selezionare un PDF, oppure trascinalo sulla pagina. Compare nell'elenco con il nome e il peso.",
            "Premi **Converti**. Alla fine vedrai **Ecco la tua presentazione PowerPoint**, con il PDF originale accanto e il file .pptx con il suo peso, come nell'immagine.",
            'Cambia il nome se vuoi e premi **Scarica**, oppure invialo direttamente con **Condividi**, **Google Drive** o **Dropbox**.',
          ],
        },
        {
          h2: 'Come risulta la presentazione',
          body: [
            { ul: [
              '**Una diapositiva per pagina**: tutte le pagine del PDF, nello stesso ordine.',
              "**Uguale al PDF**: ogni pagina viene inserita come immagine, quindi caratteri, colori e layout si vedono come nell'originale.",
              "**Dimensioni della diapositiva**: prende la forma delle pagine del PDF, orizzontale o verticale. Se ci sono pagine di forme diverse, prevale quella più frequente e le altre restano centrate, senza deformarsi.",
            ] },
            "Siccome ogni pagina è un'immagine, il testo non si può modificare direttamente. Puoi però aggiungere sopra caselle di testo, frecce o evidenziazioni, e inserire nuove diapositive.",
            { tip: 'Se ti serve cambiare il testo, converti il PDF con [Da PDF a Word](/pdf-a-word) e copia da lì quello che userai nelle diapositive.' },
          ],
        },
        {
          h2: 'Dove aprirla',
          body: [
            "Il file .pptx si apre in PowerPoint, Google Slides e LibreOffice Impress. Per fare il percorso inverso, da una presentazione a PDF, usa [PowerPoint in PDF](/powerpoint-a-pdf). E se vuoi solo le pagine come foto, per esempio per un post, usa [Da PDF a JPG](/pdf-a-jpg).",
          ],
        },
        {
          h2: 'Il tuo PDF non lascia il dispositivo',
          body: [
            "La conversione avviene nel tuo browser: il PDF non viene caricato su nessun server. È importante con relazioni interne, proposte o materiale didattico non ancora pubblico.",
          ],
        },
      ],
      steps: [
        { name: 'Scegli il PDF', text: 'Vai su docusmart.online/it/pdf-in-powerpoint e scegli il file.' },
        { name: 'Converti', text: 'Premi Converti.' },
        { name: 'Controlla', text: 'Guarda il risultato accanto al PDF originale.' },
        { name: 'Scarica', text: 'Scarica il .pptx o condividilo.' },
      ],
      faq: [
        ['Posso modificare il testo in PowerPoint?', 'Non direttamente: ogni pagina è inserita come immagine perché si veda uguale al PDF. Puoi aggiungere sopra caselle di testo e nuove diapositive.'],
        ['Di che dimensioni sono le diapositive?', 'Con la forma delle pagine del PDF: orizzontali se il PDF è orizzontale e verticali se è verticale.'],
        ['Funziona in Google Slides?', 'Sì. Il .pptx si apre in PowerPoint, Google Slides e LibreOffice Impress.'],
      ],
    },
    'unir-varios-videos-en-uno': {
      slug: 'unire-piu-video-in-uno',
      title: 'Come unire più video in uno solo, gratis e senza filigrana | DocuSmart',
      description:
        "Unisci fino a 20 video in un solo MP4, nell'ordine che scegli, con l'audio di ognuno al suo posto. Gratis, senza filigrana e senza caricare i tuoi video.",
      h1: 'Come unire più video in uno',
      lead: "Le clip di un viaggio, le parti di una registrazione che si è interrotta o più riprese di una presentazione: con Unire video le metti una dopo l'altra e ti resta un solo file.",
      sections: [
        {
          h2: 'A cosa serve',
          body: [
            "Mandare dieci video separati in chat è scomodo e arrivano in disordine. Un solo video si invia, si carica e si guarda tutto di fila, nell'ordine che hai deciso tu.",
          ],
        },
        {
          h2: 'Passo passo',
          body: [
            "Apri [Unire video](/unir-videos) e tocca **Scegli i video** per selezionarne due o più: MP4, MOV o WebM. Ognuno compare nell'elenco con il nome e il peso. Per aggiungerne altri, usa **Aggiungi altri file**.",
            "Mettili in ordine con le frecce su e giù, come nell'immagine: il primo dell'elenco è l'inizio del video. Con la X ne togli uno dall'elenco.",
            'Premi **Unisci video**. Alla fine vedrai **Fatto**, con un lettore per controllare il risultato prima di scaricarlo con **Scarica**.',
          ],
        },
        {
          h2: 'Come risulta il video',
          body: [
            { ul: [
              '**Formato**: un solo file MP4.',
              "**Dimensioni dell'immagine**: quelle del primo video dell'elenco, fino a 1080 pixel di altezza. I video con un'altra forma si adattano senza deformarsi, con bande nere.",
              "**Audio**: ogni video mantiene il suo al suo posto. Se uno non ha audio, quel tratto resta in silenzio e il resto rimane sincronizzato.",
              '**Quantità**: fino a 20 video alla volta.',
            ] },
            "Siccome è il primo video a decidere la forma del risultato, metti per primo uno con l'orientamento che vuoi: verticale se è per le storie, orizzontale se è per uno schermo o un televisore.",
            { tip: "I video vengono ricodificati uno per uno, quindi unirne diversi lunghi può richiedere qualche minuto. Lascia la scheda aperta mentre guardi l'avanzamento; se cambi idea, **Annulla** lo interrompe." },
          ],
        },
        {
          h2: 'Prima e dopo averli uniti',
          body: [
            "Se una clip ha secondi di troppo all'inizio o alla fine, tagliala prima con [Taglia audio o video](/recortar-audio-video). E se il video unito pesa troppo per WhatsApp o l'email, riducine il peso dopo con [Comprimi video](/comprimir-video).",
          ],
        },
        {
          h2: 'I tuoi video non lasciano il dispositivo',
          body: [
            "I video vengono uniti nel tuo browser: non vengono caricati su nessun server e il risultato esce senza filigrana. Non devi creare un account né installare un editor video.",
          ],
        },
      ],
      steps: [
        { name: 'Scegli i video', text: 'Vai su docusmart.online/it/unire-video e scegli due o più video.' },
        { name: 'Mettili in ordine', text: "Usa le frecce: il primo dell'elenco è l'inizio." },
        { name: 'Uniscili', text: 'Premi Unisci video e controlla il risultato nel lettore.' },
        { name: 'Scarica', text: "Scarica l'MP4 o condividilo." },
      ],
      faq: [
        ['Quanti video posso unire?', 'Fino a 20 alla volta.'],
        ["L'audio va fuori sincrono?", 'No. Ogni video mantiene il suo audio al suo posto, e quelli senza audio restano in silenzio.'],
        ['Posso unire video verticali e orizzontali?', 'Sì. Il risultato prende la forma del primo e gli altri si adattano senza deformarsi, con bande nere.'],
      ],
    },
    'convertir-un-video-en-gif': {
      slug: 'convertire-un-video-in-gif',
      title: 'Come convertire un video in GIF animata, gratis e senza filigrana | DocuSmart',
      description:
        "Crea una GIF animata con un tratto fino a 30 secondi di un video: scegli l'inizio, la fine, la larghezza e la fluidità. Gratis, senza filigrana e senza caricare il video.",
      h1: 'Come convertire un video in GIF',
      lead: "Una reazione per la chat, un breve tutorial per un'email o un'animazione per una presentazione: con Video in GIF scegli il momento del video e lo trasformi in una GIF che si ripete da sola.",
      sections: [
        {
          h2: 'A cosa serve',
          body: [
            "Una GIF parte da sola e si ripete all'infinito, senza tasto play, quasi ovunque si possa mettere un'immagine: chat, email, documenti o presentazioni. In cambio, non ha audio ed è adatta a tratti brevi.",
          ],
        },
        {
          h2: 'Passo passo',
          body: [
            'Apri [Video in GIF](/video-a-gif) e scegli un video: MP4, MOV o WebM. Vedrai il nome, il peso, la durata e le dimensioni, e un lettore.',
            "Scrivi il tratto in **Inizio** e **Fine**, e scegli la **Larghezza della GIF** e la **Fluidità**, come nell'immagine. Sotto vedrai la **Durata del taglio**.",
            'Premi **Crea GIF**. Alla fine vedrai **Fatto** con la GIF già in movimento; scaricala con **Scarica**.',
          ],
        },
        {
          h2: 'Scegliere il tratto',
          body: [
            "La **Fine** è impostata sulla durata totale del video. Scrivi i tempi come **1:23** (un minuto e 23 secondi) o **1:23.5** se ti serve mezzo secondo in più. Se non sai il secondo esatto, riproduci il video, metti in pausa nel punto giusto e premi **Imposta inizio qui** o **Imposta fine qui**.",
            "Una GIF può durare fino a 30 secondi. Se il tratto è più lungo, si usano i suoi primi 30 secondi, e lo strumento te lo segnala prima di crearla.",
          ],
        },
        {
          h2: 'Larghezza e fluidità',
          body: [
            { ul: [
              '**320 px**: la più leggera, per chat ed email.',
              '**480 px**: quella preimpostata.',
              '**640 px**: più nitida, ma pesa di più.',
              '**10 fps** è preimpostato; **15 fps** è più fluido e pesa di più.',
            ] },
            "L'altezza si calcola da sola, senza deformare l'immagine. Se il video è più stretto della larghezza scelta, la GIF mantiene la larghezza del video: non viene ingrandita. Ogni fotogramma usa fino a 256 colori, il massimo del formato GIF, quindi le sfumature morbide possono apparire un po' a gradini.",
            { tip: 'Una GIF pesa molto più di un video della stessa durata. Se la tua è pesante, accorcia il tratto, scendi a 320 px o lascia 10 fps. Se il video è di lato, raddrizzalo prima con [Ruotare video](/girar-video).' },
          ],
        },
        {
          h2: 'Il tuo video non lascia il dispositivo',
          body: [
            "La GIF viene creata nel tuo browser: il video non viene caricato su nessun server e il risultato esce senza filigrana. Se vuoi un pezzo del video con l'audio, usa [Taglia audio o video](/recortar-audio-video).",
          ],
        },
      ],
      steps: [
        { name: 'Scegli il video', text: 'Vai su docusmart.online/it/video-in-gif e scegli il video.' },
        { name: 'Segna il tratto', text: "Scrivi l'inizio e la fine o segnali mentre lo riproduci." },
        { name: 'Scegli larghezza e fluidità', text: '320, 480 o 640 px, e 10 o 15 fotogrammi al secondo.' },
        { name: 'Crea la GIF', text: 'Premi Crea GIF e scaricala.' },
      ],
      faq: [
        ['Quanto può durare la GIF?', 'Fino a 30 secondi. Se scegli un tratto più lungo, si usano i suoi primi 30 secondi.'],
        ["La GIF ha l'audio?", "No: il formato GIF non salva l'audio. Per un pezzo con l'audio, taglia il video."],
        ['Si ripete da sola?', "Sì. La GIF si ripete all'infinito, senza filigrana."],
      ],
    },
    'comparar-dos-textos': {
      slug: 'confrontare-due-testi',
      title: 'Come confrontare due testi e trovare le differenze, gratis | DocuSmart',
      description:
        "Incolla due versioni di un testo e guarda che cosa è stato aggiunto e che cosa cancellato, parola per parola o riga per riga, insieme o affiancati. Gratis e senza inviare i tuoi testi.",
      h1: 'Come confrontare due testi',
      lead: "Ti restituiscono un contratto, un saggio o un'email «con qualche modifica» e non dicono quali. Con Confronta testi incolli le due versioni e vedi ogni differenza segnata al suo posto.",
      sections: [
        {
          h2: 'A cosa serve',
          body: [
            "Leggere due versioni una accanto all'altra cercando che cosa è cambiato è lento, e un numero o una parola isolata sfuggono facilmente. Il confronto li trova tutti, anche una virgola o una lettera.",
          ],
        },
        {
          h2: 'Passo passo',
          body: [
            "Apri [Confronta testi](/comparar-textos). Incolla la versione precedente in **Testo originale** e quella nuova in **Testo modificato**. Puoi anche usare **Apri file** su ogni lato per caricare un .txt, un Word (.docx) o un PDF.",
            'Scegli **Per parole** o **Per righe** e, se vuoi, spunta **Ignora maiuscole**, **Ignora spazi** o **Ignora gli accenti**. Poi premi **Confronta testi**.',
            "In **Differenze**, ciò che è stato cancellato appare barrato in rosso e ciò che è stato aggiunto in verde, come nell'immagine. In alto vedrai quante parole sono state aggiunte e quante cancellate, e la percentuale di somiglianza.",
            { tip: 'Se hai incollato i testi al contrario, **Scambia** li inverte.' },
          ],
        },
        {
          h2: 'Quali opzioni scegliere',
          body: [
            { ul: [
              "**Per parole**: mostra quali parole sono cambiate dentro ogni frase. È la scelta migliore per contratti, compiti ed email.",
              '**Per righe**: segna le righe intere che sono cambiate. Serve per elenchi, dati o codice.',
              "**Ignora maiuscole** e **Ignora spazi**: perché un cambio da «Pagamento» a «pagamento» o uno spazio in più non contino come differenza.",
              "**Ignora gli accenti**: «Perché» e «Perche» contano come uguali. La ñ invece viene rispettata, perché è un'altra lettera.",
            ] },
            "Se hai già confrontato, cambiando un'opzione il risultato si aggiorna da solo. E quando una parola cambia di poche lettere, per esempio «contratto» in «contratti», viene segnata solo la lettera cambiata.",
          ],
        },
        {
          h2: 'Vedere e salvare il risultato',
          body: [
            "In **Vista**, **Insieme** mostra un solo testo con le modifiche segnate al loro posto, e **Affiancati** mette le due versioni in colonne, con le righe numerate e ogni riga cambiata di fronte alla sua sostituta. Se i testi non hanno nessuna differenza, vedrai **I due testi sono uguali.**",
            "Con **Copia differenze** copi il risultato come testo, con ciò che è stato cancellato tra [- -] e ciò che è stato aggiunto tra {+ +}, da incollare in un'email o in un documento.",
            { tip: "Per due versioni di un PDF c'è anche [Confrontare PDF](/comparar-pdf), che ti dice in quale pagina si trova ogni modifica. Se il PDF è scansionato non ha testo, e Apri file ti avvisa di passarlo prima per l'OCR." },
          ],
        },
        {
          h2: 'I tuoi testi non lasciano il dispositivo',
          body: [
            "Il confronto avviene nel tuo browser: i testi non vengono inviati a nessun server né salvati. È importante con ciò che si confronta più spesso, come contratti, proposte o compiti non ancora consegnati.",
          ],
        },
      ],
      steps: [
        { name: 'Incolla i testi', text: "Vai su docusmart.online/it/confronta-testi e incolla l'originale e quello modificato, oppure apri i file." },
        { name: 'Scegli le opzioni', text: 'Per parole o per righe e, se vuoi, ignora maiuscole, spazi o accenti.' },
        { name: 'Confronta', text: 'Premi Confronta testi.' },
        { name: 'Controlla', text: 'Il testo cancellato è barrato in rosso e quello aggiunto è in verde, insieme o affiancati.' },
      ],
      faq: [
        ['Che cosa significa la percentuale di somiglianza?', 'È la proporzione di parole che i due testi hanno in comune. 100% significa identici; più è bassa, più modifiche ci sono.'],
        ['Posso confrontare file Word o PDF?', 'Sì: con Apri file carichi un .docx o un PDF con testo su ogni lato. Per i PDF c\'è anche Confrontare PDF.'],
        ['I miei testi vengono inviati a qualche server?', 'No. Il confronto avviene nel tuo browser e i testi non lasciano il tuo dispositivo.'],
      ],
    },
  },
  alts: {
    'quitar-la-contrasena-de-un-pdf': [
      "Sbloccare PDF completato: il PDF protetto e la copia senza password affiancati, con l'avviso che ora si apre senza password né restrizioni e il pulsante Scarica.",
    ],
    'hacer-una-foto-tamano-documento': [
      'Foto tessera con la misura 3,5 × 4,5 cm, il riquadro sul viso, la dimensione di stampa di 413 × 531 px a 300 dpi, lo sfondo Bianco e il foglio 10 × 15 cm con 8 copie.',
    ],
    'resumir-un-pdf': [
      'Riassumere PDF con il riassunto di una relazione: quante parole aveva e quante ne sono rimaste, le parole chiave, il riassunto in elenco puntato e i pulsanti Copia, .txt e Word.',
    ],
    'poner-marca-de-agua-a-una-foto': [
      "Filigrana sulle immagini con due foto nell'elenco, il testo © Il tuo nome a mosaico, i cursori di dimensione e opacità, l'anteprima e il pulsante Applica a 2 immagini.",
    ],
    'convertir-un-pdf-a-powerpoint': [
      'PDF in PowerPoint: a sinistra il PDF originale di 3 pagine e a destra la presentazione PPTX con il suo peso, sotto il titolo Ecco la tua presentazione PowerPoint, con il nome del file e il pulsante Scarica.',
    ],
    'unir-varios-videos-en-uno': [
      "Unire video con tre video nell'elenco (arrivo, spiaggia e cena), frecce per spostare ognuno su e giù, l'area per aggiungere altri file e il pulsante Unisci video.",
    ],
    'convertir-un-video-en-gif': [
      'Video in GIF con un video caricato, la larghezza di 480 px e la fluidità di 10 fps selezionate, il tratto da 0:02 a 0:05 con la sua durata e il pulsante Crea GIF.',
    ],
    'comparar-dos-textos': [
      "Confronta testi: due versioni di una clausola d'affitto e, in Differenze, trenta barrato in rosso e sessanta in verde, con il riepilogo delle parole aggiunte e cancellate, la percentuale di somiglianza e il pulsante Copia differenze.",
    ],
  },
}
