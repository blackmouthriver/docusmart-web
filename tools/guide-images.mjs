// Capturas dentro de cada guía (W-100). `section` es el índice de la sección y `after` el bloque
// tras el cual va la imagen (las traducciones tienen las mismas secciones y bloques que el
// español). `shot` es <herramienta>/<paso> de tools/guide-shots.mjs. `alt` describe lo que se ve
// (no "imagen de…") en los 12 idiomas.

import { LOTE_4 } from './guides/lote4/index.mjs'
import { LOTE_5 } from './guides/lote5/index.mjs'
import { LOTE_6 } from './guides/lote6/index.mjs'

export const GUIDE_IMAGES = {
  'unir-pdf-en-el-celular': [
    {
      section: 2,
      after: 0,
      shot: 'unir-pdf/lista',
      alt: {
        es: 'Unir PDF con tres archivos en la lista (contrato, recibo y formulario), flechas para cambiar el orden y el botón Unir 3 PDFs.',
        en: 'Merge PDF with three files in the list (contract, receipt and form), arrows to change the order and the Merge 3 PDFs button.',
        pt: 'Juntar PDF com três arquivos na lista (contrato, recibo e formulário), setas para mudar a ordem e o botão para juntar os 3 PDFs.',
        fr: "Fusionner PDF avec trois fichiers dans la liste (contrat, reçu et formulaire), des flèches pour changer l'ordre et le bouton pour fusionner les 3 PDF.",
        it: "Unisci PDF con tre file nell'elenco (contratto, ricevuta e modulo), frecce per cambiare l'ordine e il pulsante per unire i 3 PDF.",
        de: 'PDF zusammenfügen mit drei Dateien in der Liste (Vertrag, Quittung und Formular), Pfeilen zum Umsortieren und der Schaltfläche zum Zusammenfügen der 3 PDFs.',
        ca: "Unir PDF amb tres fitxers a la llista (contracte, rebut i formulari), fletxes per canviar l'ordre i el botó per unir els 3 PDF.",
        eu: 'PDFak elkartu tresna zerrendan hiru fitxategirekin (kontratua, ordainagiria eta inprimakia), ordena aldatzeko geziekin eta 3 PDFak elkartzeko botoiarekin.',
        ru: 'Объединение PDF: в списке три файла (договор, квитанция и анкета), стрелки для изменения порядка и кнопка объединения 3 PDF.',
        ja: 'PDF 結合ツール。リストに 3 つのファイル（契約書・領収書・申込書）があり、順番を変える矢印と 3 つの PDF を結合するボタンがあります。',
        ko: 'PDF 병합 도구. 목록에 파일 세 개(계약서, 영수증, 신청서)가 있고, 순서를 바꾸는 화살표와 PDF 3개를 병합하는 버튼이 있습니다.',
        zh: '合并 PDF：列表中有三个文件（合同、收据和表格），有调整顺序的箭头和合并 3 个 PDF 的按钮。',
      },
    },
    {
      section: 2,
      after: 1,
      shot: 'unir-pdf/resultado',
      alt: {
        es: 'Resultado de Unir PDF: a la izquierda los tres PDF elegidos y a la derecha el PDF unido de 6 páginas, con el nombre del archivo y el botón Descargar.',
        en: 'Merge PDF result: the three chosen PDFs on the left and the merged 6-page PDF on the right, with the file name and the Download button.',
        pt: 'Resultado de Juntar PDF: à esquerda os três PDFs escolhidos e à direita o PDF unido de 6 páginas, com o nome do arquivo e o botão Baixar.',
        fr: 'Résultat de la fusion : à gauche les trois PDF choisis et à droite le PDF fusionné de 6 pages, avec le nom du fichier et le bouton Télécharger.',
        it: 'Risultato di Unisci PDF: a sinistra i tre PDF scelti e a destra il PDF unito di 6 pagine, con il nome del file e il pulsante Scarica.',
        de: 'Ergebnis: links die drei gewählten PDFs, rechts das zusammengefügte PDF mit 6 Seiten, darunter der Dateiname und die Schaltfläche Herunterladen.',
        ca: "Resultat d'Unir PDF: a l'esquerra els tres PDF triats i a la dreta el PDF unit de 6 pàgines, amb el nom del fitxer i el botó Baixa.",
        eu: 'Emaitza: ezkerrean aukeratutako hiru PDFak eta eskuinean 6 orriko PDF elkartua, fitxategiaren izenarekin eta Deskargatu botoiarekin.',
        ru: 'Результат объединения: слева три выбранных PDF, справа объединённый PDF на 6 страниц, имя файла и кнопка «Скачать».',
        ja: '結合の結果。左に選んだ 3 つの PDF、右に結合された 6 ページの PDF があり、ファイル名とダウンロードボタンが表示されています。',
        ko: '병합 결과. 왼쪽에 고른 PDF 세 개, 오른쪽에 6페이지로 합쳐진 PDF가 있고 파일 이름과 다운로드 버튼이 보입니다.',
        zh: '合并结果：左侧是选择的三个 PDF，右侧是合并后的 6 页 PDF，下方是文件名和下载按钮。',
      },
    },
  ],
  'pasar-fotos-a-pdf': [
    {
      section: 1,
      after: 0,
      shot: 'imagen-a-pdf/fotos',
      alt: {
        es: 'Imagen a PDF con dos fotos de documentos en la lista y las opciones de tamaño de página, orientación y márgenes.',
        en: 'Image to PDF with two document photos in the list and the page size, orientation and margin options.',
        pt: 'Imagem para PDF com duas fotos de documentos na lista e as opções de tamanho da página, orientação e margens.',
        fr: "Image en PDF avec deux photos de documents dans la liste et les options de format de page, d'orientation et de marges.",
        it: "Immagine in PDF con due foto di documenti nell'elenco e le opzioni di formato pagina, orientamento e margini.",
        de: 'Bild zu PDF mit zwei Dokumentfotos in der Liste und den Optionen für Seitenformat, Ausrichtung und Ränder.',
        ca: 'Imatge a PDF amb dues fotos de documents a la llista i les opcions de mida de pàgina, orientació i marges.',
        eu: 'Irudia PDFra, zerrendan dokumentuen bi argazkirekin eta orri-tamaina, orientazio eta marjinen aukerekin.',
        ru: 'Изображение в PDF: в списке две фотографии документов и настройки размера страницы, ориентации и полей.',
        ja: '画像を PDF に変換。リストに書類の写真が 2 枚あり、ページサイズ・向き・余白のオプションがあります。',
        ko: '이미지를 PDF로. 목록에 문서 사진 두 장이 있고 페이지 크기, 방향, 여백 옵션이 있습니다.',
        zh: '图片转 PDF：列表中有两张文件照片，还有页面大小、方向和页边距选项。',
      },
    },
  ],
  // Guía de SECOP II (W-176), solo en español: la misma captura de Comprimir PDF, en el paso 2.
  'preparar-un-pdf-para-secop-ii': [
    {
      section: 2,
      after: 0,
      shot: 'comprimir-pdf/resultado',
      alt: {
        es: 'Comprimir PDF terminado: un escaneo pasa de 180 KB a 62 KB (66 % menos), con la vista previa de las dos versiones lado a lado.',
      },
    },
  ],
  // Guía de la cédula (W-176), solo en español: la captura de Escanear documento, en el paso 1.
  'cedula-por-ambas-caras-en-una-hoja': [
    {
      section: 1,
      after: 1,
      shot: 'escanear-documento/bordes',
      alt: {
        es: 'Escanear documento: foto de una hoja sobre una mesa con las cuatro esquinas detectadas y los filtros Documento, B/N, Gris y Color.',
      },
    },
  ],
  // Guía del correo (W-176), solo en español: el PDF unido, en el paso 3.
  'enviar-documentos-por-correo-sin-que-reboten': [
    {
      section: 3,
      after: 0,
      shot: 'unir-pdf/resultado',
      alt: {
        es: 'Resultado de Unir PDF: a la izquierda los tres PDF elegidos y a la derecha el PDF unido de 6 páginas, con el nombre del archivo y el botón Descargar.',
      },
    },
  ],
  // Guía del arriendo (W-176), solo en español: la marca de agua, en el paso 3.
  'documentos-para-arriendo-en-un-solo-pdf': [
    {
      section: 3,
      after: 0,
      shot: 'marca-de-agua-pdf/resultado',
      alt: {
        es: 'Antes y después de la marca de agua: la página con la palabra CONFIDENCIAL en diagonal, en azul claro, sobre el texto.',
      },
    },
  ],
  // Guía de legalizar gastos (W-176), solo en español: la captura de Escanear documento, en el paso 1.
  'legalizar-gastos-con-recibos-en-un-pdf': [
    {
      section: 1,
      after: 0,
      shot: 'escanear-documento/bordes',
      alt: {
        es: 'Escanear documento: foto de una hoja sobre una mesa con las cuatro esquinas detectadas y los filtros Documento, B/N, Gris y Color.',
      },
    },
  ],
  // Guía de los soportes de la hoja de vida (W-176), solo en español: Dividir PDF, en el paso 2.
  'soportes-de-la-hoja-de-vida-para-una-convocatoria': [
    {
      section: 2,
      after: 0,
      shot: 'dividir-pdf/elegir',
      alt: {
        es: 'Dividir PDF con el modo Elegir páginas: las páginas 2 y 3 marcadas en azul entre las miniaturas y el botón Extraer páginas.',
      },
    },
  ],
  // Guía de los certificados para la declaración de renta (W-129), solo en español: Descomprimir archivos, en el paso 1.
  'certificados-para-la-declaracion-de-renta-en-un-pdf': [
    {
      section: 1,
      after: 0,
      shot: 'descomprimir-archivos/contenido',
      alt: {
        es: 'Descomprimir archivos con documentos.zip abierto: 5 de 5 archivos elegidos, entre ellos una carpeta de fotos y dos PDF, los botones Todos y Ninguno, y el botón Extraer archivos.',
      },
    },
  ],
  // Guía de los documentos para una solicitud de visa (W-129), solo en español: Escanear documento, en el paso 1.
  'documentos-para-una-solicitud-de-visa-en-pdf': [
    {
      section: 1,
      after: 0,
      shot: 'escanear-documento/bordes',
      alt: {
        es: 'Escanear documento: foto de una hoja sobre una mesa con las cuatro esquinas detectadas y los filtros Documento, B/N, Gris y Color.',
      },
    },
  ],
  // Guía para enviar una incapacidad médica (W-129), solo en español: Unir PDF, en el paso 2.
  'enviar-una-incapacidad-medica-en-pdf': [
    {
      section: 2,
      after: 0,
      shot: 'unir-pdf/lista',
      alt: {
        es: 'Unir PDF con tres archivos en la lista (contrato, recibo y formulario), flechas para cambiar el orden y el botón Unir 3 PDFs.',
      },
    },
  ],
  // Guía de los documentos para una matrícula (W-129), solo en español: Imagen a PDF, en el paso 2.
  'documentos-para-la-matricula-en-pdf': [
    {
      section: 2,
      after: 0,
      shot: 'imagen-a-pdf/fotos',
      alt: {
        es: 'Imagen a PDF con dos fotos de documentos en la lista y las opciones de tamaño de página, orientación y márgenes.',
      },
    },
  ],
  'reducir-tamano-pdf': [
    {
      section: 2,
      after: 0,
      shot: 'comprimir-pdf/resultado',
      alt: {
        es: 'Comprimir PDF terminado: un escaneo pasa de 180 KB a 62 KB (66 % menos), con la vista previa de las dos versiones lado a lado.',
        en: 'Compress PDF done: a scan goes from 180 KB to 62 KB (66% smaller), with a side-by-side preview of both versions.',
        pt: 'Comprimir PDF concluído: um escaneamento passa de 180 KB para 62 KB (66% menos), com a prévia das duas versões lado a lado.',
        fr: "Compression terminée : un scan passe de 180 Ko à 62 Ko (66 % de moins), avec l'aperçu des deux versions côte à côte.",
        it: "Compressione completata: una scansione passa da 180 KB a 62 KB (66% in meno), con l'anteprima delle due versioni affiancate.",
        de: 'PDF komprimiert: ein Scan schrumpft von 180 KB auf 62 KB (66 % kleiner), mit beiden Versionen nebeneinander in der Vorschau.',
        ca: "Compressió acabada: un escaneig passa de 180 KB a 62 KB (66 % menys), amb la previsualització de les dues versions una al costat de l'altra.",
        eu: 'PDFa konprimatuta: eskaneatu bat 180 KBtik 62 KBra pasatzen da (% 66 gutxiago), bi bertsioen aurrebista elkarren ondoan.',
        ru: 'Сжатие готово: скан уменьшился со 180 КБ до 62 КБ (на 66 %), обе версии показаны рядом для сравнения.',
        ja: '圧縮完了。スキャンした PDF が 180 KB から 62 KB（66% 減）になり、2 つの版のプレビューが並んで表示されています。',
        ko: '압축 완료. 스캔 PDF가 180KB에서 62KB로(66% 감소) 줄었고, 두 버전의 미리보기가 나란히 보입니다.',
        zh: '压缩完成：扫描件从 180 KB 变为 62 KB（减少 66%），两个版本的预览并排显示。',
      },
    },
  ],
  'firmar-pdf-sin-imprimir': [
    {
      section: 1,
      after: 0,
      shot: 'firmar-pdf/firma',
      alt: {
        es: 'Firmar PDF: la firma dibujada a mano en el recuadro, con la opción de color y el botón Usar esta firma.',
        en: 'Sign PDF: the signature drawn by hand in the box, with the colour option and the Use this signature button.',
        pt: 'Assinar PDF: a assinatura desenhada à mão no quadro, com a opção de cor e o botão Usar esta assinatura.',
        fr: "Signer un PDF : la signature dessinée à la main dans le cadre, avec l'option de couleur et le bouton pour utiliser cette signature.",
        it: "Firma PDF: la firma disegnata a mano nel riquadro, con l'opzione del colore e il pulsante Usa questa firma.",
        de: 'PDF unterschreiben: die von Hand gezeichnete Unterschrift im Feld, mit der Farbwahl und der Schaltfläche zum Übernehmen der Unterschrift.',
        ca: "Signar PDF: la signatura dibuixada a mà al requadre, amb l'opció de color i el botó per fer servir aquesta signatura.",
        eu: 'PDFa sinatu: eskuz marraztutako sinadura laukian, kolore-aukerarekin eta sinadura hau erabiltzeko botoiarekin.',
        ru: 'Подписать PDF: подпись, нарисованная от руки в поле, выбор цвета и кнопка «Использовать эту подпись».',
        ja: 'PDF に署名。枠の中に手書きした署名と、色の選択、この署名を使うボタンがあります。',
        ko: 'PDF 서명. 상자에 손으로 그린 서명과 색상 선택, 이 서명 사용 버튼이 있습니다.',
        zh: '签署 PDF：方框中是手写的签名，还有颜色选项和“使用此签名”按钮。',
      },
    },
    {
      section: 1,
      after: 1,
      shot: 'firmar-pdf/colocar',
      og: true,
      alt: {
        es: 'La firma colocada abajo a la derecha de la primera página del PDF, con su marco para moverla, cambiarle el tamaño o quitarla.',
        en: "The signature placed at the bottom right of the PDF's first page, with a frame to move it, resize it or remove it.",
        pt: 'A assinatura colocada no canto inferior direito da primeira página do PDF, com uma moldura para movê-la, mudar o tamanho ou removê-la.',
        fr: 'La signature placée en bas à droite de la première page du PDF, avec un cadre pour la déplacer, la redimensionner ou la retirer.',
        it: 'La firma posizionata in basso a destra della prima pagina del PDF, con una cornice per spostarla, ridimensionarla o rimuoverla.',
        de: 'Die Unterschrift unten rechts auf der ersten Seite des PDFs, mit einem Rahmen zum Verschieben, Vergrößern oder Entfernen.',
        ca: 'La signatura col·locada a baix a la dreta de la primera pàgina del PDF, amb un marc per moure-la, canviar-ne la mida o treure-la.',
        eu: 'Sinadura PDFaren lehen orriaren beheko eskuinaldean, mugitzeko, tamaina aldatzeko edo kentzeko markoarekin.',
        ru: 'Подпись внизу справа на первой странице PDF, с рамкой, чтобы переместить её, изменить размер или удалить.',
        ja: 'PDF の 1 ページ目の右下に置いた署名。枠で移動、サイズ変更、削除ができます。',
        ko: 'PDF 첫 페이지 오른쪽 아래에 놓인 서명. 테두리로 옮기거나 크기를 바꾸거나 지울 수 있습니다.',
        zh: '签名放在 PDF 第一页的右下角，带有可移动、调整大小或删除的边框。',
      },
    },
  ],
  'escanear-documentos-con-el-celular': [
    {
      section: 1,
      after: 1,
      shot: 'escanear-documento/bordes',
      alt: {
        es: 'Escanear documento: foto de una hoja sobre una mesa con las cuatro esquinas detectadas y los filtros Documento, B/N, Gris y Color.',
        en: 'Scan document: photo of a sheet on a table with its four corners detected and the Document, B/W, Grey and Colour filters.',
        pt: 'Escanear documento: foto de uma folha sobre uma mesa com os quatro cantos detectados e os filtros Documento, P&B, Cinza e Cor.',
        fr: "Numériser un document : photo d'une feuille sur une table avec ses quatre coins détectés et les filtres Document, N/B, Gris et Couleur.",
        it: 'Scansiona documento: foto di un foglio su un tavolo con i quattro angoli rilevati e i filtri Documento, B/N, Grigio e Colore.',
        de: 'Dokument scannen: Foto eines Blatts auf einem Tisch mit den vier erkannten Ecken und den Filtern Dokument, S/W, Grau und Farbe.',
        ca: "Escanejar document: foto d'un full sobre una taula amb les quatre cantonades detectades i els filtres Document, B/N, Gris i Color.",
        eu: 'Dokumentua eskaneatu: mahai gaineko orri baten argazkia, lau ertzak hautemanda eta Dokumentua, Z/B, Grisa eta Kolorea iragazkiekin.',
        ru: 'Сканирование документа: фото листа на столе с найденными четырьмя углами и фильтрами «Документ», «Ч/Б», «Серый» и «Цвет».',
        ja: '書類のスキャン。机の上の紙の写真で 4 つの角が検出され、書類・白黒・グレー・カラーのフィルターがあります。',
        ko: '문서 스캔. 책상 위 종이 사진에서 네 모서리가 감지되었고 문서, 흑백, 회색, 컬러 필터가 있습니다.',
        zh: '扫描文件：桌上一张纸的照片，已检测出四个角，并有文档、黑白、灰度和彩色滤镜。',
      },
    },
  ],
  'proteger-pdf-con-contrasena': [
    {
      section: 1,
      after: 0,
      shot: 'proteger-pdf/clave',
      alt: {
        es: 'Proteger PDF: la contraseña escrita dos veces (oculta con puntos), los permisos de imprimir, copiar y modificar, y el botón Proteger PDF.',
        en: 'Protect PDF: the password typed twice (hidden with dots), the print, copy and edit permissions, and the Protect PDF button.',
        pt: 'Proteger PDF: a senha digitada duas vezes (oculta com pontos), as permissões de imprimir, copiar e modificar e o botão Proteger PDF.',
        fr: "Protéger un PDF : le mot de passe saisi deux fois (masqué par des points), les autorisations d'imprimer, copier et modifier, et le bouton Protéger le PDF.",
        it: 'Proteggi PDF: la password scritta due volte (nascosta da puntini), i permessi di stampa, copia e modifica e il pulsante Proteggi PDF.',
        de: 'PDF schützen: das zweimal eingegebene Passwort (als Punkte verborgen), die Rechte zum Drucken, Kopieren und Ändern und die Schaltfläche PDF schützen.',
        ca: "Protegir PDF: la contrasenya escrita dues vegades (amagada amb punts), els permisos d'imprimir, copiar i modificar, i el botó Protegeix el PDF.",
        eu: 'PDFa babestu: pasahitza bi aldiz idatzita (puntuekin ezkutatuta), inprimatu, kopiatu eta aldatzeko baimenak eta PDFa babesteko botoia.',
        ru: 'Защита PDF: пароль, введённый дважды (скрыт точками), разрешения на печать, копирование и изменение и кнопка «Защитить PDF».',
        ja: 'PDF の保護。2 回入力したパスワード（点で隠れています）、印刷・コピー・変更の許可、PDF を保護するボタンがあります。',
        ko: 'PDF 보호. 두 번 입력한 비밀번호(점으로 가려짐), 인쇄·복사·수정 권한, PDF 보호 버튼이 있습니다.',
        zh: '保护 PDF：输入了两次的密码（以圆点隐藏）、打印/复制/修改权限，以及“保护 PDF”按钮。',
      },
    },
  ],
  'dividir-pdf-en-varios-archivos': [
    {
      section: 1,
      after: 0,
      shot: 'dividir-pdf/elegir',
      alt: {
        es: 'Dividir PDF con el modo Elegir páginas: las páginas 2 y 3 marcadas en azul entre las miniaturas y el botón Extraer páginas.',
        en: 'Split PDF in Choose pages mode: pages 2 and 3 highlighted in blue among the thumbnails, and the Extract pages button.',
        pt: 'Dividir PDF no modo Escolher páginas: as páginas 2 e 3 marcadas em azul entre as miniaturas e o botão Extrair páginas.',
        fr: 'Diviser un PDF en mode Choisir les pages : les pages 2 et 3 marquées en bleu parmi les miniatures, et le bouton Extraire les pages.',
        it: 'Dividere PDF in modalità Scegli pagine: le pagine 2 e 3 evidenziate in blu tra le miniature e il pulsante Estrai pagine.',
        de: 'PDF teilen im Modus Seiten auswählen: Die Seiten 2 und 3 sind zwischen den Miniaturen blau markiert, darunter die Schaltfläche Seiten extrahieren.',
        ca: 'Dividir PDF amb el mode Tria pàgines: les pàgines 2 i 3 marcades en blau entre les miniatures i el botó Extreu pàgines.',
        eu: 'Zatitu PDFa «Aukeratu orriak» moduan: 2. eta 3. orriak urdinez markatuta miniaturen artean, eta «Atera orriak» botoia.',
        ru: '«Разделить PDF» в режиме «Выбрать страницы»: среди миниатюр синим отмечены страницы 2 и 3, внизу кнопка «Извлечь страницы».',
        ja: 'PDFを分割の「ページを選ぶ」モード。サムネイルのうち2ページ目と3ページ目が青く選択され、「ページを取り出す」ボタンがあります。',
        ko: 'PDF 분할의 "페이지 선택" 방식. 미리보기 중 2페이지와 3페이지가 파란색으로 표시되어 있고 "페이지 추출" 버튼이 있습니다.',
        zh: '拆分 PDF 的“选择页面”模式：缩略图中第 2 页和第 3 页标为蓝色，下方是“提取页面”按钮。',
      },
    },
    {
      section: 1,
      after: 1,
      shot: 'dividir-pdf/resultado',
      alt: {
        es: 'Resultado de Dividir PDF: a la izquierda el original de 3 páginas y a la derecha el nuevo PDF con las 2 páginas elegidas.',
        en: 'Split PDF result: on the left the original 3-page PDF and on the right the new PDF with the 2 chosen pages.',
        pt: 'Resultado do Dividir PDF: à esquerda o original de 3 páginas e à direita o novo PDF com as 2 páginas escolhidas.',
        fr: 'Résultat de Diviser un PDF : à gauche l’original de 3 pages, à droite le nouveau PDF avec les 2 pages choisies.',
        it: 'Risultato di Dividere PDF: a sinistra l’originale di 3 pagine e a destra il nuovo PDF con le 2 pagine scelte.',
        de: 'Ergebnis von PDF teilen: links das Original mit 3 Seiten, rechts das neue PDF mit den 2 ausgewählten Seiten.',
        ca: 'Resultat de Dividir PDF: a l\'esquerra l\'original de 3 pàgines i a la dreta el PDF nou amb les 2 pàgines triades.',
        eu: 'Zatitu PDFa tresnaren emaitza: ezkerrean 3 orriko jatorrizkoa eta eskuinean aukeratutako 2 orriak dituen PDF berria.',
        ru: 'Результат «Разделить PDF»: слева исходный документ из 3 страниц, справа новый PDF с 2 выбранными страницами.',
        ja: 'PDFを分割の結果。左に3ページの元のファイル、右に選んだ2ページだけが入った新しいPDFがあります。',
        ko: 'PDF 분할 결과. 왼쪽에는 3페이지짜리 원본, 오른쪽에는 고른 2페이지만 담긴 새 PDF가 있습니다.',
        zh: '拆分 PDF 的结果：左边是 3 页的原文件，右边是只包含所选 2 页的新 PDF。',
      },
    },
  ],
  'girar-paginas-de-un-pdf': [
    {
      section: 1,
      after: 0,
      shot: 'rotar-pdf/paginas',
      alt: {
        es: 'Rotar PDF con tres páginas en miniatura: la segunda girada 90°, cada una con flechas para girar y los botones Todas a la izquierda y Todas a la derecha.',
        en: 'Rotate PDF with three page thumbnails: the second one rotated 90°, each with arrows to rotate it, and the All to the left and All to the right buttons.',
        pt: 'Girar PDF com três páginas em miniatura: a segunda girada 90°, cada uma com setas para girar, e os botões Todas para a esquerda e Todas para a direita.',
        fr: 'Faire pivoter un PDF avec trois pages en miniature : la deuxième tournée de 90°, chacune avec ses flèches de rotation, et les boutons Toutes vers la gauche et Toutes vers la droite.',
        it: 'Ruotare PDF con tre pagine in miniatura: la seconda ruotata di 90°, ognuna con le frecce per ruotarla, e i pulsanti Tutte a sinistra e Tutte a destra.',
        de: 'PDF drehen mit drei Seitenminiaturen: Die zweite ist um 90° gedreht, jede hat Pfeile zum Drehen, dazu die Schaltflächen Alle nach links und Alle nach rechts.',
        ca: 'Girar PDF amb tres pàgines en miniatura: la segona girada 90°, cadascuna amb fletxes per girar-la i els botons Totes a l\'esquerra i Totes a la dreta.',
        eu: 'Biratu PDFa hiru orri miniaturan dituela: bigarrena 90° biratuta, bakoitza biratzeko geziekin, eta «Guztiak ezkerrera» eta «Guztiak eskuinera» botoiak.',
        ru: '«Повернуть PDF» с тремя миниатюрами страниц: вторая повёрнута на 90°, у каждой есть стрелки поворота, а также кнопки «Все влево» и «Все вправо».',
        ja: 'PDFを回転。3ページのサムネイルがあり、2ページ目が90°回転しています。各ページに回転用の矢印があり、「すべて左へ」「すべて右へ」ボタンがあります。',
        ko: 'PDF 회전. 페이지 미리보기 3개 중 두 번째가 90° 돌아가 있고, 페이지마다 회전 화살표가 있으며 "모두 왼쪽으로"와 "모두 오른쪽으로" 버튼이 있습니다.',
        zh: '旋转 PDF 中的三张页面缩略图：第二页已旋转 90°，每页都有旋转箭头，还有“全部向左”和“全部向右”按钮。',
      },
    },
  ],
  'ordenar-paginas-de-un-pdf': [
    {
      section: 1,
      after: 0,
      shot: 'ordenar-paginas-pdf/paginas',
      alt: {
        es: 'Ordenar páginas con las tarjetas en el nuevo orden Pág. 2, Pág. 1 y Pág. 3, cada una con flechas, duplicar, agregar en blanco y quitar.',
        en: 'Reorder PDF pages with the cards in the new order P. 2, P. 1 and P. 3, each with arrows and buttons to duplicate, add a blank page and remove.',
        pt: 'Organizar páginas PDF com os cartões na nova ordem Pág. 2, Pág. 1 e Pág. 3, cada um com setas e botões para duplicar, adicionar página em branco e remover.',
        fr: 'Organiser les pages avec les cartes dans le nouvel ordre P. 2, P. 1 et P. 3, chacune avec ses flèches et les boutons dupliquer, ajouter une page blanche et retirer.',
        it: 'Riordinare pagine con le schede nel nuovo ordine Pag. 2, Pag. 1 e Pag. 3, ognuna con le frecce e i pulsanti per duplicare, aggiungere una pagina vuota e rimuovere.',
        de: 'PDF-Seiten sortieren mit den Karten in der neuen Reihenfolge S. 2, S. 1 und S. 3, jede mit Pfeilen sowie Duplizieren, Leer und Entfernen.',
        ca: 'Ordenar pàgines amb les targetes en el nou ordre Pàg. 2, Pàg. 1 i Pàg. 3, cadascuna amb fletxes, duplicar, afegir en blanc i treure.',
        eu: 'Ordenatu PDF orriak, txartelak ordena berrian: «2. or.», «1. or.» eta «3. or.», bakoitza geziekin eta bikoizteko, orrialde zuria gehitzeko eta kentzeko botoiekin.',
        ru: '«Упорядочить страницы PDF»: карточки в новом порядке «Стр. 2», «Стр. 1» и «Стр. 3», у каждой стрелки и кнопки дублирования, добавления пустой страницы и удаления.',
        ja: 'PDFのページを並べ替え。カードが「2ページ」「1ページ」「3ページ」の新しい順番に並び、それぞれに矢印、複製、白紙ページの追加、削除のボタンがあります。',
        ko: 'PDF 페이지 순서 바꾸기. 카드가 "2쪽", "1쪽", "3쪽"의 새 순서로 놓여 있고, 카드마다 화살표, 복제, 빈 페이지 추가, 삭제 버튼이 있습니다.',
        zh: '调整页面顺序：卡片按新顺序排列为“第 2 页”“第 1 页”“第 3 页”，每张卡片都有箭头以及复制、添加空白页和删除按钮。',
      },
    },
  ],
  'numerar-paginas-de-un-pdf': [
    {
      section: 0,
      after: 1,
      shot: 'numerar-paginas-pdf/resultado',
      alt: {
        es: 'Antes y después de numerar: la misma página sin número y con "Página 1 de 3" abajo a la derecha.',
        en: 'Before and after numbering: the same page without a number and with "Page 1 of 3" at the bottom right.',
        pt: 'Antes e depois de numerar: a mesma página sem número e com "Página 1 de 3" embaixo à direita.',
        fr: 'Avant et après la numérotation : la même page sans numéro, puis avec « Page 1 sur 3 » en bas à droite.',
        it: 'Prima e dopo la numerazione: la stessa pagina senza numero e con «Pagina 1 di 3» in basso a destra.',
        de: 'Vorher und Nachher beim Nummerieren: dieselbe Seite ohne Zahl und mit „Seite 1 von 3“ unten rechts.',
        ca: 'Abans i després de numerar: la mateixa pàgina sense número i amb «Pàgina 1 de 3» a baix a la dreta.',
        eu: 'Zenbakitu aurretik eta ondoren: orri bera zenbakirik gabe eta «1. orrialdea / 3» behean eskuinean duela.',
        ru: '«До» и «После» нумерации: одна и та же страница без номера и с надписью «Страница 1 из 3» внизу справа.',
        ja: 'ページ番号を付ける前と後。同じページが、番号なしの状態と、右下に「1 / 3 ページ」が入った状態で並んでいます。',
        ko: '번호를 매기기 전과 후. 같은 페이지가 번호 없는 모습과 오른쪽 아래에 "3페이지 중 1페이지"가 들어간 모습으로 나란히 있습니다.',
        zh: '添加页码前后对比：同一页先是没有页码，之后右下角显示“第 1 页，共 3 页”。',
      },
    },
  ],
  'poner-marca-de-agua-a-un-pdf': [
    {
      section: 0,
      after: 1,
      shot: 'marca-de-agua-pdf/resultado',
      alt: {
        es: 'Antes y después de la marca de agua: la página con la palabra CONFIDENCIAL en diagonal, en azul claro, sobre el texto.',
        en: 'Before and after the watermark: the page with the word CONFIDENTIAL running diagonally in light blue over the text.',
        pt: 'Antes e depois da marca d’água: a página com a palavra CONFIDENCIAL na diagonal, em azul-claro, sobre o texto.',
        fr: 'Avant et après le filigrane : la page avec le mot CONFIDENTIEL en diagonale, en bleu clair, par-dessus le texte.',
        it: 'Prima e dopo la filigrana: la pagina con la parola RISERVATO in diagonale, in azzurro chiaro, sopra il testo.',
        de: 'Vorher und Nachher beim Wasserzeichen: die Seite mit dem Wort VERTRAULICH diagonal in Hellblau über dem Text.',
        ca: 'Abans i després de la marca d\'aigua: la pàgina amb la paraula CONFIDENCIAL en diagonal, en blau clar, sobre el text.',
        eu: 'Ur-markaren aurretik eta ondoren: KONFIDENTZIALA hitza duen orria, diagonalean, urdin argiz, testuaren gainean.',
        ru: '«До» и «После» водяного знака: страница со словом CONFIDENTIAL по диагонали светло-синим цветом поверх текста.',
        ja: '透かしを入れる前と後。ページの本文の上に、「CONFIDENTIAL」の文字が薄い青で斜めに入っています。',
        ko: '워터마크를 넣기 전과 후. 페이지 본문 위에 "CONFIDENTIAL"이라는 글자가 연한 파란색 대각선으로 들어가 있습니다.',
        zh: '添加水印前后对比：页面文字上方斜向印着浅蓝色的 CONFIDENTIAL 字样。',
      },
    },
  ],
  'editar-un-pdf-sin-programas': [
    {
      section: 1,
      after: 0,
      shot: 'editar-pdf/texto',
      alt: {
        es: 'Editar PDF con la barra de herramientas (texto, reemplazar, formas, resaltar, tapar, dibujar, flechas, enlace e imagen) y el texto "Aprobado - 20/01/2026" agregado en un contrato.',
        en: 'Edit PDF with the toolbar (text, replace, shapes, highlight, cover, draw, arrows, link and image) and the text "Aprobado - 20/01/2026" added to a contract.',
        pt: 'Editar PDF com a barra de ferramentas (texto, substituir, formas, destacar, cobrir, desenhar, setas, link e imagem) e o texto "Aprobado - 20/01/2026" adicionado a um contrato.',
        fr: 'Modifier un PDF avec la barre d’outils (texte, remplacer, formes, surligner, masquer, dessiner, flèches, lien et image) et le texte « Aprobado - 20/01/2026 » ajouté sur un contrat.',
        it: 'Modificare PDF con la barra degli strumenti (testo, sostituisci, forme, evidenzia, copri, disegna, frecce, link e immagine) e il testo «Aprobado - 20/01/2026» aggiunto su un contratto.',
        de: 'PDF bearbeiten mit der Werkzeugleiste (Text, Ersetzen, Formen, Markieren, Abdecken, Zeichnen, Pfeile, Link und Bild) und dem auf einem Vertrag hinzugefügten Text „Aprobado - 20/01/2026“.',
        ca: 'Editar PDF amb la barra d\'eines (text, substituir, formes, ressaltar, tapar, dibuixar, fletxes, enllaç i imatge) i el text «Aprobado - 20/01/2026» afegit en un contracte.',
        eu: 'Editatu PDFa tresna-barrarekin (testua, ordeztu, formak, nabarmendu, estali, marraztu, geziak, esteka eta irudia) eta kontratu batean gehitutako «Aprobado - 20/01/2026» testuarekin.',
        ru: '«Редактировать PDF» с панелью инструментов (текст, замена, фигуры, выделение, закрашивание, рисование, стрелки, ссылка и изображение) и текстом «Aprobado - 20/01/2026», добавленным в договор.',
        ja: 'PDFを編集のツールバー（テキスト、置き換え、図形、ハイライト、白塗り、描画、矢印、リンク、画像）と、契約書に追加した「Aprobado - 20/01/2026」の文字。',
        ko: 'PDF 편집 도구 모음(텍스트, 바꾸기, 도형, 형광펜, 가리기, 그리기, 화살표, 링크, 이미지)과 계약서에 추가한 "Aprobado - 20/01/2026" 텍스트.',
        zh: '编辑 PDF 的工具栏（文字、替换、形状、高亮、涂白、画笔、箭头、链接和图片），合同上添加了文字“Aprobado - 20/01/2026”。',
      },
    },
  ],
  'comparar-dos-versiones-de-un-pdf': [
    {
      section: 0,
      after: 1,
      shot: 'comparar-pdf/diferencias',
      alt: {
        es: 'Resultado de comparar dos versiones de un contrato: 2 cambios, 11 palabras agregadas y 3 quitadas; el canon pasa de 1.200.000 a 1.300.000 pesos y se agrega una cláusula.',
        en: 'Result of comparing two versions of a contract: 2 changes, 11 words added and 3 removed; the rent goes from 1,200,000 to 1,300,000 pesos and a clause is added.',
        pt: 'Resultado da comparação de duas versões de um contrato: 2 mudanças, 11 palavras adicionadas e 3 removidas; o aluguel passa de 1.200.000 para 1.300.000 pesos e uma cláusula é adicionada.',
        fr: 'Résultat de la comparaison de deux versions d’un contrat : 2 changements, 11 mots ajoutés et 3 supprimés ; le loyer passe de 1 200 000 à 1 300 000 pesos et une clause est ajoutée.',
        it: 'Risultato del confronto tra due versioni di un contratto: 2 modifiche, 11 parole aggiunte e 3 rimosse; il canone passa da 1.200.000 a 1.300.000 pesos e viene aggiunta una clausola.',
        de: 'Ergebnis des Vergleichs zweier Vertragsversionen: 2 Änderungen, 11 Wörter hinzugefügt und 3 entfernt; die Miete steigt von 1.200.000 auf 1.300.000 Pesos, und eine Klausel kommt hinzu.',
        ca: 'Resultat de comparar dues versions d\'un contracte: 2 canvis, 11 paraules afegides i 3 eliminades; el lloguer passa d\'1.200.000 a 1.300.000 pesos i s\'hi afegeix una clàusula.',
        eu: 'Kontratu baten bi bertsio alderatzearen emaitza: 2 aldaketa, 11 hitz gehitu eta 3 kendu; alokairua 1.200.000 pesotik 1.300.000 pesora pasatzen da eta klausula bat gehitzen da.',
        ru: 'Результат сравнения двух версий договора: 2 изменения, добавлено 11 слов и удалено 3; арендная плата меняется с 1 200 000 на 1 300 000 песо, и добавляется новый пункт.',
        ja: '契約書の2つの版を比較した結果。変更2件、追加11語、削除3語。賃料が120万ペソから130万ペソに変わり、条項が1つ追加されています。',
        ko: '계약서 두 버전의 비교 결과. 변경 2개, 단어 11개 추가, 3개 삭제. 임대료가 120만 페소에서 130만 페소로 바뀌고 조항이 하나 추가되었습니다.',
        zh: '比较一份合同两个版本的结果：2 处修改，新增 11 个词、删除 3 个词；租金从 120 万比索改为 130 万比索，并新增了一项条款。',
      },
    },
  ],
  'tapar-datos-personales-en-un-pdf': [
    {
      section: 1,
      after: 0,
      shot: 'censurar-pdf/zonas',
      alt: {
        es: 'Censurar PDF con el buscador y los botones Correos y Números; en el contrato quedan marcados los números de documento y el valor del canon.',
        en: 'Redact PDF with the search box and the Emails and Numbers buttons; in the contract, the ID numbers and the rent amount are marked.',
        pt: 'Ocultar dados do PDF com a busca e os botões E-mails e Números; no contrato ficam marcados os números de documento e o valor do aluguel.',
        fr: 'Caviarder un PDF avec le champ de recherche et les boutons E-mails et Numéros ; sur le contrat, les numéros de pièce d’identité et le montant du loyer sont marqués.',
        it: 'Oscurare PDF con la casella di ricerca e i pulsanti Indirizzi e-mail e Numeri; nel contratto risultano selezionati i numeri di documento e l’importo del canone.',
        de: 'PDF schwärzen mit dem Suchfeld und den Schaltflächen E-Mails und Nummern; im Vertrag sind die Ausweisnummern und die Höhe der Miete markiert.',
        ca: 'Tatxar PDF amb el cercador i els botons Correus i Números; al contracte queden marcats els números de document i l\'import del lloguer.',
        eu: 'Ezabatu PDFko datuak bilatzailearekin eta «Posta elektronikoak» eta «Zenbakiak» botoiekin; kontratuan agiri-zenbakiak eta alokairuaren zenbatekoa markatuta daude.',
        ru: '«Скрыть данные в PDF» с полем поиска и кнопками «Эл. адреса» и «Номера»; в договоре отмечены номера документов и сумма арендной платы.',
        ja: 'PDFを墨消しの検索欄と「メールアドレス」「番号（ID、電話番号、口座）」ボタン。契約書では身分証の番号と賃料の金額が指定されています。',
        ko: 'PDF 가리기 화면의 검색창과 "이메일", "번호(신분증, 전화번호, 계좌)" 버튼. 계약서에서 신분증 번호와 임대료 금액이 표시되어 있습니다.',
        zh: '涂黑 PDF 的搜索框以及“电子邮件”和“号码（证件、电话、账户）”按钮；合同中的证件号码和租金金额已被标记。',
      },
    },
  ],
  'pasar-un-pdf-escaneado-a-texto': [
    {
      section: 1,
      after: 1,
      shot: 'ocr-pdf/texto',
      alt: {
        es: 'Texto reconocido de una constancia escaneada, renglón por renglón, con los botones Copiar, .txt y Word.',
        en: 'Recognized text from a scanned constancia, line by line, with the Copy, .txt and Word buttons.',
        pt: 'Texto reconhecido de uma constancia digitalizada, linha por linha, com os botões Copiar, .txt e Word.',
        fr: 'Texte reconnu d\'une constancia scannée, ligne par ligne, avec les boutons Copier, .txt et Word.',
        it: 'Testo riconosciuto di una constancia scansionata, riga per riga, con i pulsanti Copia, .txt e Word.',
        de: 'Erkannter Text einer gescannten „constancia“, Zeile für Zeile, mit den Schaltflächen Kopieren, .txt und Word.',
        ca: 'Text reconegut d\'una «constancia» escanejada, línia per línia, amb els botons Copia, .txt i Word.',
        eu: '«constancia» eskaneatu baten ezagututako testua, lerroz lerro, «Kopiatu», .txt eta Word botoiekin.',
        ru: 'Распознанный текст отсканированной «constancia», строка за строкой, с кнопками «Копировать», .txt и Word.',
        ja: 'スキャンしたconstanciaから認識した文字が1行ずつ表示され、「コピー」「.txt」「Word」のボタンがあります。',
        ko: '스캔한 constancia에서 인식한 텍스트가 한 줄씩 나와 있고 "복사", ".txt", "Word" 버튼이 있습니다.',
        zh: '从一份扫描的 constancia 中逐行识别出的文字，下方有“复制”“.txt”和“Word”按钮。',
      },
    },
  ],
  'copiar-el-texto-de-una-foto': [
    {
      section: 0,
      after: 1,
      shot: 'imagen-a-texto/texto',
      alt: {
        es: 'Imagen a texto con la foto constancia.jpg elegida, el idioma Español y debajo el texto reconocido en un recuadro que se puede corregir.',
        en: 'Image to text (OCR) with the photo constancia.jpg selected, the language set to Spanish and, below, the recognized text in a box you can correct.',
        pt: 'Imagem para texto (OCR) com a foto constancia.jpg escolhida, o idioma Espanhol e, abaixo, o texto reconhecido em uma caixa que pode ser corrigida.',
        fr: 'Image en texte avec la photo constancia.jpg choisie, la langue Espagnol et, en dessous, le texte reconnu dans un cadre modifiable.',
        it: 'Immagine in testo con la foto constancia.jpg scelta, la lingua Spagnolo e sotto il testo riconosciuto in un riquadro che si può correggere.',
        de: 'Bild zu Text mit dem gewählten Foto constancia.jpg, der Sprache Spanisch und darunter dem erkannten Text in einem Feld, in dem er sich korrigieren lässt.',
        ca: 'Imatge a text amb la foto constancia.jpg triada, l\'idioma Espanyol i, a sota, el text reconegut en un quadre que es pot corregir.',
        eu: 'Iruditik testura (OCR) tresna, constancia.jpg argazkia aukeratuta eta Gaztelania hizkuntza hautatuta, eta azpian ezagututako testua zuzen daitekeen lauki batean.',
        ru: '«Изображение в текст (OCR)» с выбранным фото constancia.jpg и языком «Испанский», а ниже — распознанный текст в поле, где его можно исправить.',
        ja: '画像をテキストに（OCR）で写真constancia.jpgを選び、言語はスペイン語。その下に、修正できる枠の中に認識したテキストが表示されています。',
        ko: '이미지를 텍스트로(OCR) 도구에서 사진 constancia.jpg를 고르고 언어는 스페인어로 정했으며, 그 아래 고칠 수 있는 상자에 인식한 텍스트가 나와 있습니다.',
        zh: '图片转文字（OCR）已选择照片 constancia.jpg，语言为西班牙语，下方的可编辑文本框中显示识别出的文字。',
      },
    },
  ],
  'convertir-un-pdf-a-word-para-editarlo': [
    {
      section: 1,
      after: 1,
      shot: 'pdf-a-word/resultado',
      alt: {
        es: 'Resultado de PDF a Word: a la izquierda el contrato en PDF y a la derecha la vista aproximada del documento de Word.',
        en: 'PDF to Word result: the contract PDF on the left and the approximate preview of the Word document on the right.',
        pt: 'Resultado do PDF para Word: à esquerda o contrato em PDF e à direita a prévia aproximada do documento do Word.',
        fr: 'Résultat de PDF en Word : à gauche le contrat en PDF et à droite l\'aperçu approximatif du document Word.',
        it: 'Risultato di Da PDF a Word: a sinistra il contratto in PDF e a destra l\'anteprima approssimativa del documento Word.',
        de: 'Ergebnis von PDF in Word: links der Vertrag als PDF, rechts die ungefähre Vorschau des Word-Dokuments.',
        ca: 'Resultat de PDF a Word: a l\'esquerra el contracte en PDF i a la dreta la vista aproximada del document de Word.',
        eu: 'PDFtik Wordera tresnaren emaitza: ezkerrean kontratua PDFan eta eskuinean Word dokumentuaren gutxi gorabeherako aurrebista.',
        ru: 'Результат «PDF в Word»: слева договор в PDF, справа примерный предпросмотр документа Word.',
        ja: 'PDFをWordにの結果。左にPDFの契約書、右にWord文書のおおまかなプレビューがあります。',
        ko: 'PDF를 Word로 결과. 왼쪽에는 PDF 계약서, 오른쪽에는 Word 문서의 대략적인 미리 보기가 있습니다.',
        zh: 'PDF 转 Word 的结果：左边是 PDF 格式的合同，右边是 Word 文档的大致预览。',
      },
    },
  ],
  'pasar-un-extracto-bancario-pdf-a-excel': [
    {
      section: 0,
      after: 2,
      shot: 'pdf-a-excel/resultado',
      alt: {
        es: 'Resultado de PDF a Excel: a la izquierda el extracto en PDF y a la derecha la hoja de cálculo con las columnas Fecha, Descripción, Valor y Saldo, y el aviso de 13 filas con 17 números.',
        en: 'PDF to Excel result: the bank statement PDF on the left and, on the right, the spreadsheet with the columns Fecha, Descripción, Valor and Saldo, and the note of 13 rows with 17 numbers.',
        pt: 'Resultado do PDF para Excel: à esquerda o extrato em PDF e à direita a planilha com as colunas Fecha, Descripción, Valor e Saldo, e o aviso de 13 linhas com 17 números.',
        fr: 'Résultat de PDF en Excel : à gauche l\'extracto en PDF et à droite la feuille de calcul avec les colonnes Fecha, Descripción, Valor et Saldo, et l\'indication de 13 lignes avec 17 nombres.',
        it: 'Risultato di Da PDF a Excel: a sinistra l\'extracto in PDF e a destra il foglio di calcolo con le colonne Fecha, Descripción, Valor e Saldo, e l\'avviso di 13 righe con 17 numeri.',
        de: 'Ergebnis von PDF in Excel: links der Kontoauszug als PDF, rechts die Tabelle mit den Spalten Fecha, Descripción, Valor und Saldo und dem Hinweis auf 13 Zeilen mit 17 Zahlen.',
        ca: 'Resultat de PDF a Excel: a l\'esquerra l\'extracte en PDF i a la dreta el full de càlcul amb les columnes Fecha, Descripción, Valor i Saldo, i l\'avís de 13 files amb 17 números.',
        eu: 'PDFtik Excelera tresnaren emaitza: ezkerrean banku-laburpena PDFan eta eskuinean kalkulu-orria Fecha, Descripción, Valor eta Saldo zutabeekin, eta 13 errenkada eta 17 zenbaki daudela dioen oharra.',
        ru: 'Результат «PDF в Excel»: слева выписка в PDF, справа таблица со столбцами Fecha, Descripción, Valor и Saldo и сообщение о 13 строках и 17 числах.',
        ja: 'PDFをExcelにの結果。左にPDFの取引明細、右にFecha、Descripción、Valor、Saldoの列がある表計算シートがあり、13行・17個の数値という案内が表示されています。',
        ko: 'PDF를 Excel로 결과. 왼쪽에는 PDF 거래 내역서, 오른쪽에는 Fecha, Descripción, Valor, Saldo 열이 있는 스프레드시트가 있고, 13행에 숫자 17개라는 안내가 나와 있습니다.',
        zh: 'PDF 转 Excel 的结果：左边是 PDF 格式的 extracto，右边是包含 Fecha、Descripción、Valor 和 Saldo 列的工作表，并提示共 13 行、17 个数字。',
      },
    },
  ],
  'sacar-el-texto-de-un-pdf': [
    {
      section: 0,
      after: 0,
      shot: 'pdf-a-texto/texto',
      alt: {
        es: 'El texto extraído de un contrato en PDF, renglón por renglón, con el botón para copiarlo.',
        en: 'The text extracted from a contract PDF, line by line, with the button to copy it.',
        pt: 'O texto extraído de um contrato em PDF, linha por linha, com o botão para copiá-lo.',
        fr: 'Le texte extrait d\'un contrat en PDF, ligne par ligne, avec le bouton pour le copier.',
        it: 'Il testo estratto da un contratto in PDF, riga per riga, con il pulsante per copiarlo.',
        de: 'Der aus einem Vertrag im PDF extrahierte Text, Zeile für Zeile, mit der Schaltfläche zum Kopieren.',
        ca: 'El text extret d\'un contracte en PDF, línia per línia, amb el botó per copiar-lo.',
        eu: 'PDF formatuko kontratu batetik ateratako testua, lerroz lerro, kopiatzeko botoiarekin.',
        ru: 'Текст, извлечённый из договора в PDF, строка за строкой, с кнопкой для копирования.',
        ja: 'PDFの契約書から取り出したテキストが1行ずつ表示され、コピーするためのボタンがあります。',
        ko: 'PDF 계약서에서 추출한 텍스트가 한 줄씩 나와 있고, 복사하는 버튼이 있습니다.',
        zh: '从一份 PDF 合同中逐行提取出的文字，旁边有复制按钮。',
      },
    },
  ],
  'convertir-un-pdf-a-jpg-o-sacar-sus-imagenes': [
    {
      section: 1,
      after: 2,
      shot: 'pdf-a-jpg/resultado',
      alt: {
        es: 'Resultado de PDF a JPG: a la izquierda el PDF de 3 páginas y a la derecha las imágenes pagina-1.png, pagina-2.png y pagina-3.png, que se guardan juntas en un ZIP.',
        en: 'PDF to JPG result: the 3-page PDF on the left and, on the right, the images pagina-1.png, pagina-2.png and pagina-3.png, which are saved together in a ZIP.',
        pt: 'Resultado do PDF para JPG: à esquerda o PDF de 3 páginas e à direita as imagens pagina-1.png, pagina-2.png e pagina-3.png, que são salvas juntas em um ZIP.',
        fr: 'Résultat de PDF en JPG : à gauche le PDF de 3 pages et à droite les images pagina-1.png, pagina-2.png et pagina-3.png, enregistrées ensemble dans un ZIP.',
        it: 'Risultato di Da PDF a JPG: a sinistra il PDF di 3 pagine e a destra le immagini pagina-1.png, pagina-2.png e pagina-3.png, che vengono salvate insieme in uno ZIP.',
        de: 'Ergebnis von PDF in JPG: links das dreiseitige PDF, rechts die Bilder pagina-1.png, pagina-2.png und pagina-3.png, die zusammen als ZIP gespeichert werden.',
        ca: 'Resultat de PDF a JPG: a l\'esquerra el PDF de 3 pàgines i a la dreta les imatges pagina-1.png, pagina-2.png i pagina-3.png, que es desen juntes en un ZIP.',
        eu: 'PDFtik JPGra tresnaren emaitza: ezkerrean 3 orriko PDFa eta eskuinean pagina-1.png, pagina-2.png eta pagina-3.png irudiak, ZIP batean batera gordetzen direnak.',
        ru: 'Результат «PDF в JPG»: слева PDF из 3 страниц, справа изображения pagina-1.png, pagina-2.png и pagina-3.png, которые сохраняются вместе в ZIP.',
        ja: 'PDFをJPGにの結果。左に3ページのPDF、右に画像pagina-1.png、pagina-2.png、pagina-3.pngがあり、ZIPにまとめて保存されます。',
        ko: 'PDF를 JPG로 결과. 왼쪽에는 3페이지짜리 PDF, 오른쪽에는 ZIP 하나로 함께 저장되는 이미지 pagina-1.png, pagina-2.png, pagina-3.png가 있습니다.',
        zh: 'PDF 转 JPG 的结果：左边是 3 页的 PDF，右边是 pagina-1.png、pagina-2.png 和 pagina-3.png 三张图片，会一起打包成 ZIP 下载。',
      },
    },
    {
      section: 2,
      after: 1,
      shot: 'extraer-imagenes-pdf/imagenes',
      alt: {
        es: 'Extraer imágenes con la foto encontrada en la página 1, de 1200×1600 en JPG, marcada para descargar.',
        en: 'Extract images from a PDF with the photo found on page 1, 1200×1600 in JPG, selected for download.',
        pt: 'Extrair imagens de um PDF com a foto encontrada na página 1, de 1200×1600 em JPG, marcada para baixar.',
        fr: 'Extraire les images avec la photo trouvée en page 1, de 1200×1600 en JPG, cochée pour le téléchargement.',
        it: 'Estrarre immagini con la foto trovata a pagina 1, di 1200×1600 in JPG, selezionata per il download.',
        de: 'Bilder aus PDF extrahieren mit dem auf Seite 1 gefundenen Foto, 1200×1600 im JPG-Format, zum Herunterladen ausgewählt.',
        ca: 'Extreure imatges amb la foto trobada a la pàgina 1, de 1200×1600 en JPG, marcada per baixar.',
        eu: 'Atera PDF bateko irudiak, 1. orrian aurkitutako argazkiarekin (1200×1600, JPG), deskargatzeko markatuta.',
        ru: '«Извлечь изображения из PDF»: фото, найденное на странице 1, размером 1200×1600 в формате JPG, отмечено для скачивания.',
        ja: 'PDFから画像を抽出で、1ページ目に見つかった1200×1600のJPG写真がダウンロード用に選択されています。',
        ko: 'PDF에서 이미지 추출 도구에서 1페이지에서 찾은 1200×1600 JPG 사진이 내려받기용으로 선택되어 있습니다.',
        zh: '提取 PDF 中的图片：在第 1 页找到一张 1200×1600 的 JPG 照片，已勾选待下载。',
      },
    },
  ],
  'convertir-un-pdf-a-pdfa-para-un-tramite': [
    {
      section: 2,
      after: 0,
      shot: 'pdf-a-pdfa/resultado',
      alt: {
        es: 'Resultado de PDF a PDF/A: el contrato antes y después, con el aviso de que cumple PDF/A-2b y de que se incluyeron las fuentes que faltaban.',
        en: 'PDF to PDF/A result: the contract before and after, with the note that it meets PDF/A-2b and that the missing fonts were embedded.',
        pt: 'Resultado do PDF para PDF/A: o contrato antes e depois, com o aviso de que cumpre PDF/A-2b e de que as fontes que faltavam foram incorporadas.',
        fr: 'Résultat de PDF en PDF/A : le contrat avant et après, avec l\'indication qu\'il est conforme à PDF/A-2b et que les polices manquantes ont été intégrées.',
        it: 'Risultato di Da PDF a PDF/A: il contratto prima e dopo, con l\'avviso che è conforme a PDF/A-2b e che i caratteri mancanti sono stati inclusi nel file.',
        de: 'Ergebnis von PDF in PDF/A: der Vertrag vorher und nachher, mit dem Hinweis, dass er PDF/A-2b entspricht und die fehlenden Schriften eingebettet wurden.',
        ca: 'Resultat de PDF a PDF/A: el contracte abans i després, amb l\'avís que compleix PDF/A-2b i que s\'hi han inclòs les fonts que faltaven.',
        eu: 'PDFtik PDF/Ara tresnaren emaitza: kontratua aurretik eta ondoren, PDF/A-2b betetzen duela eta falta ziren letra-tipoak sartu direla dioen oharrarekin.',
        ru: 'Результат «PDF в PDF/A»: договор до и после, с сообщением о том, что файл соответствует PDF/A-2b и недостающие шрифты встроены.',
        ja: 'PDFをPDF/Aにの結果。変換前と変換後の契約書が並び、PDF/A-2bに準拠していることと、不足していたフォントを埋め込んだことが表示されています。',
        ko: 'PDF를 PDF/A로 결과. 변환 전후의 계약서가 나란히 있고, PDF/A-2b를 준수한다는 안내와 빠져 있던 글꼴을 포함했다는 안내가 나와 있습니다.',
        zh: 'PDF 转 PDF/A 的结果：合同转换前后的对比，并提示文件符合 PDF/A-2b，且已嵌入缺少的字体。',
      },
    },
  ],
  'reparar-un-pdf-que-no-abre': [
    {
      section: 1,
      after: 1,
      shot: 'reparar-pdf/resultado',
      alt: {
        es: 'Resultado de Reparar PDF: a la izquierda el original, que no abre, y a la derecha la copia reparada de 6 páginas, con el aviso de que se corrigieron problemas de estructura.',
        en: 'Repair PDF result: the original, which won\'t open, on the left and the repaired 6-page copy on the right, with the note that structure problems were fixed.',
        pt: 'Resultado do Reparar PDF: à esquerda o original, que não abre, e à direita a cópia reparada de 6 páginas, com o aviso de que foram corrigidos problemas de estrutura.',
        fr: 'Résultat de Réparer un PDF : à gauche l\'original, qui ne s\'ouvre pas, et à droite la copie réparée de 6 pages, avec l\'indication que des problèmes de structure ont été corrigés.',
        it: 'Risultato di Riparare PDF: a sinistra l\'originale, che non si apre, e a destra la copia riparata di 6 pagine, con l\'avviso che sono stati corretti problemi di struttura.',
        de: 'Ergebnis von PDF reparieren: links das Original, das sich nicht öffnen lässt, rechts die reparierte Kopie mit 6 Seiten und dem Hinweis, dass Strukturprobleme behoben wurden.',
        ca: 'Resultat de Reparar PDF: a l\'esquerra l\'original, que no s\'obre, i a la dreta la còpia reparada de 6 pàgines, amb l\'avís que s\'han corregit problemes d\'estructura.',
        eu: 'Konpondu PDFa tresnaren emaitza: ezkerrean jatorrizkoa, irekitzen ez dena, eta eskuinean 6 orriko kopia konpondua, egitura-arazoak zuzendu direla dioen oharrarekin.',
        ru: 'Результат «Восстановить PDF»: слева оригинал, который не открывается, справа восстановленная копия из 6 страниц с сообщением о том, что ошибки в структуре исправлены.',
        ja: 'PDFを修復の結果。左に開かない元のファイル、右に6ページの修復したコピーがあり、構造の問題を修正したことが表示されています。',
        ko: 'PDF 복구 결과. 왼쪽에는 열리지 않는 원본, 오른쪽에는 6페이지짜리 복구한 사본이 있고, 구조의 문제를 수정했다는 안내가 나와 있습니다.',
        zh: '修复 PDF 的结果：左边是无法打开的原件，右边是修复后的 6 页副本，并提示已修复文件结构中的问题。',
      },
    },
  ],
  'hacer-una-cuenta-de-cobro': [
    {
      section: 2,
      after: 0,
      shot: 'cuenta-de-cobro/conceptos',
      alt: {
        es: 'Conceptos de la cuenta de cobro: diseño de logo y manual de marca por 1.800.000, retención del 10 % y total de 1.620.000 con el valor en letras.',
        en: 'Bill items: Diseño de logo y manual de marca for 1,800,000, 10% withholding and a total of 1,620,000 with the amount in words.',
        pt: 'Itens da cobrança de serviços: Diseño de logo y manual de marca por 1.800.000, retenção de 10% e total de 1.620.000 com o valor por extenso.',
        fr: 'Prestations de la note d\'honoraires : « Diseño de logo y manual de marca » pour 1 800 000, retenue de 10 % et total de 1 620 000 avec le montant en lettres.',
        it: 'Voci della parcella: «Diseño de logo y manual de marca» per 1.800.000, ritenuta del 10% e totale di 1.620.000 con l\'importo in lettere.',
        de: 'Positionen der Rechnung: „Diseño de logo y manual de marca“ für 1.800.000, 10 % Einbehalt und ein Gesamtbetrag von 1.620.000 mit dem Betrag in Worten.',
        ca: 'Conceptes del compte de cobrament: «Diseño de logo y manual de marca» per 1.800.000, retenció del 10 % i total de 1.620.000 amb l\'import en lletres.',
        eu: 'Kobrantza-agiriaren Kontzeptuak atala: «Diseño de logo y manual de marca» 1.800.000an, % 10eko atxikipena eta 1.620.000ko totala, zenbatekoa hitzez duela.',
        ru: 'Позиции счёта за услуги: «Diseño de logo y manual de marca» на 1 800 000, удержание 10 % и итог 1 620 000 с суммой прописью.',
        ja: '請求書の明細：「Diseño de logo y manual de marca」が1,800,000、源泉徴収10%、合計1,620,000と、その金額の文字表記。',
        ko: '청구서의 항목: Diseño de logo y manual de marca 1,800,000, 원천징수 10%, 합계 1,620,000과 글자로 쓴 금액.',
        zh: '账单的项目：Diseño de logo y manual de marca，金额 1,800,000，代扣 10%，合计 1,620,000，并附有大写金额。',
      },
    },
    {
      section: 3,
      after: 1,
      shot: 'cuenta-de-cobro/resultado',
      alt: {
        es: 'La cuenta de cobro terminada en PDF: número, fecha y ciudad, quién debe a quién, la suma en letras, la tabla de conceptos, los datos para el pago y la firma.',
        en: 'The finished bill for services as a PDF: number, date and city, who owes whom, the amount in words, the table of items, the payment details and the signature.',
        pt: 'A cobrança de serviços pronta em PDF: número, data e cidade, quem deve a quem, o valor por extenso, a tabela de itens, os dados para pagamento e a assinatura.',
        fr: 'La note d\'honoraires terminée en PDF : numéro, date et ville, qui doit à qui, la somme en lettres, le tableau des prestations, les coordonnées de paiement et la signature.',
        it: 'La parcella finita in PDF: numero, data e città, chi deve a chi, la somma in lettere, la tabella delle voci, i dati per il pagamento e la firma.',
        de: 'Die fertige Rechnung als PDF: Nummer, Datum und Ort, wer wem schuldet, der Betrag in Worten, die Tabelle der Positionen, die Zahlungsdaten und die Unterschrift.',
        ca: 'El compte de cobrament acabat en PDF: número, data i ciutat, qui deu a qui, l\'import en lletres, la taula de conceptes, les dades per al pagament i la signatura.',
        eu: 'Kobrantza-agiria PDFn amaituta: zenbakia, data eta hiria, nork zor dion nori, zenbatekoa hitzez, kontzeptuen taula, ordainketarako datuak eta sinadura.',
        ru: 'Готовый счёт за услуги в PDF: номер, дата и город, кто кому должен, сумма прописью, таблица позиций, реквизиты для оплаты и подпись.',
        ja: 'PDFで完成した請求書：番号、日付、都市、誰が誰に支払うか、金額の文字表記、明細の表、お支払い先、署名。',
        ko: 'PDF로 완성된 청구서: 번호, 날짜, 도시, 누가 누구에게 지급해야 하는지, 글자로 쓴 금액, 항목 표, 입금 정보, 서명.',
        zh: '完成的 PDF 账单：编号、日期和城市，谁欠谁，大写金额，项目表格，收款信息和签名。',
      },
    },
  ],
  'hacer-una-hoja-de-vida': [
    {
      section: 1,
      after: 2,
      shot: 'hoja-de-vida/resultado',
      alt: {
        es: 'La hoja de vida terminada con la plantilla clásica: nombre y cargo, datos de contacto, perfil profesional, experiencia con logros, educación y habilidades.',
        en: 'The finished resume with the Classic template: name and job title, contact details, professional summary, experience with achievements, education and skills.',
        pt: 'O currículo pronto com o modelo Clássico: nome e cargo, dados de contato, resumo profissional, experiência com conquistas, formação e habilidades.',
        fr: 'Le CV terminé avec le modèle Classique : nom et poste, coordonnées, profil, expérience avec réalisations, formation et compétences.',
        it: 'Il curriculum finito con il modello Classico (ATS): nome e ruolo, dati di contatto, profilo professionale, esperienza con risultati, istruzione e competenze.',
        de: 'Der fertige Lebenslauf mit der Vorlage Klassisch: Name und Position, Kontaktdaten, Kurzprofil, Berufserfahrung mit Erfolgen, Ausbildung und Kenntnisse.',
        ca: 'El currículum acabat amb la plantilla Clàssica (ATS): nom i càrrec, dades de contacte, perfil professional, experiència amb assoliments, formació i habilitats.',
        eu: 'Curriculuma txantiloi klasikoarekin amaituta: izena eta kargua, harremanetarako datuak, profil profesionala, lorpenak dituen esperientzia, prestakuntza eta trebetasunak.',
        ru: 'Готовое резюме по шаблону «Классический (ATS)»: имя и должность, контактные данные, раздел «О себе», опыт работы с достижениями, образование и навыки.',
        ja: 'クラシックのテンプレートで完成した履歴書：氏名と職種、連絡先、自己PR、実績付きの職歴、学歴、スキル。',
        ko: '클래식 템플릿으로 완성된 이력서: 이름과 직함, 연락처, 자기소개, 성과가 담긴 경력, 학력, 기술.',
        zh: '用经典模板完成的简历：姓名和职位、联系方式、个人简介、带业绩的工作经历、教育背景和技能。',
      },
    },
  ],
  'crear-un-codigo-qr': [
    {
      section: 0,
      after: 1,
      shot: 'crear-codigo-qr/resultado',
      alt: {
        es: 'Crear QR con el tipo URL y la dirección docusmart.online: el código generado y los botones para descargarlo en SVG o en PDF de 10 cm, copiarlo o imprimirlo.',
        en: 'Create QR with the URL type and the address docusmart.online: the generated code and the buttons to download it as SVG or as a 10 cm PDF, copy it or print it.',
        pt: 'Criar QR com o tipo URL e o endereço docusmart.online: o código gerado e os botões para baixá-lo em SVG ou em PDF (10 cm), copiá-lo ou imprimi-lo.',
        fr: 'Générateur de QR avec le type URL et l\'adresse docusmart.online : le code généré et les boutons pour le télécharger en SVG ou en PDF (10 cm), le copier ou l\'imprimer.',
        it: 'Genera QR con il tipo URL e l\'indirizzo docusmart.online: il codice generato e i pulsanti Scarica SVG, PDF (10 cm), Copia immagine e Stampa.',
        de: 'QR-Code mit dem Typ URL und der Adresse docusmart.online: der erzeugte Code und die Schaltflächen, um ihn als SVG oder als PDF mit 10 cm herunterzuladen, zu kopieren oder zu drucken.',
        ca: 'Crear QR amb el tipus URL i l\'adreça docusmart.online: el codi generat i els botons per baixar-lo en SVG o en PDF (10 cm), copiar-lo o imprimir-lo.',
        eu: 'QR bat sortzen URLa motarekin eta docusmart.online helbidearekin: sortutako kodea eta SVGn edo 10 cm-ko PDFn deskargatzeko, kopiatzeko edo inprimatzeko botoiak.',
        ru: 'Создание QR с типом URL и адресом docusmart.online: готовый код и кнопки, чтобы скачать его в SVG или PDF (10 см), скопировать или распечатать.',
        ja: '種類URLとアドレスdocusmart.onlineで作ったQR：生成されたコードと、SVGやPDF（10 cm）でのダウンロード、コピー、印刷のボタン。',
        ko: 'URL 유형과 docusmart.online 주소로 만든 QR: 생성된 코드와 SVG 또는 PDF(10cm)로 내려받기, 복사, 인쇄 버튼.',
        zh: '生成二维码，类型为网址，地址为 docusmart.online：生成的二维码，以及下载 SVG、PDF（10 厘米）、复制图片和打印的按钮。',
      },
    },
  ],
  'cambiar-el-tamano-de-una-foto': [
    {
      section: 0,
      after: 1,
      shot: 'redimensionar-imagen/opciones',
      alt: {
        es: 'Redimensionar imagen con una foto elegida, el modo Por pixeles, 1080 de ancho, el alto automático y la casilla Conservar la proporción marcada.',
        en: 'Resize image with a photo chosen, the By pixels mode, a width of 1080, automatic height and the Keep the aspect ratio box checked.',
        pt: 'Redimensionar imagem com uma foto escolhida, o modo Por pixels, 1080 de largura, a altura automática e a caixa Manter a proporção marcada.',
        fr: 'Redimensionner une image avec une photo choisie, le mode En pixels, 1080 de largeur, la hauteur automatique et la case Conserver les proportions cochée.',
        it: 'Ridimensionare immagine con una foto scelta, la modalità In pixel, 1080 di larghezza, l\'altezza Automatica e la casella Mantieni le proporzioni selezionata.',
        de: 'Bildgröße ändern mit einem ausgewählten Foto, dem Modus Nach Pixeln, 1080 Breite, automatischer Höhe und angekreuztem Feld Seitenverhältnis beibehalten.',
        ca: 'Redimensionar imatge amb una foto triada, el mode Per píxels, 1080 d\'amplada, l\'alçada en Automàtic i la casella Conservar la proporció marcada.',
        eu: 'Aldatu irudiaren tamaina argazki bat aukeratuta: Pixelen arabera modua, 1080eko zabalera, altuera automatikoa eta «Mantendu proportzioa» laukia markatuta.',
        ru: '«Изменить размер изображения» с выбранным фото: режим «В пикселях», ширина 1080, высота рассчитывается автоматически, флажок «Сохранять пропорции» отмечен.',
        ja: '写真を1枚選んだ「画像のサイズ変更」：「ピクセルで」モード、幅1080、高さは自動、「縦横比を保つ」にチェック。',
        ko: '사진 한 장을 고른 이미지 크기 조정 화면: 픽셀로 모드, 너비 1080, 높이 자동, 비율 유지 체크.',
        zh: '调整图片尺寸：已选择一张照片，模式为按像素，宽度 1080，高度自动，并勾选了保持比例。',
      },
    },
  ],
  'comprimir-archivos-en-zip': [
    {
      section: 0,
      after: 1,
      shot: 'comprimir-archivos/resultado',
      alt: {
        es: 'Así quedó el ZIP: tres archivos (contrato.pdf, informe.pdf y foto.jpg) a un lado y archivos.zip al otro, de 193 KB a 157 KB.',
        en: 'The finished ZIP: three files (contrato.pdf, informe.pdf and foto.jpg) on one side and archivos.zip on the other, from 193 KB to 157 KB.',
        pt: 'Assim ficou o ZIP: três arquivos (contrato.pdf, informe.pdf e foto.jpg) de um lado e archivos.zip do outro, de 193 KB para 157 KB.',
        fr: 'Le ZIP obtenu : trois fichiers (contrato.pdf, informe.pdf et foto.jpg) d\'un côté et archivos.zip de l\'autre, de 193 Ko à 157 Ko.',
        it: 'Ecco il tuo ZIP: tre file (contrato.pdf, informe.pdf e foto.jpg) da una parte e archivos.zip dall\'altra, da 193 KB a 157 KB.',
        de: 'So sieht die ZIP-Datei aus: drei Dateien (contrato.pdf, informe.pdf und foto.jpg) auf der einen Seite und archivos.zip auf der anderen, von 193 KB auf 157 KB.',
        ca: 'Així ha quedat el ZIP: tres fitxers (contrato.pdf, informe.pdf i foto.jpg) a un costat i archivos.zip a l\'altre, de 193 KB a 157 KB.',
        eu: 'Horrela geratu da ZIPa: hiru fitxategi (contrato.pdf, informe.pdf eta foto.jpg) alde batean eta archivos.zip bestean, 193 KBtik 157 KBra.',
        ru: 'Готовый ZIP: три файла (contrato.pdf, informe.pdf и foto.jpg) с одной стороны и archivos.zip с другой, со 193 КБ до 157 КБ.',
        ja: 'できあがったZIP：片側に3つのファイル（contrato.pdf、informe.pdf、foto.jpg）、もう片側にarchivos.zip。193 KBから157 KBに。',
        ko: '완성된 ZIP: 한쪽에는 파일 세 개(contrato.pdf, informe.pdf, foto.jpg), 다른 쪽에는 archivos.zip, 193 KB에서 157 KB로.',
        zh: '生成的 ZIP：一边是三个文件（contrato.pdf、informe.pdf 和 foto.jpg），另一边是 archivos.zip，从 193 KB 减小到 157 KB。',
      },
    },
  ],
  'recortar-los-margenes-de-un-pdf': [
    {
      section: 0,
      after: 1,
      shot: 'recortar-pdf/recorte',
      alt: {
        es: 'Recortar PDF después de Quitar márgenes en blanco: el recuadro rodea solo el texto del contrato, el resto de la página queda oscurecido y abajo se lee el tamaño que queda.',
        en: 'Crop PDF after Remove blank margins: the box surrounds only the text of the contract, the rest of the page is darkened and the remaining size is shown below.',
        pt: 'Cortar PDF depois de Remover margens em branco: o retângulo envolve só o texto do contrato, o resto da página fica escurecido e embaixo aparece o tamanho que vai ficar.',
        fr: 'Rogner un PDF après Supprimer les marges blanches : le cadre entoure seulement le texte du contrat, le reste de la page est assombri et la taille finale s\'affiche en dessous.',
        it: 'Ritagliare PDF dopo Rimuovi margini bianchi: il riquadro circonda solo il testo del contratto, il resto della pagina è scurito e sotto si legge la dimensione che resta.',
        de: 'PDF zuschneiden nach Leere Ränder entfernen: Der Rahmen umschließt nur den Text des Vertrags, der Rest der Seite ist abgedunkelt, und darunter steht die verbleibende Größe.',
        ca: 'Retallar PDF després de Treure marges en blanc: el requadre envolta només el text del contracte, la resta de la pàgina queda enfosquida i a sota es llegeix la mida que queda.',
        eu: 'Moztu PDFa «Kendu marjina zuriak» sakatu ondoren: laukitxoak kontratuaren testua bakarrik inguratzen du, orriaren gainerakoa ilunduta geratzen da eta behean geratzen den tamaina irakurtzen da.',
        ru: '«Обрезать PDF» после нажатия «Убрать пустые поля»: рамка охватывает только текст договора, остальная часть страницы затемнена, а внизу указан итоговый размер.',
        ja: '「空白の余白を削除」を押したあとの「PDFをトリミング」：枠が契約書の文字だけを囲み、ページの残りは暗くなり、下に残るサイズが表示されている。',
        ko: '빈 여백 없애기를 누른 뒤의 PDF 자르기 화면: 사각형이 계약서 텍스트만 둘러싸고 나머지 페이지는 어둡게 표시되며, 아래에 잘린 뒤의 크기가 보입니다.',
        zh: '点击去除空白边距后的裁剪 PDF：裁剪框只框住合同的文字，页面其余部分变暗，下方显示裁剪后的尺寸。',
      },
    },
  ],
  'cambiar-el-formato-de-una-imagen': [
    {
      section: 0,
      after: 0,
      shot: 'imagen-a-webp/resultado',
      alt: {
        es: 'Imagen a WebP: la foto antes, en JPG de 189 KB, y después, en WebP de 50 KB, con el mismo aspecto.',
        en: 'Image to WebP: the photo before, as a 189 KB JPG, and after, as a 50 KB WebP, looking the same.',
        pt: 'Imagem para WebP: a foto antes, em JPG de 189 KB, e depois, em WebP de 50 KB, com a mesma aparência.',
        fr: 'Image en WebP : la photo avant, en JPG de 189 Ko, et après, en WebP de 50 Ko, avec le même rendu.',
        it: 'Da immagine a WebP: la foto prima, in JPG da 189 KB, e dopo, in WebP da 50 KB, con lo stesso aspetto.',
        de: 'Bild in WebP: das Foto vorher als JPG mit 189 KB und nachher als WebP mit 50 KB, bei gleichem Aussehen.',
        ca: 'Imatge a WebP: la foto abans, en JPG de 189 KB, i després, en WebP de 50 KB, amb el mateix aspecte.',
        eu: 'Iruditik WebPra: argazkia lehen, 189 KBko JPGn, eta ondoren, 50 KBko WebPn, itxura berarekin.',
        ru: '«Изображение в WebP»: фото до — JPG на 189 КБ, и после — WebP на 50 КБ, внешне без изменений.',
        ja: '「画像をWebPに」：変換前は189 KBのJPG、変換後は50 KBのWebPの写真で、見た目は同じ。',
        ko: '이미지를 WebP로: 변환 전 189 KB JPG 사진과 변환 후 50 KB WebP 사진이 똑같아 보입니다.',
        zh: '图片转 WebP：转换前是 189 KB 的 JPG 照片，转换后是 50 KB 的 WebP，外观相同。',
      },
    },
  ],
  'borrar-la-ubicacion-y-los-datos-ocultos-de-una-foto': [
    {
      section: 1,
      after: 0,
      shot: 'quitar-metadatos/datos',
      alt: {
        es: 'Datos ocultos encontrados en una foto: cámara Apple iPhone 15, fecha de la foto y la ubicación GPS marcada en rojo, con el aviso de que la foto guarda el lugar exacto donde se tomó.',
        en: 'Hidden data found in a photo: Apple iPhone 15 camera, the date taken and the GPS location marked in red, with a warning that the photo stores the exact place where it was taken.',
        pt: 'Dados ocultos encontrados em uma foto: câmera Apple iPhone 15, data da foto e a localização GPS marcada em vermelho, com o aviso de que a foto guarda o lugar exato onde foi tirada.',
        fr: 'Données cachées trouvées dans une photo : appareil Apple iPhone 15, date de la photo et position GPS signalée en rouge, avec l\'avertissement que la photo enregistre l\'endroit exact où elle a été prise.',
        it: 'Dati nascosti trovati in una foto: fotocamera Apple iPhone 15, data dello scatto e posizione GPS segnata in rosso, con l\'avviso che la foto salva il luogo esatto in cui è stata scattata.',
        de: 'Gefundene versteckte Daten in einem Foto: Kamera Apple iPhone 15, Aufnahmedatum und der rot markierte GPS-Standort, mit dem Hinweis, dass das Foto den genauen Aufnahmeort speichert.',
        ca: 'Dades ocultes trobades en una foto: càmera Apple iPhone 15, data de la foto i la ubicació GPS marcada en vermell, amb l\'avís que la foto guarda el lloc exacte on es va fer.',
        eu: 'Argazki batean aurkitutako datu ezkutuak: Apple iPhone 15 kamera, argazkiaren data eta GPS kokapena gorriz markatuta, argazkiak atera zen leku zehatza gordetzen duela dioen abisuarekin.',
        ru: '«Найдено скрытых данных» в фото: камера Apple iPhone 15, дата съёмки и GPS-координаты, выделенные красным, с предупреждением, что фото хранит точное место съёмки.',
        ja: '写真から見つかった隠れたデータ：カメラApple iPhone 15、撮影日時、赤で示されたGPS位置情報と、撮影した正確な場所が写真に保存されているという警告。',
        ko: '사진에서 찾은 숨겨진 데이터: 카메라 Apple iPhone 15, 촬영 날짜, 빨간색으로 표시된 GPS 위치와 사진에 촬영한 정확한 장소가 저장되어 있다는 경고.',
        zh: '在一张照片中发现的隐藏数据：相机 Apple iPhone 15、拍摄日期，以及以红色标出的 GPS 位置，并提醒这张照片保存了拍摄的确切地点。',
      },
    },
  ],
  // Lote 4 (W-101): primero en español; los demás idiomas se suman al traducir.
  'sacar-el-audio-de-un-video': [
    {
      section: 1,
      after: 1,
      shot: 'video-a-mp3/opciones',
      alt: {
        es: 'Video a MP3 con el video vacaciones.mp4 cargado (852 KB, 8 segundos, 960 × 540), su reproductor, las opciones de formato MP3, M4A, WAV y OGG, la calidad Normal o Alta y el botón Extraer audio.',
      },
    },
    {
      section: 1,
      after: 2,
      shot: 'video-a-mp3/resultado',
      alt: {
        es: 'Audio listo: reproductor del MP3 extraído, el nombre del archivo y los botones Descargar, Compartir, Google Drive y Dropbox.',
      },
    },
  ],
  'comprimir-un-video-para-whatsapp': [
    {
      section: 1,
      after: 0,
      shot: 'comprimir-video/opciones',
      alt: {
        es: 'Comprimir video con el video vacaciones.mp4 cargado y la opción Tamaño máximo en WhatsApp (64 MB), junto a Por calidad, Discord (20 MB), Correo (25 MB) y Otro, y el botón Comprimir video.',
      },
    },
    {
      section: 1,
      after: 1,
      shot: 'comprimir-video/resultado',
      alt: {
        es: 'Video comprimido listo: cuánto pesaba, cuánto pesa ahora y el porcentaje ahorrado, con un reproductor para revisarlo, el nombre vacaciones-comprimido.mp4 y el botón Descargar.',
      },
    },
  ],
  'recortar-un-video-o-un-audio': [
    {
      section: 0,
      after: 1,
      shot: 'recortar-audio-video/tramo',
      alt: {
        es: 'Recortar audio o video con el video cargado, Inicio en 0:02 y Final en 0:06, los botones Marcar inicio aquí y Marcar final aquí, la duración del recorte (0:04) y el botón Recortar.',
      },
    },
  ],
  'quitar-el-fondo-de-una-foto': [
    {
      section: 0,
      after: 2,
      shot: 'quitar-fondo/resultado',
      alt: {
        es: 'Quitar fondo: la foto de una taza azul sobre una mesa, antes con la pared y la mesa de fondo y después sola, con el fondo transparente.',
      },
    },
  ],
  'pasar-un-audio-a-texto': [
    {
      section: 0,
      after: 2,
      shot: 'audio-a-texto/texto',
      alt: {
        es: 'Transcripción de una nota de voz en español, con el idioma detectado, el texto editable y los botones Copiar, .txt, Word (.docx), .srt y .vtt.',
      },
    },
  ],
  'convertir-un-powerpoint-a-pdf': [
    {
      section: 1,
      after: 1,
      shot: 'powerpoint-a-pdf/resultado',
      alt: {
        es: 'PowerPoint a PDF: a la izquierda la presentación .pptx de 41 KB y a la derecha el PDF de 3 páginas con la portada «Informe trimestral», el nombre del archivo y el botón Descargar.',
      },
    },
  ],
  'abrir-un-csv-en-excel': [
    {
      section: 1,
      after: 1,
      shot: 'csv-a-excel/resultado',
      alt: {
        es: 'CSV a Excel: el archivo inventario.csv convertido en una hoja con las columnas Código, Producto, Cantidad, Precio y Proveedor, los códigos con sus ceros a la izquierda y el aviso de 7 filas en 1 hoja.',
      },
    },
  ],
  'contar-las-palabras-de-un-texto': [
    {
      section: 0,
      after: 1,
      shot: 'contador-de-palabras/conteo',
      alt: {
        es: 'Contador de palabras con un texto sobre el agua: 101 palabras, 548 caracteres, 446 sin espacios, 7 frases, 3 párrafos, 5 líneas y tiempos de lectura y en voz alta.',
      },
    },
    {
      section: 2,
      after: 0,
      shot: 'contador-de-palabras/lectura',
      alt: {
        es: 'Nivel de lectura del texto: 89 de 100, fácil, con una barra verde y la fórmula de Fernández Huerta usada para el español.',
      },
    },
  ],
  'crear-una-contrasena-segura': [
    {
      section: 1,
      after: 1,
      shot: 'generador-de-contrasenas/contrasena',
      alt: {
        es: 'Generador de contraseñas con una contraseña de 20 caracteres, fuerza muy fuerte, los botones Copiar y Generar otra, y las opciones de minúsculas, mayúsculas, números, símbolos y evitar caracteres que se confunden.',
      },
    },
  ],
  // Lote 5 (W-101), por ahora solo en español.
  'reducir-el-peso-de-una-foto': [
    {
      section: 1,
      after: 1,
      shot: 'comprimir-imagen/opciones',
      alt: {
        es: 'Comprimir imagen con dos fotos en la lista, el nivel Recomendada, el formato Igual que la original, el tamaño máximo de 200 KB elegido y el botón Comprimir 2 imágenes.',
      },
    },
  ],
  'recortar-una-foto': [
    {
      section: 1,
      after: 1,
      shot: 'recortar-imagen/recuadro',
      alt: {
        es: 'Recortar imagen con la proporción 1:1 elegida, el recuadro cuadrado sobre la foto de un documento, el resultado de 1200 × 1200 px, el botón Restablecer y el botón Recortar imagen.',
      },
    },
  ],
  'convertir-un-word-a-pdf': [
    {
      section: 1,
      after: 1,
      shot: 'word-a-pdf/resultado',
      alt: {
        es: 'Word a PDF: el informe de avance antes y después, con su título, sus viñetas, una tabla con encabezado azul y el número de página al pie, ya convertido en un PDF de 1 página.',
      },
    },
  ],
  'convertir-un-excel-a-pdf': [
    {
      section: 1,
      after: 1,
      shot: 'excel-a-pdf/resultado',
      alt: {
        es: 'Excel a PDF: una cotización con las columnas Producto, Cantidad, Precio unitario y Total, convertida en una tabla de un PDF de 1 página con los números alineados a la derecha.',
      },
    },
  ],
  'llenar-un-formulario-pdf': [
    {
      section: 1,
      after: 1,
      shot: 'llenar-formulario-pdf/campos',
      alt: {
        es: 'Llenar formulario PDF: la página con los campos marcados y, al lado, el nombre, el documento y la ciudad ya escritos, el aviso de que falta el correo, la opción Aplanar y el botón Llenar formulario.',
      },
    },
  ],
  'sacar-las-imagenes-de-un-pdf': [
    {
      section: 1,
      after: 1,
      shot: 'extraer-imagenes-pdf/imagenes',
      alt: {
        es: 'Extraer imágenes con la foto encontrada en la página 1, de 1200×1600 en JPG, marcada para descargar.',
      },
    },
  ],
  'leer-un-codigo-qr': [
    {
      section: 1,
      after: 1,
      shot: 'leer-codigo-qr/resultado',
      alt: {
        es: 'Leer QR desde imagen: el código leído es una URL, https://docusmart.online, con el aviso Este enlace lleva a: docusmart.online y los botones Abrir enlace y Copiar.',
      },
    },
  ],
  'abrir-un-archivo-rar-o-zip': [
    {
      section: 1,
      after: 1,
      shot: 'descomprimir-archivos/contenido',
      alt: {
        es: 'Descomprimir archivos con documentos.zip abierto: 5 de 5 archivos elegidos, entre ellos una carpeta de fotos y dos PDF, los botones Todos y Ninguno, y el botón Extraer archivos.',
      },
    },
  ],
  // Lote 6 (W-101), por ahora solo en español.
  'quitar-la-contrasena-de-un-pdf': [
    {
      section: 1,
      after: 1,
      shot: 'desbloquear-pdf/resultado',
      alt: {
        es: 'Desbloquear PDF terminado: el PDF protegido y la copia sin contraseña lado a lado, con el aviso de que ya abre sin contraseña ni restricciones y el botón Descargar.',
      },
    },
  ],
  'hacer-una-foto-tamano-documento': [
    {
      section: 1,
      after: 1,
      shot: 'foto-tamano-documento/encuadre',
      alt: {
        es: 'Foto tamaño documento con la medida 3,5 × 4,5 cm, el recuadro sobre la cara, el tamaño de impresión de 413 × 531 px a 300 ppp, el fondo Blanco y la hoja de 10 × 15 cm con 8 copias.',
      },
    },
  ],
  'resumir-un-pdf': [
    {
      section: 1,
      after: 1,
      shot: 'resumir-pdf/resumen',
      alt: {
        es: 'Resumir PDF con el resumen de un informe: cuántas palabras tenía y cuántas quedaron, las palabras clave, el resumen en viñetas y los botones Copiar, .txt y Word.',
      },
    },
  ],
  'poner-marca-de-agua-a-una-foto': [
    {
      section: 1,
      after: 1,
      shot: 'marca-de-agua-imagen/opciones',
      alt: {
        es: 'Marca de agua en imágenes con dos fotos en la lista, el texto © Tu nombre en mosaico, las barras de tamaño y opacidad, la vista previa y el botón Aplicar a 2 imágenes.',
      },
    },
  ],
  'convertir-un-pdf-a-powerpoint': [
    {
      section: 1,
      after: 1,
      shot: 'pdf-a-powerpoint/resultado',
      alt: {
        es: 'PDF a PowerPoint: a la izquierda el PDF original de 3 páginas y a la derecha la presentación PPTX con su peso, bajo el título Así quedó tu presentación de PowerPoint, con el nombre del archivo y el botón Descargar.',
      },
    },
  ],
  'unir-varios-videos-en-uno': [
    {
      section: 1,
      after: 1,
      shot: 'unir-videos/lista',
      alt: {
        es: 'Unir videos con tres videos en la lista (llegada, playa y cena), flechas para subir y bajar cada uno, la zona para agregar más archivos y el botón Unir videos.',
      },
    },
  ],
  'convertir-un-video-en-gif': [
    {
      section: 1,
      after: 1,
      shot: 'video-a-gif/opciones',
      alt: {
        es: 'Video a GIF con un video cargado, el ancho de 480 px y la fluidez de 10 cuadros/s elegidos, el tramo de 0:02 a 0:05 con su duración y el botón Crear GIF.',
      },
    },
  ],
  'comparar-dos-textos': [
    {
      section: 1,
      after: 2,
      shot: 'comparar-textos/diferencias',
      alt: {
        es: 'Comparar textos: dos versiones de una cláusula de arriendo y, en Diferencias, treinta tachado en rojo y sesenta en verde, con el resumen de palabras agregadas y borradas, el porcentaje de parecido y el botón Copiar diferencias.',
      },
    },
  ],
}

// Textos alternativos de los lotes 4, 5 y 6 en los demás idiomas (en el orden de las capturas).
for (const lote of [LOTE_4, LOTE_5, LOTE_6])
  for (const [lang, { alts }] of Object.entries(lote))
    for (const [slug, list] of Object.entries(alts)) GUIDE_IMAGES[slug].forEach((img, i) => (img.alt[lang] = list[i]))

/**
 * La captura que representa la guía al compartirla (og:image, W-102): la marcada con `og`; si no hay,
 * la del resultado; si tampoco, la primera. scripts/og-guides.py arma con ella la imagen de 1200x630.
 */
export function ogShot(slug) {
  const imgs = GUIDE_IMAGES[slug] ?? []
  return (imgs.find((i) => i.og) ?? imgs.find((i) => i.shot.endsWith('/resultado')) ?? imgs[0])?.shot
}
