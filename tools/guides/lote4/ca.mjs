// Guías del lote 4 en catalán (W-101) y textos alternativos de sus capturas.
export default {
  guides: {
    'sacar-el-audio-de-un-video': {
      slug: 'extreure-laudio-dun-video',
      title: "Com extreure l'àudio d'un vídeo i desar-lo en MP3, gratis | DocuSmart",
      description:
        "Extreu la música o la veu d'un vídeo MP4, MOV o WebM i desa-la en MP3, M4A, WAV o OGG. Gratis, sense instal·lar res i sense pujar el vídeo a cap servidor.",
      h1: "Com extreure l'àudio d'un vídeo en MP3",
      lead: "Una cançó d'un vídeo, l'enregistrament d'una classe o una nota de veu que va quedar en vídeo: amb Vídeo a MP3 et quedes només amb el so, en el format que necessitis.",
      sections: [
        {
          h2: "Per a què serveix",
          body: [
            "Un fitxer d'àudio pesa molt menys que el vídeo i es pot escoltar amb la pantalla apagada. Serveix per desar l'enregistrament d'una classe o una reunió, passar al teu reproductor una cançó que només tens en vídeo o enviar per WhatsApp el que es va dir sense enviar un fitxer enorme.",
          ],
        },
        {
          h2: "Pas a pas",
          body: [
            "Obre [Vídeo a MP3: extreure l'àudio](/video-a-mp3) i tria el vídeo: MP4, MOV, WebM i altres formats habituals. Veuràs el nom, el pes, la durada i la mida en píxels, i el pots reproduir per comprovar que és el correcte.",
            "Tria el **Format** i la **Qualitat**, com a la imatge, i toca **Extreu l'àudio**. Una barra mostra l'avenç; els vídeos llargs triguen una mica més.",
            "En acabar apareix **Fet** amb un reproductor per escoltar-lo abans de desar-lo. Canvia el nom si vols i toca **Descarrega**, **Comparteix**, **Google Drive** o **Dropbox**.",
          ],
        },
        {
          h2: "Quin format triar",
          body: [
            { ul: [
              "**MP3**: el més compatible; s'obre en qualsevol mòbil, ordinador, cotxe o altaveu.",
              "**M4A**: el dels iPhone i Mac; sona una mica millor que l'MP3 amb el mateix pes.",
              "**WAV**: no es comprimeix. Pesa molt més, però no perd qualitat; fes-lo servir si has d'editar l'àudio en un altre programa.",
              "**OGG**: obert i lleuger, per al web i alguns reproductors.",
            ] },
            "En MP3, M4A i OGG pots triar qualitat **Normal** (més lleuger, suficient per a veu) o **Alta** (per a música).",
            { tip: "Si tens diversos vídeos, tria'ls tots alhora: es processen un darrere l'altre amb les mateixes opcions i al final els baixes junts en un ZIP." },
          ],
        },
        {
          h2: "Si només en necessites una part o el text",
          body: [
            "Per quedar-te amb un tros (una cançó dins d'un vídeo llarg, una resposta en una entrevista), primer retalla el vídeo amb [Retallar àudio o vídeo](/recortar-audio-video) i després extreu-ne l'àudio. I si el que vols és el que es va dir per escrit, [Àudio a text (transcripció)](/audio-a-texto) ho transcriu directament des del vídeo.",
          ],
        },
        {
          h2: "El teu vídeo no surt del teu equip",
          body: [
            "Tot es fa al teu navegador: el vídeo no es puja a cap servidor, així que no hi ha límit de fitxers per dia ni esperes en una cua. Respecta els drets d'autor: extreu l'àudio només de vídeos teus o que tinguis permís per fer servir.",
          ],
        },
      ],
      steps: [
        { name: "Obre Vídeo a MP3", text: "Entra a docusmart.online/ca/video-a-mp3 i tria el vídeo." },
        { name: "Tria format i qualitat", text: "MP3 per a qualsevol equip, WAV si l'has d'editar." },
        { name: "Extreu l'àudio", text: "Toca Extreu l'àudio i escolta'l al reproductor." },
        { name: "Baixa'l", text: "Baixa'l o envia'l a Drive, Dropbox o WhatsApp." },
      ],
      faq: [
        ["Es perd qualitat?", "En MP3, M4A i OGG l'àudio es comprimeix, però amb qualitat Alta la diferència gairebé no es nota. En WAV no es perd res."],
        ["Serveix amb vídeos del mòbil?", "Sí: MP4 i MOV, que són els que enregistren Android i iPhone, funcionen directament."],
        ["Puc extreure l'àudio d'un vídeo de YouTube?", "L'eina treballa amb fitxers que ja tens al teu equip; no baixa vídeos d'internet."],
      ],
    },
    'comprimir-un-video-para-whatsapp': {
      slug: 'comprimir-un-video-per-a-whatsapp',
      title: "Com comprimir un vídeo per a WhatsApp o el correu, gratis | DocuSmart",
      description:
        "Redueix el pes d'un vídeo perquè entri a WhatsApp (64 MB), al correu (25 MB) o a Discord (20 MB), o tria el nivell de compressió. Gratis i sense pujar el vídeo.",
      h1: "Com comprimir un vídeo per a WhatsApp",
      lead: "Els vídeos del mòbil pesen molt i WhatsApp, el correu o Discord tenen un límit. Comprimir vídeo els deixa per sota d'aquest límit sense que perdis el vídeo.",
      sections: [
        {
          h2: "Per què un vídeo pesa tant",
          body: [
            "Un minut enregistrat amb el mòbil en alta resolució pot passar de 100 MB. El pes depèn de la durada, de la mida de la imatge (1080p, 4K) i de quanta informació guarda cada segon. Comprimir redueix aquestes dues últimes coses just el necessari perquè el vídeo es continuï veient bé en una pantalla de mòbil.",
          ],
        },
        {
          h2: "Pas a pas: comprimir a una mida",
          body: [
            "Obre [Comprimir vídeo](/comprimir-video) i tria el vídeo. A **Mida màxima** tria **WhatsApp (64 MB)**, **Correu (25 MB)**, **Discord (20 MB)** o **Altre** per escriure els MB que necessites, com a la imatge. DocuSmart calcula la qualitat i la mida de la imatge segons la durada, i si el resultat se'n passa, ho torna a provar.",
            "Toca **Comprimeix el vídeo**. En acabar veuràs quant pesava i quant pesa ara, amb el percentatge que s'ha estalviat, i un reproductor per revisar com ha quedat abans de baixar-lo.",
          ],
        },
        {
          h2: "Comprimir per qualitat",
          body: [
            "Si no tens un límit exacte, deixa **Per qualitat** i tria el nivell:",
            { ul: [
              "**Lleugera**: gairebé igual que l'original, amb menys pes.",
              "**Recomanada**: bon equilibri per a WhatsApp, correu o xarxes socials.",
              "**Forta**: el menor pes possible; la qualitat baixa de manera visible.",
            ] },
            "A **Mida màxima** també pots baixar la imatge a 1080p, 720p o 480p. Un vídeo en 720p es veu bé en qualsevol mòbil i pesa molt menys que un en 4K.",
            { tip: "Si el vídeo ja estava ben comprimit i no es pot reduir més, DocuSmart et deixa l'original en lloc de donar-te'n un de pitjor i del mateix pes." },
          ],
        },
        {
          h2: "Si encara pesa massa",
          body: [
            "La manera més segura de baixar el pes és escurçar el vídeo: amb [Retallar àudio o vídeo](/recortar-audio-video) et quedes només amb la part que importa. I si qui el rep no el pot obrir, [Convertir vídeo a MP4 o WebM](/convertir-video) el passa a MP4, que es reprodueix en qualsevol mòbil, ordinador o xarxa social.",
          ],
        },
        {
          h2: "Sense pujar els teus vídeos",
          body: [
            "La compressió es fa al teu navegador: els teus vídeos no es pugen a cap servidor. En pots triar diversos alhora i es comprimeixen un darrere l'altre amb les mateixes opcions.",
          ],
        },
      ],
      steps: [
        { name: "Obre Comprimir vídeo", text: "Entra a docusmart.online/ca/comprimir-video i tria el vídeo." },
        { name: "Tria el límit", text: "WhatsApp (64 MB), correu (25 MB), Discord (20 MB) o una altra mida." },
        { name: "Comprimeix", text: "Toca Comprimeix el vídeo i mira quant s'ha estalviat." },
        { name: "Revisa i baixa", text: "Reprodueix-lo i baixa'l o comparteix-lo." },
      ],
      faq: [
        ["Quant pot pesar un vídeo a WhatsApp?", 'Com a vídeo normal, fins a 100 MB amb una bona connexió i 64 MB amb una de lenta; com a document, fins a 2 GB. L’opció fa servir 64 MB perquè vagi bé en tots dos casos.'],
        ["El vídeo es veu pitjor?", "Depèn de quant calgui reduir-lo. Amb Lleugera o Recomanada gairebé no es nota en un mòbil; amb Forta, sí."],
        ["Què faig si un vídeo molt llarg no entra en 64 MB?", "Retalla'l o divideix-lo en parts amb Retallar àudio o vídeo; com menys durada, millor qualitat amb el mateix pes."],
      ],
    },
    'recortar-un-video-o-un-audio': {
      slug: 'retallar-un-video-o-un-audio',
      title: "Com retallar un vídeo o un àudio en línia, gratis | DocuSmart",
      description:
        "Queda't només amb la part que necessites d'un vídeo o un àudio: marca l'inici i el final mentre el reprodueixes i baixa'l. Gratis i sense pujar el fitxer.",
      h1: "Com retallar un vídeo o un àudio",
      lead: "Treure el començament d'un enregistrament, extreure un tros d'una cançó o deixar només la resposta que importa d'una entrevista: amb Retallar àudio o vídeo tries el tram i ja està.",
      sections: [
        {
          h2: "Pas a pas",
          body: [
            "Obre [Retallar àudio o vídeo](/recortar-audio-video) i tria el fitxer: un vídeo (MP4, MOV, WebM) o un àudio (MP3, M4A, WAV, OGG, també les notes de veu de WhatsApp). Veuràs el nom, el pes i la durada, un reproductor i els camps **Inici** i **Final**, amb el final ja posat a la durada total.",
            "Escriu on comença i on acaba el tram que vols, com a la imatge: de **0:02** a **0:06**. A sota veuràs la **Durada del retall**.",
            "Toca **Retalla**, reprodueix el resultat per comprovar-lo i baixa'l.",
          ],
        },
        {
          h2: "Marcar el punt exacte",
          body: [
            "Si no saps en quin segon comença la part que t'interessa, reprodueix el fitxer i posa'l en pausa just allà: el botó **Marca l'inici aquí** copia aquell moment al camp Inici. Fes el mateix amb **Marca el final aquí**.",
            "També pots escriure el temps a mà: **1:23** és un minut i 23 segons, i **1:23.5** hi afegeix mig segon. Si el final queda abans de l'inici o passa de la durada, l'eina t'avisa abans de retallar.",
            { tip: "El retall és exacte: no queda res amagat abans del punt d'inici, com passa amb alguns programes que tallen al fotograma clau més proper." },
          ],
        },
        {
          h2: "Què fer amb el retall",
          body: [
            { ul: [
              "Si l'has d'enviar per WhatsApp o correu i encara pesa massa, passa'l per [Comprimir vídeo](/comprimir-video).",
              "Si només t'interessa el so (una cançó, una frase), [Vídeo a MP3: extreure l'àudio](/video-a-mp3) el desa com a àudio.",
              "Per treure diverses parts del mateix vídeo, retalla'n una, baixa-la i torna a canviar els temps per a la següent: el fitxer original continua carregat.",
            ] },
          ],
        },
        {
          h2: "Privat i sense marques d'aigua",
          body: [
            "El retall es fa al teu navegador: el fitxer no es puja a cap servidor i el resultat surt sense marca d'aigua ni límit de durada. Funciona al mòbil i a l'ordinador, i no necessites crear cap compte ni instal·lar una aplicació d'edició de vídeo per a una cosa tan senzilla com treure uns segons.",
          ],
        },
      ],
      steps: [
        { name: "Obre Retallar àudio o vídeo", text: "Entra a docusmart.online/ca/retallar-video i tria el fitxer." },
        { name: "Marca el tram", text: "Escriu l'inici i el final o marca'ls mentre el reprodueixes." },
        { name: "Retalla", text: "Toca Retalla i escolta o mira el resultat." },
        { name: "Baixa", text: "Baixa'l o comparteix-lo." },
      ],
      faq: [
        ["Serveix per a àudios de WhatsApp?", "Sí. Les notes de veu de WhatsApp (OGG o OPUS) i els àudios MP3 o M4A es retallen igual que un vídeo."],
        ["El vídeo perd qualitat?", "El tram retallat conserva la imatge i el so de l'original."],
        ["Puc unir diversos retalls?", "Sí, amb Unir vídeos, dins de la mateixa secció d'àudio i vídeo de l'app."],
      ],
    },
    'quitar-el-fondo-de-una-foto': {
      slug: 'treure-el-fons-duna-foto',
      title: "Com treure el fons d'una foto amb IA, gratis i sense pujar-la | DocuSmart",
      description:
        "Treu el fons d'una foto de producte, d'una persona o d'una mascota i deixa'l transparent, blanc, de color o difuminat. Amb IA al teu navegador, gratis.",
      h1: "Com treure el fons d'una foto",
      lead: "Per a la foto d'un producte que vols vendre, una foto de perfil o un muntatge: Treure el fons separa la persona o l'objecte del fons amb intel·ligència artificial, sense pujar la imatge.",
      sections: [
        {
          h2: "Pas a pas",
          body: [
            "Obre [Treure el fons d'una imatge](/quitar-fondo) i tria la foto (JPG, PNG, WebP o HEIC de l'iPhone). Funciona millor amb un subjecte clar: una persona, un producte o un animal.",
            "Tria el **Fons** que vols i toca **Treure el fons**. La primera vegada es baixa el model d'IA des de docusmart.online i queda desat al teu navegador, així que les fotos següents surten molt més de pressa.",
            "Veuràs la foto abans i després, com a la imatge: la tassa queda sola i el fons de la paret i la taula desapareix. Si t'agrada, baixa-la: el resultat es desa en PNG, el format que conserva la transparència. Pots triar diverses fotos alhora i es processen una darrere l'altra amb el mateix fons.",
          ],
        },
        {
          h2: "Quin fons posar",
          body: [
            { ul: [
              "**Transparent**: per fer servir el retall en un disseny, una presentació o sobre una altra imatge.",
              "**Blanc**: el que demanen les botigues en línia i els catàlegs per a les fotos de producte.",
              "**Color**: tries qualsevol color, per exemple el de la teva marca.",
              "**Difuminat**: deixa el fons original però borrós, com el mode retrat del mòbil.",
              "**Imatge**: poses la persona o l'objecte sobre una altra foto que triïs.",
            ] },
          ],
        },
        {
          h2: "Corregir el que la IA no ha fet bé",
          body: [
            "Si ha quedat un tros de fons o s'ha tallat de més (un floc de cabells, la punta d'una sabata), toca **Retocar amb pinzell**. Amb **Esborrar** treus el que sobra i amb **Recuperar** tornes el que s'ha tallat; pots canviar la mida del pinzell i desfer cada traç.",
            { tip: "Les fotos amb bona llum, el subjecte complet i un fons que contrasti (una paret llisa, una taula) donen les vores més netes." },
          ],
        },
        {
          h2: "Per a una botiga o una xarxa social",
          body: [
            "Les botigues solen demanar una mida exacta, per exemple 1000 × 1000 píxels: ajusta-la amb [Redimensionar imatge](/redimensionar-imagen). I si el PNG pesa massa per pujar-lo, [Comprimir imatge](/comprimir-imagen) l'alleugereix sense perdre la transparència.",
          ],
        },
        {
          h2: "Les teves fotos no es pugen",
          body: [
            "A diferència d'altres serveis, aquí la IA funciona al teu navegador: les teves fotos no surten mai del teu equip i no hi ha límit de fotos ni resultats en baixa resolució.",
          ],
        },
      ],
      steps: [
        { name: "Obre Treure el fons", text: "Entra a docusmart.online/ca/treure-fons i tria la foto." },
        { name: "Tria el fons", text: "Transparent, blanc, de color, difuminat o una imatge." },
        { name: "Treu el fons", text: "Toca Treure el fons i retoca amb el pinzell si cal." },
        { name: "Baixa el PNG", text: "Baixa la foto a punt per fer servir." },
      ],
      faq: [
        ["És gratis i sense límit?", "Sí. Com que la IA funciona al teu equip, no cal pagar per foto ni esperar en una cua."],
        ["Per què la primera vegada triga més?", "Perquè es baixa el model d'IA. Queda desat al navegador i no es torna a baixar."],
        ["Funciona amb diverses persones a la foto?", "Sí, separa totes les que siguin en primer pla. Si s'hi cola alguna cosa del fons, l'esborres amb el pinzell."],
      ],
    },
    'pasar-un-audio-a-texto': {
      slug: 'passar-un-audio-a-text',
      title: "Com passar un àudio o una nota de veu a text, gratis | DocuSmart",
      description:
        "Transcriu notes de veu, entrevistes, classes o vídeos a text, Word o subtítols SRT, en 12 idiomes, amb IA al teu navegador i sense pujar l'àudio. Gratis.",
      h1: "Com passar un àudio a text",
      lead: "Una nota de veu llarga que no pots escoltar, una entrevista que cal transcriure o una classe enregistrada: Àudio a text l'escriu per tu, sense que l'àudio surti del teu equip.",
      sections: [
        {
          h2: "Pas a pas",
          body: [
            "Obre [Àudio a text (transcripció)](/audio-a-texto) i tria un àudio o un vídeo: MP3, M4A, WAV, OGG (com les notes de veu de WhatsApp), MP4, MOV o WebM. També pots tocar **Enregistra amb el micròfon** i dictar.",
            "Deixa l'**Idioma de l'àudio** a **Detecta automàticament** o tria l'idioma si el saps (català, castellà, anglès, francès i 8 més), i toca **Transcriu**. La primera vegada es baixa el model de reconeixement de veu i queda desat al teu navegador per a les vegades següents.",
            "Mentre transcriu veuràs el percentatge; els àudios llargs poden trigar uns minuts, així que deixa la pestanya oberta. En acabar apareix el text en un quadre, com a la imatge, amb l'idioma que s'ha detectat.",
          ],
        },
        {
          h2: "Corregir i baixar",
          body: [
            "El text es pot corregir al mateix quadre abans de copiar-lo o baixar-lo. Els noms propis i les marques són el que més falla: a la imatge, amb una nota de veu en castellà, «DocuSmart» va sortir com a «Docu Esmart». Després tria com desar-lo:",
            { ul: [
              "**Copia** o baixa'l en **.txt**, per enganxar-lo on vulguis.",
              "**Word**, per continuar editant-lo com a document.",
              "**.srt** i **.vtt**, subtítols amb els seus temps per a YouTube, un reproductor o un editor de vídeo.",
            ] },
            { tip: "Els subtítols fan servir el text reconegut amb els seus temps; les correccions que facis al quadre van al .txt i al Word." },
          ],
        },
        {
          h2: "Reunions i entrevistes: qui parla",
          body: [
            "Marca **Distingir qui parla** i el text se separa per persona (Parlant 1, Parlant 2…). En acabar pots posar nom a cadascú, i els subtítols els inclouen. La primera vegada es baixen uns 13 MB més per reconèixer les veus; funciona millor amb veus clares i sense música de fons.",
            "Amb **Tradueix a l'anglès**, la transcripció surt directament en anglès, sigui quin sigui l'idioma de l'àudio.",
          ],
        },
        {
          h2: "Àudios llargs",
          body: [
            "Es poden transcriure àudios de fins a 2 hores. Si el teu dura més, o només te n'interessa una part, talla'l primer amb [Retallar àudio o vídeo](/recortar-audio-video). Si el fitxer és un vídeo molt pesat, [Vídeo a MP3: extreure l'àudio](/video-a-mp3) n'extreu l'àudio i la transcripció comença més de pressa.",
          ],
        },
        {
          h2: "L'àudio no surt mai del teu dispositiu",
          body: [
            "La transcripció es fa amb IA dins del teu navegador: ni l'àudio ni el text s'envien a cap servidor. Per això serveix per a entrevistes, consultes o reunions que no s'haurien de pujar a internet.",
          ],
        },
      ],
      steps: [
        { name: "Obre Àudio a text", text: "Entra a docusmart.online/ca/audio-a-text i tria l'àudio o el vídeo." },
        { name: "Tria l'idioma", text: "Deixa'l en automàtic o tria l'idioma de l'àudio." },
        { name: "Transcriu", text: "Toca Transcriu i espera que acabi." },
        { name: "Corregeix i baixa", text: "Ajusta el text i baixa'l en .txt, Word o subtítols." },
      ],
      faq: [
        ["Serveix amb notes de veu de WhatsApp?", "Sí. Desa o comparteix la nota de veu com a fitxer i tria-la a l'eina."],
        ["Fins a quin punt és exacta la transcripció?", "Amb un bon àudio encerta la gran majoria de paraules. El soroll, la música o diverses persones parlant alhora baixen la precisió; per això pots corregir el text."],
        ["Necessito internet?", "Només la primera vegada, per baixar el model. Després funciona encara que et quedis sense connexió."],
      ],
    },
    'convertir-un-powerpoint-a-pdf': {
      slug: 'convertir-un-powerpoint-a-pdf',
      title: "Com convertir un PowerPoint a PDF sense tenir Office, gratis | DocuSmart",
      description:
        "Passa la teva presentació .pptx a PDF per enviar-la, imprimir-la o pujar-la a una plataforma, sense tenir PowerPoint instal·lat. Gratis i sense pujar el fitxer.",
      h1: "Com convertir un PowerPoint a PDF",
      lead: "Un PDF es veu igual en qualsevol equip i ningú no en mou el disseny sense voler. Amb PowerPoint a PDF converteixes la teva presentació en segons, sense instal·lar Office.",
      sections: [
        {
          h2: "Per què enviar la presentació en PDF",
          body: [
            "Moltes plataformes d'universitats, empreses i convocatòries només accepten PDF. A més, el PDF s'obre en qualsevol mòbil sense PowerPoint, no canvia les fonts ni l'ordre dels elements i sol pesar menys que la presentació original. També és més còmode per imprimir o perquè el professor o el client el revisi i hi afegeixi comentaris sense espatllar el disseny.",
          ],
        },
        {
          h2: "Pas a pas",
          body: [
            "Obre [PowerPoint a PDF](/powerpoint-a-pdf) i tria la teva presentació **.pptx**. Toca el botó per convertir.",
            "Veuràs el resultat al costat de l'original, com a la imatge, amb quantes pàgines té el PDF (una per diapositiva) i el seu pes. Passa les pàgines amb les fletxes per revisar-les.",
            "Canvia el nom si vols i toca **Descarrega**, o envia'l directament amb **Comparteix**, **Google Drive** o **Dropbox**.",
          ],
        },
        {
          h2: "Què es conserva",
          body: [
            "Es conserven el text, les imatges, les formes i les taules de cada diapositiva. Les animacions i les transicions no existeixen en un PDF, i els gràfics de PowerPoint encara no s'hi inclouen: si alguna diapositiva en té un, veuràs un avís amb quants elements n'han quedat fora.",
            { tip: "El text fa servir Carlito, una font amb les mateixes mides que Calibri, així les línies no es desplacen. Si has fet servir una font especial, revisa aquella diapositiva abans d'enviar el PDF." },
            "Si el teu fitxer és **.ppt** (d'una versió antiga de PowerPoint), obre'l i desa'l com a .pptx abans de convertir-lo.",
          ],
        },
        {
          h2: "Després de convertir",
          body: [
            "Si el PDF pesa massa per al correu o la plataforma, redueix-lo amb [Comprimir PDF](/comprimir-pdf). I si t'han enviat un PDF i n'has de fer una presentació, [PDF a PowerPoint](/pdf-a-powerpoint) posa cada pàgina com una diapositiva.",
          ],
        },
        {
          h2: "Sense pujar la teva presentació",
          body: [
            "La conversió es fa al teu navegador: la teva presentació no es puja a cap servidor. Serveix per a propostes, informes o treballs que encara no vols compartir amb ningú, i funciona igual al mòbil, en una tauleta o a l'ordinador de la feina on no pots instal·lar programes.",
          ],
        },
      ],
      steps: [
        { name: "Obre PowerPoint a PDF", text: "Entra a docusmart.online/ca/powerpoint-a-pdf i tria el .pptx." },
        { name: "Converteix", text: "Toca Convertir i espera uns segons." },
        { name: "Revisa les pàgines", text: "Passa les pàgines per veure que tot ha quedat al seu lloc." },
        { name: "Baixa", text: "Baixa el PDF o envia'l a Drive o Dropbox." },
      ],
      faq: [
        ["Necessito tenir PowerPoint?", "No. La conversió la fa DocuSmart al teu navegador, al mòbil o a l'ordinador."],
        ["Es veuen les notes de l'orador?", "No. El PDF porta només les diapositives, una per pàgina."],
        ["Serveix amb presentacions de Google Slides o Keynote?", "Sí, si abans les exportes com a .pptx (a Google Slides: Fitxer › Baixa › Microsoft PowerPoint)."],
      ],
    },
    'abrir-un-csv-en-excel': {
      slug: 'obrir-un-csv-a-excel',
      title: "Com passar un CSV a Excel sense que es facin malbé les dades | DocuSmart",
      description:
        "Converteix un CSV a Excel (.xlsx) amb cada dada a la seva columna, sense perdre accents ni els zeros a l'esquerra de codis postals i referències. Gratis, sense pujar-lo.",
      h1: "Com passar un CSV a Excel",
      lead: "Obres un CSV amb doble clic i tot queda en una sola columna, els accents surten com a símbols estranys i els codis postals perden el zero inicial. CSV a Excel ho evita.",
      sections: [
        {
          h2: "Què és un CSV i per què es veu malament",
          body: [
            "Un CSV és una taula desada com a text: cada fila és una línia i les columnes se separen amb comes, punt i coma o tabulacions. L'exporten els bancs, les plataformes de vendes, els formularis i gairebé qualsevol sistema. El problema és que Excel endevina el separador i la codificació segons la configuració de l'equip, i moltes vegades s'equivoca.",
          ],
        },
        {
          h2: "Pas a pas",
          body: [
            "Obre [CSV a Excel](/csv-a-excel) i tria el fitxer .csv. El separador (coma, punt i coma o tabulació) es detecta sol, igual que la codificació, així que els accents i les ces trencades queden bé.",
            "Toca el botó per convertir. Veuràs una vista del full, com a la imatge, i un resum amb quantes files i números ha trobat.",
            "Baixa el **.xlsx** i obre'l a Excel, Google Sheets o LibreOffice: cada dada queda a la seva columna.",
          ],
        },
        {
          h2: "Codis postals, telèfons i referències",
          body: [
            "Les dades amb zeros a l'esquerra es conserven com a text: el codi **00125** continua sent 00125 i no 125, i un número de document o un telèfon llarg no es converteix en notació científica. Les quantitats i els preus sí que queden com a números, perquè els puguis sumar.",
            { tip: "La vista prèvia és aproximada. En obrir el fitxer a Excel, revisa que les columnes siguin les que esperaves, sobretot si el CSV venia d'un sistema poc habitual." },
          ],
        },
        {
          h2: "Al revés: d'Excel a CSV",
          body: [
            "Si una plataforma et demana pujar les dades en CSV, [Excel a CSV](/excel-a-csv) fa el contrari. Fa servir punt i coma, perquè l'Excel en català el torni a obrir en columnes amb doble clic, i si el llibre té diversos fulls surt un CSV per full, junts en un ZIP.",
            "I si les teves dades són en un PDF (un extracte, un informe), [PDF a Excel](/pdf-a-excel) n'extreu les taules directament.",
          ],
        },
        {
          h2: "Les teves dades es queden al teu equip",
          body: [
            "La conversió es fa al teu navegador: llistes de clients, vendes o nòmines no es pugen a cap servidor. És la manera més segura d'obrir un fitxer amb dades personals d'altres persones.",
          ],
        },
      ],
      steps: [
        { name: "Obre CSV a Excel", text: "Entra a docusmart.online/ca/csv-a-excel i tria el fitxer .csv." },
        { name: "Converteix", text: "El separador i els accents es detecten sols." },
        { name: "Revisa la vista prèvia", text: "Comprova les files i les columnes." },
        { name: "Baixa el .xlsx", text: "Obre'l a Excel amb cada dada a la seva columna." },
      ],
      faq: [
        ["Per què Excel em mostra tot en una columna?", "Perquè el CSV fa servir un separador diferent del que espera el teu Excel (coma o punt i coma). En convertir-lo a .xlsx ja no depèn d'això."],
        ["Què passa amb els accents que surten com Ã©?", "És un problema de codificació. DocuSmart la detecta (UTF-8 o Windows-1252) i els accents queden bé."],
        ["Hi ha límit de files?", "El límit és el d'Excel, una mica més d'un milió de files per full."],
      ],
    },
    'contar-las-palabras-de-un-texto': {
      slug: 'comptar-les-paraules-dun-text',
      title: "Com comptar les paraules i els caràcters d'un text, gratis | DocuSmart",
      description:
        "Compta paraules, caràcters amb espais i sense, frases i paràgrafs, el temps de lectura i el nivell de lectura del teu text. Gratis, a l'instant i sense enviar-lo.",
      h1: "Com comptar les paraules d'un text",
      lead: "Una redacció amb mínim de paraules, un resum amb màxim de caràcters o una publicació que no pot passar del límit: el Comptador de paraules et dona les xifres mentre escrius.",
      sections: [
        {
          h2: "Pas a pas",
          body: [
            "Obre [Comptador de paraules i caràcters](/contador-de-palabras) i escriu o enganxa el teu text al quadre. També pots tocar **Obrir fitxer** per carregar un .txt.",
            "Les xifres s'actualitzen mentre escrius, com a la imatge: **Paraules**, **Caràcters**, **Caràcters sense espais**, **Frases**, **Paràgrafs**, **Línies**, **Temps de lectura** i **Temps en veu alta**.",
          ],
        },
        {
          h2: "Compta com la universitat o la revista",
          body: [
            "Un enllaç, un correu o una paraula amb guionet (com «nord-americà») compten com una sola paraula, i abreviatures com «Sr.» no tallen la frase. Així la xifra coincideix amb la dels processadors de text.",
            "El **Temps en veu alta** serveix per preparar una exposició o un discurs: et diu quant trigaràs a llegir-lo a ritme normal.",
          ],
        },
        {
          h2: "Nivell de lectura i límits de caràcters",
          body: [
            "A **Nivell de lectura** veuràs una barra amb una puntuació: com més alta, més fàcil de llegir, com a la imatge. En català es fa servir la fórmula de Fernández Huerta, la mateixa que en castellà; també funciona en anglès i en altres idiomes, segons l'idioma del text. Si surt difícil, prova amb frases més curtes i paraules més habituals.",
            "A **Límits de caràcters** veus d'un cop d'ull si el text cap a X (Twitter), en un missatge de text (SMS) o en una publicació d'Instagram, i quants caràcters en sobren si te'n passes.",
            "A **Paraules més repetides** veus quines fas servir més vegades, útil per no repetir la mateixa paraula a cada línia.",
          ],
        },
        {
          h2: "Textos que són en un PDF o en dues versions",
          body: [
            "Si el text és dins d'un PDF, treu-lo primer amb [PDF a text](/pdf-a-texto) i enganxa'l al comptador. I per veure què ha canviat entre dues versions d'un mateix text, [Comparar textos](/comparar-textos) marca el que s'ha afegit i el que s'ha tret.",
            { tip: "El que escrius no es desa: si tanques la pestanya, el text s'esborra. Copia la teva feina abans de sortir." },
          ],
        },
        {
          h2: "El teu text no s'envia",
          body: [
            "Tot es compta al teu navegador: els teus textos no s'envien a cap servidor. Pots enganxar un treball sense lliurar o un document confidencial amb tranquil·litat.",
          ],
        },
      ],
      steps: [
        { name: "Obre el Comptador de paraules", text: "Entra a docusmart.online/ca/comptador-de-paraules." },
        { name: "Enganxa el teu text", text: "Escriu-lo, enganxa'l o obre un fitxer .txt." },
        { name: "Mira les xifres", text: "Paraules, caràcters, frases i temps de lectura a l'instant." },
        { name: "Revisa el nivell", text: "Comprova el nivell de lectura i els límits de caràcters." },
      ],
      faq: [
        ["Compta els espais com a caràcters?", "Mostra les dues xifres: Caràcters (amb espais) i Caràcters sense espais."],
        ["Quantes paraules té una pàgina?", "Depèn de la lletra i l'interlineat, però una pàgina a doble espai té unes 250 a 300 paraules."],
        ["Funciona en altres idiomes?", "Sí. Compta textos en castellà, anglès, francès i altres idiomes, i el nivell de lectura fa servir la fórmula de l'idioma del text."],
      ],
    },
    'crear-una-contrasena-segura': {
      slug: 'crear-una-contrasenya-segura',
      title: "Com crear una contrasenya segura i fàcil de recordar, gratis | DocuSmart",
      description:
        "Genera contrasenyes segures a l'atzar o frases fàcils de recordar, tria la llargada i els caràcters i mira'n la força. Es creen al navegador: no es desen ni s'envien.",
      h1: "Com crear una contrasenya segura",
      lead: "Una contrasenya curta o que ja has fet servir en un altre lloc s'endevina en segons. Amb el Generador de contrasenyes en crees una de nova, llarga i a l'atzar, per a cada compte.",
      sections: [
        {
          h2: "Què fa segura una contrasenya",
          body: [
            "El que més importa és la **llargada** i que sigui **a l'atzar**: una contrasenya de 16 caràcters barrejats costa moltíssim més d'endevinar que una de 8, i una paraula del diccionari amb un número al final («Barcelona2026») es descobreix gairebé a l'instant. La segona regla és no repetir-la: si un lloc pateix una filtració, tots els comptes amb la mateixa contrasenya queden exposats.",
          ],
        },
        {
          h2: "Pas a pas",
          body: [
            "Obre [Generador de contrasenyes segures](/generador-de-contrasenas). Ja hi veuràs una contrasenya creada a l'atzar, amb la seva **Força** en una barra de color.",
            "Ajusta la **Llargada** amb la barra (de 6 a 128 caràcters) i tria què ha d'incloure: **Minúscules**, **Majúscules**, **Números** i **Símbols**. Marca **Evitar caràcters que es confonen** si l'has de copiar a mà, com a la imatge: així no apareixen la I, la l, l'1, la O ni el 0.",
            "Toca **Copiar** i enganxa-la al lloc. Si no t'agrada, **Generar-ne una altra** en crea una de nova a l'instant.",
            { tip: "Si un lloc no accepta certs símbols, escriu-los a **Excloure caràcters** i no apareixeran." },
          ],
        },
        {
          h2: "Una frase fàcil de recordar",
          body: [
            "Per a la contrasenya que has d'escriure de memòria (la de l'ordinador, la del gestor de contrasenyes), tria **Frase fàcil de recordar**. Es forma amb paraules a l'atzar d'una llista de més de mil, en castellà o en anglès, separades per un guionet, un punt, un guionet baix, un espai o una coma. Pots posar-hi majúscula inicial i afegir-hi un número.",
            "Quatre o cinc paraules a l'atzar són més segures que una contrasenya curta plena de símbols, i molt més fàcils de recordar.",
          ],
        },
        {
          h2: "On desar-la",
          body: [
            "Fes servir una contrasenya diferent per a cada lloc i desa-la en un gestor de contrasenyes (el del teu navegador o un com Bitwarden). Per protegir un document, [Protegir PDF amb contrasenya](/proteger-pdf) hi posa una contrasenya que pots crear aquí.",
            "Les contrasenyes es generen al teu navegador amb el seu generador criptogràfic: no es desen ni s'envien a cap servidor, ni tan sols a DocuSmart.",
          ],
        },
      ],
      steps: [
        { name: "Obre el generador", text: "Entra a docusmart.online/ca/generador-de-contrasenyes." },
        { name: "Tria llargada i caràcters", text: "Mínim 16 caràcters, amb majúscules, números i símbols." },
        { name: "Revisa la força", text: "Busca que la barra digui forta o molt forta." },
        { name: "Copia-la i desa-la", text: "Enganxa-la al lloc i desa-la al teu gestor de contrasenyes." },
      ],
      faq: [
        ["DocuSmart pot veure la contrasenya que creo?", "No. Es crea al teu navegador i no es desa ni s'envia enlloc."],
        ["Quina llargada ha de tenir?", "Almenys 16 caràcters per a comptes importants com el correu o el banc. Si és una frase, quatre o cinc paraules."],
        ["És millor una frase o una contrasenya a l'atzar?", "Totes dues són segures si són llargues. La frase és més fàcil de recordar; la contrasenya a l'atzar és millor per desar-la en un gestor."],
      ],
    },
  },
  alts: {
    'sacar-el-audio-de-un-video': [
      "Vídeo a MP3 amb el vídeo vacaciones.mp4 carregat, el seu reproductor, les opcions de format MP3, M4A, WAV i OGG, la qualitat Normal o Alta i el botó Extreu l'àudio.",
      "Àudio a punt: reproductor de l'MP3 extret, el nom del fitxer i els botons Descarrega, Comparteix, Google Drive i Dropbox.",
    ],
    'comprimir-un-video-para-whatsapp': [
      "Comprimir vídeo amb el vídeo vacaciones.mp4 carregat i l'opció Mida màxima a WhatsApp (64 MB), al costat de Per qualitat, Discord (20 MB), Correu (25 MB) i Altre, i el botó Comprimeix el vídeo.",
      "Vídeo comprimit a punt: el pes abans i després amb el que s'ha estalviat, un reproductor per revisar-lo, el nom del fitxer i el botó Descarrega.",
    ],
    'recortar-un-video-o-un-audio': [
      "Retallar àudio o vídeo amb el vídeo carregat, Inici a 0:02 i Final a 0:06, els botons Marca l'inici aquí i Marca el final aquí, la durada del retall (0:04) i el botó Retalla.",
    ],
    'quitar-el-fondo-de-una-foto': [
      "Treure el fons: la foto d'una tassa blava sobre una taula, abans amb la paret i la taula de fons i després sola, amb el fons transparent.",
    ],
    'pasar-un-audio-a-texto': [
      "Transcripció d'una nota de veu en castellà, amb l'idioma detectat, el text editable i els botons Copia, .txt, Word (.docx), .srt i .vtt.",
    ],
    'convertir-un-powerpoint-a-pdf': [
      "PowerPoint a PDF: a l'esquerra la presentació .pptx i a la dreta el PDF de 3 pàgines amb la portada «Informe trimestral», el nom del fitxer i el botó Descarrega.",
    ],
    'abrir-un-csv-en-excel': [
      "CSV a Excel: el fitxer inventario.csv convertit en un full amb les columnes Código, Producto, Cantidad, Precio i Proveedor, els codis amb els seus zeros a l'esquerra i l'avís de 7 files en 1 full.",
    ],
    'contar-las-palabras-de-un-texto': [
      "Comptador de paraules amb un text en castellà sobre l'aigua: 101 paraules, 548 caràcters, 446 sense espais, 7 frases, 3 paràgrafs, 5 línies i els temps de lectura i en veu alta.",
      "Nivell de lectura del text: 89 de 100, fàcil, amb una barra verda i la fórmula de Fernández Huerta feta servir per al castellà.",
    ],
    'crear-una-contrasena-segura': [
      "Generador de contrasenyes amb una contrasenya de 20 caràcters, força molt forta, els botons Copiar i Generar-ne una altra, i les opcions de minúscules, majúscules, números, símbols i evitar caràcters que es confonen.",
    ],
  },
}
