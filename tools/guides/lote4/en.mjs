// Guías del lote 4 (W-101) en inglés: textos y textos alternativos de sus capturas.
export default {
  guides: {
    'sacar-el-audio-de-un-video': {
      slug: 'extract-audio-from-a-video',
      title: 'How to extract audio from a video and save it as MP3, free | DocuSmart',
      description:
        'Get the music or voice out of an MP4, MOV or WebM video and save it as MP3, M4A, WAV or OGG. Free, with nothing to install and no uploading the video to a server.',
      h1: 'How to extract the audio from a video as MP3',
      lead: 'A song from a video, the recording of a class or a voice message that ended up as video: with Video to MP3 you keep just the sound, in the format you need.',
      sections: [
        {
          h2: "What it's for",
          body: [
            'An audio file is much smaller than the video, and you can listen to it with the screen off. It\'s handy for keeping the recording of a class or a meeting, moving a song you only have on video to your music player, or sending what was said over WhatsApp without sending a huge file.',
          ],
        },
        {
          h2: 'Step by step',
          body: [
            "Open [Video to MP3: extract the audio](/video-a-mp3) and choose the video: MP4, MOV, WebM and other common formats. You'll see its name, file size, length and dimensions in pixels, and you can play it to check it's the right one.",
            'Choose the **Format** and the **Quality**, as in the image, and press **Extract audio**. A bar shows the progress; long videos take a little longer.',
            'When it finishes, you\'ll see **Done** with a player so you can listen before saving. Change the name if you like and press **Download**, **Share**, **Google Drive** or **Dropbox**.',
          ],
        },
        {
          h2: 'Which format to choose',
          body: [
            { ul: [
              '**MP3**: the most compatible; it opens on any phone, computer, car stereo or speaker.',
              '**M4A**: the one used by iPhones and Macs; it sounds slightly better than MP3 at the same file size.',
              "**WAV**: not compressed. It's much bigger but loses no quality; use it if you're going to edit the audio in another program.",
              '**OGG**: open and lightweight, for the web and some players.',
            ] },
            'For MP3, M4A and OGG you can choose **Normal** quality (smaller, good enough for voice) or **High** (for music).',
            { tip: "If you have several videos, choose them all at once: they're processed one after another with the same options, and at the end you download them together in a ZIP." },
          ],
        },
        {
          h2: 'If you only need a part, or the text',
          body: [
            'To keep just a piece (a song inside a long video, one answer in an interview), first trim the video with [Trim audio or video](/recortar-audio-video) and then extract the audio. And if what you want is what was said in writing, [Audio to text (transcription)](/audio-a-texto) transcribes it straight from the video.',
          ],
        },
        {
          h2: 'Your video never leaves your device',
          body: [
            "Everything happens in your browser: the video isn't uploaded to any server, so there's no daily file limit and no waiting in a queue. Respect copyright: only extract audio from videos that are yours or that you have permission to use.",
          ],
        },
      ],
      steps: [
        { name: 'Open Video to MP3', text: 'Go to docusmart.online/en/video-to-mp3 and choose the video.' },
        { name: 'Choose format and quality', text: "MP3 for any device, WAV if you're going to edit it." },
        { name: 'Extract the audio', text: 'Press Extract audio and listen to it in the player.' },
        { name: 'Download it', text: 'Download it or send it to Drive, Dropbox or WhatsApp.' },
      ],
      faq: [
        ['Is any quality lost?', 'In MP3, M4A and OGG the audio is compressed, but with High quality the difference is barely noticeable. With WAV nothing is lost.'],
        ['Does it work with phone videos?', 'Yes: MP4 and MOV, which are what Android phones and iPhones record, work directly.'],
        ['Can I get the audio from a YouTube video?', "The tool works with files you already have on your device; it doesn't download videos from the internet."],
      ],
    },
    'comprimir-un-video-para-whatsapp': {
      slug: 'compress-a-video-for-whatsapp',
      title: 'How to compress a video for WhatsApp or email, free | DocuSmart',
      description:
        'Reduce the size of a video so it fits in WhatsApp (64 MB), email (25 MB) or Discord (20 MB), or choose the compression level. Free and without uploading the video.',
      h1: 'How to compress a video for WhatsApp',
      lead: 'Phone videos are big, and WhatsApp, email and Discord all have a limit. Compress video gets them under that limit without you having to give up the video.',
      sections: [
        {
          h2: 'Why videos are so big',
          body: [
            'One minute recorded on your phone in high resolution can go over 100 MB. The size depends on the length, the frame size (1080p, 4K) and how much information each second holds. Compressing lowers those last two just enough for the video to still look good on a phone screen.',
          ],
        },
        {
          h2: 'Step by step: compress to a size',
          body: [
            'Open [Compress video](/comprimir-video) and choose the video. Under **Maximum size** pick **WhatsApp (64 MB)**, **Email (25 MB)**, **Discord (20 MB)** or **Other** to enter the MB you need, as in the image. DocuSmart works out the quality and the frame size from the length, and if the result goes over, it tries again.',
            "Press **Compress video**. When it finishes you'll see how big it was and how big it is now, with the percentage saved, and a player to check how it turned out before downloading it.",
          ],
        },
        {
          h2: 'Compress by quality',
          body: [
            "If you don't have an exact limit, leave **By quality** selected and choose the level:",
            { ul: [
              '**Light**: almost the same as the original, but smaller.',
              '**Recommended**: a good balance for WhatsApp, email or social media.',
              '**Strong**: the smallest possible file; quality drops visibly.',
            ] },
            'Under **Maximum size** you can also bring the picture down to 1080p, 720p or 480p. A 720p video looks good on any phone and is much smaller than a 4K one.',
            { tip: "If the video was already well compressed and can't be reduced any further, DocuSmart leaves you the original instead of giving you a worse one of the same size." },
          ],
        },
        {
          h2: "If it's still too big",
          body: [
            "The surest way to bring down the size is to shorten the video: with [Trim audio or video](/recortar-audio-video) you keep only the part that matters. And if the person receiving it can't open it, [Convert video to MP4 or WebM](/convertir-video) turns it into MP4, which plays on any phone, computer or social network.",
          ],
        },
        {
          h2: 'Without uploading your videos',
          body: [
            "The compression happens in your browser: your videos aren't uploaded to any server. You can choose several at once and they're compressed one after another with the same options.",
          ],
        },
      ],
      steps: [
        { name: 'Open Compress video', text: 'Go to docusmart.online/en/compress-video and choose the video.' },
        { name: 'Choose the limit', text: 'WhatsApp (64 MB), email (25 MB), Discord (20 MB) or another size.' },
        { name: 'Compress', text: 'Press Compress video and see how much you saved.' },
        { name: 'Check and download', text: 'Play it, then download or share it.' },
      ],
      faq: [
        ['How big can a video be on WhatsApp?', 'As a regular video, up to 100 MB on a fast connection and 64 MB on a slow one; as a document, up to 2 GB. The option uses 64 MB so that it works in both cases.'],
        ['Does the video look worse?', "It depends on how much it has to be reduced. With Light or Recommended you'll hardly notice on a phone; with Strong you will."],
        ["What if a very long video won't fit in 64 MB?", 'Shorten it or split it into parts with Trim audio or video; the shorter it is, the better the quality at the same size.'],
      ],
    },
    'recortar-un-video-o-un-audio': {
      slug: 'trim-a-video-or-audio-file',
      title: 'How to trim a video or audio file online, free | DocuSmart',
      description:
        'Keep only the part you need from a video or audio file: set the start and the end while you play it, then download it. Free and without uploading the file.',
      h1: 'How to trim a video or audio file',
      lead: 'Cut the beginning off a recording, take a piece out of a song or keep just the answer that matters from an interview: with Trim audio or video you choose the section and you\'re done.',
      sections: [
        {
          h2: 'Step by step',
          body: [
            "Open [Trim audio or video](/recortar-audio-video) and choose the file: a video (MP4, MOV, WebM) or audio (MP3, M4A, WAV, OGG, including WhatsApp voice messages). You'll see its name, file size and length, a player and the **Start** and **End** fields, with the end already set to the full length.",
            "Enter where the section you want begins and ends, as in the image: from **0:02** to **0:06**. Below you'll see the **Trimmed length**.",
            'Press **Trim**, play the result to check it and download it.',
          ],
        },
        {
          h2: 'Marking the exact point',
          body: [
            "If you don't know at which second the part you're interested in begins, play the file and pause right there: the **Set start here** button copies that moment into the Start field. Do the same with **Set end here**.",
            'You can also type the time by hand: **1:23** is one minute and 23 seconds, and **1:23.5** adds half a second. If the end falls before the start or goes past the full length, the tool warns you before trimming.',
            { tip: 'The trim is exact: nothing stays hidden before the start point, as happens with some programs that cut at the nearest keyframe.' },
          ],
        },
        {
          h2: 'What to do with the clip',
          body: [
            { ul: [
              "If you're going to send it by WhatsApp or email and it's still too big, run it through [Compress video](/comprimir-video).",
              'If you only want the sound (a song, a phrase), [Video to MP3: extract the audio](/video-a-mp3) saves it as audio.',
              'To get several parts out of the same video, trim one, download it and change the times again for the next one: the original file stays loaded.',
            ] },
          ],
        },
        {
          h2: 'Private and without watermarks',
          body: [
            "The trimming happens in your browser: the file isn't uploaded to any server, and the result has no watermark or length limit. It works on your phone and on your computer, and you don't need to create an account or install a video editing app for something as simple as removing a few seconds.",
          ],
        },
      ],
      steps: [
        { name: 'Open Trim audio or video', text: 'Go to docusmart.online/en/trim-video and choose the file.' },
        { name: 'Mark the section', text: 'Type the start and the end, or set them while it plays.' },
        { name: 'Trim', text: 'Press Trim and listen to or watch the result.' },
        { name: 'Download', text: 'Download it or share it.' },
      ],
      faq: [
        ['Does it work with WhatsApp audio?', 'Yes. WhatsApp voice messages (OGG or OPUS) and MP3 or M4A audio are trimmed just like a video.'],
        ['Does the video lose quality?', 'The trimmed section keeps the picture and sound of the original.'],
        ['Can I join several clips?', "Yes, with Merge videos, in the same audio and video section of the app."],
      ],
    },
    'quitar-el-fondo-de-una-foto': {
      slug: 'remove-the-background-from-a-photo',
      title: 'How to remove the background from a photo with AI, free | DocuSmart',
      description:
        'Remove the background from a photo of a product, a person or a pet and make it transparent, white, a solid color or blurred. With AI in your browser, free.',
      h1: 'How to remove the background from a photo',
      lead: "For a photo of a product you're going to sell, a profile picture or a photomontage: Remove background separates the person or object from the background using artificial intelligence, without uploading the image.",
      sections: [
        {
          h2: 'Step by step',
          body: [
            'Open [Remove background from an image](/quitar-fondo) and choose the photo (JPG, PNG, WebP or HEIC from an iPhone). It works best with a clear subject: a person, a product or an animal.',
            "Choose the **Background** you want and press **Remove background**. The first time, the AI model is downloaded from docusmart.online and stays saved in your browser, so the next photos are much faster.",
            "You'll see the photo before and after, as in the image: the mug stands alone and the wall and table behind it are gone. If you like it, download it: the result is saved as PNG, the format that keeps transparency. You can choose several photos at once and they're processed one after another with the same background.",
          ],
        },
        {
          h2: 'Which background to use',
          body: [
            { ul: [
              '**Transparent**: to use the cutout in a design, a presentation or on top of another image.',
              '**White**: what online stores and catalogs ask for in product photos.',
              '**Color**: you pick any color, for example your brand color.',
              '**Blurred**: keeps the original background but out of focus, like the portrait mode on your phone.',
              '**Image**: you place the person or object on top of another photo you choose.',
            ] },
          ],
        },
        {
          h2: "Fixing what the AI didn't get right",
          body: [
            "If a bit of background was left or too much was cut off (a lock of hair, the tip of a shoe), press **Touch up with brush**. With **Erase** you remove what's left over and with **Restore** you bring back what was cut; you can change the brush size and undo each stroke.",
            { tip: 'Photos with good light, the whole subject in frame and a contrasting background (a plain wall, a table) give the cleanest edges.' },
          ],
        },
        {
          h2: 'For an online store or social media',
          body: [
            'Stores usually ask for an exact size, for example 1000 × 1000 pixels: set it with [Resize image](/redimensionar-imagen). And if the PNG is too big to upload, [Compress image](/comprimir-imagen) makes it lighter without losing the transparency.',
          ],
        },
        {
          h2: "Your photos aren't uploaded",
          body: [
            'Unlike with other services, here the AI runs in your browser: your photos never leave your device, and there are no limits on the number of photos and no low-resolution results.',
          ],
        },
      ],
      steps: [
        { name: 'Open Remove background', text: 'Go to docusmart.online/en/remove-background and choose the photo.' },
        { name: 'Choose the background', text: 'Transparent, white, a color, blurred or an image.' },
        { name: 'Remove the background', text: 'Press Remove background and touch it up with the brush if needed.' },
        { name: 'Download the PNG', text: 'Download the photo, ready to use.' },
      ],
      faq: [
        ['Is it free and unlimited?', "Yes. Because the AI runs on your device, you don't pay per photo or wait in a queue."],
        ['Why does it take longer the first time?', "Because the AI model is being downloaded. It stays saved in your browser and isn't downloaded again."],
        ['Does it work with several people in the photo?', 'Yes, it separates everyone in the foreground. If a bit of the background slips in, you erase it with the brush.'],
      ],
    },
    'pasar-un-audio-a-texto': {
      slug: 'transcribe-audio-to-text',
      title: 'How to transcribe audio or a voice message to text, free | DocuSmart',
      description:
        'Transcribe voice messages, interviews, classes or videos to text, Word or SRT subtitles, in 12 languages, with AI in your browser and no audio upload. Free.',
      h1: 'How to transcribe audio to text',
      lead: "A long voice message you can't listen to, an interview that needs transcribing or a recorded class: Audio to text writes it out for you, without the audio leaving your device.",
      sections: [
        {
          h2: 'Step by step',
          body: [
            'Open [Audio to text (transcription)](/audio-a-texto) and choose an audio or video file: MP3, M4A, WAV, OGG (like WhatsApp voice messages), MP4, MOV or WebM. You can also press **Record with the microphone** and dictate.',
            'Leave **Audio language** on **Detect automatically** or choose the language if you know it (Spanish, English, Portuguese, French and 8 more), and press **Transcribe**. The first time, the speech recognition model is downloaded and stays saved in your browser for next time.',
            "While it transcribes you'll see the percentage; long audio can take a few minutes, so leave the tab open. When it finishes, the text appears in a box, as in the image, with the language that was detected.",
          ],
        },
        {
          h2: 'Correct and download',
          body: [
            'You can correct the text right in the box before copying or downloading it. Proper names and brands are what it gets wrong most often: in the image, “DocuSmart” came out as “Docu Esmart”. Then choose how to save it:',
            { ul: [
              '**Copy** it or download it as **.txt**, to paste wherever you like.',
              '**Word**, to keep editing it as a document.',
              '**.srt** and **.vtt**, subtitles with their timings for YouTube, a player or a video editor.',
            ] },
            { tip: 'The subtitles use the recognized text with its timings; the corrections you make in the box go into the .txt and the Word file.' },
          ],
        },
        {
          h2: 'Meetings and interviews: who is speaking',
          body: [
            'Turn on **Identify who is speaking** and the text is split by person (Speaker 1, Speaker 2…). When it finishes you can give each one a name, and the subtitles include them. The first time, about 13 MB more are downloaded to recognize the voices; it works best with clear voices and no background music.',
            'With **Translate to English**, the transcription comes out directly in English, whatever the language of the audio.',
          ],
        },
        {
          h2: 'Long audio',
          body: [
            'You can transcribe audio of up to 2 hours. If yours is longer, or you only need one part, cut it first with [Trim audio or video](/recortar-audio-video). If the file is a very large video, [Video to MP3: extract the audio](/video-a-mp3) takes the audio out and the transcription starts faster.',
          ],
        },
        {
          h2: 'The audio never leaves your device',
          body: [
            "The transcription is done with AI inside your browser: neither the audio nor the text is sent to any server. That's why it works for interviews, consultations or meetings that shouldn't be uploaded to the internet.",
          ],
        },
      ],
      steps: [
        { name: 'Open Audio to text', text: 'Go to docusmart.online/en/audio-to-text and choose the audio or video.' },
        { name: 'Choose the language', text: 'Leave it on automatic or choose the language of the audio.' },
        { name: 'Transcribe', text: 'Press Transcribe and wait for it to finish.' },
        { name: 'Correct and download', text: 'Adjust the text and download it as .txt, Word or subtitles.' },
      ],
      faq: [
        ['Does it work with WhatsApp voice messages?', 'Yes. Save or share the voice message as a file and choose it in the tool.'],
        ['How accurate is the transcription?', "With good audio it gets the vast majority of words right. Noise, music or several people talking at once lower the accuracy; that's why you can correct the text."],
        ['Do I need internet?', 'Only the first time, to download the model. After that it works even if you go offline.'],
      ],
    },
    'convertir-un-powerpoint-a-pdf': {
      slug: 'convert-powerpoint-to-pdf',
      title: 'How to convert PowerPoint to PDF without Office, free | DocuSmart',
      description:
        'Turn your .pptx presentation into a PDF to send, print or upload to a platform, without having PowerPoint installed. Free and without uploading the file.',
      h1: 'How to convert a PowerPoint to PDF',
      lead: 'A PDF looks the same on any device, and nobody can move the layout around by accident. With PowerPoint to PDF you convert your presentation in seconds, without installing Office.',
      sections: [
        {
          h2: 'Why send the presentation as a PDF',
          body: [
            "Many university, company and application platforms only accept PDF. Besides, a PDF opens on any phone without PowerPoint, doesn't change the fonts or the order of the elements, and is usually smaller than the original presentation. It's also more convenient for printing, or for your teacher or client to review it and add comments without breaking the layout.",
          ],
        },
        {
          h2: 'Step by step',
          body: [
            'Open [PowerPoint to PDF](/powerpoint-a-pdf) and choose your **.pptx** presentation. Press the button to convert.',
            "You'll see the result next to the original, as in the image, with how many pages the PDF has (one per slide) and its size. Flip through the pages with the arrows to check them.",
            'Change the name if you like and press **Download**, or send it straight away with **Share**, **Google Drive** or **Dropbox**.',
          ],
        },
        {
          h2: 'What is kept',
          body: [
            "The text, images, shapes and tables on each slide are kept. Animations and transitions don't exist in a PDF, and PowerPoint charts aren't included yet: if a slide has one, you'll see a notice with how many elements were left out.",
            { tip: 'The text uses Carlito, a font with the same measurements as Calibri, so the lines don\'t shift. If you used a special font, check that slide before sending the PDF.' },
            'If your file is **.ppt** (from an old version of PowerPoint), open it and save it as .pptx before converting it.',
          ],
        },
        {
          h2: 'After converting',
          body: [
            'If the PDF is too big for email or the platform, shrink it with [Compress PDF](/comprimir-pdf). And if someone sent you a PDF and you need to turn it back into a presentation, [PDF to PowerPoint](/pdf-a-powerpoint) makes each page a slide.',
          ],
        },
        {
          h2: 'Without uploading your presentation',
          body: [
            "The conversion happens in your browser: your presentation isn't uploaded to any server. It's good for proposals, reports or assignments you don't want to share with anyone yet, and it works the same on your phone, on a tablet or on the work computer where you can't install programs.",
          ],
        },
      ],
      steps: [
        { name: 'Open PowerPoint to PDF', text: 'Go to docusmart.online/en/powerpoint-to-pdf and choose the .pptx.' },
        { name: 'Convert', text: 'Press convert and wait a few seconds.' },
        { name: 'Check the pages', text: 'Flip through the pages to see that everything is in place.' },
        { name: 'Download', text: 'Download the PDF or send it to Drive or Dropbox.' },
      ],
      faq: [
        ['Do I need PowerPoint?', 'No. DocuSmart does the conversion in your browser, on your phone or your computer.'],
        ['Are the speaker notes shown?', 'No. The PDF contains only the slides, one per page.'],
        ['Does it work with Google Slides or Keynote presentations?', 'Yes, if you export them as .pptx first (in Google Slides: File › Download › Microsoft PowerPoint).'],
      ],
    },
    'abrir-un-csv-en-excel': {
      slug: 'open-a-csv-in-excel',
      title: 'How to convert a CSV to Excel without breaking the data | DocuSmart',
      description:
        'Convert a CSV to Excel (.xlsx) with each value in its own column, keeping accents and the leading zeros in ID numbers and codes. Free and without uploading the file.',
      h1: 'How to convert a CSV to Excel',
      lead: 'You double-click a CSV and everything lands in a single column, accented letters turn into strange symbols and ID numbers lose their leading zero. CSV to Excel avoids all that.',
      sections: [
        {
          h2: 'What a CSV is and why it looks wrong',
          body: [
            "A CSV is a table saved as text: each row is a line, and the columns are separated by commas, semicolons or tabs. Banks, sales platforms, forms and almost any system export them. The problem is that Excel guesses the separator and the encoding from your computer's settings, and it often gets them wrong.",
          ],
        },
        {
          h2: 'Step by step',
          body: [
            'Open [CSV to Excel](/csv-a-excel) and choose the .csv file. The separator (comma, semicolon or tab) is detected automatically, and so is the encoding, so accented letters and the ñ come out right.',
            "Press the button to convert. You'll see a view of the sheet, as in the image, and a summary of how many rows and numbers it found.",
            'Download the **.xlsx** and open it in Excel, Google Sheets or LibreOffice: each value is in its own column.',
          ],
        },
        {
          h2: 'ID numbers, phone numbers and codes',
          body: [
            "Values with leading zeros are kept as text: the code **00125** stays 00125 and not 125, and a long ID or phone number isn't turned into scientific notation. Quantities and prices do become numbers, so you can add them up.",
            { tip: 'The preview is approximate. When you open the file in Excel, check that the columns are the ones you expected, especially if the CSV came from an unusual system.' },
          ],
        },
        {
          h2: 'The other way around: from Excel to CSV',
          body: [
            'If a platform asks you to upload the data as CSV, [Excel to CSV](/excel-a-csv) does the opposite. It uses commas, so that Excel in English opens it back in columns with a double click, and if the workbook has several sheets you get one CSV per sheet, together in a ZIP.',
            'And if your data is in a PDF (a statement, a report), [PDF to Excel](/pdf-a-excel) pulls out the tables directly.',
          ],
        },
        {
          h2: 'Your data stays on your device',
          body: [
            "The conversion happens in your browser: customer lists, sales or payrolls aren't uploaded to any server. It's the safest way to open a file containing other people's personal data.",
          ],
        },
      ],
      steps: [
        { name: 'Open CSV to Excel', text: 'Go to docusmart.online/en/csv-to-excel and choose the .csv file.' },
        { name: 'Convert', text: 'The separator and the accented letters are detected automatically.' },
        { name: 'Check the preview', text: 'Make sure the rows and columns are right.' },
        { name: 'Download the .xlsx', text: 'Open it in Excel with each value in its own column.' },
      ],
      faq: [
        ['Why does Excel show everything in one column?', 'Because the CSV uses a different separator from the one your Excel expects (comma or semicolon). Once converted to .xlsx, it no longer depends on that.'],
        ['What about accented letters that show up as Ã©?', "It's an encoding problem. DocuSmart detects the encoding (UTF-8 or Windows-1252) and the accented letters come out right."],
        ['Is there a row limit?', "The limit is Excel's own, a little over a million rows per sheet."],
      ],
    },
    'contar-las-palabras-de-un-texto': {
      slug: 'count-words-in-a-text',
      title: 'How to count the words and characters in a text, free | DocuSmart',
      description:
        'Count words, characters with and without spaces, sentences and paragraphs, reading time and the reading level of your text. Free, instant and without sending it.',
      h1: 'How to count the words in a text',
      lead: "An essay with a minimum word count, an abstract with a maximum number of characters or a post that can't go over the limit: the Word counter gives you the numbers as you type.",
      sections: [
        {
          h2: 'Step by step',
          body: [
            'Open [Word and character counter](/contador-de-palabras) and type or paste your text into the box. You can also press **Open file** to load a .txt.',
            'The numbers update as you type, as in the image: **Words**, **Characters**, **Characters without spaces**, **Sentences**, **Paragraphs**, **Lines**, **Reading time** and **Speaking time**.',
          ],
        },
        {
          h2: 'It counts the way universities and journals do',
          body: [
            "A link, an email address or a hyphenated word (like “socio-economic”) counts as a single word, and abbreviations like “Mr.” don't split the sentence. That way the number matches the one in word processors.",
            "The **Speaking time** is useful for preparing a presentation or a speech: it tells you how long you'll take reading it aloud at a normal pace.",
          ],
        },
        {
          h2: 'Reading level and character limits',
          body: [
            "Under **Reading level** you'll see a bar with a score: the higher it is, the easier the text is to read, as in the image. For English it uses the Flesch formula; it also works in Spanish and other languages, depending on the language of the text. If it comes out difficult, try shorter sentences and more common words.",
            "Under **Character limits** you can see at a glance whether the text fits in X (Twitter), a text message (SMS) or an Instagram caption, and how many characters you're over if you exceed it.",
            'Under **Most repeated words** you see which ones you use most, which helps you avoid repeating the same word on every line.',
          ],
        },
        {
          h2: 'Text inside a PDF or in two versions',
          body: [
            'If the text is inside a PDF, take it out first with [PDF to text](/pdf-a-texto) and paste it into the counter. And to see what changed between two versions of the same text, [Compare texts](/comparar-textos) marks what was added and what was removed.',
            { tip: "What you write isn't saved: if you close the tab, the text is gone. Copy your work before you leave." },
          ],
        },
        {
          h2: "Your text isn't sent anywhere",
          body: [
            "Everything is counted in your browser: your texts aren't sent to any server. You can paste an assignment you haven't handed in yet or a confidential document with peace of mind.",
          ],
        },
      ],
      steps: [
        { name: 'Open the Word counter', text: 'Go to docusmart.online/en/word-counter.' },
        { name: 'Paste your text', text: 'Type it, paste it or open a .txt file.' },
        { name: 'See the numbers', text: 'Words, characters, sentences and reading time, instantly.' },
        { name: 'Check the level', text: 'Look at the reading level and the character limits.' },
      ],
      faq: [
        ['Does it count spaces as characters?', 'It shows both numbers: Characters (with spaces) and Characters without spaces.'],
        ['How many words are on a page?', 'It depends on the font and the line spacing, but a double-spaced page has about 250 to 300 words.'],
        ['Does it work in other languages?', "Yes. It counts texts in Spanish, Portuguese, French and other languages, and the reading level uses the formula for the text's language."],
      ],
    },
    'crear-una-contrasena-segura': {
      slug: 'create-a-strong-password',
      title: 'How to create a strong password that is easy to remember, free | DocuSmart',
      description:
        'Generate strong random passwords or easy-to-remember passphrases, choose length and characters and see the strength. Made in your browser: never saved or sent.',
      h1: 'How to create a strong password',
      lead: "A password that's short, or that you've already used on another site, can be guessed in seconds. With the Password generator you create a new one, long and random, for each account.",
      sections: [
        {
          h2: 'What makes a password strong',
          body: [
            "What matters most is **length** and that it's **random**: a password of 16 mixed characters takes vastly longer to guess than one of 8, and a dictionary word with a number at the end (“Summer2026”) is cracked almost instantly. The second rule is not to reuse it: if one site suffers a data breach, every account with the same password is exposed.",
          ],
        },
        {
          h2: 'Step by step',
          body: [
            "Open [Strong password generator](/generador-de-contrasenas). You'll already see a randomly created password, with its **Strength** shown as a colored bar.",
            "Set the **Length** with the slider (from 6 to 128 characters) and choose what to include: **Lowercase**, **Uppercase**, **Numbers** and **Symbols**. Turn on **Avoid look-alike characters** if you're going to copy it by hand, as in the image: that way I, l, 1, O, o and 0 won't appear.",
            "Press **Copy** and paste it into the site. If you don't like it, **Generate another** creates a new one instantly.",
            { tip: "If a site doesn't accept certain symbols, enter them under **Exclude characters** and they won't appear." },
          ],
        },
        {
          h2: 'An easy-to-remember phrase',
          body: [
            'For a password you have to type from memory (for your computer or your password manager), choose **Memorable passphrase**. It\'s built from random words taken from a list of more than a thousand, in Spanish or English, separated by a hyphen, a period, an underscore, a space or a comma. You can capitalize each word and add a number.',
            'Four or five random words are stronger than a short password full of symbols, and much easier to remember.',
          ],
        },
        {
          h2: 'Where to keep it',
          body: [
            "Use a different password for each site and keep them in a password manager (your browser's or one like Bitwarden). To protect a document, [Protect PDF with a password](/proteger-pdf) adds a password that you can create here.",
            "The passwords are generated in your browser with its cryptographic generator: they aren't saved or sent to any server, not even DocuSmart's.",
          ],
        },
      ],
      steps: [
        { name: 'Open the generator', text: 'Go to docusmart.online/en/password-generator.' },
        { name: 'Choose length and characters', text: 'At least 16 characters, with uppercase, numbers and symbols.' },
        { name: 'Check the strength', text: 'Aim for the bar to say strong or very strong.' },
        { name: 'Copy it and save it', text: 'Paste it into the site and save it in your password manager.' },
      ],
      faq: [
        ['Can DocuSmart see the password I create?', "No. It's created in your browser and isn't saved or sent anywhere."],
        ['How long should it be?', "At least 16 characters for important accounts such as email or banking. If it's a passphrase, four or five words."],
        ['Is a passphrase or a random password better?', "Both are secure if they're long. A passphrase is easier to remember; a random password is better for keeping in a password manager."],
      ],
    },
  },
  alts: {
    'sacar-el-audio-de-un-video': [
      'Video to MP3 with the video vacaciones.mp4 loaded, its player, the MP3, M4A, WAV and OGG format options, Normal or High quality and the Extract audio button.',
      'Audio ready: player with the extracted MP3, the file name and the Download, Share, Google Drive and Dropbox buttons.',
    ],
    'comprimir-un-video-para-whatsapp': [
      'Compress video with the video vacaciones.mp4 loaded and Maximum size set to WhatsApp (64 MB), next to By quality, Discord (20 MB), Email (25 MB) and Other, and the Compress video button.',
      'Compressed video ready: its size before and after, a player to check it, the name vacaciones-compressed.mp4 and the Download button.',
    ],
    'recortar-un-video-o-un-audio': [
      'Trim audio or video with the video loaded, Start at 0:02 and End at 0:06, the Set start here and Set end here buttons, the trimmed length (0:04) and the Trim button.',
    ],
    'quitar-el-fondo-de-una-foto': [
      'Remove background: the photo of a blue mug on a table, first with the wall and table behind it and then on its own, with a transparent background.',
    ],
    'pasar-un-audio-a-texto': [
      'Transcription of a voice message in Spanish, with the detected language, the editable text and the Copy, .txt, Word (.docx), .srt and .vtt buttons.',
    ],
    'convertir-un-powerpoint-a-pdf': [
      'PowerPoint to PDF: on the left the .pptx presentation and on the right the 3-page PDF with the cover “Informe trimestral”, the file name and the Download button.',
    ],
    'abrir-un-csv-en-excel': [
      'CSV to Excel: the file inventario.csv converted into a sheet with the columns Código, Producto, Cantidad, Precio and Proveedor, the codes with their leading zeros and the notice of 7 rows in 1 sheet.',
    ],
    'contar-las-palabras-de-un-texto': [
      'Word counter with a text in Spanish about water: 101 words, 548 characters, 446 without spaces, 7 sentences, 3 paragraphs, 5 lines, and the reading and speaking times.',
      'Reading level of the text: 89 out of 100, easy, with a green bar and the Fernández Huerta formula used for Spanish.',
    ],
    'crear-una-contrasena-segura': [
      'Password generator with a 20-character password, very strong, the Copy and Generate another buttons, and the options for lowercase, uppercase, numbers, symbols and avoiding look-alike characters.',
    ],
  },
}
