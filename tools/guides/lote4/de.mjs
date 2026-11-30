// Guías del lote 4 en alemán (W-101) y textos alternativos de sus capturas.
export default {
  guides: {
    'sacar-el-audio-de-un-video': {
      slug: 'audio-aus-video-extrahieren',
      title: 'Audio aus einem Video extrahieren und als MP3 speichern, kostenlos | DocuSmart',
      description:
        'Hol die Musik oder die Stimme aus einem MP4-, MOV- oder WebM-Video und speichere sie als MP3, M4A, WAV oder OGG. Kostenlos, ohne Installation und ohne Upload.',
      h1: 'Audio aus einem Video als MP3 extrahieren',
      lead: 'Ein Lied aus einem Video, die Aufzeichnung einer Vorlesung oder eine Sprachnachricht, die als Video vorliegt: Mit Video zu MP3 behältst du nur den Ton, in dem Format, das du brauchst.',
      sections: [
        {
          h2: 'Wofür das gut ist',
          body: [
            'Eine Audiodatei ist viel kleiner als das Video und lässt sich bei ausgeschaltetem Bildschirm anhören. So speicherst du die Aufzeichnung einer Vorlesung oder eines Meetings, bringst ein Lied, das du nur als Video hast, auf deinen Player oder schickst per WhatsApp, was gesagt wurde, ohne eine riesige Datei zu senden.',
          ],
        },
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [Video zu MP3: Ton extrahieren](/video-a-mp3) und wähle das Video: MP4, MOV, WebM und andere gängige Formate. Du siehst Name, Dateigröße, Dauer und Maße in Pixeln und kannst es abspielen, um zu prüfen, ob es das richtige ist.',
            'Wähle **Format** und **Qualität**, wie im Bild, und tippe auf **Audio extrahieren**. Ein Balken zeigt den Fortschritt; lange Videos dauern etwas länger.',
            'Am Ende erscheint **Fertig** mit einem Player, damit du das Ergebnis vor dem Speichern anhören kannst. Ändere auf Wunsch den Namen und tippe auf **Herunterladen**, **Teilen**, **Google Drive** oder **Dropbox**.',
          ],
        },
        {
          h2: 'Welches Format du wählen solltest',
          body: [
            { ul: [
              '**MP3**: am besten kompatibel; läuft auf jedem Handy, Computer, Autoradio oder Lautsprecher.',
              '**M4A**: das Format von iPhone und Mac; klingt bei gleicher Größe etwas besser als MP3.',
              '**WAV**: wird nicht komprimiert. Viel größer, dafür ohne Qualitätsverlust; nimm es, wenn du den Ton in einem anderen Programm bearbeiten willst.',
              '**OGG**: offen und klein, für das Web und manche Player.',
            ] },
            'Bei MP3, M4A und OGG kannst du die Qualität **Normal** (kleiner, für Sprache ausreichend) oder **Hoch** (für Musik) wählen.',
            { tip: 'Hast du mehrere Videos, wähle sie alle auf einmal aus: Sie werden nacheinander mit denselben Optionen verarbeitet, und am Ende lädst du sie zusammen als ZIP herunter.' },
          ],
        },
        {
          h2: 'Wenn du nur einen Teil oder den Text brauchst',
          body: [
            'Willst du nur ein Stück behalten (ein Lied in einem langen Video, eine Antwort aus einem Interview), schneide das Video zuerst mit [Audio oder Video schneiden](/recortar-audio-video) zu und hol dann den Ton heraus. Und wenn du das Gesagte schriftlich haben willst, transkribiert [Audio zu Text (Transkription)](/audio-a-texto) es direkt aus dem Video.',
          ],
        },
        {
          h2: 'Dein Video verlässt dein Gerät nicht',
          body: [
            'Alles passiert in deinem Browser: Das Video wird auf keinen Server hochgeladen, also gibt es weder ein Tageslimit noch eine Warteschlange. Beachte das Urheberrecht: Extrahiere den Ton nur aus eigenen Videos oder aus solchen, die du nutzen darfst.',
          ],
        },
      ],
      steps: [
        { name: 'Video zu MP3 öffnen', text: 'Öffne docusmart.online/de/video-zu-mp3 und wähle das Video.' },
        { name: 'Format und Qualität wählen', text: 'MP3 für jedes Gerät, WAV, wenn du den Ton bearbeiten willst.' },
        { name: 'Audio extrahieren', text: 'Tippe auf Audio extrahieren und hör es dir im Player an.' },
        { name: 'Herunterladen', text: 'Lade es herunter oder schick es an Drive, Dropbox oder WhatsApp.' },
      ],
      faq: [
        ['Geht Qualität verloren?', 'Bei MP3, M4A und OGG wird der Ton komprimiert, mit der Qualität Hoch merkt man den Unterschied aber kaum. Bei WAV geht nichts verloren.'],
        ['Funktioniert das mit Handyvideos?', 'Ja: MP4 und MOV, also die Formate, in denen Android und iPhone aufnehmen, funktionieren direkt.'],
        ['Kann ich den Ton eines YouTube-Videos extrahieren?', 'Das Tool arbeitet mit Dateien, die schon auf deinem Gerät sind; es lädt keine Videos aus dem Internet herunter.'],
      ],
    },
    'comprimir-un-video-para-whatsapp': {
      slug: 'video-fuer-whatsapp-komprimieren',
      title: 'Video für WhatsApp oder E-Mail komprimieren, kostenlos | DocuSmart',
      description:
        'Verkleinere ein Video, damit es in WhatsApp (64 MB), eine E-Mail (25 MB) oder Discord (20 MB) passt, oder wähle die Komprimierungsstufe. Kostenlos, ohne Upload.',
      h1: 'Ein Video für WhatsApp komprimieren',
      lead: 'Handyvideos sind groß, und WhatsApp, E-Mail und Discord haben ein Limit. Video komprimieren bringt sie unter dieses Limit, ohne dass du das Video verlierst.',
      sections: [
        {
          h2: 'Warum ein Video so groß ist',
          body: [
            'Eine Minute, die das Handy in hoher Auflösung aufnimmt, kann mehr als 100 MB haben. Die Größe hängt von der Dauer ab, von den Bildmaßen (1080p, 4K) und davon, wie viele Informationen jede Sekunde enthält. Beim Komprimieren werden die letzten beiden gerade so weit reduziert, dass das Video auf einem Handybildschirm weiterhin gut aussieht.',
          ],
        },
        {
          h2: 'Schritt für Schritt: auf eine Größe komprimieren',
          body: [
            'Öffne [Video komprimieren](/comprimir-video) und wähle das Video. Unter **Maximale Größe** wählst du **WhatsApp (64 MB)**, **E-Mail (25 MB)**, **Discord (20 MB)** oder **Andere**, um die gewünschten MB selbst einzugeben, wie im Bild. DocuSmart berechnet Qualität und Bildmaße anhand der Dauer, und wenn das Ergebnis zu groß ist, versucht es das Tool noch einmal.',
            'Tippe auf **Video komprimieren**. Am Ende siehst du, wie groß das Video war und wie groß es jetzt ist, mit der Ersparnis in Prozent, und einen Player, um das Ergebnis vor dem Herunterladen zu prüfen.',
          ],
        },
        {
          h2: 'Nach Qualität komprimieren',
          body: [
            'Wenn du kein genaues Limit hast, lass **Nach Qualität** eingestellt und wähle die Stufe:',
            { ul: [
              '**Leicht**: fast wie das Original, aber kleiner.',
              '**Empfohlen**: ein guter Kompromiss für WhatsApp, E-Mail oder soziale Netzwerke.',
              '**Stark**: so klein wie möglich; die Qualität sinkt sichtbar.',
            ] },
            'Unter **Maximale Größe** kannst du das Bild außerdem auf 1080p, 720p oder 480p verkleinern. Ein Video in 720p sieht auf jedem Handy gut aus und ist viel kleiner als eines in 4K.',
            { tip: 'War das Video schon gut komprimiert und lässt sich nicht weiter verkleinern, lässt dir DocuSmart das Original, statt dir ein schlechteres in gleicher Größe zu geben.' },
          ],
        },
        {
          h2: 'Wenn es immer noch zu groß ist',
          body: [
            'Am sichersten wird ein Video kleiner, wenn du es kürzt: Mit [Audio oder Video schneiden](/recortar-audio-video) behältst du nur den Teil, auf den es ankommt. Und wenn der Empfänger es nicht öffnen kann, bringt [Video in MP4 oder WebM umwandeln](/convertir-video) es ins MP4-Format, das sich auf jedem Handy, Computer und in jedem sozialen Netzwerk abspielen lässt.',
          ],
        },
        {
          h2: 'Ohne deine Videos hochzuladen',
          body: [
            'Die Komprimierung passiert in deinem Browser: Deine Videos werden auf keinen Server hochgeladen. Du kannst mehrere auf einmal auswählen; sie werden nacheinander mit denselben Optionen komprimiert.',
          ],
        },
      ],
      steps: [
        { name: 'Video komprimieren öffnen', text: 'Öffne docusmart.online/de/video-komprimieren und wähle das Video.' },
        { name: 'Limit wählen', text: 'WhatsApp (64 MB), E-Mail (25 MB), Discord (20 MB) oder eine andere Größe.' },
        { name: 'Komprimieren', text: 'Tippe auf Video komprimieren und sieh, wie viel gespart wurde.' },
        { name: 'Prüfen und herunterladen', text: 'Spiel es ab und lade es herunter oder teile es.' },
      ],
      faq: [
        ['Wie groß darf ein Video in WhatsApp sein?', 'Als normales Video bis zu 100 MB bei schneller und 64 MB bei langsamer Verbindung; als Dokument bis zu 2 GB. Die Option verwendet 64 MB, damit es in beiden Fällen passt.'],
        ['Sieht das Video schlechter aus?', 'Das hängt davon ab, wie stark es verkleinert werden muss. Mit Leicht oder Empfohlen merkt man es auf dem Handy kaum, mit Stark schon.'],
        ['Was mache ich, wenn ein sehr langes Video nicht in 64 MB passt?', 'Kürze es oder teile es mit Audio oder Video schneiden in mehrere Teile; je kürzer, desto besser die Qualität bei gleicher Größe.'],
      ],
    },
    'recortar-un-video-o-un-audio': {
      slug: 'video-oder-audio-zuschneiden',
      title: 'Video oder Audio online schneiden, kostenlos | DocuSmart',
      description:
        'Behalte nur den Teil eines Videos oder einer Audiodatei, den du brauchst: Markiere Anfang und Ende beim Abspielen und lade ihn herunter. Kostenlos, ohne Upload.',
      h1: 'Ein Video oder eine Audiodatei schneiden',
      lead: 'Den Anfang einer Aufnahme entfernen, ein Stück aus einem Lied holen oder aus einem Interview nur die wichtige Antwort behalten: Mit Audio oder Video schneiden wählst du den Abschnitt, und fertig.',
      sections: [
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [Audio oder Video schneiden](/recortar-audio-video) und wähle die Datei: ein Video (MP4, MOV, WebM) oder eine Audiodatei (MP3, M4A, WAV, OGG, auch WhatsApp-Sprachnachrichten). Du siehst Name, Dateigröße und Dauer, einen Player und die Felder **Anfang** und **Ende**, wobei das Ende schon auf die Gesamtdauer gesetzt ist.',
            'Gib ein, wo der gewünschte Abschnitt beginnt und wo er endet, wie im Bild: von **0:02** bis **0:06**. Darunter siehst du die **Länge des Ausschnitts**.',
            'Tippe auf **Zuschneiden**, spiel das Ergebnis zur Kontrolle ab und lade es herunter.',
          ],
        },
        {
          h2: 'Den genauen Punkt markieren',
          body: [
            'Wenn du nicht weißt, in welcher Sekunde der gewünschte Teil beginnt, spiel die Datei ab und halte genau dort an: Die Schaltfläche **Start hier setzen** übernimmt diesen Moment in das Feld Anfang. Mach dasselbe mit **Ende hier setzen**.',
            'Du kannst die Zeit auch von Hand eingeben: **1:23** ist eine Minute und 23 Sekunden, und **1:23.5** fügt eine halbe Sekunde hinzu. Liegt das Ende vor dem Anfang oder hinter der Gesamtdauer, weist dich das Tool vor dem Schneiden darauf hin.',
            { tip: 'Der Schnitt ist genau: Vor dem Startpunkt bleibt nichts verborgen, anders als bei manchen Programmen, die am nächstgelegenen Keyframe schneiden.' },
          ],
        },
        {
          h2: 'Was du mit dem Ausschnitt machen kannst',
          body: [
            { ul: [
              'Willst du ihn per WhatsApp oder E-Mail verschicken und er ist noch zu groß, schick ihn durch [Video komprimieren](/comprimir-video).',
              'Interessiert dich nur der Ton (ein Lied, ein Satz), speichert [Video zu MP3: Ton extrahieren](/video-a-mp3) ihn als Audio.',
              'Um mehrere Teile aus demselben Video zu holen, schneide einen zu, lade ihn herunter und ändere dann die Zeiten für den nächsten: Die Originaldatei bleibt geladen.',
            ] },
          ],
        },
        {
          h2: 'Privat und ohne Wasserzeichen',
          body: [
            'Geschnitten wird in deinem Browser: Die Datei wird auf keinen Server hochgeladen, und das Ergebnis kommt ohne Wasserzeichen und ohne Zeitlimit. Es funktioniert auf dem Handy und am Computer, und du brauchst weder ein Konto noch ein Videoschnittprogramm, um einfach ein paar Sekunden zu entfernen.',
          ],
        },
      ],
      steps: [
        { name: 'Audio oder Video schneiden öffnen', text: 'Öffne docusmart.online/de/video-schneiden und wähle die Datei.' },
        { name: 'Abschnitt markieren', text: 'Gib Anfang und Ende ein oder markiere sie beim Abspielen.' },
        { name: 'Zuschneiden', text: 'Tippe auf Zuschneiden und hör oder sieh dir das Ergebnis an.' },
        { name: 'Herunterladen', text: 'Lade es herunter oder teile es.' },
      ],
      faq: [
        ['Funktioniert das mit WhatsApp-Sprachnachrichten?', 'Ja. WhatsApp-Sprachnachrichten (OGG oder OPUS) und MP3- oder M4A-Dateien werden genauso geschnitten wie ein Video.'],
        ['Verliert das Video an Qualität?', 'Der Ausschnitt behält Bild und Ton des Originals.'],
        ['Kann ich mehrere Ausschnitte verbinden?', 'Ja, mit Videos zusammenfügen, im selben Bereich Audio und Video der App.'],
      ],
    },
    'quitar-el-fondo-de-una-foto': {
      slug: 'hintergrund-aus-foto-entfernen',
      title: 'Hintergrund aus einem Foto entfernen mit KI, kostenlos und ohne Upload | DocuSmart',
      description:
        'Entferne den Hintergrund aus einem Produkt-, Personen- oder Tierfoto und mach ihn transparent, weiß, farbig oder verschwommen. Mit KI im Browser, kostenlos.',
      h1: 'Den Hintergrund aus einem Foto entfernen',
      lead: 'Für das Foto eines Produkts, das du verkaufen willst, ein Profilbild oder eine Fotomontage: Hintergrund entfernen trennt die Person oder den Gegenstand mit künstlicher Intelligenz vom Hintergrund, ohne das Bild hochzuladen.',
      sections: [
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [Hintergrund aus einem Bild entfernen](/quitar-fondo) und wähle das Foto (JPG, PNG, WebP oder HEIC vom iPhone). Am besten klappt es mit einem klaren Motiv: einer Person, einem Produkt oder einem Tier.',
            'Wähle den gewünschten **Hintergrund** und tippe auf **Hintergrund entfernen**. Beim ersten Mal wird das KI-Modell von docusmart.online heruntergeladen und in deinem Browser gespeichert, deshalb geht es bei den nächsten Fotos viel schneller.',
            'Du siehst das Foto vorher und nachher, wie im Bild: Die Tasse bleibt allein stehen, und Wand und Tisch verschwinden. Gefällt dir das Ergebnis, lade es herunter: Es wird als PNG gespeichert, dem Format, das die Transparenz erhält. Du kannst mehrere Fotos auf einmal wählen; sie werden nacheinander mit demselben Hintergrund verarbeitet.',
          ],
        },
        {
          h2: 'Welcher Hintergrund passt',
          body: [
            { ul: [
              '**Transparent**: um das freigestellte Motiv in einem Design, einer Präsentation oder auf einem anderen Bild zu verwenden.',
              '**Weiß**: das, was Onlineshops und Kataloge für Produktfotos verlangen.',
              '**Farbe**: du wählst eine beliebige Farbe, zum Beispiel die deiner Marke.',
              '**Verschwommen**: behält den Originalhintergrund, aber unscharf, wie der Porträtmodus des Handys.',
              '**Bild**: du setzt die Person oder den Gegenstand auf ein anderes Foto deiner Wahl.',
            ] },
          ],
        },
        {
          h2: 'Korrigieren, was die KI nicht gut gemacht hat',
          body: [
            'Ist ein Stück Hintergrund übrig geblieben oder wurde zu viel abgeschnitten (eine Haarsträhne, eine Schuhspitze), tippe auf **Mit Pinsel nachbessern**. Mit **Löschen** entfernst du, was zu viel ist, und mit **Wiederherstellen** holst du zurück, was abgeschnitten wurde; du kannst die Pinselgröße ändern und jeden Strich rückgängig machen.',
            { tip: 'Fotos mit gutem Licht, vollständigem Motiv und einem Hintergrund mit Kontrast (eine glatte Wand, ein Tisch) ergeben die saubersten Kanten.' },
          ],
        },
        {
          h2: 'Für einen Shop oder ein soziales Netzwerk',
          body: [
            'Shops verlangen oft genaue Maße, zum Beispiel 1000 × 1000 Pixel: Stell sie mit [Bildgröße ändern](/redimensionar-imagen) ein. Und wenn das PNG zum Hochladen zu groß ist, macht [Bild komprimieren](/comprimir-imagen) es kleiner, ohne dass die Transparenz verloren geht.',
          ],
        },
        {
          h2: 'Deine Fotos werden nicht hochgeladen',
          body: [
            'Anders als bei anderen Diensten läuft die KI hier in deinem Browser: Deine Fotos verlassen nie dein Gerät, und es gibt weder ein Fotolimit noch Ergebnisse in niedriger Auflösung.',
          ],
        },
      ],
      steps: [
        { name: 'Hintergrund entfernen öffnen', text: 'Öffne docusmart.online/de/hintergrund-entfernen und wähle das Foto.' },
        { name: 'Hintergrund wählen', text: 'Transparent, weiß, farbig, verschwommen oder ein Bild.' },
        { name: 'Hintergrund entfernen', text: 'Tippe auf Hintergrund entfernen und bessere bei Bedarf mit dem Pinsel nach.' },
        { name: 'PNG herunterladen', text: 'Lade das fertige Foto herunter.' },
      ],
      faq: [
        ['Ist es kostenlos und unbegrenzt?', 'Ja. Da die KI auf deinem Gerät läuft, musst du weder pro Foto bezahlen noch in einer Warteschlange warten.'],
        ['Warum dauert es beim ersten Mal länger?', 'Weil das KI-Modell heruntergeladen wird. Es bleibt im Browser gespeichert und wird nicht noch einmal heruntergeladen.'],
        ['Funktioniert es mit mehreren Personen auf dem Foto?', 'Ja, es stellt alle frei, die im Vordergrund sind. Rutscht etwas vom Hintergrund mit hinein, löschst du es mit dem Pinsel.'],
      ],
    },
    'pasar-un-audio-a-texto': {
      slug: 'audio-in-text-umwandeln',
      title: 'Audio oder Sprachnachricht in Text umwandeln, kostenlos | DocuSmart',
      description:
        'Transkribiere Sprachnachrichten, Interviews, Vorlesungen oder Videos in Text, Word oder SRT-Untertitel, in 12 Sprachen, mit KI im Browser und ohne Upload. Kostenlos.',
      h1: 'Audio in Text umwandeln',
      lead: 'Eine lange Sprachnachricht, die du gerade nicht anhören kannst, ein Interview, das transkribiert werden muss, oder eine aufgezeichnete Vorlesung: Audio zu Text schreibt sie für dich auf, ohne dass das Audio dein Gerät verlässt.',
      sections: [
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [Audio zu Text (Transkription)](/audio-a-texto) und wähle eine Audiodatei oder ein Video: MP3, M4A, WAV, OGG (wie die WhatsApp-Sprachnachrichten), MP4, MOV oder WebM. Du kannst auch auf **Mit dem Mikrofon aufnehmen** tippen und diktieren.',
            'Lass die **Sprache des Audios** auf **Automatisch erkennen** oder wähle die Sprache, wenn du sie kennst (Deutsch, Englisch, Spanisch, Französisch und 8 weitere), und tippe auf **Transkribieren**. Beim ersten Mal wird das Spracherkennungsmodell heruntergeladen; es bleibt für die nächsten Male in deinem Browser gespeichert.',
            'Während der Transkription siehst du den Fortschritt in Prozent; lange Aufnahmen können ein paar Minuten dauern, lass den Tab also geöffnet. Am Ende erscheint der Text in einem Feld, wie im Bild, zusammen mit der erkannten Sprache.',
          ],
        },
        {
          h2: 'Korrigieren und herunterladen',
          body: [
            'Den Text kannst du direkt im Feld korrigieren, bevor du ihn kopierst oder herunterlädst. Am häufigsten gehen Eigennamen und Marken schief: Im Bild, einer spanischen Sprachnachricht, wurde aus „DocuSmart“ „Docu Esmart“. Danach wählst du, wie du ihn speicherst:',
            { ul: [
              '**Kopieren** oder als **.txt** herunterladen, um ihn überall einzufügen.',
              '**Word**, um ihn als Dokument weiterzubearbeiten.',
              '**.srt** und **.vtt**, Untertitel mit Zeitangaben für YouTube, einen Player oder ein Videoschnittprogramm.',
            ] },
            { tip: 'Die Untertitel verwenden den erkannten Text mit seinen Zeitangaben; deine Korrekturen im Feld landen in .txt und Word.' },
          ],
        },
        {
          h2: 'Meetings und Interviews: wer spricht',
          body: [
            'Aktiviere **Erkennen, wer spricht**, und der Text wird nach Personen getrennt (Sprecher 1, Sprecher 2…). Am Ende kannst du jeder Person einen Namen geben, und auch die Untertitel enthalten ihn. Beim ersten Mal werden zur Stimmerkennung etwa 13 MB zusätzlich heruntergeladen; am besten klappt es mit deutlichen Stimmen und ohne Hintergrundmusik.',
            'Mit **Ins Englische übersetzen** kommt das Transkript direkt auf Englisch, egal in welcher Sprache die Aufnahme ist.',
          ],
        },
        {
          h2: 'Lange Aufnahmen',
          body: [
            'Du kannst Aufnahmen von bis zu 2 Stunden transkribieren. Ist deine länger oder interessiert dich nur ein Teil, schneide sie zuerst mit [Audio oder Video schneiden](/recortar-audio-video) zu. Ist die Datei ein sehr großes Video, holt [Video zu MP3: Ton extrahieren](/video-a-mp3) den Ton heraus, und die Transkription startet schneller.',
          ],
        },
        {
          h2: 'Das Audio verlässt nie dein Gerät',
          body: [
            'Die Transkription erledigt eine KI in deinem Browser: Weder das Audio noch der Text werden an einen Server gesendet. Deshalb eignet sie sich auch für Interviews, Beratungsgespräche oder Meetings, die nicht ins Internet gehören.',
          ],
        },
      ],
      steps: [
        { name: 'Audio zu Text öffnen', text: 'Öffne docusmart.online/de/audio-zu-text und wähle die Audiodatei oder das Video.' },
        { name: 'Sprache wählen', text: 'Lass sie auf automatisch oder wähle die Sprache des Audios.' },
        { name: 'Transkribieren', text: 'Tippe auf Transkribieren und warte, bis es fertig ist.' },
        { name: 'Korrigieren und herunterladen', text: 'Passe den Text an und lade ihn als .txt, Word oder Untertitel herunter.' },
      ],
      faq: [
        ['Funktioniert das mit WhatsApp-Sprachnachrichten?', 'Ja. Speichere oder teile die Sprachnachricht als Datei und wähle sie im Tool aus.'],
        ['Wie genau ist die Transkription?', 'Bei gutem Ton stimmt die große Mehrheit der Wörter. Lärm, Musik oder mehrere Personen, die gleichzeitig sprechen, verringern die Genauigkeit; deshalb kannst du den Text korrigieren.'],
        ['Brauche ich Internet?', 'Nur beim ersten Mal, um das Modell herunterzuladen. Danach funktioniert es auch ohne Verbindung.'],
      ],
    },
    'convertir-un-powerpoint-a-pdf': {
      slug: 'powerpoint-als-pdf-speichern',
      title: 'PowerPoint in PDF umwandeln ohne Office, kostenlos | DocuSmart',
      description:
        'Wandle deine .pptx-Präsentation in PDF um, um sie zu verschicken, zu drucken oder irgendwo einzureichen, ganz ohne PowerPoint. Kostenlos und ohne Upload.',
      h1: 'PowerPoint in PDF umwandeln',
      lead: 'Ein PDF sieht auf jedem Gerät gleich aus, und niemand verschiebt versehentlich das Layout. Mit PowerPoint in PDF wandelst du deine Präsentation in Sekunden um, ohne Office zu installieren.',
      sections: [
        {
          h2: 'Warum du die Präsentation als PDF verschicken solltest',
          body: [
            'Viele Portale von Hochschulen, Unternehmen und Ausschreibungen akzeptieren nur PDF. Außerdem öffnet sich ein PDF auf jedem Handy ohne PowerPoint, Schriften und Anordnung der Elemente ändern sich nicht, und es ist meist kleiner als die Originalpräsentation. Es ist auch praktischer zum Drucken oder wenn Lehrkräfte oder Kunden es prüfen und Kommentare hinzufügen sollen, ohne das Layout zu beschädigen.',
          ],
        },
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [PowerPoint in PDF](/powerpoint-a-pdf) und wähle deine **.pptx**-Präsentation. Tippe auf die Schaltfläche zum Umwandeln.',
            'Du siehst das Ergebnis neben dem Original, wie im Bild, mit der Seitenzahl des PDFs (eine Seite pro Folie) und seiner Dateigröße. Blättere mit den Pfeilen durch die Seiten, um sie zu prüfen.',
            'Ändere auf Wunsch den Namen und tippe auf **Herunterladen** oder schick es direkt mit **Teilen**, **Google Drive** oder **Dropbox**.',
          ],
        },
        {
          h2: 'Was erhalten bleibt',
          body: [
            'Erhalten bleiben Text, Bilder, Formen und Tabellen jeder Folie. Animationen und Übergänge gibt es in einem PDF nicht, und PowerPoint-Diagramme werden noch nicht übernommen: Enthält eine Folie eines, siehst du einen Hinweis, wie viele Elemente fehlen.',
            { tip: 'Der Text verwendet Carlito, eine Schrift mit denselben Maßen wie Calibri, damit sich die Zeilen nicht verschieben. Hast du eine besondere Schrift benutzt, prüfe diese Folie, bevor du das PDF verschickst.' },
            'Ist deine Datei eine **.ppt** (aus einer alten PowerPoint-Version), öffne sie und speichere sie als .pptx, bevor du sie umwandelst.',
          ],
        },
        {
          h2: 'Nach dem Umwandeln',
          body: [
            'Ist das PDF für die E-Mail oder das Portal zu groß, verkleinere es mit [PDF komprimieren](/comprimir-pdf). Und wenn du ein PDF bekommen hast und daraus eine Präsentation brauchst, macht [PDF in PowerPoint](/pdf-a-powerpoint) aus jeder Seite eine Folie.',
          ],
        },
        {
          h2: 'Ohne deine Präsentation hochzuladen',
          body: [
            'Die Umwandlung passiert in deinem Browser: Deine Präsentation wird auf keinen Server hochgeladen. Gut für Angebote, Berichte oder Arbeiten, die du noch mit niemandem teilen willst, und es funktioniert genauso auf dem Handy, dem Tablet oder dem Arbeitscomputer, auf dem du keine Programme installieren darfst.',
          ],
        },
      ],
      steps: [
        { name: 'PowerPoint in PDF öffnen', text: 'Öffne docusmart.online/de/powerpoint-in-pdf und wähle die .pptx-Datei.' },
        { name: 'Umwandeln', text: 'Tippe auf Konvertieren und warte ein paar Sekunden.' },
        { name: 'Seiten prüfen', text: 'Blättere durch die Seiten und prüfe, ob alles an seinem Platz ist.' },
        { name: 'Herunterladen', text: 'Lade das PDF herunter oder schick es an Drive oder Dropbox.' },
      ],
      faq: [
        ['Brauche ich PowerPoint?', 'Nein. Die Umwandlung übernimmt DocuSmart in deinem Browser, auf dem Handy oder am Computer.'],
        ['Sind die Vortragsnotizen zu sehen?', 'Nein. Das PDF enthält nur die Folien, eine pro Seite.'],
        ['Funktioniert es mit Präsentationen aus Google Präsentationen oder Keynote?', 'Ja, wenn du sie vorher als .pptx exportierst (in Google Präsentationen: Datei › Herunterladen › Microsoft PowerPoint).'],
      ],
    },
    'abrir-un-csv-en-excel': {
      slug: 'csv-in-excel-oeffnen',
      title: 'CSV in Excel öffnen und umwandeln, ohne dass Daten kaputtgehen | DocuSmart',
      description:
        'Wandle eine CSV in Excel (.xlsx) um, jeder Wert in seiner Spalte, mit richtigen Umlauten und führenden Nullen bei Postleitzahlen und Codes. Kostenlos, ohne Upload.',
      h1: 'CSV in Excel umwandeln',
      lead: 'Du öffnest eine CSV per Doppelklick, und alles steht in einer einzigen Spalte, Umlaute erscheinen als seltsame Zeichen, und Postleitzahlen verlieren die führende Null. CSV in Excel verhindert das.',
      sections: [
        {
          h2: 'Was eine CSV ist und warum sie falsch aussieht',
          body: [
            'Eine CSV ist eine als Text gespeicherte Tabelle: Jede Zeile der Tabelle ist eine Textzeile, und die Spalten werden durch Kommas, Semikolons oder Tabulatoren getrennt. Banken, Verkaufsplattformen, Formulare und fast jedes System exportieren sie. Das Problem: Excel errät Trennzeichen und Kodierung anhand der Einstellungen des Geräts und liegt oft daneben.',
          ],
        },
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [CSV in Excel](/csv-a-excel) und wähle die .csv-Datei. Das Trennzeichen (Komma, Semikolon oder Tabulator) wird automatisch erkannt, ebenso die Kodierung, sodass Umlaute und das ß stimmen.',
            'Tippe auf die Schaltfläche zum Umwandeln. Du siehst eine Vorschau des Blatts, wie im Bild, und eine Zusammenfassung, wie viele Zeilen und Zahlen gefunden wurden.',
            'Lade die **.xlsx** herunter und öffne sie in Excel, Google Tabellen oder LibreOffice: Jeder Wert steht in seiner Spalte.',
          ],
        },
        {
          h2: 'Postleitzahlen, Telefonnummern und Codes',
          body: [
            'Werte mit führenden Nullen bleiben als Text erhalten: Der Code **00125** bleibt 00125 und wird nicht zu 125, und eine lange Ausweis- oder Telefonnummer wird nicht in die wissenschaftliche Schreibweise umgewandelt. Mengen und Preise bleiben dagegen Zahlen, damit du sie summieren kannst.',
            { tip: 'Die Vorschau ist ungefähr. Prüfe beim Öffnen der Datei in Excel, ob die Spalten so sind, wie du sie erwartest, vor allem wenn die CSV aus einem wenig verbreiteten System stammt.' },
          ],
        },
        {
          h2: 'Umgekehrt: von Excel in CSV',
          body: [
            'Verlangt eine Plattform die Daten als CSV, macht [Excel in CSV](/excel-a-csv) das Gegenteil. Es verwendet Semikolons, damit ein deutsches Excel die Datei per Doppelklick wieder in Spalten öffnet, und wenn die Arbeitsmappe mehrere Blätter hat, entsteht eine CSV pro Blatt, zusammen in einer ZIP-Datei.',
            'Und wenn deine Daten in einem PDF stehen (einem Kontoauszug, einem Bericht), holt [PDF in Excel](/pdf-a-excel) die Tabellen direkt heraus.',
          ],
        },
        {
          h2: 'Deine Daten bleiben auf deinem Gerät',
          body: [
            'Die Umwandlung passiert in deinem Browser: Kundenlisten, Umsätze oder Gehaltslisten werden auf keinen Server hochgeladen. Das ist die sicherste Art, eine Datei mit personenbezogenen Daten anderer Menschen zu öffnen.',
          ],
        },
      ],
      steps: [
        { name: 'CSV in Excel öffnen', text: 'Öffne docusmart.online/de/csv-in-excel und wähle die .csv-Datei.' },
        { name: 'Umwandeln', text: 'Trennzeichen und Umlaute werden automatisch erkannt.' },
        { name: 'Vorschau prüfen', text: 'Kontrolliere Zeilen und Spalten.' },
        { name: '.xlsx herunterladen', text: 'Öffne sie in Excel, mit jedem Wert in seiner Spalte.' },
      ],
      faq: [
        ['Warum zeigt mir Excel alles in einer Spalte?', 'Weil die CSV ein anderes Trennzeichen verwendet, als dein Excel erwartet (Komma oder Semikolon). Nach der Umwandlung in .xlsx spielt das keine Rolle mehr.'],
        ['Was ist mit Umlauten, die als Ã¤ erscheinen?', 'Das ist ein Kodierungsproblem. DocuSmart erkennt die Kodierung (UTF-8 oder Windows-1252), und die Umlaute stimmen.'],
        ['Gibt es ein Zeilenlimit?', 'Es gilt das Limit von Excel, etwas mehr als eine Million Zeilen pro Blatt.'],
      ],
    },
    'contar-las-palabras-de-un-texto': {
      slug: 'woerter-eines-textes-zaehlen',
      title: 'Wörter und Zeichen eines Textes zählen, kostenlos | DocuSmart',
      description:
        'Zähle Wörter, Zeichen mit und ohne Leerzeichen, Sätze und Absätze und sieh Lesezeit und Lesbarkeit deines Textes. Kostenlos, sofort und ohne ihn zu senden.',
      h1: 'Die Wörter eines Textes zählen',
      lead: 'Ein Aufsatz mit Mindestwortzahl, eine Zusammenfassung mit maximaler Zeichenzahl oder ein Beitrag, der das Limit nicht überschreiten darf: Der Wortzähler liefert dir die Zahlen, während du schreibst.',
      sections: [
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [Wörter und Zeichen zählen](/contador-de-palabras) und schreib deinen Text in das Feld oder füge ihn ein. Du kannst auch auf **Datei öffnen** tippen, um eine .txt-Datei zu laden.',
            'Die Zahlen aktualisieren sich beim Schreiben, wie im Bild: **Wörter**, **Zeichen**, **Zeichen ohne Leerzeichen**, **Sätze**, **Absätze**, **Zeilen**, **Lesezeit** und **Sprechzeit**.',
          ],
        },
        {
          h2: 'Zählt wie die Hochschule oder die Redaktion',
          body: [
            'Ein Link, eine E-Mail-Adresse oder ein Wort mit Bindestrich (wie „deutsch-spanisch“) zählt als ein einziges Wort, und Abkürzungen wie „Dr.“ beenden den Satz nicht. So stimmt die Zahl mit der von Textverarbeitungen überein.',
            'Die **Sprechzeit** hilft dir beim Vorbereiten eines Referats oder einer Rede: Sie sagt dir, wie lange du zum Vorlesen in normalem Tempo brauchst.',
          ],
        },
        {
          h2: 'Lesbarkeit und Zeichenlimits',
          body: [
            'Unter **Lesbarkeit** siehst du einen Balken mit einer Punktzahl: je höher, desto leichter zu lesen, wie im Bild. Für Deutsch wird die Formel von Amstad verwendet; es funktioniert auch auf Englisch und in weiteren Sprachen, je nach Sprache des Textes. Kommt schwer heraus, versuch es mit kürzeren Sätzen und geläufigeren Wörtern.',
            'Unter **Zeichenlimits** siehst du auf einen Blick, ob der Text in X (Twitter), eine SMS oder einen Instagram-Beitrag passt und wie viele Zeichen zu viel sind, wenn du darüber liegst.',
            'Unter **Häufigste Wörter** siehst du, welche Wörter du am öftesten verwendest, damit du nicht in jeder Zeile dasselbe wiederholst.',
          ],
        },
        {
          h2: 'Texte in einem PDF oder in zwei Fassungen',
          body: [
            'Steckt der Text in einem PDF, hol ihn zuerst mit [PDF in Text](/pdf-a-texto) heraus und füge ihn in den Zähler ein. Und um zu sehen, was sich zwischen zwei Fassungen eines Textes geändert hat, markiert [Texte vergleichen](/comparar-textos), was hinzugekommen und was weggefallen ist.',
            { tip: 'Was du schreibst, wird nicht gespeichert: Schließt du den Tab, ist der Text weg. Kopiere deine Arbeit, bevor du die Seite verlässt.' },
          ],
        },
        {
          h2: 'Dein Text wird nicht gesendet',
          body: [
            'Alles wird in deinem Browser gezählt: Deine Texte werden an keinen Server gesendet. Du kannst also beruhigt eine noch nicht abgegebene Arbeit oder ein vertrauliches Dokument einfügen.',
          ],
        },
      ],
      steps: [
        { name: 'Den Wortzähler öffnen', text: 'Öffne docusmart.online/de/woerter-zaehlen.' },
        { name: 'Text einfügen', text: 'Schreib ihn, füge ihn ein oder öffne eine .txt-Datei.' },
        { name: 'Zahlen ansehen', text: 'Wörter, Zeichen, Sätze und Lesezeit sofort.' },
        { name: 'Lesbarkeit prüfen', text: 'Kontrolliere die Lesbarkeit und die Zeichenlimits.' },
      ],
      faq: [
        ['Werden Leerzeichen als Zeichen gezählt?', 'Es zeigt beide Zahlen: Zeichen (mit Leerzeichen) und Zeichen ohne Leerzeichen.'],
        ['Wie viele Wörter hat eine Seite?', 'Das hängt von Schrift und Zeilenabstand ab, aber eine Seite mit doppeltem Zeilenabstand hat etwa 250 bis 300 Wörter.'],
        ['Funktioniert es in anderen Sprachen?', 'Ja. Es zählt Texte auf Englisch, Französisch, Spanisch und in anderen Sprachen, und die Lesbarkeit verwendet die Formel der Textsprache.'],
      ],
    },
    'crear-una-contrasena-segura': {
      slug: 'sicheres-passwort-erstellen',
      title: 'Sicheres Passwort erstellen, das du dir merken kannst, kostenlos | DocuSmart',
      description:
        'Erzeuge sichere zufällige Passwörter oder merkbare Passphrasen, wähle Länge und Zeichen und sieh die Stärke. Im Browser erstellt: nicht gespeichert, nicht gesendet.',
      h1: 'Ein sicheres Passwort erstellen',
      lead: 'Ein kurzes Passwort oder eines, das du schon woanders benutzt hast, ist in Sekunden erraten. Mit dem Passwort-Generator erstellst du für jedes Konto ein neues, langes und zufälliges.',
      sections: [
        {
          h2: 'Was ein Passwort sicher macht',
          body: [
            'Am wichtigsten sind die **Länge** und dass es **zufällig** ist: Ein Passwort aus 16 gemischten Zeichen zu erraten dauert unvergleichlich länger als eines aus 8, und ein Wort aus dem Wörterbuch mit einer Zahl am Ende („Berlin2026“) ist fast sofort geknackt. Die zweite Regel: nicht wiederverwenden. Gibt es bei einer Website ein Datenleck, sind alle Konten mit demselben Passwort gefährdet.',
          ],
        },
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [Sicherer Passwort-Generator](/generador-de-contrasenas). Du siehst gleich ein zufällig erstelltes Passwort mit seiner **Stärke** als farbigem Balken.',
            'Stell die **Länge** mit dem Regler ein (6 bis 128 Zeichen) und wähle, was enthalten sein soll: **Kleinbuchstaben**, **Großbuchstaben**, **Ziffern** und **Sonderzeichen**. Aktiviere **Verwechselbare Zeichen vermeiden**, wenn du es von Hand abschreiben willst, wie im Bild: So kommen I, l, 1, O, o und 0 nicht vor.',
            'Tippe auf **Kopieren** und füge es auf der Website ein. Gefällt es dir nicht, erstellt **Neues erzeugen** sofort ein anderes.',
            { tip: 'Akzeptiert eine Website bestimmte Sonderzeichen nicht, gib sie unter **Zeichen ausschließen** ein, dann kommen sie nicht vor.' },
          ],
        },
        {
          h2: 'Eine Passphrase, die du dir merken kannst',
          body: [
            'Für das Passwort, das du auswendig eingeben musst (das des Computers, das des Passwort-Managers), wähle **Merkbare Passphrase**. Sie besteht aus zufälligen Wörtern einer Liste mit mehr als tausend, auf Spanisch oder Englisch, getrennt durch Bindestrich, Punkt, Unterstrich, Leerzeichen oder Komma. Du kannst die Wörter großschreiben und eine Zahl hinzufügen.',
            'Vier oder fünf zufällige Wörter sind sicherer als ein kurzes Passwort voller Sonderzeichen und viel leichter zu merken.',
          ],
        },
        {
          h2: 'Wo du es aufbewahrst',
          body: [
            'Nimm für jede Website ein anderes Passwort und speichere es in einem Passwort-Manager (dem deines Browsers oder einem wie Bitwarden). Um ein Dokument zu schützen, versieht [PDF mit Passwort schützen](/proteger-pdf) es mit einem Passwort, das du hier erstellen kannst.',
            'Die Passwörter werden in deinem Browser mit dessen kryptografischem Generator erzeugt: Sie werden weder gespeichert noch an einen Server gesendet, auch nicht an DocuSmart.',
          ],
        },
      ],
      steps: [
        { name: 'Generator öffnen', text: 'Öffne docusmart.online/de/passwort-generator.' },
        { name: 'Länge und Zeichen wählen', text: 'Mindestens 16 Zeichen, mit Großbuchstaben, Ziffern und Sonderzeichen.' },
        { name: 'Stärke prüfen', text: 'Achte darauf, dass der Balken stark oder sehr stark anzeigt.' },
        { name: 'Kopieren und speichern', text: 'Füge es auf der Website ein und speichere es in deinem Passwort-Manager.' },
      ],
      faq: [
        ['Kann DocuSmart das Passwort sehen, das ich erstelle?', 'Nein. Es entsteht in deinem Browser und wird weder gespeichert noch irgendwohin gesendet.'],
        ['Wie lang sollte es sein?', 'Mindestens 16 Zeichen für wichtige Konten wie E-Mail oder Bank. Bei einer Passphrase vier oder fünf Wörter.'],
        ['Ist eine Passphrase oder ein zufälliges Passwort besser?', 'Beide sind sicher, wenn sie lang sind. Die Passphrase ist leichter zu merken; das zufällige Passwort eignet sich besser für einen Passwort-Manager.'],
      ],
    },
  },
  alts: {
    'sacar-el-audio-de-un-video': [
      'Video zu MP3 mit dem geladenen Video vacaciones.mp4, seinem Player, den Formatoptionen MP3, M4A, WAV und OGG, der Qualität Normal oder Hoch und der Schaltfläche Audio extrahieren.',
      'Audio fertig: Player mit der extrahierten MP3, der Dateiname und die Schaltflächen Herunterladen, Teilen, Google Drive und Dropbox.',
    ],
    'comprimir-un-video-para-whatsapp': [
      'Video komprimieren mit dem geladenen Video vacaciones.mp4 und der Option Maximale Größe auf WhatsApp (64 MB), daneben Nach Qualität, Discord (20 MB), E-Mail (25 MB) und Andere, und der Schaltfläche Video komprimieren.',
      'Komprimiertes Video fertig: Größe vorher und nachher mit der Ersparnis, ein Player zum Prüfen, der Dateiname und die Schaltfläche Herunterladen.',
    ],
    'recortar-un-video-o-un-audio': [
      'Audio oder Video schneiden mit dem geladenen Video, Anfang bei 0:02 und Ende bei 0:06, den Schaltflächen Start hier setzen und Ende hier setzen, der Länge des Ausschnitts (0:04) und der Schaltfläche Zuschneiden.',
    ],
    'quitar-el-fondo-de-una-foto': [
      'Hintergrund entfernen: das Foto einer blauen Tasse auf einem Tisch, vorher mit Wand und Tisch im Hintergrund und nachher allein, mit transparentem Hintergrund.',
    ],
    'pasar-un-audio-a-texto': [
      'Transkript einer Sprachnachricht auf Spanisch, mit der erkannten Sprache, dem bearbeitbaren Text und den Schaltflächen Kopieren, .txt, Word (.docx), .srt und .vtt.',
    ],
    'convertir-un-powerpoint-a-pdf': [
      'PowerPoint in PDF: links die .pptx-Präsentation und rechts das 3-seitige PDF mit dem Titelblatt „Informe trimestral“, dem Dateinamen und der Schaltfläche Herunterladen.',
    ],
    'abrir-un-csv-en-excel': [
      'CSV in Excel: die Datei inventario.csv, umgewandelt in ein Blatt mit den Spalten Código, Producto, Cantidad, Precio und Proveedor, die Codes mit ihren führenden Nullen und der Hinweis auf 7 Zeilen in 1 Blatt.',
    ],
    'contar-las-palabras-de-un-texto': [
      'Wörter und Zeichen zählen mit einem spanischen Text über das Wasser: 101 Wörter, 548 Zeichen, 446 ohne Leerzeichen, 7 Sätze, 3 Absätze, 5 Zeilen sowie Lesezeit und Sprechzeit.',
      'Lesbarkeit des Textes: 89 von 100, leicht, mit einem grünen Balken und der für Spanisch verwendeten Formel von Fernández Huerta.',
    ],
    'crear-una-contrasena-segura': [
      'Passwort-Generator mit einem Passwort aus 20 Zeichen, der Stärke „sehr stark“, den Schaltflächen Kopieren und Neues erzeugen und den Optionen für Kleinbuchstaben, Großbuchstaben, Ziffern, Sonderzeichen und das Vermeiden verwechselbarer Zeichen.',
    ],
  },
}
