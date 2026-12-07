// Guías del lote 6 (W-101) en alemán: textos y textos alternativos de sus capturas.
export default {
  guides: {
    'quitar-la-contrasena-de-un-pdf': {
      slug: 'passwort-aus-pdf-entfernen',
      title: 'Passwort aus einem PDF entfernen, kostenlos und ohne Upload | DocuSmart',
      description:
        'Entferne das Passwort aus einem PDF, dessen Passwort du kennst, oder die Einschränkungen, die Drucken und Kopieren verhindern. Kostenlos, ohne Anmeldung und ohne die Datei hochzuladen.',
      h1: 'Das Passwort aus einem PDF entfernen',
      lead: 'Kontoauszüge, Rechnungen und Bescheinigungen kommen oft mit Passwort. Wenn das PDF dir gehört und du das Passwort kennst, entfernst du es hier ein einziges Mal und musst es nicht mehr bei jedem Öffnen eingeben.',
      sections: [
        {
          h2: 'Wofür das gut ist',
          body: [
            'Bei jedem Öffnen eines Dokuments das Passwort einzugeben nervt, und manche Programme fragen nicht einmal danach: Sie öffnen die Datei einfach nicht. Es gibt auch PDFs, die sich problemlos öffnen, aber kein Drucken oder Kopieren des Textes erlauben. Mit PDF entsperren bekommst du eine Kopie, die sich wie jedes andere PDF öffnen, drucken und kopieren lässt.',
          ],
        },
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [PDF entsperren](/desbloquear-pdf) und tippe, um ein PDF auszuwählen, oder zieh es auf die Seite. DocuSmart prüft sofort, welchen Schutz es hat.',
            'Verlangt es zum Öffnen ein Passwort, gib es unter **Passwort des PDFs** ein (mit dem Augensymbol siehst du, was du tippst) und tippe auf **PDF entsperren**. Du siehst **So sieht dein entsperrtes PDF aus**, mit dem Original und der Kopie nebeneinander, wie im Bild.',
            'Prüfe die Kopie, ändere auf Wunsch den Namen und tippe auf **Herunterladen**, oder schick sie über **Teilen**, **Google Drive** oder **Dropbox**. Standardmäßig heißt sie wie das Original, mit „-entsperrt“ am Ende.',
          ],
        },
        {
          h2: 'Passwort oder Einschränkungen',
          body: [
            'Sobald du die Datei auswählst, sagt dir DocuSmart, welcher dieser Fälle auf sie zutrifft:',
            { ul: [
              '**Passwort zum Öffnen**: Ohne es lässt sich das PDF nicht lesen. Du musst es kennen: DocuSmart errät es nicht und umgeht es nicht.',
              '**Nur Einschränkungen**: Das PDF öffnet sich ohne Passwort, erlaubt aber kein Drucken oder Kopieren. DocuSmart weist dich darauf hin, und es reicht, auf **PDF entsperren** zu tippen, ohne etwas einzugeben.',
              '**Ohne Schutz**: DocuSmart sagt dir, dass es nicht entsperrt werden muss.',
            ] },
            'In den ersten beiden Fällen ist die Kopie ohne Passwort und ohne Einschränkungen.',
            { tip: 'Erscheint „Das Passwort ist falsch.“, achte auf Groß- und Kleinschreibung und darauf, dass keine Leerzeichen zu viel sind, und versuch es noch einmal. Wenn du es nicht mehr weißt, such es in der E-Mail oder Nachricht, mit der das PDF kam.' },
          ],
        },
        {
          h2: 'Wann es sich lohnt, es zu entfernen',
          body: [
            'Entferne es bei Dokumenten, die du auf deinem Gerät aufbewahrst und oft öffnest, oder bevor du ein anderes Werkzeug nutzt: Wenn beim Umwandeln, Extrahieren oder bei der Texterkennung „Dieses PDF hat ein Passwort“ erscheint, entsperre es zuerst hier.',
            'Wenn du das Dokument per E-Mail oder Chat weiterleiten willst, überleg es dir gut: Ohne Passwort kann es jeder öffnen, der es bekommt. Mit [PDF schützen](/proteger-pdf) kannst du ein neues festlegen. Nutze dieses Werkzeug nur mit Dokumenten, die dir gehören oder die du ändern darfst.',
          ],
        },
        {
          h2: 'Dein PDF und dein Passwort verlassen dein Gerät nicht',
          body: [
            'Das Entsperren passiert in deinem Browser: Weder das PDF noch das Passwort werden an einen Server gesendet.',
          ],
        },
      ],
      steps: [
        { name: 'PDF auswählen', text: 'Öffne docusmart.online/de/pdf-entsperren und wähle das geschützte PDF.' },
        { name: 'Passwort eingeben', text: 'Nur wenn das PDF zum Öffnen eins verlangt.' },
        { name: 'Entsperren', text: 'Tippe auf PDF entsperren.' },
        { name: 'Herunterladen', text: 'Prüfe die Kopie ohne Passwort und lade sie herunter.' },
      ],
      faq: [
        ['Kann ich ein PDF öffnen, wenn ich das Passwort nicht kenne?', 'Nein. Um das Passwort zum Öffnen zu entfernen, musst du es kennen. Ohne Passwort entfernen lassen sich dagegen die Einschränkungen für Drucken und Kopieren.'],
        ['Wird das Original-PDF verändert?', 'Nein. Du lädst eine Kopie ohne Passwort herunter; das Original bleibt unverändert.'],
        ['Wird das Passwort irgendwohin gesendet?', 'Nein. Alles passiert in deinem Browser: Weder das PDF noch das Passwort verlassen dein Gerät.'],
      ],
    },
    'hacer-una-foto-tamano-documento': {
      slug: 'passbild-selbst-erstellen',
      title: 'Passbild oder Bewerbungsfoto selbst erstellen, mit weißem Hintergrund | DocuSmart',
      description:
        'Erstelle dein Foto für Reisepass, Visum, Ausweis oder Dienstausweis: 3,5 × 4,5 cm, 2 × 2 Zoll oder eine andere Größe, mit weißem Hintergrund und einem Bogen 10 × 15 cm zum Drucken. Kostenlos und ohne Upload.',
      h1: 'Ein Passbild erstellen',
      lead: 'Für den Reisepass, ein Visum, den Personalausweis oder den Dienstausweis wird ein Foto in genauer Größe verlangt, fast immer mit weißem Hintergrund. Hier machst du es aus einem Handyfoto und hast es fertig zum Verschicken oder Drucken.',
      sections: [
        {
          h2: 'Wofür das gut ist',
          body: [
            'Der Weg ins Fotostudio kostet Zeit, und bei vielen Online-Anträgen musst du das Foto als Datei hochladen. Mit Passbild schneidest du dein Foto im genauen Seitenverhältnis zu, änderst den Hintergrund und bekommst ein JPG, das in der richtigen Größe gedruckt wird, einzeln oder mit mehreren Kopien auf einem Bogen.',
          ],
        },
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [Passbild](/foto-tamano-documento) und tippe, um ein Bild auszuwählen: ein Foto von vorn, mit gutem Licht und freiem Gesicht. Ein Handyfoto reicht.',
            'Wähle unter **Größe** die verlangte aus und rahme das Gesicht ein: Kopf zentriert, mit den Schultern und etwas Platz darüber. Zieh den Rahmen oder tippe auf **Automatisch ausrichten**, damit die KI ihn platziert, wie im Bild. Darunter siehst du, wie es gedruckt wird, zum Beispiel „35 × 45 mm (413 × 531 px bei 300 dpi)“.',
            'Wähle den **Hintergrund** und das **Ergebnis** und tippe auf **Foto erstellen**. Du siehst **So sieht dein Passbild aus**: Prüfe es und tippe auf **Herunterladen**.',
            { tip: 'Findet die automatische Ausrichtung keine Person, sagt sie dir das: Passe den Rahmen von Hand an. Mit **Zurücksetzen** kehrt er an seine Ausgangsposition zurück.' },
          ],
        },
        {
          h2: 'Welche Größe du wählen solltest',
          body: [
            { ul: [
              '**3,5 × 4,5 cm**: die gängigste für Reisepässe und Visa.',
              '**5 × 5 cm (2 × 2 Zoll)**: die für das US-Visum verlangte.',
              '**3 × 4 cm**: viele Ausweise und Karten.',
              '**4 × 5 cm** und **2,5 × 3 cm**: weitere häufige Größen.',
              '**Andere Größe**: Gib die **Breite (mm)** und die **Höhe (mm)** ein, zwischen 10 und 150 mm.',
            ] },
            'Jede Stelle hat ihre eigenen Regeln: Manche verlangen eine bestimmte Größe, einen bestimmten Hintergrund oder Gesichtsausdruck. Prüfe sie, bevor du das Foto erstellst.',
          ],
        },
        {
          h2: 'Der Hintergrund und der Bogen zum Drucken',
          body: [
            { ul: [
              '**Weiß**: Die KI trennt die Person vom Hintergrund und setzt einen weißen ein.',
              '**Farbe**: dasselbe, mit der **Hintergrundfarbe**, die du wählst, zum Beispiel Hellblau.',
              '**Original**: behält den Hintergrund deines Fotos, wenn er schon der verlangte ist.',
            ] },
            'Mit **Weiß**, **Farbe** oder **Automatisch ausrichten** wird beim ersten Mal das KI-Modell (etwa 86 MB) von docusmart.online heruntergeladen und für die nächsten Male in deinem Browser gespeichert. Mit **Original** wird nichts heruntergeladen.',
            'Unter **Ergebnis** liefert **Einzelnes Foto** ein einziges Foto, ideal zum Hochladen in ein Formular. **Bogen 10 × 15 cm** setzt alle Kopien, die auf Fotopapier dieser Größe passen, mit einer feinen Linie zum Ausschneiden: Bei 3,5 × 4,5 cm sind es 8. Beides wird als JPG mit 300 dpi gespeichert, mit der Auflösung in der Datei hinterlegt, damit es in der genauen Größe gedruckt wird.',
            { tip: 'Wähle beim Drucken des Bogens die tatsächliche Größe (100 %) und nicht „An Seite anpassen“, sonst werden die Fotos kleiner oder größer.' },
          ],
        },
        {
          h2: 'Dein Foto verlässt dein Gerät nicht',
          body: [
            'Alles, auch die KI, die den Hintergrund ändert, passiert in deinem Browser: Das Foto wird auf keinen Server hochgeladen. Außerdem werden die versteckten Daten des Fotos (EXIF) entfernt, etwa der GPS-Standort.',
          ],
        },
      ],
      steps: [
        { name: 'Foto auswählen', text: 'Öffne docusmart.online/de/passbild und wähle ein Foto von vorn.' },
        { name: 'Größe wählen', text: '3,5 × 4,5 cm, 5 × 5 cm, 3 × 4 cm oder eine andere, und das Gesicht einrahmen.' },
        { name: 'Hintergrund wählen', text: 'Weiß, farbig oder original, und ob du ein einzelnes Foto oder den Bogen 10 × 15 cm möchtest.' },
        { name: 'Foto erstellen', text: 'Tippe auf Foto erstellen und lade es herunter.' },
      ],
      faq: [
        ['Welche Größe brauche ich?', 'Das hängt vom Dokument und vom Land ab. 3,5 × 4,5 cm ist die gängigste für Reisepässe und Visa; das US-Visum verlangt 5 × 5 cm (2 × 2 Zoll). Prüfe immer die Anforderungen der jeweiligen Stelle.'],
        ['Wie viele Fotos passen auf den Bogen 10 × 15 cm?', 'So viele, wie bei der gewählten Größe darauf passen: Bei 3,5 × 4,5 cm sind es 8. Das Werkzeug zeigt dir vor dem Erstellen, wie viele Kopien es werden.'],
        ['Warum dauert es beim ersten Mal länger?', 'Weil das KI-Modell heruntergeladen wird, das den Hintergrund ändert. Danach bleibt es in deinem Browser gespeichert. Wählst du den Hintergrund Original, wird es nicht heruntergeladen.'],
      ],
    },
    'resumir-un-pdf': {
      slug: 'ein-pdf-zusammenfassen',
      title: 'Ein PDF zusammenfassen: Kernaussagen und Schlüsselwörter, kostenlos | DocuSmart',
      description:
        'Fasse ein PDF, ein Word-Dokument oder einen Text in Sekunden zusammen: Wähle die Länge, sieh dir die Schlüsselwörter an und lade die Zusammenfassung als .txt oder Word herunter. Kostenlos und ohne Upload.',
      h1: 'Ein PDF zusammenfassen',
      lead: 'Ein 30-seitiger Bericht, ein Artikel für den Unterricht, ein langes Protokoll: Mit PDF zusammenfassen holst du die Sätze heraus, die die Kernaussagen enthalten, und entscheidest, was sich ganz zu lesen lohnt.',
      sections: [
        {
          h2: 'Wofür das gut ist',
          body: [
            'Nicht immer hast du Zeit, ein ganzes Dokument zu lesen, nur um zu wissen, worum es geht. Eine Zusammenfassung gibt dir in ein paar Minuten den Überblick, hilft dir beim Wiederholen vor einer Prüfung oder bei der Entscheidung, welche Teile eines Berichts du in Ruhe lesen solltest.',
          ],
        },
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [PDF zusammenfassen](/resumir-pdf) und tippe, um ein PDF, ein Word-Dokument (.docx) oder eine .txt-Datei auszuwählen, oder zieh die Datei auf die Seite. Hast du den Text kopiert, füge ihn unter **Oder füge den Text ein** ein.',
            'Wähle die **Länge der Zusammenfassung** und tippe auf **Zusammenfassen**. In Sekunden erscheint die **Zusammenfassung**, mit der Anzahl der Wörter des Dokuments, wie viele übrig geblieben sind, und der Lesezeit in Minuten, wie im Bild.',
            'Über der Zusammenfassung siehst du die **Schlüsselwörter**. Wähle das **Format**, **Aufzählung** oder **Absätze**, und tippe auf **Kopieren** oder lade sie als **.txt** oder **Word (.docx)** herunter.',
          ],
        },
        {
          h2: 'Welche Länge du wählen solltest',
          body: [
            { ul: [
              '**Kurz**: 3 bis 7 Sätze, um zu wissen, worum es geht.',
              '**Mittel**: 5 bis 15 Sätze, der Ausgangspunkt.',
              '**Lang**: 8 bis 30 Sätze, um genauer zu wiederholen.',
            ] },
            'Die genaue Anzahl hängt vom Umfang des Dokuments ab. Änderst du die Länge nach dem Zusammenfassen, wird die Zusammenfassung sofort aktualisiert, ohne dass du erneut auf **Zusammenfassen** tippen musst.',
          ],
        },
        {
          h2: 'Wie die Zusammenfassung entsteht',
          body: [
            'Es ist eine extraktive Zusammenfassung: DocuSmart wählt die aussagekräftigsten Sätze aus dem Dokument selbst, ohne Text zu erfinden. Es zeigt sie in derselben Reihenfolge wie im Original und lässt die weg, die fast dasselbe wiederholen. Bei einem PDF lässt es außerdem Kopfzeilen, Fußzeilen und Seitenzahlen weg, die sich auf jeder Seite wiederholen.',
            'Es braucht mindestens 20 Wörter; bei weniger weist es dich darauf hin, dass es nicht genug Text zum Zusammenfassen gibt.',
            { tip: 'Nutze sie zur Orientierung, nicht zum Unterschreiben oder Entscheiden: Lies bei einem Vertrag oder einer Rechnung die Teile mit Daten, Beträgen und Bedingungen vollständig.' },
          ],
        },
        {
          h2: 'Wenn das PDF gescannt ist',
          body: [
            'Ein gescanntes PDF enthält keinen Text, nur Bilder der Seiten. DocuSmart erkennt das und bietet dir **Erkennen und zusammenfassen** an: Es liest den Text per OCR in deinem Browser und fasst ihn im selben Schritt zusammen. Willst du zusätzlich den vollständigen Text, nutze [OCR: Text erkennen](/ocr-pdf), und wenn das PDF schon Text enthält, [PDF in Text](/pdf-a-texto).',
          ],
        },
        {
          h2: 'Dein Dokument verlässt dein Gerät nicht',
          body: [
            'Die Zusammenfassung entsteht in deinem Browser: Das Dokument wird weder auf einen Server hochgeladen noch gespeichert. Das ist wichtig bei dem, was man meist zusammenfasst, etwa interne Berichte, Verträge oder Mitschriften.',
          ],
        },
      ],
      steps: [
        { name: 'Dokument auswählen', text: 'Öffne docusmart.online/de/pdf-zusammenfassen und wähle ein PDF, ein Word-Dokument oder eine .txt-Datei, oder füge den Text ein.' },
        { name: 'Länge wählen', text: 'Kurz, Mittel oder Lang.' },
        { name: 'Zusammenfassen', text: 'Tippe auf Zusammenfassen und lies die Kernaussagen und Schlüsselwörter.' },
        { name: 'Speichern', text: 'Kopiere sie oder lade sie als .txt oder Word herunter.' },
      ],
      faq: [
        ['Erfindet es Text?', 'Nein. Es ist eine extraktive Zusammenfassung: Jeder Satz der Zusammenfassung steht im Originaldokument.'],
        ['Funktioniert es mit gescannten PDFs?', 'Ja. Tippe auf Erkennen und zusammenfassen: Der Text wird per OCR in deinem Browser gelesen und im selben Schritt zusammengefasst.'],
        ['Welche Dateien werden unterstützt?', 'PDF, Word (.docx) und .txt. Du kannst den Text auch direkt einfügen.'],
      ],
    },
    'poner-marca-de-agua-a-una-foto': {
      slug: 'wasserzeichen-auf-foto-setzen',
      title: 'Wasserzeichen auf ein Foto setzen: Text oder Logo, kostenlos | DocuSmart',
      description:
        'Setze deinen Namen oder dein Logo auf deine Fotos: in eine Ecke, in die Mitte, diagonal oder gekachelt, in der Größe und Deckkraft, die du willst, auf viele auf einmal. Ohne Upload.',
      h1: 'Ein Wasserzeichen auf ein Foto setzen',
      lead: 'Fotos deiner Produkte, einer Wohnung, die du vermietest, oder deiner Arbeit kursieren in sozialen Netzwerken und Chats. Mit einem Wasserzeichen tragen sie deinen Namen oder dein Logo, und hier setzt du es auf alle auf einmal.',
      sections: [
        {
          h2: 'Wofür das gut ist',
          body: [
            'Ein Wasserzeichen macht klar, wem das Foto gehört, und erschwert es anderen, es als ihr eigenes auszugeben. Es eignet sich auch, um die Kopie eines Dokuments zu kennzeichnen, das du verschickst, zum Beispiel mit „Nur für den Mietantrag“, damit sie nicht für etwas anderes verwendet wird.',
          ],
        },
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [Wasserzeichen auf Bildern](/marca-de-agua-imagen) und tippe, um ein oder mehrere Bilder auszuwählen: JPG, PNG, WebP, HEIC, GIF oder BMP.',
            'Wähle unter **Zeichen** die Option **Text** und gib ihn unter **Text des Wasserzeichens** ein, mit seiner **Farbe**; oder wähle **Logo** und tippe auf **Logo wählen**. Stelle **Position**, **Größe** und **Deckkraft** ein und behalte dabei die Vorschau im Blick, wie im Bild.',
            'Tippe auf **Wasserzeichen anwenden** (bei mehreren Fotos zeigt die Schaltfläche, wie viele es sind). Vergleiche vorher und nachher und lade jedes Bild über seine Schaltfläche oder alle zusammen als ZIP herunter.',
          ],
        },
        {
          h2: 'Wo du es platzierst',
          body: [
            { ul: [
              '**Eine Ecke oder ein Rand**: oben, mittig oder unten, links oder rechts. Voreingestellt ist **Unten rechts**; das stört wenig, lässt sich aber leicht wegschneiden.',
              '**Diagonal**: ein einziges großes Wasserzeichen, schräg in der Mitte des Fotos.',
              '**Gekachelt (wiederholt)**: Das Wasserzeichen wiederholt sich schräg über das ganze Foto. Es ist am schwersten zu entfernen, deshalb wird es bei Produktfotos, Immobilien und Dokumentkopien verwendet.',
            ] },
            'Die **Größe** reicht von 5 % bis 90 % der Fotobreite, die **Deckkraft** von 10 % bis 100 %: Mit weniger Deckkraft wirkt das Wasserzeichen transparenter.',
            { tip: 'Der Text hat einen leichten Schatten in der Gegenfarbe, damit er auf hellen wie auf dunklen Fotos lesbar ist. Du kannst bis zu 80 Zeichen eingeben.' },
          ],
        },
        {
          h2: 'Mit deinem Logo und auf vielen Fotos',
          body: [
            'Das Logo kann PNG, WebP, JPG oder SVG sein; ein PNG mit transparentem Hintergrund sieht am besten aus. Bei mehreren Fotos zeigt die Vorschau das erste, und dasselbe Wasserzeichen wird auf alle angewendet. Da die Größe nach der Breite jedes Bildes berechnet wird, sieht das Wasserzeichen auf großen und kleinen, hoch- und querformatigen Fotos gleich aus.',
            'Jedes Foto behält seine Maße in Pixeln. JPG, PNG und WebP behalten ihr Format, HEIC-Fotos vom iPhone werden als JPG gespeichert und die übrigen Formate als PNG. Sollen sie danach kleiner werden, nutze [Bild komprimieren](/comprimir-imagen). Um ein PDF-Dokument zu kennzeichnen, nutze [PDF-Wasserzeichen](/marca-de-agua-pdf).',
          ],
        },
        {
          h2: 'Deine Fotos verlassen dein Gerät nicht',
          body: [
            'Das Wasserzeichen wird in deinem Browser gesetzt: Weder deine Fotos noch dein Logo werden auf einen Server hochgeladen. Außerdem werden die versteckten Daten des Fotos (EXIF) entfernt, etwa der GPS-Standort.',
          ],
        },
      ],
      steps: [
        { name: 'Fotos auswählen', text: 'Öffne docusmart.online/de/bild-wasserzeichen und wähle ein oder mehrere Bilder.' },
        { name: 'Wasserzeichen erstellen', text: 'Gib den Text ein oder wähle dein Logo.' },
        { name: 'Anpassen', text: 'Wähle Position, Größe und Deckkraft mit Blick auf die Vorschau.' },
        { name: 'Anwenden', text: 'Tippe auf Wasserzeichen anwenden und lade die Bilder herunter.' },
      ],
      faq: [
        ['Kann ich mein Logo verwenden?', 'Ja. Wähle Logo und lade es hoch; ein PNG mit transparentem Hintergrund sieht am besten aus.'],
        ['Welche Position schützt am besten?', 'Gekachelt: Das Wasserzeichen wiederholt sich über das ganze Foto und ist viel schwerer zu entfernen als eines in einer Ecke.'],
        ['Kann ich es auf mehrere Fotos auf einmal setzen?', 'Ja. Wähle sie alle aus: Dasselbe Wasserzeichen wird auf jedes angewendet, und du lädst sie zusammen als ZIP herunter.'],
      ],
    },
    'convertir-un-pdf-a-powerpoint': {
      slug: 'pdf-in-powerpoint-umwandeln',
      title: 'PDF in PowerPoint umwandeln, um es zu präsentieren, kostenlos | DocuSmart',
      description:
        'Wandle ein PDF in PowerPoint (.pptx) um: Jede Seite wird zu einer Folie, die genauso aussieht wie das Original, bereit zum Präsentieren. Kostenlos und ohne die Datei hochzuladen.',
      h1: 'Ein PDF in PowerPoint umwandeln',
      lead: 'Du hast einen Bericht oder eine Unterrichtseinheit als PDF bekommen und musst sie in einer Besprechung präsentieren. Hier wandelst du sie in eine PowerPoint-Präsentation um, mit einer Folie pro Seite.',
      sections: [
        {
          h2: 'Wofür das gut ist',
          body: [
            'Ein PDF lässt sich nicht bequem präsentieren: Man muss zoomen und über die Seite scrollen. In PowerPoint gehst du im Vollbild Folie für Folie weiter und kannst außerdem ein Titelblatt, Notizen für dich oder neue Folien zwischen den Seiten einfügen.',
          ],
        },
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [PDF in PowerPoint](/pdf-a-powerpoint) und tippe, um ein PDF auszuwählen, oder zieh es auf die Seite. Es erscheint mit Namen und Dateigröße in der Liste.',
            'Tippe auf **Konvertieren**. Danach siehst du **Hier ist deine PowerPoint-Präsentation**, mit dem Original-PDF daneben und der .pptx-Datei mit ihrer Dateigröße, wie im Bild.',
            'Ändere auf Wunsch den Namen und tippe auf **Herunterladen**, oder schick sie direkt über **Teilen**, **Google Drive** oder **Dropbox**.',
          ],
        },
        {
          h2: 'Wie die Präsentation aussieht',
          body: [
            { ul: [
              '**Eine Folie pro Seite**: alle Seiten des PDFs, in derselben Reihenfolge.',
              '**Wie das PDF**: Jede Seite wird als Bild eingefügt, daher sehen Schrift, Farben und Layout aus wie im Original.',
              '**Foliengröße**: übernimmt die Form der PDF-Seiten, quer oder hoch. Gibt es Seiten in verschiedenen Formen, gibt die häufigste den Ton an, und die anderen werden zentriert, ohne verzerrt zu werden.',
            ] },
            'Da jede Seite ein Bild ist, lässt sich der Text nicht direkt bearbeiten. Du kannst aber Textfelder, Pfeile oder Markierungen darüberlegen und neue Folien hinzufügen.',
            { tip: 'Wenn du den Text ändern musst, wandle das PDF mit [PDF in Word](/pdf-a-word) um und kopiere von dort, was du auf deinen Folien brauchst.' },
          ],
        },
        {
          h2: 'Wo du sie öffnest',
          body: [
            'Die .pptx-Datei öffnet sich in PowerPoint, Google Slides und LibreOffice Impress. Für den umgekehrten Weg, von einer Präsentation zum PDF, nutze [PowerPoint in PDF](/powerpoint-a-pdf). Und wenn du nur die Seiten als Fotos brauchst, etwa für einen Beitrag, nutze [PDF in JPG](/pdf-a-jpg).',
          ],
        },
        {
          h2: 'Dein PDF verlässt dein Gerät nicht',
          body: [
            'Die Umwandlung passiert in deinem Browser: Das PDF wird auf keinen Server hochgeladen. Das ist wichtig bei internen Berichten, Angeboten oder Unterrichtsmaterial, das noch nicht öffentlich ist.',
          ],
        },
      ],
      steps: [
        { name: 'PDF auswählen', text: 'Öffne docusmart.online/de/pdf-in-powerpoint und wähle die Datei.' },
        { name: 'Konvertieren', text: 'Tippe auf Konvertieren.' },
        { name: 'Prüfen', text: 'Sieh dir das Ergebnis neben dem Original-PDF an.' },
        { name: 'Herunterladen', text: 'Lade die .pptx-Datei herunter oder teile sie.' },
      ],
      faq: [
        ['Kann ich den Text in PowerPoint bearbeiten?', 'Nicht direkt: Jede Seite wird als Bild eingefügt, damit sie genauso aussieht wie im PDF. Du kannst Textfelder und neue Folien darüber hinzufügen.'],
        ['Wie groß sind die Folien?', 'Sie haben die Form der PDF-Seiten: quer, wenn das PDF quer ist, und hoch, wenn es hoch ist.'],
        ['Funktioniert es in Google Slides?', 'Ja. Die .pptx-Datei öffnet sich in PowerPoint, Google Slides und LibreOffice Impress.'],
      ],
    },
    'unir-varios-videos-en-uno': {
      slug: 'mehrere-videos-zusammenfuegen',
      title: 'Mehrere Videos zu einem zusammenfügen, kostenlos und ohne Wasserzeichen | DocuSmart',
      description:
        'Füge bis zu 20 Videos zu einem einzigen MP4 zusammen, in der Reihenfolge, die du wählst, mit dem Ton jedes Videos an seiner Stelle. Kostenlos, ohne Wasserzeichen und ohne Upload.',
      h1: 'Mehrere Videos zu einem zusammenfügen',
      lead: 'Die Clips einer Reise, die Teile einer abgebrochenen Aufnahme oder mehrere Takes einer Präsentation: Mit Videos zusammenfügen setzt du sie hintereinander und hast am Ende eine einzige Datei.',
      sections: [
        {
          h2: 'Wofür das gut ist',
          body: [
            'Zehn einzelne Videos per Chat zu verschicken ist umständlich, und sie kommen durcheinander an. Ein einziges Video lässt sich verschicken, hochladen und am Stück ansehen, in der Reihenfolge, die du festgelegt hast.',
          ],
        },
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [Videos zusammenfügen](/unir-videos) und tippe auf **Videos auswählen**, um zwei oder mehr auszuwählen: MP4, MOV oder WebM. Jedes erscheint mit Namen und Dateigröße in der Liste. Um weitere hinzuzufügen, nutze **Weitere Dateien hinzufügen**.',
            'Bring sie mit den Pfeilen nach oben und unten in die richtige Reihenfolge, wie im Bild: Das erste in der Liste ist der Anfang des Videos. Mit dem X entfernst du eines aus der Liste.',
            'Tippe auf **Videos zusammenfügen**. Danach siehst du **Fertig**, mit einem Player, um das Ergebnis zu prüfen, bevor du es über **Herunterladen** speicherst.',
          ],
        },
        {
          h2: 'Wie das Video aussieht',
          body: [
            { ul: [
              '**Format**: eine einzige MP4-Datei.',
              '**Bildgröße**: die des ersten Videos in der Liste, bis zu 1080 Pixel hoch. Videos mit einer anderen Form werden ohne Verzerrung angepasst, mit schwarzen Balken.',
              '**Ton**: Jedes Video behält seinen an seiner Stelle. Hat eines keinen Ton, bleibt dieser Abschnitt stumm, und der Rest bleibt synchron.',
              '**Anzahl**: bis zu 20 Videos auf einmal.',
            ] },
            'Da das erste Video die Form des Ergebnisses bestimmt, setz eines mit der gewünschten Ausrichtung an den Anfang: hochkant für Storys, quer für einen Bildschirm oder Fernseher.',
            { tip: 'Die Videos werden einzeln neu kodiert, daher kann das Zusammenfügen mehrerer langer Videos ein paar Minuten dauern. Lass den Tab offen, während du den Fortschritt verfolgst; wenn du es dir anders überlegst, stoppt **Abbrechen** den Vorgang.' },
          ],
        },
        {
          h2: 'Vor und nach dem Zusammenfügen',
          body: [
            'Hat ein Clip am Anfang oder Ende ein paar Sekunden zu viel, schneide ihn vorher mit [Audio oder Video schneiden](/recortar-audio-video) zu. Und ist das zusammengefügte Video zu groß für WhatsApp oder E-Mail, verkleinere es danach mit [Video komprimieren](/comprimir-video).',
          ],
        },
        {
          h2: 'Deine Videos verlassen dein Gerät nicht',
          body: [
            'Die Videos werden in deinem Browser zusammengefügt: Sie werden auf keinen Server hochgeladen, und das Ergebnis hat kein Wasserzeichen. Du musst weder ein Konto anlegen noch ein Videoschnittprogramm installieren.',
          ],
        },
      ],
      steps: [
        { name: 'Videos auswählen', text: 'Öffne docusmart.online/de/videos-zusammenfuegen und wähle zwei oder mehr Videos.' },
        { name: 'Sortieren', text: 'Nutze die Pfeile: Das erste in der Liste ist der Anfang.' },
        { name: 'Zusammenfügen', text: 'Tippe auf Videos zusammenfügen und prüfe das Ergebnis im Player.' },
        { name: 'Herunterladen', text: 'Lade das MP4 herunter oder teile es.' },
      ],
      faq: [
        ['Wie viele Videos kann ich zusammenfügen?', 'Bis zu 20 auf einmal.'],
        ['Gerät der Ton aus dem Takt?', 'Nein. Jedes Video behält seinen Ton an seiner Stelle, und Videos ohne Ton bleiben stumm.'],
        ['Kann ich Hochkant- und Quervideos zusammenfügen?', 'Ja. Das Ergebnis übernimmt die Form des ersten, und die anderen werden ohne Verzerrung angepasst, mit schwarzen Balken.'],
      ],
    },
    'convertir-un-video-en-gif': {
      slug: 'video-in-gif-umwandeln',
      title: 'Video in ein animiertes GIF umwandeln, kostenlos und ohne Wasserzeichen | DocuSmart',
      description:
        'Mach ein animiertes GIF aus einem bis zu 30 Sekunden langen Ausschnitt eines Videos: Wähle Anfang, Ende, Breite und Flüssigkeit. Kostenlos, ohne Wasserzeichen und ohne Upload.',
      h1: 'Ein Video in ein GIF umwandeln',
      lead: 'Eine Reaktion für den Chat, eine kurze Anleitung für eine E-Mail oder eine Animation für eine Präsentation: Mit Video in GIF wählst du den Moment im Video und machst daraus ein GIF, das sich von selbst wiederholt.',
      sections: [
        {
          h2: 'Wofür das gut ist',
          body: [
            'Ein GIF spielt von selbst ab und wiederholt sich endlos, ohne Play-Taste, fast überall, wo man ein Bild einfügen kann: in Chats, E-Mails, Dokumenten oder Präsentationen. Dafür hat es keinen Ton und eignet sich für kurze Ausschnitte.',
          ],
        },
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [Video in GIF](/video-a-gif) und wähle ein Video: MP4, MOV oder WebM. Du siehst Namen, Dateigröße, Dauer und Maße sowie einen Player.',
            'Gib den Ausschnitt unter **Anfang** und **Ende** ein und wähle die **GIF-Breite** und die **Flüssigkeit**, wie im Bild. Darunter siehst du die **Länge des Ausschnitts**.',
            'Tippe auf **GIF erstellen**. Danach siehst du **Fertig** mit dem GIF schon in Bewegung; lade es über **Herunterladen** herunter.',
          ],
        },
        {
          h2: 'Den Ausschnitt wählen',
          body: [
            'Das **Ende** steht anfangs auf der Gesamtdauer des Videos. Gib die Zeiten als **1:23** (eine Minute und 23 Sekunden) ein oder als **1:23.5**, wenn du eine halbe Sekunde mehr brauchst. Kennst du die genaue Sekunde nicht, spiel das Video ab, halte an der Stelle an und tippe auf **Start hier setzen** oder **Ende hier setzen**.',
            'Ein GIF kann bis zu 30 Sekunden lang sein. Ist der Ausschnitt länger, werden seine ersten 30 Sekunden verwendet, und das Werkzeug weist dich vor dem Erstellen darauf hin.',
          ],
        },
        {
          h2: 'Breite und Flüssigkeit',
          body: [
            { ul: [
              '**320 px**: am kleinsten, für Chats und E-Mails.',
              '**480 px**: voreingestellt.',
              '**640 px**: schärfer, aber größer.',
              '**10 Bilder/s** ist voreingestellt; **15 Bilder/s** wirkt flüssiger und ist größer.',
            ] },
            'Die Höhe wird automatisch berechnet, ohne das Bild zu verzerren. Ist das Video schmaler als die gewählte Breite, behält das GIF die Breite des Videos: Es wird nicht vergrößert. Jedes Einzelbild nutzt bis zu 256 Farben, das Maximum des GIF-Formats, daher können weiche Verläufe etwas stufig wirken.',
            { tip: 'Ein GIF ist viel größer als ein Video derselben Länge. Wird deins zu groß, kürze den Ausschnitt, geh auf 320 px herunter oder bleib bei 10 Bildern/s. Liegt das Video auf der Seite, richte es vorher mit [Video drehen](/girar-video) aus.' },
          ],
        },
        {
          h2: 'Dein Video verlässt dein Gerät nicht',
          body: [
            'Das GIF wird in deinem Browser erstellt: Das Video wird auf keinen Server hochgeladen, und das Ergebnis hat kein Wasserzeichen. Wenn du einen Ausschnitt des Videos mit Ton willst, nutze [Audio oder Video schneiden](/recortar-audio-video).',
          ],
        },
      ],
      steps: [
        { name: 'Video auswählen', text: 'Öffne docusmart.online/de/video-in-gif und wähle das Video.' },
        { name: 'Ausschnitt festlegen', text: 'Gib Anfang und Ende ein oder setze sie während der Wiedergabe.' },
        { name: 'Breite und Flüssigkeit wählen', text: '320, 480 oder 640 px und 10 oder 15 Bilder pro Sekunde.' },
        { name: 'GIF erstellen', text: 'Tippe auf GIF erstellen und lade es herunter.' },
      ],
      faq: [
        ['Wie lang darf das GIF sein?', 'Bis zu 30 Sekunden. Wählst du einen längeren Ausschnitt, werden seine ersten 30 Sekunden verwendet.'],
        ['Hat das GIF Ton?', 'Nein: Das GIF-Format speichert keinen Ton. Für einen Ausschnitt mit Ton schneide das Video zu.'],
        ['Wiederholt es sich von selbst?', 'Ja. Das GIF wiederholt sich endlos, ohne Wasserzeichen.'],
      ],
    },
    'comparar-dos-textos': {
      slug: 'zwei-texte-vergleichen',
      title: 'Zwei Texte vergleichen und die Unterschiede finden, kostenlos | DocuSmart',
      description:
        'Füge zwei Versionen eines Textes ein und sieh, was hinzugefügt und was gelöscht wurde, Wort für Wort oder Zeile für Zeile, zusammen oder nebeneinander. Kostenlos und ohne deine Texte zu senden.',
      h1: 'Zwei Texte vergleichen',
      lead: 'Du bekommst einen Vertrag, einen Aufsatz oder eine E-Mail „mit ein paar Änderungen“ zurück, aber niemand sagt, welche. Mit Texte vergleichen fügst du beide Versionen ein und siehst jeden Unterschied an seiner Stelle markiert.',
      sections: [
        {
          h2: 'Wofür das gut ist',
          body: [
            'Zwei Versionen nebeneinander zu lesen und nach Änderungen zu suchen ist mühsam, und eine Zahl oder ein einzelnes Wort rutscht leicht durch. Der Vergleich findet sie alle, sogar ein Komma oder einen Buchstaben.',
          ],
        },
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [Texte vergleichen](/comparar-textos). Füge die alte Version unter **Originaltext** und die neue unter **Geänderter Text** ein. Du kannst auch auf jeder Seite **Datei öffnen** nutzen, um eine .txt-Datei, ein Word-Dokument (.docx) oder ein PDF zu laden.',
            'Wähle **Nach Wörtern** oder **Nach Zeilen** und aktiviere bei Bedarf **Groß-/Kleinschreibung ignorieren**, **Leerzeichen ignorieren** oder **Akzente ignorieren**. Tippe dann auf **Texte vergleichen**.',
            'Unter **Unterschiede** erscheint Gelöschtes rot durchgestrichen und Hinzugefügtes grün, wie im Bild. Oben siehst du, wie viele Wörter hinzugefügt und wie viele gelöscht wurden, und den Prozentsatz der Ähnlichkeit.',
            { tip: 'Hast du die Texte vertauscht eingefügt, bringt **Tauschen** sie an die richtige Stelle.' },
          ],
        },
        {
          h2: 'Welche Optionen du wählen solltest',
          body: [
            { ul: [
              '**Nach Wörtern**: zeigt, welche Wörter sich in jedem Satz geändert haben. Das ist am besten für Verträge, Hausarbeiten und E-Mails.',
              '**Nach Zeilen**: markiert ganze Zeilen, die sich geändert haben. Gut für Listen, Daten oder Code.',
              '**Groß-/Kleinschreibung ignorieren** und **Leerzeichen ignorieren**: damit eine Änderung von „Zahlung“ zu „zahlung“ oder ein Leerzeichen zu viel nicht als Unterschied zählen.',
              '**Akzente ignorieren**: „Müller“ und „Muller“ zählen als gleich. Das ñ (etwa im Spanischen) wird aber beachtet, weil es ein eigener Buchstabe ist.',
            ] },
            'Hast du schon verglichen, aktualisiert sich das Ergebnis von selbst, wenn du eine Option änderst. Und wenn sich ein Wort nur in wenigen Buchstaben ändert, zum Beispiel „Mieter“ zu „Mietern“, wird nur der Buchstabe markiert, der sich geändert hat.',
          ],
        },
        {
          h2: 'Das Ergebnis ansehen und speichern',
          body: [
            'Unter **Ansicht** zeigt **Zusammen** einen einzigen Text mit den Änderungen an ihrer Stelle, und **Nebeneinander** stellt beide Versionen in Spalten dar, mit nummerierten Zeilen und jeder geänderten Zeile gegenüber ihrem Ersatz. Gibt es zwischen den Texten keinen Unterschied, siehst du **Die beiden Texte sind identisch.**',
            'Mit **Unterschiede kopieren** kopierst du das Ergebnis als Text, mit Gelöschtem zwischen [- -] und Hinzugefügtem zwischen {+ +}, um es in eine E-Mail oder ein Dokument einzufügen.',
            { tip: 'Für zwei Versionen eines PDFs gibt es außerdem [PDF vergleichen](/comparar-pdf), das dir sagt, auf welcher Seite jede Änderung steht. Ist das PDF gescannt, enthält es keinen Text, und Datei öffnen weist dich darauf hin, es zuerst per OCR zu erkennen.' },
          ],
        },
        {
          h2: 'Deine Texte verlassen dein Gerät nicht',
          body: [
            'Der Vergleich passiert in deinem Browser: Die Texte werden weder an einen Server gesendet noch gespeichert. Das ist wichtig bei dem, was man am häufigsten vergleicht, etwa Verträge, Angebote oder noch nicht abgegebene Arbeiten.',
          ],
        },
      ],
      steps: [
        { name: 'Texte einfügen', text: 'Öffne docusmart.online/de/texte-vergleichen und füge den Originaltext und den geänderten ein, oder öffne die Dateien.' },
        { name: 'Optionen wählen', text: 'Nach Wörtern oder nach Zeilen und, falls gewünscht, Groß-/Kleinschreibung, Leerzeichen oder Akzente ignorieren.' },
        { name: 'Vergleichen', text: 'Tippe auf Texte vergleichen.' },
        { name: 'Prüfen', text: 'Gelöschtes erscheint rot durchgestrichen und Hinzugefügtes grün, zusammen oder nebeneinander.' },
      ],
      faq: [
        ['Was bedeutet der Prozentsatz der Ähnlichkeit?', 'Er gibt an, welcher Anteil der Wörter in beiden Texten gleich ist. 100 % heißt identisch; je niedriger, desto mehr Änderungen.'],
        ['Kann ich Word- oder PDF-Dateien vergleichen?', 'Ja: Mit Datei öffnen lädst du auf jeder Seite eine .docx-Datei oder ein PDF mit Text. Für PDFs gibt es außerdem PDF vergleichen.'],
        ['Werden meine Texte an einen Server gesendet?', 'Nein. Der Vergleich passiert in deinem Browser, und die Texte verlassen dein Gerät nicht.'],
      ],
    },
  },
  alts: {
    'quitar-la-contrasena-de-un-pdf': [
      'PDF entsperren abgeschlossen: das geschützte PDF und die Kopie ohne Passwort nebeneinander, mit dem Hinweis, dass es sich jetzt ohne Passwort und ohne Einschränkungen öffnet, und der Schaltfläche Herunterladen.',
    ],
    'hacer-una-foto-tamano-documento': [
      'Passbild mit der Größe 3,5 × 4,5 cm, dem Rahmen über dem Gesicht, der Druckgröße von 413 × 531 px bei 300 dpi, dem Hintergrund Weiß und dem Bogen 10 × 15 cm mit 8 Kopien.',
    ],
    'resumir-un-pdf': [
      'PDF zusammenfassen mit der Zusammenfassung eines Berichts: wie viele Wörter er hatte und wie viele übrig sind, die Schlüsselwörter, die Zusammenfassung als Aufzählung und die Schaltflächen Kopieren, .txt und Word.',
    ],
    'poner-marca-de-agua-a-una-foto': [
      'Wasserzeichen auf Bildern mit zwei Fotos in der Liste, dem Text © Dein Name gekachelt, den Schiebereglern für Größe und Deckkraft, der Vorschau und der Schaltfläche Auf 2 Bilder anwenden.',
    ],
    'convertir-un-pdf-a-powerpoint': [
      'PDF in PowerPoint: links das 3-seitige Original-PDF und rechts die PPTX-Präsentation mit ihrer Dateigröße, unter dem Titel Hier ist deine PowerPoint-Präsentation, mit dem Dateinamen und der Schaltfläche Herunterladen.',
    ],
    'unir-varios-videos-en-uno': [
      'Videos zusammenfügen mit drei Videos in der Liste (Ankunft, Strand und Abendessen), Pfeilen, um jedes nach oben oder unten zu verschieben, dem Bereich zum Hinzufügen weiterer Dateien und der Schaltfläche Videos zusammenfügen.',
    ],
    'convertir-un-video-en-gif': [
      'Video in GIF mit einem geladenen Video, der ausgewählten Breite von 480 px und der Flüssigkeit von 10 Bildern/s, dem Ausschnitt von 0:02 bis 0:05 mit seiner Länge und der Schaltfläche GIF erstellen.',
    ],
    'comparar-dos-textos': [
      'Texte vergleichen: zwei Versionen einer Mietvertragsklausel und unter Unterschiede dreißig rot durchgestrichen und sechzig grün, mit der Übersicht der hinzugefügten und gelöschten Wörter, dem Prozentsatz der Ähnlichkeit und der Schaltfläche Unterschiede kopieren.',
    ],
  },
}
