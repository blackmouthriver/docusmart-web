// Guías del lote 5 (W-101) en francés: textos y textos alternativos de sus capturas.
export default {
  guides: {
    'reducir-el-peso-de-una-foto': {
      slug: 'reduire-le-poids-d-une-photo',
      title: "Comment réduire le poids d'une photo, gratuit et sans l'envoyer | DocuSmart",
      description:
        'Allégez vos photos JPG, PNG, WebP ou HEIC pour un e-mail, WhatsApp ou un formulaire limité à 200 Ko. Gratuit, par lots et sans envoi sur un serveur.',
      h1: "Comment réduire le poids d'une photo",
      lead: "Une photo de téléphone peut peser 4 ou 5 Mo : trop pour un e-mail, une page web ou le portail qui n'accepte que des fichiers de 200 Ko. Ici, vous l'allégez sans que la différence se voie.",
      sections: [
        {
          h2: 'À quoi ça sert',
          body: [
            "Les photos légères s'envoient plus vite, prennent moins de place sur le téléphone et font charger une page web plus tôt. De plus, beaucoup de démarches en ligne fixent un poids maximal pour la photo ou le document scanné, et si vous le dépassez, le site ne vous laisse pas continuer.",
          ],
        },
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [Compresser une image](/comprimir-imagen) et touchez pour choisir une ou plusieurs images : JPG, PNG, WebP, HEIC, GIF ou BMP. Vous pouvez en ajouter d'autres ensuite ; chacune apparaît dans la liste avec son poids.",
            "Choisissez le **Niveau de compression**, le **Format** et, si on vous demande un poids précis, la **Taille maximale**, comme sur l'image. Appuyez ensuite sur **Compresser** (avec plusieurs photos, le bouton indique combien il y en a).",
            "Vous verrez la photo avant et après, et de combien son poids a baissé : par exemple, « De 3,8 Mo à 420 Ko (89 % de moins) ». Téléchargez chaque image avec son bouton ou, s'il y en a plusieurs, toutes ensemble dans un ZIP.",
          ],
        },
        {
          h2: 'Quel niveau choisir',
          body: [
            { ul: [
              "**Faible** : presque aucune différence visible ; garde les dimensions d'origine de la photo.",
              '**Recommandée** : un bon équilibre ; ramène la photo à 2560 px maximum sur son plus grand côté, idéal pour l’envoyer ou la publier.',
              '**Maximale** : la plus légère ; 1600 px maximum sur le plus grand côté, pour un e-mail ou WhatsApp.',
              '**Personnalisée** : vous choisissez la **Qualité** avec un curseur, de 10 % à 100 %.',
            ] },
            "Si une photo était déjà optimisée et ne peut plus être réduite, DocuSmart vous rend l'original plutôt qu'une copie aussi lourde, voire plus.",
          ],
        },
        {
          h2: 'Quand on vous demande un poids précis',
          body: [
            "Dans **Taille maximale**, choisissez 50 Ko, 100 Ko, 200 Ko, 500 Ko ou 1 Mo, ou **Autre** pour saisir le nombre de Ko demandé. DocuSmart baisse d'abord la qualité et, si cela ne suffit pas, aussi les dimensions de l'image jusqu'à ce qu'elle rentre. Si une photo ne peut pas atteindre ce poids sans être trop abîmée, il vous indique laquelle, pour que vous essayiez une limite plus haute.",
            "Dans **Format**, **Comme l'original** garde chaque image dans son format : un PNG reste un PNG, et conserve donc son fond transparent. **JPG** est le plus accepté dans les formulaires, et **WebP** est encore plus léger et convient bien aux pages web.",
            { tip: "S'il vous faut une taille en pixels (par exemple, 1080 de large), utilisez d'abord [Redimensionner une image](/redimensionar-imagen), puis compressez-la." },
          ],
        },
        {
          h2: 'Vos photos ne quittent pas votre appareil',
          body: [
            "La compression se fait dans votre navigateur : les photos ne sont envoyées à aucun serveur. En plus, la compression supprime les données cachées de la photo (EXIF), comme la position GPS, que vous n'avez pas besoin d'envoyer à qui que ce soit.",
          ],
        },
      ],
      steps: [
        { name: 'Choisissez les photos', text: 'Allez sur docusmart.online/fr/compresser-image et choisissez une ou plusieurs images.' },
        { name: 'Choisissez le niveau', text: "Faible, Recommandée, Maximale ou Personnalisée et, si on vous le demande, une taille maximale." },
        { name: 'Compressez', text: "Appuyez sur Compresser et comparez l'avant et l'après." },
        { name: 'Téléchargez', text: 'Téléchargez chaque image ou toutes ensemble dans un ZIP.' },
      ],
      faq: [
        ['De combien le poids baisse-t-il ?', 'Cela dépend de la photo. Avec le niveau Recommandée, une photo de téléphone perd en général entre 60 % et 90 % de son poids.'],
        ['La différence se voit-elle ?', "Avec les niveaux Faible et Recommandée, presque pas à l'œil nu. Le niveau Maximale réduit aussi les dimensions, à 1600 px sur le plus grand côté."],
        ['Puis-je compresser plusieurs photos à la fois ?', 'Oui. Choisissez-les toutes : elles sont compressées avec les mêmes options et vous les téléchargez ensemble dans un ZIP.'],
      ],
    },
    'recortar-una-foto': {
      slug: 'rogner-une-photo',
      title: 'Comment rogner une photo en carré, en 16:9 ou librement, gratuit | DocuSmart',
      description:
        'Rognez une photo en 1:1 pour votre profil, en 16:9 pour une couverture ou librement, en déplaçant le cadre. Gratuit, sans perte de qualité ni envoi.',
      h1: 'Comment rogner une photo',
      lead: "Enlever ce qui dépasse sur les bords, rendre une photo carrée pour votre profil ou l'adapter au format d'une couverture : avec Rogner une image, vous choisissez le cadre et ne gardez que cette partie.",
      sections: [
        {
          h2: 'À quoi ça sert',
          body: [
            "Une photo est rarement parfaitement cadrée : il reste un bout de table, un doigt dans le coin ou trop de ciel. Et beaucoup de plateformes demandent une forme précise, comme la photo de profil carrée ou la couverture allongée. Rogner vous permet de choisir exactement la partie visible, et la photo devient au passage plus légère, puisqu'elle a moins de pixels.",
          ],
        },
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [Rogner une image](/recortar-imagen) et touchez pour choisir une image. Vous verrez son nom et ses dimensions en pixels, et un cadre par-dessus la photo.",
            "Choisissez des **Proportions** ou laissez **Libre**, puis ajustez le cadre en faisant glisser ses bords, ses coins ou le cadre entier, comme sur l'image. En dessous, vous voyez la taille du résultat en pixels. En cas d'erreur, **Réinitialiser** recentre le cadre.",
            "Appuyez sur **Rogner une image**. Comparez la photo avant et après, puis téléchargez-la.",
          ],
        },
        {
          h2: 'Quelles proportions utiliser',
          body: [
            { ul: [
              '**1:1** (carré) : photos de profil sur WhatsApp, Instagram et la plupart des réseaux sociaux.',
              "**16:9** : couvertures, miniatures de vidéo et écrans larges. **9:16**, c'est la même chose à la verticale, pour les stories.",
              '**4:3** et **3:4** : celles des photos imprimées et de beaucoup d’appareils photo.',
              '**Libre** : le cadre prend la forme que vous voulez, pour ne retirer qu’un seul bord.',
            ] },
            "Avec des proportions fixes, quand vous déplacez un bord, l'autre s'ajuste tout seul pour que la forme ne change pas. Vous n'avez donc rien à calculer : il suffit de déplacer le cadre jusqu'à ce que l'essentiel soit dedans, par exemple votre visage au centre de la photo de profil.",
            { tip: "S'il vous faut ensuite une taille exacte, comme 1080 × 1080 px, rognez d'abord en 1:1, puis utilisez [Redimensionner une image](/redimensionar-imagen)." },
          ],
        },
        {
          h2: 'Sans perte de qualité',
          body: [
            "Rogner ne fait qu'enlever la partie hors du cadre : ce que vous gardez conserve sa résolution, sans être recompressé plus que nécessaire. Si le fichier reste lourd, vous pouvez ensuite réduire son poids avec [Compresser une image](/comprimir-imagen).",
          ],
        },
        {
          h2: 'Votre photo ne quitte pas votre appareil',
          body: [
            "Tout se fait dans votre navigateur : la photo n'est envoyée à aucun serveur. Les données cachées de la photo (EXIF), comme la position GPS, sont aussi supprimées.",
          ],
        },
      ],
      steps: [
        { name: 'Choisissez la photo', text: "Allez sur docusmart.online/fr/rogner-image et choisissez l'image." },
        { name: 'Choisissez les proportions', text: 'Libre, 1:1, 16:9 ou autre.' },
        { name: 'Ajustez le cadre', text: 'Faites glisser les bords, les coins ou le cadre entier.' },
        { name: 'Rognez', text: 'Appuyez sur Rogner une image et téléchargez le résultat.' },
      ],
      faq: [
        ['Quelles proportions pour une photo de profil ?', '1:1, le carré. Pour les couvertures et les vidéos, 16:9 ; pour les stories, 9:16.'],
        ['Perd-on en qualité en rognant ?', "Non : seule la partie hors du cadre est retirée, et le reste garde sa résolution."],
        ['Puis-je rogner plusieurs photos à la fois ?', 'Non : on rogne une photo à la fois, car chacune a besoin de son propre cadre.'],
      ],
    },
    'convertir-un-word-a-pdf': {
      slug: 'convertir-un-word-en-pdf',
      title: 'Comment convertir un Word en PDF gratuit, sans Office ni compte | DocuSmart',
      description:
        'Transformez un Word (.docx) en PDF avec ses titres, tableaux, images et numéros de page, depuis votre téléphone ou ordinateur. Gratuit et sans envoi.',
      h1: 'Comment convertir un Word en PDF',
      lead: "Un PDF s'affiche de la même façon sur tous les appareils et personne ne le modifie par erreur. C'est pour cela qu'on le demande pour les CV, les devoirs et les démarches. Ici, vous convertissez votre Word sans avoir Office installé.",
      sections: [
        {
          h2: 'À quoi ça sert',
          body: [
            "Un document Word peut s'afficher différemment selon le logiciel, la version ou les polices de l'appareil qui l'ouvre : les tableaux se décalent, les sauts de page changent. Un PDF reste figé. Convertissez-le avant d'envoyer un CV, de rendre un devoir ou de déposer un document sur un portail.",
          ],
        },
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [Word en PDF](/word-a-pdf) et touchez pour sélectionner un document Word (.docx), ou faites-le glisser sur la page. Il apparaît dans la liste avec son nom et son poids.",
            "Appuyez sur **Convertir**. En quelques secondes, vous verrez **Voici votre PDF**, avec l'aperçu du résultat à côté du document d'origine, comme sur l'image.",
            'Vérifiez les pages, changez le nom si vous le souhaitez et appuyez sur **Télécharger**, ou envoyez-le directement avec **Partager**, **Google Drive** ou **Dropbox**.',
          ],
        },
        {
          h2: 'Ce qui est conservé',
          body: [
            { ul: [
              "**Page** : le format, les marges, l'en-tête et le pied de page avec le numéro de page.",
              "**Texte** : les titres, les couleurs, le surlignage, les retraits et l'interligne.",
              '**Listes et tableaux** : les puces et la numérotation, et les tableaux avec leurs largeurs, leurs cellules fusionnées et leurs fonds.',
              '**Images** : à leur taille.',
            ] },
            "Le texte utilise des polices libres aux mêmes dimensions que Calibri et Times New Roman : les lignes et les pages se coupent donc presque au même endroit. Les graphiques, les SmartArt et les images qui flottent autour du texte peuvent être différents : vérifiez ces pages dans l'aperçu.",
            { tip: "Cela ne fonctionne qu'avec le .docx (Word 2007 et versions suivantes). Si votre fichier est un ancien .doc, ouvrez-le dans Word et enregistrez-le en .docx." },
          ],
        },
        {
          h2: "Et dans l'autre sens",
          body: [
            "Si vous avez un PDF et devez le modifier dans Word, utilisez [PDF en Word](/pdf-a-word). Et si le PDF obtenu est trop lourd pour un e-mail ou un portail, réduisez son poids avec [Compresser un PDF](/comprimir-pdf).",
          ],
        },
        {
          h2: 'Votre document ne quitte pas votre appareil',
          body: [
            "La conversion se fait dans votre navigateur : le document n'est envoyé à aucun serveur. C'est important pour ce qu'on convertit presque toujours en PDF, comme des contrats, des CV ou des devoirs pas encore rendus.",
          ],
        },
      ],
      steps: [
        { name: 'Choisissez le Word', text: 'Allez sur docusmart.online/fr/word-en-pdf et choisissez le document .docx.' },
        { name: 'Convertissez', text: 'Appuyez sur Convertir.' },
        { name: 'Vérifiez', text: "Regardez l'aperçu du PDF à côté de l'original." },
        { name: 'Téléchargez', text: 'Téléchargez le PDF ou partagez-le.' },
      ],
      faq: [
        ['Le résultat est-il identique à Word ?', "Très proche : il conserve les marges, les en-têtes, les tableaux, les listes et les images. Les graphiques, les SmartArt et les images flottantes peuvent être différents."],
        ['Est-ce que ça marche avec les fichiers .doc ?', 'Non : seulement le .docx. Ouvrez le .doc dans Word et enregistrez-le en .docx.'],
        ['Faut-il avoir Office ?', "Non. C'est DocuSmart qui fait la conversion dans votre navigateur, sur votre téléphone ou votre ordinateur."],
      ],
    },
    'convertir-un-excel-a-pdf': {
      slug: 'convertir-un-excel-en-pdf',
      title: 'Comment convertir un Excel en PDF, chaque feuille en tableau | DocuSmart',
      description:
        "Transformez un classeur Excel (.xlsx) en PDF : chaque feuille devient un tableau avec son en-tête sur chaque page. Gratuit, sans rien installer et sans envoi.",
      h1: 'Comment convertir un Excel en PDF',
      lead: "Pour envoyer un devis, un inventaire ou un rapport que personne ne doit modifier, rien de mieux qu'un PDF. Ici, vous convertissez votre classeur Excel et chaque feuille devient un tableau facile à lire et à imprimer.",
      sections: [
        {
          h2: 'À quoi ça sert',
          body: [
            "Une feuille de calcul peut être modifiée par mégarde, et quand on l'ouvre dans un autre logiciel, les colonnes ne tiennent parfois pas ou l'impression est coupée. En PDF, les chiffres restent figés et s'affichent de la même façon sur tous les appareils, idéal pour envoyer un devis, une liste de prix ou un rapport.",
          ],
        },
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [Excel en PDF](/excel-a-pdf) et touchez pour sélectionner un classeur Excel (.xlsx), ou faites-le glisser sur la page.",
            "Appuyez sur **Convertir**. En quelques secondes, vous verrez **Voici votre PDF**, avec l'aperçu à côté du fichier d'origine, comme sur l'image.",
            'Vérifiez les pages, changez le nom si vous le souhaitez et appuyez sur **Télécharger**, ou envoyez-le directement avec **Partager**, **Google Drive** ou **Dropbox**.',
          ],
        },
        {
          h2: 'Ce que devient chaque feuille',
          body: [
            { ul: [
              '**Un tableau par feuille** : chaque feuille du classeur devient un tableau dans le PDF.',
              "**En-tête sur chaque page** : si le tableau occupe plusieurs pages, la ligne des titres est répétée en haut, pour que vous n'ayez pas à revenir en arrière pour savoir à quoi correspond chaque colonne.",
              '**Feuilles larges** : au-delà de 6 colonnes, le PDF passe en format paysage, et au-delà de 10, en police plus petite, pour que tout tienne.',
              '**Chiffres** : les valeurs sont enregistrées (les résultats des formules), avec les nombres alignés à droite.',
            ] },
            "Les couleurs, les bordures et les graphiques d'Excel ne sont pas inclus : le PDF présente les données dans un tableau épuré.",
            { tip: "Si une feuille a énormément de colonnes, copiez d'abord dans une autre feuille uniquement celles que vous devez montrer. Le PDF sera beaucoup plus lisible." },
          ],
        },
        {
          h2: "Autres conversions d'Excel",
          body: [
            "Si vous avez le tableau dans un PDF et en avez besoin dans Excel pour faire des sommes ou filtrer, utilisez [PDF en Excel](/pdf-a-excel). Et si un logiciel ou une plateforme vous demande les données en CSV, utilisez [Excel en CSV](/excel-a-csv).",
          ],
        },
        {
          h2: 'Vos données ne quittent pas votre appareil',
          body: [
            "La conversion se fait dans votre navigateur : le classeur n'est envoyé à aucun serveur. C'est important vu ce que contient souvent une feuille de calcul, comme des prix, des salaires ou des données de clients.",
          ],
        },
      ],
      steps: [
        { name: "Choisissez l'Excel", text: 'Allez sur docusmart.online/fr/excel-en-pdf et choisissez le classeur .xlsx.' },
        { name: 'Convertissez', text: 'Appuyez sur Convertir.' },
        { name: 'Vérifiez', text: "Regardez le rendu de chaque feuille dans l'aperçu." },
        { name: 'Téléchargez', text: 'Téléchargez le PDF ou partagez-le.' },
      ],
      faq: [
        ['Et si la feuille est très large ?', 'Au-delà de 6 colonnes, le PDF passe en format paysage, et au-delà de 10, en police plus petite.'],
        ['Les formules sont-elles conservées ?', "Leurs résultats, oui. Les couleurs, les bordures et les graphiques ne sont pas inclus."],
        ['Est-ce que ça marche avec les anciens fichiers .xls ?', 'Non : seulement le .xlsx. Ouvrez le fichier dans Excel et enregistrez-le en .xlsx.'],
      ],
    },
    'llenar-un-formulario-pdf': {
      slug: 'remplir-un-formulaire-pdf',
      title: "Comment remplir un formulaire PDF sans l'imprimer, gratuit | DocuSmart",
      description:
        "Remplissez un formulaire PDF sur téléphone ou ordinateur, enregistrez vos réponses et aplatissez-le pour l'envoyer. Gratuit, sans envoyer vos données.",
      h1: "Comment remplir un formulaire PDF sans l'imprimer",
      lead: "Demandes, inscriptions, mises à jour de vos coordonnées : beaucoup de formulaires arrivent en PDF avec des cases à remplir. Ici, vous les remplissez à l'écran, sans imprimer ni scanner, et ils sont prêts à être envoyés.",
      sections: [
        {
          h2: 'À quoi ça sert',
          body: [
            "Imprimer un formulaire, le remplir à la main et le scanner prend du temps, et l'écriture n'est pas toujours lisible. Si le PDF a des champs remplissables, vous pouvez taper directement les réponses, vérifier que rien ne manque et l'envoyer en quelques minutes.",
          ],
        },
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [Remplir un formulaire PDF](/llenar-formulario-pdf) et touchez pour sélectionner le formulaire PDF. DocuSmart trouve ses champs, vous dit combien il y en a et les signale sur la page.",
            "Tapez vos réponses dans la liste des champs, classée par page, comme sur l'image. Toucher une case de la page ouvre son champ, et inversement. Les champs obligatoires ont un astérisque, et en bas vous voyez combien de champs ont déjà une réponse.",
            "Si vous allez l'envoyer, cochez **Aplatir le formulaire** et appuyez sur **Remplir le formulaire**. Vous verrez **Voici votre formulaire** : vérifiez-le et téléchargez-le.",
            { tip: "S'il manque un champ obligatoire, DocuSmart vous indique lesquels avant que vous l'envoyiez incomplet." },
          ],
        },
        {
          h2: 'Quels champs peut-on remplir',
          body: [
            { ul: [
              "**Zones de texte** : noms, adresses, dates. Si le champ a une limite de caractères, vous voyez combien vous en avez utilisé.",
              '**Cases à cocher** : à cocher ou décocher.',
              '**Options** : vous en choisissez une parmi plusieurs ; avec **Effacer la sélection**, vous la laissez de nouveau vide.',
              "**Listes déroulantes** : **— Choisissez une option —** s'affiche tant que vous n'avez rien choisi.",
            ] },
            "Cela fonctionne avec les formulaires PDF à champs remplissables (AcroForm), qui sont la grande majorité. Si le PDF n'a pas de champs, DocuSmart vous le dit, et vous pouvez les créer vous-même avec **Créer des champs**, ou écrire par-dessus avec [Modifier un PDF](/editar-pdf).",
          ],
        },
        {
          h2: 'Aplatir, enregistrer et remplir à nouveau',
          body: [
            "**Aplatir** intègre les réponses au document de façon définitive : elles s'affichent de la même façon dans n'importe quel lecteur et ne peuvent plus être modifiées. C'est ce que nous recommandons pour l'envoyer. Si vous ne l'aplatissez pas, le formulaire reste modifiable et vous pouvez le terminer plus tard ici ou dans n'importe quel lecteur PDF.",
            "Avec **Enregistrer les réponses**, vous téléchargez un fichier avec ce que vous avez saisi, et avec **Charger des réponses**, vous le remettez dans le même formulaire. C'est pratique pour les formulaires que vous remplissez chaque mois ou chaque semestre. S'il faut aussi le signer, faites-le ensuite avec [Signer un PDF](/firmar-pdf).",
          ],
        },
        {
          h2: 'Vos données ne quittent pas votre appareil',
          body: [
            "Le formulaire et vos réponses sont traités dans votre navigateur ; rien n'est envoyé sur un serveur. C'est important, car un formulaire demande souvent votre numéro de pièce d'identité, votre adresse ou des informations sur votre santé.",
          ],
        },
      ],
      steps: [
        { name: 'Ouvrez le formulaire', text: 'Allez sur docusmart.online/fr/remplir-formulaire-pdf et choisissez le PDF.' },
        { name: 'Tapez vos réponses', text: 'Remplissez chaque champ ; les champs obligatoires ont un astérisque.' },
        { name: 'Aplatissez-le', text: "Cochez Aplatir le formulaire si vous allez l'envoyer." },
        { name: 'Enregistrez-le', text: 'Appuyez sur Remplir le formulaire et téléchargez le PDF.' },
      ],
      faq: [
        ['Que veut dire aplatir ?', "Que les réponses sont figées dans le document et ne peuvent plus être modifiées. Sans aplatir, le formulaire reste modifiable."],
        ["Que faire si le PDF n'a pas de champs ?", 'Vous pouvez les créer vous-même avec Créer des champs, ou écrire par-dessus avec Modifier un PDF.'],
        ['Puis-je continuer à le remplir plus tard ?', "Oui, si vous ne l'aplatissez pas. Vous pouvez aussi enregistrer vos réponses dans un fichier et les recharger."],
      ],
    },
    'sacar-las-imagenes-de-un-pdf': {
      slug: 'extraire-les-images-d-un-pdf',
      title: "Comment extraire les images d'un PDF en qualité d'origine | DocuSmart",
      description:
        "Extrayez les photos, logos et graphiques d'un PDF, un par un et sans perte de qualité. Choisissez ceux que vous voulez et téléchargez-les en ZIP. Gratuit.",
      h1: "Comment extraire les images d'un PDF",
      lead: "La photo d'un produit dans un catalogue, le logo d'un document, un plan dans un rapport : avec Extraire les images, vous les récupérez telles qu'elles sont dans le PDF, sans captures d'écran floues.",
      sections: [
        {
          h2: 'À quoi ça sert',
          body: [
            "Une capture d'écran perd en résolution et embarque tout ce qu'il y a autour. Extraire l'image vous donne le fichier d'origine placé dans le PDF, à sa taille réelle, prêt à servir dans une présentation, une page web ou une publication. Et si le PDF contient beaucoup de photos, vous les récupérez toutes d'un coup au lieu de les capturer une par une.",
          ],
        },
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [Extraire les images d'un PDF](/extraer-imagenes-pdf) et touchez pour sélectionner un PDF. Vous verrez un aperçu de ses pages.",
            "Appuyez sur **Rechercher les images**. Toutes les photos et tous les graphiques qu'il contient apparaissent, chacun avec la page d'où il vient, ses dimensions, son format et son poids, comme sur l'image.",
            'Touchez celles que vous voulez pour les choisir, ou utilisez **Tout sélectionner**. Téléchargez-les une par une avec leur bouton, ou toutes celles choisies ensemble dans un ZIP.',
          ],
        },
        {
          h2: 'Qualité et éléments décoratifs',
          body: [
            { ul: [
              "**Photos JPEG** : elles sortent identiques aux originales, copiées telles quelles.",
              '**Les autres** : elles sont enregistrées en PNG, qui ne perd pas en qualité.',
              "**Petites images** : l'option qui ignore les icônes, les puces et les décorations de moins de 40 px est cochée par défaut, pour qu'elles ne remplissent pas la liste. Décochez-la si vous cherchez justement une icône.",
            ] },
            "Si une image utilise un format peu courant que le navigateur ne peut pas convertir (JPEG 2000, fax ou JBIG2), DocuSmart vous indique combien il y en a. Au-dessus des résultats, il vous dit aussi combien d'images seront enregistrées dans le ZIP.",
            { tip: "Rien n'apparaît ? Si le PDF est un document scanné, chaque page est une seule grande image : dans ce cas, utilisez [PDF en JPG](/pdf-a-jpg)." },
          ],
        },
        {
          h2: 'Seulement les photos ou la page entière ?',
          body: [
            "Extraire les images ne récupère que ce qu'il y a dedans, sans le texte. Si vous voulez la page complète en image, avec sa mise en page, utilisez [PDF en JPG](/pdf-a-jpg). Et si les photos extraites sont lourdes, réduisez leur poids avec [Compresser une image](/comprimir-imagen).",
          ],
        },
        {
          h2: 'Votre PDF ne quitte pas votre appareil',
          body: [
            "Tout se fait dans votre navigateur : le PDF n'est envoyé à aucun serveur. Respectez le droit d'auteur : utilisez les images de vos propres documents ou de ceux que vous avez le droit d'utiliser.",
          ],
        },
      ],
      steps: [
        { name: 'Choisissez le PDF', text: 'Allez sur docusmart.online/fr/extraire-images-pdf et choisissez le fichier.' },
        { name: 'Recherchez les images', text: 'Appuyez sur Rechercher les images.' },
        { name: 'Choisissez celles que vous voulez', text: 'Touchez-les ou utilisez Tout sélectionner.' },
        { name: 'Téléchargez-les', text: 'Une par une ou toutes ensemble dans un ZIP.' },
      ],
      faq: [
        ['Les images perdent-elles en qualité ?', 'Non. Les photos JPEG sortent identiques aux originales et les autres sont enregistrées en PNG, qui ne perd pas en qualité.'],
        ["Pourquoi rien n'apparaît dans un PDF scanné ?", "Parce que chaque page scannée est une seule image. Dans ce cas, utilisez PDF en JPG."],
        ['Quelle différence avec PDF en JPG ?', "PDF en JPG transforme chaque page entière en image ; Extraire les images ne récupère que les photos et les graphiques qu'elle contient."],
      ],
    },
    'leer-un-codigo-qr': {
      slug: 'lire-un-code-qr',
      title: "Comment lire un code QR avec la caméra ou depuis une photo | DocuSmart",
      description:
        "Lisez un code QR avec la caméra ou depuis une photo, une capture ou un PDF. Vous voyez où il mène avant de l'ouvrir. Gratuit et sans application.",
      h1: 'Comment lire un code QR',
      lead: "Un QR sur une affiche, sur une table de restaurant ou dans une capture qu'on vous a envoyée par message : ici, vous le lisez depuis le navigateur, sans installer d'application, et vous voyez ce qu'il contient avant d'ouvrir quoi que ce soit.",
      sections: [
        {
          h2: 'À quoi ça sert',
          body: [
            "Tous les téléphones ne lisent pas les QR avec la caméra, et un ordinateur presque jamais. De plus, le code n'est souvent pas devant vous mais dans une photo, une capture d'écran ou un PDF. Avec Lire un code QR, vous le lisez dans tous ces cas.",
          ],
        },
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [Lire un code QR](/leer-codigo-qr). Avec **Caméra**, appuyez sur **Ouvrir la caméra** et visez le code ; la première fois, le navigateur vous demande l'autorisation de l'utiliser. Avec **Depuis une image**, appuyez sur **Choisir une image ou un PDF** et choisissez la photo, la capture ou le document.",
            "Le code est lu automatiquement. Vous verrez de quel type de donnée il s'agit (**URL**, **Texte**, **Wi-Fi**, **Contact**, **E-mail**, **Téléphone** et autres) et son contenu, comme sur l'image.",
            "Utilisez le bouton correspondant : **Ouvrir le lien**, **Copier**, **Copier le mot de passe** d'un réseau Wi-Fi ou **Enregistrer le contact (.vcf)**. Pour en lire un autre, appuyez sur **Lire un autre QR**.",
            { tip: "Vous pouvez aussi coller une capture contenant un QR (Ctrl+V) sans l'enregistrer d'abord comme fichier." },
          ],
        },
        {
          h2: "Avant d'ouvrir un lien",
          body: [
            "Un QR peut mener à n'importe quelle page, c'est pourquoi DocuSmart ne l'ouvre jamais tout seul. Il vous montre d'abord **Ce lien mène à :** avec le nom du site, pour que vous vérifiiez que c'est bien celui que vous attendez, et il vous prévient si le lien n'est pas chiffré (http) ou si le domaine utilise des lettres d'autres alphabets qui peuvent imiter un autre site.",
            { ul: [
              'Méfiez-vous des QR collés par-dessus d’autres dans les lieux publics.',
              "Ne saisissez ni mot de passe ni données de paiement sur une page atteinte par un QR si vous n'êtes pas sûr que c'est la bonne.",
            ] },
          ],
        },
        {
          h2: 'Wi-Fi, contacts et QR protégés',
          body: [
            "Avec un QR **Wi-Fi**, vous voyez le nom du réseau et pouvez copier le mot de passe ; le navigateur ne peut pas se connecter à votre place, vous le collez donc dans les réglages Wi-Fi. Si le code a été créé avec DocuSmart et a un mot de passe, il vous le demande pour afficher le contenu. Pour créer vos propres codes, utilisez [Créer et lire des codes QR](/crear-codigo-qr).",
          ],
        },
        {
          h2: "L'image ne quitte pas votre appareil",
          body: [
            "Le code est lu dans votre navigateur : ni l'image de la caméra ni vos photos ne sont envoyées à un serveur. Les QR que vous lisez restent dans l'historique, qui n'est enregistré que dans ce navigateur.",
          ],
        },
      ],
      steps: [
        { name: 'Ouvrez le lecteur', text: 'Allez sur docusmart.online/fr/lire-code-qr.' },
        { name: 'Choisissez la source', text: "Caméra pour viser le code, ou Depuis une image pour une photo, une capture ou un PDF." },
        { name: 'Vérifiez le contenu', text: "Regardez le type de donnée et, s'il s'agit d'un lien, vers quel site il mène." },
        { name: 'Utilisez-le', text: 'Ouvrez le lien, copiez le texte ou enregistrez le contact.' },
      ],
      faq: [
        ['Faut-il installer une application ?', "Non. Cela fonctionne dans le navigateur du téléphone ou de l'ordinateur."],
        ['Puis-je lire un QR qui se trouve dans une photo ou un PDF ?', 'Oui. Choisissez Depuis une image et sélectionnez la photo, la capture ou le PDF, ou collez la capture avec Ctrl+V.'],
        ["Est-ce sans risque d'ouvrir le lien d'un QR ?", "Avant de l'ouvrir, nous vous montrons vers quel site il mène. Méfiez-vous de ceux qui vous demandent des données ou un paiement."],
      ],
    },
    'abrir-un-archivo-rar-o-zip': {
      slug: 'ouvrir-un-fichier-rar-ou-zip',
      title: 'Comment ouvrir un fichier RAR, ZIP ou 7Z sans rien installer | DocuSmart',
      description:
        'Décompressez des RAR, ZIP, 7Z, TAR ou GZ dans le navigateur, même avec mot de passe. Choisissez quoi extraire et téléchargez-le. Gratuit, sans installation.',
      h1: 'Comment ouvrir un fichier RAR ou ZIP',
      lead: "On vous a envoyé un RAR ou un ZIP, et votre téléphone ou l'ordinateur du bureau ne l'ouvre pas. Ici, vous le décompressez dans le navigateur, voyez ce qu'il contient et n'en sortez que ce dont vous avez besoin.",
      sections: [
        {
          h2: 'À quoi ça sert',
          body: [
            "Les fichiers compressés regroupent beaucoup de documents en un seul, mais pour s'en servir, il faut les ouvrir. Sur un téléphone ou sur un ordinateur où vous ne pouvez pas installer de logiciel, c'est souvent un problème, surtout avec le RAR et le 7Z.",
          ],
        },
        {
          h2: 'Pas à pas',
          body: [
            "Ouvrez [Décompresser des RAR, ZIP et 7Z](/descomprimir-archivos) et touchez pour ouvrir une archive : ZIP, RAR, 7Z, TAR, GZ, ISO, CAB et autres. Si elle est divisée en plusieurs parties (.001, .002…), choisissez-les toutes en même temps.",
            "Vous verrez la liste des fichiers qu'elle contient, avec leur poids, comme sur l'image. Ils sont tous sélectionnés : décochez ceux que vous ne voulez pas, ou utilisez **Tous** et **Aucun**.",
            "Appuyez sur **Extraire les fichiers** (ou **Extraire les 3 choisis**, si vous ne les voulez pas tous). Téléchargez chaque fichier avec son bouton ou tous ensemble dans un ZIP, avec leurs dossiers. Les PDF, les images et les fichiers texte peuvent être prévisualisés avant avec l'icône en forme d'œil.",
          ],
        },
        {
          h2: 'S’il a un mot de passe',
          body: [
            "Si le fichier est protégé, DocuSmart vous prévient avec **Ce fichier a un mot de passe** et vous demande le **Mot de passe** avant de l'extraire. Pour les 7Z qui masquent aussi le nom des fichiers, il vous le demande d'abord pour pouvoir afficher la liste.",
            { tip: "Si le mot de passe n'est pas correct, il vous le dit et vous pouvez le saisir de nouveau. Attention aux majuscules et aux minuscules : elles comptent." },
          ],
        },
        {
          h2: 'Quels formats il ouvre',
          body: [
            { ul: [
              '**ZIP** : le plus courant ; Windows et les téléphones savent aussi l’ouvrir.',
              '**RAR** (y compris RAR5) et **7Z** : ceux qui demandent d’habitude WinRAR ou 7-Zip.',
              '**TAR**, **GZ**, **BZ2**, **XZ** et **TAR.GZ** : fréquents dans les téléchargements de logiciels et les sauvegardes.',
            ] },
            "Le moteur est 7-Zip, le même que dans l'application de bureau. Si le fichier est très gros, sachez que tout est traité dans la mémoire du navigateur. Pour faire l'inverse et regrouper des fichiers dans un ZIP, utilisez [Compresser des fichiers (ZIP et 7Z)](/comprimir-archivos).",
          ],
        },
        {
          h2: 'Vos fichiers ne quittent pas votre appareil',
          body: [
            "Tout est décompressé dans votre navigateur : le fichier n'est envoyé à aucun serveur. Ne l'ouvrez que si vous savez d'où il vient : une archive peut contenir des programmes, et l'ouvrir ici n'y change rien.",
          ],
        },
      ],
      steps: [
        { name: 'Choisissez le fichier', text: 'Allez sur docusmart.online/fr/decompresser-fichiers et choisissez le RAR, le ZIP ou le 7Z.' },
        { name: 'Saisissez le mot de passe', text: "Seulement si le fichier en a un." },
        { name: 'Choisissez quoi extraire', text: 'Laissez cochés les fichiers que vous voulez.' },
        { name: 'Extrayez', text: 'Appuyez sur Extraire les fichiers et téléchargez-les.' },
      ],
      faq: [
        ['Quels formats puis-je ouvrir ?', 'RAR (y compris RAR5), ZIP, 7Z, TAR, GZ, BZ2, XZ et TAR.GZ, entre autres.'],
        ['Est-ce que ça marche avec les fichiers protégés par mot de passe ?', 'Oui, si vous connaissez le mot de passe.'],
        ['Puis-je créer un RAR ?', "Non : le format RAR est propriétaire. Pour en créer un nouveau, utilisez le ZIP ou le 7Z dans Compresser des fichiers."],
      ],
    },
  },
  alts: {
    'reducir-el-peso-de-una-foto': [
      "Compresser une image avec deux photos dans la liste, le niveau Recommandée, le format Comme l'original, une taille maximale de 200 Ko sélectionnée et le bouton Compresser 2 images.",
    ],
    'recortar-una-foto': [
      "Rogner une image avec les proportions 1:1 sélectionnées, le cadre carré sur la photo d'un document, le résultat de 1200 × 1200 px, le bouton Réinitialiser et le bouton Rogner une image.",
    ],
    'convertir-un-word-a-pdf': [
      "Word en PDF : le rapport d'avancement avant et après, avec son titre, ses puces, un tableau à en-tête bleu et le numéro de page en pied de page, converti en un PDF d'une page.",
    ],
    'convertir-un-excel-a-pdf': [
      "Excel en PDF : un devis avec les colonnes Produit, Quantité, Prix unitaire et Total, converti en tableau dans un PDF d'une page, avec les nombres alignés à droite.",
    ],
    'llenar-un-formulario-pdf': [
      "Remplir un formulaire PDF : la page avec les champs signalés et, à côté, le nom, le numéro de pièce d'identité et la ville déjà remplis, l'avis indiquant que l'e-mail manque, l'option Aplatir et le bouton Remplir le formulaire.",
    ],
    'sacar-las-imagenes-de-un-pdf': [
      "Extraire les images avec la photo trouvée en page 1, 1200×1600 en JPG, sélectionnée pour le téléchargement.",
    ],
    'leer-un-codigo-qr': [
      "Lire un QR depuis une image : le code lu est une URL, https://docusmart.online, avec l'avis Ce lien mène à : docusmart.online et les boutons Ouvrir le lien et Copier.",
    ],
    'abrir-un-archivo-rar-o-zip': [
      "Décompresser des RAR, ZIP et 7Z avec documentos.zip ouvert : 5 sur 5 fichiers sélectionnés, dont un dossier de photos et deux PDF, les boutons Tous et Aucun, et le bouton Extraire les fichiers.",
    ],
  },
}
