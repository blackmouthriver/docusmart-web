// Guías del lote 5 (W-101) en italiano: textos y textos alternativos de sus capturas.
export default {
  guides: {
    'reducir-el-peso-de-una-foto': {
      slug: 'ridurre-il-peso-di-una-foto',
      title: 'Come ridurre il peso di una foto, gratis e senza caricarla | DocuSmart',
      description:
        "Riduci il peso delle foto JPG, PNG, WebP o HEIC per l'email, WhatsApp o un modulo che chiede meno di 200 KB. Gratis, in blocco e senza caricarle online.",
      h1: 'Come ridurre il peso di una foto',
      lead: "Una foto del cellulare può pesare 4 o 5 MB: troppo per un'email, una pagina web o il portale che accetta solo file da 200 KB. Qui la alleggerisci senza che si noti la differenza.",
      sections: [
        {
          h2: 'A cosa serve',
          body: [
            "Le foto leggere si inviano più in fretta, occupano meno spazio sul cellulare e fanno caricare prima una pagina web. Inoltre molte pratiche online fissano un peso massimo per la foto o il documento scansionato, e se lo superi il sistema non ti lascia andare avanti.",
          ],
        },
        {
          h2: 'Passo passo',
          body: [
            'Apri [Comprimere immagine](/comprimir-imagen) e tocca per scegliere una o più immagini: JPG, PNG, WebP, HEIC, GIF o BMP. Puoi aggiungerne altre anche dopo; ognuna compare nell\'elenco con il suo peso.',
            "Scegli il **Livello di compressione**, il **Formato** e, se ti chiedono un peso preciso, la **Dimensione massima**, come nell'immagine. Poi premi **Comprimi** (con più foto, il pulsante dice quante sono).",
            'Vedrai la foto prima e dopo, e di quanto è sceso il peso: per esempio, «Da 3,8 MB a 420 KB (89% in meno)». Scarica ogni immagine con il suo pulsante oppure, se sono più di una, tutte insieme in uno ZIP.',
          ],
        },
        {
          h2: 'Quale livello scegliere',
          body: [
            { ul: [
              '**Leggera**: quasi nessuna differenza visibile; mantiene le dimensioni originali della foto.',
              "**Consigliata**: un buon equilibrio; porta la foto a 2560 px al massimo sul lato più lungo, ideale da inviare o pubblicare.",
              "**Massima**: la più leggera; 1600 px al massimo sul lato più lungo, per l'email o WhatsApp.",
              '**Personalizzata**: scegli tu la **Qualità** con un cursore, dal 10% al 100%.',
            ] },
            "Se una foto era già ottimizzata e non si può ridurre di più, DocuSmart ti restituisce l'originale invece di una copia che pesa uguale o di più.",
          ],
        },
        {
          h2: 'Quando ti chiedono un peso preciso',
          body: [
            "In **Dimensione massima** scegli 50 KB, 100 KB, 200 KB, 500 KB o 1 MB, oppure **Altro** per scrivere il numero di KB richiesto. DocuSmart abbassa prima la qualità e, se non basta, anche le dimensioni dell'immagine finché non rientra. Se una foto non può arrivare a quel peso senza rovinarsi troppo, ti dice quale, così puoi provare con un limite più alto.",
            "In **Formato**, **Come l'originale** mantiene ogni immagine nel suo formato: un PNG resta PNG, quindi conserva lo sfondo trasparente. **JPG** è il più accettato nei moduli, e **WebP** pesa ancora meno ed è adatto alle pagine web.",
            { tip: 'Se ti serve una misura in pixel (per esempio, 1080 di larghezza), usa prima [Ridimensionare immagine](/redimensionar-imagen) e poi comprimila.' },
          ],
        },
        {
          h2: 'Le tue foto non lasciano il dispositivo',
          body: [
            "La compressione avviene nel tuo browser: le foto non vengono caricate su nessun server. Inoltre, comprimendo si eliminano i dati nascosti della foto (EXIF), come la posizione GPS, che non serve inviare a nessuno.",
          ],
        },
      ],
      steps: [
        { name: 'Scegli le foto', text: 'Vai su docusmart.online/it/comprimere-immagine e scegli una o più immagini.' },
        { name: 'Scegli il livello', text: 'Leggera, Consigliata, Massima o Personalizzata e, se te lo chiedono, una dimensione massima.' },
        { name: 'Comprimi', text: 'Premi Comprimi e confronta il prima e il dopo.' },
        { name: 'Scarica', text: 'Scarica ogni immagine o tutte insieme in uno ZIP.' },
      ],
      faq: [
        ['Di quanto scende il peso?', 'Dipende dalla foto. Con il livello Consigliata, una foto del cellulare di solito scende tra il 60% e il 90%.'],
        ['Si nota la differenza?', "Con i livelli Leggera e Consigliata, a occhio nudo quasi per niente. Il livello Massima riduce anche le dimensioni, a 1600 px sul lato più lungo."],
        ['Posso comprimere più foto insieme?', 'Sì. Sceglile tutte: vengono compresse con le stesse opzioni e le scarichi insieme in uno ZIP.'],
      ],
    },
    'recortar-una-foto': {
      slug: 'ritagliare-una-foto',
      title: 'Come ritagliare una foto quadrata, in 16:9 o a mano libera, gratis | DocuSmart',
      description:
        'Ritaglia una foto in 1:1 per il profilo, in 16:9 per una copertina o a mano libera, trascinando il riquadro. Gratis, senza perdere qualità né caricarla.',
      h1: 'Come ritagliare una foto',
      lead: "Togliere quello che avanza ai bordi, rendere quadrata una foto per il profilo o adattarla alla misura di una copertina: con Ritagliare immagine scegli il riquadro e tieni solo quella parte.",
      sections: [
        {
          h2: 'A cosa serve',
          body: [
            "Una foto raramente viene inquadrata alla perfezione: resta un pezzo di tavolo, un dito nell'angolo o troppo cielo. E molte piattaforme chiedono una forma precisa, come la foto profilo quadrata o la copertina allungata. Ritagliare ti permette di scegliere esattamente quale parte si vede, e intanto la foto diventa più leggera, perché ha meno pixel.",
          ],
        },
        {
          h2: 'Passo passo',
          body: [
            'Apri [Ritagliare immagine](/recortar-imagen) e tocca per scegliere un\'immagine. Vedrai il nome e le dimensioni in pixel, e sopra la foto un riquadro.',
            "Scegli le **Proporzioni** o lascia **Libero**, e regola il riquadro trascinando i bordi, gli angoli o il riquadro intero, come nell'immagine. Sotto vedrai le dimensioni in pixel del risultato. Se sbagli, **Ripristina** rimette il riquadro al centro.",
            'Premi **Ritaglia immagine**. Confronta la foto prima e dopo e scaricala.',
          ],
        },
        {
          h2: 'Quali proporzioni usare',
          body: [
            { ul: [
              '**1:1** (quadrata): foto profilo su WhatsApp, Instagram e la maggior parte dei social.',
              '**16:9**: copertine, miniature dei video e schermi larghi. **9:16** è lo stesso ma in verticale, per le storie.',
              '**4:3** e **3:4**: quelle delle foto stampate e di molte fotocamere.',
              '**Libero**: il riquadro prende la forma che vuoi, per togliere solo un bordo.',
            ] },
            "Con proporzioni fisse, quando sposti un bordo l'altro si regola da solo perché la forma non cambi. Così non devi calcolare niente: sposti il riquadro finché la parte importante non è dentro, per esempio il tuo viso al centro della foto profilo.",
            { tip: 'Se poi ti serve una misura esatta, come 1080 × 1080 px, ritaglia prima in 1:1 e poi usa [Ridimensionare immagine](/redimensionar-imagen).' },
          ],
        },
        {
          h2: 'Non perde qualità',
          body: [
            "Ritagliando si toglie solo la parte fuori dal riquadro: quello che tieni mantiene la sua risoluzione, senza essere compresso più del necessario. Se il file resta pesante, puoi ridurne il peso dopo con [Comprimere immagine](/comprimir-imagen).",
          ],
        },
        {
          h2: 'La tua foto non lascia il dispositivo',
          body: [
            "Tutto avviene nel tuo browser: la foto non viene caricata su nessun server. Inoltre si eliminano i dati nascosti della foto (EXIF), come la posizione GPS.",
          ],
        },
      ],
      steps: [
        { name: 'Scegli la foto', text: "Vai su docusmart.online/it/ritagliare-immagine e scegli l'immagine." },
        { name: 'Scegli le proporzioni', text: 'Libero, 1:1, 16:9 o altre.' },
        { name: 'Regola il riquadro', text: 'Trascina i bordi, gli angoli o il riquadro intero.' },
        { name: 'Ritaglia', text: 'Premi Ritaglia immagine e scarica il risultato.' },
      ],
      faq: [
        ['Quali proporzioni uso per una foto profilo?', "1:1, quella quadrata. Per copertine e video, 16:9; per le storie, 9:16."],
        ['Si perde qualità ritagliando?', 'No: si toglie solo la parte fuori dal riquadro e il resto mantiene la sua risoluzione.'],
        ['Posso ritagliare più foto insieme?', 'No: il ritaglio si fa una foto alla volta, perché ognuna ha bisogno del suo riquadro.'],
      ],
    },
    'convertir-un-word-a-pdf': {
      slug: 'convertire-un-word-in-pdf',
      title: 'Come convertire un Word in PDF gratis, senza Office né iscrizione | DocuSmart',
      description:
        "Trasforma un documento Word (.docx) in PDF con titoli, tabelle, immagini e numeri di pagina, dal cellulare o dal computer. Gratis e senza caricare il file.",
      h1: 'Come convertire un Word in PDF',
      lead: "Il PDF si vede uguale su qualsiasi dispositivo e nessuno lo modifica per sbaglio. Per questo è il formato richiesto per curriculum, compiti e pratiche. Qui converti il tuo Word senza avere Office installato.",
      sections: [
        {
          h2: 'A cosa serve',
          body: [
            "Un documento Word può apparire diverso a seconda del programma, della versione o dei font del dispositivo che lo apre: le tabelle si spostano, cambiano le interruzioni di pagina. Un PDF resta fisso. Convertilo prima di inviare un curriculum, consegnare un compito o caricare un documento su un portale.",
          ],
        },
        {
          h2: 'Passo passo',
          body: [
            "Apri [Da Word a PDF](/word-a-pdf) e tocca per selezionare un documento Word (.docx), oppure trascinalo sulla pagina. Compare nell'elenco con il nome e il peso.",
            "Premi **Converti**. In pochi secondi vedrai **Ecco il tuo PDF**, con l'anteprima del risultato accanto al documento originale, come nell'immagine.",
            'Controlla le pagine, cambia il nome se vuoi e premi **Scarica**, oppure invialo direttamente con **Condividi**, **Google Drive** o **Dropbox**.',
          ],
        },
        {
          h2: 'Cosa si conserva',
          body: [
            { ul: [
              "**Pagina**: il formato, i margini, l'intestazione e il piè di pagina con il numero di pagina.",
              "**Testo**: i titoli, i colori, l'evidenziazione, i rientri e l'interlinea.",
              '**Elenchi e tabelle**: i punti elenco e la numerazione, e le tabelle con le loro larghezze, le celle unite e gli sfondi.',
              '**Immagini**: con le loro dimensioni.',
            ] },
            "Il testo usa font liberi con le stesse misure di Calibri e Times New Roman, quindi righe e pagine vanno a capo quasi nello stesso punto. I grafici, gli SmartArt e le immagini che fluttuano intorno al testo possono risultare diversi: controlla quelle pagine nell'anteprima.",
            { tip: 'Funziona solo con i .docx (Word 2007 e successivi). Se il tuo file è un vecchio .doc, aprilo in Word e salvalo come .docx.' },
          ],
        },
        {
          h2: 'E al contrario',
          body: [
            "Se hai un PDF e devi modificarlo in Word, usa [Da PDF a Word](/pdf-a-word). E se il PDF che ottieni pesa troppo per un'email o un portale, riducine il peso con [Comprimere PDF](/comprimir-pdf).",
          ],
        },
        {
          h2: 'Il tuo documento non lascia il dispositivo',
          body: [
            "La conversione avviene nel tuo browser: il documento non viene caricato su nessun server. È importante per ciò che si converte quasi sempre in PDF, come contratti, curriculum o compiti non ancora consegnati.",
          ],
        },
      ],
      steps: [
        { name: 'Scegli il Word', text: 'Vai su docusmart.online/it/word-in-pdf e scegli il documento .docx.' },
        { name: 'Converti', text: 'Premi Converti.' },
        { name: 'Controlla', text: "Guarda l'anteprima del PDF accanto all'originale." },
        { name: 'Scarica', text: 'Scarica il PDF o condividilo.' },
      ],
      faq: [
        ['Viene uguale a Word?', 'Molto simile: mantiene margini, intestazioni, tabelle, elenchi e immagini. I grafici, gli SmartArt e le immagini fluttuanti possono risultare diversi.'],
        ['Funziona con i file .doc?', 'No: solo .docx. Apri il .doc in Word e salvalo come .docx.'],
        ['Devo avere Office?', 'No. La conversione la fa DocuSmart nel tuo browser, sul cellulare o sul computer.'],
      ],
    },
    'convertir-un-excel-a-pdf': {
      slug: 'convertire-un-excel-in-pdf',
      title: 'Come convertire un Excel in PDF con ogni foglio come tabella | DocuSmart',
      description:
        "Trasforma una cartella di lavoro Excel (.xlsx) in PDF: ogni foglio diventa una tabella con l'intestazione su ogni pagina. Gratis e senza caricare il file.",
      h1: 'Come convertire un Excel in PDF',
      lead: "Per inviare un preventivo, un inventario o un report che nessuno deve modificare, la cosa migliore è un PDF. Qui converti la tua cartella di lavoro Excel e ogni foglio diventa una tabella facile da leggere e stampare.",
      sections: [
        {
          h2: 'A cosa serve',
          body: [
            "Un foglio di calcolo si può modificare per sbaglio, e quando lo apri in un altro programma a volte le colonne non ci stanno o la stampa viene tagliata. In PDF i numeri restano fissi e si vedono uguali su qualsiasi dispositivo, ideale per mandare un preventivo, un listino prezzi o un report.",
          ],
        },
        {
          h2: 'Passo passo',
          body: [
            'Apri [Da Excel a PDF](/excel-a-pdf) e tocca per selezionare una cartella di lavoro Excel (.xlsx), oppure trascinala sulla pagina.',
            "Premi **Converti**. In pochi secondi vedrai **Ecco il tuo PDF**, con l'anteprima accanto al file originale, come nell'immagine.",
            'Controlla le pagine, cambia il nome se vuoi e premi **Scarica**, oppure invialo direttamente con **Condividi**, **Google Drive** o **Dropbox**.',
          ],
        },
        {
          h2: 'Come diventa ogni foglio',
          body: [
            { ul: [
              '**Una tabella per foglio**: ogni foglio della cartella di lavoro diventa una tabella nel PDF.',
              "**Intestazione su ogni pagina**: se la tabella occupa più pagine, la riga dei titoli si ripete in alto, così non devi tornare indietro per vedere cos'era ogni colonna.",
              '**Fogli larghi**: con più di 6 colonne il PDF usa la pagina orizzontale, e con più di 10 un carattere più piccolo, perché tutto ci stia.',
              '**Numeri**: si salvano i valori (i risultati delle formule), con i numeri allineati a destra.',
            ] },
            'I colori, i bordi e i grafici di Excel non vengono inclusi: il PDF mostra i dati in una tabella pulita.',
            { tip: 'Se un foglio ha tantissime colonne, copia prima in un altro foglio solo quelle che ti serve mostrare. Il PDF si leggerà molto meglio.' },
          ],
        },
        {
          h2: 'Altre conversioni di Excel',
          body: [
            'Se hai la tabella in un PDF e ti serve in Excel per fare somme o filtrare, usa [Da PDF a Excel](/pdf-a-excel). E se un programma o una piattaforma ti chiede i dati in CSV, usa [Excel in CSV](/excel-a-csv).',
          ],
        },
        {
          h2: 'I tuoi dati non lasciano il dispositivo',
          body: [
            "La conversione avviene nel tuo browser: la cartella di lavoro non viene caricata su nessun server. È importante per ciò che di solito c'è in un foglio di calcolo, come prezzi, buste paga o dati dei clienti.",
          ],
        },
      ],
      steps: [
        { name: "Scegli l'Excel", text: 'Vai su docusmart.online/it/excel-in-pdf e scegli la cartella di lavoro .xlsx.' },
        { name: 'Converti', text: 'Premi Converti.' },
        { name: 'Controlla', text: "Guarda nell'anteprima come è venuto ogni foglio." },
        { name: 'Scarica', text: 'Scarica il PDF o condividilo.' },
      ],
      faq: [
        ['Cosa succede se il foglio è molto largo?', 'Con più di 6 colonne il PDF usa la pagina orizzontale, e con più di 10 un carattere più piccolo.'],
        ['Le formule si conservano?', 'Si conservano i loro risultati. I colori, i bordi e i grafici non vengono inclusi.'],
        ['Funziona con i vecchi file .xls?', 'No: solo .xlsx. Apri il file in Excel e salvalo come .xlsx.'],
      ],
    },
    'llenar-un-formulario-pdf': {
      slug: 'compilare-un-modulo-pdf',
      title: 'Come compilare un modulo PDF senza stamparlo, gratis | DocuSmart',
      description:
        "Compila i campi di un modulo PDF dal cellulare o dal computer, salva le risposte e appiattiscilo per inviarlo. Gratis e senza caricare i tuoi dati su internet.",
      h1: 'Come compilare un modulo PDF senza stamparlo',
      lead: "Richieste, iscrizioni, aggiornamenti dei dati: molti moduli arrivano in PDF con caselle da riempire. Qui li compili sullo schermo, senza stampare né scansionare, e li lasci pronti da inviare.",
      sections: [
        {
          h2: 'A cosa serve',
          body: [
            "Stampare un modulo, compilarlo a mano e scansionarlo richiede tempo, e a volte la calligrafia non si capisce. Se il PDF ha campi compilabili, puoi scrivere le risposte direttamente, controllare che non manchi niente e inviarlo in pochi minuti.",
          ],
        },
        {
          h2: 'Passo passo',
          body: [
            'Apri [Compilare modulo PDF](/llenar-formulario-pdf) e tocca per selezionare il modulo PDF. DocuSmart trova i campi, ti dice quanti sono e li segna sulla pagina.',
            "Scrivi le risposte nell'elenco dei campi, ordinato per pagina, come nell'immagine. Toccando un riquadro della pagina si apre il suo campo, e viceversa. Quelli obbligatori hanno un asterisco e in basso vedi quanti campi hanno già una risposta.",
            'Se devi inviarlo, spunta **Appiattisci il modulo** e premi **Compila modulo**. Vedrai **Ecco il tuo modulo**: controllalo e scaricalo.',
            { tip: 'Se manca qualche campo obbligatorio, DocuSmart ti dice quali prima che tu lo invii incompleto.' },
          ],
        },
        {
          h2: 'Quali campi si possono compilare',
          body: [
            { ul: [
              '**Caselle di testo**: nomi, indirizzi, date. Se il campo ha un limite di caratteri, vedrai quanti ne hai usati.',
              '**Caselle di controllo**: da spuntare o togliere.',
              "**Opzioni**: ne scegli una tra varie; con **Togli la selezione** la lasci di nuovo vuota.",
              "**Menu a tendina**: compare **— Scegli un'opzione —** finché non scegli.",
            ] },
            "Funziona con i moduli PDF con campi compilabili (AcroForm), che sono la stragrande maggioranza. Se il PDF non ha campi, DocuSmart te lo dice e puoi crearli tu con **Crea campi**, oppure scrivere sopra con [Modificare PDF](/editar-pdf).",
          ],
        },
        {
          h2: 'Appiattire, salvare e compilare di nuovo',
          body: [
            "**Appiattire** trasforma le risposte in una parte fissa del documento: si vedono uguali in qualsiasi lettore e non si possono più cambiare. È quello che consigliamo per inviarlo. Se non lo appiattisci, il modulo resta modificabile e puoi completarlo dopo qui o in qualsiasi lettore PDF.",
            'Con **Salva risposte** scarichi un file con quello che hai scritto, e con **Carica risposte** lo rimetti nello stesso modulo. È utile per i moduli che compili ogni mese o ogni semestre. Se poi va anche firmato, fallo dopo con [Firmare PDF](/firmar-pdf).',
          ],
        },
        {
          h2: 'I tuoi dati non lasciano il dispositivo',
          body: [
            "Il modulo e le tue risposte vengono elaborati nel tuo browser; niente viene caricato su un server. È importante, perché un modulo di solito chiede il numero del tuo documento d'identità, il tuo indirizzo o i tuoi dati sanitari.",
          ],
        },
      ],
      steps: [
        { name: 'Apri il modulo', text: 'Vai su docusmart.online/it/compilare-modulo-pdf e scegli il PDF.' },
        { name: 'Scrivi le risposte', text: 'Compila ogni campo; quelli obbligatori hanno un asterisco.' },
        { name: 'Appiattiscilo', text: 'Spunta Appiattisci il modulo se devi inviarlo.' },
        { name: 'Salvalo', text: 'Premi Compila modulo e scarica il PDF.' },
      ],
      faq: [
        ['Cosa significa appiattire?', 'Che le risposte restano fisse nel documento e non si possono più cambiare. Senza appiattirlo, il modulo resta modificabile.'],
        ['Cosa faccio se il PDF non ha campi?', 'Puoi crearli tu con Crea campi, oppure scrivere sopra con Modificare PDF.'],
        ['Posso continuare a compilarlo dopo?', 'Sì, se non lo appiattisci. Puoi anche salvare le risposte in un file e caricarle di nuovo.'],
      ],
    },
    'sacar-las-imagenes-de-un-pdf': {
      slug: 'estrarre-le-immagini-da-un-pdf',
      title: 'Come estrarre le immagini da un PDF nella qualità originale | DocuSmart',
      description:
        "Estrai le foto, i loghi e i grafici di un PDF, ognuno separato e senza perdere qualità. Scegli quali vuoi e scaricali in uno ZIP. Gratis e senza caricare nulla.",
      h1: 'Come estrarre le immagini da un PDF',
      lead: "La foto di un prodotto in un catalogo, il logo di un documento, una planimetria dentro una relazione: con Estrarre immagini le ottieni così come sono nel PDF, senza screenshot sfocati.",
      sections: [
        {
          h2: 'A cosa serve',
          body: [
            "Uno screenshot perde risoluzione e si porta dietro quello che c'è intorno. Estrarre l'immagine ti dà il file originale inserito nel PDF, alla sua dimensione reale, pronto da usare in una presentazione, una pagina web o un post. E se il PDF contiene molte foto, le estrai tutte in una volta invece di catturarle una per una.",
          ],
        },
        {
          h2: 'Passo passo',
          body: [
            "Apri [Estrarre immagini da un PDF](/extraer-imagenes-pdf) e tocca per selezionare un PDF. Vedrai un'anteprima delle sue pagine.",
            "Premi **Cerca immagini**. Compaiono tutte le foto e i grafici che contiene, ognuno con la pagina da cui proviene, le dimensioni, il formato e il peso, come nell'immagine.",
            'Tocca quelle che vuoi per sceglierle, oppure usa **Seleziona tutte**. Scaricale una per una con il loro pulsante o tutte quelle scelte insieme in uno ZIP.',
          ],
        },
        {
          h2: 'Qualità e decorazioni',
          body: [
            { ul: [
              '**Foto JPEG**: escono identiche alle originali, copiate così come sono.',
              '**Le altre**: vengono salvate in PNG, che non perde qualità.',
              "**Immagini piccole**: l'opzione per saltare icone, punti elenco e decorazioni sotto i 40 px è già spuntata, così non riempiono l'elenco. Togli la spunta se cerchi proprio un'icona.",
            ] },
            "Se qualche immagine usa un formato poco comune che il browser non può convertire (JPEG 2000, fax o JBIG2), DocuSmart ti dice quante sono. Sopra i risultati ti indica anche quante immagini verranno salvate nello ZIP.",
            { tip: 'Non compare niente? Se il PDF è un documento scansionato, ogni pagina è una sola grande immagine: in quel caso usa [Da PDF a JPG](/pdf-a-jpg).' },
          ],
        },
        {
          h2: 'Solo le foto o la pagina intera?',
          body: [
            "Estrarre immagini prende solo quello che c'è dentro, senza il testo. Se vuoi la pagina completa come immagine, con la sua impaginazione, usa [Da PDF a JPG](/pdf-a-jpg). E se le foto estratte pesano molto, riducine il peso con [Comprimere immagine](/comprimir-imagen).",
          ],
        },
        {
          h2: 'Il tuo PDF non lascia il dispositivo',
          body: [
            "Tutto avviene nel tuo browser: il PDF non viene caricato su nessun server. Rispetta il diritto d'autore: usa le immagini di documenti tuoi o che hai il permesso di usare.",
          ],
        },
      ],
      steps: [
        { name: 'Scegli il PDF', text: 'Vai su docusmart.online/it/estrarre-immagini-pdf e scegli il file.' },
        { name: 'Cerca le immagini', text: 'Premi Cerca immagini.' },
        { name: 'Scegli quelle che vuoi', text: 'Toccale o usa Seleziona tutte.' },
        { name: 'Scaricale', text: 'Una per una o tutte insieme in uno ZIP.' },
      ],
      faq: [
        ['Le immagini perdono qualità?', 'No. Le foto JPEG escono identiche alle originali e le altre vengono salvate in PNG, che non perde qualità.'],
        ['Perché in un PDF scansionato non compare niente?', 'Perché ogni pagina scansionata è una sola immagine. In quel caso usa Da PDF a JPG.'],
        ['Che differenza c\'è con Da PDF a JPG?', "Da PDF a JPG trasforma ogni pagina intera in un'immagine; Estrarre immagini prende solo le foto e i grafici che ci sono dentro."],
      ],
    },
    'leer-un-codigo-qr': {
      slug: 'leggere-un-codice-qr',
      title: 'Come leggere un codice QR con la fotocamera o da una foto | DocuSmart',
      description:
        'Leggi un codice QR con la fotocamera o da una foto, uno screenshot o un PDF. Ti mostra dove porta prima di aprirlo. Gratis e senza installare app.',
      h1: 'Come leggere un codice QR',
      lead: "Un QR su un manifesto, sul tavolo di un ristorante o in uno screenshot che ti hanno mandato in chat: qui lo leggi dal browser, senza installare un'app, e vedi cosa contiene prima di aprire qualsiasi cosa.",
      sections: [
        {
          h2: 'A cosa serve',
          body: [
            "Non tutti i cellulari leggono i QR dalla fotocamera, e un computer quasi mai. Inoltre, spesso il codice non è davanti a te ma in una foto, uno screenshot o un PDF. Con Leggere codice QR lo leggi in tutti questi casi.",
          ],
        },
        {
          h2: 'Passo passo',
          body: [
            "Apri [Leggere codice QR](/leer-codigo-qr). Con **Fotocamera**, premi **Apri fotocamera** e inquadra il codice; la prima volta il browser ti chiede il permesso di usarla. Con **Da immagine**, premi **Scegli immagine o PDF** e scegli la foto, lo screenshot o il documento.",
            "Il codice si legge da solo. Vedrai che tipo di dato è (**URL**, **Testo**, **Wi-Fi**, **Contatto**, **Email**, **Telefono** e altri) e il suo contenuto, come nell'immagine.",
            'Usa il pulsante giusto: **Apri link**, **Copia**, **Copia password** di una rete Wi-Fi o **Salva contatto (.vcf)**. Per leggerne un altro, premi **Leggi un altro QR**.',
            { tip: 'Puoi anche incollare uno screenshot con un QR (Ctrl+V) senza salvarlo prima come file.' },
          ],
        },
        {
          h2: 'Prima di aprire un link',
          body: [
            "Un QR può portare a qualsiasi pagina, per questo DocuSmart non la apre mai da solo. Prima ti mostra **Questo link porta a:** con il nome del sito, così controlli che sia quello che ti aspetti, e ti avvisa se il link non è cifrato (http) o se il dominio usa lettere di altri alfabeti che possono imitare un altro sito.",
            { ul: [
              'Diffida dei QR incollati sopra altri nei luoghi pubblici.',
              'Non scrivere password o dati di pagamento su una pagina a cui sei arrivato tramite un QR se non sei sicuro che sia quella giusta.',
            ] },
          ],
        },
        {
          h2: 'Wi-Fi, contatti e QR protetti',
          body: [
            "Con un QR **Wi-Fi** vedi il nome della rete e puoi copiare la password; il browser non può connettersi al posto tuo, quindi la incolli nelle impostazioni Wi-Fi. Se il codice è stato creato con DocuSmart e ha una password, te la chiede per mostrare il contenuto. Per creare i tuoi codici, usa [Creare e leggere codici QR](/crear-codigo-qr).",
          ],
        },
        {
          h2: "L'immagine non lascia il dispositivo",
          body: [
            "Il codice si legge nel tuo browser: né l'immagine della fotocamera né le tue foto vengono inviate a un server. I QR che leggi restano nella cronologia, che viene salvata solo in questo browser.",
          ],
        },
      ],
      steps: [
        { name: 'Apri il lettore', text: 'Vai su docusmart.online/it/leggere-codice-qr.' },
        { name: "Scegli l'origine", text: 'Fotocamera per inquadrare il codice o Da immagine per una foto, uno screenshot o un PDF.' },
        { name: 'Controlla il contenuto', text: 'Guarda il tipo di dato e, se è un link, a quale sito porta.' },
        { name: 'Usalo', text: 'Apri il link, copia il testo o salva il contatto.' },
      ],
      faq: [
        ["Devo installare un'app?", 'No. Funziona nel browser del cellulare o del computer.'],
        ['Posso leggere un QR che si trova in una foto o in un PDF?', 'Sì. Scegli Da immagine e seleziona la foto, lo screenshot o il PDF, oppure incolla lo screenshot con Ctrl+V.'],
        ['È sicuro aprire il link di un QR?', 'Prima di aprirlo ti mostriamo a quale sito porta. Diffida di quelli che ti chiedono dati o pagamenti.'],
      ],
    },
    'abrir-un-archivo-rar-o-zip': {
      slug: 'aprire-un-file-rar-o-zip',
      title: 'Come aprire un file RAR, ZIP o 7Z senza installare programmi | DocuSmart',
      description:
        "Decomprimi file RAR, ZIP, 7Z, TAR o GZ dal browser, anche protetti da password. Scegli cosa estrarre e scaricalo. Gratis, senza installare nulla e senza upload.",
      h1: 'Come aprire un file RAR o ZIP',
      lead: "Ti hanno mandato un RAR o uno ZIP e il tuo cellulare o il computer dell'ufficio non lo apre. Qui lo decomprimi nel browser, vedi cosa contiene e prendi solo quello che ti serve.",
      sections: [
        {
          h2: 'A cosa serve',
          body: [
            "I file compressi raccolgono tanti documenti in uno solo, ma per usarli bisogna aprirli. Su un cellulare o su un computer dove non puoi installare programmi, spesso è un problema, soprattutto con RAR e 7Z.",
          ],
        },
        {
          h2: 'Passo passo',
          body: [
            "Apri [Decomprimere RAR, ZIP e 7Z](/descomprimir-archivos) e tocca per aprire un archivio compresso: ZIP, RAR, 7Z, TAR, GZ, ISO, CAB e altri. Se è diviso in più parti (.001, .002…), sceglile tutte insieme.",
            "Vedrai l'elenco dei file che contiene, con il loro peso, come nell'immagine. Sono tutti selezionati: togli la spunta a quelli che non vuoi, oppure usa **Tutti** e **Nessuno**.",
            "Premi **Estrai file** (o **Estrai i 3 selezionati**, se non li vuoi tutti). Scarica ogni file con il suo pulsante o tutti insieme in uno ZIP, con le loro cartelle. PDF, immagini e file di testo puoi vederli prima con l'icona dell'occhio.",
          ],
        },
        {
          h2: 'Se ha una password',
          body: [
            "Se il file è protetto, DocuSmart ti avvisa con **Questo file ha una password** e ti chiede la **Password** prima di estrarlo. Nei 7Z che nascondono anche i nomi dei file, te la chiede subito per poterti mostrare l'elenco.",
            { tip: 'Se la password non è corretta, te lo dice e puoi riscriverla. Controlla maiuscole e minuscole: contano.' },
          ],
        },
        {
          h2: 'Quali formati apre',
          body: [
            { ul: [
              '**ZIP**: il più comune; lo aprono anche Windows e i cellulari.',
              '**RAR** (compreso RAR5) e **7Z**: quelli che di solito richiedono WinRAR o 7-Zip.',
              '**TAR**, **GZ**, **BZ2**, **XZ** e **TAR.GZ**: frequenti nei download di programmi e nei backup.',
            ] },
            "Il motore è 7-Zip, lo stesso dell'applicazione desktop. Se il file è molto grande, tieni presente che tutto viene elaborato nella memoria del browser. Per fare il contrario e raccogliere dei file in uno ZIP, usa [Comprimere file (ZIP e 7Z)](/comprimir-archivos).",
          ],
        },
        {
          h2: 'I tuoi file non lasciano il dispositivo',
          body: [
            "Tutto viene decompresso nel tuo browser: il file non viene caricato su nessun server. Aprilo solo se sai da dove viene: un archivio compresso può contenere programmi, e aprirlo qui non cambia le cose.",
          ],
        },
      ],
      steps: [
        { name: 'Scegli il file', text: 'Vai su docusmart.online/it/decomprimere-file e scegli il RAR, lo ZIP o il 7Z.' },
        { name: 'Scrivi la password', text: 'Solo se il file ne ha una.' },
        { name: 'Scegli cosa estrarre', text: 'Lascia spuntati i file che vuoi.' },
        { name: 'Estrai', text: 'Premi Estrai file e scaricali.' },
      ],
      faq: [
        ['Quali formati posso aprire?', 'RAR (compreso RAR5), ZIP, 7Z, TAR, GZ, BZ2, XZ e TAR.GZ, tra gli altri.'],
        ['Funziona con i file protetti da password?', 'Sì, se conosci la password.'],
        ['Posso creare un RAR?', 'No: il formato RAR è proprietario. Per crearne uno nuovo usa ZIP o 7Z in Comprimere file.'],
      ],
    },
  },
  alts: {
    'reducir-el-peso-de-una-foto': [
      "Comprimere immagine con due foto nell'elenco, il livello Consigliata, il formato Come l'originale, una dimensione massima di 200 KB selezionata e il pulsante Comprimi 2 immagini.",
    ],
    'recortar-una-foto': [
      'Ritagliare immagine con le proporzioni 1:1 selezionate, il riquadro quadrato sopra la foto di un documento, il risultato di 1200 × 1200 px, il pulsante Ripristina e il pulsante Ritaglia immagine.',
    ],
    'convertir-un-word-a-pdf': [
      "Da Word a PDF: la relazione sull'avanzamento prima e dopo, con il titolo, i punti elenco, una tabella con l'intestazione blu e il numero di pagina nel piè di pagina, convertita in un PDF di 1 pagina.",
    ],
    'convertir-un-excel-a-pdf': [
      'Da Excel a PDF: un preventivo con le colonne Prodotto, Quantità, Prezzo unitario e Totale, convertito in una tabella in un PDF di 1 pagina con i numeri allineati a destra.',
    ],
    'llenar-un-formulario-pdf': [
      "Compilare modulo PDF: la pagina con i campi segnati e, accanto, il nome, il numero del documento d'identità e la città già compilati, l'avviso che manca l'email, l'opzione Appiattisci e il pulsante Compila modulo.",
    ],
    'sacar-las-imagenes-de-un-pdf': [
      'Estrarre immagini con la foto trovata a pagina 1, 1200×1600 in JPG, selezionata per il download.',
    ],
    'leer-un-codigo-qr': [
      'Leggere un QR da immagine: il codice letto è un URL, https://docusmart.online, con l\'avviso Questo link porta a: docusmart.online e i pulsanti Apri link e Copia.',
    ],
    'abrir-un-archivo-rar-o-zip': [
      'Decomprimere RAR, ZIP e 7Z con documentos.zip aperto: 5 di 5 file selezionati, tra cui una cartella di foto e due PDF, i pulsanti Tutti e Nessuno, e il pulsante Estrai file.',
    ],
  },
}
