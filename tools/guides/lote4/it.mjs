// Guías ilustradas del lote 4 en italiano (traducción de tools/guides-herramientas-4.mjs).
export default {
  guides: {
    'sacar-el-audio-de-un-video': {
      slug: 'estrarre-audio-da-un-video-mp3',
      title: "Come estrarre l'audio da un video e salvarlo in MP3, gratis | DocuSmart",
      description:
        "Estrai la musica o la voce da un video MP4, MOV o WebM e salvala in MP3, M4A, WAV o OGG. Gratis, senza installare nulla e senza caricare il video su nessun server.",
      h1: "Come estrarre l'audio da un video in MP3",
      lead: "La canzone di un video, la registrazione di una lezione o un messaggio vocale rimasto in video: con Video in MP3 tieni solo il suono, nel formato che ti serve.",
      sections: [
        {
          h2: 'A cosa serve',
          body: [
            "Un file audio pesa molto meno del video e si può ascoltare a schermo spento. È utile per conservare la registrazione di una lezione o di una riunione, mettere sul tuo lettore una canzone che hai solo in video o mandare su WhatsApp ciò che è stato detto senza inviare un file enorme.",
          ],
        },
        {
          h2: 'Passo passo',
          body: [
            "Apri [Video in MP3: estrai l'audio](/video-a-mp3) e scegli il video: MP4, MOV, WebM e altri formati comuni. Vedrai il nome, il peso, la durata e le dimensioni in pixel, e puoi riprodurlo per controllare che sia quello giusto.",
            "Scegli il **Formato** e la **Qualità**, come nell'immagine, e premi **Estrai audio**. Una barra mostra l'avanzamento; i video lunghi richiedono un po' più di tempo.",
            "Alla fine compare **Fatto** con un lettore per ascoltare l'audio prima di salvarlo. Se vuoi, cambia il nome e premi **Scarica**, **Condividi**, **Google Drive** o **Dropbox**.",
          ],
        },
        {
          h2: 'Quale formato scegliere',
          body: [
            { ul: [
              '**MP3**: il più compatibile; si apre su qualsiasi cellulare, computer, autoradio o altoparlante.',
              '**M4A**: quello di iPhone e Mac; suona un po\' meglio dell\'MP3 a parità di peso.',
              "**WAV**: non è compresso. Pesa molto di più, ma non perde qualità; usalo se vuoi modificare l'audio in un altro programma.",
              '**OGG**: aperto e leggero, per il web e alcuni lettori.',
            ] },
            'In MP3, M4A e OGG puoi scegliere la qualità **Normale** (più leggera, sufficiente per la voce) o **Alta** (per la musica).',
            { tip: 'Se hai più video, sceglili tutti insieme: vengono elaborati uno dopo l\'altro con le stesse opzioni e alla fine li scarichi insieme in uno ZIP.' },
          ],
        },
        {
          h2: 'Se ti serve solo una parte o il testo',
          body: [
            "Per tenere solo un pezzo (una canzone dentro un video lungo, una risposta in un'intervista), prima taglia il video con [Taglia audio o video](/recortar-audio-video) e poi estrai l'audio. E se vuoi per iscritto ciò che è stato detto, [Audio in testo (trascrizione)](/audio-a-texto) lo trascrive direttamente dal video.",
          ],
        },
        {
          h2: 'Il tuo video non lascia il dispositivo',
          body: [
            "Tutto avviene nel tuo browser: il video non viene caricato su nessun server, quindi non ci sono limiti di file al giorno né attese in coda. Rispetta il diritto d'autore: estrai l'audio solo da video tuoi o che hai il permesso di usare.",
          ],
        },
      ],
      steps: [
        { name: 'Apri Video in MP3', text: 'Vai su docusmart.online/it/video-in-mp3 e scegli il video.' },
        { name: 'Scegli formato e qualità', text: 'MP3 per qualsiasi dispositivo, WAV se vuoi modificarlo.' },
        { name: "Estrai l'audio", text: 'Premi Estrai audio e ascoltalo nel lettore.' },
        { name: 'Scaricalo', text: 'Scaricalo o invialo a Drive, Dropbox o WhatsApp.' },
      ],
      faq: [
        ['Si perde qualità?', "In MP3, M4A e OGG l'audio viene compresso, ma con la qualità Alta la differenza quasi non si sente. In WAV non si perde nulla."],
        ['Funziona con i video del cellulare?', 'Sì: MP4 e MOV, i formati registrati da Android e iPhone, funzionano direttamente.'],
        ["Posso estrarre l'audio da un video di YouTube?", 'Lo strumento lavora con file che hai già sul tuo dispositivo; non scarica video da internet.'],
      ],
    },
    'comprimir-un-video-para-whatsapp': {
      slug: 'comprimere-un-video-per-whatsapp',
      title: "Come comprimere un video per WhatsApp o per l'email, gratis | DocuSmart",
      description:
        "Riduci il peso di un video perché rientri in WhatsApp (64 MB), nell'email (25 MB) o in Discord (20 MB), o scegli il livello di compressione. Gratis e senza upload.",
      h1: 'Come comprimere un video per WhatsApp',
      lead: "I video del cellulare pesano molto e WhatsApp, l'email o Discord hanno un limite. Comprimi video li porta sotto quel limite senza farti perdere il video.",
      sections: [
        {
          h2: 'Perché un video pesa così tanto',
          body: [
            "Un minuto registrato con il cellulare in alta risoluzione può superare i 100 MB. Il peso dipende dalla durata, dalla dimensione dell'immagine (1080p, 4K) e da quante informazioni salva ogni secondo. La compressione riduce queste ultime due cose quanto basta perché il video si veda ancora bene sullo schermo di un cellulare.",
          ],
        },
        {
          h2: 'Passo passo: comprimere a una dimensione',
          body: [
            "Apri [Comprimi video](/comprimir-video) e scegli il video. In **Dimensione massima** seleziona **WhatsApp (64 MB)**, **E-mail (25 MB)**, **Discord (20 MB)** o **Altro** per scrivere i MB che ti servono, come nell'immagine. DocuSmart calcola la qualità e la dimensione dell'immagine in base alla durata e, se il risultato supera il limite, riprova.",
            'Premi **Comprimi video**. Alla fine vedrai quanto pesava e quanto pesa ora, con la percentuale risparmiata, e un lettore per controllare il risultato prima di scaricarlo.',
          ],
        },
        {
          h2: 'Comprimere per qualità',
          body: [
            'Se non hai un limite preciso, lascia **Per qualità** e scegli il livello:',
            { ul: [
              "**Leggera**: quasi uguale all'originale, con meno peso.",
              '**Consigliata**: un buon equilibrio per WhatsApp, email o social.',
              '**Forte**: il minor peso possibile; la qualità cala in modo visibile.',
            ] },
            "In **Dimensione massima** puoi anche ridurre l'immagine a 1080p, 720p o 480p. Un video in 720p si vede bene su qualsiasi cellulare e pesa molto meno di uno in 4K.",
            { tip: "Se il video era già ben compresso e non si può ridurre di più, DocuSmart ti lascia l'originale invece di dartene uno peggiore e dello stesso peso." },
          ],
        },
        {
          h2: 'Se pesa ancora troppo',
          body: [
            "Il modo più sicuro per ridurre il peso è accorciare il video: con [Taglia audio o video](/recortar-audio-video) tieni solo la parte che conta. E se chi lo riceve non riesce ad aprirlo, [Convertire video in MP4 o WebM](/convertir-video) lo trasforma in MP4, che si riproduce su qualsiasi cellulare, computer o social network.",
          ],
        },
        {
          h2: 'Senza caricare i tuoi video',
          body: [
            "La compressione avviene nel tuo browser: i tuoi video non vengono caricati su nessun server. Puoi sceglierne più di uno alla volta: vengono compressi uno dopo l'altro con le stesse opzioni.",
          ],
        },
      ],
      steps: [
        { name: 'Apri Comprimi video', text: 'Vai su docusmart.online/it/comprimere-video e scegli il video.' },
        { name: 'Scegli il limite', text: 'WhatsApp (64 MB), email (25 MB), Discord (20 MB) o un\'altra dimensione.' },
        { name: 'Comprimi', text: 'Premi Comprimi video e guarda quanto hai risparmiato.' },
        { name: 'Controlla e scarica', text: 'Riproducilo e scaricalo o condividilo.' },
      ],
      faq: [
        ['Quanto può pesare un video su WhatsApp?', 'Come video normale, fino a 100 MB con una buona connessione e 64 MB con una lenta; come documento, fino a 2 GB. L’opzione usa 64 MB così va bene in entrambi i casi.'],
        ['Il video si vede peggio?', 'Dipende da quanto va ridotto. Con Leggera o Consigliata quasi non si nota su un cellulare; con Forte sì.'],
        ['Cosa faccio se un video molto lungo non rientra in 64 MB?', 'Taglialo o dividilo in parti con Taglia audio o video; meno dura, migliore è la qualità a parità di peso.'],
      ],
    },
    'recortar-un-video-o-un-audio': {
      slug: 'tagliare-un-video-o-un-audio',
      title: 'Come tagliare un video o un audio online, gratis | DocuSmart',
      description:
        "Tieni solo la parte che ti serve di un video o di un audio: segna l'inizio e la fine mentre lo riproduci e scaricalo. Gratis e senza caricare il file.",
      h1: 'Come tagliare un video o un audio',
      lead: "Togliere l'inizio di una registrazione, estrarre un pezzo di una canzone o tenere solo la risposta che conta di un'intervista: con Taglia audio o video scegli il tratto ed è fatta.",
      sections: [
        {
          h2: 'Passo passo',
          body: [
            "Apri [Taglia audio o video](/recortar-audio-video) e scegli il file: un video (MP4, MOV, WebM) o un audio (MP3, M4A, WAV, OGG, anche i vocali di WhatsApp). Vedrai il nome, il peso e la durata, un lettore e i campi **Inizio** e **Fine**, con la fine già impostata sulla durata totale.",
            "Scrivi dove inizia e dove finisce il tratto che vuoi, come nell'immagine: da **0:02** a **0:06**. Sotto vedrai la **Durata del taglio**.",
            'Premi **Taglia**, riproduci il risultato per controllarlo e scaricalo.',
          ],
        },
        {
          h2: 'Segnare il punto esatto',
          body: [
            "Se non sai a che secondo inizia la parte che ti interessa, riproduci il file e metti in pausa proprio lì: il pulsante **Imposta inizio qui** copia quel momento nel campo Inizio. Fai lo stesso con **Imposta fine qui**.",
            "Puoi anche scrivere il tempo a mano: **1:23** è un minuto e 23 secondi, e **1:23.5** aggiunge mezzo secondo. Se la fine viene prima dell'inizio o supera la durata, lo strumento ti avvisa prima di tagliare.",
            { tip: "Il taglio è esatto: non resta nulla di nascosto prima del punto di inizio, come succede con alcuni programmi che tagliano al fotogramma chiave più vicino." },
          ],
        },
        {
          h2: 'Cosa fare con il taglio',
          body: [
            { ul: [
              'Se vuoi mandarlo su WhatsApp o via email e pesa ancora troppo, passalo in [Comprimi video](/comprimir-video).',
              "Se ti interessa solo il suono (una canzone, una frase), [Video in MP3: estrai l'audio](/video-a-mp3) lo salva come audio.",
              'Per estrarre più parti dello stesso video, tagliane una, scaricala e cambia di nuovo i tempi per la successiva: il file originale resta caricato.',
            ] },
          ],
        },
        {
          h2: 'Privato e senza filigrana',
          body: [
            "Il taglio avviene nel tuo browser: il file non viene caricato su nessun server e il risultato esce senza filigrana né limiti di durata. Funziona sul cellulare e sul computer, e non serve creare un account né installare un programma di montaggio video per una cosa semplice come togliere qualche secondo.",
          ],
        },
      ],
      steps: [
        { name: 'Apri Taglia audio o video', text: 'Vai su docusmart.online/it/tagliare-video e scegli il file.' },
        { name: 'Segna il tratto', text: "Scrivi l'inizio e la fine o segnali mentre lo riproduci." },
        { name: 'Taglia', text: 'Premi Taglia e ascolta o guarda il risultato.' },
        { name: 'Scarica', text: 'Scaricalo o condividilo.' },
      ],
      faq: [
        ['Funziona con gli audio di WhatsApp?', 'Sì. I vocali di WhatsApp (OGG o OPUS) e gli audio MP3 o M4A si tagliano proprio come un video.'],
        ['Il video perde qualità?', "Il tratto tagliato conserva l'immagine e il suono dell'originale."],
        ['Posso unire più tagli?', "Sì, con Unire video, nella stessa sezione Audio e video dell'app."],
      ],
    },
    'quitar-el-fondo-de-una-foto': {
      slug: 'rimuovere-lo-sfondo-da-una-foto',
      title: "Come rimuovere lo sfondo da una foto con l'IA, gratis | DocuSmart",
      description:
        "Rimuovi lo sfondo dalla foto di un prodotto, di una persona o di un animale e rendilo trasparente, bianco, colorato o sfocato. Con l'IA nel tuo browser, gratis.",
      h1: 'Come rimuovere lo sfondo da una foto',
      lead: "Per la foto di un prodotto da vendere, una foto profilo o un fotomontaggio: Rimuovere lo sfondo da un'immagine separa la persona o l'oggetto dallo sfondo con l'intelligenza artificiale, senza caricare l'immagine.",
      sections: [
        {
          h2: 'Passo passo',
          body: [
            "Apri [Rimuovere lo sfondo da un'immagine](/quitar-fondo) e scegli la foto (JPG, PNG, WebP o HEIC dell'iPhone). Funziona meglio con un soggetto ben definito: una persona, un prodotto o un animale.",
            "Scegli lo **Sfondo** che vuoi e premi **Rimuovi sfondo**. La prima volta il modello di IA viene scaricato da docusmart.online e resta salvato nel tuo browser, così le foto successive sono molto più rapide.",
            "Vedrai la foto prima e dopo, come nell'immagine: la tazza resta da sola e lo sfondo con la parete e il tavolo scompare. Se ti piace, scaricala: il risultato viene salvato in PNG, il formato che conserva la trasparenza. Puoi scegliere più foto alla volta: vengono elaborate una dopo l'altra con lo stesso sfondo.",
          ],
        },
        {
          h2: 'Quale sfondo mettere',
          body: [
            { ul: [
              "**Trasparente**: per usare il ritaglio in una grafica, in una presentazione o sopra un'altra immagine.",
              '**Bianco**: quello richiesto dai negozi online e dai cataloghi per le foto dei prodotti.',
              '**Colore**: scegli qualsiasi colore, per esempio quello del tuo marchio.',
              '**Sfocato**: lascia lo sfondo originale ma sfocato, come la modalità ritratto del cellulare.',
              "**Immagine**: metti la persona o l'oggetto sopra un'altra foto a tua scelta.",
            ] },
          ],
        },
        {
          h2: "Correggere ciò che l'IA ha sbagliato",
          body: [
            "Se è rimasto un pezzo di sfondo o è stato tagliato troppo (una ciocca di capelli, la punta di una scarpa), premi **Ritocca con il pennello**. Con **Cancella** togli ciò che è di troppo e con **Ripristina** recuperi ciò che è stato tagliato; puoi cambiare la dimensione del pennello e annullare ogni tratto.",
            { tip: 'Le foto con buona luce, il soggetto intero e uno sfondo che contrasta (una parete uniforme, un tavolo) danno i bordi più puliti.' },
          ],
        },
        {
          h2: 'Per un negozio o un social',
          body: [
            "I negozi spesso richiedono una misura precisa, per esempio 1000 × 1000 pixel: impostala con [Ridimensionare immagine](/redimensionar-imagen). E se il PNG pesa troppo per caricarlo, [Comprimere immagine](/comprimir-imagen) lo alleggerisce senza perdere la trasparenza.",
          ],
        },
        {
          h2: 'Le tue foto non vengono caricate',
          body: [
            "A differenza di altri servizi, qui l'IA funziona nel tuo browser: le tue foto non lasciano mai il tuo dispositivo e non ci sono limiti di foto né risultati in bassa risoluzione.",
          ],
        },
      ],
      steps: [
        { name: 'Apri Rimuovere lo sfondo', text: 'Vai su docusmart.online/it/rimuovere-sfondo e scegli la foto.' },
        { name: 'Scegli lo sfondo', text: "Trasparente, bianco, a colori, sfocato o un'immagine." },
        { name: 'Rimuovi lo sfondo', text: 'Premi Rimuovi sfondo e ritocca con il pennello se serve.' },
        { name: 'Scarica il PNG', text: "Scarica la foto pronta all'uso." },
      ],
      faq: [
        ['È gratis e senza limiti?', "Sì. Poiché l'IA funziona sul tuo dispositivo, non c'è da pagare per ogni foto né da aspettare in coda."],
        ['Perché la prima volta ci mette di più?', 'Perché viene scaricato il modello di IA. Resta salvato nel browser e non viene più scaricato.'],
        ['Funziona con più persone nella foto?', 'Sì, separa tutte quelle in primo piano. Se resta qualcosa dello sfondo, lo cancelli con il pennello.'],
      ],
    },
    'pasar-un-audio-a-texto': {
      slug: 'trascrivere-un-audio-in-testo',
      title: 'Come trascrivere un audio o un vocale in testo, gratis | DocuSmart',
      description:
        "Trascrivi vocali, interviste, lezioni o video in testo, Word o sottotitoli SRT, in 12 lingue, con l'IA nel tuo browser e senza caricare l'audio. Gratis.",
      h1: 'Come trascrivere un audio in testo',
      lead: "Un vocale lungo che non puoi ascoltare, un'intervista da trascrivere o una lezione registrata: Audio in testo lo scrive per te, senza che l'audio lasci il tuo dispositivo.",
      sections: [
        {
          h2: 'Passo passo',
          body: [
            'Apri [Audio in testo (trascrizione)](/audio-a-texto) e scegli un audio o un video: MP3, M4A, WAV, OGG (come i vocali di WhatsApp), MP4, MOV o WebM. Puoi anche premere **Registra con il microfono** e dettare.',
            "Lascia **Lingua dell'audio** su **Rileva automaticamente** o scegli la lingua se la conosci (italiano, inglese, spagnolo, francese e altre 8), poi premi **Trascrivi**. La prima volta viene scaricato il modello di riconoscimento vocale, che resta salvato nel tuo browser per le volte successive.",
            "Durante la trascrizione vedrai la percentuale; gli audio lunghi possono richiedere qualche minuto, quindi lascia aperta la scheda. Alla fine il testo compare in un riquadro, come nell'immagine, con la lingua rilevata.",
          ],
        },
        {
          h2: 'Correggere e scaricare',
          body: [
            "Il testo si può correggere nello stesso riquadro prima di copiarlo o scaricarlo. I nomi propri e i marchi sono ciò che sbaglia di più: nell'immagine (un vocale in spagnolo), «DocuSmart» è diventato «Docu Esmart». Poi scegli come salvarlo:",
            { ul: [
              '**Copia** o scarica in **.txt**, per incollarlo dove vuoi.',
              '**Word**, per continuare a modificarlo come documento.',
              '**.srt** e **.vtt**, sottotitoli con i loro tempi per YouTube, un lettore o un programma di montaggio video.',
            ] },
            { tip: 'I sottotitoli usano il testo riconosciuto con i suoi tempi; le correzioni che fai nel riquadro finiscono nel .txt e nel Word.' },
          ],
        },
        {
          h2: 'Riunioni e interviste: chi parla',
          body: [
            "Attiva **Riconoscere chi parla** e il testo viene diviso per persona (Parlante 1, Parlante 2…). Alla fine puoi dare un nome a ciascuno, e i sottotitoli li includono. La prima volta si scaricano circa 13 MB in più per riconoscere le voci; funziona meglio con voci chiare e senza musica di sottofondo.",
            "Con **Traduci in inglese**, la trascrizione esce direttamente in inglese, qualunque sia la lingua dell'audio.",
          ],
        },
        {
          h2: 'Audio lunghi',
          body: [
            "Si possono trascrivere audio fino a 2 ore. Se il tuo dura di più, o ti interessa solo una parte, taglialo prima con [Taglia audio o video](/recortar-audio-video). Se il file è un video molto pesante, [Video in MP3: estrai l'audio](/video-a-mp3) ne ricava l'audio e la trascrizione parte più in fretta.",
          ],
        },
        {
          h2: "L'audio non lascia mai il tuo dispositivo",
          body: [
            "La trascrizione avviene con l'IA dentro il tuo browser: né l'audio né il testo vengono inviati a un server. Per questo è adatta a interviste, consulti o riunioni che non andrebbero caricati su internet.",
          ],
        },
      ],
      steps: [
        { name: 'Apri Audio in testo', text: "Vai su docusmart.online/it/audio-in-testo e scegli l'audio o il video." },
        { name: 'Scegli la lingua', text: "Lasciala su automatico o scegli la lingua dell'audio." },
        { name: 'Trascrivi', text: 'Premi Trascrivi e aspetta che finisca.' },
        { name: 'Correggi e scarica', text: 'Sistema il testo e scaricalo in .txt, Word o sottotitoli.' },
      ],
      faq: [
        ['Funziona con i vocali di WhatsApp?', 'Sì. Salva o condividi il vocale come file e sceglilo nello strumento.'],
        ['Quanto è precisa la trascrizione?', 'Con un buon audio indovina la grande maggioranza delle parole. Il rumore, la musica o più persone che parlano insieme riducono la precisione; per questo puoi correggere il testo.'],
        ['Serve internet?', 'Solo la prima volta, per scaricare il modello. Poi funziona anche se resti senza connessione.'],
      ],
    },
    'convertir-un-powerpoint-a-pdf': {
      slug: 'convertire-un-powerpoint-in-pdf',
      title: 'Come convertire un PowerPoint in PDF senza Office, gratis | DocuSmart',
      description:
        'Converti la tua presentazione .pptx in PDF per inviarla, stamparla o caricarla su una piattaforma, senza avere PowerPoint installato. Gratis e senza caricare il file.',
      h1: 'Come convertire un PowerPoint in PDF',
      lead: "Un PDF si vede uguale su qualsiasi dispositivo e nessuno ne sposta l'impaginazione per sbaglio. Con PowerPoint in PDF converti la tua presentazione in pochi secondi, senza installare Office.",
      sections: [
        {
          h2: 'Perché inviare la presentazione in PDF',
          body: [
            "Molte piattaforme di università, aziende e bandi accettano solo PDF. Inoltre, il PDF si apre su qualsiasi cellulare senza PowerPoint, non cambia i font né l'ordine degli elementi e di solito pesa meno della presentazione originale. È anche più comodo da stampare, o perché il professore o il cliente lo riveda e aggiunga commenti senza rovinare l'impaginazione.",
          ],
        },
        {
          h2: 'Passo passo',
          body: [
            'Apri [PowerPoint in PDF](/powerpoint-a-pdf) e scegli la tua presentazione **.pptx**. Premi il pulsante per convertire.',
            "Vedrai il risultato accanto all'originale, come nell'immagine, con il numero di pagine del PDF (una per diapositiva) e il suo peso. Scorri le pagine con le frecce per controllarle.",
            'Se vuoi, cambia il nome e premi **Scarica**, oppure invialo direttamente con **Condividi**, **Google Drive** o **Dropbox**.',
          ],
        },
        {
          h2: 'Cosa si conserva',
          body: [
            "Si conservano il testo, le immagini, le forme e le tabelle di ogni diapositiva. Le animazioni e le transizioni non esistono in un PDF, e i grafici di PowerPoint non sono ancora inclusi: se una diapositiva ne contiene uno, vedrai un avviso con il numero di elementi rimasti fuori.",
            { tip: 'Il testo usa Carlito, un font con le stesse misure di Calibri, così le righe non si spostano. Se hai usato un font particolare, controlla quella diapositiva prima di inviare il PDF.' },
            'Se il tuo file è **.ppt** (di una vecchia versione di PowerPoint), aprilo e salvalo come .pptx prima di convertirlo.',
          ],
        },
        {
          h2: 'Dopo la conversione',
          body: [
            "Se il PDF pesa troppo per l'email o la piattaforma, riducilo con [Comprimere PDF](/comprimir-pdf). E se ti hanno mandato un PDF che devi trasformare in presentazione, [PDF in PowerPoint](/pdf-a-powerpoint) mette ogni pagina su una diapositiva.",
          ],
        },
        {
          h2: 'Senza caricare la tua presentazione',
          body: [
            "La conversione avviene nel tuo browser: la tua presentazione non viene caricata su nessun server. È adatta a proposte, relazioni o lavori che non vuoi ancora condividere con nessuno, e funziona allo stesso modo sul cellulare, su un tablet o sul computer del lavoro dove non puoi installare programmi.",
          ],
        },
      ],
      steps: [
        { name: 'Apri PowerPoint in PDF', text: 'Vai su docusmart.online/it/powerpoint-in-pdf e scegli il .pptx.' },
        { name: 'Converti', text: 'Premi il pulsante per convertire e aspetta qualche secondo.' },
        { name: 'Controlla le pagine', text: 'Scorri le pagine per vedere che tutto sia al suo posto.' },
        { name: 'Scarica', text: 'Scarica il PDF o invialo a Drive o Dropbox.' },
      ],
      faq: [
        ['Devo avere PowerPoint?', 'No. La conversione la fa DocuSmart nel tuo browser, sul cellulare o sul computer.'],
        ['Si vedono le note del relatore?', 'No. Il PDF contiene solo le diapositive, una per pagina.'],
        ['Funziona con le presentazioni di Google Slides o Keynote?', 'Sì, se prima le esporti come .pptx (in Google Slides: File › Scarica › Microsoft PowerPoint).'],
      ],
    },
    'abrir-un-csv-en-excel': {
      slug: 'aprire-un-csv-in-excel',
      title: 'Come convertire un CSV in Excel senza rovinare i dati | DocuSmart',
      description:
        'Converti un CSV in Excel (.xlsx) con ogni dato nella sua colonna, senza perdere gli accenti né gli zeri iniziali di CAP e codici. Gratis e senza caricare il file.',
      h1: 'Come convertire un CSV in Excel',
      lead: 'Apri un CSV con un doppio clic e finisce tutto in una sola colonna, gli accenti diventano simboli strani e i CAP perdono lo zero iniziale. CSV in Excel lo evita.',
      sections: [
        {
          h2: "Cos'è un CSV e perché si vede male",
          body: [
            "Un CSV è una tabella salvata come testo: ogni riga della tabella è una riga di testo e le colonne sono separate da virgole, punti e virgola o tabulazioni. Lo esportano le banche, le piattaforme di vendita, i moduli e quasi ogni sistema. Il problema è che Excel indovina il separatore e la codifica in base alle impostazioni del computer, e spesso sbaglia.",
          ],
        },
        {
          h2: 'Passo passo',
          body: [
            'Apri [CSV in Excel](/csv-a-excel) e scegli il file .csv. Il separatore (virgola, punto e virgola o tabulazione) viene rilevato da solo, così come la codifica, quindi le lettere accentate restano corrette.',
            "Premi il pulsante per convertire. Vedrai un'anteprima del foglio, come nell'immagine, e un riepilogo di quante righe e quanti numeri ha trovato.",
            'Scarica il **.xlsx** e aprilo in Excel, Google Sheets o LibreOffice: ogni dato è nella sua colonna.',
          ],
        },
        {
          h2: 'CAP, telefoni e codici',
          body: [
            "I dati con zeri iniziali si conservano come testo: il codice **00125** resta 00125 e non diventa 125, e un CAP o un numero di telefono che inizia con 0 non viene modificato né mostrato in notazione scientifica. Le quantità e i prezzi, invece, restano numeri, così puoi sommarli.",
            { tip: "L'anteprima è approssimativa. Quando apri il file in Excel, controlla che le colonne siano quelle che ti aspettavi, soprattutto se il CSV proveniva da un sistema poco comune." },
          ],
        },
        {
          h2: 'Al contrario: da Excel a CSV',
          body: [
            "Se una piattaforma ti chiede di caricare i dati in CSV, [Excel in CSV](/excel-a-csv) fa l'opposto. Usa il punto e virgola, così Excel in italiano lo riapre in colonne con un doppio clic, e se la cartella di lavoro ha più fogli ottieni un CSV per foglio, insieme in uno ZIP.",
            'E se i tuoi dati sono in un PDF (un estratto conto, un report), [Da PDF a Excel](/pdf-a-excel) ne ricava direttamente le tabelle.',
          ],
        },
        {
          h2: 'I tuoi dati restano sul tuo dispositivo',
          body: [
            'La conversione avviene nel tuo browser: elenchi di clienti, vendite o buste paga non vengono caricati su nessun server. È il modo più sicuro per aprire un file con dati personali di altre persone.',
          ],
        },
      ],
      steps: [
        { name: 'Apri CSV in Excel', text: 'Vai su docusmart.online/it/csv-in-excel e scegli il file .csv.' },
        { name: 'Converti', text: 'Il separatore e gli accenti vengono rilevati da soli.' },
        { name: "Controlla l'anteprima", text: 'Verifica le righe e le colonne.' },
        { name: 'Scarica il .xlsx', text: 'Aprilo in Excel con ogni dato nella sua colonna.' },
      ],
      faq: [
        ['Perché Excel mi mostra tutto in una colonna?', 'Perché il CSV usa un separatore diverso da quello che si aspetta il tuo Excel (virgola o punto e virgola). Convertendolo in .xlsx non dipende più da questo.'],
        ['E gli accenti che compaiono come Ã©?', 'È un problema di codifica. DocuSmart la rileva (UTF-8 o Windows-1252) e gli accenti tornano corretti.'],
        ['Ci sono limiti di righe?', 'Il limite è quello di Excel, poco più di un milione di righe per foglio.'],
      ],
    },
    'contar-las-palabras-de-un-texto': {
      slug: 'contare-le-parole-di-un-testo',
      title: 'Come contare le parole e i caratteri di un testo, gratis | DocuSmart',
      description:
        'Conta parole, caratteri con e senza spazi, frasi e paragrafi, il tempo di lettura e il livello di lettura del tuo testo. Gratis, all\'istante e senza inviarlo.',
      h1: 'Come contare le parole di un testo',
      lead: 'Un saggio con un minimo di parole, un riassunto con un massimo di caratteri o un post che non può superare il limite: il Contaparole e contacaratteri ti dà i numeri mentre scrivi.',
      sections: [
        {
          h2: 'Passo passo',
          body: [
            'Apri [Contaparole e contacaratteri](/contador-de-palabras) e scrivi o incolla il tuo testo nel riquadro. Puoi anche premere **Apri file** per caricare un .txt.',
            "I numeri si aggiornano mentre scrivi, come nell'immagine: **Parole**, **Caratteri**, **Caratteri senza spazi**, **Frasi**, **Paragrafi**, **Righe**, **Tempo di lettura** e **Tempo ad alta voce**.",
          ],
        },
        {
          h2: "Conta come l'università o la rivista",
          body: [
            "Un link, un indirizzo email o una parola con il trattino (come «socio-economico») contano come una sola parola, e abbreviazioni come «Prof.» non spezzano la frase. Così il numero coincide con quello dei programmi di videoscrittura.",
            'Il **Tempo ad alta voce** serve a preparare una presentazione o un discorso: ti dice quanto impiegherai a leggerlo a ritmo normale.',
          ],
        },
        {
          h2: 'Livello di lettura e limiti di caratteri',
          body: [
            "In **Livello di lettura** vedrai una barra con un punteggio: più è alto, più è facile da leggere, come nell'immagine. Per un testo in italiano si usa la formula di Flesch-Vacca (nell'esempio in spagnolo dell'immagine, quella di Fernández Huerta); funziona anche in inglese e in altre lingue, in base alla lingua del testo. Se risulta difficile, prova con frasi più corte e parole più comuni.",
            'In **Limiti di caratteri** vedi a colpo d\'occhio se il testo rientra in X (Twitter), in un SMS o in una didascalia di Instagram, e quanti caratteri sono di troppo se superi il limite.',
            'In **Parole più ripetute** vedi quali usi più spesso, utile per non ripetere la stessa parola in ogni riga.',
          ],
        },
        {
          h2: 'Testi in un PDF o in due versioni',
          body: [
            'Se il testo è dentro un PDF, estrailo prima con [Da PDF a testo](/pdf-a-texto) e incollalo nel contaparole. E per vedere cosa è cambiato tra due versioni dello stesso testo, [Confronta testi](/comparar-textos) evidenzia ciò che è stato aggiunto e ciò che è stato tolto.',
            { tip: 'Quello che scrivi non viene salvato: se chiudi la scheda, il testo si cancella. Copia il tuo lavoro prima di uscire.' },
          ],
        },
        {
          h2: 'Il tuo testo non viene inviato',
          body: [
            'Tutto viene contato nel tuo browser: i tuoi testi non vengono inviati a nessun server. Puoi incollare un compito non ancora consegnato o un documento riservato con tranquillità.',
          ],
        },
      ],
      steps: [
        { name: 'Apri il Contaparole', text: 'Vai su docusmart.online/it/conta-parole.' },
        { name: 'Incolla il tuo testo', text: 'Scrivilo, incollalo o apri un file .txt.' },
        { name: 'Guarda i numeri', text: "Parole, caratteri, frasi e tempo di lettura all'istante." },
        { name: 'Controlla il livello', text: 'Verifica il livello di lettura e i limiti di caratteri.' },
      ],
      faq: [
        ['Conta gli spazi come caratteri?', 'Mostra entrambi i numeri: Caratteri (spazi inclusi) e Caratteri senza spazi.'],
        ['Quante parole ci sono in una pagina?', "Dipende dal carattere e dall'interlinea, ma una pagina a interlinea doppia contiene circa 250-300 parole."],
        ['Funziona in altre lingue?', 'Sì. Conta testi in inglese, portoghese, francese e altre lingue, e il livello di lettura usa la formula della lingua del testo.'],
      ],
    },
    'crear-una-contrasena-segura': {
      slug: 'creare-una-password-sicura',
      title: 'Come creare una password sicura e facile da ricordare, gratis | DocuSmart',
      description:
        'Genera password sicure e casuali o frasi facili da ricordare, scegli lunghezza e caratteri e guarda quanto sono forti. Create nel tuo browser: né salvate né inviate.',
      h1: 'Come creare una password sicura',
      lead: 'Una password corta o già usata su un altro sito si indovina in pochi secondi. Con il Generatore di password sicure ne crei una nuova, lunga e casuale, per ogni account.',
      sections: [
        {
          h2: 'Cosa rende sicura una password',
          body: [
            "Ciò che conta di più è la **lunghezza** e che sia **casuale**: una password di 16 caratteri mescolati richiede moltissimo più tempo per essere indovinata rispetto a una di 8, e una parola del dizionario con un numero alla fine («Italia2026») si scopre quasi all'istante. La seconda regola è non ripeterla: se un sito subisce una fuga di dati, tutti gli account con la stessa password restano esposti.",
          ],
        },
        {
          h2: 'Passo passo',
          body: [
            'Apri [Generatore di password sicure](/generador-de-contrasenas). Vedrai già una password creata a caso, con la sua **Sicurezza** in una barra colorata.',
            "Regola la **Lunghezza** con il cursore (da 6 a 128 caratteri) e scegli cosa includere: **Minuscole**, **Maiuscole**, **Numeri** e **Simboli**. Attiva **Evita caratteri che si confondono** se devi copiarla a mano, come nell'immagine: così non compaiono la I, la l, l'1, la O né lo 0.",
            "Premi **Copia** e incollala nel sito. Se non ti piace, **Generane un'altra** ne crea una nuova all'istante.",
            { tip: 'Se un sito non accetta certi simboli, scrivili in **Escludi caratteri** e non compariranno.' },
          ],
        },
        {
          h2: 'Una frase facile da ricordare',
          body: [
            'Per la password che devi scrivere a memoria (quella del computer, quella del gestore di password), scegli **Frase facile da ricordare**. È composta da parole prese a caso da un elenco di oltre mille, in spagnolo o in inglese, separate da un trattino, un punto, un trattino basso, uno spazio o una virgola. Puoi mettere la maiuscola iniziale e aggiungere un numero.',
            'Quattro o cinque parole a caso sono più sicure di una password corta piena di simboli, e molto più facili da ricordare.',
          ],
        },
        {
          h2: 'Dove conservarla',
          body: [
            'Usa una password diversa per ogni sito e conservala in un gestore di password (quello del tuo browser o uno come Bitwarden). Per proteggere un documento, [Proteggere PDF con password](/proteger-pdf) gli aggiunge una password che puoi creare qui.',
            'Le password vengono generate nel tuo browser con il suo generatore crittografico: non vengono salvate né inviate a nessun server, nemmeno a DocuSmart.',
          ],
        },
      ],
      steps: [
        { name: 'Apri il generatore', text: 'Vai su docusmart.online/it/generatore-password.' },
        { name: 'Scegli lunghezza e caratteri', text: 'Almeno 16 caratteri, con maiuscole, numeri e simboli.' },
        { name: 'Controlla la sicurezza', text: 'La barra deve dire forte o molto forte.' },
        { name: 'Copiala e conservala', text: 'Incollala nel sito e salvala nel tuo gestore di password.' },
      ],
      faq: [
        ['DocuSmart può vedere la password che creo?', 'No. Viene creata nel tuo browser e non viene salvata né inviata da nessuna parte.'],
        ['Quanto deve essere lunga?', "Almeno 16 caratteri per gli account importanti come l'email o la banca. Se è una frase, quattro o cinque parole."],
        ['È meglio una frase o una password casuale?', 'Sono entrambe sicure se sono lunghe. La frase è più facile da ricordare; la password casuale è migliore da salvare in un gestore.'],
      ],
    },
  },
  alts: {
    'sacar-el-audio-de-un-video': [
      'Video in MP3 con il video vacaciones.mp4 caricato, il suo lettore, le opzioni di formato MP3, M4A, WAV e OGG, la qualità Normale o Alta e il pulsante Estrai audio.',
      "Audio pronto: lettore dell'MP3 estratto, nome del file e pulsanti Scarica, Condividi, Google Drive e Dropbox.",
    ],
    'comprimir-un-video-para-whatsapp': [
      "Comprimi video con il video vacaciones.mp4 caricato e l'opzione Dimensione massima su WhatsApp (64 MB), accanto a Per qualità, Discord (20 MB), E-mail (25 MB) e Altro, e il pulsante Comprimi video.",
      'Video compresso pronto: peso prima e dopo con la percentuale risparmiata, un lettore per controllarlo, il nome vacaciones-comprimido.mp4 e il pulsante Scarica.',
    ],
    'recortar-un-video-o-un-audio': [
      'Taglia audio o video con il video caricato, Inizio a 0:02 e Fine a 0:06, i pulsanti Imposta inizio qui e Imposta fine qui, la durata del taglio (0:04) e il pulsante Taglia.',
    ],
    'quitar-el-fondo-de-una-foto': [
      'Rimuovere lo sfondo: la foto di una tazza blu su un tavolo, prima con la parete e il tavolo sullo sfondo e dopo da sola, con lo sfondo trasparente.',
    ],
    'pasar-un-audio-a-texto': [
      'Trascrizione di un vocale in spagnolo, con la lingua rilevata, il testo modificabile e i pulsanti Copia, .txt, Word (.docx), .srt e .vtt.',
    ],
    'convertir-un-powerpoint-a-pdf': [
      'PowerPoint in PDF: a sinistra la presentazione .pptx e a destra il PDF di 3 pagine con la copertina «Informe trimestral», il nome del file e il pulsante Scarica.',
    ],
    'abrir-un-csv-en-excel': [
      "CSV in Excel: il file inventario.csv convertito in un foglio con le colonne Código, Producto, Cantidad, Precio e Proveedor, i codici con gli zeri iniziali e l'avviso di 7 righe in 1 foglio.",
    ],
    'contar-las-palabras-de-un-texto': [
      "Contaparole con un testo in spagnolo sull'acqua: 101 parole, 548 caratteri, 446 senza spazi, 7 frasi, 3 paragrafi, 5 righe e i tempi di lettura e ad alta voce.",
      "Livello di lettura del testo: 89 su 100, facile, con una barra verde e la formula di Fernández Huerta usata per lo spagnolo.",
    ],
    'crear-una-contrasena-segura': [
      "Generatore di password con una password di 20 caratteri, sicurezza molto forte, i pulsanti Copia e Generane un'altra, e le opzioni minuscole, maiuscole, numeri, simboli ed evita caratteri che si confondono.",
    ],
  },
}
