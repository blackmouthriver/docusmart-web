// Guías del lote 4 (W-101) en portugués de Brasil: textos y textos alternativos de sus capturas.
export default {
  guides: {
    'sacar-el-audio-de-un-video': {
      slug: 'extrair-o-audio-de-um-video',
      title: 'Como extrair o áudio de um vídeo e salvar em MP3, grátis | DocuSmart',
      description:
        'Extraia a música ou a voz de um vídeo MP4, MOV ou WebM e salve em MP3, M4A, WAV ou OGG. Grátis, sem instalar nada e sem enviar o vídeo a nenhum servidor.',
      h1: 'Como extrair o áudio de um vídeo em MP3',
      lead: 'Uma música de um vídeo, a gravação de uma aula ou uma mensagem de voz que ficou em vídeo: com o Vídeo para MP3 você fica só com o som, no formato de que precisar.',
      sections: [
        {
          h2: 'Para que serve',
          body: [
            'Um arquivo de áudio pesa muito menos que o vídeo e pode ser ouvido com a tela apagada. Serve para guardar a gravação de uma aula ou de uma reunião, passar para o seu player uma música que você só tem em vídeo ou mandar pelo WhatsApp o que foi dito sem enviar um arquivo enorme.',
          ],
        },
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [Vídeo para MP3: extrair o áudio](/video-a-mp3) e escolha o vídeo: MP4, MOV, WebM e outros formatos comuns. Você verá o nome, o peso, a duração e o tamanho em pixels, e pode reproduzi-lo para conferir se é o certo.',
            'Escolha o **Formato** e a **Qualidade**, como na imagem, e toque em **Extrair áudio**. Uma barra mostra o andamento; os vídeos longos demoram um pouco mais.',
            'Ao terminar, aparece **Pronto** com um player para ouvir o áudio antes de salvar. Mude o nome se quiser e toque em **Baixar**, **Compartilhar**, **Google Drive** ou **Dropbox**.',
          ],
        },
        {
          h2: 'Qual formato escolher',
          body: [
            { ul: [
              '**MP3**: o mais compatível; abre em qualquer celular, computador, carro ou caixa de som.',
              '**M4A**: o dos iPhones e Macs; soa um pouco melhor que o MP3 com o mesmo peso.',
              '**WAV**: não é comprimido. Pesa muito mais, mas não perde qualidade; use-o se for editar o áudio em outro programa.',
              '**OGG**: aberto e leve, para a web e alguns players.',
            ] },
            'Em MP3, M4A e OGG, você pode escolher a qualidade **Normal** (mais leve, suficiente para voz) ou **Alta** (para música).',
            { tip: 'Se você tem vários vídeos, escolha todos de uma vez: eles são processados um após o outro com as mesmas opções e, no fim, você baixa tudo junto em um ZIP.' },
          ],
        },
        {
          h2: 'Se você só precisa de uma parte ou do texto',
          body: [
            'Para ficar com um pedaço (uma música dentro de um vídeo longo, uma resposta em uma entrevista), primeiro corte o vídeo com o [Cortar áudio ou vídeo](/recortar-audio-video) e depois extraia o áudio. E se o que você quer é o que foi dito por escrito, o [Áudio para texto (transcrição)](/audio-a-texto) transcreve direto do vídeo.',
          ],
        },
        {
          h2: 'Seu vídeo não sai do seu aparelho',
          body: [
            'Tudo é feito no seu navegador: o vídeo não é enviado a nenhum servidor, então não há limite de arquivos por dia nem espera em fila. Respeite os direitos autorais: extraia o áudio só de vídeos seus ou que você tenha permissão para usar.',
          ],
        },
      ],
      steps: [
        { name: 'Abra o Vídeo para MP3', text: 'Acesse docusmart.online/pt/video-para-mp3 e escolha o vídeo.' },
        { name: 'Escolha formato e qualidade', text: 'MP3 para qualquer aparelho, WAV se for editá-lo.' },
        { name: 'Extraia o áudio', text: 'Toque em Extrair áudio e ouça no player.' },
        { name: 'Baixe', text: 'Baixe ou envie para o Drive, o Dropbox ou o WhatsApp.' },
      ],
      faq: [
        ['Perde qualidade?', 'Em MP3, M4A e OGG o áudio é comprimido, mas com a qualidade Alta a diferença quase não se nota. Em WAV não se perde nada.'],
        ['Funciona com vídeos do celular?', 'Sim: MP4 e MOV, que são os que Android e iPhone gravam, funcionam direto.'],
        ['Posso extrair o áudio de um vídeo do YouTube?', 'A ferramenta trabalha com arquivos que você já tem no seu aparelho; ela não baixa vídeos da internet.'],
      ],
    },
    'comprimir-un-video-para-whatsapp': {
      slug: 'comprimir-um-video-para-whatsapp',
      title: 'Como comprimir um vídeo para WhatsApp ou e-mail, grátis | DocuSmart',
      description:
        'Reduza o peso de um vídeo para que caiba no WhatsApp (64 MB), no e-mail (25 MB) ou no Discord (20 MB), ou escolha o nível de compressão. Grátis e sem enviar o vídeo.',
      h1: 'Como comprimir um vídeo para WhatsApp',
      lead: 'Os vídeos do celular pesam muito, e o WhatsApp, o e-mail e o Discord têm um limite. O Comprimir vídeo os deixa abaixo desse limite sem que você perca o vídeo.',
      sections: [
        {
          h2: 'Por que um vídeo pesa tanto',
          body: [
            'Um minuto gravado no celular em alta resolução pode passar de 100 MB. O peso depende da duração, do tamanho da imagem (1080p, 4K) e de quanta informação cada segundo guarda. Comprimir reduz essas duas últimas coisas na medida certa para que o vídeo continue bonito na tela de um celular.',
          ],
        },
        {
          h2: 'Passo a passo: comprimir para um tamanho',
          body: [
            'Abra o [Comprimir vídeo](/comprimir-video) e escolha o vídeo. Em **Tamanho máximo**, escolha **WhatsApp (64 MB)**, **E-mail (25 MB)**, **Discord (20 MB)** ou **Outro** para digitar os MB de que você precisa, como na imagem. O DocuSmart calcula a qualidade e o tamanho da imagem conforme a duração e, se o resultado passar do limite, tenta de novo.',
            'Toque em **Comprimir vídeo**. Ao terminar, você verá quanto ele pesava e quanto pesa agora, com a porcentagem economizada, e um player para conferir como ficou antes de baixar.',
          ],
        },
        {
          h2: 'Comprimir por qualidade',
          body: [
            'Se você não tem um limite exato, deixe **Por qualidade** e escolha o nível:',
            { ul: [
              '**Leve**: quase igual ao original, mas menor.',
              '**Recomendada**: bom equilíbrio para WhatsApp, e-mail ou redes sociais.',
              '**Máxima**: o menor tamanho possível; a qualidade cai de forma visível.',
            ] },
            'Em **Tamanho máximo** você também pode reduzir a imagem para 1080p, 720p ou 480p. Um vídeo em 720p fica bom em qualquer celular e pesa muito menos que um em 4K.',
            { tip: 'Se o vídeo já estava bem comprimido e não dá para reduzir mais, o DocuSmart deixa o original em vez de entregar um pior e com o mesmo peso.' },
          ],
        },
        {
          h2: 'Se ainda pesa muito',
          body: [
            'A forma mais segura de reduzir o peso é encurtar o vídeo: com o [Cortar áudio ou vídeo](/recortar-audio-video) você fica só com a parte que importa. E se quem recebe não consegue abrir, o [Converter vídeo para MP4 ou WebM](/convertir-video) o transforma em MP4, que é reproduzido em qualquer celular, computador ou rede social.',
          ],
        },
        {
          h2: 'Sem enviar seus vídeos',
          body: [
            'A compressão é feita no seu navegador: seus vídeos não são enviados a nenhum servidor. Você pode escolher vários de uma vez, e eles são comprimidos um após o outro com as mesmas opções.',
          ],
        },
      ],
      steps: [
        { name: 'Abra o Comprimir vídeo', text: 'Acesse docusmart.online/pt/comprimir-video e escolha o vídeo.' },
        { name: 'Escolha o limite', text: 'WhatsApp (64 MB), e-mail (25 MB), Discord (20 MB) ou outro tamanho.' },
        { name: 'Comprima', text: 'Toque em Comprimir vídeo e veja quanto economizou.' },
        { name: 'Confira e baixe', text: 'Reproduza o vídeo e baixe ou compartilhe.' },
      ],
      faq: [
        ['Quanto um vídeo pode pesar no WhatsApp?', 'Como vídeo normal, até 100 MB com uma boa conexão e 64 MB com uma lenta; como documento, até 2 GB. A opção usa 64 MB para servir nos dois casos.'],
        ['O vídeo fica pior?', 'Depende de quanto é preciso reduzir. Com Leve ou Recomendada quase não se nota no celular; com Máxima, sim.'],
        ['O que faço se um vídeo muito longo não cabe em 64 MB?', 'Corte-o ou divida-o em partes com o Cortar áudio ou vídeo; quanto menor a duração, melhor a qualidade com o mesmo peso.'],
      ],
    },
    'recortar-un-video-o-un-audio': {
      slug: 'cortar-um-video-ou-um-audio',
      title: 'Como cortar um vídeo ou um áudio online, grátis | DocuSmart',
      description:
        'Fique só com a parte de que precisa de um vídeo ou áudio: marque o início e o fim enquanto o reproduz e baixe o resultado. Grátis e sem enviar o arquivo.',
      h1: 'Como cortar um vídeo ou um áudio',
      lead: 'Tirar o começo de uma gravação, pegar um pedaço de uma música ou deixar só a resposta que importa de uma entrevista: com o Cortar áudio ou vídeo você escolhe o trecho e pronto.',
      sections: [
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [Cortar áudio ou vídeo](/recortar-audio-video) e escolha o arquivo: um vídeo (MP4, MOV, WebM) ou um áudio (MP3, M4A, WAV, OGG, inclusive as mensagens de voz do WhatsApp). Você verá o nome, o peso e a duração, um player e os campos **Início** e **Fim**, com o fim já preenchido com a duração total.',
            'Digite onde começa e onde termina o trecho que você quer, como na imagem: de **0:02** a **0:06**. Abaixo você verá a **Duração do corte**.',
            'Toque em **Cortar**, reproduza o resultado para conferir e baixe.',
          ],
        },
        {
          h2: 'Marcar o ponto exato',
          body: [
            'Se você não sabe em que segundo começa a parte que interessa, reproduza o arquivo e pause bem ali: o botão **Marcar início aqui** copia esse momento para o campo Início. Faça o mesmo com **Marcar fim aqui**.',
            'Você também pode digitar o tempo: **1:23** é um minuto e 23 segundos, e **1:23,5** acrescenta meio segundo. Se o fim ficar antes do início ou passar da duração, a ferramenta avisa antes de cortar.',
            { tip: 'O corte é exato: não fica nada escondido antes do ponto inicial, como acontece com alguns programas que cortam no quadro-chave mais próximo.' },
          ],
        },
        {
          h2: 'O que fazer com o trecho cortado',
          body: [
            { ul: [
              'Se você vai mandá-lo por WhatsApp ou e-mail e ele ainda pesa muito, passe-o pelo [Comprimir vídeo](/comprimir-video).',
              'Se só interessa o som (uma música, uma frase), o [Vídeo para MP3: extrair o áudio](/video-a-mp3) o salva como áudio.',
              'Para tirar várias partes do mesmo vídeo, corte uma, baixe e mude os tempos de novo para a próxima: o arquivo original continua carregado.',
            ] },
          ],
        },
        {
          h2: 'Privado e sem marcas d’água',
          body: [
            'O corte é feito no seu navegador: o arquivo não é enviado a nenhum servidor e o resultado sai sem marca d’água nem limite de duração. Funciona no celular e no computador, e você não precisa criar uma conta nem instalar um aplicativo de edição de vídeo para algo tão simples como tirar alguns segundos.',
          ],
        },
      ],
      steps: [
        { name: 'Abra o Cortar áudio ou vídeo', text: 'Acesse docusmart.online/pt/cortar-video e escolha o arquivo.' },
        { name: 'Marque o trecho', text: 'Digite o início e o fim ou marque-os durante a reprodução.' },
        { name: 'Corte', text: 'Toque em Cortar e ouça ou veja o resultado.' },
        { name: 'Baixe', text: 'Baixe ou compartilhe.' },
      ],
      faq: [
        ['Funciona com áudios do WhatsApp?', 'Sim. As mensagens de voz do WhatsApp (OGG ou OPUS) e os áudios MP3 ou M4A são cortados do mesmo jeito que um vídeo.'],
        ['O vídeo perde qualidade?', 'O trecho cortado mantém a imagem e o som do original.'],
        ['Posso juntar vários trechos?', 'Sim, com o Juntar vídeos, na mesma seção de áudio e vídeo do app.'],
      ],
    },
    'quitar-el-fondo-de-una-foto': {
      slug: 'remover-o-fundo-de-uma-foto',
      title: 'Como remover o fundo de uma foto com IA, grátis e sem envio | DocuSmart',
      description:
        'Remova o fundo da foto de um produto, de uma pessoa ou de um pet e deixe-o transparente, branco, colorido ou desfocado. Com IA no seu navegador, grátis.',
      h1: 'Como remover o fundo de uma foto',
      lead: 'Para a foto de um produto que você vai vender, uma foto de perfil ou uma montagem: o Remover fundo separa a pessoa ou o objeto do fundo com inteligência artificial, sem enviar a imagem.',
      sections: [
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [Remover fundo de uma imagem](/quitar-fondo) e escolha a foto (JPG, PNG, WebP ou HEIC do iPhone). Funciona melhor com um assunto bem definido: uma pessoa, um produto ou um animal.',
            'Escolha o **Fundo** que quiser e toque em **Remover fundo**. Na primeira vez, o modelo de IA é baixado de docusmart.online e fica guardado no seu navegador, então as próximas fotos saem muito mais rápido.',
            'Você verá a foto antes e depois, como na imagem: a caneca fica sozinha e o fundo com a parede e a mesa desaparece. Se gostar, baixe: o resultado é salvo em PNG, o formato que mantém a transparência. Você pode escolher várias fotos de uma vez, e elas são processadas uma após a outra com o mesmo fundo.',
          ],
        },
        {
          h2: 'Qual fundo usar',
          body: [
            { ul: [
              '**Transparente**: para usar o recorte em um design, uma apresentação ou sobre outra imagem.',
              '**Branco**: o que as lojas virtuais e os catálogos pedem para as fotos de produto.',
              '**Cor**: você escolhe qualquer cor, por exemplo a da sua marca.',
              '**Desfocado**: mantém o fundo original, mas desfocado, como o modo retrato do celular.',
              '**Imagem**: você coloca a pessoa ou o objeto sobre outra foto que escolher.',
            ] },
          ],
        },
        {
          h2: 'Corrigir o que a IA não fez bem',
          body: [
            'Se ficou um pedaço do fundo ou cortou demais (uma mecha de cabelo, a ponta de um sapato), toque em **Retocar com pincel**. Com **Apagar** você tira o que sobra e com **Recuperar** devolve o que foi cortado; dá para mudar o tamanho do pincel e desfazer cada traço.',
            { tip: 'As fotos com boa luz, o assunto inteiro e um fundo que contraste (uma parede lisa, uma mesa) dão as bordas mais limpas.' },
          ],
        },
        {
          h2: 'Para uma loja ou uma rede social',
          body: [
            'As lojas costumam pedir uma medida exata, por exemplo 1000 × 1000 pixels: ajuste-a com o [Redimensionar imagem](/redimensionar-imagen). E se o PNG pesa muito para publicar, o [Comprimir imagem](/comprimir-imagen) o deixa mais leve sem perder a transparência.',
          ],
        },
        {
          h2: 'Suas fotos não são enviadas',
          body: [
            'Diferente de outros serviços, aqui a IA roda no seu navegador: suas fotos nunca saem do seu aparelho e não há limite de fotos nem resultados em baixa resolução.',
          ],
        },
      ],
      steps: [
        { name: 'Abra o Remover fundo', text: 'Acesse docusmart.online/pt/remover-fundo e escolha a foto.' },
        { name: 'Escolha o fundo', text: 'Transparente, branco, uma cor, desfocado ou uma imagem.' },
        { name: 'Remova o fundo', text: 'Toque em Remover fundo e retoque com o pincel se precisar.' },
        { name: 'Baixe o PNG', text: 'Baixe a foto pronta para usar.' },
      ],
      faq: [
        ['É grátis e sem limite?', 'Sim. Como a IA roda no seu aparelho, não é preciso pagar por foto nem esperar em uma fila.'],
        ['Por que demora mais na primeira vez?', 'Porque o modelo de IA é baixado. Ele fica guardado no navegador e não é baixado de novo.'],
        ['Funciona com várias pessoas na foto?', 'Sim, ele separa todas as que estiverem em primeiro plano. Se escapar algo do fundo, você apaga com o pincel.'],
      ],
    },
    'pasar-un-audio-a-texto': {
      slug: 'transcrever-audio-em-texto',
      title: 'Como transcrever um áudio ou mensagem de voz em texto, grátis | DocuSmart',
      description:
        'Transcreva mensagens de voz, entrevistas, aulas ou vídeos em texto, Word ou legendas SRT, em 12 idiomas, com IA no seu navegador e sem enviar o áudio. Grátis.',
      h1: 'Como transcrever um áudio em texto',
      lead: 'Uma mensagem de voz longa que você não pode ouvir, uma entrevista para transcrever ou uma aula gravada: o Áudio para texto escreve para você, sem que o áudio saia do seu aparelho.',
      sections: [
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [Áudio para texto (transcrição)](/audio-a-texto) e escolha um áudio ou um vídeo: MP3, M4A, WAV, OGG (como as mensagens de voz do WhatsApp), MP4, MOV ou WebM. Você também pode tocar em **Gravar com o microfone** e ditar.',
            'Deixe o **Idioma do áudio** em **Detectar automaticamente** ou escolha o idioma se souber (espanhol, inglês, português, francês e outros 8) e toque em **Transcrever**. Na primeira vez, o modelo de reconhecimento de voz é baixado e fica guardado no seu navegador para as próximas.',
            'Durante a transcrição você verá a porcentagem; os áudios longos podem levar alguns minutos, então deixe a aba aberta. Ao terminar, o texto aparece em uma caixa, como na imagem, com o idioma detectado.',
          ],
        },
        {
          h2: 'Corrigir e baixar',
          body: [
            'O texto pode ser corrigido na própria caixa antes de copiar ou baixar. Os nomes próprios e as marcas são o que mais falha: na imagem, “DocuSmart” saiu como “Docu Esmart”. Depois escolha como salvar:',
            { ul: [
              '**Copiar** ou baixar em **.txt**, para colar onde quiser.',
              '**Word**, para continuar editando como documento.',
              '**.srt** e **.vtt**, legendas com os tempos para o YouTube, um player ou um editor de vídeo.',
            ] },
            { tip: 'As legendas usam o texto reconhecido com os tempos; as correções que você fizer na caixa vão para o .txt e o Word.' },
          ],
        },
        {
          h2: 'Reuniões e entrevistas: quem fala',
          body: [
            'Marque **Identificar quem fala** e o texto é separado por pessoa (Falante 1, Falante 2…). Ao terminar, você pode dar um nome a cada uma, e as legendas os incluem. Na primeira vez, são baixados mais uns 13 MB para reconhecer as vozes; funciona melhor com vozes claras e sem música de fundo.',
            'Com **Traduzir para o inglês**, a transcrição sai direto em inglês, seja qual for o idioma do áudio.',
          ],
        },
        {
          h2: 'Áudios longos',
          body: [
            'Dá para transcrever áudios de até 2 horas. Se o seu for mais longo, ou só interessar uma parte, corte-o antes com o [Cortar áudio ou vídeo](/recortar-audio-video). Se o arquivo for um vídeo muito pesado, o [Vídeo para MP3: extrair o áudio](/video-a-mp3) extrai o áudio e a transcrição começa mais rápido.',
          ],
        },
        {
          h2: 'O áudio nunca sai do seu dispositivo',
          body: [
            'A transcrição é feita com IA dentro do seu navegador: nem o áudio nem o texto são enviados a nenhum servidor. Por isso serve para entrevistas, consultas ou reuniões que não deveriam ir para a internet.',
          ],
        },
      ],
      steps: [
        { name: 'Abra o Áudio para texto', text: 'Acesse docusmart.online/pt/audio-para-texto e escolha o áudio ou o vídeo.' },
        { name: 'Escolha o idioma', text: 'Deixe no automático ou escolha o idioma do áudio.' },
        { name: 'Transcreva', text: 'Toque em Transcrever e espere terminar.' },
        { name: 'Corrija e baixe', text: 'Ajuste o texto e baixe em .txt, Word ou legendas.' },
      ],
      faq: [
        ['Funciona com mensagens de voz do WhatsApp?', 'Sim. Salve ou compartilhe a mensagem de voz como arquivo e escolha-a na ferramenta.'],
        ['A transcrição é precisa?', 'Com um bom áudio, ela acerta a grande maioria das palavras. Ruído, música ou várias pessoas falando ao mesmo tempo reduzem a precisão; por isso você pode corrigir o texto.'],
        ['Preciso de internet?', 'Só na primeira vez, para baixar o modelo. Depois funciona mesmo se você ficar sem conexão.'],
      ],
    },
    'convertir-un-powerpoint-a-pdf': {
      slug: 'converter-powerpoint-em-pdf',
      title: 'Como converter PowerPoint em PDF sem ter o Office, grátis | DocuSmart',
      description:
        'Transforme sua apresentação .pptx em PDF para enviar, imprimir ou publicar em uma plataforma, sem ter o PowerPoint instalado. Grátis e sem enviar o arquivo.',
      h1: 'Como converter um PowerPoint em PDF',
      lead: 'Um PDF fica igual em qualquer aparelho e ninguém desarruma o layout sem querer. Com o PowerPoint para PDF você converte sua apresentação em segundos, sem instalar o Office.',
      sections: [
        {
          h2: 'Por que enviar a apresentação em PDF',
          body: [
            'Muitas plataformas de universidades, empresas e editais só aceitam PDF. Além disso, o PDF abre em qualquer celular sem PowerPoint, não muda as fontes nem a ordem dos elementos e costuma pesar menos que a apresentação original. Também é mais prático para imprimir ou para que o professor ou o cliente revise e adicione comentários sem estragar o layout.',
          ],
        },
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [PowerPoint para PDF](/powerpoint-a-pdf) e escolha sua apresentação **.pptx**. Toque no botão para converter.',
            'Você verá o resultado ao lado do original, como na imagem, com quantas páginas o PDF tem (uma por slide) e o peso. Passe as páginas com as setas para conferi-las.',
            'Mude o nome se quiser e toque em **Baixar**, ou envie direto com **Compartilhar**, **Google Drive** ou **Dropbox**.',
          ],
        },
        {
          h2: 'O que é mantido',
          body: [
            'São mantidos o texto, as imagens, as formas e as tabelas de cada slide. As animações e as transições não existem em um PDF, e os gráficos do PowerPoint ainda não são incluídos: se algum slide tiver um, você verá um aviso com quantos elementos ficaram de fora.',
            { tip: 'O texto usa a Carlito, uma fonte com as mesmas medidas da Calibri, então as linhas não saem do lugar. Se você usou uma fonte especial, confira esse slide antes de enviar o PDF.' },
            'Se o seu arquivo é **.ppt** (de uma versão antiga do PowerPoint), abra-o e salve como .pptx antes de converter.',
          ],
        },
        {
          h2: 'Depois de converter',
          body: [
            'Se o PDF pesa muito para o e-mail ou a plataforma, reduza-o com o [Comprimir PDF](/comprimir-pdf). E se mandaram um PDF e você precisa transformá-lo de novo em apresentação, o [PDF para PowerPoint](/pdf-a-powerpoint) coloca cada página como um slide.',
          ],
        },
        {
          h2: 'Sem enviar sua apresentação',
          body: [
            'A conversão é feita no seu navegador: sua apresentação não é enviada a nenhum servidor. Serve para propostas, relatórios ou trabalhos que você ainda não quer compartilhar com ninguém, e funciona igual no celular, no tablet ou no computador do trabalho em que você não pode instalar programas.',
          ],
        },
      ],
      steps: [
        { name: 'Abra o PowerPoint para PDF', text: 'Acesse docusmart.online/pt/powerpoint-para-pdf e escolha o .pptx.' },
        { name: 'Converta', text: 'Toque em converter e espere alguns segundos.' },
        { name: 'Confira as páginas', text: 'Passe as páginas para ver se tudo ficou no lugar.' },
        { name: 'Baixe', text: 'Baixe o PDF ou envie para o Drive ou o Dropbox.' },
      ],
      faq: [
        ['Preciso ter o PowerPoint?', 'Não. O DocuSmart faz a conversão no seu navegador, no celular ou no computador.'],
        ['As anotações do orador aparecem?', 'Não. O PDF leva só os slides, um por página.'],
        ['Funciona com apresentações do Google Slides ou do Keynote?', 'Sim, se você as exportar antes como .pptx (no Google Slides, ou Apresentações Google: Arquivo › Fazer download › Microsoft PowerPoint).'],
      ],
    },
    'abrir-un-csv-en-excel': {
      slug: 'abrir-um-csv-no-excel',
      title: 'Como passar um CSV para Excel sem estragar os dados | DocuSmart',
      description:
        'Converta um CSV em Excel (.xlsx) com cada dado na sua coluna, sem perder os acentos nem os zeros à esquerda de CPFs e códigos. Grátis e sem enviar o arquivo.',
      h1: 'Como passar um CSV para o Excel',
      lead: 'Você abre um CSV com dois cliques e tudo fica em uma única coluna, os acentos viram símbolos estranhos e os CPFs perdem o zero inicial. O CSV para Excel evita isso.',
      sections: [
        {
          h2: 'O que é um CSV e por que ele aparece errado',
          body: [
            'Um CSV é uma tabela salva como texto: cada linha da tabela é uma linha de texto, e as colunas são separadas por vírgulas, ponto e vírgula ou tabulações. Bancos, plataformas de vendas, formulários e quase qualquer sistema exportam nesse formato. O problema é que o Excel adivinha o separador e a codificação conforme a configuração do computador, e muitas vezes erra.',
          ],
        },
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [CSV para Excel](/csv-a-excel) e escolha o arquivo .csv. O separador (vírgula, ponto e vírgula ou tabulação) é detectado sozinho, assim como a codificação, então os acentos e o ç ficam certos.',
            'Toque no botão para converter. Você verá uma visualização da planilha, como na imagem, e um resumo com quantas linhas e números foram encontrados.',
            'Baixe o **.xlsx** e abra no Excel, no Google Sheets ou no LibreOffice: cada dado fica na sua coluna.',
          ],
        },
        {
          h2: 'CPFs, telefones e códigos',
          body: [
            'Os dados com zeros à esquerda são mantidos como texto: o código **00125** continua sendo 00125 e não 125, e um CPF ou um telefone longo não vira notação científica. As quantidades e os preços, sim, ficam como números, para você poder somá-los.',
            { tip: 'A pré-visualização é aproximada. Ao abrir o arquivo no Excel, confira se as colunas são as que você esperava, principalmente se o CSV veio de um sistema pouco comum.' },
          ],
        },
        {
          h2: 'Ao contrário: de Excel para CSV',
          body: [
            'Se uma plataforma pede os dados em CSV, o [Excel para CSV](/excel-a-csv) faz o contrário. Ele usa ponto e vírgula, para que o Excel em português volte a abrir o arquivo em colunas com dois cliques, e se a pasta de trabalho tiver várias planilhas sai um CSV por planilha, juntos em um ZIP.',
            'E se os seus dados estão em um PDF (um extrato, um relatório), o [PDF para Excel](/pdf-a-excel) extrai as tabelas diretamente.',
          ],
        },
        {
          h2: 'Seus dados ficam no seu aparelho',
          body: [
            'A conversão é feita no seu navegador: listas de clientes, vendas ou folhas de pagamento não são enviadas a nenhum servidor. É a forma mais segura de abrir um arquivo com dados pessoais de outras pessoas.',
          ],
        },
      ],
      steps: [
        { name: 'Abra o CSV para Excel', text: 'Acesse docusmart.online/pt/csv-para-excel e escolha o arquivo .csv.' },
        { name: 'Converta', text: 'O separador e os acentos são detectados sozinhos.' },
        { name: 'Confira a pré-visualização', text: 'Verifique as linhas e as colunas.' },
        { name: 'Baixe o .xlsx', text: 'Abra no Excel com cada dado na sua coluna.' },
      ],
      faq: [
        ['Por que o Excel mostra tudo em uma coluna?', 'Porque o CSV usa um separador diferente do que o seu Excel espera (vírgula ou ponto e vírgula). Ao converter para .xlsx, isso deixa de importar.'],
        ['E os acentos que aparecem como Ã©?', 'É um problema de codificação. O DocuSmart a detecta (UTF-8 ou Windows-1252) e os acentos ficam certos.'],
        ['Há limite de linhas?', 'O limite é o do Excel, pouco mais de um milhão de linhas por planilha.'],
      ],
    },
    'contar-las-palabras-de-un-texto': {
      slug: 'contar-as-palavras-de-um-texto',
      title: 'Como contar as palavras e os caracteres de um texto, grátis | DocuSmart',
      description:
        'Conte palavras, caracteres com e sem espaços, frases e parágrafos, o tempo de leitura e o nível de leitura do seu texto. Grátis, na hora e sem enviá-lo.',
      h1: 'Como contar as palavras de um texto',
      lead: 'Uma redação com mínimo de palavras, um resumo com máximo de caracteres ou uma publicação que não pode passar do limite: o Contador de palavras mostra os números enquanto você escreve.',
      sections: [
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [Contador de palavras e caracteres](/contador-de-palabras) e escreva ou cole seu texto na caixa. Você também pode tocar em **Abrir arquivo** para carregar um .txt.',
            'Os números são atualizados enquanto você escreve, como na imagem: **Palavras**, **Caracteres**, **Caracteres sem espaços**, **Frases**, **Parágrafos**, **Linhas**, **Tempo de leitura** e **Tempo em voz alta**.',
          ],
        },
        {
          h2: 'Conta como a universidade ou a revista',
          body: [
            'Um link, um e-mail ou uma palavra com hífen (como “guarda-chuva”) contam como uma única palavra, e abreviaturas como “Sr.” não cortam a frase. Assim o número coincide com o dos processadores de texto.',
            'O **Tempo em voz alta** serve para preparar uma apresentação ou um discurso: ele diz quanto você vai demorar lendo em ritmo normal.',
          ],
        },
        {
          h2: 'Nível de leitura e limites de caracteres',
          body: [
            'Em **Nível de leitura** você verá uma barra com uma pontuação: quanto mais alta, mais fácil de ler, como na imagem. Em português, é usada a fórmula de Flesch adaptada por Martins; também funciona em inglês e em outros idiomas, conforme o idioma do texto. Se der difícil, tente frases mais curtas e palavras mais comuns.',
            'Em **Limites de caracteres** você vê num relance se o texto cabe no X (Twitter), em uma mensagem de texto (SMS) ou em uma legenda do Instagram, e quantos caracteres sobram se passar.',
            'Em **Palavras mais repetidas** você vê quais usa mais vezes, o que ajuda a não repetir a mesma palavra em cada linha.',
          ],
        },
        {
          h2: 'Textos que estão em um PDF ou em duas versões',
          body: [
            'Se o texto está dentro de um PDF, extraia-o primeiro com o [PDF para texto](/pdf-a-texto) e cole no contador. E para ver o que mudou entre duas versões do mesmo texto, o [Comparar textos](/comparar-textos) marca o que foi adicionado e o que foi removido.',
            { tip: 'O que você escreve não é salvo: se fechar a aba, o texto se perde. Copie seu trabalho antes de sair.' },
          ],
        },
        {
          h2: 'Seu texto não é enviado',
          body: [
            'Tudo é contado no seu navegador: seus textos não são enviados a nenhum servidor. Você pode colar um trabalho ainda não entregue ou um documento confidencial com tranquilidade.',
          ],
        },
      ],
      steps: [
        { name: 'Abra o Contador de palavras', text: 'Acesse docusmart.online/pt/contador-de-palavras.' },
        { name: 'Cole seu texto', text: 'Escreva, cole ou abra um arquivo .txt.' },
        { name: 'Veja os números', text: 'Palavras, caracteres, frases e tempo de leitura na hora.' },
        { name: 'Confira o nível', text: 'Verifique o nível de leitura e os limites de caracteres.' },
      ],
      faq: [
        ['Os espaços contam como caracteres?', 'Ele mostra os dois números: Caracteres (com espaços) e Caracteres sem espaços.'],
        ['Quantas palavras tem uma página?', 'Depende da letra e do espaçamento, mas uma página em espaço duplo tem cerca de 250 a 300 palavras.'],
        ['Funciona em outros idiomas?', 'Sim. Conta textos em inglês, espanhol, francês e outros idiomas, e o nível de leitura usa a fórmula do idioma do texto.'],
      ],
    },
    'crear-una-contrasena-segura': {
      slug: 'criar-uma-senha-segura',
      title: 'Como criar uma senha segura e fácil de lembrar, grátis | DocuSmart',
      description:
        'Gere senhas seguras aleatórias ou frases fáceis de lembrar, escolha o tamanho e os caracteres e veja a força. Tudo no seu navegador: nada é salvo nem enviado.',
      h1: 'Como criar uma senha segura',
      lead: 'Uma senha curta ou que você já usou em outro site é descoberta em segundos. Com o Gerador de senhas você cria uma nova, longa e aleatória, para cada conta.',
      sections: [
        {
          h2: 'O que torna uma senha segura',
          body: [
            'O que mais importa é o **tamanho** e que ela seja **aleatória**: uma senha de 16 caracteres misturados demora muitíssimo mais para ser descoberta que uma de 8, e uma palavra do dicionário com um número no fim (“Brasil2026”) cai quase na hora. A segunda regra é não repeti-la: se um site sofre um vazamento, todas as contas com a mesma senha ficam expostas.',
          ],
        },
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [Gerador de senhas seguras](/generador-de-contrasenas). Você já verá uma senha criada ao acaso, com a **Força** em uma barra colorida.',
            'Ajuste o **Tamanho** com a barra (de 6 a 128 caracteres) e escolha o que incluir: **Minúsculas**, **Maiúsculas**, **Números** e **Símbolos**. Marque **Evitar caracteres que se confundem** se for copiá-la à mão, como na imagem: assim não aparecem o I, o l, o 1, o O nem o 0.',
            'Toque em **Copiar** e cole no site. Se não gostar, **Gerar outra** cria uma nova na hora.',
            { tip: 'Se um site não aceita certos símbolos, digite-os em **Excluir caracteres** e eles não aparecerão.' },
          ],
        },
        {
          h2: 'Uma frase fácil de lembrar',
          body: [
            'Para a senha que você precisa digitar de memória (a do computador, a do gerenciador de senhas), escolha **Frase fácil de lembrar**. Ela é montada com palavras aleatórias de uma lista de mais de mil, em espanhol ou em inglês, separadas por um hífen, um ponto, um sublinhado, um espaço ou uma vírgula. Você pode usar maiúscula inicial e adicionar um número.',
            'Quatro ou cinco palavras aleatórias são mais seguras que uma senha curta cheia de símbolos, e muito mais fáceis de lembrar.',
          ],
        },
        {
          h2: 'Onde guardá-la',
          body: [
            'Use uma senha diferente para cada site e guarde-a em um gerenciador de senhas (o do seu navegador ou um como o Bitwarden). Para proteger um documento, o [Proteger PDF com senha](/proteger-pdf) coloca uma senha que você pode criar aqui.',
            'As senhas são geradas no seu navegador com o gerador criptográfico dele: não são salvas nem enviadas a nenhum servidor, nem mesmo ao DocuSmart.',
          ],
        },
      ],
      steps: [
        { name: 'Abra o gerador', text: 'Acesse docusmart.online/pt/gerador-de-senhas.' },
        { name: 'Escolha tamanho e caracteres', text: 'No mínimo 16 caracteres, com maiúsculas, números e símbolos.' },
        { name: 'Confira a força', text: 'Procure que a barra diga forte ou muito forte.' },
        { name: 'Copie e guarde', text: 'Cole no site e guarde no seu gerenciador de senhas.' },
      ],
      faq: [
        ['O DocuSmart pode ver a senha que eu crio?', 'Não. Ela é criada no seu navegador e não é salva nem enviada a lugar nenhum.'],
        ['De que tamanho ela deve ser?', 'Pelo menos 16 caracteres para contas importantes como o e-mail ou o banco. Se for uma frase, quatro ou cinco palavras.'],
        ['É melhor uma frase ou uma senha aleatória?', 'As duas são seguras se forem longas. A frase é mais fácil de lembrar; a senha aleatória é melhor para guardar em um gerenciador.'],
      ],
    },
  },
  alts: {
    'sacar-el-audio-de-un-video': [
      'Vídeo para MP3 com o vídeo vacaciones.mp4 carregado, o player, as opções de formato MP3, M4A, WAV e OGG, a qualidade Normal ou Alta e o botão Extrair áudio.',
      'Áudio pronto: player do MP3 extraído, o nome do arquivo e os botões Baixar, Compartilhar, Google Drive e Dropbox.',
    ],
    'comprimir-un-video-para-whatsapp': [
      'Comprimir vídeo com o vídeo vacaciones.mp4 carregado e a opção Tamanho máximo em WhatsApp (64 MB), ao lado de Por qualidade, Discord (20 MB), E-mail (25 MB) e Outro, e o botão Comprimir vídeo.',
      'Vídeo comprimido pronto: o peso antes e depois, um player para conferir, o nome vacaciones-comprimido.mp4 e o botão Baixar.',
    ],
    'recortar-un-video-o-un-audio': [
      'Cortar áudio ou vídeo com o vídeo carregado, Início em 0:02 e Fim em 0:06, os botões Marcar início aqui e Marcar fim aqui, a duração do corte (0:04) e o botão Cortar.',
    ],
    'quitar-el-fondo-de-una-foto': [
      'Remover fundo: a foto de uma caneca azul sobre uma mesa, antes com a parede e a mesa ao fundo e depois sozinha, com o fundo transparente.',
    ],
    'pasar-un-audio-a-texto': [
      'Transcrição de uma mensagem de voz em espanhol, com o idioma detectado, o texto editável e os botões Copiar, .txt, Word (.docx), .srt e .vtt.',
    ],
    'convertir-un-powerpoint-a-pdf': [
      'PowerPoint para PDF: à esquerda a apresentação .pptx e à direita o PDF de 3 páginas com a capa “Relatório trimestral”, o nome do arquivo e o botão Baixar.',
    ],
    'abrir-un-csv-en-excel': [
      'CSV para Excel: o arquivo inventario.csv convertido em uma planilha com as colunas Código, Produto, Quantidade, Preço e Fornecedor, os códigos com os zeros à esquerda e o aviso de 7 linhas em 1 planilha.',
    ],
    'contar-las-palabras-de-un-texto': [
      'Contador de palavras com um texto sobre a água: 100 palavras, 547 caracteres, 446 sem espaços, 7 frases, 3 parágrafos, 5 linhas e os tempos de leitura e em voz alta.',
      'Nível de leitura do texto: 74 de 100, razoavelmente fácil, com uma barra verde e a fórmula de Flesch (Martins) usada para o português.',
    ],
    'crear-una-contrasena-segura': [
      'Gerador de senhas com uma senha de 20 caracteres, força muito forte, os botões Copiar e Gerar outra, e as opções de minúsculas, maiúsculas, números, símbolos e evitar caracteres que se confundem.',
    ],
  },
}
