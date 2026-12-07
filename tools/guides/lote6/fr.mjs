// Guías del lote 6 (W-101) en francés: textos y textos alternativos de sus capturas.
export default {
  guides: {
    'quitar-la-contrasena-de-un-pdf': {
      slug: 'supprimer-le-mot-de-passe-d-un-pdf',
      title: "Comment supprimer le mot de passe d'un PDF, gratuit et sans l'envoyer | DocuSmart",
      description:
        "Supprimez le mot de passe d'un PDF dont vous connaissez le code, ou les restrictions qui empêchent d'imprimer ou de copier. Gratuit, sans inscription et sans envoyer le fichier sur internet.",
      h1: "Comment supprimer le mot de passe d'un PDF",
      lead: "Les relevés, les factures et les attestations arrivent souvent protégés par un mot de passe. Si le PDF vous appartient et que vous connaissez déjà le mot de passe, vous le supprimez ici une fois pour toutes et vous n'avez plus à le saisir à chaque ouverture.",
      sections: [
        {
          h2: 'À quoi ça sert',
          body: [
            "Saisir le mot de passe chaque fois que vous ouvrez un document finit par lasser, et certains logiciels ne le demandent même pas : ils n'ouvrent tout simplement pas le fichier. Il existe aussi des PDF qui s'ouvrent sans problème mais empêchent d'imprimer ou de copier le texte. Déverrouiller un PDF vous donne une copie qui s'ouvre, s'imprime et se copie comme n'importe quel autre PDF.",
          ],
        },
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [Déverrouiller un PDF](/desbloquear-pdf) et touchez pour choisir un PDF, ou glissez-le sur la page. DocuSmart vérifie aussitôt quelle protection il a.",
            "S'il demande un mot de passe pour s'ouvrir, saisissez-le dans **Mot de passe du PDF** (l'icône en forme d'œil vous montre ce que vous tapez) et appuyez sur **Déverrouiller le PDF**. Vous verrez **Voici votre PDF déverrouillé**, avec l'original et la copie côte à côte, comme sur l'image.",
            "Vérifiez la copie, changez le nom si vous le souhaitez et appuyez sur **Télécharger**, ou envoyez-la avec **Partager**, **Google Drive** ou **Dropbox**. Par défaut, elle porte le nom de l'original, suivi de « -deverrouille ».",
          ],
        },
        {
          h2: 'Mot de passe ou restrictions',
          body: [
            "Quand vous choisissez le fichier, DocuSmart vous indique lequel de ces cas est le vôtre :",
            { ul: [
              "**Mot de passe d'ouverture** : sans lui, le PDF ne peut pas être lu. Vous devez le connaître : DocuSmart ne le devine pas et ne le contourne pas.",
              "**Restrictions seulement** : le PDF s'ouvre sans mot de passe, mais empêche d'imprimer ou de copier. DocuSmart vous prévient et il suffit d'appuyer sur **Déverrouiller le PDF**, sans rien saisir.",
              "**Aucune protection** : il vous indique qu'il n'y a pas besoin de le déverrouiller.",
            ] },
            'Dans les deux premiers cas, la copie est sans mot de passe et sans restrictions.',
            { tip: "Si le message « Le mot de passe est incorrect. » apparaît, vérifiez les majuscules et minuscules et qu'il n'y a pas d'espaces en trop, puis réessayez. Si vous ne vous en souvenez pas, cherchez-le dans l'e-mail ou le message avec lequel le PDF vous est parvenu." },
          ],
        },
        {
          h2: "Quand vaut-il mieux l'enlever",
          body: [
            "Enlevez-le des documents que vous gardez sur votre appareil et que vous ouvrez souvent, ou avant d'utiliser un autre outil : si, en convertissant, en extrayant ou en passant l'OCR sur un PDF, vous obtenez « Ce PDF a un mot de passe », déverrouillez-le d'abord ici.",
            "Si vous comptez transférer le document par e-mail ou par messagerie, réfléchissez-y à deux fois : sans mot de passe, n'importe qui le recevant peut l'ouvrir. Vous pouvez lui en mettre un nouveau avec [Protéger un PDF par mot de passe](/proteger-pdf). N'utilisez cet outil qu'avec des documents qui vous appartiennent ou que vous avez le droit de modifier.",
          ],
        },
        {
          h2: 'Votre PDF et votre mot de passe ne quittent pas votre appareil',
          body: [
            "Le déverrouillage se fait dans votre navigateur : ni le PDF ni le mot de passe ne sont envoyés à un serveur.",
          ],
        },
      ],
      steps: [
        { name: 'Choisissez le PDF', text: 'Allez sur docusmart.online/fr/deverrouiller-pdf et choisissez le PDF protégé.' },
        { name: 'Saisissez le mot de passe', text: "Seulement si le PDF en demande un pour s'ouvrir." },
        { name: 'Déverrouillez', text: 'Appuyez sur Déverrouiller le PDF.' },
        { name: 'Téléchargez', text: 'Vérifiez la copie sans mot de passe et téléchargez-la.' },
      ],
      faq: [
        ['Puis-je ouvrir un PDF si je ne connais pas le mot de passe ?', "Non. Pour supprimer le mot de passe d'ouverture, vous devez le connaître. Ce qui peut s'enlever sans mot de passe, ce sont les restrictions d'impression et de copie."],
        ['Le PDF original est-il modifié ?', "Non. Vous téléchargez une copie sans mot de passe ; l'original reste tel quel."],
        ['Le mot de passe est-il envoyé quelque part ?', 'Non. Tout se passe dans votre navigateur : ni le PDF ni le mot de passe ne quittent votre appareil.'],
      ],
    },
    'hacer-una-foto-tamano-documento': {
      slug: 'faire-une-photo-d-identite',
      title: "Comment faire une photo d'identité ou de passeport, sur fond blanc | DocuSmart",
      description:
        "Faites votre photo pour un passeport, un visa, une carte d'identité ou un badge : 3,5 × 4,5 cm, 2 × 2 po ou une autre taille, sur fond blanc, avec une planche 10 × 15 cm à imprimer. Gratuit et sans l'envoyer.",
      h1: "Comment faire une photo d'identité",
      lead: "Pour un passeport, un visa, une carte d'identité ou un badge professionnel, on vous demande une photo d'une taille précise, presque toujours sur fond blanc. Ici, vous la faites à partir d'une photo prise au téléphone et elle est prête à envoyer ou à imprimer.",
      sections: [
        {
          h2: 'À quoi ça sert',
          body: [
            "Aller chez un photographe prend du temps, et beaucoup de démarches en ligne demandent d'envoyer la photo sous forme de fichier. Avec Photo d'identité, vous recadrez votre photo aux proportions exactes, vous changez le fond et vous obtenez un JPG qui s'imprime à la bonne taille, seul ou en plusieurs exemplaires sur une planche.",
          ],
        },
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [Photo d'identité](/foto-tamano-documento) et touchez pour choisir une image : une photo de face, avec une bonne lumière et le visage bien dégagé. Une photo prise au téléphone convient.",
            "Dans **Taille**, choisissez celle qu'on vous demande et cadrez le visage : la tête centrée, avec les épaules et un peu d'espace au-dessus. Faites glisser le cadre ou appuyez sur **Cadrer automatiquement** pour que l'IA le place, comme sur l'image. En dessous, vous voyez comment elle sera imprimée, par exemple « 35 × 45 mm (413 × 531 px à 300 ppp) ».",
            "Choisissez l'**Arrière-plan** et le **Résultat**, puis appuyez sur **Créer la photo**. Vous verrez **Voici votre photo d'identité** : vérifiez-la et appuyez sur **Télécharger**.",
            { tip: "Si le cadrage automatique ne trouve pas de personne, il vous prévient : ajustez le cadre à la main. **Réinitialiser** le remet à sa position de départ." },
          ],
        },
        {
          h2: 'Quelle taille choisir',
          body: [
            { ul: [
              '**3,5 × 4,5 cm** : la plus utilisée pour les passeports et les visas.',
              '**5 × 5 cm (2 × 2 po)** : celle que demande le visa américain.',
              "**3 × 4 cm** : de nombreuses cartes et badges.",
              '**4 × 5 cm** et **2,5 × 3 cm** : d’autres tailles courantes.',
              '**Autre taille** : saisissez la **Largeur (mm)** et la **Hauteur (mm)**, entre 10 et 150 mm.',
            ] },
            "Chaque organisme a ses règles : certains imposent une taille, un fond ou une expression précis. Vérifiez-les avant de créer la photo.",
          ],
        },
        {
          h2: 'Le fond et la planche à imprimer',
          body: [
            { ul: [
              "**Blanc** : l'IA sépare la personne du fond et met un fond blanc.",
              "**Couleur** : la même chose, avec la **Couleur de l'arrière-plan** de votre choix, par exemple bleu clair.",
              "**Original** : garde le fond de votre photo, s'il correspond déjà à ce qu'on vous demande.",
            ] },
            "Avec **Blanc**, **Couleur** ou **Cadrer automatiquement**, la première fois, le modèle d'IA (environ 86 Mo) est téléchargé depuis docusmart.online et reste enregistré dans votre navigateur pour les fois suivantes. Avec **Original**, rien n'est téléchargé.",
            "Dans **Résultat**, **Photo seule** vous donne une seule photo, idéale pour l'envoyer dans un formulaire. **Planche 10 × 15 cm** place toutes les copies qui tiennent sur du papier photo de ce format, avec un trait léger pour découper : avec la taille 3,5 × 4,5 cm, vous en obtenez 8. Les deux sont enregistrées en JPG à 300 ppp, avec la résolution inscrite dans le fichier, pour s'imprimer à la taille exacte.",
            { tip: "Au moment d'imprimer la planche, choisissez la taille réelle (100 %) et non « ajuster à la page », sinon les photos sortiront plus petites ou plus grandes." },
          ],
        },
        {
          h2: 'Votre photo ne quitte pas votre appareil',
          body: [
            "Tout, y compris l'IA qui change le fond, se fait dans votre navigateur : la photo n'est envoyée à aucun serveur. En plus, les données cachées de la photo (EXIF), comme la position GPS, sont supprimées.",
          ],
        },
      ],
      steps: [
        { name: 'Choisissez la photo', text: 'Allez sur docusmart.online/fr/photo-identite et choisissez une photo de face.' },
        { name: 'Choisissez la taille', text: '3,5 × 4,5 cm, 5 × 5 cm, 3 × 4 cm ou une autre, et cadrez le visage.' },
        { name: 'Choisissez le fond', text: "Blanc, de couleur ou d'origine, et si vous voulez la photo seule ou la planche 10 × 15 cm." },
        { name: 'Créez la photo', text: 'Appuyez sur Créer la photo et téléchargez-la.' },
      ],
      faq: [
        ['Quelle taille me faut-il ?', "Cela dépend du document et du pays. 3,5 × 4,5 cm est la plus utilisée pour les passeports et les visas ; le visa américain demande 5 × 5 cm (2 × 2 po). Vérifiez toujours les exigences de l'organisme."],
        ['Combien de photos tiennent sur la planche 10 × 15 cm ?', "Toutes celles qui tiennent selon la taille : avec 3,5 × 4,5 cm, il y en a 8. L'outil vous indique combien de copies vous obtiendrez avant de la créer."],
        ['Pourquoi est-ce plus long la première fois ?', "Parce que le modèle d'IA qui change le fond est téléchargé. Ensuite, il reste enregistré dans votre navigateur. Si vous choisissez le fond Original, rien n'est téléchargé."],
      ],
    },
    'resumir-un-pdf': {
      slug: 'resumer-un-pdf',
      title: 'Comment résumer un PDF : idées principales et mots-clés, gratuit | DocuSmart',
      description:
        "Résumez un PDF, un Word ou un texte en quelques secondes : choisissez la longueur, voyez les mots-clés et téléchargez le résumé en .txt ou en Word. Gratuit et sans envoyer le document.",
      h1: 'Comment résumer un PDF',
      lead: "Un rapport de 30 pages, un article pour un cours, un long compte rendu : avec Résumer un PDF, vous faites ressortir les phrases qui concentrent les idées principales et vous décidez ce qui mérite d'être lu en entier.",
      sections: [
        {
          h2: 'À quoi ça sert',
          body: [
            "On n'a pas toujours le temps de lire un document en entier pour savoir de quoi il parle. Un résumé vous donne l'idée générale en deux minutes, vous aide à réviser avant un examen ou à choisir quelles parties d'un rapport lire attentivement.",
          ],
        },
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [Résumer un PDF](/resumir-pdf) et touchez pour choisir un PDF, un Word (.docx) ou un .txt, ou glissez-le sur la page. Si vous avez copié le texte, collez-le dans **Ou collez le texte**.",
            "Choisissez la **Longueur du résumé** et appuyez sur **Résumer**. En quelques secondes, le **Résumé** apparaît, avec le nombre de mots du document, combien il en reste et le temps de lecture en minutes, comme sur l'image.",
            "Au-dessus du résumé, vous verrez les **Mots-clés**. Choisissez le **Format**, **Puces** ou **Paragraphes**, et appuyez sur **Copier** ou téléchargez-le en **.txt** ou en **Word (.docx)**.",
          ],
        },
        {
          h2: 'Quelle longueur choisir',
          body: [
            { ul: [
              "**Court** : de 3 à 7 phrases, pour savoir de quoi il s'agit.",
              '**Moyen** : de 5 à 15 phrases, le point de départ.',
              '**Long** : de 8 à 30 phrases, pour réviser plus en détail.',
            ] },
            "Le nombre exact dépend de la taille du document. Si vous changez la longueur après avoir résumé, le résumé se met à jour instantanément, sans appuyer de nouveau sur **Résumer**.",
          ],
        },
        {
          h2: 'Comment le résumé est construit',
          body: [
            "C'est un résumé extractif : DocuSmart choisit les phrases les plus représentatives du document lui-même, sans inventer de texte. Il les affiche dans l'ordre où elles apparaissent dans l'original et laisse de côté celles qui répètent presque la même chose. Dans un PDF, il écarte aussi les en-têtes, les pieds de page et les numéros de page qui se répètent sur chaque feuille.",
            "Il lui faut au moins 20 mots ; en dessous, il vous prévient qu'il n'y a pas assez de texte à résumer.",
            { tip: "Utilisez-le pour vous repérer, pas pour signer ou décider : dans un contrat ou une facture, lisez en entier les passages avec des dates, des montants et des conditions." },
          ],
        },
        {
          h2: 'Si le PDF est numérisé',
          body: [
            "Un PDF numérisé ne contient pas de texte, seulement des images des pages. DocuSmart le détecte et vous propose **Reconnaître et résumer** : il lit le texte par OCR dans votre navigateur et le résume dans la même étape. Si vous voulez aussi le texte complet, utilisez [OCR : reconnaître le texte](/ocr-pdf), et si le PDF contient déjà du texte, [PDF en texte](/pdf-a-texto).",
          ],
        },
        {
          h2: 'Votre document ne quitte pas votre appareil',
          body: [
            "Le résumé se fait dans votre navigateur : le document n'est envoyé à aucun serveur et n'est pas conservé. C'est important pour ce qu'on résume souvent, comme des rapports internes, des contrats ou des notes de cours.",
          ],
        },
      ],
      steps: [
        { name: 'Choisissez le document', text: 'Allez sur docusmart.online/fr/resumer-pdf et choisissez un PDF, un Word ou un .txt, ou collez le texte.' },
        { name: 'Choisissez la longueur', text: 'Court, Moyen ou Long.' },
        { name: 'Résumez', text: 'Appuyez sur Résumer et lisez les idées principales et les mots-clés.' },
        { name: 'Gardez-le', text: 'Copiez-le ou téléchargez-le en .txt ou en Word.' },
      ],
      faq: [
        ['Invente-t-il du texte ?', "Non. C'est un résumé extractif : chaque phrase du résumé figure dans le document original."],
        ['Fonctionne-t-il avec des PDF numérisés ?', 'Oui. Appuyez sur Reconnaître et résumer : il lit le texte par OCR dans votre navigateur et le résume dans la même étape.'],
        ['Quels fichiers accepte-t-il ?', 'PDF, Word (.docx) et .txt. Vous pouvez aussi coller le texte directement.'],
      ],
    },
    'poner-marca-de-agua-a-una-foto': {
      slug: 'ajouter-un-filigrane-a-une-photo',
      title: 'Comment ajouter un filigrane à une photo : texte ou logo, gratuit | DocuSmart',
      description:
        "Mettez votre nom ou votre logo sur vos photos : dans un coin, au centre, en diagonale ou en mosaïque, avec la taille et l'opacité de votre choix, sur plusieurs à la fois. Sans les envoyer.",
      h1: 'Comment ajouter un filigrane à une photo',
      lead: "Les photos de vos produits, d'un logement que vous louez ou de votre travail circulent sur les réseaux sociaux et les messageries. Avec un filigrane, elles portent votre nom ou votre logo, et ici vous l'ajoutez à toutes d'un coup.",
      sections: [
        {
          h2: 'À quoi ça sert',
          body: [
            "Un filigrane montre clairement à qui appartient la photo et empêche plus facilement quelqu'un d'autre de se l'approprier. Il sert aussi à marquer la copie d'un document que vous envoyez, par exemple avec « Uniquement pour dossier de location », pour qu'elle ne soit pas utilisée à autre chose.",
          ],
        },
        {
          h2: 'Pas à pas',
          body: [
            'Ouvrez [Filigrane sur images](/marca-de-agua-imagen) et touchez pour choisir une ou plusieurs images : JPG, PNG, WebP, HEIC, GIF ou BMP.',
            "Dans **Marque**, choisissez **Texte** et saisissez-le dans **Texte du filigrane**, avec sa **Couleur** ; ou choisissez **Logo** et appuyez sur **Choisir le logo**. Réglez la **Position**, la **Taille** et l'**Opacité** en regardant l'aperçu, comme sur l'image.",
            "Appuyez sur **Appliquer le filigrane** (avec plusieurs photos, le bouton indique combien il y en a). Comparez l'avant et l'après, et téléchargez chaque image avec son bouton ou toutes ensemble dans un ZIP.",
          ],
        },
        {
          h2: 'Où le placer',
          body: [
            { ul: [
              "**Un coin ou un bord** : en haut, au milieu ou en bas, à gauche ou à droite. Il est placé par défaut **En bas à droite** ; il gêne peu, mais il est facile à rogner.",
              "**En diagonale** : un seul grand filigrane, incliné au centre de la photo.",
              "**En mosaïque (répété)** : le filigrane se répète en biais sur toute la photo. C'est le plus difficile à enlever, c'est pourquoi on l'utilise sur les photos de produits, de logements et les copies de documents.",
            ] },
            "La **Taille** va de 5 % à 90 % de la largeur de la photo, et l'**Opacité** de 10 % à 100 % : avec moins d'opacité, le filigrane paraît plus transparent.",
            { tip: "Le texte a une ombre légère de la couleur opposée, pour rester lisible sur les photos claires comme sombres. Vous pouvez saisir jusqu'à 80 caractères." },
          ],
        },
        {
          h2: 'Avec votre logo et sur plusieurs photos',
          body: [
            "Le logo peut être en PNG, WebP, JPG ou SVG ; un PNG à fond transparent donne le meilleur résultat. Avec plusieurs photos, l'aperçu montre la première et le même filigrane s'applique à toutes. Comme la taille est calculée d'après la largeur de chaque image, le filigrane a le même aspect sur les grandes et les petites photos, verticales ou horizontales.",
            "Chaque photo garde ses dimensions en pixels. Les JPG, PNG et WebP gardent leur format, les HEIC de l'iPhone sont enregistrées en JPG et les autres formats en PNG. Si vous avez besoin ensuite qu'elles pèsent moins, utilisez [Compresser une image](/comprimir-imagen). Pour marquer un document PDF, utilisez [Filigrane PDF](/marca-de-agua-pdf).",
          ],
        },
        {
          h2: 'Vos photos ne quittent pas votre appareil',
          body: [
            "Le filigrane est ajouté dans votre navigateur : ni vos photos ni votre logo ne sont envoyés à un serveur. En plus, les données cachées de la photo (EXIF), comme la position GPS, sont supprimées.",
          ],
        },
      ],
      steps: [
        { name: 'Choisissez les photos', text: 'Allez sur docusmart.online/fr/filigrane-image et choisissez une ou plusieurs images.' },
        { name: 'Créez le filigrane', text: 'Saisissez le texte ou choisissez votre logo.' },
        { name: 'Réglez-le', text: "Choisissez la position, la taille et l'opacité en regardant l'aperçu." },
        { name: 'Appliquez-le', text: 'Appuyez sur Appliquer le filigrane et téléchargez les images.' },
      ],
      faq: [
        ['Puis-je utiliser mon logo ?', 'Oui. Choisissez Logo et importez-le ; un PNG à fond transparent donne le meilleur résultat.'],
        ['Quelle position protège le mieux ?', "En mosaïque : le filigrane se répète sur toute la photo et il est beaucoup plus difficile à enlever qu'un filigrane dans un coin."],
        ['Puis-je le mettre sur plusieurs photos à la fois ?', 'Oui. Choisissez-les toutes : le même filigrane est appliqué à chacune et vous les téléchargez ensemble dans un ZIP.'],
      ],
    },
    'convertir-un-pdf-a-powerpoint': {
      slug: 'convertir-un-pdf-en-powerpoint',
      title: 'Comment convertir un PDF en PowerPoint pour le présenter, gratuit | DocuSmart',
      description:
        "Transformez un PDF en PowerPoint (.pptx) : chaque page devient une diapositive identique à l'original, prête à présenter. Gratuit et sans envoyer le fichier.",
      h1: 'Comment convertir un PDF en PowerPoint',
      lead: "On vous a envoyé un rapport ou un cours en PDF et vous devez le présenter en réunion. Ici, vous le transformez en présentation PowerPoint, avec une diapositive par page.",
      sections: [
        {
          h2: 'À quoi ça sert',
          body: [
            "Un PDF n'est pas pratique à présenter : il faut zoomer et faire défiler la page. Dans PowerPoint, vous avancez diapositive par diapositive en plein écran, et vous pouvez en plus ajouter une page de titre, des notes pour vous ou de nouvelles diapositives entre les pages.",
          ],
        },
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [PDF en PowerPoint](/pdf-a-powerpoint) et touchez pour choisir un PDF, ou glissez-le sur la page. Il apparaît dans la liste avec son nom et son poids.",
            "Appuyez sur **Convertir**. À la fin, vous verrez **Voici votre présentation PowerPoint**, avec le PDF original à côté et le fichier .pptx avec son poids, comme sur l'image.",
            'Changez le nom si vous le souhaitez et appuyez sur **Télécharger**, ou envoyez-le directement avec **Partager**, **Google Drive** ou **Dropbox**.',
          ],
        },
        {
          h2: 'À quoi ressemble la présentation',
          body: [
            { ul: [
              '**Une diapositive par page** : toutes les pages du PDF, dans le même ordre.',
              "**Identique au PDF** : chaque page est placée comme une image, donc les polices, les couleurs et la mise en page s'affichent comme dans l'original.",
              "**Taille de la diapositive** : elle reprend le format des pages du PDF, paysage ou portrait. Si les pages ont des formats différents, c'est le plus fréquent qui l'emporte et les autres sont centrées, sans être déformées.",
            ] },
            "Comme chaque page est une image, le texte ne peut pas être modifié directement. Vous pouvez en revanche ajouter par-dessus des zones de texte, des flèches ou des surlignages, et ajouter de nouvelles diapositives.",
            { tip: "Si vous devez modifier le texte, convertissez le PDF avec [PDF en Word](/pdf-a-word) et copiez-y ce que vous allez utiliser dans vos diapositives." },
          ],
        },
        {
          h2: "Où l'ouvrir",
          body: [
            "Le fichier .pptx s'ouvre dans PowerPoint, Google Slides et LibreOffice Impress. Pour faire l'inverse, d'une présentation vers un PDF, utilisez [PowerPoint en PDF](/powerpoint-a-pdf). Et si vous voulez seulement les pages en images, par exemple pour une publication, utilisez [PDF en JPG](/pdf-a-jpg).",
          ],
        },
        {
          h2: 'Votre PDF ne quitte pas votre appareil',
          body: [
            "La conversion se fait dans votre navigateur : le PDF n'est envoyé à aucun serveur. C'est important pour les rapports internes, les propositions ou les supports de cours qui ne sont pas encore publics.",
          ],
        },
      ],
      steps: [
        { name: 'Choisissez le PDF', text: 'Allez sur docusmart.online/fr/pdf-en-powerpoint et choisissez le fichier.' },
        { name: 'Convertissez', text: 'Appuyez sur Convertir.' },
        { name: 'Vérifiez', text: 'Regardez le résultat à côté du PDF original.' },
        { name: 'Téléchargez', text: 'Téléchargez le .pptx ou partagez-le.' },
      ],
      faq: [
        ['Puis-je modifier le texte dans PowerPoint ?', "Pas directement : chaque page est insérée comme une image pour être identique au PDF. Vous pouvez ajouter des zones de texte par-dessus et de nouvelles diapositives."],
        ['Quelle taille ont les diapositives ?', 'Celle des pages du PDF : en paysage si le PDF est en paysage et en portrait s’il est en portrait.'],
        ['Est-ce que ça marche dans Google Slides ?', "Oui. Le .pptx s'ouvre dans PowerPoint, Google Slides et LibreOffice Impress."],
      ],
    },
    'unir-varios-videos-en-uno': {
      slug: 'fusionner-plusieurs-videos-en-une',
      title: 'Comment fusionner plusieurs vidéos en une seule, gratuit et sans filigrane | DocuSmart',
      description:
        "Assemblez jusqu'à 20 vidéos en un seul MP4, dans l'ordre de votre choix, avec le son de chacune à sa place. Gratuit, sans filigrane et sans envoyer vos vidéos.",
      h1: 'Comment fusionner plusieurs vidéos en une',
      lead: "Les clips d'un voyage, les morceaux d'un enregistrement qui s'est coupé ou plusieurs prises d'une présentation : avec Fusionner des vidéos, vous les mettez bout à bout et vous obtenez un seul fichier.",
      sections: [
        {
          h2: 'À quoi ça sert',
          body: [
            "Envoyer dix vidéos séparées par messagerie n'est pas pratique et elles arrivent dans le désordre. Une seule vidéo s'envoie, se publie et se regarde d'une traite, dans l'ordre que vous avez choisi.",
          ],
        },
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [Fusionner des vidéos](/unir-videos) et touchez **Choisissez les vidéos** pour en sélectionner deux ou plus : MP4, MOV ou WebM. Chacune apparaît dans la liste avec son nom et son poids. Pour en ajouter d'autres, utilisez **Ajouter d'autres fichiers**.",
            "Mettez-les dans l'ordre avec les flèches haut et bas, comme sur l'image : la première de la liste est le début de la vidéo. Le X retire une vidéo de la liste.",
            "Appuyez sur **Fusionner les vidéos**. À la fin, vous verrez **Terminé**, avec un lecteur pour vérifier le résultat avant de le télécharger avec **Télécharger**.",
          ],
        },
        {
          h2: 'À quoi ressemble la vidéo',
          body: [
            { ul: [
              '**Format** : un seul fichier MP4.',
              "**Taille de l'image** : celle de la première vidéo de la liste, jusqu'à 1080 pixels de haut. Les vidéos d'un autre format s'adaptent sans être déformées, avec des bandes noires.",
              "**Son** : chaque vidéo garde le sien à sa place. Si l'une n'a pas de son, ce passage reste silencieux et le reste reste synchronisé.",
              "**Nombre** : jusqu'à 20 vidéos à la fois.",
            ] },
            "Comme la première vidéo détermine le format du résultat, mettez en premier une vidéo dans l'orientation voulue : verticale si c'est pour des stories, horizontale si c'est pour un écran ou une télévision.",
            { tip: "Les vidéos sont réencodées une par une, donc fusionner plusieurs vidéos longues peut prendre quelques minutes. Laissez l'onglet ouvert pendant que vous suivez la progression ; si vous changez d'avis, **Annuler** l'arrête." },
          ],
        },
        {
          h2: 'Avant et après la fusion',
          body: [
            "Si un clip a des secondes en trop au début ou à la fin, coupez-le d'abord avec [Couper un audio ou une vidéo](/recortar-audio-video). Et si la vidéo fusionnée est trop lourde pour WhatsApp ou l'e-mail, allégez-la ensuite avec [Compresser une vidéo](/comprimir-video).",
          ],
        },
        {
          h2: 'Vos vidéos ne quittent pas votre appareil',
          body: [
            "Les vidéos sont fusionnées dans votre navigateur : elles ne sont envoyées à aucun serveur et le résultat sort sans filigrane. Vous n'avez pas besoin de créer un compte ni d'installer un logiciel de montage.",
          ],
        },
      ],
      steps: [
        { name: 'Choisissez les vidéos', text: 'Allez sur docusmart.online/fr/fusionner-videos et choisissez deux vidéos ou plus.' },
        { name: "Mettez-les dans l'ordre", text: 'Utilisez les flèches : la première de la liste est le début.' },
        { name: 'Fusionnez-les', text: 'Appuyez sur Fusionner les vidéos et vérifiez le résultat dans le lecteur.' },
        { name: 'Téléchargez', text: 'Téléchargez le MP4 ou partagez-le.' },
      ],
      faq: [
        ['Combien de vidéos puis-je fusionner ?', "Jusqu'à 20 à la fois."],
        ['Le son se désynchronise-t-il ?', "Non. Chaque vidéo garde son son à sa place, et celles qui n'en ont pas restent silencieuses."],
        ['Puis-je fusionner des vidéos verticales et horizontales ?', 'Oui. Le résultat prend le format de la première et les autres s’adaptent sans être déformées, avec des bandes noires.'],
      ],
    },
    'convertir-un-video-en-gif': {
      slug: 'convertir-une-video-en-gif',
      title: 'Comment convertir une vidéo en GIF animé, gratuit et sans filigrane | DocuSmart',
      description:
        "Faites un GIF animé à partir d'un extrait de 30 secondes maximum d'une vidéo : choisissez le début, la fin, la largeur et la fluidité. Gratuit, sans filigrane et sans envoyer la vidéo.",
      h1: 'Comment convertir une vidéo en GIF',
      lead: "Une réaction pour la messagerie, un court tutoriel pour un e-mail ou une animation pour une présentation : avec Vidéo en GIF, vous choisissez le moment de la vidéo et vous le transformez en GIF qui tourne en boucle tout seul.",
      sections: [
        {
          h2: 'À quoi ça sert',
          body: [
            "Un GIF se lit tout seul et se répète sans fin, sans bouton de lecture, presque partout où l'on peut mettre une image : messageries, e-mails, documents ou présentations. En contrepartie, il n'a pas de son et convient aux extraits courts.",
          ],
        },
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [Vidéo en GIF](/video-a-gif) et choisissez une vidéo : MP4, MOV ou WebM. Vous verrez son nom, son poids, sa durée et ses dimensions, ainsi qu'un lecteur.",
            "Saisissez l'extrait dans **Début** et **Fin**, et choisissez la **Largeur du GIF** et la **Fluidité**, comme sur l'image. En dessous, vous verrez la **Durée de l'extrait**.",
            'Appuyez sur **Créer le GIF**. À la fin, vous verrez **Terminé** avec le GIF déjà animé ; téléchargez-le avec **Télécharger**.',
          ],
        },
        {
          h2: "Choisir l'extrait",
          body: [
            "La **Fin** est réglée par défaut sur la durée totale de la vidéo. Saisissez les temps sous la forme **1:23** (une minute et 23 secondes) ou **1:23.5** s'il vous faut une demi-seconde de plus. Si vous ne connaissez pas la seconde exacte, lisez la vidéo, mettez en pause au bon endroit et appuyez sur **Définir le début ici** ou **Définir la fin ici**.",
            "Un GIF peut durer jusqu'à 30 secondes. Si l'extrait est plus long, ses 30 premières secondes sont utilisées, et l'outil vous prévient avant de le créer.",
          ],
        },
        {
          h2: 'Largeur et fluidité',
          body: [
            { ul: [
              '**320 px** : le plus léger, pour les messageries et les e-mails.',
              '**480 px** : sélectionné par défaut.',
              '**640 px** : plus net, mais plus lourd.',
              '**10 img/s** est sélectionné par défaut ; **15 img/s** est plus fluide et plus lourd.',
            ] },
            "La hauteur se calcule toute seule, sans déformer l'image. Si la vidéo est plus étroite que la largeur choisie, le GIF garde la largeur de la vidéo : il n'est pas agrandi. Chaque image utilise jusqu'à 256 couleurs, le maximum du format GIF, donc les dégradés doux peuvent paraître un peu en escalier.",
            { tip: "Un GIF pèse beaucoup plus qu'une vidéo de même durée. Si le vôtre est lourd, raccourcissez l'extrait, passez à 320 px ou restez à 10 img/s. Si la vidéo est de travers, redressez-la d'abord avec [Pivoter une vidéo](/girar-video)." },
          ],
        },
        {
          h2: 'Votre vidéo ne quitte pas votre appareil',
          body: [
            "Le GIF est créé dans votre navigateur : la vidéo n'est envoyée à aucun serveur et le résultat sort sans filigrane. Si vous voulez un morceau de la vidéo avec le son, utilisez [Couper un audio ou une vidéo](/recortar-audio-video).",
          ],
        },
      ],
      steps: [
        { name: 'Choisissez la vidéo', text: 'Allez sur docusmart.online/fr/video-en-gif et choisissez la vidéo.' },
        { name: "Marquez l'extrait", text: 'Saisissez le début et la fin, ou marquez-les pendant la lecture.' },
        { name: 'Choisissez largeur et fluidité', text: '320, 480 ou 640 px, et 10 ou 15 images par seconde.' },
        { name: 'Créez le GIF', text: 'Appuyez sur Créer le GIF et téléchargez-le.' },
      ],
      faq: [
        ['Combien de temps peut durer le GIF ?', "Jusqu'à 30 secondes. Si vous choisissez un extrait plus long, ses 30 premières secondes sont utilisées."],
        ['Le GIF a-t-il du son ?', "Non : le format GIF n'enregistre pas le son. Pour un morceau avec le son, coupez la vidéo."],
        ['Tourne-t-il en boucle tout seul ?', 'Oui. Le GIF se répète sans fin, sans filigrane.'],
      ],
    },
    'comparar-dos-textos': {
      slug: 'comparer-deux-textes',
      title: 'Comment comparer deux textes et trouver les différences, gratuit | DocuSmart',
      description:
        "Collez deux versions d'un texte et voyez ce qui a été ajouté et supprimé, mot par mot ou ligne par ligne, ensemble ou côte à côte. Gratuit et sans envoyer vos textes.",
      h1: 'Comment comparer deux textes',
      lead: "On vous renvoie un contrat, une dissertation ou un e-mail « avec quelques modifications » sans dire lesquelles. Avec Comparer des textes, vous collez les deux versions et vous voyez chaque différence marquée à sa place.",
      sections: [
        {
          h2: 'À quoi ça sert',
          body: [
            "Lire deux versions côte à côte en cherchant ce qui a changé est long, et un chiffre ou un mot isolé passe facilement inaperçu. La comparaison les trouve tous, même une virgule ou une lettre.",
          ],
        },
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [Comparer des textes](/comparar-textos). Collez l'ancienne version dans **Texte original** et la nouvelle dans **Texte modifié**. Vous pouvez aussi utiliser **Ouvrir un fichier** de chaque côté pour charger un .txt, un Word (.docx) ou un PDF.",
            'Choisissez **Par mots** ou **Par lignes** et, si vous le souhaitez, cochez **Ignorer la casse**, **Ignorer les espaces** ou **Ignorer les accents**. Appuyez ensuite sur **Comparer les textes**.',
            "Dans **Différences**, ce qui a été supprimé apparaît barré en rouge et ce qui a été ajouté en vert, comme sur l'image. En haut, vous verrez combien de mots ont été ajoutés et supprimés, et le pourcentage de ressemblance.",
            { tip: "Si vous avez collé les textes à l'envers, **Inverser** les échange." },
          ],
        },
        {
          h2: 'Quelles options choisir',
          body: [
            { ul: [
              "**Par mots** : montre quels mots ont changé dans chaque phrase. C'est le meilleur choix pour les contrats, les devoirs et les e-mails.",
              '**Par lignes** : marque les lignes entières qui ont changé. Utile pour les listes, les données ou le code.',
              "**Ignorer la casse** et **Ignorer les espaces** : pour qu'un passage de « Paiement » à « paiement » ou un espace en trop ne comptent pas comme une différence.",
              "**Ignorer les accents** : « Élève » et « Eleve » comptent comme identiques. Le ñ espagnol est respecté, car c'est une autre lettre.",
            ] },
            "Si vous avez déjà comparé, changer une option met à jour le résultat tout seul. Et quand un mot ne change que de quelques lettres, par exemple « contrat » en « contrats », seule la lettre modifiée est marquée.",
          ],
        },
        {
          h2: 'Voir et enregistrer le résultat',
          body: [
            "Dans **Affichage**, **Ensemble** montre un seul texte avec les modifications marquées à leur place, et **Côte à côte** place les deux versions en colonnes, avec les lignes numérotées et chaque ligne modifiée en face de sa remplaçante. Si les textes n'ont aucune différence, vous verrez **Les deux textes sont identiques.**",
            "Avec **Copier les différences**, vous copiez le résultat sous forme de texte, avec ce qui a été supprimé entre [- -] et ce qui a été ajouté entre {+ +}, pour le coller dans un e-mail ou un document.",
            { tip: "Pour deux versions d'un PDF, vous avez aussi [Comparer des PDF](/comparar-pdf), qui vous indique à quelle page se trouve chaque modification. Si le PDF est numérisé, il ne contient pas de texte, et Ouvrir un fichier vous prévient pour que vous le passiez d'abord par l'OCR." },
          ],
        },
        {
          h2: 'Vos textes ne quittent pas votre appareil',
          body: [
            "La comparaison se fait dans votre navigateur : les textes ne sont envoyés à aucun serveur et ne sont pas conservés. C'est important pour ce qu'on compare le plus souvent, comme des contrats, des propositions ou des travaux pas encore rendus.",
          ],
        },
      ],
      steps: [
        { name: 'Collez les textes', text: "Allez sur docusmart.online/fr/comparer-textes et collez l'original et le texte modifié, ou ouvrez les fichiers." },
        { name: 'Choisissez les options', text: 'Par mots ou par lignes et, si vous le souhaitez, ignorer la casse, les espaces ou les accents.' },
        { name: 'Comparez', text: 'Appuyez sur Comparer les textes.' },
        { name: 'Vérifiez', text: 'Ce qui a été supprimé est barré en rouge et ce qui a été ajouté est en vert, ensemble ou côte à côte.' },
      ],
      faq: [
        ['Que signifie le pourcentage de ressemblance ?', "C'est la proportion de mots que les deux textes ont en commun. 100 % signifie identique ; plus il est bas, plus il y a de modifications."],
        ['Puis-je comparer des fichiers Word ou PDF ?', 'Oui : avec Ouvrir un fichier, vous chargez un .docx ou un PDF contenant du texte de chaque côté. Pour les PDF, vous avez aussi Comparer des PDF.'],
        ['Mes textes sont-ils envoyés à un serveur ?', 'Non. La comparaison se fait dans votre navigateur et les textes ne quittent pas votre appareil.'],
      ],
    },
  },
  alts: {
    'quitar-la-contrasena-de-un-pdf': [
      "Déverrouiller un PDF terminé : le PDF protégé et la copie sans mot de passe côte à côte, avec le message indiquant qu'il s'ouvre désormais sans mot de passe ni restriction et le bouton Télécharger.",
    ],
    'hacer-una-foto-tamano-documento': [
      "Photo d'identité avec la taille 3,5 × 4,5 cm, le cadre sur le visage, la taille d'impression de 413 × 531 px à 300 ppp, l'arrière-plan Blanc et la planche 10 × 15 cm avec 8 copies.",
    ],
    'resumir-un-pdf': [
      "Résumer un PDF avec le résumé d'un rapport : le nombre de mots avant et après, les mots-clés, le résumé en puces et les boutons Copier, .txt et Word.",
    ],
    'poner-marca-de-agua-a-una-foto': [
      "Filigrane sur images avec deux photos dans la liste, le texte © Votre nom en mosaïque, les curseurs de taille et d'opacité, l'aperçu et le bouton Appliquer aux 2 images.",
    ],
    'convertir-un-pdf-a-powerpoint': [
      "PDF en PowerPoint : à gauche le PDF original de 3 pages et à droite la présentation PPTX avec son poids, sous le titre Voici votre présentation PowerPoint, avec le nom du fichier et le bouton Télécharger.",
    ],
    'unir-varios-videos-en-uno': [
      "Fusionner des vidéos avec trois vidéos dans la liste (arrivée, plage et dîner), des flèches pour monter et descendre chacune, la zone pour ajouter d'autres fichiers et le bouton Fusionner les vidéos.",
    ],
    'convertir-un-video-en-gif': [
      "Vidéo en GIF avec une vidéo chargée, la largeur de 480 px et la fluidité de 10 img/s sélectionnées, l'extrait de 0:02 à 0:05 avec sa durée et le bouton Créer le GIF.",
    ],
    'comparar-dos-textos': [
      "Comparer des textes : deux versions d'une clause de bail et, dans Différences, trente barré en rouge et soixante en vert, avec le résumé des mots ajoutés et supprimés, le pourcentage de ressemblance et le bouton Copier les différences.",
    ],
  },
}
