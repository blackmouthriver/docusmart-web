// Guías del lote 5 (W-101) en inglés: textos y textos alternativos de sus capturas.
export default {
  guides: {
    'reducir-el-peso-de-una-foto': {
      slug: 'reduce-the-size-of-a-photo',
      title: 'How to reduce the file size of a photo, free and without uploading it | DocuSmart',
      description:
        'Shrink your JPG, PNG, WebP or HEIC photos for email, WhatsApp or a form that asks for less than 200 KB. Free, in batches and without uploading them anywhere.',
      h1: 'How to reduce the file size of a photo',
      lead: "A phone photo can weigh 4 or 5 MB: too much for an email, a web page or the portal that only accepts 200 KB files. Here you make it lighter without the difference showing.",
      sections: [
        {
          h2: "What it's for",
          body: [
            "Lighter photos are sent faster, take up less space on your phone and make a web page load sooner. Besides, many online applications set a size limit for the photo or the scanned document, and if you go over it the system won't let you continue.",
          ],
        },
        {
          h2: 'Step by step',
          body: [
            'Open [Compress image](/comprimir-imagen) and tap to choose one or more images: JPG, PNG, WebP, HEIC, GIF or BMP. You can add more later; each one appears in the list with its file size.',
            'Choose the **Compression level**, the **Format** and, if you were asked for a specific size, the **Maximum size**, as in the image. Then press **Compress** (with several photos, the button says how many there are).',
            "You'll see the photo before and after, and how much it shrank: for example, “From 3.8 MB to 420 KB (89% smaller)”. Download each image with its button or, if there are several, all together in a ZIP.",
          ],
        },
        {
          h2: 'Which level to choose',
          body: [
            { ul: [
              '**Light**: almost no visible difference; keeps the original dimensions of the photo.',
              '**Recommended**: a good balance; brings the photo down to at most 2560 px on its longest side, ideal for sending or posting.',
              '**Maximum**: the lightest; at most 1600 px on its longest side, for email or WhatsApp.',
              '**Custom**: you choose the **Quality** with a slider, from 10% to 100%.',
            ] },
            "If a photo was already optimized and can't be reduced any further, DocuSmart gives you back the original instead of a copy that weighs the same or more.",
          ],
        },
        {
          h2: "When you're asked for an exact size",
          body: [
            "Under **Maximum size** choose 50 KB, 100 KB, 200 KB, 500 KB or 1 MB, or **Other** to type the number of KB you need. DocuSmart first lowers the quality and, if that isn't enough, also the dimensions of the image until it fits. If a photo can't reach that size without being damaged too much, it tells you which one, so you can try a higher limit.",
            "Under **Format**, **Same as original** keeps each image in its format: a PNG stays a PNG, so it keeps its transparent background. **JPG** is the one most widely accepted in forms, and **WebP** is even lighter and works well for web pages.",
            { tip: 'If what you need is a size in pixels (for example, 1080 wide), first use [Resize image](/redimensionar-imagen) and then compress it.' },
          ],
        },
        {
          h2: 'Your photos never leave your device',
          body: [
            "The compression happens inside your browser: the photos aren't uploaded to any server. Also, compressing removes the photo's hidden data (EXIF), such as the GPS location, which you don't need to send to anyone.",
          ],
        },
      ],
      steps: [
        { name: 'Choose the photos', text: 'Go to docusmart.online/en/compress-image and choose one or more images.' },
        { name: 'Pick the level', text: "Light, Recommended, Maximum or Custom and, if you're asked for one, a maximum size." },
        { name: 'Compress', text: 'Press Compress and compare the before and after.' },
        { name: 'Download', text: 'Download each image or all of them together in a ZIP.' },
      ],
      faq: [
        ['How much smaller does it get?', 'It depends on the photo. With the Recommended level, a phone photo usually shrinks by 60% to 90%.'],
        ['Is the difference noticeable?', 'With the Light and Recommended levels, hardly at all to the naked eye. The Maximum level also reduces the dimensions, to 1600 px on the longest side.'],
        ['Can I compress several photos at once?', "Yes. Choose them all: they're compressed with the same options and you download them together in a ZIP."],
      ],
    },
    'recortar-una-foto': {
      slug: 'crop-a-photo',
      title: 'How to crop a photo to a square, 16:9 or freehand, free | DocuSmart',
      description:
        'Crop a photo to 1:1 for your profile, to 16:9 for a cover or freehand, by dragging the box. Free, without losing quality and without uploading the photo.',
      h1: 'How to crop a photo',
      lead: 'Remove what you don\'t need at the edges, make a photo square for your profile or fit it to the size of a cover: with Crop image you choose the box and keep only that part.',
      sections: [
        {
          h2: "What it's for",
          body: [
            "A photo rarely comes out perfectly framed: there's a piece of table, a finger in the corner or too much sky. And many platforms ask for a specific shape, like a square profile picture or a wide cover. Cropping lets you choose exactly which part shows, and the photo also gets lighter, because it has fewer pixels.",
          ],
        },
        {
          h2: 'Step by step',
          body: [
            "Open [Crop image](/recortar-imagen) and tap to choose an image. You'll see its name and its dimensions in pixels, and a box on top of the photo.",
            "Pick an **Aspect ratio** or leave it on **Free**, and adjust the box by dragging its edges, its corners or the whole box, as in the image. Below you'll see the size the result will have in pixels. If you make a mistake, **Reset** centers the box again.",
            'Press **Crop image**. Compare the photo before and after and download it.',
          ],
        },
        {
          h2: 'Which aspect ratio to use',
          body: [
            { ul: [
              '**1:1** (square): profile pictures on WhatsApp, Instagram and most social networks.',
              '**16:9**: covers, video thumbnails and wide screens. **9:16** is the same but vertical, for stories.',
              '**4:3** and **3:4**: those of printed photos and many cameras.',
              '**Free**: the box takes whatever shape you want, to remove just one edge.',
            ] },
            "With a fixed aspect ratio, when you move one edge the other adjusts by itself so the shape doesn't change. That way you don't have to calculate anything: you just move the box until what matters is inside, for example your face in the center of your profile picture.",
            { tip: 'If you then need an exact size, like 1080 × 1080 px, crop to 1:1 first and then use [Resize image](/redimensionar-imagen).' },
          ],
        },
        {
          h2: "It doesn't lose quality",
          body: [
            'Cropping only removes the part outside the box: what you keep retains its resolution, without being compressed more than needed. If the file is still heavy, you can reduce its size afterwards with [Compress image](/comprimir-imagen).',
          ],
        },
        {
          h2: 'Your photo never leaves your device',
          body: [
            "Everything happens in your browser: the photo isn't uploaded to any server. The photo's hidden data (EXIF), such as the GPS location, is also removed.",
          ],
        },
      ],
      steps: [
        { name: 'Choose the photo', text: 'Go to docusmart.online/en/crop-image and choose the image.' },
        { name: 'Pick the aspect ratio', text: 'Free, 1:1, 16:9 or another.' },
        { name: 'Adjust the box', text: 'Drag the edges, the corners or the whole box.' },
        { name: 'Crop', text: 'Press Crop image and download the result.' },
      ],
      faq: [
        ['Which aspect ratio should I use for a profile picture?', '1:1, the square one. For covers and videos, 16:9; for stories, 9:16.'],
        ['Does cropping lose quality?', 'No: only the part outside the box is removed, and the rest keeps its resolution.'],
        ['Can I crop several photos at once?', 'No: cropping is done one photo at a time, because each one needs its own box.'],
      ],
    },
    'convertir-un-word-a-pdf': {
      slug: 'convert-word-to-pdf',
      title: 'How to convert Word to PDF for free, without Office or sign-up | DocuSmart',
      description:
        'Turn a Word document (.docx) into a PDF with its headings, tables, images and page numbers, from your phone or your computer. Free and without uploading the file.',
      h1: 'How to convert a Word document to PDF',
      lead: "A PDF looks the same on any device and nobody changes it by accident. That's why it's the format asked for résumés, assignments and applications. Here you convert your Word document without having Office installed.",
      sections: [
        {
          h2: "What it's for",
          body: [
            'A Word document can look different depending on the program, the version or the fonts of the device that opens it: tables shift, page breaks change. A PDF stays fixed. Convert it before you send a résumé, hand in an assignment or upload a document to a portal.',
          ],
        },
        {
          h2: 'Step by step',
          body: [
            'Open [Word to PDF](/word-a-pdf) and tap to select a Word document (.docx), or drag it onto the page. It appears in the list with its name and file size.',
            "Press **Convert**. In a few seconds you'll see **Here's your PDF**, with the preview of the result next to the original document, as in the image.",
            'Check the pages, change the name if you like and press **Download**, or send it straight away with **Share**, **Google Drive** or **Dropbox**.',
          ],
        },
        {
          h2: 'What is kept',
          body: [
            { ul: [
              '**Page**: the size, the margins, the header and the footer with the page number.',
              '**Text**: the headings, colors, highlighting, indents and line spacing.',
              '**Lists and tables**: bullets and numbering, and tables with their widths, merged cells and backgrounds.',
              '**Images**: at their size.',
            ] },
            'The text uses free fonts with the same measurements as Calibri and Times New Roman, so lines and pages break in almost the same place. Charts, SmartArt and images that float around the text may come out different: check those pages in the preview.',
            { tip: "It only works with .docx (Word 2007 and later). If your file is an old .doc, open it in Word and save it as .docx." },
          ],
        },
        {
          h2: 'The other way around',
          body: [
            "If you have a PDF and need to edit it in Word, use [PDF to Word](/pdf-a-word). And if the PDF you got is too big for an email or a portal, reduce its size with [Compress PDF](/comprimir-pdf).",
          ],
        },
        {
          h2: 'Your document never leaves your device',
          body: [
            "The conversion happens inside your browser: the document isn't uploaded to any server. That matters with what usually gets converted to PDF, such as contracts, résumés or assignments not yet handed in.",
          ],
        },
      ],
      steps: [
        { name: 'Choose the Word file', text: 'Go to docusmart.online/en/word-to-pdf and choose the .docx document.' },
        { name: 'Convert', text: 'Press Convert.' },
        { name: 'Check it', text: 'Look at the PDF preview next to the original.' },
        { name: 'Download', text: 'Download the PDF or share it.' },
      ],
      faq: [
        ['Does it look the same as in Word?', 'Very similar: it keeps margins, headers, tables, lists and images. Charts, SmartArt and floating images may come out different.'],
        ['Does it work with .doc files?', 'No: only .docx. Open the .doc in Word and save it as .docx.'],
        ['Do I need Office?', 'No. DocuSmart does the conversion in your browser, on your phone or your computer.'],
      ],
    },
    'convertir-un-excel-a-pdf': {
      slug: 'convert-excel-to-pdf',
      title: 'How to convert Excel to PDF with each sheet as a table, free | DocuSmart',
      description:
        'Turn an Excel workbook (.xlsx) into a PDF: each sheet becomes a table with its header on every page. Free, with nothing to install and without uploading the file.',
      h1: 'How to convert an Excel file to PDF',
      lead: 'To send a quote, an inventory or a report that nobody should modify, a PDF is best. Here you convert your Excel workbook and each sheet becomes a table that is easy to read and print.',
      sections: [
        {
          h2: "What it's for",
          body: [
            "A spreadsheet can be changed by accident, and when it's opened in another program the columns sometimes don't fit or the printout gets cut off. In a PDF the numbers stay fixed and look the same on any device, ideal for sending a quote, a price list or a report.",
          ],
        },
        {
          h2: 'Step by step',
          body: [
            'Open [Excel to PDF](/excel-a-pdf) and tap to select an Excel workbook (.xlsx), or drag it onto the page.',
            "Press **Convert**. In a few seconds you'll see **Here's your PDF**, with the preview next to the original file, as in the image.",
            'Check the pages, change the name if you like and press **Download**, or send it straight away with **Share**, **Google Drive** or **Dropbox**.',
          ],
        },
        {
          h2: 'How each sheet turns out',
          body: [
            { ul: [
              '**One table per sheet**: each sheet in the workbook becomes a table in the PDF.',
              "**Header on every page**: if the table takes up several pages, the row of headings is repeated at the top, so you don't have to go back to see what each column was.",
              '**Wide sheets**: with more than 6 columns the PDF uses landscape pages, and with more than 10, a smaller font, so everything fits.',
              '**Numbers**: the values are saved (the results of the formulas), with numbers aligned to the right.',
            ] },
            "Excel's colors, borders and charts aren't included: the PDF shows the data in a clean table.",
            { tip: 'If a sheet has a huge number of columns, first copy only the ones you need to show to another sheet. The PDF will be much easier to read.' },
          ],
        },
        {
          h2: 'Other Excel conversions',
          body: [
            'If you have the table in a PDF and need it in Excel to add up or filter, use [PDF to Excel](/pdf-a-excel). And if a program or a platform asks you for the data as CSV, use [Excel to CSV](/excel-a-csv).',
          ],
        },
        {
          h2: 'Your data never leaves your device',
          body: [
            "The conversion happens inside your browser: the workbook isn't uploaded to any server. That matters with what a spreadsheet usually holds, such as prices, payrolls or customer data.",
          ],
        },
      ],
      steps: [
        { name: 'Choose the Excel file', text: 'Go to docusmart.online/en/excel-to-pdf and choose the .xlsx workbook.' },
        { name: 'Convert', text: 'Press Convert.' },
        { name: 'Check it', text: 'Look at how each sheet turned out in the preview.' },
        { name: 'Download', text: 'Download the PDF or share it.' },
      ],
      faq: [
        ['What if the sheet is very wide?', 'With more than 6 columns the PDF uses landscape pages, and with more than 10 a smaller font.'],
        ['Are formulas kept?', "Their results are kept. Colors, borders and charts aren't included."],
        ['Does it work with old .xls files?', 'No: only .xlsx. Open the file in Excel and save it as .xlsx.'],
      ],
    },
    'llenar-un-formulario-pdf': {
      slug: 'fill-in-a-pdf-form',
      title: 'How to fill in a PDF form without printing it, free | DocuSmart',
      description:
        'Fill in the fields of a PDF form from your phone or computer, save your answers and flatten it to send it. Free and without uploading your data to the internet.',
      h1: 'How to fill in a PDF form without printing it',
      lead: 'Applications, registrations, updates to your details: many forms arrive as PDFs with boxes to type in. Here you fill them in on screen, without printing or scanning, and get them ready to send.',
      sections: [
        {
          h2: "What it's for",
          body: [
            "Printing a form, filling it in by hand and scanning it takes time, and the handwriting is sometimes hard to read. If the PDF has fillable fields, you can type the answers directly, check that nothing is missing and send it in minutes.",
          ],
        },
        {
          h2: 'Step by step',
          body: [
            'Open [Fill in PDF form](/llenar-formulario-pdf) and tap to select the PDF form. DocuSmart finds its fields, tells you how many it has and marks them on the page.',
            "Type your answers in the list of fields, ordered by page, as in the image. Tapping a box on the page opens its field, and the other way around. Required fields have an asterisk, and at the bottom you see how many fields already have an answer.",
            "If you're going to send it, check **Flatten the form** and press **Fill in the form**. You'll see **Here's your form**: check it and download it.",
            { tip: 'If a required field is missing, DocuSmart tells you which ones before you send it incomplete.' },
          ],
        },
        {
          h2: 'Which fields can be filled in',
          body: [
            { ul: [
              "**Text boxes**: names, addresses, dates. If the field has a character limit, you'll see how many you've used.",
              '**Checkboxes**: to check or uncheck.',
              '**Options**: you choose one of several; with **Clear selection** you leave it blank again.',
              '**Dropdowns**: **— Choose an option —** shows until you pick one.',
            ] },
            "It works with PDF forms that have fillable fields (AcroForm), which are the vast majority. If the PDF has no fields, DocuSmart tells you, and you can create them yourself with **Create fields**, or write on top with [Edit PDF](/editar-pdf).",
          ],
        },
        {
          h2: 'Flatten, save and fill in again',
          body: [
            "**Flatten** turns the answers into a fixed part of the document: they look the same in any reader and can no longer be changed. It's what we recommend for sending it. If you don't flatten it, the form stays editable and you can finish it later here or in any PDF reader.",
            'With **Save answers** you download a file with what you typed, and with **Load answers** you put it back into the same form. It\'s useful for forms you fill in every month or every semester. If it also needs to be signed, do it afterwards with [Sign PDF](/firmar-pdf).',
          ],
        },
        {
          h2: 'Your data never leaves your device',
          body: [
            'The form and your answers are processed inside your browser; nothing is uploaded to a server. That matters, because a form usually asks for your ID number, your address or your health information.',
          ],
        },
      ],
      steps: [
        { name: 'Open the form', text: 'Go to docusmart.online/en/fill-pdf-form and choose the PDF.' },
        { name: 'Type your answers', text: 'Fill in each field; required ones have an asterisk.' },
        { name: 'Flatten it', text: "Check Flatten the form if you're going to send it." },
        { name: 'Save it', text: 'Press Fill in the form and download the PDF.' },
      ],
      faq: [
        ['What does flattening mean?', 'That the answers become fixed in the document and can no longer be changed. Without flattening, the form stays editable.'],
        ["What do I do if the PDF has no fields?", 'You can create them yourself with Create fields, or write on top with Edit PDF.'],
        ['Can I keep filling it in later?', "Yes, if you don't flatten it. You can also save your answers in a file and load them again."],
      ],
    },
    'sacar-las-imagenes-de-un-pdf': {
      slug: 'extract-images-from-a-pdf',
      title: 'How to extract the images from a PDF in their original quality | DocuSmart',
      description:
        'Extract the photos, logos and graphics inside a PDF, each one separately and without losing quality. Choose which ones you want and download them in a ZIP. Free.',
      h1: 'How to extract the images from a PDF',
      lead: "A product photo in a catalog, the logo on a document, a floor plan inside a report: with Extract images you get them out exactly as they are in the PDF, without blurry screenshots.",
      sections: [
        {
          h2: "What it's for",
          body: [
            "A screenshot loses resolution and takes in whatever is around it. Extracting the image gives you the original file that was placed inside the PDF, at its real size, ready to use in a presentation, a web page or a post. And if the PDF has lots of photos, you get them all at once instead of capturing them one by one.",
          ],
        },
        {
          h2: 'Step by step',
          body: [
            "Open [Extract images from a PDF](/extraer-imagenes-pdf) and tap to select a PDF. You'll see a preview of its pages.",
            'Press **Find images**. All the photos and graphics it contains appear, each one with the page it comes from, its dimensions, its format and its file size, as in the image.',
            'Tap the ones you want to choose them, or use **Select all**. Download them one by one with their button or all the chosen ones together in a ZIP.',
          ],
        },
        {
          h2: 'Quality and decorations',
          body: [
            { ul: [
              '**JPEG photos**: come out identical to the originals, copied as they are.',
              '**The rest**: are saved as PNG, which loses no quality.',
              "**Small images**: the option to skip icons, bullets and decorations under 40 px comes checked, so they don't fill up the list. Uncheck it if you're looking for an icon.",
            ] },
            "If an image uses an unusual format the browser can't convert (JPEG 2000, fax or JBIG2), DocuSmart tells you how many there are. Above the results it also tells you how many images will be saved in the ZIP.",
            { tip: 'Nothing shows up? If the PDF is a scanned document, each page is a single large image: for that, use [PDF to JPG](/pdf-a-jpg).' },
          ],
        },
        {
          h2: 'Just the photos or the whole page?',
          body: [
            "Extract images takes out only what's inside, without the text. If you want the whole page as an image, with its layout, use [PDF to JPG](/pdf-a-jpg). And if the photos you extracted are large, reduce their size with [Compress image](/comprimir-imagen).",
          ],
        },
        {
          h2: 'Your PDF never leaves your device',
          body: [
            "Everything happens inside your browser: the PDF isn't uploaded to any server. Respect copyright: use images from documents that are yours or that you have permission to use.",
          ],
        },
      ],
      steps: [
        { name: 'Choose the PDF', text: 'Go to docusmart.online/en/extract-images-from-pdf and choose the file.' },
        { name: 'Find the images', text: 'Press Find images.' },
        { name: 'Choose the ones you want', text: 'Tap them or use Select all.' },
        { name: 'Download them', text: 'One by one or all together in a ZIP.' },
      ],
      faq: [
        ['Do the images lose quality?', 'No. JPEG photos come out identical to the originals and the rest are saved as PNG, which loses no quality.'],
        ["Why doesn't anything show up in a scanned PDF?", 'Because each scanned page is a single image. For that, use PDF to JPG.'],
        ["What's the difference from PDF to JPG?", 'PDF to JPG turns each whole page into an image; Extract images takes out only the photos and graphics inside.'],
      ],
    },
    'leer-un-codigo-qr': {
      slug: 'read-a-qr-code',
      title: 'How to read a QR code with your camera or from a photo | DocuSmart',
      description:
        'Read a QR code with your phone or computer camera, or from a photo, a screenshot or a PDF. It shows you where it leads before you open it. Free and with no app.',
      h1: 'How to read a QR code',
      lead: "A QR code on a poster, on a restaurant table or in a screenshot someone sent you in a chat: here you read it from your browser, without installing an app, and see what it contains before opening anything.",
      sections: [
        {
          h2: "What it's for",
          body: [
            "Not every phone reads QR codes from the camera, and a computer almost never does. Besides, the code often isn't in front of you but in a photo, a screenshot or a PDF. With the QR code reader you can read it in any of those cases.",
          ],
        },
        {
          h2: 'Step by step',
          body: [
            'Open [QR code reader](/leer-codigo-qr). With **Camera**, press **Open camera** and point it at the code; the first time, the browser asks for permission to use it. With **From image**, press **Choose image or PDF** and pick the photo, the screenshot or the document.',
            "The code is read automatically. You'll see what type of data it is (**URL**, **Text**, **Wi-Fi**, **Contact**, **Email**, **Phone** and others) and its content, as in the image.",
            'Use the matching button: **Open link**, **Copy**, **Copy password** for a Wi-Fi network or **Save contact (.vcf)**. To read another one, press **Read another QR**.',
            { tip: 'You can also paste a screenshot with a QR code (Ctrl+V) without saving it as a file first.' },
          ],
        },
        {
          h2: 'Before opening a link',
          body: [
            "A QR code can lead to any page, so DocuSmart never opens it by itself. First it shows you **This link goes to:** with the name of the site, so you can check it's the one you expect, and it warns you if the link isn't encrypted (http) or if the domain uses letters from other alphabets that can imitate another site.",
            { ul: [
              'Be wary of QR codes stuck on top of others in public places.',
              "Don't type passwords or payment details on a page you reached through a QR code if you're not sure it's the right one.",
            ] },
          ],
        },
        {
          h2: 'Wi-Fi, contacts and protected QR codes',
          body: [
            "With a **Wi-Fi** QR code you see the network name and can copy the password; the browser can't connect for you, so you paste it into your Wi-Fi settings. If the code was created with DocuSmart and has a password, it asks you for it to show the content. To make your own codes, use [Create and read QR codes](/crear-codigo-qr).",
          ],
        },
        {
          h2: 'The image never leaves your device',
          body: [
            'The code is read inside your browser: neither the camera image nor your photos are sent to any server. The QR codes you read are kept in the history, which is saved only in this browser.',
          ],
        },
      ],
      steps: [
        { name: 'Open the reader', text: 'Go to docusmart.online/en/qr-code-reader.' },
        { name: 'Choose the source', text: 'Camera to point at the code, or From image for a photo, a screenshot or a PDF.' },
        { name: 'Check the content', text: "Look at the type of data and, if it's a link, which site it leads to." },
        { name: 'Use it', text: 'Open the link, copy the text or save the contact.' },
      ],
      faq: [
        ['Do I need to install an app?', 'No. It works in the browser on your phone or your computer.'],
        ['Can I read a QR code that is in a photo or a PDF?', 'Yes. Choose From image and pick the photo, the screenshot or the PDF, or paste the screenshot with Ctrl+V.'],
        ['Is it safe to open the link in a QR code?', 'Before opening it, we show you which site it leads to. Be wary of any that ask for your details or a payment.'],
      ],
    },
    'abrir-un-archivo-rar-o-zip': {
      slug: 'open-a-rar-or-zip-file',
      title: 'How to open a RAR, ZIP or 7Z file without installing programs | DocuSmart',
      description:
        'Extract RAR, ZIP, 7Z, TAR or GZ files from your browser, also password-protected ones. Choose what to extract and download it. Free, with nothing to install.',
      h1: 'How to open a RAR or ZIP file',
      lead: "Someone sent you a RAR or a ZIP and your phone or your work computer won't open it. Here you extract it in the browser, see what's inside and take out only what you need.",
      sections: [
        {
          h2: "What it's for",
          body: [
            "Compressed files bundle many documents into one, but to use them you have to open them. On a phone or on a computer where you can't install programs, that's often a problem, especially with RAR and 7Z.",
          ],
        },
        {
          h2: 'Step by step',
          body: [
            'Open [Extract RAR, ZIP and 7Z](/descomprimir-archivos) and tap to open a compressed file: ZIP, RAR, 7Z, TAR, GZ, ISO, CAB and more. If it\'s split into several parts (.001, .002…), choose them all at once.',
            "You'll see the list of files it contains, with their size, as in the image. They all come selected: uncheck the ones you don't want, or use **All** and **None**.",
            "Press **Extract files** (or **Extract 3 selected**, if you don't want them all). Download each file with its button or all of them together in a ZIP, with their folders. You can preview PDFs, images and text files first with the eye icon.",
          ],
        },
        {
          h2: 'If it has a password',
          body: [
            'If the file is protected, DocuSmart tells you with **This file has a password** and asks for the **Password** before extracting it. For 7Z files that also hide the file names, it asks for it first so it can show you the list.',
            { tip: "If the password isn't correct, it tells you and you can type it again. Check uppercase and lowercase: they count." },
          ],
        },
        {
          h2: 'Which formats it opens',
          body: [
            { ul: [
              '**ZIP**: the most common; Windows and phones can open it too.',
              '**RAR** (including RAR5) and **7Z**: the ones that usually need WinRAR or 7-Zip.',
              '**TAR**, **GZ**, **BZ2**, **XZ** and **TAR.GZ**: common in software downloads and backups.',
            ] },
            "The engine is 7-Zip, the same as in the desktop application. If the file is very large, keep in mind that everything is processed in the browser's memory. To go the other way and bundle files into a ZIP, use [Compress files (ZIP and 7Z)](/comprimir-archivos).",
          ],
        },
        {
          h2: 'Your files never leave your device',
          body: [
            "Everything is extracted inside your browser: the file isn't uploaded to any server. Only open it if you know where it comes from: a compressed file can contain programs, and opening it here doesn't change that.",
          ],
        },
      ],
      steps: [
        { name: 'Choose the file', text: 'Go to docusmart.online/en/unzip-files and choose the RAR, ZIP or 7Z.' },
        { name: 'Type the password', text: 'Only if the file has one.' },
        { name: 'Choose what to extract', text: 'Leave the files you want checked.' },
        { name: 'Extract', text: 'Press Extract files and download them.' },
      ],
      faq: [
        ['Which formats can I open?', 'RAR (including RAR5), ZIP, 7Z, TAR, GZ, BZ2, XZ and TAR.GZ, among others.'],
        ['Does it work with password-protected files?', 'Yes, if you know the password.'],
        ['Can I create a RAR?', 'No: the RAR format is proprietary. To create a new one, use ZIP or 7Z in Compress files.'],
      ],
    },
  },
  alts: {
    'reducir-el-peso-de-una-foto': [
      'Compress image with two photos in the list, the Recommended level, the Same as original format, a maximum size of 200 KB selected and the Compress 2 images button.',
    ],
    'recortar-una-foto': [
      'Crop image with the 1:1 aspect ratio selected, the square box over the photo of a document, the 1200 × 1200 px result, the Reset button and the Crop image button.',
    ],
    'convertir-un-word-a-pdf': [
      'Word to PDF: the progress report before and after, with its title, its bullet points, a table with a blue header and the page number in the footer, now converted into a 1-page PDF.',
    ],
    'convertir-un-excel-a-pdf': [
      'Excel to PDF: a quote with the columns Product, Quantity, Unit price and Total, converted into a table in a 1-page PDF with the numbers aligned to the right.',
    ],
    'llenar-un-formulario-pdf': [
      'Fill in PDF form: the page with the fields marked and, beside it, the name, ID number and city already filled in, the notice that the email is missing, the Flatten option and the Fill in the form button.',
    ],
    'sacar-las-imagenes-de-un-pdf': [
      'Extract images with the photo found on page 1, 1200×1600 in JPG, selected for download.',
    ],
    'leer-un-codigo-qr': [
      'Read QR from image: the code read is a URL, https://docusmart.online, with the notice This link goes to: docusmart.online and the Open link and Copy buttons.',
    ],
    'abrir-un-archivo-rar-o-zip': [
      'Extract RAR, ZIP and 7Z with documentos.zip open: 5 of 5 files selected, including a folder of photos and two PDFs, the All and None buttons, and the Extract files button.',
    ],
  },
}
