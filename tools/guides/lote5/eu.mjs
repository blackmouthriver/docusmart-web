// Guías del lote 5 en euskera (W-101) y textos alternativos de sus capturas.
export default {
  guides: {
    'reducir-el-peso-de-una-foto': {
      slug: 'argazki-baten-pisua-murriztu',
      title: "Nola murriztu argazki baten pisua, doan eta igo gabe | DocuSmart",
      description:
        "Murriztu JPG, PNG, WebP edo HEIC argazkien pisua postarako, WhatsApperako edo 200 KB baino gutxiago eskatzen duen inprimaki baterako. Doan, sortaka eta igo gabe.",
      h1: "Nola murriztu argazki baten pisua",
      lead: "Mugikorreko argazki batek 4 edo 5 MB pisa ditzake: gehiegi mezu elektroniko baterako, webgune baterako edo 200 KB-ko fitxategiak bakarrik onartzen dituen atari baterako. Hemen arintzen duzu, aldea nabaritu gabe.",
      sections: [
        {
          h2: "Zertarako balio du",
          body: [
            "Argazki arinak azkarrago bidaltzen dira, leku gutxiago hartzen dute mugikorrean eta webgune bat lehenago kargatzen dute. Gainera, lineako izapide askok pisu-muga bat jartzen diote argazkiari edo eskaneatutako dokumentuari, eta muga gainditzen baduzu, sistemak ez dizu aurrera egiten uzten.",
          ],
        },
        {
          h2: "Urratsez urrats",
          body: [
            "Ireki [Konprimitu irudia](/comprimir-imagen) eta sakatu irudi bat edo batzuk aukeratzeko: JPG, PNG, WebP, HEIC, GIF edo BMP. Gehiago gehitu ditzakezu geroago; bakoitza zerrendan agertzen da, bere pisuarekin.",
            "Aukeratu **Konpresio-maila**, **Formatua** eta, pisu jakin bat eskatzen badizute, **Gehienezko tamaina**, irudian bezala. Ondoren, sakatu **Konprimitu** (hainbat argazkirekin, botoiak zenbat diren esaten du).",
            "Argazkia lehen eta ondoren ikusiko duzu, eta zenbat jaitsi den: adibidez, «3,8 MB-tik 420 KB-ra (% 89 gutxiago)». Deskargatu irudi bakoitza bere botoiarekin edo, hainbat badira, denak batera ZIP batean.",
          ],
        },
        {
          h2: "Zein maila aukeratu",
          body: [
            { ul: [
              "**Txikia**: ia alderik ez da ikusten; argazkiaren jatorrizko tamaina gordetzen du.",
              "**Gomendatua**: oreka ona; argazkia gehienez 2560 px-ra uzten du alde luzeenean, bidaltzeko edo argitaratzeko aproposa.",
              "**Handiena**: arinena; gehienez 1600 px alde luzeenean, postarako edo WhatsApperako.",
              "**Pertsonalizatua**: zuk aukeratzen duzu **Kalitatea** barra batekin, % 10etik % 100era.",
            ] },
            "Argazki bat dagoeneko optimizatuta badago eta gehiago murriztu ezin bada, DocuSmart-ek jatorrizkoa itzultzen dizu, pisu bera edo handiagoa duen kopia baten ordez.",
          ],
        },
        {
          h2: "Pisu zehatz bat eskatzen dizutenean",
          body: [
            "**Gehienezko tamaina** atalean, aukeratu 50 KB, 100 KB, 200 KB, 500 KB edo 1 MB, edo **Beste bat** eskatzen dizuten KB kopurua idazteko. DocuSmart-ek lehenik kalitatea jaisten du eta, nahikoa ez bada, irudiaren tamaina ere bai, sartu arte. Argazki batek ezin badu pisu horretara iritsi gehiegi hondatu gabe, zein den esaten dizu, muga handiago batekin saia zaitezen.",
            "**Formatua** atalean, **Jatorrizkoaren berdina** aukerak irudi bakoitza bere formatuan uzten du: PNG bat PNG izaten jarraitzen du, eta, beraz, atzeko plano gardena gordetzen du. **JPG** da inprimakietan gehien onartzen dena, eta **WebP** are arinagoa da eta webguneetarako egokia.",
            { tip: "Pixeletako neurri bat behar baduzu (adibidez, 1080 zabalean), erabili lehenik [Aldatu irudiaren tamaina](/redimensionar-imagen) eta konprimitu ondoren." },
          ],
        },
        {
          h2: "Zure argazkiak ez dira zure gailutik ateratzen",
          body: [
            "Konpresioa zure nabigatzailearen barruan egiten da: argazkiak ez dira inongo zerbitzaritara igotzen. Gainera, konprimitzean argazkiaren datu ezkutuak (EXIF) kentzen dira, GPS kokapena adibidez, inori bidali behar ez diozuna.",
          ],
        },
      ],
      steps: [
        { name: "Aukeratu argazkiak", text: "Ireki docusmart.online/eu/irudia-konprimitu eta aukeratu irudi bat edo batzuk." },
        { name: "Aukeratu maila", text: "Txikia, Gomendatua, Handiena edo Pertsonalizatua eta, eskatzen badizute, gehienezko tamaina bat." },
        { name: "Konprimitu", text: "Sakatu «Konprimitu» eta alderatu lehen eta ondoren." },
        { name: "Deskargatu", text: "Deskargatu irudi bakoitza edo denak batera ZIP batean." },
      ],
      faq: [
        ["Zenbat jaisten da pisua?", "Argazkiaren araberakoa da. Gomendatua mailarekin, mugikorreko argazki batek % 60 eta % 90 artean jaitsi ohi du."],
        ["Aldea nabaritzen da?", "Txikia eta Gomendatua mailekin, begi hutsez ia ez. Handiena mailak neurriak ere murrizten ditu, 1600 px-ra alde luzeenean."],
        ["Hainbat argazki konprimi ditzaket aldi berean?", "Bai. Aukeratu denak: aukera berekin konprimitzen dira eta denak batera deskargatzen dituzu ZIP batean."],
      ],
    },
    'recortar-una-foto': {
      slug: 'argazki-bat-moztu',
      title: "Nola moztu argazki bat karratuan, 16:9an edo eskuz, doan | DocuSmart",
      description:
        "Moztu argazki bat 1:1ean zure profilerako, 16:9an azal baterako edo eskuz, koadroa arrastatuz. Doan, kalitaterik galdu gabe eta argazkia internetera igo gabe.",
      h1: "Nola moztu argazki bat",
      lead: "Ertzetan soberan dagoena kendu, argazki bat karratu utzi zure profilerako edo azal baten neurrira egokitu: Moztu irudia tresnarekin koadroa aukeratzen duzu eta zati horrekin bakarrik geratzen zara.",
      sections: [
        {
          h2: "Zertarako balio du",
          body: [
            "Argazki bat oso gutxitan ateratzen da enkoadratze ezin hobearekin: mahai zati bat, hatz bat izkinan edo zeru gehiegi geratzen da. Eta plataforma askok forma jakin bat eskatzen dute, profileko argazki karratua edo azal luzanga, adibidez. Mozteak zehatz-mehatz zer zati ikusten den aukeratzen uzten dizu, eta, bide batez, argazkia arinagoa geratzen da, pixel gutxiago dituelako.",
          ],
        },
        {
          h2: "Urratsez urrats",
          body: [
            "Ireki [Moztu irudia](/recortar-imagen) eta sakatu irudi bat aukeratzeko. Haren izena eta pixeletako neurriak ikusiko dituzu, eta argazkiaren gainean, koadro bat.",
            "Aukeratu **Proportzioa** edo utzi **Librea**, eta doitu koadroa haren ertzak, izkinak edo koadro osoa arrastatuz, irudian bezala. Azpian, emaitzak pixeletan izango duen tamaina ikusiko duzu. Oker egiten baduzu, **Berrezarri** botoiak koadroa berriro erdiratzen du.",
            "Sakatu **Moztu irudia**. Alderatu argazkia lehen eta ondoren, eta deskargatu.",
          ],
        },
        {
          h2: "Zein proportzio erabili",
          body: [
            { ul: [
              "**1:1** (karratua): WhatsApp, Instagram eta sare gehienetako profil-argazkiak.",
              "**16:9**: azalak, bideoen miniaturak eta pantaila zabalak. **9:16** gauza bera da baina bertikalean, istorioetarako.",
              "**4:3** eta **3:4**: inprimatutako argazkienak eta kamera askorenak.",
              "**Librea**: koadroak nahi duzun forma hartzen du, ertz bakar bat kentzeko.",
            ] },
            "Proportzio finko batekin, ertz bat mugitzean bestea bere kabuz doitzen da, forma alda ez dadin. Horrela, ez duzu ezer kalkulatu behar: koadroa mugitzen duzu, garrantzitsua dena barruan geratu arte, adibidez zure aurpegia profileko argazkiaren erdian.",
            { tip: "Gero neurri zehatz bat behar baduzu, 1080 × 1080 px adibidez, moztu lehenik 1:1ean eta erabili ondoren [Aldatu irudiaren tamaina](/redimensionar-imagen)." },
          ],
        },
        {
          h2: "Ez du kalitaterik galtzen",
          body: [
            "Moztean, koadrotik kanpoko zatia bakarrik kentzen da: gordetzen duzunak bere bereizmena mantentzen du, behar baino gehiago berriro konprimitu gabe. Fitxategiak oraindik gehiegi pisatzen badu, ondoren murriztu dezakezu haren pisua [Konprimitu irudia](/comprimir-imagen) tresnarekin.",
          ],
        },
        {
          h2: "Zure argazkia ez da zure gailutik ateratzen",
          body: [
            "Dena zure nabigatzailean egiten da: argazkia ez da inongo zerbitzaritara igotzen. Gainera, argazkiaren datu ezkutuak (EXIF) kentzen dira, GPS kokapena adibidez.",
          ],
        },
      ],
      steps: [
        { name: "Aukeratu argazkia", text: "Ireki docusmart.online/eu/irudia-moztu eta aukeratu irudia." },
        { name: "Aukeratu proportzioa", text: "Librea, 1:1, 16:9 edo beste bat." },
        { name: "Doitu koadroa", text: "Arrastatu ertzak, izkinak edo koadro osoa." },
        { name: "Moztu", text: "Sakatu «Moztu irudia» eta deskargatu emaitza." },
      ],
      faq: [
        ["Zein proportzio erabili profileko argazki baterako?", "1:1, karratua. Azaletarako eta bideoetarako, 16:9; istorioetarako, 9:16."],
        ["Kalitatea galtzen da moztean?", "Ez: koadrotik kanpoko zatia bakarrik kentzen da, eta gainerakoak bere bereizmena gordetzen du."],
        ["Hainbat argazki moztu ditzaket aldi berean?", "Ez: mozketa argazkiz argazki egiten da, bakoitzak bere koadroa behar duelako."],
      ],
    },
    'convertir-un-word-a-pdf': {
      slug: 'word-bat-pdfra-bihurtu',
      title: "Nola bihurtu Word bat PDFra doan, Office eta erregistrorik gabe | DocuSmart",
      description:
        "Pasatu Word dokumentu bat (.docx) PDFra, bere izenburu, taula, irudi eta orri-zenbakiekin, mugikorretik edo ordenagailutik. Doan eta fitxategia igo gabe.",
      h1: "Nola bihurtu Word bat PDFra",
      lead: "PDF bat berdin ikusten da edozein gailutan, eta inork ez du nahi gabe aldatzen. Horregatik eskatzen dute curriculumetarako, lanetarako eta izapideetarako. Hemen zure Worda bihurtzen duzu, Office instalatuta izan gabe.",
      sections: [
        {
          h2: "Zertarako balio du",
          body: [
            "Word dokumentu bat desberdin ikus daiteke irekitzen duen gailuaren programaren, bertsioaren edo letra-tipoen arabera: taulak mugitzen dira, orri-jauziak aldatzen dira. PDF bat finko geratzen da. Bihurtu curriculum bat bidali, lan bat entregatu edo dokumentu bat atari batera igo aurretik.",
          ],
        },
        {
          h2: "Urratsez urrats",
          body: [
            "Ireki [Wordetik PDFra](/word-a-pdf) eta sakatu Word dokumentu bat (.docx) hautatzeko, edo arrastatu orrira. Zerrendan agertzen da, bere izenarekin eta pisuarekin.",
            "Sakatu **Bihurtu**. Segundo batzuetan **Hona hemen zure PDFa** ikusiko duzu, emaitzaren aurrebista jatorrizko dokumentuaren ondoan duela, irudian bezala.",
            "Berrikusi orriak, aldatu izena nahi baduzu eta sakatu **Deskargatu**, edo bidali zuzenean **Partekatu**, **Google Drive** edo **Dropbox** erabiliz.",
          ],
        },
        {
          h2: "Zer gordetzen da",
          body: [
            { ul: [
              "**Orria**: tamaina, marjinak, goiburua eta orri-zenbakia duen orri-oina.",
              "**Testua**: izenburuak, koloreak, nabarmentzeak, koskak eta lerroartea.",
              "**Zerrendak eta taulak**: buletak eta zenbakiak, eta taulak beren zabalerekin, gelaxka konbinatuekin eta atzeko planoekin.",
              "**Irudiak**: beren tamainarekin.",
            ] },
            "Testuak Calibri eta Times New Roman letra-tipoen neurri berak dituzten letra-tipo libreak erabiltzen ditu; beraz, lerroak eta orriak ia leku berean mozten dira. Grafikoak, SmartArt-a eta testuaren inguruan flotatzen duten irudiak desberdin gera daitezke: berrikusi orri horiek aurrebistan.",
            { tip: "Formatu .docx-arekin bakarrik funtzionatzen du (Word 2007 eta ondorengoak). Zure fitxategia .doc zahar bat bada, ireki Worden eta gorde .docx gisa." },
          ],
        },
        {
          h2: "Eta alderantziz",
          body: [
            "PDF bat baduzu eta Worden editatu behar baduzu, erabili [PDFtik Wordera](/pdf-a-word). Eta geratu zaizun PDFak gehiegi pisatzen badu posta edo atari baterako, murriztu haren pisua [Konprimitu PDFa](/comprimir-pdf) tresnarekin.",
          ],
        },
        {
          h2: "Zure dokumentua ez da zure gailutik ateratzen",
          body: [
            "Bihurketa zure nabigatzailearen barruan egiten da: dokumentua ez da inongo zerbitzaritara igotzen. Hori garrantzitsua da PDFra ia beti bihurtzen denarekin: kontratuak, curriculumak edo oraindik entregatu gabeko lanak.",
          ],
        },
      ],
      steps: [
        { name: "Aukeratu Worda", text: "Ireki docusmart.online/eu/wordetik-pdfra eta aukeratu .docx dokumentua." },
        { name: "Bihurtu", text: "Sakatu «Bihurtu»." },
        { name: "Berrikusi", text: "Begiratu PDFaren aurrebista jatorrizkoaren ondoan." },
        { name: "Deskargatu", text: "Deskargatu PDFa edo partekatu." },
      ],
      faq: [
        ["Worden bezala geratzen da?", "Oso antzera: marjinak, goiburuak, taulak, zerrendak eta irudiak gordetzen ditu. Grafikoak, SmartArt-a eta irudi flotatzaileak desberdin gera daitezke."],
        [".doc fitxategiekin balio du?", "Ez: .docx bakarrik. Ireki .doc fitxategia Worden eta gorde .docx gisa."],
        ["Office izan behar dut?", "Ez. Bihurketa DocuSmart-ek egiten du zure nabigatzailean, mugikorrean edo ordenagailuan."],
      ],
    },
    'convertir-un-excel-a-pdf': {
      slug: 'excel-bat-pdfra-bihurtu',
      title: "Nola bihurtu Excel bat PDFra, orri bakoitza taula gisa, doan | DocuSmart",
      description:
        "Pasatu Excel liburu bat (.xlsx) PDFra: orri bakoitza taula bat da, goiburua orrialde guztietan duela. Doan, ezer instalatu gabe eta fitxategia igo gabe.",
      h1: "Nola bihurtu Excel bat PDFra",
      lead: "Inork aldatu behar ez duen aurrekontu, inbentario edo txosten bat bidaltzeko, PDF bat da onena. Hemen zure Excel liburua bihurtzen duzu, eta orri bakoitza irakurtzeko eta inprimatzeko erraza den taula bat bihurtzen da.",
      sections: [
        {
          h2: "Zertarako balio du",
          body: [
            "Kalkulu-orri bat nahi gabe alda daiteke, eta beste programa batean irekitzean zutabeak batzuetan ez dira sartzen edo inprimaketa moztu egiten da. PDFn zenbakiak finko geratzen dira eta berdin ikusten dira edozein gailutan: aproposa aurrekontu, prezio-zerrenda edo txosten bat bidaltzeko.",
          ],
        },
        {
          h2: "Urratsez urrats",
          body: [
            "Ireki [Exceletik PDFra](/excel-a-pdf) eta sakatu Excel liburu bat (.xlsx) hautatzeko, edo arrastatu orrira.",
            "Sakatu **Bihurtu**. Segundo batzuetan **Hona hemen zure PDFa** ikusiko duzu, aurrebista jatorrizko fitxategiaren ondoan duela, irudian bezala.",
            "Berrikusi orriak, aldatu izena nahi baduzu eta sakatu **Deskargatu**, edo bidali zuzenean **Partekatu**, **Google Drive** edo **Dropbox** erabiliz.",
          ],
        },
        {
          h2: "Nola geratzen den orri bakoitza",
          body: [
            { ul: [
              "**Taula bat orri bakoitzeko**: liburuko orri bakoitza taula bat bihurtzen da PDFan.",
              "**Goiburua orrialde guztietan**: taulak hainbat orrialde hartzen baditu, izenburuen errenkada goian errepikatzen da, zutabe bakoitza zer zen ikusteko atzera itzuli behar ez izateko.",
              "**Orri zabalak**: 6 zutabe baino gehiagorekin, PDFak orrialde horizontala erabiltzen du, eta 10 baino gehiagorekin, letra txikiagoa, dena sar dadin.",
              "**Zenbakiak**: balioak gordetzen dira (formulen emaitzak), zenbakiak eskuinean lerrokatuta.",
            ] },
            "Excelen koloreak, ertzak eta grafikoak ez dira sartzen: PDFak datuak taula garbi batean erakusten ditu.",
            { tip: "Orri batek zutabe asko-asko baditu, kopiatu lehenik beste orri batera erakutsi behar dituzunak bakarrik. PDFa askoz hobeto irakurriko da." },
          ],
        },
        {
          h2: "Excelen beste bihurketa batzuk",
          body: [
            "Taula PDF batean baduzu eta Excelen behar baduzu batuketak egiteko edo iragazteko, erabili [PDFtik Excelera](/pdf-a-excel). Eta programa edo plataforma batek datuak CSVn eskatzen badizkizu, erabili [Excel CSVra](/excel-a-csv).",
          ],
        },
        {
          h2: "Zure datuak ez dira zure gailutik ateratzen",
          body: [
            "Bihurketa zure nabigatzailearen barruan egiten da: liburua ez da inongo zerbitzaritara igotzen. Hori garrantzitsua da kalkulu-orri batean egon ohi denarekin: prezioak, nominak edo bezeroen datuak.",
          ],
        },
      ],
      steps: [
        { name: "Aukeratu Excela", text: "Ireki docusmart.online/eu/exceletik-pdfra eta aukeratu .xlsx liburua." },
        { name: "Bihurtu", text: "Sakatu «Bihurtu»." },
        { name: "Berrikusi", text: "Begiratu aurrebistan nola geratu den orri bakoitza." },
        { name: "Deskargatu", text: "Deskargatu PDFa edo partekatu." },
      ],
      faq: [
        ["Zer gertatzen da orria oso zabala bada?", "6 zutabe baino gehiagorekin, PDFak orrialde horizontala erabiltzen du, eta 10 baino gehiagorekin, letra txikiagoa."],
        ["Formulak gordetzen dira?", "Haien emaitzak gordetzen dira. Koloreak, ertzak eta grafikoak ez dira sartzen."],
        [".xls fitxategi zaharrekin balio du?", "Ez: .xlsx bakarrik. Ireki fitxategia Excelen eta gorde .xlsx gisa."],
      ],
    },
    'llenar-un-formulario-pdf': {
      slug: 'pdf-inprimaki-bat-bete',
      title: "Nola bete PDF inprimaki bat inprimatu gabe, doan | DocuSmart",
      description:
        "Bete PDF inprimaki baten eremuak mugikorretik edo ordenagailutik, gorde zure erantzunak eta berdindu bidaltzeko. Doan eta zure datuak internetera igo gabe.",
      h1: "Nola bete PDF inprimaki bat inprimatu gabe",
      lead: "Eskaerak, izen-emateak, datuen eguneratzeak: inprimaki asko PDFn iristen dira, idazteko laukiekin. Hemen pantailan betetzen dituzu, inprimatu eta eskaneatu gabe, eta bidaltzeko prest uzten dituzu.",
      sections: [
        {
          h2: "Zertarako balio du",
          body: [
            "Inprimaki bat inprimatzeak, eskuz betetzeak eta eskaneatzeak denbora eskatzen du, eta letra batzuetan ez da ulertzen. PDFak eremu betegarriak baditu, erantzunak zuzenean idatz ditzakezu, ezer falta ez dela egiaztatu eta minutu gutxitan bidali.",
          ],
        },
        {
          h2: "Urratsez urrats",
          body: [
            "Ireki [Bete PDF inprimakia](/llenar-formulario-pdf) eta sakatu PDF inprimakia hautatzeko. DocuSmart-ek haren eremuak aurkitzen ditu, zenbat dituen esaten dizu eta orriaren gainean markatzen ditu.",
            "Idatzi zure erantzunak eremuen zerrendan, orrika ordenatuta dagoena, irudian bezala. Orriko lauki bat sakatzean haren eremua irekitzen da, eta alderantziz. Derrigorrezkoek izartxo bat dute, eta behean zenbat eremuk duten dagoeneko erantzuna ikusten duzu.",
            "Bidali behar baduzu, markatu **Berdindu inprimakia** eta sakatu **Bete inprimakia**. **Hona hemen zure inprimakia** ikusiko duzu: berrikusi eta deskargatu.",
            { tip: "Derrigorrezko eremuren bat falta bada, DocuSmart-ek zein diren esaten dizu, osatu gabe bidali aurretik." },
          ],
        },
        {
          h2: "Zer eremu bete daitezke",
          body: [
            { ul: [
              "**Testu-koadroak**: izenak, helbideak, datak. Eremuak karaktere-muga bat badu, zenbat daramatzazun ikusiko duzu.",
              "**Kontrol-laukiak**: markatzeko edo desmarkatzeko.",
              "**Aukerak**: hainbaten artean bat aukeratzen duzu; **Kendu hautapena** botoiarekin hutsik uzten duzu berriro.",
              "**Goitibeherako zerrendak**: **— Aukeratu aukera bat —** agertzen da bat aukeratu arte.",
            ] },
            "Eremu betegarriak dituzten PDF inprimakiekin funtzionatzen du (AcroForm), gehien-gehienak horrelakoak dira. PDFak eremurik ez badu, DocuSmart-ek esaten dizu, eta zuk sor ditzakezu **Sortu eremuak** aukerarekin, edo gainean idatzi [Editatu PDFa](/editar-pdf) tresnarekin.",
          ],
        },
        {
          h2: "Berdindu, gorde eta berriro bete",
          body: [
            "**Berdintzeak** erantzunak dokumentuaren zati finko bihurtzen ditu: berdin ikusten dira edozein irakurgailutan eta ezin dira gehiago aldatu. Hori da bidaltzeko gomendatzen duguna. Berdintzen ez baduzu, inprimakiak editagarria izaten jarraitzen du, eta geroago osa dezakezu hemen edo edozein PDF irakurgailutan.",
            "**Gorde erantzunak** aukerarekin idatzi duzuna duen fitxategi bat deskargatzen duzu, eta **Kargatu erantzunak** aukerarekin inprimaki berean jartzen duzu berriro. Hilero edo seihilekoro betetzen dituzun inprimakietarako balio du. Gainera sinatu behar bada, egin ondoren [Sinatu PDFa](/firmar-pdf) tresnarekin.",
          ],
        },
        {
          h2: "Zure datuak ez dira zure gailutik ateratzen",
          body: [
            "Inprimakia eta zure erantzunak zure nabigatzailearen barruan prozesatzen dira; ez da ezer zerbitzari batera igotzen. Hori garrantzitsua da, inprimaki batek zure NAN zenbakia, zure helbidea edo zure osasun-datuak eskatu ohi baititu.",
          ],
        },
      ],
      steps: [
        { name: "Ireki inprimakia", text: "Ireki docusmart.online/eu/pdf-inprimakia-bete eta aukeratu PDFa." },
        { name: "Idatzi zure erantzunak", text: "Bete eremu bakoitza; derrigorrezkoek izartxo bat dute." },
        { name: "Berdindu", text: "Markatu «Berdindu inprimakia» bidali behar baduzu." },
        { name: "Gorde", text: "Sakatu «Bete inprimakia» eta deskargatu PDFa." },
      ],
      faq: [
        ["Zer esan nahi du berdintzeak?", "Erantzunak dokumentuan finko geratzen direla eta ezin direla gehiago aldatu. Berdindu gabe, inprimakiak editagarria izaten jarraitzen du."],
        ["Zer egin PDFak eremurik ez badu?", "Zuk sor ditzakezu Sortu eremuak aukerarekin, edo gainean idatzi Editatu PDFa tresnarekin."],
        ["Geroago betetzen jarrai dezaket?", "Bai, berdintzen ez baduzu. Zure erantzunak fitxategi batean gorde eta berriro karga ditzakezu ere."],
      ],
    },
    'sacar-las-imagenes-de-un-pdf': {
      slug: 'pdf-bateko-irudiak-atera',
      title: "Nola atera PDF bateko irudiak jatorrizko kalitatean | DocuSmart",
      description:
        "Atera PDF bateko argazkiak, logotipoak eta grafikoak, bakoitza bere aldetik eta kalitaterik galdu gabe. Aukeratu nahi dituzunak eta deskargatu ZIP batean. Doan.",
      h1: "Nola atera PDF bateko irudiak",
      lead: "Katalogo bateko produktu baten argazkia, dokumentu baten logotipoa, txosten bateko plano bat: Atera irudiak tresnarekin PDFan dauden bezala ateratzen dituzu, pantaila-argazki lausorik gabe.",
      sections: [
        {
          h2: "Zertarako balio du",
          body: [
            "Pantaila-argazki batek bereizmena galtzen du eta inguruan dagoena ere hartzen du. Irudia ateratzeak PDFaren barruan jarri zen jatorrizko fitxategia ematen dizu, bere benetako tamainan, aurkezpen, webgune edo argitalpen batean erabiltzeko prest. Eta PDFak argazki asko baditu, denak batera ateratzen dituzu, banan-banan kapturatu beharrean.",
          ],
        },
        {
          h2: "Urratsez urrats",
          body: [
            "Ireki [Atera PDF bateko irudiak](/extraer-imagenes-pdf) eta sakatu PDF bat hautatzeko. Haren orrien aurrebista ikusiko duzu.",
            "Sakatu **Bilatu irudiak**. Dituen argazki eta grafiko guztiak agertzen dira, bakoitza datorren orriarekin, neurriekin, formatuarekin eta pisuarekin, irudian bezala.",
            "Sakatu nahi dituzunak aukeratzeko, edo erabili **Hautatu guztiak**. Deskargatu banan-banan beren botoiarekin edo aukeratutako guztiak batera ZIP batean.",
          ],
        },
        {
          h2: "Kalitatea eta apaingarriak",
          body: [
            { ul: [
              "**JPEG argazkiak**: jatorrizkoen berdin-berdinak ateratzen dira, dauden bezala kopiatuta.",
              "**Gainerakoak**: PNG gisa gordetzen dira, kalitaterik galtzen ez duen formatua.",
              "**Irudi txikiak**: 40 px baino txikiagoak diren ikonoak, buletak eta apaingarriak saltatzeko aukera markatuta dator, zerrenda bete ez dezaten. Desmarkatu ikono bat bilatzen ari bazara.",
            ] },
            "Irudiren batek nabigatzaileak bihurtu ezin duen formatu arraro bat erabiltzen badu (JPEG 2000, faxa edo JBIG2), DocuSmart-ek zenbat diren abisatzen dizu. Emaitzen gainean, ZIPean zenbat irudi gordeko diren ere esaten dizu.",
            { tip: "Ez da ezer agertzen? PDFa eskaneatutako dokumentu bat bada, orri bakoitza irudi handi bakar bat da: horretarako, erabili [PDFtik JPGra](/pdf-a-jpg)." },
          ],
        },
        {
          h2: "Argazkiak bakarrik ala orri osoa?",
          body: [
            "Atera irudiak tresnak barruan dagoena bakarrik ateratzen du, testurik gabe. Orri osoa irudi gisa nahi baduzu, bere diseinuarekin, erabili [PDFtik JPGra](/pdf-a-jpg). Eta atera dituzun argazkiek asko pisatzen badute, murriztu haien pisua [Konprimitu irudia](/comprimir-imagen) tresnarekin.",
          ],
        },
        {
          h2: "Zure PDFa ez da zure gailutik ateratzen",
          body: [
            "Dena zure nabigatzailearen barruan egiten da: PDFa ez da inongo zerbitzaritara igotzen. Errespetatu egile-eskubideak: erabili zureak diren edo erabiltzeko baimena duzun dokumentuetako irudiak.",
          ],
        },
      ],
      steps: [
        { name: "Aukeratu PDFa", text: "Ireki docusmart.online/eu/pdfko-irudiak-atera eta aukeratu fitxategia." },
        { name: "Bilatu irudiak", text: "Sakatu «Bilatu irudiak»." },
        { name: "Aukeratu nahi dituzunak", text: "Sakatu haiek edo erabili «Hautatu guztiak»." },
        { name: "Deskargatu", text: "Banan-banan edo denak batera ZIP batean." },
      ],
      faq: [
        ["Irudiek kalitatea galtzen dute?", "Ez. JPEG argazkiak jatorrizkoen berdin-berdinak ateratzen dira, eta gainerakoak PNG gisa gordetzen dira, kalitaterik galtzen ez duen formatuan."],
        ["Zergatik ez da ezer agertzen PDF eskaneatu batean?", "Eskaneatutako orri bakoitza irudi bakar bat delako. Horretarako, erabili PDFtik JPGra."],
        ["Zer alde dago PDFtik JPGra tresnarekin?", "PDFtik JPGra tresnak orri oso bakoitza irudi bihurtzen du; Atera irudiak tresnak barruan dauden argazkiak eta grafikoak bakarrik ateratzen ditu."],
      ],
    },
    'leer-un-codigo-qr': {
      slug: 'qr-kode-bat-irakurri',
      title: "Nola irakurri QR kode bat kamerarekin edo argazki batetik | DocuSmart",
      description:
        "Irakurri QR kode bat kamerarekin, edo argazki, pantaila-argazki edo PDF batetik. Ireki aurretik nora daraman erakusten dizu. Doan eta aplikaziorik gabe.",
      h1: "Nola irakurri QR kode bat",
      lead: "Kartel bateko QR bat, jatetxe bateko mahaian dagoena edo txat bidez bidali dizuten pantaila-argazki batekoa: hemen nabigatzailetik irakurtzen duzu, aplikaziorik instalatu gabe, eta zer duen ikusten duzu ezer ireki aurretik.",
      sections: [
        {
          h2: "Zertarako balio du",
          body: [
            "Mugikor guztiek ez dituzte QR kodeak kameratik irakurtzen, eta ordenagailu batek ia inoiz ez. Gainera, askotan kodea ez dago zure aurrean, argazki, pantaila-argazki edo PDF batean baizik. QR kodea irakurri tresnarekin horietako edozein kasutan irakurtzen duzu.",
          ],
        },
        {
          h2: "Urratsez urrats",
          body: [
            "Ireki [QR kodea irakurri](/leer-codigo-qr). **Kamera** aukerarekin, sakatu **Ireki kamera** eta zuzendu kodera; lehen aldian, nabigatzaileak hura erabiltzeko baimena eskatzen dizu. **Iruditik** aukerarekin, sakatu **Aukeratu irudia edo PDFa** eta hautatu argazkia, pantaila-argazkia edo dokumentua.",
            "Kodea bere kabuz irakurtzen da. Zer datu mota den ikusiko duzu (**URLa**, **Testua**, **Wi-Fi**, **Kontaktua**, **Posta**, **Telefonoa** eta beste batzuk) eta haren edukia, irudian bezala.",
            "Erabili dagokion botoia: **Ireki esteka**, **Kopiatu**, Wi-Fi sare baten **Kopiatu pasahitza** edo **Gorde kontaktua (.vcf)**. Beste bat irakurtzeko, sakatu **Irakurri beste QR bat**.",
            { tip: "QR bat duen pantaila-argazki bat itsatsi dezakezu ere (Ctrl+V), aurretik fitxategi gisa gorde gabe." },
          ],
        },
        {
          h2: "Esteka bat ireki aurretik",
          body: [
            "QR batek edozein orritara eraman zaitzake; horregatik, DocuSmart-ek ez du inoiz bere kabuz irekitzen. Lehenik **Esteka honek hona darama:** erakusten dizu, gunearen izenarekin, espero duzuna dela egiaztatzeko, eta ohartarazten dizu esteka zifratu gabe badago (http) edo domeinuak beste gune bat imita dezaketen beste alfabeto batzuetako letrak erabiltzen baditu.",
            { ul: [
              "Ez fidatu leku publikoetan beste batzuen gainean itsatsitako QR kodeez.",
              "Ez idatzi pasahitzik ez ordainketa-daturik QR baten bidez iritsi zaren orri batean, zuzena dela ziur ez bazaude.",
            ] },
          ],
        },
        {
          h2: "Wi-Fi, kontaktuak eta QR babestuak",
          body: [
            "**Wi-Fi** QR batekin sarearen izena ikusten duzu eta pasahitza kopia dezakezu; nabigatzaileak ezin du zure ordez konektatu, beraz, Wi-Fi ezarpenetan itsasten duzu. Kodea DocuSmart-ekin sortu bazen eta pasahitza badu, hura eskatzen dizu edukia erakusteko. Zure kodeak egiteko, erabili [Sortu eta irakurri QR kodeak](/crear-codigo-qr).",
          ],
        },
        {
          h2: "Irudia ez da zure gailutik ateratzen",
          body: [
            "Kodea zure nabigatzailearen barruan irakurtzen da: ez kamerako irudia ez zure argazkiak ez dira inongo zerbitzaritara bidaltzen. Irakurtzen dituzun QR kodeak historian geratzen dira, eta historia nabigatzaile honetan bakarrik gordetzen da.",
          ],
        },
      ],
      steps: [
        { name: "Ireki irakurgailua", text: "Ireki docusmart.online/eu/qr-kodea-irakurri." },
        { name: "Aukeratu jatorria", text: "Kamera kodera zuzentzeko, edo Iruditik argazki, pantaila-argazki edo PDF baterako." },
        { name: "Berrikusi edukia", text: "Begiratu datu mota eta, esteka bat bada, zer gunetara daraman." },
        { name: "Erabili", text: "Ireki esteka, kopiatu testua edo gorde kontaktua." },
      ],
      faq: [
        ["Aplikaziorik instalatu behar dut?", "Ez. Mugikorreko edo ordenagailuko nabigatzailean funtzionatzen du."],
        ["Argazki edo PDF batean dagoen QR bat irakur dezaket?", "Bai. Aukeratu Iruditik eta hautatu argazkia, pantaila-argazkia edo PDFa, edo itsatsi pantaila-argazkia Ctrl+V erabiliz."],
        ["Segurua da QR baten esteka irekitzea?", "Ireki aurretik, zer gunetara daraman erakusten dizugu. Ez fidatu datuak edo ordainketak eskatzen dizkizutenez."],
      ],
    },
    'abrir-un-archivo-rar-o-zip': {
      slug: 'rar-edo-zip-fitxategi-bat-ireki',
      title: "Nola ireki RAR, ZIP edo 7Z fitxategi bat programarik gabe | DocuSmart",
      description:
        "Deskonprimitu RAR, ZIP, 7Z, TAR edo GZ fitxategiak nabigatzailetik, baita pasahitzarekin ere. Aukeratu zer atera eta deskargatu. Doan eta ezer instalatu gabe.",
      h1: "Nola ireki RAR edo ZIP fitxategi bat",
      lead: "RAR edo ZIP bat bidali dizute, eta zure mugikorrak edo laneko ordenagailuak ez du irekitzen. Hemen nabigatzailean deskonprimitzen duzu, zer duen ikusten duzu eta behar duzuna bakarrik ateratzen duzu.",
      sections: [
        {
          h2: "Zertarako balio du",
          body: [
            "Fitxategi konprimituek dokumentu asko biltzen dituzte bakar batean, baina erabiltzeko ireki egin behar dira. Mugikor batean edo programak instalatu ezin dituzun ordenagailu batean, hori arazo bat izan ohi da, batez ere RAR eta 7Z fitxategiekin.",
          ],
        },
        {
          h2: "Urratsez urrats",
          body: [
            "Ireki [Deskonprimitu RAR, ZIP eta 7Z](/descomprimir-archivos) eta sakatu fitxategi konprimitu bat irekitzeko: ZIP, RAR, 7Z, TAR, GZ, ISO, CAB eta gehiago. Hainbat zatitan banatuta badago (.001, .002…), aukeratu denak batera.",
            "Barruan dituen fitxategien zerrenda ikusiko duzu, bakoitza bere pisuarekin, irudian bezala. Denak aukeratuta datoz: kendu marka nahi ez dituzunei, edo erabili **Denak** eta **Bat ere ez**.",
            "Sakatu **Atera fitxategiak** (edo **Atera aukeratutako 3**, denak nahi ez badituzu). Deskargatu fitxategi bakoitza bere botoiarekin edo denak batera ZIP batean, beren karpetekin. PDFak, irudiak eta testuak aurretik ikus ditzakezu begiaren ikonoarekin.",
          ],
        },
        {
          h2: "Pasahitza badu",
          body: [
            "Fitxategia babestuta badago, DocuSmart-ek **Fitxategi honek pasahitza du** mezuarekin abisatzen dizu, eta **Pasahitza** eskatzen dizu atera aurretik. Fitxategien izenak ere ezkutatzen dituzten 7Z fitxategietan, lehenik eskatzen dizu, zerrenda erakutsi ahal izateko.",
            { tip: "Pasahitza zuzena ez bada, esaten dizu eta berriro idatz dezakezu. Begiratu maiuskulak eta minuskulak: kontuan hartzen dira." },
          ],
        },
        {
          h2: "Zer formatu irekitzen ditu",
          body: [
            { ul: [
              "**ZIP**: ohikoena; Windowsek eta mugikorrek ere irekitzen dute.",
              "**RAR** (RAR5 barne) eta **7Z**: normalean WinRAR edo 7-Zip behar dutenak.",
              "**TAR**, **GZ**, **BZ2**, **XZ** eta **TAR.GZ**: ohikoak programen deskargetan eta segurtasun-kopietan.",
            ] },
            "Motorra 7-Zip da, mahaigaineko aplikazioak erabiltzen duen bera. Fitxategia oso handia bada, kontuan izan dena nabigatzailearen memorian prozesatzen dela. Alderantzizko bidea egiteko eta fitxategiak ZIP batean biltzeko, erabili [Konprimitu fitxategiak (ZIP eta 7Z)](/comprimir-archivos).",
          ],
        },
        {
          h2: "Zure fitxategiak ez dira zure gailutik ateratzen",
          body: [
            "Dena zure nabigatzailearen barruan deskonprimitzen da: fitxategia ez da inongo zerbitzaritara igotzen. Ireki nondik datorren badakizu bakarrik: fitxategi konprimitu batek programak izan ditzake, eta hori ez da aldatzen hemen irekitzeagatik.",
          ],
        },
      ],
      steps: [
        { name: "Aukeratu fitxategia", text: "Ireki docusmart.online/eu/fitxategiak-deskonprimitu eta aukeratu RAR, ZIP edo 7Z fitxategia." },
        { name: "Idatzi pasahitza", text: "Fitxategiak pasahitza badu bakarrik." },
        { name: "Aukeratu zer atera", text: "Utzi markatuta nahi dituzun fitxategiak." },
        { name: "Atera", text: "Sakatu «Atera fitxategiak» eta deskargatu." },
      ],
      faq: [
        ["Zer formatu ireki ditzaket?", "RAR (RAR5 barne), ZIP, 7Z, TAR, GZ, BZ2, XZ eta TAR.GZ, besteak beste."],
        ["Pasahitza duten fitxategiekin funtzionatzen du?", "Bai, pasahitza ezagutzen baduzu."],
        ["RAR bat sor dezaket?", "Ez: RAR formatua jabeduna da. Berri bat sortzeko, erabili ZIP edo 7Z Konprimitu fitxategiak tresnan."],
      ],
    },
  },
  alts: {
    'reducir-el-peso-de-una-foto': [
      "Konprimitu irudia, zerrendan bi argazki dituela, Gomendatua maila, Jatorrizkoaren berdina formatua, 200 KB-ko gehienezko tamaina hautatuta eta «Konprimitu 2 irudi» botoia.",
    ],
    'recortar-una-foto': [
      "Moztu irudia, 1:1 proportzioa hautatuta, koadro karratua dokumentu baten argazkiaren gainean, 1200 × 1200 px-ko emaitza, Berrezarri botoia eta «Moztu irudia» botoia.",
    ],
    'convertir-un-word-a-pdf': [
      "Wordetik PDFra: aurrerapen-txostena lehen eta ondoren, bere izenburuarekin, buletekin, goiburu urdineko taula batekin eta orri-oineko orri-zenbakiarekin, orri bateko PDF bihurtuta.",
    ],
    'convertir-un-excel-a-pdf': [
      "Exceletik PDFra: aurrekontu bat Produktua, Kopurua, Unitateko prezioa eta Guztira zutabeekin, orri bateko PDF batean taula bihurtuta, zenbakiak eskuinean lerrokatuta.",
    ],
    'llenar-un-formulario-pdf': [
      "Bete PDF inprimakia: orria eremuak markatuta dituela eta, ondoan, izena, NAN zenbakia eta hiria dagoeneko beteta, posta elektronikoa falta dela dioen oharra, berdintzeko aukera eta «Bete inprimakia» botoia.",
    ],
    'sacar-las-imagenes-de-un-pdf': [
      "Atera irudiak, 1. orrian aurkitutako argazkiarekin, 1200×1600 JPG formatuan, deskargatzeko hautatuta.",
    ],
    'leer-un-codigo-qr': [
      "QR kodea iruditik irakurri: irakurritako kodea URL bat da, https://docusmart.online, «Esteka honek hona darama: docusmart.online» oharrarekin eta Ireki esteka eta Kopiatu botoiekin.",
    ],
    'abrir-un-archivo-rar-o-zip': [
      "Deskonprimitu RAR, ZIP eta 7Z, documentos.zip irekita: 5 fitxategietatik 5 hautatuta, haien artean argazki-karpeta bat eta bi PDF, Denak eta Bat ere ez botoiak, eta «Atera fitxategiak» botoia.",
    ],
  },
}
