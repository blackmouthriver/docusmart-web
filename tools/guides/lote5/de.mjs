// Guías del lote 5 en alemán (W-101) y textos alternativos de sus capturas.
export default {
  guides: {
    'reducir-el-peso-de-una-foto': {
      slug: 'dateigroesse-eines-fotos-reduzieren',
      title: 'Dateigröße eines Fotos verkleinern, kostenlos und ohne Upload | DocuSmart',
      description:
        'Verkleinere JPG-, PNG-, WebP- oder HEIC-Fotos für E-Mail, WhatsApp oder ein Formular, das weniger als 200 KB verlangt. Kostenlos, mehrere auf einmal.',
      h1: 'Die Dateigröße eines Fotos verkleinern',
      lead: 'Ein Handyfoto kann 4 oder 5 MB groß sein: zu viel für eine E-Mail, eine Webseite oder das Portal, das nur Dateien bis 200 KB annimmt. Hier machst du es kleiner, ohne dass man den Unterschied sieht.',
      sections: [
        {
          h2: 'Wofür das gut ist',
          body: [
            'Kleinere Fotos sind schneller verschickt, belegen weniger Platz auf dem Handy und lassen eine Webseite schneller laden. Außerdem setzen viele Online-Anträge eine Höchstgröße für das Foto oder das eingescannte Dokument, und wenn du darüber liegst, kommst du nicht weiter.',
          ],
        },
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [Bild komprimieren](/comprimir-imagen) und tippe, um ein oder mehrere Bilder auszuwählen: JPG, PNG, WebP, HEIC, GIF oder BMP. Du kannst später weitere hinzufügen; jedes erscheint mit seiner Dateigröße in der Liste.',
            'Wähle die **Komprimierungsstufe**, das **Format** und, falls eine bestimmte Dateigröße verlangt wird, die **Maximale Größe**, wie im Bild. Tippe dann auf **Komprimieren** (bei mehreren Fotos zeigt die Schaltfläche, wie viele es sind).',
            'Du siehst das Foto vorher und nachher und wie viel kleiner es geworden ist, zum Beispiel „Von 3,8 MB auf 420 KB (89 % kleiner)“. Lade jedes Bild über seine Schaltfläche herunter oder, bei mehreren, alle zusammen als ZIP.',
          ],
        },
        {
          h2: 'Welche Stufe du wählen solltest',
          body: [
            { ul: [
              '**Niedrig**: kaum ein sichtbarer Unterschied; die ursprünglichen Maße des Fotos bleiben erhalten.',
              '**Empfohlen**: ein guter Kompromiss; das Foto wird auf höchstens 2560 px an der längsten Seite gebracht, ideal zum Verschicken oder Posten.',
              '**Maximal**: am kleinsten; höchstens 1600 px an der längsten Seite, für E-Mail oder WhatsApp.',
              '**Benutzerdefiniert**: Du stellst die **Qualität** mit einem Schieberegler ein, von 10 % bis 100 %.',
            ] },
            'Ist ein Foto schon optimiert und lässt sich nicht weiter verkleinern, gibt dir DocuSmart das Original zurück, statt einer Kopie, die genauso groß oder größer ist.',
          ],
        },
        {
          h2: 'Wenn eine genaue Dateigröße verlangt wird',
          body: [
            'Unter **Maximale Größe** wählst du 50 KB, 100 KB, 200 KB, 500 KB oder 1 MB, oder **Andere**, um die verlangten KB selbst einzugeben. DocuSmart senkt zuerst die Qualität und, wenn das nicht reicht, auch die Maße des Bildes, bis es passt. Kann ein Foto diese Größe nicht erreichen, ohne zu sehr zu leiden, sagt dir DocuSmart, welches es ist, damit du ein höheres Limit versuchen kannst.',
            'Unter **Format** behält **Wie das Original** jedes Bild in seinem Format: Ein PNG bleibt ein PNG und damit auch sein transparenter Hintergrund. **JPG** wird in Formularen am häufigsten akzeptiert, und **WebP** ist noch kleiner und eignet sich für Webseiten.',
            { tip: 'Brauchst du eine Größe in Pixeln (zum Beispiel 1080 Pixel Breite), nutze zuerst [Bildgröße ändern](/redimensionar-imagen) und komprimiere das Bild danach.' },
          ],
        },
        {
          h2: 'Deine Fotos verlassen dein Gerät nicht',
          body: [
            'Die Komprimierung passiert in deinem Browser: Die Fotos werden auf keinen Server hochgeladen. Außerdem werden beim Komprimieren die versteckten Daten des Fotos (EXIF) entfernt, etwa der GPS-Standort, den du niemandem schicken musst.',
          ],
        },
      ],
      steps: [
        { name: 'Fotos auswählen', text: 'Öffne docusmart.online/de/bild-komprimieren und wähle ein oder mehrere Bilder.' },
        { name: 'Stufe wählen', text: 'Niedrig, Empfohlen, Maximal oder Benutzerdefiniert und, falls verlangt, eine maximale Größe.' },
        { name: 'Komprimieren', text: 'Tippe auf Komprimieren und vergleiche vorher und nachher.' },
        { name: 'Herunterladen', text: 'Lade jedes Bild einzeln oder alle zusammen als ZIP herunter.' },
      ],
      faq: [
        ['Wie viel kleiner wird das Foto?', 'Das hängt vom Foto ab. Mit der Stufe Empfohlen wird ein Handyfoto meist um 60 % bis 90 % kleiner.'],
        ['Sieht man den Unterschied?', 'Mit den Stufen Niedrig und Empfohlen mit bloßem Auge kaum. Die Stufe Maximal verkleinert außerdem die Maße, auf 1600 px an der längsten Seite.'],
        ['Kann ich mehrere Fotos auf einmal komprimieren?', 'Ja. Wähle sie alle aus: Sie werden mit denselben Optionen komprimiert, und du lädst sie zusammen als ZIP herunter.'],
      ],
    },
    'recortar-una-foto': {
      slug: 'foto-zuschneiden',
      title: 'Foto zuschneiden: quadratisch, 16:9 oder frei, kostenlos | DocuSmart',
      description:
        'Schneide ein Foto auf 1:1 für dein Profil, auf 16:9 für ein Titelbild oder frei zu, indem du den Rahmen ziehst. Kostenlos und ohne Qualitätsverlust.',
      h1: 'Ein Foto zuschneiden',
      lead: 'Überflüssiges am Rand entfernen, ein Foto quadratisch für dein Profil machen oder es an das Format eines Titelbilds anpassen: Mit Bild zuschneiden wählst du den Rahmen und behältst nur diesen Teil.',
      sections: [
        {
          h2: 'Wofür das gut ist',
          body: [
            'Ein Foto ist selten perfekt gerahmt: Da ist ein Stück Tisch, ein Finger in der Ecke oder zu viel Himmel. Und viele Plattformen verlangen eine bestimmte Form, etwa ein quadratisches Profilbild oder ein breites Titelbild. Beim Zuschneiden bestimmst du genau, welcher Teil zu sehen ist, und nebenbei wird das Foto kleiner, weil es weniger Pixel hat.',
          ],
        },
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [Bild zuschneiden](/recortar-imagen) und tippe, um ein Bild auszuwählen. Du siehst seinen Namen und seine Maße in Pixeln und über dem Foto einen Rahmen.',
            'Wähle ein **Seitenverhältnis** oder lass es auf **Frei**, und pass den Rahmen an, indem du seine Kanten, seine Ecken oder den ganzen Rahmen ziehst, wie im Bild. Darunter siehst du, wie groß das Ergebnis in Pixeln wird. Hast du dich vertan, zentriert **Zurücksetzen** den Rahmen wieder.',
            'Tippe auf **Bild zuschneiden**. Vergleiche das Foto vorher und nachher und lade es herunter.',
          ],
        },
        {
          h2: 'Welches Seitenverhältnis du nehmen solltest',
          body: [
            { ul: [
              '**1:1** (quadratisch): Profilbilder in WhatsApp, Instagram und den meisten sozialen Netzwerken.',
              '**16:9**: Titelbilder, Video-Vorschaubilder und breite Bildschirme. **9:16** ist dasselbe im Hochformat, für Storys.',
              '**4:3** und **3:4**: die Formate von Papierabzügen und vielen Kameras.',
              '**Frei**: Der Rahmen nimmt jede gewünschte Form an, um nur einen Rand zu entfernen.',
            ] },
            'Bei einem festen Seitenverhältnis passt sich beim Verschieben einer Kante die andere von selbst an, damit die Form gleich bleibt. So musst du nichts ausrechnen: Du verschiebst den Rahmen einfach, bis das Wichtige drin ist, zum Beispiel dein Gesicht in der Mitte des Profilbilds.',
            { tip: 'Brauchst du danach eine genaue Größe wie 1080 × 1080 px, schneide zuerst auf 1:1 zu und nutze dann [Bildgröße ändern](/redimensionar-imagen).' },
          ],
        },
        {
          h2: 'Ohne Qualitätsverlust',
          body: [
            'Beim Zuschneiden wird nur der Teil außerhalb des Rahmens entfernt: Was du behältst, bleibt in seiner Auflösung erhalten und wird nicht stärker als nötig komprimiert. Ist die Datei danach noch zu groß, kannst du sie mit [Bild komprimieren](/comprimir-imagen) verkleinern.',
          ],
        },
        {
          h2: 'Dein Foto verlässt dein Gerät nicht',
          body: [
            'Alles passiert in deinem Browser: Das Foto wird auf keinen Server hochgeladen. Außerdem werden die versteckten Daten des Fotos (EXIF) entfernt, etwa der GPS-Standort.',
          ],
        },
      ],
      steps: [
        { name: 'Foto auswählen', text: 'Öffne docusmart.online/de/bild-zuschneiden und wähle das Bild.' },
        { name: 'Seitenverhältnis wählen', text: 'Frei, 1:1, 16:9 oder ein anderes.' },
        { name: 'Rahmen anpassen', text: 'Zieh die Kanten, die Ecken oder den ganzen Rahmen.' },
        { name: 'Zuschneiden', text: 'Tippe auf Bild zuschneiden und lade das Ergebnis herunter.' },
      ],
      faq: [
        ['Welches Seitenverhältnis nehme ich für ein Profilbild?', '1:1, das quadratische. Für Titelbilder und Videos 16:9, für Storys 9:16.'],
        ['Verliert das Foto beim Zuschneiden an Qualität?', 'Nein: Nur der Teil außerhalb des Rahmens wird entfernt, der Rest behält seine Auflösung.'],
        ['Kann ich mehrere Fotos auf einmal zuschneiden?', 'Nein: Es wird Foto für Foto zugeschnitten, weil jedes seinen eigenen Rahmen braucht.'],
      ],
    },
    'convertir-un-word-a-pdf': {
      slug: 'word-in-pdf-umwandeln',
      title: 'Word in PDF umwandeln, kostenlos, ohne Office und Anmeldung | DocuSmart',
      description:
        'Wandle ein Word-Dokument (.docx) in ein PDF um, mit Überschriften, Tabellen, Bildern und Seitenzahlen, am Handy oder Computer. Kostenlos und ohne Upload.',
      h1: 'Ein Word-Dokument in PDF umwandeln',
      lead: 'Ein PDF sieht auf jedem Gerät gleich aus, und niemand ändert es aus Versehen. Deshalb wird es für Lebensläufe, Hausarbeiten und Anträge verlangt. Hier wandelst du dein Word-Dokument um, ohne Office installiert zu haben.',
      sections: [
        {
          h2: 'Wofür das gut ist',
          body: [
            'Ein Word-Dokument kann je nach Programm, Version oder den Schriftarten auf dem Gerät, das es öffnet, anders aussehen: Tabellen verrutschen, Seitenumbrüche ändern sich. Ein PDF bleibt, wie es ist. Wandle das Dokument um, bevor du einen Lebenslauf verschickst, eine Hausarbeit abgibst oder etwas in ein Portal hochlädst.',
          ],
        },
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [Word in PDF](/word-a-pdf) und tippe, um ein Word-Dokument (.docx) auszuwählen, oder zieh es auf die Seite. Es erscheint mit Name und Dateigröße in der Liste.',
            'Tippe auf **Konvertieren**. Nach wenigen Sekunden siehst du **So sieht dein PDF aus**, mit der Vorschau des Ergebnisses neben dem Originaldokument, wie im Bild.',
            'Prüfe die Seiten, ändere auf Wunsch den Namen und tippe auf **Herunterladen**, oder schick es direkt über **Teilen**, **Google Drive** oder **Dropbox**.',
          ],
        },
        {
          h2: 'Was erhalten bleibt',
          body: [
            { ul: [
              '**Seite**: Format, Ränder, Kopfzeile und Fußzeile mit der Seitenzahl.',
              '**Text**: Überschriften, Farben, Hervorhebungen, Einzüge und Zeilenabstand.',
              '**Listen und Tabellen**: Aufzählungszeichen und Nummerierung sowie Tabellen mit ihren Breiten, verbundenen Zellen und Hintergründen.',
              '**Bilder**: in ihrer Größe.',
            ] },
            'Für den Text werden freie Schriftarten mit denselben Maßen wie Calibri und Times New Roman verwendet, sodass Zeilen und Seiten fast an derselben Stelle umbrechen. Diagramme, SmartArt und Bilder, die frei um den Text herum liegen, können anders aussehen: Prüfe diese Seiten in der Vorschau.',
            { tip: 'Es funktioniert nur mit .docx (Word 2007 und neuer). Ist deine Datei ein altes .doc, öffne sie in Word und speichere sie als .docx.' },
          ],
        },
        {
          h2: 'Und umgekehrt',
          body: [
            'Hast du ein PDF und musst es in Word bearbeiten, nutze [PDF in Word](/pdf-a-word). Und ist das fertige PDF zu groß für eine E-Mail oder ein Portal, verkleinere es mit [PDF komprimieren](/comprimir-pdf).',
          ],
        },
        {
          h2: 'Dein Dokument verlässt dein Gerät nicht',
          body: [
            'Die Umwandlung passiert in deinem Browser: Das Dokument wird auf keinen Server hochgeladen. Das ist wichtig bei dem, was meistens in PDF umgewandelt wird, etwa Verträge, Lebensläufe oder noch nicht abgegebene Arbeiten.',
          ],
        },
      ],
      steps: [
        { name: 'Word-Datei auswählen', text: 'Öffne docusmart.online/de/word-in-pdf und wähle das .docx-Dokument.' },
        { name: 'Konvertieren', text: 'Tippe auf Konvertieren.' },
        { name: 'Prüfen', text: 'Sieh dir die PDF-Vorschau neben dem Original an.' },
        { name: 'Herunterladen', text: 'Lade das PDF herunter oder teile es.' },
      ],
      faq: [
        ['Sieht es genauso aus wie in Word?', 'Sehr ähnlich: Ränder, Kopfzeilen, Tabellen, Listen und Bilder bleiben erhalten. Diagramme, SmartArt und frei liegende Bilder können anders aussehen.'],
        ['Funktioniert es mit .doc-Dateien?', 'Nein, nur mit .docx. Öffne die .doc-Datei in Word und speichere sie als .docx.'],
        ['Brauche ich Office?', 'Nein. DocuSmart wandelt das Dokument in deinem Browser um, am Handy oder am Computer.'],
      ],
    },
    'convertir-un-excel-a-pdf': {
      slug: 'excel-in-pdf-umwandeln',
      title: 'Excel in PDF umwandeln, jedes Blatt als Tabelle, kostenlos | DocuSmart',
      description:
        'Wandle eine Excel-Arbeitsmappe (.xlsx) in ein PDF um: Jedes Blatt wird zu einer Tabelle mit Kopfzeile auf jeder Seite. Kostenlos und ohne Installation.',
      h1: 'Eine Excel-Datei in PDF umwandeln',
      lead: 'Für ein Angebot, eine Inventarliste oder einen Bericht, den niemand ändern soll, ist ein PDF am besten. Hier wandelst du deine Excel-Arbeitsmappe um, und jedes Blatt wird zu einer Tabelle, die sich gut lesen und drucken lässt.',
      sections: [
        {
          h2: 'Wofür das gut ist',
          body: [
            'Eine Tabelle lässt sich aus Versehen ändern, und in einem anderen Programm passen die Spalten manchmal nicht auf die Seite oder der Ausdruck wird abgeschnitten. In einem PDF stehen die Zahlen fest und sehen auf jedem Gerät gleich aus, ideal für ein Angebot, eine Preisliste oder einen Bericht.',
          ],
        },
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [Excel in PDF](/excel-a-pdf) und tippe, um eine Excel-Arbeitsmappe (.xlsx) auszuwählen, oder zieh sie auf die Seite.',
            'Tippe auf **Konvertieren**. Nach wenigen Sekunden siehst du **So sieht dein PDF aus**, mit der Vorschau neben der Originaldatei, wie im Bild.',
            'Prüfe die Seiten, ändere auf Wunsch den Namen und tippe auf **Herunterladen**, oder schick es direkt über **Teilen**, **Google Drive** oder **Dropbox**.',
          ],
        },
        {
          h2: 'Wie jedes Blatt aussieht',
          body: [
            { ul: [
              '**Eine Tabelle pro Blatt**: Jedes Blatt der Arbeitsmappe wird im PDF zu einer Tabelle.',
              '**Kopfzeile auf jeder Seite**: Geht die Tabelle über mehrere Seiten, wird die Zeile mit den Überschriften oben wiederholt, damit du nicht zurückblättern musst, um zu sehen, was in welcher Spalte steht.',
              '**Breite Blätter**: Bei mehr als 6 Spalten nutzt das PDF Seiten im Querformat und bei mehr als 10 eine kleinere Schrift, damit alles passt.',
              '**Zahlen**: Gespeichert werden die Werte (die Ergebnisse der Formeln), mit rechtsbündigen Zahlen.',
            ] },
            'Farben, Rahmen und Diagramme aus Excel werden nicht übernommen: Das PDF zeigt die Daten in einer übersichtlichen Tabelle.',
            { tip: 'Hat ein Blatt sehr viele Spalten, kopiere zuerst nur die, die du zeigen musst, in ein anderes Blatt. Das PDF lässt sich dann viel besser lesen.' },
          ],
        },
        {
          h2: 'Weitere Excel-Umwandlungen',
          body: [
            'Hast du die Tabelle als PDF und brauchst sie in Excel, um zu summieren oder zu filtern, nutze [PDF in Excel](/pdf-a-excel). Und verlangt ein Programm oder eine Plattform die Daten als CSV, nutze [Excel in CSV](/excel-a-csv).',
          ],
        },
        {
          h2: 'Deine Daten verlassen dein Gerät nicht',
          body: [
            'Die Umwandlung passiert in deinem Browser: Die Arbeitsmappe wird auf keinen Server hochgeladen. Das ist wichtig bei dem, was meist in einer Tabelle steht, etwa Preise, Gehaltsabrechnungen oder Kundendaten.',
          ],
        },
      ],
      steps: [
        { name: 'Excel-Datei auswählen', text: 'Öffne docusmart.online/de/excel-in-pdf und wähle die .xlsx-Arbeitsmappe.' },
        { name: 'Konvertieren', text: 'Tippe auf Konvertieren.' },
        { name: 'Prüfen', text: 'Sieh dir in der Vorschau an, wie jedes Blatt aussieht.' },
        { name: 'Herunterladen', text: 'Lade das PDF herunter oder teile es.' },
      ],
      faq: [
        ['Was passiert, wenn das Blatt sehr breit ist?', 'Bei mehr als 6 Spalten nutzt das PDF Seiten im Querformat, bei mehr als 10 eine kleinere Schrift.'],
        ['Bleiben die Formeln erhalten?', 'Ihre Ergebnisse bleiben erhalten. Farben, Rahmen und Diagramme werden nicht übernommen.'],
        ['Funktioniert es mit alten .xls-Dateien?', 'Nein, nur mit .xlsx. Öffne die Datei in Excel und speichere sie als .xlsx.'],
      ],
    },
    'llenar-un-formulario-pdf': {
      slug: 'pdf-formular-ohne-drucken-ausfuellen',
      title: 'PDF-Formular ohne Drucken ausfüllen, kostenlos | DocuSmart',
      description:
        'Fülle die Felder eines PDF-Formulars am Handy oder Computer aus, speichere deine Antworten und reduziere das Formular zum Versenden. Kostenlos und ohne Upload.',
      h1: 'Ein PDF-Formular ohne Drucken ausfüllen',
      lead: 'Anträge, Anmeldungen, Änderungen deiner Daten: Viele Formulare kommen als PDF mit Feldern zum Ausfüllen. Hier füllst du sie am Bildschirm aus, ohne Drucken und Scannen, und machst sie versandfertig.',
      sections: [
        {
          h2: 'Wofür das gut ist',
          body: [
            'Ein Formular auszudrucken, von Hand auszufüllen und einzuscannen kostet Zeit, und die Handschrift ist manchmal schwer zu lesen. Hat das PDF ausfüllbare Felder, kannst du die Antworten direkt eintippen, prüfen, ob nichts fehlt, und es in wenigen Minuten verschicken.',
          ],
        },
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [PDF-Formular ausfüllen](/llenar-formulario-pdf) und tippe, um das PDF-Formular auszuwählen. DocuSmart findet die Felder, sagt dir, wie viele es sind, und markiert sie auf der Seite.',
            'Gib deine Antworten in der Liste der Felder ein, die nach Seiten sortiert ist, wie im Bild. Tippst du auf einen Kasten auf der Seite, öffnet sich das passende Feld, und umgekehrt. Pflichtfelder haben ein Sternchen, und unten siehst du, wie viele Felder schon eine Antwort haben.',
            'Wenn du es verschicken willst, aktiviere **Formular reduzieren** und tippe auf **Formular ausfüllen**. Du siehst **So sieht dein Formular aus**: Prüfe es und lade es herunter.',
            { tip: 'Fehlt ein Pflichtfeld, sagt dir DocuSmart, welche fehlen, bevor du das Formular unvollständig verschickst.' },
          ],
        },
        {
          h2: 'Welche Felder sich ausfüllen lassen',
          body: [
            { ul: [
              '**Textfelder**: Namen, Adressen, Daten. Hat das Feld eine Zeichengrenze, siehst du, wie viele Zeichen du schon verwendet hast.',
              '**Kontrollkästchen**: zum Aktivieren oder Deaktivieren.',
              '**Optionen**: Du wählst eine von mehreren; mit **Auswahl aufheben** ist das Feld wieder leer.',
              '**Dropdown-Listen**: **— Wähle eine Option —** steht da, bis du etwas auswählst.',
            ] },
            'Es funktioniert mit PDF-Formularen mit ausfüllbaren Feldern (AcroForm), und das sind die allermeisten. Hat das PDF keine Felder, sagt dir DocuSmart das, und du kannst sie mit **Felder erstellen** selbst anlegen oder mit [PDF bearbeiten](/editar-pdf) darüberschreiben.',
          ],
        },
        {
          h2: 'Reduzieren, speichern und erneut ausfüllen',
          body: [
            '**Reduzieren** macht die Antworten zu einem festen Teil des Dokuments: Sie sehen in jedem PDF-Reader gleich aus und lassen sich nicht mehr ändern. Das empfehlen wir zum Versenden. Reduzierst du es nicht, bleibt das Formular bearbeitbar, und du kannst es später hier oder in jedem PDF-Reader fertig ausfüllen.',
            'Mit **Antworten speichern** lädst du eine Datei mit deinen Eingaben herunter, und mit **Antworten laden** setzt du sie wieder in dasselbe Formular ein. Das ist praktisch für Formulare, die du jeden Monat oder jedes Semester ausfüllst. Muss es auch unterschrieben werden, mach das danach mit [PDF unterschreiben](/firmar-pdf).',
          ],
        },
        {
          h2: 'Deine Daten verlassen dein Gerät nicht',
          body: [
            'Das Formular und deine Antworten werden in deinem Browser verarbeitet; nichts wird auf einen Server hochgeladen. Das ist wichtig, denn ein Formular fragt oft nach deiner Ausweisnummer, deiner Adresse oder deinen Gesundheitsdaten.',
          ],
        },
      ],
      steps: [
        { name: 'Formular öffnen', text: 'Öffne docusmart.online/de/pdf-formular-ausfuellen und wähle das PDF.' },
        { name: 'Antworten eingeben', text: 'Fülle jedes Feld aus; Pflichtfelder haben ein Sternchen.' },
        { name: 'Reduzieren', text: 'Aktiviere Formular reduzieren, wenn du es verschicken willst.' },
        { name: 'Speichern', text: 'Tippe auf Formular ausfüllen und lade das PDF herunter.' },
      ],
      faq: [
        ['Was bedeutet Reduzieren?', 'Dass die Antworten fest im Dokument stehen und sich nicht mehr ändern lassen. Ohne Reduzieren bleibt das Formular bearbeitbar.'],
        ['Was mache ich, wenn das PDF keine Felder hat?', 'Du kannst sie mit Felder erstellen selbst anlegen oder mit PDF bearbeiten darüberschreiben.'],
        ['Kann ich später weiter ausfüllen?', 'Ja, wenn du es nicht reduzierst. Du kannst deine Antworten auch in einer Datei speichern und wieder laden.'],
      ],
    },
    'sacar-las-imagenes-de-un-pdf': {
      slug: 'bilder-aus-einem-pdf-extrahieren',
      title: 'Bilder aus einem PDF in Originalqualität extrahieren | DocuSmart',
      description:
        'Hol die Fotos, Logos und Grafiken aus einem PDF, jede einzeln und ohne Qualitätsverlust. Wähle die gewünschten aus und lade sie als ZIP herunter. Kostenlos.',
      h1: 'Bilder aus einem PDF extrahieren',
      lead: 'Ein Produktfoto aus einem Katalog, das Logo auf einem Dokument, ein Grundriss in einem Bericht: Mit Bilder extrahieren holst du sie genau so heraus, wie sie im PDF stecken, ohne unscharfe Screenshots.',
      sections: [
        {
          h2: 'Wofür das gut ist',
          body: [
            'Ein Screenshot verliert Auflösung und nimmt mit, was drumherum ist. Beim Extrahieren bekommst du die Originaldatei, die ins PDF eingefügt wurde, in ihrer echten Größe, bereit für eine Präsentation, eine Webseite oder einen Beitrag. Und hat das PDF viele Fotos, holst du alle auf einmal heraus, statt sie einzeln abzufotografieren.',
          ],
        },
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [Bilder aus PDF extrahieren](/extraer-imagenes-pdf) und tippe, um ein PDF auszuwählen. Du siehst eine Vorschau seiner Seiten.',
            'Tippe auf **Bilder suchen**. Alle Fotos und Grafiken darin erscheinen, jeweils mit der Seite, von der sie stammen, ihren Maßen, ihrem Format und ihrer Dateigröße, wie im Bild.',
            'Tippe die gewünschten an, um sie auszuwählen, oder nutze **Alle auswählen**. Lade sie einzeln über ihre Schaltfläche herunter oder alle ausgewählten zusammen als ZIP.',
          ],
        },
        {
          h2: 'Qualität und Verzierungen',
          body: [
            { ul: [
              '**JPEG-Fotos**: identisch mit dem Original, unverändert kopiert.',
              '**Alle anderen**: werden als PNG gespeichert, das keine Qualität verliert.',
              '**Kleine Bilder**: Die Option, Symbole, Aufzählungszeichen und Verzierungen unter 40 px zu überspringen, ist schon aktiviert, damit sie die Liste nicht füllen. Deaktiviere sie, wenn du gerade ein Symbol suchst.',
            ] },
            'Verwendet ein Bild ein ungewöhnliches Format, das der Browser nicht umwandeln kann (JPEG 2000, Fax oder JBIG2), sagt dir DocuSmart, wie viele es sind. Über den Ergebnissen siehst du außerdem, wie viele Bilder im ZIP gespeichert werden.',
            { tip: 'Es erscheint nichts? Ist das PDF ein gescanntes Dokument, besteht jede Seite aus einem einzigen großen Bild: Nutze dafür [PDF in JPG](/pdf-a-jpg).' },
          ],
        },
        {
          h2: 'Nur die Fotos oder die ganze Seite?',
          body: [
            'Bilder extrahieren holt nur heraus, was darin steckt, ohne den Text. Willst du die ganze Seite mit ihrem Layout als Bild, nutze [PDF in JPG](/pdf-a-jpg). Und sind die extrahierten Fotos groß, verkleinere sie mit [Bild komprimieren](/comprimir-imagen).',
          ],
        },
        {
          h2: 'Dein PDF verlässt dein Gerät nicht',
          body: [
            'Alles passiert in deinem Browser: Das PDF wird auf keinen Server hochgeladen. Beachte das Urheberrecht: Nutze Bilder aus eigenen Dokumenten oder aus solchen, die du verwenden darfst.',
          ],
        },
      ],
      steps: [
        { name: 'PDF auswählen', text: 'Öffne docusmart.online/de/bilder-aus-pdf-extrahieren und wähle die Datei.' },
        { name: 'Bilder suchen', text: 'Tippe auf Bilder suchen.' },
        { name: 'Gewünschte auswählen', text: 'Tippe sie an oder nutze Alle auswählen.' },
        { name: 'Herunterladen', text: 'Einzeln oder alle zusammen als ZIP.' },
      ],
      faq: [
        ['Verlieren die Bilder an Qualität?', 'Nein. JPEG-Fotos sind identisch mit dem Original, alle anderen werden als PNG gespeichert, das keine Qualität verliert.'],
        ['Warum erscheint bei einem gescannten PDF nichts?', 'Weil jede gescannte Seite ein einziges Bild ist. Nutze dafür PDF in JPG.'],
        ['Was ist der Unterschied zu PDF in JPG?', 'PDF in JPG macht aus jeder ganzen Seite ein Bild; Bilder extrahieren holt nur die Fotos und Grafiken heraus, die darin stecken.'],
      ],
    },
    'leer-un-codigo-qr': {
      slug: 'qr-code-scannen',
      title: 'QR-Code mit der Kamera oder aus einem Foto lesen | DocuSmart',
      description:
        'Lies einen QR-Code mit der Kamera von Handy oder Computer oder aus einem Foto, Screenshot oder PDF. Du siehst vorher, wohin er führt. Kostenlos, ohne App.',
      h1: 'Einen QR-Code lesen',
      lead: 'Ein QR-Code auf einem Plakat, auf einem Restauranttisch oder in einem Screenshot, den dir jemand im Chat geschickt hat: Hier liest du ihn im Browser, ohne eine App zu installieren, und siehst, was er enthält, bevor du irgendetwas öffnest.',
      sections: [
        {
          h2: 'Wofür das gut ist',
          body: [
            'Nicht jedes Handy liest QR-Codes mit der Kamera, und ein Computer fast nie. Außerdem ist der Code oft nicht vor dir, sondern in einem Foto, einem Screenshot oder einem PDF. Mit QR-Code lesen liest du ihn in jedem dieser Fälle.',
          ],
        },
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [QR-Code lesen](/leer-codigo-qr). Bei **Kamera** tippst du auf **Kamera öffnen** und richtest sie auf den Code; beim ersten Mal fragt der Browser um Erlaubnis, sie zu nutzen. Bei **Aus Bild** tippst du auf **Bild oder PDF wählen** und wählst das Foto, den Screenshot oder das Dokument.',
            'Der Code wird automatisch gelesen. Du siehst, welche Art von Daten er enthält (**URL**, **Text**, **WLAN**, **Kontakt**, **E-Mail**, **Telefon** und andere), und seinen Inhalt, wie im Bild.',
            'Nutze die passende Schaltfläche: **Link öffnen**, **Kopieren**, **Passwort kopieren** bei einem WLAN oder **Kontakt speichern (.vcf)**. Um einen weiteren zu lesen, tippe auf **Weiteren QR-Code lesen**.',
            { tip: 'Du kannst auch einen Screenshot mit einem QR-Code einfügen (Strg+V), ohne ihn vorher als Datei zu speichern.' },
          ],
        },
        {
          h2: 'Bevor du einen Link öffnest',
          body: [
            'Ein QR-Code kann zu jeder beliebigen Seite führen, deshalb öffnet DocuSmart sie nie von selbst. Zuerst zeigt es dir **Dieser Link führt zu:** mit dem Namen der Website, damit du prüfen kannst, ob es die erwartete ist, und warnt dich, wenn der Link nicht verschlüsselt ist (http) oder die Domain Buchstaben aus anderen Alphabeten verwendet, die eine andere Website nachahmen können.',
            { ul: [
              'Sei misstrauisch bei QR-Codes, die an öffentlichen Orten über andere geklebt wurden.',
              'Gib keine Passwörter oder Zahlungsdaten auf einer Seite ein, zu der dich ein QR-Code geführt hat, wenn du nicht sicher bist, dass es die richtige ist.',
            ] },
          ],
        },
        {
          h2: 'WLAN, Kontakte und geschützte QR-Codes',
          body: [
            'Bei einem **WLAN**-QR-Code siehst du den Netzwerknamen und kannst das Passwort kopieren; der Browser kann sich nicht für dich verbinden, also fügst du es in deinen WLAN-Einstellungen ein. Wurde der Code mit DocuSmart erstellt und hat ein Passwort, wirst du danach gefragt, um den Inhalt zu sehen. Um eigene Codes zu erstellen, nutze [QR-Codes erstellen und lesen](/crear-codigo-qr).',
          ],
        },
        {
          h2: 'Das Bild verlässt dein Gerät nicht',
          body: [
            'Der Code wird in deinem Browser gelesen: Weder das Kamerabild noch deine Fotos werden an einen Server gesendet. Die QR-Codes, die du liest, landen im Verlauf, der nur in diesem Browser gespeichert wird.',
          ],
        },
      ],
      steps: [
        { name: 'Leser öffnen', text: 'Öffne docusmart.online/de/qr-code-lesen.' },
        { name: 'Quelle wählen', text: 'Kamera, um auf den Code zu zielen, oder Aus Bild für ein Foto, einen Screenshot oder ein PDF.' },
        { name: 'Inhalt prüfen', text: 'Sieh dir die Art der Daten an und, bei einem Link, zu welcher Website er führt.' },
        { name: 'Nutzen', text: 'Öffne den Link, kopiere den Text oder speichere den Kontakt.' },
      ],
      faq: [
        ['Muss ich eine App installieren?', 'Nein. Es funktioniert im Browser auf deinem Handy oder Computer.'],
        ['Kann ich einen QR-Code aus einem Foto oder PDF lesen?', 'Ja. Wähle Aus Bild und dann das Foto, den Screenshot oder das PDF, oder füge den Screenshot mit Strg+V ein.'],
        ['Ist es sicher, den Link eines QR-Codes zu öffnen?', 'Bevor du ihn öffnest, zeigen wir dir, zu welcher Website er führt. Sei misstrauisch, wenn nach deinen Daten oder einer Zahlung gefragt wird.'],
      ],
    },
    'abrir-un-archivo-rar-o-zip': {
      slug: 'rar-oder-zip-datei-oeffnen',
      title: 'RAR-, ZIP- oder 7Z-Datei ohne Programme öffnen | DocuSmart',
      description:
        'Entpacke RAR-, ZIP-, 7Z-, TAR- oder GZ-Dateien im Browser, auch mit Passwort. Wähle aus, was du brauchst, und lade es herunter. Kostenlos und ohne Installation.',
      h1: 'Eine RAR- oder ZIP-Datei öffnen',
      lead: 'Jemand hat dir eine RAR- oder ZIP-Datei geschickt, und dein Handy oder dein Arbeitscomputer öffnet sie nicht. Hier entpackst du sie im Browser, siehst, was drin ist, und holst nur heraus, was du brauchst.',
      sections: [
        {
          h2: 'Wofür das gut ist',
          body: [
            'Komprimierte Dateien bündeln viele Dokumente in einer einzigen, aber um sie zu nutzen, musst du sie öffnen. Auf einem Handy oder einem Computer, auf dem du keine Programme installieren darfst, ist das oft ein Problem, vor allem bei RAR und 7Z.',
          ],
        },
        {
          h2: 'Schritt für Schritt',
          body: [
            'Öffne [RAR, ZIP und 7Z entpacken](/descomprimir-archivos) und tippe, um ein Archiv zu öffnen: ZIP, RAR, 7Z, TAR, GZ, ISO, CAB und mehr. Ist es in mehrere Teile aufgeteilt (.001, .002 …), wähle alle auf einmal aus.',
            'Du siehst die Liste der enthaltenen Dateien mit ihrer Größe, wie im Bild. Alle sind ausgewählt: Entferne den Haken bei denen, die du nicht willst, oder nutze **Alle** und **Keine**.',
            'Tippe auf **Dateien entpacken** (oder **3 ausgewählte entpacken**, wenn du nicht alle willst). Lade jede Datei über ihre Schaltfläche herunter oder alle zusammen als ZIP, mit ihren Ordnern. PDFs, Bilder und Textdateien kannst du vorher über das Augensymbol ansehen.',
          ],
        },
        {
          h2: 'Wenn es ein Passwort hat',
          body: [
            'Ist die Datei geschützt, zeigt dir DocuSmart **Diese Datei hat ein Passwort** an und fragt vor dem Entpacken nach dem **Passwort**. Bei 7Z-Dateien, die auch die Dateinamen verbergen, fragt es zuerst danach, um dir die Liste zeigen zu können.',
            { tip: 'Ist das Passwort falsch, sagt es dir das, und du kannst es noch einmal eingeben. Achte auf Groß- und Kleinschreibung: Sie zählt.' },
          ],
        },
        {
          h2: 'Welche Formate es öffnet',
          body: [
            { ul: [
              '**ZIP**: das gängigste; auch Windows und Handys öffnen es.',
              '**RAR** (auch RAR5) und **7Z**: die, für die man normalerweise WinRAR oder 7-Zip braucht.',
              '**TAR**, **GZ**, **BZ2**, **XZ** und **TAR.GZ**: häufig bei Software-Downloads und Backups.',
            ] },
            'Die Engine ist 7-Zip, dieselbe wie in der Desktop-Anwendung. Ist die Datei sehr groß, denk daran, dass alles im Arbeitsspeicher des Browsers verarbeitet wird. Für den umgekehrten Weg, also um Dateien in ein ZIP zu packen, nutze [Dateien komprimieren (ZIP und 7Z)](/comprimir-archivos).',
          ],
        },
        {
          h2: 'Deine Dateien verlassen dein Gerät nicht',
          body: [
            'Alles wird in deinem Browser entpackt: Die Datei wird auf keinen Server hochgeladen. Öffne sie nur, wenn du weißt, woher sie kommt: Ein Archiv kann Programme enthalten, und daran ändert sich nichts, wenn du es hier öffnest.',
          ],
        },
      ],
      steps: [
        { name: 'Datei auswählen', text: 'Öffne docusmart.online/de/dateien-entpacken und wähle die RAR-, ZIP- oder 7Z-Datei.' },
        { name: 'Passwort eingeben', text: 'Nur wenn die Datei eins hat.' },
        { name: 'Auswählen, was du brauchst', text: 'Lass die gewünschten Dateien ausgewählt.' },
        { name: 'Entpacken', text: 'Tippe auf Dateien entpacken und lade sie herunter.' },
      ],
      faq: [
        ['Welche Formate kann ich öffnen?', 'Unter anderem RAR (auch RAR5), ZIP, 7Z, TAR, GZ, BZ2, XZ und TAR.GZ.'],
        ['Funktioniert es mit passwortgeschützten Dateien?', 'Ja, wenn du das Passwort kennst.'],
        ['Kann ich eine RAR-Datei erstellen?', 'Nein: Das RAR-Format ist proprietär. Um ein neues Archiv zu erstellen, nutze ZIP oder 7Z in Dateien komprimieren.'],
      ],
    },
  },
  alts: {
    'reducir-el-peso-de-una-foto': [
      'Bild komprimieren mit zwei Fotos in der Liste, der Stufe Empfohlen, dem Format Wie das Original, der ausgewählten maximalen Größe von 200 KB und der Schaltfläche 2 Bilder komprimieren.',
    ],
    'recortar-una-foto': [
      'Bild zuschneiden mit dem ausgewählten Seitenverhältnis 1:1, dem quadratischen Rahmen über dem Foto eines Dokuments, dem Ergebnis von 1200 × 1200 px, der Schaltfläche Zurücksetzen und der Schaltfläche Bild zuschneiden.',
    ],
    'convertir-un-word-a-pdf': [
      'Word in PDF: der Fortschrittsbericht vorher und nachher, mit Titel, Aufzählungspunkten, einer Tabelle mit blauer Kopfzeile und der Seitenzahl in der Fußzeile, umgewandelt in ein 1-seitiges PDF.',
    ],
    'convertir-un-excel-a-pdf': [
      'Excel in PDF: ein Angebot mit den Spalten Produkt, Menge, Einzelpreis und Gesamt, umgewandelt in eine Tabelle in einem 1-seitigen PDF mit rechtsbündigen Zahlen.',
    ],
    'llenar-un-formulario-pdf': [
      'PDF-Formular ausfüllen: die Seite mit den markierten Feldern und daneben Name, Ausweisnummer und Stadt bereits ausgefüllt, der Hinweis, dass die E-Mail fehlt, die Option Formular reduzieren und die Schaltfläche Formular ausfüllen.',
    ],
    'sacar-las-imagenes-de-un-pdf': [
      'Bilder extrahieren mit dem auf Seite 1 gefundenen Foto, 1200×1600 im JPG-Format, zum Herunterladen ausgewählt.',
    ],
    'leer-un-codigo-qr': [
      'QR lesen aus Bild: Der gelesene Code ist eine URL, https://docusmart.online, mit dem Hinweis Dieser Link führt zu: docusmart.online und den Schaltflächen Link öffnen und Kopieren.',
    ],
    'abrir-un-archivo-rar-o-zip': [
      'RAR, ZIP und 7Z entpacken mit geöffneter documentos.zip: 5 von 5 Dateien ausgewählt, darunter ein Fotoordner und zwei PDFs, die Schaltflächen Alle und Keine sowie die Schaltfläche Dateien entpacken.',
    ],
  },
}
