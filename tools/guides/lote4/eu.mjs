// Guías del lote 4 en euskera (W-101) y textos alternativos de sus capturas.
export default {
  guides: {
    'sacar-el-audio-de-un-video': {
      slug: 'bideo-baten-audioa-atera',
      title: "Nola atera bideo baten audioa eta MP3n gorde, doan | DocuSmart",
      description:
        "Atera MP4, MOV edo WebM bideo baten musika edo ahotsa eta gorde MP3, M4A, WAV edo OGG formatuan. Doan, ezer instalatu gabe eta bideoa zerbitzarira igo gabe.",
      h1: "Nola atera bideo baten audioa MP3n",
      lead: "Bideo bateko abesti bat, klase baten grabazioa edo bideoan geratu zen ahots-ohar bat: Bideoa MP3ra tresnarekin soinuarekin bakarrik geratzen zara, behar duzun formatuan.",
      sections: [
        {
          h2: "Zertarako balio du",
          body: [
            "Audio-fitxategi batek bideoak baino askoz gutxiago pisatzen du, eta pantaila itzalita entzun daiteke. Klase edo bilera baten grabazioa gordetzeko, bideoan bakarrik duzun abesti bat zure erreproduzigailura pasatzeko edo esandakoa WhatsApp bidez fitxategi erraldoirik bidali gabe helarazteko balio du.",
          ],
        },
        {
          h2: "Urratsez urrats",
          body: [
            "Ireki [Bideoa MP3ra: atera audioa](/video-a-mp3) eta aukeratu bideoa: MP4, MOV, WebM eta ohiko beste formatu batzuk. Izena, pisua, iraupena eta pixeletako tamaina ikusiko dituzu, eta erreproduzitu dezakezu zuzena dela egiaztatzeko.",
            "Aukeratu **Formatua** eta **Kalitatea**, irudian bezala, eta sakatu **Audioa atera**. Barra batek aurrerapena erakusten du; bideo luzeek pixka bat gehiago behar dute.",
            "Amaitzean **Prest** agertzen da, gorde aurretik entzuteko erreproduzigailu batekin. Aldatu izena nahi baduzu eta sakatu **Deskargatu**, **Partekatu**, **Google Drive** edo **Dropbox**.",
          ],
        },
        {
          h2: "Zein formatu aukeratu",
          body: [
            { ul: [
              "**MP3**: bateragarriena; edozein mugikor, ordenagailu, auto edo bozgorailutan irekitzen da.",
              "**M4A**: iPhone eta Mac gailuena; MP3 baino pixka bat hobeto entzuten da pisu berarekin.",
              "**WAV**: ez da konprimitzen. Askoz gehiago pisatzen du, baina ez du kalitaterik galtzen; erabili audioa beste programa batean editatu behar baduzu.",
              "**OGG**: irekia eta arina, webgunetarako eta erreproduzigailu batzuetarako.",
            ] },
            "MP3, M4A eta OGG formatuetan kalitatea aukera dezakezu: **Normala** (arinagoa, ahotserako nahikoa) edo **Altua** (musikarako).",
            { tip: "Hainbat bideo badituzu, aukeratu denak batera: bata bestearen atzetik prozesatzen dira aukera berekin, eta amaieran denak ZIP batean deskargatzen dituzu." },
          ],
        },
        {
          h2: "Zati bat edo testua bakarrik behar baduzu",
          body: [
            "Zati batekin geratzeko (bideo luze bateko abesti bat, elkarrizketa bateko erantzun bat), moztu lehenik bideoa [Audioa edo bideoa moztu](/recortar-audio-video) tresnarekin eta atera ondoren audioa. Eta esandakoa idatziz nahi baduzu, [Audioa testura (transkripzioa)](/audio-a-texto) tresnak zuzenean bideotik transkribatzen du.",
          ],
        },
        {
          h2: "Zure bideoa ez da zure gailutik ateratzen",
          body: [
            "Dena zure nabigatzailean egiten da: bideoa ez da inongo zerbitzaritara igotzen, beraz, ez dago eguneko fitxategi-mugarik ezta itxaron-ilararik ere. Errespetatu egile-eskubideak: atera audioa zureak diren edo erabiltzeko baimena duzun bideoetatik bakarrik.",
          ],
        },
      ],
      steps: [
        { name: "Ireki Bideoa MP3ra", text: "Ireki docusmart.online/eu/bideoa-mp3ra eta aukeratu bideoa." },
        { name: "Aukeratu formatua eta kalitatea", text: "MP3 edozein gailutarako, WAV editatu behar baduzu." },
        { name: "Atera audioa", text: "Sakatu «Audioa atera» eta entzun erreproduzigailuan." },
        { name: "Deskargatu", text: "Deskargatu edo bidali Drive, Dropbox edo WhatsAppera." },
      ],
      faq: [
        ["Kalitatea galtzen da?", "MP3, M4A eta OGG formatuetan audioa konprimitzen da, baina kalitate Altuarekin aldea ia ez da nabaritzen. WAV formatuan ez da ezer galtzen."],
        ["Mugikorreko bideoekin balio du?", "Bai: MP4 eta MOV formatuek, Androidek eta iPhonek grabatzen dituztenek, zuzenean funtzionatzen dute."],
        ["YouTubeko bideo baten audioa atera dezaket?", "Tresnak zure gailuan dagoeneko dituzun fitxategiekin lan egiten du; ez du internetetik bideorik deskargatzen."],
      ],
    },
    'comprimir-un-video-para-whatsapp': {
      slug: 'bideo-bat-whatsapperako-konprimitu',
      title: "Nola konprimitu bideo bat WhatsApp edo postarako, doan | DocuSmart",
      description:
        "Murriztu bideo baten pisua WhatsAppen (64 MB), postan (25 MB) edo Discorden (20 MB) sar dadin, edo aukeratu konpresio-maila. Doan eta bideoa igo gabe.",
      h1: "Nola konprimitu bideo bat WhatsApperako",
      lead: "Mugikorreko bideoek asko pisatzen dute, eta WhatsAppek, postak edo Discordek muga bat dute. Bideoa konprimitu tresnak muga horren azpitik uzten ditu, bideoa galdu gabe.",
      sections: [
        {
          h2: "Zergatik pisatzen du hainbeste bideo batek",
          body: [
            "Mugikorrean bereizmen handian grabatutako minutu batek 100 MB gaindi ditzake. Pisua iraupenaren, irudiaren tamainaren (1080p, 4K) eta segundo bakoitzak gordetzen duen informazio kopuruaren araberakoa da. Konprimitzeak azken bi horiek behar adina bakarrik jaisten ditu, bideoa mugikorreko pantailan ondo ikusten jarrai dadin.",
          ],
        },
        {
          h2: "Urratsez urrats: tamaina jakin batera konprimitu",
          body: [
            "Ireki [Bideoa konprimitu](/comprimir-video) eta aukeratu bideoa. **Gehienezko tamaina** atalean aukeratu **WhatsApp (64 MB)**, **Posta (25 MB)**, **Discord (20 MB)** edo **Beste bat**, behar dituzun MBak idazteko, irudian bezala. DocuSmart-ek kalitatea eta irudiaren tamaina iraupenaren arabera kalkulatzen ditu, eta emaitza pasatzen bada, berriro saiatzen da.",
            "Sakatu **Bideoa konprimitu**. Amaitzean, zenbat pisatzen zuen eta orain zenbat pisatzen duen ikusiko duzu, aurreztutako ehunekoarekin, eta erreproduzigailu bat, deskargatu aurretik nola geratu den berrikusteko.",
          ],
        },
        {
          h2: "Kalitatearen arabera konprimitu",
          body: [
            "Muga zehatzik ez baduzu, utzi **Kalitatearen arabera** eta aukeratu maila:",
            { ul: [
              "**Arina**: jatorrizkoaren ia berdina, pisu txikiagoarekin.",
              "**Gomendatua**: oreka ona WhatsApp, posta elektroniko edo sare sozialetarako.",
              "**Indartsua**: ahalik eta pisurik txikiena; kalitatea nabarmen jaisten da.",
            ] },
            "**Gehienezko tamaina** atalean irudia 1080p, 720p edo 480p-ra ere jaits dezakezu. 720p-ko bideo bat ondo ikusten da edozein mugikorretan eta 4K-ko batek baino askoz gutxiago pisatzen du.",
            { tip: "Bideoa dagoeneko ondo konprimituta bazegoen eta gehiago murriztu ezin bada, DocuSmart-ek jatorrizkoa uzten dizu, okerragoa eta pisu berekoa den bat eman beharrean." },
          ],
        },
        {
          h2: "Oraindik asko pisatzen badu",
          body: [
            "Pisua jaisteko modurik seguruena bideoa laburtzea da: [Audioa edo bideoa moztu](/recortar-audio-video) tresnarekin garrantzitsua den zatiarekin bakarrik geratzen zara. Eta jasotzen duenak ezin badu ireki, [Bihurtu bideoa MP4 edo WebM formatura](/convertir-video) tresnak MP4ra pasatzen du, edozein mugikor, ordenagailu edo sare sozialetan erreproduzitzen dena.",
          ],
        },
        {
          h2: "Zure bideoak igo gabe",
          body: [
            "Konpresioa zure nabigatzailean egiten da: zure bideoak ez dira inongo zerbitzaritara igotzen. Hainbat batera aukera ditzakezu, eta bata bestearen atzetik konprimitzen dira aukera berekin.",
          ],
        },
      ],
      steps: [
        { name: "Ireki Bideoa konprimitu", text: "Ireki docusmart.online/eu/bideoa-konprimitu eta aukeratu bideoa." },
        { name: "Aukeratu muga", text: "WhatsApp (64 MB), posta (25 MB), Discord (20 MB) edo beste tamaina bat." },
        { name: "Konprimitu", text: "Sakatu «Bideoa konprimitu» eta ikusi zenbat aurreztu den." },
        { name: "Berrikusi eta deskargatu", text: "Erreproduzitu eta deskargatu edo partekatu." },
      ],
      faq: [
        ["Zenbat pisa dezake bideo batek WhatsAppen?", 'Bideo arrunt gisa, gehienez 100 MB konexio onarekin eta 64 MB motelarekin; dokumentu gisa, gehienez 2 GB. Aukerak 64 MB erabiltzen ditu, bi kasuetan balio dezan.'],
        ["Bideoa okerrago ikusten da?", "Zenbat murriztu behar den araberakoa da. Arina edo Gomendatua aukerarekin mugikorrean ia ez da nabaritzen; Indartsuarekin, bai."],
        ["Zer egin bideo oso luze bat 64 MBtan sartzen ez bada?", "Moztu edo zatitu Audioa edo bideoa moztu tresnarekin; iraupen laburragoa, orduan eta kalitate hobea pisu berarekin."],
      ],
    },
    'recortar-un-video-o-un-audio': {
      slug: 'bideo-edo-audio-bat-moztu',
      title: "Nola moztu bideo edo audio bat sarean, doan | DocuSmart",
      description:
        "Geratu bideo edo audio baten behar duzun zatiarekin bakarrik: markatu hasiera eta amaiera erreproduzitu bitartean eta deskargatu. Doan eta fitxategia igo gabe.",
      h1: "Nola moztu bideo edo audio bat",
      lead: "Grabazio baten hasiera kentzeko, abesti baten zati bat ateratzeko edo elkarrizketa bateko erantzun garrantzitsua bakarrik uzteko: Audioa edo bideoa moztu tresnarekin tartea aukeratu eta kito.",
      sections: [
        {
          h2: "Urratsez urrats",
          body: [
            "Ireki [Audioa edo bideoa moztu](/recortar-audio-video) eta aukeratu fitxategia: bideo bat (MP4, MOV, WebM) edo audio bat (MP3, M4A, WAV, OGG, WhatsAppeko ahots-oharrak ere bai). Izena, pisua eta iraupena ikusiko dituzu, erreproduzigailu bat eta **Hasiera** eta **Amaiera** eremuak, amaiera iraupen osoan jarrita.",
            "Idatzi nahi duzun tartea non hasten den eta non amaitzen den, irudian bezala: **0:02** hasieran eta **0:06** amaieran. Azpian **Mozketaren iraupena** ikusiko duzu.",
            "Sakatu **Moztu**, erreproduzitu emaitza egiaztatzeko eta deskargatu.",
          ],
        },
        {
          h2: "Puntu zehatza markatu",
          body: [
            "Interesatzen zaizun zatia zein segundotan hasten den ez badakizu, erreproduzitu fitxategia eta pausatu hantxe bertan: **Hasiera hemen markatu** botoiak une hori Hasiera eremuan kopiatzen du. Egin gauza bera **Amaiera hemen markatu** botoiarekin.",
            "Denbora eskuz ere idatz dezakezu: **1:23** minutu bat eta 23 segundo dira, eta **1:23.5** idatziz gero segundo erdi gehitzen da. Amaiera hasieraren aurretik geratzen bada edo iraupena gainditzen badu, tresnak moztu aurretik ohartarazten zaitu.",
            { tip: "Mozketa zehatza da: hasiera-puntuaren aurretik ez da ezer ezkutuan geratzen, gertueneko gako-fotograman mozten duten programa batzuekin gertatzen den bezala." },
          ],
        },
        {
          h2: "Zer egin moztutakoarekin",
          body: [
            { ul: [
              "WhatsApp edo posta bidez bidali behar baduzu eta oraindik asko pisatzen badu, pasa ezazu [Bideoa konprimitu](/comprimir-video) tresnatik.",
              "Soinua bakarrik interesatzen bazaizu (abesti bat, esaldi bat), [Bideoa MP3ra: atera audioa](/video-a-mp3) tresnak audio gisa gordetzen du.",
              "Bideo beretik hainbat zati ateratzeko, moztu bat, deskargatu eta aldatu berriro denborak hurrengorako: jatorrizko fitxategiak kargatuta jarraitzen du.",
            ] },
          ],
        },
        {
          h2: "Pribatua eta ur-markarik gabe",
          body: [
            "Mozketa zure nabigatzailean egiten da: fitxategia ez da inongo zerbitzaritara igotzen, eta emaitza ur-markarik eta iraupen-mugarik gabe ateratzen da. Mugikorrean eta ordenagailuan funtzionatzen du, eta ez duzu konturik sortu edo bideo-edizioko aplikaziorik instalatu behar segundo batzuk kentzea bezain gauza erraz baterako.",
          ],
        },
      ],
      steps: [
        { name: "Ireki Audioa edo bideoa moztu", text: "Ireki docusmart.online/eu/bideoa-moztu eta aukeratu fitxategia." },
        { name: "Markatu tartea", text: "Idatzi hasiera eta amaiera, edo markatu erreproduzitu bitartean." },
        { name: "Moztu", text: "Sakatu «Moztu» eta entzun edo ikusi emaitza." },
        { name: "Deskargatu", text: "Deskargatu edo partekatu." },
      ],
      faq: [
        ["WhatsAppeko audioetarako balio du?", "Bai. WhatsAppeko ahots-oharrak (OGG edo OPUS) eta MP3 edo M4A audioak bideo bat bezala mozten dira."],
        ["Bideoak kalitatea galtzen du?", "Moztutako tarteak jatorrizkoaren irudia eta soinua gordetzen ditu."],
        ["Hainbat zati elkar ditzaket?", "Bai, Bideoak elkartu tresnarekin, aplikazioaren Audioa eta bideoa atal berean."],
      ],
    },
    'quitar-el-fondo-de-una-foto': {
      slug: 'argazki-baten-atzeko-planoa-kendu',
      title: "Nola kendu argazki baten atzeko planoa AArekin, doan eta igo gabe | DocuSmart",
      description:
        "Kendu produktu, pertsona edo maskota baten argazkiaren atzeko planoa eta utzi gardena, zuria, koloretakoa edo lausotua. AArekin zure nabigatzailean, doan.",
      h1: "Nola kendu argazki baten atzeko planoa",
      lead: "Saldu nahi duzun produktu baten argazkirako, profileko argazkirako edo muntaketa baterako: Kendu atzeko planoa tresnak pertsona edo objektua atzeko planotik bereizten du adimen artifizialarekin, irudia igo gabe.",
      sections: [
        {
          h2: "Urratsez urrats",
          body: [
            "Ireki [Kendu irudi baten atzeko planoa](/quitar-fondo) eta aukeratu argazkia (JPG, PNG, WebP edo iPhoneko HEIC). Hobeto funtzionatzen du subjektu argi batekin: pertsona bat, produktu bat edo animalia bat.",
            "Aukeratu nahi duzun **Atzeko planoa** eta sakatu **Kendu atzeko planoa**. Lehen aldian AA eredua docusmart.online webgunetik deskargatzen da eta zure nabigatzailean gordeta geratzen da; beraz, hurrengo argazkiak askoz azkarrago ateratzen dira.",
            "Argazkia lehen eta ondoren ikusiko duzu, irudian bezala: katilua bakarrik geratzen da, eta horma eta mahaia desagertu egiten dira. Gustatzen bazaizu, deskargatu: emaitza PNGn gordetzen da, gardentasuna mantentzen duen formatuan. Hainbat argazki batera aukera ditzakezu, eta bata bestearen atzetik prozesatzen dira atzeko plano berarekin.",
          ],
        },
        {
          h2: "Zein atzeko plano jarri",
          body: [
            { ul: [
              "**Gardena**: moztutako irudia diseinu batean, aurkezpen batean edo beste irudi baten gainean erabiltzeko.",
              "**Zuria**: online dendek eta katalogoek produktuen argazkietarako eskatzen dutena.",
              "**Kolorea**: edozein kolore aukeratzen duzu, adibidez zure markarena.",
              "**Lausotua**: jatorrizko atzeko planoa uzten du, baina lauso, mugikorraren erretratu modua bezala.",
              "**Irudia**: pertsona edo objektua aukeratzen duzun beste argazki baten gainean jartzen duzu.",
            ] },
          ],
        },
        {
          h2: "AAk ondo egin ez duena zuzendu",
          body: [
            "Atzeko planoaren zati bat geratu bada edo gehiegi moztu bada (ile-xerlo bat, zapata baten punta), sakatu **Ukitu pintzelarekin**. **Ezabatu** aukerarekin soberan dagoena kentzen duzu, eta **Berreskuratu** aukerarekin moztutakoa itzultzen duzu; pintzelaren tamaina alda dezakezu eta trazu bakoitza desegin.",
            { tip: "Argi ona, subjektu osoa eta kontrastea duen atzeko planoa (horma leun bat, mahai bat) duten argazkiek ertzik garbienak ematen dituzte." },
          ],
        },
        {
          h2: "Denda edo sare sozial baterako",
          body: [
            "Dendek neurri zehatz bat eskatu ohi dute, adibidez 1000 × 1000 pixel: doitu [Aldatu irudiaren tamaina](/redimensionar-imagen) tresnarekin. Eta PNGak igotzeko gehiegi pisatzen badu, [Konprimitu irudia](/comprimir-imagen) tresnak arintzen du gardentasuna galdu gabe.",
          ],
        },
        {
          h2: "Zure argazkiak ez dira igotzen",
          body: [
            "Beste zerbitzu batzuetan ez bezala, hemen AA zure nabigatzailean exekutatzen da: zure argazkiak ez dira inoiz zure gailutik ateratzen, eta ez dago argazki-mugarik ezta bereizmen txikiko emaitzarik ere.",
          ],
        },
      ],
      steps: [
        { name: "Ireki Kendu atzeko planoa", text: "Ireki docusmart.online/eu/atzeko-planoa-kendu eta aukeratu argazkia." },
        { name: "Aukeratu atzeko planoa", text: "Gardena, zuria, koloretakoa, lausotua edo irudi bat." },
        { name: "Kendu atzeko planoa", text: "Sakatu «Kendu atzeko planoa» eta ukitu pintzelarekin behar bada." },
        { name: "Deskargatu PNGa", text: "Deskargatu argazkia, erabiltzeko prest." },
      ],
      faq: [
        ["Doan eta mugarik gabea da?", "Bai. AA zure gailuan exekutatzen denez, ez da argazki bakoitzeko ordaindu behar ezta ilara batean itxaron ere."],
        ["Zergatik behar du denbora gehiago lehen aldian?", "AA eredua deskargatzen delako. Nabigatzailean gordeta geratzen da eta ez da berriro deskargatzen."],
        ["Argazkian hainbat pertsona badaude funtzionatzen du?", "Bai, lehen planoan dauden guztiak bereizten ditu. Atzeko planoko zerbait sartzen bada, pintzelarekin ezabatzen duzu."],
      ],
    },
    'pasar-un-audio-a-texto': {
      slug: 'audio-bat-testura-pasatu',
      title: "Nola pasatu audio edo ahots-ohar bat testura, doan | DocuSmart",
      description:
        "Transkribatu ahots-oharrak, elkarrizketak, klaseak edo bideoak testura, Wordera edo SRT azpitituluetara, 12 hizkuntzatan, AArekin eta audioa igo gabe. Doan.",
      h1: "Nola pasatu audio bat testura",
      lead: "Entzun ezin duzun ahots-ohar luze bat, transkribatu behar den elkarrizketa bat edo grabatutako klase bat: Audioa testura tresnak zuretzat idazten du, audioa zure gailutik atera gabe.",
      sections: [
        {
          h2: "Urratsez urrats",
          body: [
            "Ireki [Audioa testura (transkripzioa)](/audio-a-texto) eta aukeratu audio bat edo bideo bat: MP3, M4A, WAV, OGG (WhatsAppeko ahots-oharrak bezala), MP4, MOV edo WebM. **Mikrofonoarekin grabatu** ere saka dezakezu diktatzeko.",
            "Utzi **Audioaren hizkuntza** atalean **Automatikoki hauteman**, edo aukeratu hizkuntza badakizu (euskara, gaztelania, ingelesa, frantsesa eta beste 8), eta sakatu **Transkribatu**. Lehen aldian ahots-ezagutzako eredua deskargatzen da eta zure nabigatzailean gordeta geratzen da hurrengo aldietarako.",
            "Transkribatzen duen bitartean ehunekoa ikusiko duzu; audio luzeek minutu batzuk behar ditzakete, beraz, utzi fitxa irekita. Amaitzean testua koadro batean agertzen da, irudian bezala, hauteman den hizkuntzarekin.",
          ],
        },
        {
          h2: "Zuzendu eta deskargatu",
          body: [
            "Testua koadroan bertan zuzen daiteke kopiatu edo deskargatu aurretik. Izen propioek eta markek huts egiten dute gehien: irudian, gaztelaniazko ahots-ohar batean, «DocuSmart» «Docu Esmart» gisa atera zen. Ondoren aukeratu nola gorde:",
            { ul: [
              "**Kopiatu** edo deskargatu **.txt** formatuan, nahi duzun lekuan itsasteko.",
              "**Word**, dokumentu gisa editatzen jarraitzeko.",
              "**.srt** eta **.vtt**, denborak dituzten azpitituluak YouTuberako, erreproduzigailu baterako edo bideo-editore baterako.",
            ] },
            { tip: "Azpitituluek ezagututako testua erabiltzen dute bere denborekin; koadroan egiten dituzun zuzenketak .txt eta Word fitxategietan sartzen dira." },
          ],
        },
        {
          h2: "Bilerak eta elkarrizketak: nor ari den hizketan",
          body: [
            "Markatu **Nor ari den hizketan bereizi** eta testua pertsonaka bereizten da (1. hiztuna, 2. hiztuna…). Amaitzean bakoitzari izena jar diezaiokezu, eta azpitituluek ere jasotzen dute. Lehen aldian 13 MB inguru gehiago deskargatzen dira ahotsak ezagutzeko; hobeto funtzionatzen du ahots argiekin eta atzeko musikarik gabe.",
            "**Ingelesera itzuli** aukerarekin, transkripzioa zuzenean ingelesez ateratzen da, audioaren hizkuntza edozein dela ere.",
          ],
        },
        {
          h2: "Audio luzeak",
          body: [
            "Gehienez 2 orduko audioak transkriba daitezke. Zureak gehiago irauten badu, edo zati bat bakarrik interesatzen bazaizu, moztu lehenik [Audioa edo bideoa moztu](/recortar-audio-video) tresnarekin. Fitxategia oso bideo astuna bada, [Bideoa MP3ra: atera audioa](/video-a-mp3) tresnak audioa ateratzen du eta transkripzioa azkarrago hasten da.",
          ],
        },
        {
          h2: "Audioa ez da inoiz zure gailutik ateratzen",
          body: [
            "Transkripzioa AArekin egiten da zure nabigatzailearen barruan: ez audioa ez testua ez dira inongo zerbitzaritara bidaltzen. Horregatik balio du internetera igo behar ez liratekeen elkarrizketa, kontsulta edo bileretarako.",
          ],
        },
      ],
      steps: [
        { name: "Ireki Audioa testura", text: "Ireki docusmart.online/eu/audioa-testura eta aukeratu audioa edo bideoa." },
        { name: "Aukeratu hizkuntza", text: "Utzi automatikoan edo aukeratu audioaren hizkuntza." },
        { name: "Transkribatu", text: "Sakatu «Transkribatu» eta itxaron amaitu arte." },
        { name: "Zuzendu eta deskargatu", text: "Egokitu testua eta deskargatu .txt, Word edo azpititulu gisa." },
      ],
      faq: [
        ["WhatsAppeko ahots-oharrekin balio du?", "Bai. Gorde edo partekatu ahots-oharra fitxategi gisa eta aukeratu tresnan."],
        ["Zein zehatza da transkripzioa?", "Audio onarekin hitz gehien-gehienak asmatzen ditu. Zaratak, musikak edo hainbat pertsona aldi berean hitz egiteak zehaztasuna jaisten dute; horregatik zuzen dezakezu testua."],
        ["Internet behar dut?", "Lehen aldian bakarrik, eredua deskargatzeko. Ondoren konexiorik gabe geratuta ere funtzionatzen du."],
      ],
    },
    'convertir-un-powerpoint-a-pdf': {
      slug: 'powerpoint-bat-pdfra-bihurtu',
      title: "Nola bihurtu PowerPoint bat PDFra Office izan gabe, doan | DocuSmart",
      description:
        "Pasatu zure .pptx aurkezpena PDFra bidaltzeko, inprimatzeko edo plataforma batera igotzeko, PowerPoint instalatuta izan gabe. Doan eta fitxategia igo gabe.",
      h1: "Nola bihurtu PowerPoint bat PDFra",
      lead: "PDF bat berdin ikusten da edozein gailutan, eta inork ez dio diseinua nahi gabe mugitzen. PowerPoint PDFra tresnarekin zure aurkezpena segundo gutxitan bihurtzen duzu, Office instalatu gabe.",
      sections: [
        {
          h2: "Zergatik bidali aurkezpena PDFn",
          body: [
            "Unibertsitate, enpresa eta deialdien plataforma askok PDF bakarrik onartzen dute. Gainera, PDFa edozein mugikorretan irekitzen da PowerPointik gabe, ez ditu letra-tipoak ezta elementuen ordena aldatzen, eta jatorrizko aurkezpenak baino gutxiago pisatu ohi du. Erosoagoa da inprimatzeko ere, edo irakasleak edo bezeroak berrikusi eta iruzkinak gehi ditzan diseinua hondatu gabe.",
          ],
        },
        {
          h2: "Urratsez urrats",
          body: [
            "Ireki [PowerPoint PDFra](/powerpoint-a-pdf) eta aukeratu zure **.pptx** aurkezpena. Sakatu bihurtzeko botoia.",
            "Emaitza jatorrizkoaren ondoan ikusiko duzu, irudian bezala, PDFak zenbat orri dituen (bat diapositiba bakoitzeko) eta zenbat pisatzen duen adierazita. Pasatu orriak geziekin berrikusteko.",
            "Aldatu izena nahi baduzu eta sakatu **Deskargatu**, edo bidali zuzenean **Partekatu**, **Google Drive** edo **Dropbox** erabiliz.",
          ],
        },
        {
          h2: "Zer gordetzen da",
          body: [
            "Diapositiba bakoitzeko testua, irudiak, formak eta taulak gordetzen dira. PDF batean ez dago animaziorik ezta trantsiziorik ere, eta PowerPointeko grafikoak oraindik ez dira sartzen: diapositibaren batek grafikoren bat badu, kanpoan zenbat elementu geratu diren esaten duen abisu bat ikusiko duzu.",
            { tip: "Testuak Carlito erabiltzen du, Calibri letra-tipoaren neurri berak dituena; horrela, lerroak ez dira mugitzen. Letra-tipo berezi bat erabili baduzu, berrikusi diapositiba hori PDFa bidali aurretik." },
            "Zure fitxategia **.ppt** bada (PowerPointen bertsio zahar batekoa), ireki eta gorde .pptx gisa bihurtu aurretik.",
          ],
        },
        {
          h2: "Bihurtu ondoren",
          body: [
            "PDFak postarako edo plataformarako gehiegi pisatzen badu, murriztu [Konprimitu PDFa](/comprimir-pdf) tresnarekin. Eta PDF bat bidali badizute eta aurkezpen bihurtu behar baduzu, [PDF PowerPointera](/pdf-a-powerpoint) tresnak orri bakoitza diapositiba gisa jartzen du.",
          ],
        },
        {
          h2: "Zure aurkezpena igo gabe",
          body: [
            "Bihurketa zure nabigatzailean egiten da: zure aurkezpena ez da inongo zerbitzaritara igotzen. Oraindik inorekin partekatu nahi ez dituzun proposamen, txosten edo lanetarako balio du, eta berdin funtzionatzen du mugikorrean, tabletan edo programarik instalatu ezin duzun laneko ordenagailuan.",
          ],
        },
      ],
      steps: [
        { name: "Ireki PowerPoint PDFra", text: "Ireki docusmart.online/eu/powerpoint-pdfra eta aukeratu .pptx fitxategia." },
        { name: "Bihurtu", text: "Sakatu «Bihurtu» eta itxaron segundo batzuk." },
        { name: "Berrikusi orriak", text: "Pasatu orriak, dena bere lekuan geratu dela ikusteko." },
        { name: "Deskargatu", text: "Deskargatu PDFa edo bidali Drive edo Dropboxera." },
      ],
      faq: [
        ["PowerPoint izan behar dut?", "Ez. Bihurketa DocuSmart-ek egiten du zure nabigatzailean, mugikorrean edo ordenagailuan."],
        ["Hizlariaren oharrak ikusten dira?", "Ez. PDFak diapositibak bakarrik ditu, bat orri bakoitzeko."],
        ["Google Slides edo Keynote aurkezpenekin balio du?", "Bai, aurretik .pptx gisa esportatzen badituzu (Google Slidesen: Fitxategia › Deskargatu › Microsoft PowerPoint)."],
      ],
    },
    'abrir-un-csv-en-excel': {
      slug: 'csv-bat-excelen-ireki',
      title: "Nola pasatu CSV bat Excelera datuak hondatu gabe | DocuSmart",
      description:
        "Bihurtu CSV bat Excelera (.xlsx), datu bakoitza bere zutabean, azentuak eta posta-kode eta kodeen ezkerreko zeroak galdu gabe. Doan eta fitxategia igo gabe.",
      h1: "Nola pasatu CSV bat Excelera",
      lead: "CSV bat klik bikoitzarekin ireki eta dena zutabe bakar batean geratzen da, azentuak eta ñ letra ikur arraro gisa ateratzen dira eta posta-kodeei hasierako zeroa ezabatzen zaie. CSV Excelera tresnak hori saihesten du.",
      sections: [
        {
          h2: "Zer da CSV bat eta zergatik ikusten den gaizki",
          body: [
            "CSV bat testu gisa gordetako taula da: errenkada bakoitza lerro bat da, eta zutabeak komaz, puntu eta komaz edo tabulazioz bereizten dira. Bankuek, salmenta-plataformek, inprimakiek eta ia edozein sistemak esportatzen dute. Arazoa da Excelek bereizlea eta kodeketa gailuaren konfigurazioaren arabera asmatzen dituela, eta askotan huts egiten duela.",
          ],
        },
        {
          h2: "Urratsez urrats",
          body: [
            "Ireki [CSV Excelera](/csv-a-excel) eta aukeratu .csv fitxategia. Bereizlea (koma, puntu eta koma edo tabulazioa) berez hautematen da, kodeketa bezala; beraz, azentuak eta ñ letra ondo geratzen dira.",
            "Sakatu bihurtzeko botoia. Orriaren ikuspegi bat ikusiko duzu, irudian bezala, eta zenbat errenkada eta zenbaki aurkitu dituen laburpen bat.",
            "Deskargatu **.xlsx** fitxategia eta ireki Excelen, Google Sheetsen edo LibreOfficen: datu bakoitza bere zutabean geratzen da.",
          ],
        },
        {
          h2: "Posta-kodeak, telefonoak eta kodeak",
          body: [
            "Ezkerreko zeroak dituzten datuak testu gisa gordetzen dira: **00125** kodeak 00125 izaten jarraitzen du, ez 125, eta nortasun-agiriaren zenbaki edo telefono luze bat ez da notazio zientifiko bihurtzen. Kopuruak eta prezioak, aldiz, zenbaki gisa geratzen dira, batu ahal izan ditzazun.",
            { tip: "Aurrebista gutxi gorabeherakoa da. Fitxategia Excelen irekitzean, egiaztatu zutabeak espero zenituenak direla, batez ere CSVa sistema ez oso ohiko batetik bazetorren." },
          ],
        },
        {
          h2: "Alderantziz: Exceletik CSVra",
          body: [
            "Plataforma batek datuak CSVn igotzeko eskatzen badizu, [Excel CSVra](/excel-a-csv) tresnak kontrakoa egiten du. Puntu eta koma erabiltzen du, koma hamartarra darabilen Excelek klik bikoitzarekin berriro zutabetan ireki dezan, eta liburuak hainbat orri baditu, orri bakoitzeko CSV bat ateratzen da, denak ZIP batean.",
            "Eta zure datuak PDF batean badaude (banku-laburpen bat, txosten bat), [PDFtik Excelera](/pdf-a-excel) tresnak taulak zuzenean ateratzen ditu.",
          ],
        },
        {
          h2: "Zure datuak zure gailuan geratzen dira",
          body: [
            "Bihurketa zure nabigatzailean egiten da: bezero-zerrendak, salmentak edo nominak ez dira inongo zerbitzaritara igotzen. Beste pertsona batzuen datu pertsonalak dituen fitxategi bat irekitzeko modurik seguruena da.",
          ],
        },
      ],
      steps: [
        { name: "Ireki CSV Excelera", text: "Ireki docusmart.online/eu/csv-excelera eta aukeratu .csv fitxategia." },
        { name: "Bihurtu", text: "Bereizlea eta azentuak berez hautematen dira." },
        { name: "Berrikusi aurrebista", text: "Egiaztatu errenkadak eta zutabeak." },
        { name: "Deskargatu .xlsx fitxategia", text: "Ireki Excelen, datu bakoitza bere zutabean duela." },
      ],
      faq: [
        ["Zergatik erakusten dit Excelek dena zutabe batean?", "CSVak zure Excelek espero duenaz bestelako bereizle bat erabiltzen duelako (koma edo puntu eta koma). .xlsx formatura bihurtzean ez da horren mende egongo."],
        ["Zer gertatzen da Ã± gisa ateratzen diren letrekin?", "Kodeketa-arazo bat da. DocuSmart-ek kodeketa hautematen du (UTF-8 edo Windows-1252), eta azentuak eta ñ letra ondo geratzen dira."],
        ["Errenkada-mugarik badago?", "Muga Excelena da, orri bakoitzeko milioi bat errenkada baino zertxobait gehiago."],
      ],
    },
    'contar-las-palabras-de-un-texto': {
      slug: 'testu-baten-hitzak-zenbatu',
      title: "Nola zenbatu testu baten hitzak eta karaktereak, doan | DocuSmart",
      description:
        "Zenbatu hitzak, karaktereak zuriuneekin eta gabe, esaldiak eta paragrafoak, irakurketa-denbora eta testuaren irakurketa-maila. Doan, berehala eta bidali gabe.",
      h1: "Nola zenbatu testu baten hitzak",
      lead: "Gutxieneko hitz kopurua duen saiakera bat, gehienezko karaktere kopurua duen laburpen bat edo muga gainditu ezin duen argitalpen bat: Hitz-kontagailuak zifrak ematen dizkizu idatzi bitartean.",
      sections: [
        {
          h2: "Urratsez urrats",
          body: [
            "Ireki [Hitz eta karaktere kontagailua](/contador-de-palabras) eta idatzi edo itsatsi zure testua koadroan. **Ireki fitxategia** ere saka dezakezu .txt bat kargatzeko.",
            "Zifrak idatzi ahala eguneratzen dira, irudian bezala: **Hitzak**, **Karaktereak**, **Karaktereak zuriunerik gabe**, **Esaldiak**, **Paragrafoak**, **Lerroak**, **Irakurketa-denbora** eta **Ozen irakurtzeko denbora**.",
          ],
        },
        {
          h2: "Unibertsitateak edo aldizkariak bezala zenbatzen du",
          body: [
            "Esteka bat, helbide elektroniko bat edo marratxodun hitz bat («hitz-zerrenda», adibidez) hitz bakartzat zenbatzen dira, eta «Dr.» bezalako laburdurek ez dute esaldia mozten. Horrela, zifra bat dator testu-prozesadoreenarekin.",
            "**Ozen irakurtzeko denbora** azalpen edo hitzaldi bat prestatzeko baliagarria da: erritmo normalean irakurtzen zenbat denbora emango duzun esaten dizu.",
          ],
        },
        {
          h2: "Irakurketa-maila eta karaktere-mugak",
          body: [
            "**Irakurketa-maila** atalean puntuazio bat duen barra bat ikusiko duzu: zenbat eta altuagoa, orduan eta errazagoa irakurtzen, irudian bezala. Gaztelaniaz Fernández Huertaren formula erabiltzen da; ingelesez eta beste hizkuntza batzuetan ere funtzionatzen du, testuaren hizkuntzaren arabera, baina euskarazko testuetarako oraindik ez dago formularik. Zaila ateratzen bada, saiatu esaldi laburragoekin eta hitz arruntagoekin.",
            "**Karaktere-mugak** atalean begirada batean ikusten duzu testua X-n (Twitter), testu-mezu batean (SMS) edo Instagrameko argitalpen batean sartzen den, eta zenbat karaktere dauden soberan pasatzen bazara.",
            "**Gehien errepikatzen diren hitzak** atalean gehien zein erabiltzen dituzun ikusten duzu, lerro bakoitzean hitz bera ez errepikatzeko baliagarria.",
          ],
        },
        {
          h2: "PDF batean edo bi bertsiotan dauden testuak",
          body: [
            "Testua PDF baten barruan badago, atera lehenik [PDFtik testura](/pdf-a-texto) tresnarekin eta itsatsi kontagailuan. Eta testu beraren bi bertsioren artean zer aldatu den ikusteko, [Testuak alderatu](/comparar-textos) tresnak gehitu dena eta kendu dena markatzen ditu.",
            { tip: "Idazten duzuna ez da gordetzen: fitxa ixten baduzu, testua ezabatu egiten da. Kopiatu zure lana irten aurretik." },
          ],
        },
        {
          h2: "Zure testua ez da bidaltzen",
          body: [
            "Dena zure nabigatzailean zenbatzen da: zure testuak ez dira inongo zerbitzaritara bidaltzen. Lasai itsats dezakezu entregatu gabeko lan bat edo dokumentu konfidentzial bat.",
          ],
        },
      ],
      steps: [
        { name: "Ireki Hitz-kontagailua", text: "Ireki docusmart.online/eu/hitz-kontagailua." },
        { name: "Itsatsi zure testua", text: "Idatzi, itsatsi edo ireki .txt fitxategi bat." },
        { name: "Begiratu zifrak", text: "Hitzak, karaktereak, esaldiak eta irakurketa-denbora berehala." },
        { name: "Berrikusi maila", text: "Egiaztatu irakurketa-maila eta karaktere-mugak." },
      ],
      faq: [
        ["Zuriuneak karaktere gisa zenbatzen ditu?", "Bi zifrak erakusten ditu: Karaktereak (zuriuneekin) eta Karaktereak zuriunerik gabe."],
        ["Zenbat hitz ditu orri batek?", "Letraren eta lerroartearen araberakoa da, baina tarte bikoitzeko orri batek 250 eta 300 hitz artean ditu gutxi gorabehera."],
        ["Beste hizkuntzetan funtzionatzen du?", "Bai. Gaztelaniazko, ingelesezko, frantsesezko eta beste hizkuntza batzuetako testuak zenbatzen ditu, eta irakurketa-mailak testuaren hizkuntzaren formula erabiltzen du (euskaraz oraindik ez dago)."],
      ],
    },
    'crear-una-contrasena-segura': {
      slug: 'pasahitz-segurua-sortu',
      title: "Nola sortu pasahitz seguru eta gogoratzen erraza, doan | DocuSmart",
      description:
        "Sortu ausazko pasahitz seguruak edo gogoratzen errazak diren esaldiak, aukeratu luzera eta karaktereak eta ikusi sendotasuna. Nabigatzailean, gorde edo bidali gabe.",
      h1: "Nola sortu pasahitz seguru bat",
      lead: "Pasahitz labur bat edo beste gune batean dagoeneko erabili duzun bat segundo gutxitan asmatzen da. Pasahitz-sortzailearekin berri bat sortzen duzu kontu bakoitzerako, luzea eta ausazkoa.",
      sections: [
        {
          h2: "Zerk egiten du seguru pasahitz bat",
          body: [
            "Garrantzitsuena **luzera** da, eta **ausazkoa** izatea: 16 karaktere nahasiko pasahitz bat asmatzeak 8koa asmatzeak baino askoz denbora gehiago eskatzen du, eta amaieran zenbaki bat duen hiztegiko hitz bat («Bilbo2026») ia berehala aurkitzen da. Bigarren araua ez errepikatzea da: gune batek datu-ihes bat jasaten badu, pasahitz bera duten kontu guztiak arriskuan geratzen dira.",
          ],
        },
        {
          h2: "Urratsez urrats",
          body: [
            "Ireki [Pasahitz sendoen sortzailea](/generador-de-contrasenas). Dagoeneko ausaz sortutako pasahitz bat ikusiko duzu, bere **Sendotasuna** koloretako barra batean duela.",
            "Doitu **Luzera** barrarekin (6tik 128 karakterera) eta aukeratu zer sartu: **Minuskulak**, **Maiuskulak**, **Zenbakiak** eta **Ikurrak**. Markatu **Saihestu nahasten diren karaktereak** eskuz kopiatu behar baduzu, irudian bezala: horrela ez dira I, l, 1, O, o eta 0 agertzen.",
            "Sakatu **Kopiatu** eta itsatsi gunean. Gustatzen ez bazaizu, **Sortu beste bat** botoiak berri bat sortzen du berehala.",
            { tip: "Gune batek ikur jakin batzuk onartzen ez baditu, idatzi **Baztertu karaktereak** eremuan eta ez dira agertuko." },
          ],
        },
        {
          h2: "Gogoratzen erraza den esaldi bat",
          body: [
            "Buruz idatzi behar duzun pasahitzerako (ordenagailukoa, pasahitz-kudeatzailekoa), aukeratu **Gogoratzeko esaldi erraza**. Mila hitz baino gehiagoko zerrenda bateko ausazko hitzekin osatzen da, gaztelaniaz edo ingelesez, marratxo, puntu, azpimarra, zuriune edo koma batez bereizita. Hitzak maiuskulaz has ditzakezu eta zenbaki bat gehitu.",
            "Ausazko lau edo bost hitz ikurrez betetako pasahitz labur bat baino seguruagoak dira, eta askoz errazagoak gogoratzen.",
          ],
        },
        {
          h2: "Non gorde",
          body: [
            "Erabili pasahitz desberdin bat gune bakoitzerako eta gorde pasahitz-kudeatzaile batean (zure nabigatzailekoan edo Bitwarden bezalako batean). Dokumentu bat babesteko, [Babestu PDFa pasahitzarekin](/proteger-pdf) tresnak hemen sor dezakezun pasahitz bat jartzen dio.",
            "Pasahitzak zure nabigatzailean sortzen dira, haren sortzaile kriptografikoarekin: ez dira gordetzen eta ez dira inongo zerbitzaritara bidaltzen, ezta DocuSmart-era ere.",
          ],
        },
      ],
      steps: [
        { name: "Ireki sortzailea", text: "Ireki docusmart.online/eu/pasahitz-sortzailea." },
        { name: "Aukeratu luzera eta karaktereak", text: "Gutxienez 16 karaktere, maiuskula, zenbaki eta ikurrekin." },
        { name: "Berrikusi sendotasuna", text: "Begiratu barrak sendoa edo oso sendoa dioela." },
        { name: "Kopiatu eta gorde", text: "Itsatsi gunean eta gorde zure pasahitz-kudeatzailean." },
      ],
      faq: [
        ["DocuSmart-ek sortzen dudan pasahitza ikus dezake?", "Ez. Zure nabigatzailean sortzen da, eta ez da gordetzen ezta inora bidaltzen ere."],
        ["Zer luzera izan behar du?", "Gutxienez 16 karaktere kontu garrantzitsuetarako, hala nola posta elektronikoa edo bankua. Esaldi bat bada, lau edo bost hitz."],
        ["Hobea da esaldi bat ala ausazko pasahitz bat?", "Biak dira seguruak luzeak badira. Esaldia errazagoa da gogoratzen; ausazko pasahitza hobea da kudeatzaile batean gordetzeko."],
      ],
    },
  },
  alts: {
    'sacar-el-audio-de-un-video': [
      "Bideoa MP3ra, vacaciones.mp4 bideoa kargatuta, haren erreproduzigailua, MP3, M4A, WAV eta OGG formatu-aukerak, Normala edo Altua kalitatea eta «Audioa atera» botoia.",
      "Audioa prest: ateratako MP3aren erreproduzigailua, fitxategiaren izena eta Deskargatu, Partekatu, Google Drive eta Dropbox botoiak.",
    ],
    'comprimir-un-video-para-whatsapp': [
      "Bideoa konprimitu, vacaciones.mp4 bideoa kargatuta eta Gehienezko tamaina WhatsApp (64 MB) aukeran, Kalitatearen arabera, Discord (20 MB), Posta (25 MB) eta Beste bat aukeren ondoan, eta «Bideoa konprimitu» botoia.",
      "Konprimitutako bideoa prest: lehengo eta oraingo pisua aurreztutakoarekin, berrikusteko erreproduzigailu bat, fitxategiaren izena eta Deskargatu botoia.",
    ],
    'recortar-un-video-o-un-audio': [
      "Audioa edo bideoa moztu, bideoa kargatuta, Hasiera 0:02 eta Amaiera 0:06, «Hasiera hemen markatu» eta «Amaiera hemen markatu» botoiak, mozketaren iraupena (0:04) eta Moztu botoia.",
    ],
    'quitar-el-fondo-de-una-foto': [
      "Kendu atzeko planoa: mahai gaineko katilu urdin baten argazkia, lehen horma eta mahaia atzean dituela eta ondoren bakarrik, atzeko plano gardenarekin.",
    ],
    'pasar-un-audio-a-texto': [
      "Gaztelaniazko ahots-ohar baten transkripzioa, hautemandako hizkuntzarekin, testu editagarriarekin eta Kopiatu, .txt, Word (.docx), .srt eta .vtt botoiekin.",
    ],
    'convertir-un-powerpoint-a-pdf': [
      "PowerPoint PDFra: ezkerrean .pptx aurkezpena eta eskuinean 3 orriko PDFa, «Informe trimestral» azalarekin, fitxategiaren izena eta Deskargatu botoia.",
    ],
    'abrir-un-csv-en-excel': [
      "CSV Excelera: inventario.csv fitxategia orri bihurtuta, Código, Producto, Cantidad, Precio eta Proveedor zutabeekin, kodeak ezkerreko zeroekin eta orri 1ean 7 errenkada daudela dioen oharra.",
    ],
    'contar-las-palabras-de-un-texto': [
      "Hitz-kontagailua urari buruzko gaztelaniazko testu batekin: 101 hitz, 548 karaktere, 446 zuriunerik gabe, 7 esaldi, 3 paragrafo, 5 lerro eta irakurtzeko eta ozen irakurtzeko denborak.",
      "Testuaren irakurketa-maila: 89 / 100, erraza, barra berde batekin eta gaztelaniarako erabiltzen den Fernández Huertaren formularekin.",
    ],
    'crear-una-contrasena-segura': [
      "Pasahitz-sortzailea 20 karaktereko pasahitz batekin, sendotasuna oso sendoa, Kopiatu eta Sortu beste bat botoiak, eta minuskulen, maiuskulen, zenbakien, ikurren eta nahasten diren karaktereak saihesteko aukerak.",
    ],
  },
}
