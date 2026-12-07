// Guías del lote 6 (W-101) en inglés: textos y textos alternativos de sus capturas.
export default {
  guides: {
    'quitar-la-contrasena-de-un-pdf': {
      slug: 'remove-the-password-from-a-pdf',
      title: 'How to remove the password from a PDF, free and without uploading it | DocuSmart',
      description:
        "Remove the password from a PDF whose password you know, or the restrictions that stop you from printing or copying. Free, no sign-up and without uploading the file to the internet.",
      h1: 'How to remove the password from a PDF',
      lead: "Statements, invoices and certificates often arrive with a password. If the PDF is yours and you already know the password, here you remove it once and stop typing it every time you open the file.",
      sections: [
        {
          h2: "What it's for",
          body: [
            "Typing the password every time you open a document gets tiring, and some programs don't even ask for it: they just won't open the file. There are also PDFs that open without any trouble but won't let you print or copy the text. Unlock PDF gives you a copy that opens, prints and copies like any other PDF.",
          ],
        },
        {
          h2: 'Step by step',
          body: [
            'Open [Unlock PDF](/desbloquear-pdf) and tap to choose a PDF, or drag it onto the page. DocuSmart checks right away what kind of protection it has.',
            "If it asks for a password to open, type it in **PDF password** (the eye icon lets you see what you type) and press **Unlock PDF**. You'll see **Here's your unlocked PDF**, with the original and the copy side by side, as in the image.",
            'Check the copy, change the name if you like and press **Download**, or send it with **Share**, **Google Drive** or **Dropbox**. By default it has the same name as the original, with “-unlocked” at the end.',
          ],
        },
        {
          h2: 'Password or restrictions',
          body: [
            'When you choose the file, DocuSmart tells you which of these cases is yours:',
            { ul: [
              "**Password to open**: without it the PDF can't be read. You need to know it: DocuSmart doesn't guess it or bypass it.",
              "**Restrictions only**: the PDF opens without a password, but won't let you print or copy. DocuSmart lets you know, and you just press **Unlock PDF**, without typing anything.",
              "**No protection**: it tells you there's no need to unlock it.",
            ] },
            'In the first two cases, the copy ends up with no password and no restrictions.',
            { tip: "If you see “The password is incorrect.”, check uppercase and lowercase letters and that there are no extra spaces, and try again. If you don't remember it, look for it in the email or message the PDF came with." },
          ],
        },
        {
          h2: "When it's worth removing it",
          body: [
            "Remove it from documents you keep on your device and open often, or before using another tool: if you get “This PDF has a password” when converting, extracting or running OCR on a PDF, unlock it here first.",
            "If you're going to forward the document by email or chat, think twice: without a password, anyone who receives it can open it. You can give it a new one with [Protect PDF](/proteger-pdf). Only use this tool with documents that are yours or that you have the right to modify.",
          ],
        },
        {
          h2: 'Your PDF and your password never leave your device',
          body: [
            'The unlocking happens inside your browser: neither the PDF nor the password is sent to any server.',
          ],
        },
      ],
      steps: [
        { name: 'Choose the PDF', text: 'Go to docusmart.online/en/unlock-pdf and choose the protected PDF.' },
        { name: 'Type the password', text: 'Only if the PDF asks for one to open.' },
        { name: 'Unlock', text: 'Press Unlock PDF.' },
        { name: 'Download', text: 'Check the copy without a password and download it.' },
      ],
      faq: [
        ["Can I open a PDF if I don't know the password?", 'No. To remove the password to open, you need to know it. What can be removed without a password are the print and copy restrictions.'],
        ['Is the original PDF modified?', 'No. A copy without a password is downloaded; the original stays the same.'],
        ['Is the password sent anywhere?', 'No. Everything happens in your browser: neither the PDF nor the password leaves your device.'],
      ],
    },
    'hacer-una-foto-tamano-documento': {
      slug: 'make-a-passport-size-photo',
      title: 'How to make a passport or ID size photo, with a white background | DocuSmart',
      description:
        'Make your photo for a passport, visa or ID card: 35 × 45 mm, 2 × 2 in or another size, with a white background and a 4 × 6 in sheet to print. Free and without uploading it.',
      h1: 'How to make a passport-size photo',
      lead: "For a passport, a visa, an ID card or your work badge you're asked for a photo of an exact size, almost always with a white background. Here you make it from a phone photo and get it ready to send or print.",
      sections: [
        {
          h2: "What it's for",
          body: [
            "Going to a photo studio takes time, and many online applications ask you to upload the photo as a file. With Passport and ID photo you crop your photo to the exact proportions, change the background and get a JPG that prints at the right size, on its own or with several copies on a sheet.",
          ],
        },
        {
          h2: 'Step by step',
          body: [
            'Open [Passport and ID photo](/foto-tamano-documento) and tap to choose an image: a photo taken from the front, with good light and the face clearly visible. One from your phone will do.',
            'Under **Size**, choose the one you were asked for and frame the face: the head centered, with the shoulders and a little space above. Drag the box or press **Auto-frame** so the AI places it, as in the image. Below you see how it will print, for example “35 × 45 mm (413 × 531 px at 300 dpi)”.',
            "Choose the **Background** and the **Result**, and press **Create photo**. You'll see **Here's your ID photo**: check it and press **Download**.",
            { tip: "If auto-framing can't find a person, it lets you know: adjust the box by hand. **Reset** puts it back in its starting position." },
          ],
        },
        {
          h2: 'Which size to choose',
          body: [
            { ul: [
              '**35 × 45 mm**: the most common for passports and visas.',
              '**2 × 2 in (51 × 51 mm)**: the one the US visa asks for.',
              '**30 × 40 mm**: many ID cards and badges.',
              '**40 × 50 mm** and **25 × 30 mm**: other common sizes.',
              '**Other size**: type the **Width (mm)** and the **Height (mm)**, between 10 and 150 mm.',
            ] },
            'Every office has its own rules: some require a specific size, background or expression. Check them before creating the photo.',
          ],
        },
        {
          h2: 'The background and the sheet to print',
          body: [
            { ul: [
              '**White**: the AI separates the person from the background and puts in a white one.',
              '**Color**: the same, with the **Background color** you choose, for example light blue.',
              "**Original**: keeps your photo's background, if it's already the one you need.",
            ] },
            "With **White**, **Color** or **Auto-frame**, the first time the AI model (about 86 MB) is downloaded from docusmart.online and stored in your browser for next time. With **Original** nothing is downloaded.",
            'Under **Result**, **Single photo** gives you just one photo, ideal for uploading to a form. **4 × 6 in sheet** puts all the copies that fit on photo paper of that size (10 × 15 cm), with a faint line to cut along: with the 35 × 45 mm size you get 8. Both are saved as JPG at 300 dpi, with the resolution recorded in the file, so they print at the exact size.',
            { tip: 'When printing the sheet, choose actual size (100%) and not “fit to page”, or the photos will come out smaller or larger.' },
          ],
        },
        {
          h2: 'Your photo never leaves your device',
          body: [
            "Everything, including the AI that changes the background, happens inside your browser: the photo isn't uploaded to any server. The photo's hidden data (EXIF), such as the GPS location, is also removed.",
          ],
        },
      ],
      steps: [
        { name: 'Choose the photo', text: 'Go to docusmart.online/en/passport-photo and choose a photo taken from the front.' },
        { name: 'Pick the size', text: '35 × 45 mm, 2 × 2 in, 30 × 40 mm or another, and frame the face.' },
        { name: 'Choose the background', text: 'White, a color or the original, and whether you want a single photo or the 4 × 6 in sheet.' },
        { name: 'Create the photo', text: 'Press Create photo and download it.' },
      ],
      faq: [
        ['Which size do I need?', 'It depends on the document and the country. 35 × 45 mm is the most common for passports and visas; the US visa asks for 2 × 2 in (51 × 51 mm). Always check the requirements of the office.'],
        ['How many photos fit on the 4 × 6 in sheet?', "As many as fit for the size: with 35 × 45 mm it's 8. The tool tells you how many copies you'll get before you create it."],
        ['Why does it take longer the first time?', "Because it downloads the AI model that changes the background. After that it stays stored in your browser. If you choose the Original background, it isn't downloaded."],
      ],
    },
    'resumir-un-pdf': {
      slug: 'summarize-a-pdf',
      title: 'How to summarize a PDF: main ideas and keywords, free | DocuSmart',
      description:
        'Summarize a PDF, a Word file or a text in seconds: choose the length, see the keywords and download the summary as .txt or Word. Free and without uploading the document.',
      h1: 'How to summarize a PDF',
      lead: 'A 30-page report, an article for class, long meeting minutes: with Summarize PDF you pull out the sentences that hold the main ideas and decide what is worth reading in full.',
      sections: [
        {
          h2: "What it's for",
          body: [
            "There isn't always time to read a whole document to find out what it's about. A summary gives you the general idea in a couple of minutes, helps you review before an exam or decide which parts of a report to read carefully.",
          ],
        },
        {
          h2: 'Step by step',
          body: [
            'Open [Summarize PDF](/resumir-pdf) and tap to choose a PDF, a Word file (.docx) or a .txt, or drag it onto the page. If you have the text copied, paste it in **Or paste the text**.',
            'Choose the **Summary length** and press **Summarize**. In seconds the **Summary** appears, with how many words the document had, how many are left and the reading time in minutes, as in the image.',
            "Above the summary you'll see the **Keywords**. Choose the **Format**, **Bullet points** or **Paragraphs**, and press **Copy** or download it as **.txt** or **Word (.docx)**.",
          ],
        },
        {
          h2: 'Which length to choose',
          body: [
            { ul: [
              "**Short**: 3 to 7 sentences, to find out what it's about.",
              '**Medium**: 5 to 15 sentences, the starting point.',
              '**Long**: 8 to 30 sentences, to review in more detail.',
            ] },
            'The exact number depends on the size of the document. If you change the length after summarizing, the summary updates instantly, without pressing **Summarize** again.',
          ],
        },
        {
          h2: 'How the summary is built',
          body: [
            "It's an extractive summary: DocuSmart picks the most representative sentences from the document itself, without making up text. It shows them in the same order they appear in the original and skips the ones that say almost the same thing. In a PDF, it also leaves out the headers, footers and page numbers that repeat on every page.",
            "It needs at least 20 words; with fewer, it tells you there isn't enough text to summarize.",
            { tip: 'Use it to get your bearings, not to sign or decide: in a contract or an invoice, read the parts with dates, amounts and conditions in full.' },
          ],
        },
        {
          h2: 'If the PDF is scanned',
          body: [
            'A scanned PDF has no text, only images of the pages. DocuSmart detects it and offers you **Recognize and summarize**: it reads the text with OCR in your browser and summarizes it in the same step. If you also want the full text, use [OCR: recognize text](/ocr-pdf), and if the PDF already has text, [PDF to text](/pdf-a-texto).',
          ],
        },
        {
          h2: 'Your document never leaves your device',
          body: [
            "The summary is made in your browser: the document isn't uploaded to any server or stored. That matters with the things people usually summarize, like internal reports, contracts or notes.",
          ],
        },
      ],
      steps: [
        { name: 'Choose the document', text: 'Go to docusmart.online/en/summarize-pdf and choose a PDF, a Word file or a .txt, or paste the text.' },
        { name: 'Choose the length', text: 'Short, Medium or Long.' },
        { name: 'Summarize', text: 'Press Summarize and read the main ideas and the keywords.' },
        { name: 'Save it', text: 'Copy it or download it as .txt or Word.' },
      ],
      faq: [
        ['Does it make up text?', "No. It's an extractive summary: every sentence in the summary is in the original document."],
        ['Does it work with scanned PDFs?', 'Yes. Press Recognize and summarize: it reads the text with OCR in your browser and summarizes it in the same step.'],
        ['Which files does it accept?', 'PDF, Word (.docx) and .txt. You can also paste the text directly.'],
      ],
    },
    'poner-marca-de-agua-a-una-foto': {
      slug: 'add-a-watermark-to-a-photo',
      title: 'How to add a watermark to a photo: text or logo, free | DocuSmart',
      description:
        'Put your name or your logo on your photos: in a corner, in the center, diagonally or tiled, with the size and opacity you want, on many at once. Without uploading them.',
      h1: 'How to add a watermark to a photo',
      lead: 'Photos of your products, of a property you rent out or of your work get passed around on social media and chats. With a watermark they carry your name or your logo, and here you add it to all of them at once.',
      sections: [
        {
          h2: "What it's for",
          body: [
            "A watermark makes it clear who the photo belongs to and makes it harder for someone else to pass it off as their own. It also works for marking the copy of a document you send, for example with “For rental application only”, so it isn't used for anything else.",
          ],
        },
        {
          h2: 'Step by step',
          body: [
            'Open [Watermark images](/marca-de-agua-imagen) and tap to choose one or more images: JPG, PNG, WebP, HEIC, GIF or BMP.',
            'Under **Mark**, choose **Text** and type it in **Watermark text**, with its **Color**; or choose **Logo** and press **Choose logo**. Adjust the **Position**, the **Size** and the **Opacity** while looking at the preview, as in the image.',
            'Press **Apply watermark** (with several photos, the button says how many there are). Compare the before and after, and download each image with its button or all of them together in a ZIP.',
          ],
        },
        {
          h2: 'Where to put it',
          body: [
            { ul: [
              "**A corner or an edge**: top, middle or bottom, on the left or on the right. It starts on **Bottom right**; it's not very intrusive, but it's easy to crop out.",
              '**Diagonal**: a single large mark, tilted in the center of the photo.',
              "**Tiled (repeated)**: the mark is repeated at an angle over the whole photo. It's the hardest to remove, which is why it's used on photos of products, properties and copies of documents.",
            ] },
            'The **Size** goes from 5% to 90% of the width of the photo, and the **Opacity** from 10% to 100%: with less opacity the mark looks more transparent.',
            { tip: 'The text has a soft shadow in the opposite color, so it can be read on both light and dark photos. You can type up to 80 characters.' },
          ],
        },
        {
          h2: 'With your logo and on many photos',
          body: [
            'The logo can be a PNG, WebP, JPG or SVG; a PNG with a transparent background looks best. With several photos, the preview shows the first one and the same mark is applied to all of them. Since the size is calculated from the width of each image, the mark looks the same on large and small photos, portrait or landscape.',
            'Each photo keeps its dimensions in pixels. JPG, PNG and WebP keep their format, iPhone HEIC photos are saved as JPG and the other formats as PNG. If you then need them to be lighter, use [Compress image](/comprimir-imagen). To mark a PDF document, use [Watermark PDF](/marca-de-agua-pdf).',
          ],
        },
        {
          h2: 'Your photos never leave your device',
          body: [
            "The watermark is added inside your browser: neither your photos nor your logo are uploaded to any server. The photo's hidden data (EXIF), such as the GPS location, is also removed.",
          ],
        },
      ],
      steps: [
        { name: 'Choose the photos', text: 'Go to docusmart.online/en/watermark-image and choose one or more images.' },
        { name: 'Create the mark', text: 'Type the text or choose your logo.' },
        { name: 'Adjust it', text: 'Choose the position, the size and the opacity while looking at the preview.' },
        { name: 'Apply it', text: 'Press Apply watermark and download the images.' },
      ],
      faq: [
        ['Can I use my logo?', 'Yes. Choose Logo and upload it; a PNG with a transparent background looks best.'],
        ['Which position protects the most?', 'Tiled: the mark is repeated over the whole photo and is much harder to remove than one in a corner.'],
        ['Can I add it to several photos at once?', 'Yes. Choose them all: the same mark is applied to each one and you download them together in a ZIP.'],
      ],
    },
    'convertir-un-pdf-a-powerpoint': {
      slug: 'convert-a-pdf-to-powerpoint',
      title: 'How to convert a PDF to PowerPoint to present it, free | DocuSmart',
      description:
        'Turn a PDF into PowerPoint (.pptx): each page becomes a slide that looks just like the original, ready to present. Free and without uploading the file.',
      h1: 'How to convert a PDF to PowerPoint',
      lead: 'You were sent a report or a lesson as a PDF and you have to present it in a meeting. Here you turn it into a PowerPoint presentation, with one slide per page.',
      sections: [
        {
          h2: "What it's for",
          body: [
            "A PDF isn't comfortable to present: you have to zoom and scroll around the page. In PowerPoint you move slide by slide in full screen, and you can also add a cover, notes for yourself or new slides between the pages.",
          ],
        },
        {
          h2: 'Step by step',
          body: [
            'Open [PDF to PowerPoint](/pdf-a-powerpoint) and tap to choose a PDF, or drag it onto the page. It appears in the list with its name and file size.',
            "Press **Convert**. When it's done you'll see **Here's your PowerPoint presentation**, with the original PDF next to it and the .pptx file with its size, as in the image.",
            'Change the name if you like and press **Download**, or send it straight away with **Share**, **Google Drive** or **Dropbox**.',
          ],
        },
        {
          h2: 'What the presentation looks like',
          body: [
            { ul: [
              '**One slide per page**: all the pages of the PDF, in the same order.',
              '**Just like the PDF**: each page is placed as an image, so the fonts, colors and layout look like the original.',
              '**Slide size**: it takes the shape of the PDF pages, landscape or portrait. If there are pages of different shapes, the most common one wins and the others are centered, without being distorted.',
            ] },
            "Since each page is an image, the text can't be edited directly. You can, however, put text boxes, arrows or highlights on top, and add new slides.",
            { tip: 'If what you need is to change the text, convert the PDF with [PDF to Word](/pdf-a-word) and copy from there whatever you\'re going to use in your slides.' },
          ],
        },
        {
          h2: 'Where to open it',
          body: [
            'The .pptx file opens in PowerPoint, Google Slides and LibreOffice Impress. To go the other way, from a presentation to PDF, use [PowerPoint to PDF](/powerpoint-a-pdf). And if you just want the pages as pictures, for example for a post, use [PDF to JPG](/pdf-a-jpg).',
          ],
        },
        {
          h2: 'Your PDF never leaves your device',
          body: [
            "The conversion happens inside your browser: the PDF isn't uploaded to any server. That matters with internal reports, proposals or class materials that aren't public yet.",
          ],
        },
      ],
      steps: [
        { name: 'Choose the PDF', text: 'Go to docusmart.online/en/pdf-to-powerpoint and choose the file.' },
        { name: 'Convert', text: 'Press Convert.' },
        { name: 'Check', text: 'Look at the result next to the original PDF.' },
        { name: 'Download', text: 'Download the .pptx or share it.' },
      ],
      faq: [
        ['Can I edit the text in PowerPoint?', 'Not directly: each page goes in as an image so it looks just like the PDF. You can add text boxes on top and new slides.'],
        ['What size are the slides?', 'The shape of the PDF pages: landscape if the PDF is landscape and portrait if it is portrait.'],
        ['Does it work in Google Slides?', 'Yes. The .pptx opens in PowerPoint, Google Slides and LibreOffice Impress.'],
      ],
    },
    'unir-varios-videos-en-uno': {
      slug: 'merge-several-videos-into-one',
      title: 'How to merge several videos into one, free and without a watermark | DocuSmart',
      description:
        'Put up to 20 videos together in a single MP4, in the order you choose, with the sound of each one in its place. Free, without a watermark and without uploading your videos.',
      h1: 'How to merge several videos into one',
      lead: 'The clips from a trip, the parts of a recording that got cut off or several takes of a presentation: with Merge videos you put them one after the other and end up with a single file.',
      sections: [
        {
          h2: "What it's for",
          body: [
            'Sending ten separate videos by chat is awkward and they arrive out of order. A single video is sent, uploaded and watched in one go, in the order you decided.',
          ],
        },
        {
          h2: 'Step by step',
          body: [
            'Open [Merge videos](/unir-videos) and tap **Choose the videos** to pick two or more: MP4, MOV or WebM. Each one appears in the list with its name and file size. To add others, use **Add more files**.',
            'Put them in order with the up and down arrows, as in the image: the first one in the list is the start of the video. The X removes one from the list.',
            "Press **Merge videos**. When it's done you'll see **Done**, with a player to check the result before downloading it with **Download**.",
          ],
        },
        {
          h2: 'What the video looks like',
          body: [
            { ul: [
              '**Format**: a single MP4 file.',
              '**Frame size**: that of the first video in the list, up to 1080 pixels tall. Videos with a different shape are fitted without being distorted, with black bars.',
              "**Sound**: each video keeps its own in its place. If one has no sound, that part stays silent and the rest stays in sync.",
              '**Number**: up to 20 videos at a time.',
            ] },
            'Since the first video decides the shape of the result, put first one with the orientation you want: portrait if it\'s for stories, landscape if it\'s for a screen or a TV.',
            { tip: 'The videos are re-encoded one by one, so merging several long ones can take a few minutes. Keep the tab open while you watch the progress; if you change your mind, **Cancel** stops it.' },
          ],
        },
        {
          h2: 'Before and after merging',
          body: [
            "If a clip has extra seconds at the start or the end, trim it first with [Trim audio or video](/recortar-audio-video). And if the merged video is too heavy for WhatsApp or email, reduce its size afterwards with [Compress video](/comprimir-video).",
          ],
        },
        {
          h2: 'Your videos never leave your device',
          body: [
            "The videos are merged inside your browser: they aren't uploaded to any server and the result comes out without a watermark. You don't need to create an account or install a video editor.",
          ],
        },
      ],
      steps: [
        { name: 'Choose the videos', text: 'Go to docusmart.online/en/merge-videos and choose two or more videos.' },
        { name: 'Put them in order', text: 'Use the arrows: the first one in the list is the start.' },
        { name: 'Merge them', text: 'Press Merge videos and check the result in the player.' },
        { name: 'Download', text: 'Download the MP4 or share it.' },
      ],
      faq: [
        ['How many videos can I merge?', 'Up to 20 at a time.'],
        ['Does the sound get out of sync?', "No. Each video keeps its sound in its place, and the ones without sound stay silent."],
        ['Can I merge portrait and landscape videos?', 'Yes. The result takes the shape of the first one and the others are fitted without being distorted, with black bars.'],
      ],
    },
    'convertir-un-video-en-gif': {
      slug: 'convert-a-video-to-a-gif',
      title: 'How to convert a video into an animated GIF, free and without a watermark | DocuSmart',
      description:
        'Make an animated GIF from a clip of up to 30 seconds of a video: choose the start, the end, the width and the smoothness. Free, without a watermark and without uploading the video.',
      h1: 'How to convert a video into a GIF',
      lead: 'A reaction for the chat, a short how-to for an email or an animation for a presentation: with Video to GIF you choose the moment in the video and turn it into a GIF that loops by itself.',
      sections: [
        {
          h2: "What it's for",
          body: [
            "A GIF plays by itself and loops endlessly, with no play button, almost anywhere you can put an image: chats, emails, documents or presentations. On the other hand, it has no sound and works for short clips.",
          ],
        },
        {
          h2: 'Step by step',
          body: [
            "Open [Video to GIF](/video-a-gif) and choose a video: MP4, MOV or WebM. You'll see its name, its file size, its length and its dimensions, and a player.",
            "Type the clip in **Start** and **End**, and choose the **GIF width** and the **Smoothness**, as in the image. Below you'll see the **Trimmed length**.",
            "Press **Create GIF**. When it's done you'll see **Done** with the GIF already moving; download it with **Download**.",
          ],
        },
        {
          h2: 'Choosing the clip',
          body: [
            "The **End** is set to the total length of the video. Type the times as **1:23** (one minute and 23 seconds) or **1:23.5** if you need half a second more. If you don't know the exact second, play the video, pause at the point and press **Set start here** or **Set end here**.",
            'A GIF can last up to 30 seconds. If the clip is longer, its first 30 seconds are used, and the tool lets you know before creating it.',
          ],
        },
        {
          h2: 'Width and smoothness',
          body: [
            { ul: [
              '**320 px**: the lightest, for chats and emails.',
              '**480 px**: selected by default.',
              '**640 px**: sharper, but heavier.',
              '**10 fps** is selected by default; **15 fps** looks smoother and is heavier.',
            ] },
            "The height is calculated automatically, without distorting the image. If the video is narrower than the chosen width, the GIF keeps the width of the video: it isn't enlarged. Each frame uses up to 256 colors, the maximum of the GIF format, so smooth gradients may look a little stepped.",
            { tip: 'A GIF weighs much more than a video of the same length. If yours is heavy, shorten the clip, go down to 320 px or leave it at 10 fps. If the video is sideways, straighten it first with [Rotate video](/girar-video).' },
          ],
        },
        {
          h2: 'Your video never leaves your device',
          body: [
            "The GIF is created inside your browser: the video isn't uploaded to any server and the result comes out without a watermark. If what you want is a piece of the video with sound, use [Trim audio or video](/recortar-audio-video).",
          ],
        },
      ],
      steps: [
        { name: 'Choose the video', text: 'Go to docusmart.online/en/video-to-gif and choose the video.' },
        { name: 'Mark the clip', text: 'Type the start and the end, or mark them while it plays.' },
        { name: 'Choose width and smoothness', text: '320, 480 or 640 px, and 10 or 15 frames per second.' },
        { name: 'Create the GIF', text: 'Press Create GIF and download it.' },
      ],
      faq: [
        ['How long can the GIF be?', 'Up to 30 seconds. If you choose a longer clip, its first 30 seconds are used.'],
        ['Does the GIF have sound?', "No: the GIF format doesn't store sound. For a piece with sound, trim the video."],
        ['Does it loop by itself?', 'Yes. The GIF loops endlessly, without a watermark.'],
      ],
    },
    'comparar-dos-textos': {
      slug: 'compare-two-texts',
      title: 'How to compare two texts and find the differences, free | DocuSmart',
      description:
        "Paste two versions of a text and see what was added and what was deleted, word by word or line by line, inline or side by side. Free and without sending your texts anywhere.",
      h1: 'How to compare two texts',
      lead: "You get a contract, an essay or an email back “with a few changes” and nobody says which ones. With Compare texts you paste the two versions and see each difference marked in its place.",
      sections: [
        {
          h2: "What it's for",
          body: [
            'Reading two versions side by side looking for what changed is slow, and a number or a single word easily slips by. The comparison finds them all, even a comma or a letter.',
          ],
        },
        {
          h2: 'Step by step',
          body: [
            'Open [Compare texts](/comparar-textos). Paste the previous version in **Original text** and the new one in **Changed text**. You can also use **Open file** on each side to load a .txt, a Word file (.docx) or a PDF.',
            'Choose **By words** or **By lines** and, if you like, tick **Ignore case**, **Ignore spaces** or **Ignore accents**. Then press **Compare texts**.',
            "In **Differences**, what was deleted appears struck through in red and what was added in green, as in the image. At the top you'll see how many words were added and how many were deleted, and the similarity percentage.",
            { tip: 'If you pasted the texts the wrong way round, **Swap** switches them.' },
          ],
        },
        {
          h2: 'Which options to choose',
          body: [
            { ul: [
              "**By words**: shows which words changed within each sentence. It's the best option for contracts, assignments and emails.",
              '**By lines**: marks the whole lines that changed. It works for lists, data or code.',
              '**Ignore case** and **Ignore spaces**: so that a change from “Payment” to “payment” or an extra space doesn\'t count as a difference.',
              "**Ignore accents**: “Café” and “Cafe” count as the same. The letter ñ is still respected, because it's a different letter.",
            ] },
            'If you already compared, changing an option updates the result by itself. And when a word changes by just a few letters, for example “contract” to “contracts”, only the letter that changed is marked.',
          ],
        },
        {
          h2: 'Viewing and saving the result',
          body: [
            "Under **View**, **Inline** shows a single text with the changes marked in place, and **Side by side** puts the two versions in columns, with numbered lines and each changed line opposite its replacement. If the texts have no differences at all, you'll see **The two texts are identical.**",
            '**Copy differences** copies the result as text, with what was deleted between [- -] and what was added between {+ +}, so you can paste it into an email or a document.',
            { tip: "For two versions of a PDF there's also [Compare PDF](/comparar-pdf), which tells you which page each change is on. If the PDF is scanned it has no text, and Open file lets you know so you can run it through OCR first." },
          ],
        },
        {
          h2: 'Your texts never leave your device',
          body: [
            "The comparison happens inside your browser: the texts aren't sent to any server or stored. That matters with the things people compare most, like contracts, proposals or work that hasn't been handed in yet.",
          ],
        },
      ],
      steps: [
        { name: 'Paste the texts', text: 'Go to docusmart.online/en/compare-text and paste the original and the changed text, or open the files.' },
        { name: 'Choose the options', text: 'By words or by lines and, if you like, ignore case, spaces or accents.' },
        { name: 'Compare', text: 'Press Compare texts.' },
        { name: 'Check', text: 'What was deleted is struck through in red and what was added is in green, inline or side by side.' },
      ],
      faq: [
        ['What does the similarity percentage mean?', "It's the proportion of words the two texts have in common. 100% is identical; the lower it is, the more changes there are."],
        ['Can I compare Word or PDF files?', 'Yes: with Open file you load a .docx or a PDF with text on each side. For PDFs there is also Compare PDF.'],
        ['Are my texts sent to any server?', "No. The comparison happens in your browser and the texts don't leave your device."],
      ],
    },
  },
  alts: {
    'quitar-la-contrasena-de-un-pdf': [
      'Unlock PDF finished: the protected PDF and the copy without a password side by side, with the notice that it now opens without a password or restrictions and the Download button.',
    ],
    'hacer-una-foto-tamano-documento': [
      'Passport and ID photo with the 35 × 45 mm size, the box over the face, the print size of 413 × 531 px at 300 dpi, the White background and the 4 × 6 in sheet with 8 copies.',
    ],
    'resumir-un-pdf': [
      'Summarize PDF with the summary of a report: how many words it had and how many are left, the keywords, the summary in bullet points and the Copy, .txt and Word buttons.',
    ],
    'poner-marca-de-agua-a-una-foto': [
      'Watermark images with two photos in the list, the text © Your name tiled, the size and opacity sliders, the preview and the Apply to 2 images button.',
    ],
    'convertir-un-pdf-a-powerpoint': [
      "PDF to PowerPoint: on the left the original 3-page PDF and on the right the PPTX presentation with its file size, under the title Here's your PowerPoint presentation, with the file name and the Download button.",
    ],
    'unir-varios-videos-en-uno': [
      'Merge videos with three videos in the list (arrival, beach and dinner), up and down arrows for each one, the area to add more files and the Merge videos button.',
    ],
    'convertir-un-video-en-gif': [
      'Video to GIF with a video loaded, the 480 px width and the 10 fps smoothness selected, the clip from 0:02 to 0:05 with its length and the Create GIF button.',
    ],
    'comparar-dos-textos': [
      'Compare texts: two versions of a rental clause and, in Differences, thirty struck through in red and sixty in green, with the summary of words added and deleted, the similarity percentage and the Copy differences button.',
    ],
  },
}
