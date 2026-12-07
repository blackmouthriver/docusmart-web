// Guías del lote 5 en catalán (W-101) y textos alternativos de sus capturas.
export default {
  guides: {
    'reducir-el-peso-de-una-foto': {
      slug: 'reduir-el-pes-duna-foto',
      title: "Com reduir el pes d'una foto, gratis i sense pujar-la | DocuSmart",
      description:
        "Redueix el pes de les teves fotos JPG, PNG, WebP o HEIC per al correu, WhatsApp o un formulari que demana menys de 200 KB. Gratis, per lots i sense pujar-les.",
      h1: "Com reduir el pes d'una foto",
      lead: "Una foto del mòbil pot pesar 4 o 5 MB: massa per a un correu, una pàgina web o el portal que només accepta fitxers de 200 KB. Aquí la deixes lleugera sense que es noti la diferència.",
      sections: [
        {
          h2: "Per a què serveix",
          body: [
            "Les fotos lleugeres s'envien més de pressa, ocupen menys espai al mòbil i fan que una pàgina web carregui abans. A més, molts tràmits en línia posen un límit de pes per a la foto o el document escanejat, i si te'n passes el sistema no et deixa continuar.",
          ],
        },
        {
          h2: "Pas a pas",
          body: [
            "Obre [Comprimir imatge](/comprimir-imagen) i toca per triar una o diverses imatges: JPG, PNG, WebP, HEIC, GIF o BMP. Després en pots afegir més; cadascuna apareix a la llista amb el seu pes.",
            "Tria el **Nivell de compressió**, el **Format** i, si et demanen un pes concret, la **Mida màxima**, com a la imatge. Després toca **Comprimir** (amb diverses fotos, el botó diu quantes són).",
            "Veuràs la foto abans i després, i quant ha baixat: per exemple, «De 3,8 MB a 420 KB (89 % menys)». Baixa cada imatge amb el seu botó o, si en són diverses, totes juntes en un ZIP.",
          ],
        },
        {
          h2: "Quin nivell triar",
          body: [
            { ul: [
              "**Lleugera**: gairebé sense diferència visible; conserva la mida original de la foto.",
              "**Recomanada**: bon equilibri; deixa la foto en un màxim de 2560 px pel costat més llarg, ideal per enviar o publicar.",
              "**Màxima**: el més lleuger; un màxim de 1600 px pel costat més llarg, per al correu o WhatsApp.",
              "**Personalitzada**: tu tries la **Qualitat** amb una barra, del 10 % al 100 %.",
            ] },
            "Si una foto ja estava optimitzada i no es pot reduir més, DocuSmart et torna l'original en lloc d'una còpia que pesi el mateix o més.",
          ],
        },
        {
          h2: "Quan et demanen un pes exacte",
          body: [
            "A **Mida màxima** tria 50 KB, 100 KB, 200 KB, 500 KB o 1 MB, o **Altre** per escriure el nombre de KB que et demanen. DocuSmart primer baixa la qualitat i, si no n'hi ha prou, també la mida de la imatge fins que hi càpiga. Si una foto no pot arribar a aquest pes sense fer-se malbé massa, et diu quina és perquè provis amb un límit més alt.",
            "A **Format**, **Igual que l'original** manté cada imatge en el seu format: un PNG continua sent PNG, així que conserva el fons transparent. **JPG** és el que més s'accepta als formularis, i **WebP** pesa encara menys i va bé per a pàgines web.",
            { tip: "Si el que necessites és una mida en píxels (per exemple, 1080 d'amplada), fes servir primer [Redimensionar imatge](/redimensionar-imagen) i després comprimeix-la." },
          ],
        },
        {
          h2: "Les teves fotos no surten del teu equip",
          body: [
            "La compressió es fa dins del teu navegador: les fotos no es pugen a cap servidor. A més, en comprimir s'esborren les dades ocultes de la foto (EXIF), com la ubicació GPS, que no cal enviar a ningú.",
          ],
        },
      ],
      steps: [
        { name: "Tria les fotos", text: "Entra a docusmart.online/ca/comprimir-imatge i tria una o diverses imatges." },
        { name: "Tria el nivell", text: "Lleugera, Recomanada, Màxima o Personalitzada i, si te la demanen, una mida màxima." },
        { name: "Comprimeix", text: "Toca Comprimir i compara l'abans i el després." },
        { name: "Baixa-les", text: "Baixa cada imatge o totes juntes en un ZIP." },
      ],
      faq: [
        ["Quant baixa el pes?", "Depèn de la foto. Amb el nivell Recomanada, una foto del mòbil sol baixar entre un 60 % i un 90 %."],
        ["Es nota la diferència?", "Amb els nivells Lleugera i Recomanada, a simple vista gairebé no. El nivell Màxima també redueix les mides, a 1600 px pel costat més llarg."],
        ["Puc comprimir diverses fotos alhora?", "Sí. Tria-les totes: es comprimeixen amb les mateixes opcions i les baixes juntes en un ZIP."],
      ],
    },
    'recortar-una-foto': {
      slug: 'retallar-una-foto',
      title: "Com retallar una foto en quadrat, 16:9 o a mà, gratis | DocuSmart",
      description:
        "Retalla una foto a 1:1 per al teu perfil, a 16:9 per a una portada o a mà alçada, arrossegant el requadre. Gratis, sense perdre qualitat i sense pujar la foto.",
      h1: "Com retallar una foto",
      lead: "Treure el que sobra a les vores, deixar una foto quadrada per al teu perfil o ajustar-la a la mida d'una portada: amb Retallar imatge tries el requadre i et quedes només amb aquesta part.",
      sections: [
        {
          h2: "Per a què serveix",
          body: [
            "Una foto poques vegades surt amb l'enquadrament perfecte: hi queda un tros de taula, un dit a la cantonada o massa cel. I moltes plataformes demanen una forma concreta, com la foto de perfil quadrada o la portada allargada. Retallar et deixa triar exactament quina part es veu, i de passada la foto queda més lleugera, perquè té menys píxels.",
          ],
        },
        {
          h2: "Pas a pas",
          body: [
            "Obre [Retallar imatge](/recortar-imagen) i toca per triar una imatge. Veuràs el nom i les mides en píxels, i a sobre de la foto, un requadre.",
            "Tria una **Proporció** o deixa **Lliure**, i ajusta el requadre arrossegant-ne les vores, les cantonades o el requadre sencer, com a la imatge. A sota veuràs la mida que tindrà el resultat en píxels. Si t'equivoques, **Restablir** torna a centrar el requadre.",
            "Toca **Retallar imatge**. Compara la foto abans i després i baixa-la.",
          ],
        },
        {
          h2: "Quina proporció fer servir",
          body: [
            { ul: [
              "**1:1** (quadrada): fotos de perfil a WhatsApp, Instagram i la majoria de xarxes.",
              "**16:9**: portades, miniatures de vídeo i pantalles amples. **9:16** és el mateix però en vertical, per a les històries.",
              "**4:3** i **3:4**: les de les fotos impreses i moltes càmeres.",
              "**Lliure**: el requadre pren la forma que vulguis, per treure només una vora.",
            ] },
            "Amb una proporció fixa, quan mous una vora l'altra s'ajusta sola perquè la forma no canviï. Així no has de calcular res: només mous el requadre fins que el que importa quedi a dins, per exemple la teva cara al centre de la foto de perfil.",
            { tip: "Si després necessites una mida exacta, com 1080 × 1080 px, retalla primer a 1:1 i després fes servir [Redimensionar imatge](/redimensionar-imagen)." },
          ],
        },
        {
          h2: "No perd qualitat",
          body: [
            "En retallar només es treu la part de fora del requadre: el que conserves manté la seva resolució, sense tornar-se a comprimir de més. Si el fitxer encara et queda pesat, després en pots baixar el pes amb [Comprimir imatge](/comprimir-imagen).",
          ],
        },
        {
          h2: "La teva foto no surt del teu equip",
          body: [
            "Tot es fa al teu navegador: la foto no es puja a cap servidor. A més, s'esborren les dades ocultes de la foto (EXIF), com la ubicació GPS.",
          ],
        },
      ],
      steps: [
        { name: "Tria la foto", text: "Entra a docusmart.online/ca/retallar-imatge i tria la imatge." },
        { name: "Tria la proporció", text: "Lliure, 1:1, 16:9 o una altra." },
        { name: "Ajusta el requadre", text: "Arrossega les vores, les cantonades o el requadre sencer." },
        { name: "Retalla", text: "Toca Retallar imatge i baixa el resultat." },
      ],
      faq: [
        ["Quina proporció faig servir per a una foto de perfil?", "1:1, la quadrada. Per a portades i vídeos, 16:9; per a històries, 9:16."],
        ["Es perd qualitat en retallar?", "No: només es treu la part de fora del requadre i la resta conserva la seva resolució."],
        ["Puc retallar diverses fotos alhora?", "No: el retall es fa foto per foto, perquè cadascuna necessita el seu propi requadre."],
      ],
    },
    'convertir-un-word-a-pdf': {
      slug: 'convertir-un-word-a-pdf',
      title: "Com convertir un Word a PDF gratis, sense Office ni registre | DocuSmart",
      description:
        "Passa un Word (.docx) a PDF amb els títols, les taules, les imatges i els números de pàgina, des del mòbil o l'ordinador. Gratis i sense pujar el fitxer.",
      h1: "Com convertir un Word a PDF",
      lead: "Un PDF es veu igual en qualsevol equip i ningú el canvia per accident. Per això és el format que demanen per a currículums, treballs i tràmits. Aquí converteixes el teu Word sense tenir Office instal·lat.",
      sections: [
        {
          h2: "Per a què serveix",
          body: [
            "Un document de Word es pot veure diferent segons el programa, la versió o les fonts de l'equip que l'obre: les taules es desplacen, els salts de pàgina canvien. Un PDF queda fix. Converteix-lo abans d'enviar un currículum, lliurar un treball o pujar un document a un portal.",
          ],
        },
        {
          h2: "Pas a pas",
          body: [
            "Obre [Word a PDF](/word-a-pdf) i toca per seleccionar un document de Word (.docx), o arrossega'l a la pàgina. Apareix a la llista amb el nom i el pes.",
            "Toca **Convertir**. En uns segons veuràs **Així ha quedat el teu PDF**, amb la previsualització del resultat al costat del document original, com a la imatge.",
            "Revisa les pàgines, canvia el nom si vols i toca **Descarrega**, o envia'l directament amb **Comparteix**, **Google Drive** o **Dropbox**.",
          ],
        },
        {
          h2: "Què es conserva",
          body: [
            { ul: [
              "**Pàgina**: la mida, els marges, la capçalera i el peu amb el número de pàgina.",
              "**Text**: els títols, els colors, el ressaltat, els sagnats i l'interlineat.",
              "**Llistes i taules**: les vinyetes i la numeració, i les taules amb les seves amplades, cel·les combinades i fons.",
              "**Imatges**: amb la seva mida.",
            ] },
            "El text fa servir fonts lliures amb les mateixes mides que Calibri i Times New Roman, així que les línies i les pàgines es tallen gairebé al mateix lloc. Els gràfics, l'SmartArt i les imatges que floten al voltant del text poden quedar diferents: revisa aquestes pàgines a la previsualització.",
            { tip: "Només funciona amb .docx (Word 2007 o posterior). Si el teu fitxer és un .doc antic, obre'l amb Word i desa'l com a .docx." },
          ],
        },
        {
          h2: "I a l'inrevés",
          body: [
            "Si tens un PDF i l'has d'editar amb Word, fes servir [PDF a Word](/pdf-a-word). I si el PDF que t'ha quedat pesa massa per a un correu o un portal, baixa'n el pes amb [Comprimir PDF](/comprimir-pdf).",
          ],
        },
        {
          h2: "El teu document no surt del teu equip",
          body: [
            "La conversió es fa dins del teu navegador: el document no es puja a cap servidor. Això importa amb el que gairebé sempre es converteix a PDF, com contractes, currículums o treballs encara per lliurar.",
          ],
        },
      ],
      steps: [
        { name: "Tria el Word", text: "Entra a docusmart.online/ca/word-a-pdf i tria el document .docx." },
        { name: "Converteix", text: "Toca Convertir." },
        { name: "Revisa", text: "Mira la previsualització del PDF al costat de l'original." },
        { name: "Baixa'l", text: "Baixa el PDF o comparteix-lo." },
      ],
      faq: [
        ["Queda igual que al Word?", "Molt semblant: conserva marges, capçaleres, taules, llistes i imatges. Els gràfics, l'SmartArt i les imatges flotants poden quedar diferents."],
        ["Serveix amb fitxers .doc?", "No: només .docx. Obre el .doc amb Word i desa'l com a .docx."],
        ["Necessito tenir Office?", "No. La conversió la fa DocuSmart al teu navegador, al mòbil o a l'ordinador."],
      ],
    },
    'convertir-un-excel-a-pdf': {
      slug: 'convertir-un-excel-a-pdf',
      title: "Com convertir un Excel a PDF amb cada full com a taula, gratis | DocuSmart",
      description:
        "Passa un llibre d'Excel (.xlsx) a PDF: cada full queda com una taula amb la capçalera a cada pàgina. Gratis, sense instal·lar res i sense pujar el fitxer.",
      h1: "Com convertir un Excel a PDF",
      lead: "Per enviar un pressupost, un inventari o un informe que ningú no ha de modificar, el millor és un PDF. Aquí converteixes el teu llibre d'Excel i cada full queda com una taula fàcil de llegir i d'imprimir.",
      sections: [
        {
          h2: "Per a què serveix",
          body: [
            "Un full de càlcul es pot modificar sense voler, i quan s'obre amb un altre programa de vegades les columnes no hi caben o la impressió es talla. En PDF els números queden fixos i es veuen igual en qualsevol equip, ideal per enviar un pressupost, una llista de preus o un informe.",
          ],
        },
        {
          h2: "Pas a pas",
          body: [
            "Obre [Excel a PDF](/excel-a-pdf) i toca per seleccionar un llibre d'Excel (.xlsx), o arrossega'l a la pàgina.",
            "Toca **Convertir**. En uns segons veuràs **Així ha quedat el teu PDF**, amb la previsualització al costat del fitxer original, com a la imatge.",
            "Revisa les pàgines, canvia el nom si vols i toca **Descarrega**, o envia'l directament amb **Comparteix**, **Google Drive** o **Dropbox**.",
          ],
        },
        {
          h2: "Com queda cada full",
          body: [
            { ul: [
              "**Una taula per full**: cada full del llibre queda com una taula al PDF.",
              "**Capçalera a cada pàgina**: si la taula ocupa diverses pàgines, la fila de títols es repeteix a dalt, perquè no hagis de tornar enrere per veure què era cada columna.",
              "**Fulls amples**: amb més de 6 columnes el PDF fa servir la pàgina horitzontal, i amb més de 10, una lletra més petita, perquè tot hi càpiga.",
              "**Números**: es desen els valors (els resultats de les fórmules), amb els números alineats a la dreta.",
            ] },
            "Els colors, les vores i els gràfics d'Excel no s'hi inclouen: el PDF mostra les dades en una taula neta.",
            { tip: "Si un full té moltíssimes columnes, copia primer a un altre full només les que necessites mostrar. El PDF es llegirà molt millor." },
          ],
        },
        {
          h2: "Altres conversions d'Excel",
          body: [
            "Si tens la taula en un PDF i la necessites a Excel per sumar o filtrar, fes servir [PDF a Excel](/pdf-a-excel). I si un programa o una plataforma et demana les dades en CSV, fes servir [Excel a CSV](/excel-a-csv).",
          ],
        },
        {
          h2: "Les teves dades no surten del teu equip",
          body: [
            "La conversió es fa dins del teu navegador: el llibre no es puja a cap servidor. Això importa amb el que sol haver-hi en un full de càlcul, com preus, nòmines o dades de clients.",
          ],
        },
      ],
      steps: [
        { name: "Tria l'Excel", text: "Entra a docusmart.online/ca/excel-a-pdf i tria el llibre .xlsx." },
        { name: "Converteix", text: "Toca Convertir." },
        { name: "Revisa", text: "Mira com ha quedat cada full a la previsualització." },
        { name: "Baixa'l", text: "Baixa el PDF o comparteix-lo." },
      ],
      faq: [
        ["Què passa si el full és molt ample?", "Amb més de 6 columnes el PDF fa servir la pàgina horitzontal, i amb més de 10, una lletra més petita."],
        ["Es conserven les fórmules?", "Se'n conserven els resultats. Els colors, les vores i els gràfics no s'hi inclouen."],
        ["Serveix amb fitxers .xls antics?", "No: només .xlsx. Obre el fitxer amb Excel i desa'l com a .xlsx."],
      ],
    },
    'llenar-un-formulario-pdf': {
      slug: 'omplir-un-formulari-pdf',
      title: "Com omplir un formulari PDF sense imprimir-lo, gratis | DocuSmart",
      description:
        "Omple els camps d'un formulari PDF des del mòbil o l'ordinador, desa les respostes i aplana'l per enviar-lo. Gratis i sense pujar les teves dades a internet.",
      h1: "Com omplir un formulari PDF sense imprimir-lo",
      lead: "Sol·licituds, inscripcions, actualitzacions de dades: molts formularis arriben en PDF amb caselles per escriure. Aquí els omples a la pantalla, sense imprimir ni escanejar, i els deixes a punt per enviar.",
      sections: [
        {
          h2: "Per a què serveix",
          body: [
            "Imprimir un formulari, omplir-lo a mà i escanejar-lo porta temps, i de vegades la lletra no s'entén. Si el PDF té camps emplenables, pots escriure les respostes directament, revisar que no falti res i enviar-lo en uns minuts.",
          ],
        },
        {
          h2: "Pas a pas",
          body: [
            "Obre [Omplir formulari PDF](/llenar-formulario-pdf) i toca per seleccionar el formulari PDF. DocuSmart en troba els camps, et diu quants en té i els marca sobre la pàgina.",
            "Escriu les teves respostes a la llista de camps, ordenada per pàgina, com a la imatge. Quan toques un requadre de la pàgina s'obre el seu camp, i a l'inrevés. Els obligatoris porten un asterisc, i a baix veus quants camps ja tenen resposta.",
            "Si l'has d'enviar, marca **Aplanar el formulari** i toca **Omplir formulari**. Veuràs **Així ha quedat el teu formulari**: revisa'l i baixa'l.",
            { tip: "Si falta algun camp obligatori, DocuSmart et diu quins són abans que l'enviïs incomplet." },
          ],
        },
        {
          h2: "Quins camps es poden omplir",
          body: [
            { ul: [
              "**Quadres de text**: noms, adreces, dates. Si el camp té un límit de caràcters, veuràs quants en portes.",
              "**Caselles**: per marcar o desmarcar.",
              "**Opcions**: en tries una entre diverses; amb **Treure la selecció** la tornes a deixar en blanc.",
              "**Llistes desplegables**: hi apareix **— Tria una opció —** fins que en triïs una.",
            ] },
            "Funciona amb els formularis PDF amb camps emplenables (AcroForm), que són la gran majoria. Si el PDF no té camps, DocuSmart t'ho diu i els pots crear tu amb **Crear camps**, o escriure-hi a sobre amb [Editar PDF](/editar-pdf).",
          ],
        },
        {
          h2: "Aplanar, desar i tornar a omplir",
          body: [
            "**Aplanar** converteix les respostes en part fixa del document: es veuen igual en qualsevol lector i ja no es poden canviar. És el que et recomanem per enviar-lo. Si no l'aplanes, el formulari continua sent editable i el pots completar més tard aquí o en qualsevol lector de PDF.",
            "Amb **Desar respostes** baixes un fitxer amb el que has escrit, i amb **Carregar respostes** el tornes a posar al mateix formulari. Va bé per als formularis que omples cada mes o cada semestre. Si a més s'ha de signar, fes-ho després amb [Signar PDF](/firmar-pdf).",
          ],
        },
        {
          h2: "Les teves dades no surten del teu equip",
          body: [
            "El formulari i les teves respostes es processen dins del teu navegador; no es puja res a cap servidor. Això importa, perquè un formulari sol demanar el teu número de document, la teva adreça o les teves dades de salut.",
          ],
        },
      ],
      steps: [
        { name: "Obre el formulari", text: "Entra a docusmart.online/ca/omplir-formulari-pdf i tria el PDF." },
        { name: "Escriu les respostes", text: "Omple cada camp; els obligatoris porten un asterisc." },
        { name: "Aplana'l", text: "Marca Aplanar el formulari si l'has d'enviar." },
        { name: "Desa'l", text: "Toca Omplir formulari i baixa el PDF." },
      ],
      faq: [
        ["Què vol dir aplanar?", "Que les respostes queden fixes al document i ja no es poden canviar. Sense aplanar, el formulari continua sent editable."],
        ["Què faig si el PDF no té camps?", "Els pots crear tu amb Crear camps, o escriure-hi a sobre amb Editar PDF."],
        ["El puc continuar omplint més tard?", "Sí, si no l'aplanes. També pots desar les teves respostes en un fitxer i tornar-les a carregar."],
      ],
    },
    'sacar-las-imagenes-de-un-pdf': {
      slug: 'extreure-les-imatges-dun-pdf',
      title: "Com extreure les imatges d'un PDF amb la qualitat original | DocuSmart",
      description:
        "Extreu les fotos, els logotips i els gràfics que porta un PDF, cadascun per separat i sense perdre qualitat. Tria quins vols i baixa'ls en un ZIP. Gratis.",
      h1: "Com extreure les imatges d'un PDF",
      lead: "La foto d'un producte en un catàleg, el logotip d'un document, un plànol dins d'un informe: amb Extreure imatges els treus tal com són al PDF, sense captures de pantalla borroses.",
      sections: [
        {
          h2: "Per a què serveix",
          body: [
            "Una captura de pantalla perd resolució i s'emporta el que hi ha al voltant. Extreure la imatge et dona el fitxer original que es va posar dins del PDF, amb la seva mida real, a punt per fer-lo servir en una presentació, una pàgina web o una publicació. I si el PDF porta moltes fotos, les treus totes de cop en lloc de capturar-les una per una.",
          ],
        },
        {
          h2: "Pas a pas",
          body: [
            "Obre [Extreure imatges d’un PDF](/extraer-imagenes-pdf) i toca per seleccionar un PDF. Veuràs una previsualització de les seves pàgines.",
            "Toca **Cercar imatges**. Apareixen totes les fotos i els gràfics que conté, cadascun amb la pàgina d'on surt, les mides, el format i el pes, com a la imatge.",
            "Toca les que vulguis per triar-les, o fes servir **Seleccionar-les totes**. Baixa-les una per una amb el seu botó o totes les triades juntes en un ZIP.",
          ],
        },
        {
          h2: "Qualitat i decoracions",
          body: [
            { ul: [
              "**Fotos JPEG**: surten idèntiques a les originals, copiades tal qual.",
              "**La resta**: es desen com a PNG, que no perd qualitat.",
              "**Imatges petites**: l'opció d'ometre icones, pics i decoracions de menys de 40 px ve marcada, perquè no omplin la llista. Desmarca-la si busques justament una icona.",
            ] },
            "Si alguna imatge fa servir un format poc habitual que el navegador no pot convertir (JPEG 2000, fax o JBIG2), DocuSmart t'avisa de quantes són. A sobre dels resultats també et diu quantes imatges es desaran al ZIP.",
            { tip: "No apareix res? Si el PDF és un document escanejat, cada pàgina és una sola imatge gran: per a això fes servir [PDF a JPG](/pdf-a-jpg)." },
          ],
        },
        {
          h2: "Només les fotos o la pàgina sencera?",
          body: [
            "Extreure imatges treu només el que hi ha a dins, sense el text. Si vols la pàgina completa com a imatge, amb el seu disseny, fes servir [PDF a JPG](/pdf-a-jpg). I si les fotos que has tret pesen molt, baixa'n el pes amb [Comprimir imatge](/comprimir-imagen).",
          ],
        },
        {
          h2: "El teu PDF no surt del teu equip",
          body: [
            "Tot es fa dins del teu navegador: el PDF no es puja a cap servidor. Respecta els drets d'autor: fes servir imatges de documents teus o que tinguis permís per fer servir.",
          ],
        },
      ],
      steps: [
        { name: "Tria el PDF", text: "Entra a docusmart.online/ca/extreure-imatges-pdf i tria el fitxer." },
        { name: "Cerca les imatges", text: "Toca Cercar imatges." },
        { name: "Tria les que vols", text: "Toca-les o fes servir Seleccionar-les totes." },
        { name: "Baixa-les", text: "Una per una o totes juntes en un ZIP." },
      ],
      faq: [
        ["Les imatges perden qualitat?", "No. Les fotos JPEG surten idèntiques a les originals i la resta es desen com a PNG, que no perd qualitat."],
        ["Per què no apareix res en un PDF escanejat?", "Perquè cada pàgina escanejada és una sola imatge. Per a això fes servir PDF a JPG."],
        ["Quina diferència hi ha amb PDF a JPG?", "PDF a JPG converteix cada pàgina sencera en una imatge; Extreure imatges treu només les fotos i els gràfics que hi ha a dins."],
      ],
    },
    'leer-un-codigo-qr': {
      slug: 'llegir-un-codi-qr',
      title: "Com llegir un codi QR amb la càmera o des d'una foto | DocuSmart",
      description:
        "Llegeix un codi QR amb la càmera del mòbil o de l'ordinador, o des d'una foto, una captura o un PDF. Et mostra on porta abans d'obrir-lo. Gratis i sense app.",
      h1: "Com llegir un codi QR",
      lead: "Un QR en un cartell, a la taula d'un restaurant o en una captura que t'han enviat per xat: aquí el llegeixes des del navegador, sense instal·lar cap aplicació, i veus què conté abans d'obrir res.",
      sections: [
        {
          h2: "Per a què serveix",
          body: [
            "No tots els mòbils llegeixen QR des de la càmera, i un ordinador gairebé mai. A més, sovint el codi no el tens al davant sinó en una foto, una captura de pantalla o un PDF. Amb Llegir codi QR el llegeixes en qualsevol d'aquests casos.",
          ],
        },
        {
          h2: "Pas a pas",
          body: [
            "Obre [Llegir codi QR](/leer-codigo-qr). Amb **Càmera**, toca **Obrir càmera** i apunta al codi; la primera vegada el navegador et demana permís per fer-la servir. Amb **Des d'una imatge**, toca **Triar imatge o PDF** i tria la foto, la captura o el document.",
            "El codi es llegeix sol. Veuràs quin tipus de dada és (**URL**, **Text**, **Wi-Fi**, **Contacte**, **Correu**, **Telèfon** i altres) i el seu contingut, com a la imatge.",
            "Fes servir el botó que correspongui: **Obrir enllaç**, **Copia**, **Copia la contrasenya** d'una xarxa Wi-Fi o **Desa el contacte (.vcf)**. Per llegir-ne un altre, toca **Llegeix un altre QR**.",
            { tip: "També pots enganxar una captura amb un QR (Ctrl+V) sense desar-la abans com a fitxer." },
          ],
        },
        {
          h2: "Abans d'obrir un enllaç",
          body: [
            "Un QR pot portar a qualsevol pàgina, així que DocuSmart mai no l'obre sol. Primer et mostra **Aquest enllaç porta a:** amb el nom del lloc, perquè comprovis que és el que esperes, i t'avisa si l'enllaç no està xifrat (http) o si el domini fa servir lletres d'altres alfabets que poden imitar un altre lloc.",
            { ul: [
              "Desconfia dels QR enganxats a sobre d'altres en llocs públics.",
              "No escriguis contrasenyes ni dades de pagament en una pàgina a la qual has arribat per un QR si no estàs segur que és la correcta.",
            ] },
          ],
        },
        {
          h2: "Wi-Fi, contactes i QR protegits",
          body: [
            "Amb un QR de **Wi-Fi** veus el nom de la xarxa i pots copiar la contrasenya; el navegador no es pot connectar per tu, així que l'enganxes a la configuració de Wi-Fi. Si el codi es va crear amb DocuSmart i té contrasenya, te la demana per mostrar-ne el contingut. Per fer els teus propis codis, fes servir [Crear i llegir codis QR](/crear-codigo-qr).",
          ],
        },
        {
          h2: "La imatge no surt del teu equip",
          body: [
            "El codi es llegeix dins del teu navegador: ni la imatge de la càmera ni les teves fotos s'envien a cap servidor. Els QR que llegeixes queden a l'historial, que només es desa en aquest navegador.",
          ],
        },
      ],
      steps: [
        { name: "Obre el lector", text: "Entra a docusmart.online/ca/llegir-codi-qr." },
        { name: "Tria l'origen", text: "Càmera per apuntar al codi o Des d'una imatge per a una foto, una captura o un PDF." },
        { name: "Revisa el contingut", text: "Mira el tipus de dada i, si és un enllaç, a quin lloc porta." },
        { name: "Fes-lo servir", text: "Obre l'enllaç, copia el text o desa el contacte." },
      ],
      faq: [
        ["He d'instal·lar alguna aplicació?", "No. Funciona al navegador del mòbil o de l'ordinador."],
        ["Puc llegir un QR que és en una foto o en un PDF?", "Sí. Tria Des d'una imatge i tria la foto, la captura o el PDF, o enganxa la captura amb Ctrl+V."],
        ["És segur obrir l'enllaç d'un QR?", "Abans d'obrir-lo et mostrem a quin lloc porta. Desconfia dels que et demanen dades o pagaments."],
      ],
    },
    'abrir-un-archivo-rar-o-zip': {
      slug: 'obrir-un-fitxer-rar-o-zip',
      title: "Com obrir un fitxer RAR, ZIP o 7Z sense instal·lar programes | DocuSmart",
      description:
        "Descomprimeix fitxers RAR, ZIP, 7Z, TAR o GZ des del navegador, també amb contrasenya. Tria què vols treure i baixa-ho. Gratis i sense instal·lar res.",
      h1: "Com obrir un fitxer RAR o ZIP",
      lead: "T'han enviat un RAR o un ZIP i el teu mòbil o l'ordinador de la feina no l'obre. Aquí el descomprimeixes al navegador, veus què porta i en treus només el que necessites.",
      sections: [
        {
          h2: "Per a què serveix",
          body: [
            "Els fitxers comprimits ajunten molts documents en un de sol, però per fer-los servir cal obrir-los. En un mòbil o en un ordinador on no pots instal·lar programes, això sol ser un problema, sobretot amb RAR i 7Z.",
          ],
        },
        {
          h2: "Pas a pas",
          body: [
            "Obre [Descomprimir RAR, ZIP i 7Z](/descomprimir-archivos) i toca per obrir un fitxer comprimit: ZIP, RAR, 7Z, TAR, GZ, ISO, CAB i més. Si està dividit en diverses parts (.001, .002…), tria-les totes alhora.",
            "Veuràs la llista de fitxers que conté, amb el seu pes, com a la imatge. Venen tots triats: desmarca els que no vulguis, o fes servir **Tots** i **Cap**.",
            "Toca **Extreure fitxers** (o **Extreure'n 3**, si no els vols tots). Baixa cada fitxer amb el seu botó o tots junts en un ZIP, amb les seves carpetes. Els PDF, les imatges i els textos els pots veure abans amb la icona de l'ull.",
          ],
        },
        {
          h2: "Si té contrasenya",
          body: [
            "Si el fitxer està protegit, DocuSmart t'avisa amb **Aquest fitxer té contrasenya** i et demana la **Contrasenya** abans d'extreure'l. En els 7Z que també amaguen els noms dels fitxers, te la demana primer per poder-te mostrar la llista.",
            { tip: "Si la contrasenya no és correcta, t'ho diu i la pots tornar a escriure. Revisa les majúscules i les minúscules: compten." },
          ],
        },
        {
          h2: "Quins formats obre",
          body: [
            { ul: [
              "**ZIP**: el més habitual; també l'obren Windows i els mòbils.",
              "**RAR** (inclòs RAR5) i **7Z**: els que normalment necessiten WinRAR o 7-Zip.",
              "**TAR**, **GZ**, **BZ2**, **XZ** i **TAR.GZ**: freqüents en baixades de programes i còpies de seguretat.",
            ] },
            "El motor és 7-Zip, el mateix de l'aplicació d'escriptori. Si el fitxer és molt gran, tingues en compte que tot es processa a la memòria del navegador. Per fer el camí invers i ajuntar fitxers en un ZIP, fes servir [Comprimir fitxers (ZIP i 7Z)](/comprimir-archivos).",
          ],
        },
        {
          h2: "Els teus fitxers no surten del teu equip",
          body: [
            "Tot es descomprimeix dins del teu navegador: el fitxer no es puja a cap servidor. Obre'l només si saps d'on ve: un fitxer comprimit pot portar programes, i això no canvia perquè l'obris aquí.",
          ],
        },
      ],
      steps: [
        { name: "Tria el fitxer", text: "Entra a docusmart.online/ca/descomprimir-fitxers i tria el RAR, ZIP o 7Z." },
        { name: "Escriu la contrasenya", text: "Només si el fitxer en té." },
        { name: "Tria què vols treure", text: "Deixa marcats els fitxers que vols." },
        { name: "Extreu-los", text: "Toca Extreure fitxers i baixa'ls." },
      ],
      faq: [
        ["Quins formats puc obrir?", "RAR (inclòs RAR5), ZIP, 7Z, TAR, GZ, BZ2, XZ i TAR.GZ, entre d'altres."],
        ["Funciona amb fitxers amb contrasenya?", "Sí, si en coneixes la contrasenya."],
        ["Puc crear un RAR?", "No: el format RAR és propietari. Per crear-ne un de nou, fes servir ZIP o 7Z a Comprimir fitxers."],
      ],
    },
  },
  alts: {
    'reducir-el-peso-de-una-foto': [
      "Comprimir imatge amb dues fotos a la llista, el nivell Recomanada, el format Igual que l'original, una mida màxima de 200 KB seleccionada i el botó Comprimir 2 imatges.",
    ],
    'recortar-una-foto': [
      "Retallar imatge amb la proporció 1:1 seleccionada, el requadre quadrat sobre la foto d'un document, el resultat de 1200 × 1200 px, el botó Restablir i el botó Retallar imatge.",
    ],
    'convertir-un-word-a-pdf': [
      "Word a PDF: l'informe d'avanç abans i després, amb el títol, les vinyetes, una taula amb la capçalera blava i el número de pàgina al peu, ja convertit en un PDF d'1 pàgina.",
    ],
    'convertir-un-excel-a-pdf': [
      "Excel a PDF: un pressupost amb les columnes Producte, Quantitat, Preu unitari i Total, convertit en una taula en un PDF d'1 pàgina amb els números alineats a la dreta.",
    ],
    'llenar-un-formulario-pdf': [
      "Omplir formulari PDF: la pàgina amb els camps marcats i, al costat, el nom, el número de document i la ciutat ja omplerts, l'avís que falta el correu electrònic, l'opció d'aplanar i el botó Omplir formulari.",
    ],
    'sacar-las-imagenes-de-un-pdf': [
      "Extreure imatges amb la foto trobada a la pàgina 1, de 1200×1600 en JPG, seleccionada per baixar-la.",
    ],
    'leer-un-codigo-qr': [
      "Llegir codi QR des d'una imatge: el codi llegit és una URL, https://docusmart.online, amb l'avís Aquest enllaç porta a: docusmart.online i els botons Obrir enllaç i Copia.",
    ],
    'abrir-un-archivo-rar-o-zip': [
      "Descomprimir RAR, ZIP i 7Z amb documentos.zip obert: 5 de 5 fitxers seleccionats, entre ells una carpeta de fotos i dos PDF, els botons Tots i Cap, i el botó Extreure fitxers.",
    ],
  },
}
