// Guías ilustradas del lote 4 en francés (traducción de tools/guides-herramientas-4.mjs).
export default {
  guides: {
    'sacar-el-audio-de-un-video': {
      slug: 'extraire-audio-video-mp3',
      title: "Comment extraire l'audio d'une vidéo en MP3, gratuitement | DocuSmart",
      description:
        "Extrayez la musique ou la voix d'une vidéo MP4, MOV ou WebM et enregistrez-la en MP3, M4A, WAV ou OGG. Gratuit, sans rien installer et sans envoyer la vidéo.",
      h1: "Comment extraire l'audio d'une vidéo en MP3",
      lead: "La chanson d'une vidéo, l'enregistrement d'un cours ou un message vocal resté en vidéo : avec Vidéo en MP3, vous ne gardez que le son, dans le format dont vous avez besoin.",
      sections: [
        {
          h2: 'À quoi ça sert',
          body: [
            "Un fichier audio pèse beaucoup moins qu'une vidéo et s'écoute écran éteint. C'est pratique pour garder l'enregistrement d'un cours ou d'une réunion, mettre sur votre lecteur une chanson que vous n'avez qu'en vidéo ou partager sur WhatsApp ce qui a été dit sans envoyer un fichier énorme.",
          ],
        },
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [Vidéo en MP3 : extraire l'audio](/video-a-mp3) et choisissez la vidéo : MP4, MOV, WebM et autres formats courants. Vous verrez son nom, son poids, sa durée et ses dimensions en pixels, et vous pouvez la lire pour vérifier que c'est la bonne.",
            "Choisissez le **Format** et la **Qualité**, comme sur l'image, puis appuyez sur **Extraire l'audio**. Une barre indique la progression ; les vidéos longues prennent un peu plus de temps.",
            "À la fin, **Terminé** s'affiche avec un lecteur pour écouter le résultat avant de l'enregistrer. Changez le nom si vous le souhaitez et appuyez sur **Télécharger**, **Partager**, **Google Drive** ou **Dropbox**.",
          ],
        },
        {
          h2: 'Quel format choisir',
          body: [
            { ul: [
              "**MP3** : le plus compatible ; il s'ouvre sur n'importe quel téléphone, ordinateur, autoradio ou enceinte.",
              "**M4A** : celui des iPhone et des Mac ; il sonne un peu mieux que le MP3 pour le même poids.",
              "**WAV** : sans compression. Il pèse beaucoup plus lourd, mais ne perd pas en qualité ; utilisez-le si vous comptez retoucher l'audio dans un autre logiciel.",
              '**OGG** : ouvert et léger, pour le web et certains lecteurs.',
            ] },
            'En MP3, M4A et OGG, vous pouvez choisir la qualité **Normale** (plus légère, suffisante pour la voix) ou **Haute** (pour la musique).',
            { tip: "Si vous avez plusieurs vidéos, choisissez-les toutes en même temps : elles sont traitées l'une après l'autre avec les mêmes options et, à la fin, vous les téléchargez ensemble dans un ZIP." },
          ],
        },
        {
          h2: "Si vous n'avez besoin que d'une partie ou du texte",
          body: [
            "Pour ne garder qu'un passage (une chanson dans une longue vidéo, une réponse dans une interview), coupez d'abord la vidéo avec [Couper un audio ou une vidéo](/recortar-audio-video), puis extrayez l'audio. Et si vous voulez par écrit ce qui a été dit, [Audio en texte (transcription)](/audio-a-texto) le transcrit directement à partir de la vidéo.",
          ],
        },
        {
          h2: 'Votre vidéo ne quitte pas votre appareil',
          body: [
            "Tout se fait dans votre navigateur : la vidéo n'est envoyée à aucun serveur, il n'y a donc ni limite de fichiers par jour ni file d'attente. Respectez le droit d'auteur : n'extrayez l'audio que de vos propres vidéos ou de celles que vous avez le droit d'utiliser.",
          ],
        },
      ],
      steps: [
        { name: 'Ouvrez Vidéo en MP3', text: 'Allez sur docusmart.online/fr/video-en-mp3 et choisissez la vidéo.' },
        { name: 'Choisissez le format et la qualité', text: 'MP3 pour tous les appareils, WAV si vous comptez le retoucher.' },
        { name: "Extrayez l'audio", text: "Appuyez sur Extraire l'audio et écoutez-le dans le lecteur." },
        { name: 'Téléchargez-le', text: 'Téléchargez-le ou envoyez-le vers Drive, Dropbox ou WhatsApp.' },
      ],
      faq: [
        ['Perd-on en qualité ?', "En MP3, M4A et OGG, l'audio est compressé, mais en qualité Haute la différence ne s'entend presque pas. En WAV, rien n'est perdu."],
        ['Est-ce que ça marche avec les vidéos du téléphone ?', 'Oui : MP4 et MOV, les formats enregistrés par Android et iPhone, fonctionnent directement.'],
        ["Puis-je extraire l'audio d'une vidéo YouTube ?", "L'outil travaille avec des fichiers que vous avez déjà sur votre appareil ; il ne télécharge pas de vidéos depuis Internet."],
      ],
    },
    'comprimir-un-video-para-whatsapp': {
      slug: 'compresser-video-pour-whatsapp',
      title: 'Comment compresser une vidéo pour WhatsApp ou un e-mail, gratuit | DocuSmart',
      description:
        "Réduisez le poids d'une vidéo pour WhatsApp (64 Mo), l'e-mail (25 Mo) ou Discord (20 Mo), ou choisissez le niveau de compression. Gratuit et sans envoi de la vidéo.",
      h1: 'Comment compresser une vidéo pour WhatsApp',
      lead: "Les vidéos du téléphone sont lourdes, et WhatsApp, l'e-mail ou Discord ont une limite. Compresser une vidéo les fait passer sous cette limite sans que vous perdiez la vidéo.",
      sections: [
        {
          h2: 'Pourquoi une vidéo pèse si lourd',
          body: [
            "Une minute filmée au téléphone en haute résolution peut dépasser 100 Mo. Le poids dépend de la durée, de la taille de l'image (1080p, 4K) et de la quantité d'informations enregistrées à chaque seconde. La compression réduit ces deux derniers éléments juste assez pour que la vidéo reste belle sur un écran de téléphone.",
          ],
        },
        {
          h2: 'Pas à pas : compresser à une taille donnée',
          body: [
            "Ouvrez [Compresser une vidéo](/comprimir-video) et choisissez la vidéo. Dans **Taille maximale**, sélectionnez **WhatsApp (64 Mo)**, **E-mail (25 Mo)**, **Discord (20 Mo)** ou **Autre** pour saisir le nombre de Mo voulu, comme sur l'image. DocuSmart calcule la qualité et la taille de l'image selon la durée, et si le résultat dépasse, il réessaie.",
            "Appuyez sur **Compresser la vidéo**. À la fin, vous verrez le poids d'avant et celui d'après, avec le pourcentage économisé, et un lecteur pour vérifier le résultat avant de le télécharger.",
          ],
        },
        {
          h2: 'Compresser par qualité',
          body: [
            "Si vous n'avez pas de limite précise, laissez **Par qualité** et choisissez le niveau :",
            { ul: [
              "**Légère** : presque identique à l'original, mais moins lourde.",
              "**Recommandée** : un bon équilibre pour WhatsApp, l'e-mail ou les réseaux sociaux.",
              '**Forte** : le plus petit poids possible ; la qualité baisse visiblement.',
            ] },
            "Dans **Taille maximale**, vous pouvez aussi réduire l'image à 1080p, 720p ou 480p. Une vidéo en 720p s'affiche bien sur n'importe quel téléphone et pèse beaucoup moins qu'une vidéo en 4K.",
            { tip: "Si la vidéo était déjà bien compressée et ne peut plus être réduite, DocuSmart vous laisse l'original au lieu de vous en rendre une moins bonne et du même poids." },
          ],
        },
        {
          h2: 'Si elle est encore trop lourde',
          body: [
            "Le moyen le plus sûr de réduire le poids est de raccourcir la vidéo : avec [Couper un audio ou une vidéo](/recortar-audio-video), vous ne gardez que la partie qui compte. Et si votre destinataire n'arrive pas à l'ouvrir, [Convertir une vidéo en MP4 ou WebM](/convertir-video) la passe en MP4, lisible sur n'importe quel téléphone, ordinateur ou réseau social.",
          ],
        },
        {
          h2: 'Sans envoyer vos vidéos',
          body: [
            "La compression se fait dans votre navigateur : vos vidéos ne sont envoyées à aucun serveur. Vous pouvez en choisir plusieurs à la fois ; elles sont compressées l'une après l'autre avec les mêmes options.",
          ],
        },
      ],
      steps: [
        { name: 'Ouvrez Compresser une vidéo', text: 'Allez sur docusmart.online/fr/compresser-video et choisissez la vidéo.' },
        { name: 'Choisissez la limite', text: 'WhatsApp (64 Mo), e-mail (25 Mo), Discord (20 Mo) ou une autre taille.' },
        { name: 'Compressez', text: 'Appuyez sur Compresser la vidéo et regardez combien vous avez économisé.' },
        { name: 'Vérifiez et téléchargez', text: 'Lisez-la, puis téléchargez-la ou partagez-la.' },
      ],
      faq: [
        ['Combien peut peser une vidéo sur WhatsApp ?', 'En tant que vidéo normale, jusqu’à 100 Mo avec une bonne connexion et 64 Mo avec une connexion lente ; en tant que document, jusqu’à 2 Go. L’option utilise 64 Mo pour convenir dans les deux cas.'],
        ["La vidéo est-elle moins belle ?", 'Cela dépend de la réduction nécessaire. Avec Légère ou Recommandée, cela se voit à peine sur un téléphone ; avec Forte, oui.'],
        ["Que faire si une très longue vidéo ne tient pas dans 64 Mo ?", "Coupez-la ou divisez-la en plusieurs parties avec Couper un audio ou une vidéo ; plus la durée est courte, meilleure est la qualité pour un même poids."],
      ],
    },
    'recortar-un-video-o-un-audio': {
      slug: 'couper-une-video-ou-un-audio',
      title: 'Comment couper une vidéo ou un audio en ligne, gratuitement | DocuSmart',
      description:
        "Ne gardez que la partie utile d'une vidéo ou d'un audio : marquez le début et la fin pendant la lecture, puis téléchargez-la. Gratuit et sans envoi du fichier.",
      h1: 'Comment couper une vidéo ou un audio',
      lead: "Supprimer le début d'un enregistrement, extraire un passage d'une chanson ou ne garder que la réponse importante d'une interview : avec Couper un audio ou une vidéo, vous choisissez le passage et c'est prêt.",
      sections: [
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [Couper un audio ou une vidéo](/recortar-audio-video) et choisissez le fichier : une vidéo (MP4, MOV, WebM) ou un audio (MP3, M4A, WAV, OGG, y compris les messages vocaux WhatsApp). Vous verrez son nom, son poids et sa durée, un lecteur et les champs **Début** et **Fin**, la fin étant déjà réglée sur la durée totale.",
            "Indiquez où commence et où finit le passage voulu, comme sur l'image : de **0:02** à **0:06**. En dessous s'affiche la **Durée de l'extrait**.",
            'Appuyez sur **Couper**, lisez le résultat pour le vérifier et téléchargez-le.',
          ],
        },
        {
          h2: 'Marquer le point exact',
          body: [
            "Si vous ne savez pas à quelle seconde commence la partie qui vous intéresse, lancez la lecture et mettez en pause à cet endroit : le bouton **Définir le début ici** copie ce moment dans le champ Début. Faites de même avec **Définir la fin ici**.",
            "Vous pouvez aussi saisir le temps à la main : **1:23** correspond à une minute et 23 secondes, et **1:23.5** ajoute une demi-seconde. Si la fin est avant le début ou dépasse la durée, l'outil vous prévient avant de couper.",
            { tip: "La coupe est exacte : rien ne reste caché avant le point de début, contrairement à certains logiciels qui coupent à l'image clé la plus proche." },
          ],
        },
        {
          h2: "Que faire de l'extrait",
          body: [
            { ul: [
              "Si vous voulez l'envoyer par WhatsApp ou par e-mail et qu'il est encore trop lourd, passez-le dans [Compresser une vidéo](/comprimir-video).",
              "Si seul le son vous intéresse (une chanson, une phrase), [Vidéo en MP3 : extraire l'audio](/video-a-mp3) l'enregistre en audio.",
              "Pour extraire plusieurs parties de la même vidéo, coupez-en une, téléchargez-la, puis changez les temps pour la suivante : le fichier d'origine reste chargé.",
            ] },
          ],
        },
        {
          h2: 'Privé et sans filigrane',
          body: [
            "La coupe se fait dans votre navigateur : le fichier n'est envoyé à aucun serveur et le résultat sort sans filigrane ni limite de durée. Cela fonctionne sur téléphone et sur ordinateur, et vous n'avez pas besoin de créer un compte ni d'installer un logiciel de montage vidéo pour quelque chose d'aussi simple que retirer quelques secondes.",
          ],
        },
      ],
      steps: [
        { name: 'Ouvrez Couper un audio ou une vidéo', text: 'Allez sur docusmart.online/fr/couper-video et choisissez le fichier.' },
        { name: 'Marquez le passage', text: 'Saisissez le début et la fin ou marquez-les pendant la lecture.' },
        { name: 'Coupez', text: 'Appuyez sur Couper et écoutez ou regardez le résultat.' },
        { name: 'Téléchargez', text: 'Téléchargez-le ou partagez-le.' },
      ],
      faq: [
        ['Est-ce que ça marche avec les audios WhatsApp ?', "Oui. Les messages vocaux WhatsApp (OGG ou OPUS) et les audios MP3 ou M4A se coupent comme une vidéo."],
        ['La vidéo perd-elle en qualité ?', "Le passage coupé conserve l'image et le son de l'original."],
        ['Puis-je assembler plusieurs extraits ?', "Oui, avec Fusionner des vidéos, dans la même section Audio et vidéo de l'application."],
      ],
    },
    'quitar-el-fondo-de-una-foto': {
      slug: 'supprimer-arriere-plan-photo',
      title: "Comment supprimer l'arrière-plan d'une photo avec l'IA, gratuit | DocuSmart",
      description:
        "Supprimez l'arrière-plan d'une photo de produit, de personne ou d'animal : fond transparent, blanc, coloré ou flou. Par IA dans votre navigateur, gratuit et sans envoi.",
      h1: "Comment supprimer l'arrière-plan d'une photo",
      lead: "Pour la photo d'un produit à vendre, une photo de profil ou un montage : Supprimer l'arrière-plan d'une image sépare la personne ou l'objet du fond grâce à l'intelligence artificielle, sans envoyer l'image.",
      sections: [
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [Supprimer l'arrière-plan d'une image](/quitar-fondo) et choisissez la photo (JPG, PNG, WebP ou HEIC de l'iPhone). Le résultat est meilleur avec un sujet net : une personne, un produit ou un animal.",
            "Choisissez l'**Arrière-plan** voulu et appuyez sur **Supprimer l'arrière-plan**. La première fois, le modèle d'IA est téléchargé depuis docusmart.online et reste enregistré dans votre navigateur ; les photos suivantes sont donc bien plus rapides.",
            "Vous verrez la photo avant et après, comme sur l'image : la tasse reste seule et le fond, avec le mur et la table, disparaît. Si le résultat vous plaît, téléchargez-le : il est enregistré en PNG, le format qui conserve la transparence. Vous pouvez choisir plusieurs photos à la fois ; elles sont traitées l'une après l'autre avec le même arrière-plan.",
          ],
        },
        {
          h2: 'Quel arrière-plan mettre',
          body: [
            { ul: [
              "**Transparent** : pour utiliser le détourage dans une création, une présentation ou sur une autre image.",
              '**Blanc** : celui que demandent les boutiques en ligne et les catalogues pour les photos de produit.',
              "**Couleur** : vous choisissez n'importe quelle couleur, par exemple celle de votre marque.",
              "**Flou** : garde l'arrière-plan d'origine, mais flouté, comme le mode portrait du téléphone.",
              "**Image** : vous placez la personne ou l'objet sur une autre photo de votre choix.",
            ] },
          ],
        },
        {
          h2: "Corriger ce que l'IA a manqué",
          body: [
            "S'il reste un bout de fond ou si la coupe est allée trop loin (une mèche de cheveux, la pointe d'une chaussure), appuyez sur **Retoucher au pinceau**. Avec **Effacer**, vous enlevez ce qui est en trop et avec **Restaurer**, vous récupérez ce qui a été coupé ; vous pouvez changer la taille du pinceau et annuler chaque trait.",
            { tip: "Les photos bien éclairées, avec le sujet entier et un fond qui contraste (un mur uni, une table), donnent les contours les plus nets." },
          ],
        },
        {
          h2: 'Pour une boutique ou un réseau social',
          body: [
            "Les boutiques demandent souvent une dimension précise, par exemple 1000 × 1000 pixels : ajustez-la avec [Redimensionner une image](/redimensionar-imagen). Et si le PNG est trop lourd à mettre en ligne, [Compresser une image](/comprimir-imagen) l'allège sans perdre la transparence.",
          ],
        },
        {
          h2: 'Vos photos ne sont pas envoyées',
          body: [
            "Contrairement à d'autres services, ici l'IA fonctionne dans votre navigateur : vos photos ne quittent jamais votre appareil, et il n'y a ni limite de photos ni résultats en basse résolution.",
          ],
        },
      ],
      steps: [
        { name: "Ouvrez Supprimer l'arrière-plan", text: 'Allez sur docusmart.online/fr/supprimer-arriere-plan et choisissez la photo.' },
        { name: "Choisissez l'arrière-plan", text: 'Transparent, blanc, de couleur, flou ou une image.' },
        { name: "Supprimez l'arrière-plan", text: "Appuyez sur Supprimer l'arrière-plan et retouchez au pinceau si nécessaire." },
        { name: 'Téléchargez le PNG', text: "Téléchargez la photo prête à l'emploi." },
      ],
      faq: [
        ['Est-ce gratuit et sans limite ?', "Oui. Comme l'IA fonctionne sur votre appareil, il n'y a rien à payer par photo ni de file d'attente."],
        ['Pourquoi est-ce plus long la première fois ?', "Parce que le modèle d'IA est téléchargé. Il reste enregistré dans le navigateur et n'est plus téléchargé ensuite."],
        ['Est-ce que ça marche avec plusieurs personnes sur la photo ?', "Oui, l'outil détoure toutes celles qui sont au premier plan. S'il reste un morceau du fond, effacez-le au pinceau."],
      ],
    },
    'pasar-un-audio-a-texto': {
      slug: 'transcrire-un-audio-en-texte',
      title: 'Comment transcrire un audio ou un message vocal en texte, gratuit | DocuSmart',
      description:
        "Transcrivez messages vocaux, interviews, cours ou vidéos en texte, Word ou sous-titres SRT, en 12 langues, par IA dans votre navigateur et sans envoyer l'audio. Gratuit.",
      h1: 'Comment transcrire un audio en texte',
      lead: "Un long message vocal que vous ne pouvez pas écouter, une interview à transcrire ou un cours enregistré : Audio en texte l'écrit pour vous, sans que l'audio quitte votre appareil.",
      sections: [
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [Audio en texte (transcription)](/audio-a-texto) et choisissez un audio ou une vidéo : MP3, M4A, WAV, OGG (comme les messages vocaux WhatsApp), MP4, MOV ou WebM. Vous pouvez aussi appuyer sur **Enregistrer avec le micro** et dicter.",
            "Laissez **Langue de l'audio** sur **Détecter automatiquement** ou choisissez la langue si vous la connaissez (français, anglais, espagnol, portugais et 8 autres), puis appuyez sur **Transcrire**. La première fois, le modèle de reconnaissance vocale est téléchargé et reste enregistré dans votre navigateur pour les fois suivantes.",
            "Pendant la transcription, le pourcentage s'affiche ; les audios longs peuvent prendre quelques minutes, alors laissez l'onglet ouvert. À la fin, le texte apparaît dans une zone, comme sur l'image, avec la langue détectée.",
          ],
        },
        {
          h2: 'Corriger et télécharger',
          body: [
            "Le texte peut être corrigé dans la zone elle-même avant d'être copié ou téléchargé. Les noms propres et les marques sont ce qui échoue le plus : sur l'image (un message vocal en espagnol), « DocuSmart » est devenu « Docu Esmart ». Choisissez ensuite comment l'enregistrer :",
            { ul: [
              '**Copier** ou télécharger en **.txt**, pour le coller où vous voulez.',
              '**Word**, pour continuer à le modifier comme document.',
              '**.srt** et **.vtt**, des sous-titres avec leurs minutages pour YouTube, un lecteur ou un logiciel de montage vidéo.',
            ] },
            { tip: 'Les sous-titres utilisent le texte reconnu avec ses minutages ; les corrections faites dans la zone vont dans le .txt et le Word.' },
          ],
        },
        {
          h2: 'Réunions et interviews : qui parle',
          body: [
            "Cochez **Identifier qui parle** et le texte est séparé par personne (Intervenant 1, Intervenant 2…). À la fin, vous pouvez donner un nom à chacun, et les sous-titres les incluent. La première fois, environ 13 Mo de plus sont téléchargés pour reconnaître les voix ; le résultat est meilleur avec des voix claires et sans musique de fond.",
            "Avec **Traduire en anglais**, la transcription sort directement en anglais, quelle que soit la langue de l'audio.",
          ],
        },
        {
          h2: 'Audios longs',
          body: [
            "Vous pouvez transcrire des audios jusqu'à 2 heures. Si le vôtre dure plus longtemps, ou si une seule partie vous intéresse, coupez-le d'abord avec [Couper un audio ou une vidéo](/recortar-audio-video). Si le fichier est une vidéo très lourde, [Vidéo en MP3 : extraire l'audio](/video-a-mp3) en extrait l'audio et la transcription démarre plus vite.",
          ],
        },
        {
          h2: "L'audio ne quitte jamais votre appareil",
          body: [
            "La transcription est faite par une IA dans votre navigateur : ni l'audio ni le texte ne sont envoyés à un serveur. Elle convient donc aux interviews, consultations ou réunions qui ne devraient pas être mises en ligne.",
          ],
        },
      ],
      steps: [
        { name: 'Ouvrez Audio en texte', text: "Allez sur docusmart.online/fr/audio-en-texte et choisissez l'audio ou la vidéo." },
        { name: 'Choisissez la langue', text: "Laissez en automatique ou choisissez la langue de l'audio." },
        { name: 'Transcrivez', text: "Appuyez sur Transcrire et attendez la fin." },
        { name: 'Corrigez et téléchargez', text: 'Ajustez le texte et téléchargez-le en .txt, en Word ou en sous-titres.' },
      ],
      faq: [
        ['Est-ce que ça marche avec les messages vocaux WhatsApp ?', "Oui. Enregistrez ou partagez le message vocal comme fichier et choisissez-le dans l'outil."],
        ['La transcription est-elle précise ?', "Avec un bon son, la grande majorité des mots est juste. Le bruit, la musique ou plusieurs personnes qui parlent en même temps réduisent la précision ; c'est pourquoi vous pouvez corriger le texte."],
        ["Ai-je besoin d'Internet ?", "Seulement la première fois, pour télécharger le modèle. Ensuite, cela fonctionne même sans connexion."],
      ],
    },
    'convertir-un-powerpoint-a-pdf': {
      slug: 'convertir-un-powerpoint-en-pdf',
      title: 'Comment convertir un PowerPoint en PDF sans Office, gratuit | DocuSmart',
      description:
        "Convertissez votre présentation .pptx en PDF pour l'envoyer, l'imprimer ou la déposer sur une plateforme, sans PowerPoint installé. Gratuit et sans envoi du fichier.",
      h1: 'Comment convertir un PowerPoint en PDF',
      lead: "Un PDF s'affiche de la même façon sur tous les appareils et personne ne dérange la mise en page sans le vouloir. Avec PowerPoint en PDF, vous convertissez votre présentation en quelques secondes, sans installer Office.",
      sections: [
        {
          h2: 'Pourquoi envoyer la présentation en PDF',
          body: [
            "Beaucoup de plateformes d'universités, d'entreprises et d'appels à candidatures n'acceptent que le PDF. De plus, le PDF s'ouvre sur n'importe quel téléphone sans PowerPoint, ne change ni les polices ni l'ordre des éléments et pèse généralement moins que la présentation d'origine. Il est aussi plus pratique à imprimer, ou pour que le professeur ou le client le relise et y ajoute des commentaires sans abîmer la mise en page.",
          ],
        },
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [PowerPoint en PDF](/powerpoint-a-pdf) et choisissez votre présentation **.pptx**. Appuyez sur le bouton pour convertir.",
            "Vous verrez le résultat à côté de l'original, comme sur l'image, avec le nombre de pages du PDF (une par diapositive) et son poids. Parcourez les pages avec les flèches pour les vérifier.",
            'Changez le nom si vous le souhaitez et appuyez sur **Télécharger**, ou envoyez-le directement avec **Partager**, **Google Drive** ou **Dropbox**.',
          ],
        },
        {
          h2: 'Ce qui est conservé',
          body: [
            "Le texte, les images, les formes et les tableaux de chaque diapositive sont conservés. Les animations et les transitions n'existent pas dans un PDF, et les graphiques PowerPoint ne sont pas encore inclus : si une diapositive en contient un, un avis indique combien d'éléments ont été laissés de côté.",
            { tip: "Le texte utilise Carlito, une police aux mêmes mesures que Calibri, ce qui évite le décalage des lignes. Si vous avez utilisé une police particulière, vérifiez cette diapositive avant d'envoyer le PDF." },
            "Si votre fichier est en **.ppt** (d'une ancienne version de PowerPoint), ouvrez-le et enregistrez-le en .pptx avant de le convertir.",
          ],
        },
        {
          h2: 'Après la conversion',
          body: [
            "Si le PDF est trop lourd pour l'e-mail ou la plateforme, réduisez-le avec [Compresser un PDF](/comprimir-pdf). Et si l'on vous a envoyé un PDF que vous devez transformer en présentation, [PDF en PowerPoint](/pdf-a-powerpoint) place chaque page sur une diapositive.",
          ],
        },
        {
          h2: 'Sans envoyer votre présentation',
          body: [
            "La conversion se fait dans votre navigateur : votre présentation n'est envoyée à aucun serveur. C'est idéal pour des propositions, des rapports ou des travaux que vous ne voulez pas encore partager, et cela fonctionne aussi bien sur téléphone, sur tablette ou sur l'ordinateur du travail où vous ne pouvez pas installer de logiciels.",
          ],
        },
      ],
      steps: [
        { name: 'Ouvrez PowerPoint en PDF', text: 'Allez sur docusmart.online/fr/powerpoint-en-pdf et choisissez le .pptx.' },
        { name: 'Convertissez', text: 'Appuyez sur le bouton de conversion et patientez quelques secondes.' },
        { name: 'Vérifiez les pages', text: 'Parcourez les pages pour voir si tout est à sa place.' },
        { name: 'Téléchargez', text: 'Téléchargez le PDF ou envoyez-le vers Drive ou Dropbox.' },
      ],
      faq: [
        ['Faut-il avoir PowerPoint ?', "Non. DocuSmart fait la conversion dans votre navigateur, sur téléphone ou sur ordinateur."],
        ['Les notes du présentateur apparaissent-elles ?', 'Non. Le PDF contient seulement les diapositives, une par page.'],
        ['Est-ce que ça marche avec Google Slides ou Keynote ?', 'Oui, si vous exportez d\'abord les présentations en .pptx (dans Google Slides : Fichier › Télécharger › Microsoft PowerPoint).'],
      ],
    },
    'abrir-un-csv-en-excel': {
      slug: 'ouvrir-un-csv-dans-excel',
      title: 'Comment passer un CSV en Excel sans abîmer les données | DocuSmart',
      description:
        "Convertissez un CSV en Excel (.xlsx) avec chaque donnée dans sa colonne, sans perdre les accents ni les zéros initiaux des codes postaux. Gratuit, sans envoi.",
      h1: 'Comment passer un CSV en Excel',
      lead: "Vous ouvrez un CSV d'un double-clic et tout tient dans une seule colonne, les accents deviennent des symboles bizarres et les codes postaux perdent leur zéro initial. CSV en Excel évite tout cela.",
      sections: [
        {
          h2: "Qu'est-ce qu'un CSV et pourquoi il s'affiche mal",
          body: [
            "Un CSV est un tableau enregistré sous forme de texte : chaque rangée est une ligne et les colonnes sont séparées par des virgules, des points-virgules ou des tabulations. Les banques, les plateformes de vente, les formulaires et presque tous les systèmes l'exportent. Le problème, c'est qu'Excel devine le séparateur et l'encodage selon la configuration de l'appareil, et il se trompe souvent.",
          ],
        },
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [CSV en Excel](/csv-a-excel) et choisissez le fichier .csv. Le séparateur (virgule, point-virgule ou tabulation) est détecté automatiquement, tout comme l'encodage, si bien que les accents et les cédilles s'affichent correctement.",
            "Appuyez sur le bouton pour convertir. Vous verrez un aperçu de la feuille, comme sur l'image, et un résumé du nombre de lignes et de nombres trouvés.",
            'Téléchargez le **.xlsx** et ouvrez-le dans Excel, Google Sheets ou LibreOffice : chaque donnée est dans sa colonne.',
          ],
        },
        {
          h2: 'Codes postaux, téléphones et références',
          body: [
            "Les données commençant par des zéros sont conservées en texte : le code **00125** reste 00125 et ne devient pas 125, et un code postal ou un numéro de téléphone commençant par 0 n'est pas transformé ni affiché en notation scientifique. Les quantités et les prix, eux, restent des nombres, pour que vous puissiez les additionner.",
            { tip: "L'aperçu est approximatif. En ouvrant le fichier dans Excel, vérifiez que les colonnes sont bien celles attendues, surtout si le CSV venait d'un système peu courant." },
          ],
        },
        {
          h2: "À l'inverse : d'Excel à CSV",
          body: [
            "Si une plateforme vous demande d'importer les données en CSV, [Excel en CSV](/excel-a-csv) fait l'inverse. Il utilise le point-virgule, pour qu'Excel en français le rouvre en colonnes d'un double-clic, et si le classeur a plusieurs feuilles, vous obtenez un CSV par feuille, réunis dans un ZIP.",
            "Et si vos données sont dans un PDF (un relevé, un rapport), [PDF en Excel](/pdf-a-excel) en extrait directement les tableaux.",
          ],
        },
        {
          h2: 'Vos données restent sur votre appareil',
          body: [
            "La conversion se fait dans votre navigateur : listes de clients, ventes ou paies ne sont envoyées à aucun serveur. C'est la façon la plus sûre d'ouvrir un fichier contenant les données personnelles d'autres personnes.",
          ],
        },
      ],
      steps: [
        { name: 'Ouvrez CSV en Excel', text: 'Allez sur docusmart.online/fr/csv-en-excel et choisissez le fichier .csv.' },
        { name: 'Convertissez', text: 'Le séparateur et les accents sont détectés automatiquement.' },
        { name: "Vérifiez l'aperçu", text: 'Contrôlez les lignes et les colonnes.' },
        { name: 'Téléchargez le .xlsx', text: 'Ouvrez-le dans Excel avec chaque donnée dans sa colonne.' },
      ],
      faq: [
        ["Pourquoi Excel affiche-t-il tout dans une seule colonne ?", "Parce que le CSV utilise un séparateur différent de celui qu'attend votre Excel (virgule ou point-virgule). Une fois converti en .xlsx, cela n'a plus d'importance."],
        ['Et les accents qui apparaissent comme Ã© ?', "C'est un problème d'encodage. DocuSmart le détecte (UTF-8 ou Windows-1252) et les accents s'affichent correctement."],
        ['Y a-t-il une limite de lignes ?', "La limite est celle d'Excel : un peu plus d'un million de lignes par feuille."],
      ],
    },
    'contar-las-palabras-de-un-texto': {
      slug: 'compter-les-mots-d-un-texte',
      title: "Comment compter les mots et caractères d'un texte, gratuit | DocuSmart",
      description:
        "Comptez mots, caractères avec et sans espaces, phrases et paragraphes, et voyez le temps et le niveau de lecture de votre texte. Gratuit, instantané et sans envoi.",
      h1: "Comment compter les mots d'un texte",
      lead: "Une dissertation avec un minimum de mots, un résumé avec un maximum de caractères ou une publication qui ne doit pas dépasser la limite : le Compteur de mots et de caractères vous donne les chiffres pendant que vous écrivez.",
      sections: [
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [Compteur de mots et de caractères](/contador-de-palabras) et saisissez ou collez votre texte dans la zone. Vous pouvez aussi appuyer sur **Ouvrir un fichier** pour charger un .txt.",
            "Les chiffres se mettent à jour pendant la saisie, comme sur l'image : **Mots**, **Caractères**, **Caractères sans espaces**, **Phrases**, **Paragraphes**, **Lignes**, **Temps de lecture** et **Temps à voix haute**.",
          ],
        },
        {
          h2: "Il compte comme l'université ou la revue",
          body: [
            "Un lien, une adresse e-mail ou un mot avec trait d'union (comme « socio-économique ») comptent pour un seul mot, et les abréviations comme « Dr. » ne coupent pas la phrase. Le chiffre correspond ainsi à celui des traitements de texte.",
            "Le **Temps à voix haute** sert à préparer un exposé ou un discours : il vous indique combien de temps il vous faudra pour le lire à un rythme normal.",
          ],
        },
        {
          h2: 'Niveau de lecture et limites de caractères',
          body: [
            "Dans **Niveau de lecture**, vous verrez une barre avec un score : plus il est élevé, plus le texte est facile à lire, comme sur l'image. Pour un texte en français, la formule de Kandel et Moles est utilisée (dans l'exemple en espagnol de l'image, celle de Fernández Huerta) ; l'outil fonctionne aussi en anglais et dans d'autres langues, selon la langue du texte. Si le résultat est difficile, essayez des phrases plus courtes et des mots plus courants.",
            "Dans **Limites de caractères**, vous voyez d'un coup d'œil si le texte tient dans X (Twitter), un SMS ou une légende Instagram, et combien de caractères sont en trop si vous dépassez.",
            'Dans **Mots les plus répétés**, vous voyez ceux que vous utilisez le plus, ce qui aide à ne pas répéter le même mot à chaque ligne.',
          ],
        },
        {
          h2: 'Textes dans un PDF ou en deux versions',
          body: [
            "Si le texte se trouve dans un PDF, extrayez-le d'abord avec [PDF en texte](/pdf-a-texto) et collez-le dans le compteur. Et pour voir ce qui a changé entre deux versions d'un même texte, [Comparer des textes](/comparar-textos) marque ce qui a été ajouté et ce qui a été supprimé.",
            { tip: "Ce que vous écrivez n'est pas enregistré : si vous fermez l'onglet, le texte est effacé. Copiez votre travail avant de partir." },
          ],
        },
        {
          h2: "Votre texte n'est pas envoyé",
          body: [
            "Tout est compté dans votre navigateur : vos textes ne sont envoyés à aucun serveur. Vous pouvez coller un devoir pas encore rendu ou un document confidentiel en toute tranquillité.",
          ],
        },
      ],
      steps: [
        { name: 'Ouvrez le Compteur de mots', text: 'Allez sur docusmart.online/fr/compteur-de-mots.' },
        { name: 'Collez votre texte', text: 'Saisissez-le, collez-le ou ouvrez un fichier .txt.' },
        { name: 'Regardez les chiffres', text: 'Mots, caractères, phrases et temps de lecture instantanément.' },
        { name: 'Vérifiez le niveau', text: 'Contrôlez le niveau de lecture et les limites de caractères.' },
      ],
      faq: [
        ['Les espaces comptent-ils comme des caractères ?', 'Les deux chiffres sont affichés : Caractères (espaces compris) et Caractères sans espaces.'],
        ['Combien de mots contient une page ?', "Cela dépend de la police et de l'interligne, mais une page en double interligne contient environ 250 à 300 mots."],
        ["Est-ce que ça marche dans d'autres langues ?", "Oui. Il compte les textes en anglais, en portugais, en espagnol et dans d'autres langues, et le niveau de lecture utilise la formule de la langue du texte."],
      ],
    },
    'crear-una-contrasena-segura': {
      slug: 'creer-un-mot-de-passe-securise',
      title: 'Comment créer un mot de passe sécurisé et facile à retenir, gratuit | DocuSmart',
      description:
        "Générez des mots de passe aléatoires ou des phrases faciles à retenir, choisissez la longueur et voyez leur robustesse. Créés dans votre navigateur, jamais envoyés.",
      h1: 'Comment créer un mot de passe sécurisé',
      lead: "Un mot de passe court ou déjà utilisé sur un autre site se devine en quelques secondes. Avec le Générateur de mots de passe sécurisés, vous en créez un nouveau, long et aléatoire, pour chaque compte.",
      sections: [
        {
          h2: "Ce qui rend un mot de passe sûr",
          body: [
            "Le plus important, c'est la **longueur** et qu'il soit **aléatoire** : un mot de passe de 16 caractères mélangés est infiniment plus long à deviner qu'un de 8, et un mot du dictionnaire suivi d'un nombre (« France2026 ») se découvre presque instantanément. La deuxième règle est de ne pas le réutiliser : si un site subit une fuite, tous les comptes avec le même mot de passe sont exposés.",
          ],
        },
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [Générateur de mots de passe sécurisés](/generador-de-contrasenas). Un mot de passe créé au hasard s'affiche déjà, avec sa **Robustesse** sur une barre de couleur.",
            "Réglez la **Longueur** avec le curseur (de 6 à 128 caractères) et choisissez ce qu'il doit contenir : **Minuscules**, **Majuscules**, **Chiffres** et **Symboles**. Cochez **Éviter les caractères qui se confondent** si vous devez le recopier à la main, comme sur l'image : le I, le l, le 1, le O et le 0 n'apparaîtront pas.",
            "Appuyez sur **Copier** et collez-le sur le site. S'il ne vous plaît pas, **En générer un autre** en crée un nouveau instantanément.",
            { tip: "Si un site n'accepte pas certains symboles, saisissez-les dans **Exclure des caractères** et ils n'apparaîtront pas." },
          ],
        },
        {
          h2: 'Une phrase facile à retenir',
          body: [
            "Pour le mot de passe que vous devez taper de mémoire (celui de l'ordinateur, celui du gestionnaire de mots de passe), choisissez **Phrase facile à retenir**. Elle est composée de mots tirés au hasard dans une liste de plus de mille, en espagnol ou en anglais, séparés par un tiret, un point, un tiret bas, une espace ou une virgule. Vous pouvez mettre une majuscule initiale et ajouter un chiffre.",
            "Quatre ou cinq mots au hasard sont plus sûrs qu'un mot de passe court plein de symboles, et bien plus faciles à retenir.",
          ],
        },
        {
          h2: 'Où le conserver',
          body: [
            "Utilisez un mot de passe différent pour chaque site et conservez-le dans un gestionnaire de mots de passe (celui de votre navigateur ou un autre comme Bitwarden). Pour protéger un document, [Protéger un PDF par mot de passe](/proteger-pdf) lui ajoute un mot de passe que vous pouvez créer ici.",
            "Les mots de passe sont générés dans votre navigateur avec son générateur cryptographique : ils ne sont ni enregistrés ni envoyés à un serveur, pas même à DocuSmart.",
          ],
        },
      ],
      steps: [
        { name: 'Ouvrez le générateur', text: 'Allez sur docusmart.online/fr/generateur-mot-de-passe.' },
        { name: 'Choisissez la longueur et les caractères', text: '16 caractères minimum, avec majuscules, chiffres et symboles.' },
        { name: 'Vérifiez la robustesse', text: 'La barre doit indiquer forte ou très forte.' },
        { name: 'Copiez-le et conservez-le', text: 'Collez-le sur le site et enregistrez-le dans votre gestionnaire de mots de passe.' },
      ],
      faq: [
        ['DocuSmart peut-il voir le mot de passe que je crée ?', "Non. Il est créé dans votre navigateur et n'est ni enregistré ni envoyé où que ce soit."],
        ['Quelle longueur doit-il avoir ?', "Au moins 16 caractères pour les comptes importants comme la messagerie ou la banque. Pour une phrase, quatre ou cinq mots."],
        ['Vaut-il mieux une phrase ou un mot de passe aléatoire ?', 'Les deux sont sûrs s\'ils sont longs. La phrase est plus facile à retenir ; le mot de passe aléatoire convient mieux à un gestionnaire.'],
      ],
    },
  },
  alts: {
    'sacar-el-audio-de-un-video': [
      "Vidéo en MP3 avec la vidéo vacaciones.mp4 chargée, son lecteur, les options de format MP3, M4A, WAV et OGG, la qualité Normale ou Haute et le bouton Extraire l'audio.",
      "Audio prêt : lecteur du MP3 extrait, nom du fichier et boutons Télécharger, Partager, Google Drive et Dropbox.",
    ],
    'comprimir-un-video-para-whatsapp': [
      "Compresser une vidéo avec la vidéo vacaciones.mp4 chargée et l'option Taille maximale sur WhatsApp (64 Mo), à côté de Par qualité, Discord (20 Mo), E-mail (25 Mo) et Autre, et le bouton Compresser la vidéo.",
      "Vidéo compressée prête : poids avant et après avec le pourcentage économisé, un lecteur pour la vérifier, le nom vacaciones-comprimido.mp4 et le bouton Télécharger.",
    ],
    'recortar-un-video-o-un-audio': [
      "Couper un audio ou une vidéo avec la vidéo chargée, Début à 0:02 et Fin à 0:06, les boutons Définir le début ici et Définir la fin ici, la durée de l'extrait (0:04) et le bouton Couper.",
    ],
    'quitar-el-fondo-de-una-foto': [
      "Supprimer l'arrière-plan : la photo d'une tasse bleue sur une table, avant avec le mur et la table en fond, et après seule, sur fond transparent.",
    ],
    'pasar-un-audio-a-texto': [
      "Transcription d'un message vocal en espagnol, avec la langue détectée, le texte modifiable et les boutons Copier, .txt, Word (.docx), .srt et .vtt.",
    ],
    'convertir-un-powerpoint-a-pdf': [
      "PowerPoint en PDF : à gauche la présentation .pptx et à droite le PDF de 3 pages avec la couverture « Informe trimestral », le nom du fichier et le bouton Télécharger.",
    ],
    'abrir-un-csv-en-excel': [
      "CSV en Excel : le fichier inventario.csv converti en une feuille avec les colonnes Código, Producto, Cantidad, Precio et Proveedor, les codes avec leurs zéros initiaux et l'avis de 7 lignes dans 1 feuille.",
    ],
    'contar-las-palabras-de-un-texto': [
      "Compteur de mots avec un texte en espagnol sur l'eau : 101 mots, 548 caractères, 446 sans espaces, 7 phrases, 3 paragraphes, 5 lignes et les temps de lecture et à voix haute.",
      "Niveau de lecture du texte : 89 sur 100, facile, avec une barre verte et la formule de Fernández Huerta utilisée pour l'espagnol.",
    ],
    'crear-una-contrasena-segura': [
      "Générateur de mots de passe avec un mot de passe de 20 caractères, robustesse très forte, les boutons Copier et En générer un autre, et les options minuscules, majuscules, chiffres, symboles et éviter les caractères qui se confondent.",
    ],
  },
}
