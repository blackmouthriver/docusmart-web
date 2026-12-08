// Guías del lote 6 (W-101) en portugués de Brasil: textos y textos alternativos de sus capturas.
export default {
  guides: {
    'quitar-la-contrasena-de-un-pdf': {
      slug: 'remover-a-senha-de-um-pdf',
      title: 'Como remover a senha de um PDF, grátis e sem enviar | DocuSmart',
      description:
        'Remova a senha de um PDF do qual você sabe a senha, ou as restrições que não deixam imprimir nem copiar. Grátis, sem cadastro e sem enviar o arquivo para a internet.',
      h1: 'Como remover a senha de um PDF',
      lead: 'Extratos, faturas e certificados costumam chegar com senha. Se o PDF é seu e você já sabe a senha, aqui você a remove uma vez e para de digitá-la toda vez que abre o arquivo.',
      sections: [
        {
          h2: 'Para que serve',
          body: [
            'Digitar a senha toda vez que você abre um documento cansa, e alguns programas nem pedem: simplesmente não abrem o arquivo. Também há PDFs que abrem sem problema, mas não deixam imprimir nem copiar o texto. O Desbloquear PDF deixa para você uma cópia que abre, imprime e copia como qualquer outro PDF.',
          ],
        },
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [Desbloquear PDF](/desbloquear-pdf) e toque para escolher um PDF, ou arraste-o para a página. O DocuSmart verifica na hora que proteção ele tem.',
            'Se ele pedir senha para abrir, digite-a em **Senha do PDF** (com o ícone do olho você vê o que digita) e toque em **Desbloquear PDF**. Você verá **Assim ficou seu PDF desbloqueado**, com o original e a cópia lado a lado, como na imagem.',
            'Confira a cópia, mude o nome se quiser e toque em **Baixar**, ou envie com **Compartilhar**, **Google Drive** ou **Dropbox**. Por padrão, ela tem o mesmo nome do original, com “-desbloqueado” no final.',
          ],
        },
        {
          h2: 'Senha ou restrições',
          body: [
            'Ao escolher o arquivo, o DocuSmart diz qual destes casos é o seu:',
            { ul: [
              '**Senha para abrir**: sem ela o PDF não pode ser lido. Você precisa saber a senha: o DocuSmart não a adivinha nem a pula.',
              '**Só restrições**: o PDF abre sem senha, mas não deixa imprimir ou copiar. Ele avisa, e basta tocar em **Desbloquear PDF**, sem digitar nada.',
              '**Sem proteção**: ele diz que não é preciso desbloqueá-lo.',
            ] },
            'Nos dois primeiros casos, a cópia fica sem senha e sem restrições.',
            { tip: 'Se aparecer “A senha não está correta.”, confira as maiúsculas e minúsculas e se não sobram espaços, e tente de novo. Se não lembrar, procure no e-mail ou na mensagem com que o PDF chegou.' },
          ],
        },
        {
          h2: 'Quando vale a pena remover',
          body: [
            'Remova a senha dos documentos que você guarda no seu aparelho e abre com frequência, ou antes de usar outra ferramenta: se ao converter, extrair ou passar o OCR em um PDF aparecer “Este PDF tem senha”, desbloqueie-o primeiro aqui.',
            'Se você for reenviar o documento por e-mail ou chat, pense duas vezes: sem senha, qualquer pessoa que o receber pode abri-lo. Você pode colocar uma nova com o [Proteger PDF](/proteger-pdf). Use esta ferramenta só com documentos seus ou que você tenha direito de modificar.',
          ],
        },
        {
          h2: 'Seu PDF e sua senha não saem do seu aparelho',
          body: [
            'O desbloqueio é feito dentro do seu navegador: nem o PDF nem a senha são enviados a nenhum servidor.',
          ],
        },
      ],
      steps: [
        { name: 'Escolha o PDF', text: 'Acesse docusmart.online/pt/desbloquear-pdf e escolha o PDF protegido.' },
        { name: 'Digite a senha', text: 'Só se o PDF pedir uma para abrir.' },
        { name: 'Desbloqueie', text: 'Toque em Desbloquear PDF.' },
        { name: 'Baixe', text: 'Confira a cópia sem senha e baixe-a.' },
      ],
      faq: [
        ['Posso abrir um PDF se não sei a senha?', 'Não. Para remover a senha de abertura, você precisa saber qual é. O que dá para remover sem senha são as restrições de imprimir e copiar.'],
        ['O PDF original é modificado?', 'Não. Você baixa uma cópia sem senha; o original continua igual.'],
        ['A senha é enviada para algum lugar?', 'Não. Tudo acontece no seu navegador: nem o PDF nem a senha saem do seu aparelho.'],
      ],
    },
    'hacer-una-foto-tamano-documento': {
      slug: 'fazer-uma-foto-para-documento',
      title: 'Como fazer uma foto para documento ou passaporte, com fundo branco | DocuSmart',
      description:
        'Faça sua foto para passaporte, visto, RG ou crachá: 3,5 × 4,5 cm, 2 × 2 pol. ou outra medida, com fundo branco e uma folha de 10 × 15 cm para imprimir. Grátis e sem enviar.',
      h1: 'Como fazer uma foto para documento',
      lead: 'Para o passaporte, um visto, o RG ou o crachá do trabalho pedem uma foto de medida exata, quase sempre com fundo branco. Aqui você a faz com uma foto do celular e a deixa pronta para enviar ou imprimir.',
      sections: [
        {
          h2: 'Para que serve',
          body: [
            'Ir a um estúdio de fotos leva tempo, e muitos serviços on-line pedem para enviar a foto em arquivo. Com o Foto para documento você recorta sua foto na proporção exata, troca o fundo e recebe um JPG que imprime na medida certa, sozinho ou com várias cópias em uma folha.',
          ],
        },
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [Foto para documento](/foto-tamano-documento) e toque para escolher uma imagem: uma foto de frente, com boa luz e o rosto desimpedido. Uma do celular serve.',
            'Em **Medida**, escolha a que pedem e enquadre o rosto: a cabeça centralizada, com os ombros e um pouco de espaço acima. Arraste o quadro ou toque em **Enquadrar automaticamente** para a IA posicioná-lo, como na imagem. Embaixo você vê como ela será impressa, por exemplo “35 × 45 mm (413 × 531 px a 300 dpi)”.',
            'Escolha o **Fundo** e o **Resultado**, e toque em **Criar foto**. Você verá **Sua foto para documento ficou assim**: confira e toque em **Baixar**.',
            { tip: 'Se o enquadramento automático não encontrar uma pessoa, ele avisa: ajuste o quadro manualmente. Com **Redefinir**, ele volta à posição inicial.' },
          ],
        },
        {
          h2: 'Qual medida escolher',
          body: [
            { ul: [
              '**3,5 × 4,5 cm**: a mais usada para passaportes e vistos.',
              '**5 × 5 cm (2 × 2 pol.)**: a que o visto dos EUA pede.',
              '**3 × 4 cm**: muitos RGs e carteirinhas.',
              '**4 × 5 cm** e **2,5 × 3 cm**: outras medidas frequentes.',
              '**Outra medida**: digite a **Largura (mm)** e a **Altura (mm)**, entre 10 e 150 mm.',
            ] },
            'Cada órgão tem suas regras: alguns exigem uma medida, um fundo ou uma expressão específicos. Confira antes de criar a foto.',
          ],
        },
        {
          h2: 'O fundo e a folha para imprimir',
          body: [
            { ul: [
              '**Branco**: a IA separa a pessoa do fundo e coloca um branco.',
              '**Cor**: o mesmo, com a **Cor do fundo** que você escolher, por exemplo azul-claro.',
              '**Original**: mantém o fundo da sua foto, se já for o que pedem.',
            ] },
            'Com **Branco**, **Cor** ou **Enquadrar automaticamente**, na primeira vez o modelo de IA (uns 86 MB) é baixado de docusmart.online e fica salvo no seu navegador para as próximas. Com **Original** nada é baixado.',
            'Em **Resultado**, **Foto única** dá só uma foto, ideal para enviar em um formulário. **Folha 10 × 15 cm** coloca todas as cópias que cabem em papel fotográfico desse tamanho, com uma linha suave para recortar: com a medida de 3,5 × 4,5 cm saem 8. As duas são salvas em JPG a 300 dpi, com a resolução marcada no arquivo, para que sejam impressas na medida exata.',
            { tip: 'Ao imprimir a folha, escolha o tamanho real (100%) e não “ajustar à página”, ou as fotos sairão menores ou maiores.' },
          ],
        },
        {
          h2: 'Sua foto não sai do seu aparelho',
          body: [
            'Tudo, inclusive a IA que troca o fundo, é feito dentro do seu navegador: a foto não é enviada a nenhum servidor. Além disso, os dados ocultos da foto (EXIF) são removidos, como a localização GPS.',
          ],
        },
      ],
      steps: [
        { name: 'Escolha a foto', text: 'Acesse docusmart.online/pt/foto-para-documento e escolha uma foto de frente.' },
        { name: 'Escolha a medida', text: '3,5 × 4,5 cm, 5 × 5 cm, 3 × 4 cm ou outra, e enquadre o rosto.' },
        { name: 'Escolha o fundo', text: 'Branco, de cor ou original, e se você quer a foto única ou a folha de 10 × 15 cm.' },
        { name: 'Crie a foto', text: 'Toque em Criar foto e baixe-a.' },
      ],
      faq: [
        ['Qual medida eu preciso?', 'Depende do documento e do país. 3,5 × 4,5 cm é a mais usada para passaportes e vistos; o visto dos EUA pede 5 × 5 cm (2 × 2 pol.). Confira sempre os requisitos do órgão.'],
        ['Quantas fotos saem na folha de 10 × 15 cm?', 'Todas as que couberem conforme a medida: com 3,5 × 4,5 cm são 8. A ferramenta diz quantas cópias sairão antes de criá-la.'],
        ['Por que demora na primeira vez?', 'Porque baixa o modelo de IA que troca o fundo. Depois ele fica salvo no seu navegador. Se você escolher o fundo Original, nada é baixado.'],
      ],
    },
    'resumir-un-pdf': {
      slug: 'resumir-um-pdf',
      title: 'Como resumir um PDF: ideias principais e palavras-chave, grátis | DocuSmart',
      description:
        'Resuma um PDF, um Word ou um texto em segundos: escolha o tamanho, veja as palavras-chave e baixe o resumo em .txt ou Word. Grátis e sem enviar o documento.',
      h1: 'Como resumir um PDF',
      lead: 'Um relatório de 30 páginas, um artigo para a aula, uma ata longa: com o Resumir PDF você extrai as frases que concentram as ideias principais e decide o que vale a pena ler por inteiro.',
      sections: [
        {
          h2: 'Para que serve',
          body: [
            'Nem sempre dá tempo de ler um documento inteiro para saber do que ele trata. Um resumo dá a ideia geral em um par de minutos, ajuda a revisar antes de uma prova ou a decidir que partes de um relatório ler com calma.',
          ],
        },
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [Resumir PDF](/resumir-pdf) e toque para escolher um PDF, um Word (.docx) ou um .txt, ou arraste-o para a página. Se você tem o texto copiado, cole-o em **Ou cole o texto**.',
            'Escolha o **Tamanho do resumo** e toque em **Resumir**. Em segundos aparece o **Resumo**, com quantas palavras o documento tinha, quantas ficaram e os minutos de leitura, como na imagem.',
            'Acima do resumo você verá as **Palavras-chave**. Escolha o **Formato**, **Tópicos** ou **Parágrafos**, e toque em **Copiar** ou baixe-o em **.txt** ou **Word (.docx)**.',
          ],
        },
        {
          h2: 'Qual tamanho escolher',
          body: [
            { ul: [
              '**Curto**: de 3 a 7 frases, para saber do que se trata.',
              '**Médio**: de 5 a 15 frases, o ponto de partida.',
              '**Longo**: de 8 a 30 frases, para revisar com mais detalhe.',
            ] },
            'A quantidade exata depende do tamanho do documento. Se você mudar o tamanho depois de resumir, o resumo se atualiza na hora, sem tocar em **Resumir** de novo.',
          ],
        },
        {
          h2: 'Como o resumo é montado',
          body: [
            'É um resumo extrativo: o DocuSmart escolhe as frases mais representativas do próprio documento, sem inventar texto. Ele as mostra na mesma ordem em que aparecem no original e pula as que repetem quase a mesma coisa. Em um PDF, além disso, deixa de fora os cabeçalhos, os rodapés e os números de página que se repetem em cada folha.',
            'Ele precisa de pelo menos 20 palavras; com menos, avisa que não há texto suficiente para resumir.',
            { tip: 'Use-o para se orientar, não para assinar ou decidir: em um contrato ou uma fatura, leia por inteiro as partes com datas, valores e condições.' },
          ],
        },
        {
          h2: 'Se o PDF for digitalizado',
          body: [
            'Um PDF digitalizado não tem texto, só imagens das páginas. O DocuSmart detecta isso e oferece **Reconhecer e resumir**: lê o texto com OCR no seu navegador e o resume no mesmo passo. Se você também quiser o texto completo, use o [OCR: reconhecer texto](/ocr-pdf), e se o PDF já tiver texto, o [PDF para texto](/pdf-a-texto).',
          ],
        },
        {
          h2: 'Seu documento não sai do seu aparelho',
          body: [
            'O resumo é feito no seu navegador: o documento não é enviado a nenhum servidor nem fica salvo. Isso importa com o que se costuma resumir, como relatórios internos, contratos ou anotações.',
          ],
        },
      ],
      steps: [
        { name: 'Escolha o documento', text: 'Acesse docusmart.online/pt/resumir-pdf e escolha um PDF, um Word ou um .txt, ou cole o texto.' },
        { name: 'Escolha o tamanho', text: 'Curto, Médio ou Longo.' },
        { name: 'Resuma', text: 'Toque em Resumir e leia as ideias principais e as palavras-chave.' },
        { name: 'Guarde', text: 'Copie ou baixe em .txt ou Word.' },
      ],
      faq: [
        ['Ele inventa texto?', 'Não. É um resumo extrativo: cada frase do resumo está no documento original.'],
        ['Funciona com PDFs digitalizados?', 'Sim. Toque em Reconhecer e resumir: ele lê o texto com OCR no seu navegador e o resume no mesmo passo.'],
        ['Que arquivos ele aceita?', 'PDF, Word (.docx) e .txt. Você também pode colar o texto diretamente.'],
      ],
    },
    'poner-marca-de-agua-a-una-foto': {
      slug: 'colocar-marca-dagua-em-uma-foto',
      title: 'Como colocar marca d’água em uma foto: texto ou logo, grátis | DocuSmart',
      description:
        'Coloque seu nome ou seu logo nas suas fotos: em um canto, no centro, na diagonal ou em mosaico, com o tamanho e a opacidade que quiser, em muitas de uma vez. Sem enviá-las.',
      h1: 'Como colocar marca d’água em uma foto',
      lead: 'As fotos dos seus produtos, de um imóvel que você aluga ou do seu trabalho circulam por redes sociais e chats. Com uma marca d’água, elas ficam com seu nome ou seu logo, e aqui você a coloca em todas de uma vez.',
      sections: [
        {
          h2: 'Para que serve',
          body: [
            'Uma marca d’água deixa claro de quem é a foto e torna mais difícil que outra pessoa a use como se fosse dela. Também serve para marcar a cópia de um documento que você envia, por exemplo com “Somente para o processo de aluguel”, para que não seja usada em outra coisa.',
          ],
        },
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [Marca d’água em imagens](/marca-de-agua-imagen) e toque para escolher uma ou várias imagens: JPG, PNG, WebP, HEIC, GIF ou BMP.',
            'Em **Marca**, escolha **Texto** e digite-o em **Texto da marca**, com a **Cor**; ou escolha **Logo** e toque em **Escolher logo**. Ajuste a **Posição**, o **Tamanho** e a **Opacidade** olhando a pré-visualização, como na imagem.',
            'Toque em **Aplicar marca d’água** (com várias fotos, o botão diz quantas são). Compare o antes e o depois, e baixe cada imagem com o seu botão ou todas juntas em um ZIP.',
          ],
        },
        {
          h2: 'Onde colocá-la',
          body: [
            { ul: [
              '**Um canto ou uma borda**: em cima, no meio ou embaixo, à esquerda ou à direita. Ela vem em **Embaixo à direita**; incomoda pouco, mas é fácil de cortar.',
              '**Na diagonal**: uma única marca grande, inclinada no centro da foto.',
              '**Em mosaico (repetida)**: a marca se repete inclinada sobre toda a foto. É a mais difícil de remover, por isso é usada em fotos de produtos, imóveis e cópias de documentos.',
            ] },
            'O **Tamanho** vai de 5% a 90% da largura da foto, e a **Opacidade**, de 10% a 100%: com menos opacidade, a marca fica mais transparente.',
            { tip: 'O texto leva uma sombra suave da cor contrária, para que dê para ler tanto em fotos claras quanto escuras. Você pode digitar até 80 caracteres.' },
          ],
        },
        {
          h2: 'Com seu logo e em muitas fotos',
          body: [
            'O logo pode ser PNG, WebP, JPG ou SVG; um PNG com fundo transparente fica melhor. Com várias fotos, a pré-visualização mostra a primeira e a mesma marca é aplicada a todas. Como o tamanho é calculado pela largura de cada imagem, a marca fica igual em fotos grandes e pequenas, verticais ou horizontais.',
            'Cada foto mantém suas medidas em pixels. JPG, PNG e WebP mantêm o formato, as HEIC do iPhone são salvas em JPG e os demais formatos, em PNG. Se depois você precisar que pesem menos, use o [Comprimir imagem](/comprimir-imagen). Para marcar um documento em PDF, use o [Marca d’água em PDF](/marca-de-agua-pdf).',
          ],
        },
        {
          h2: 'Suas fotos não saem do seu aparelho',
          body: [
            'A marca é colocada dentro do seu navegador: nem suas fotos nem seu logo são enviados a nenhum servidor. Além disso, os dados ocultos da foto (EXIF) são removidos, como a localização GPS.',
          ],
        },
      ],
      steps: [
        { name: 'Escolha as fotos', text: 'Acesse docusmart.online/pt/marca-dagua-imagem e escolha uma ou várias imagens.' },
        { name: 'Crie a marca', text: 'Digite o texto ou escolha seu logo.' },
        { name: 'Ajuste', text: 'Escolha a posição, o tamanho e a opacidade olhando a pré-visualização.' },
        { name: 'Aplique', text: 'Toque em Aplicar marca d’água e baixe as imagens.' },
      ],
      faq: [
        ['Posso usar meu logo?', 'Sim. Escolha Logo e envie o arquivo; um PNG com fundo transparente fica melhor.'],
        ['Qual posição protege mais?', 'Em mosaico: a marca se repete sobre toda a foto e é muito mais difícil de remover do que uma em um canto.'],
        ['Posso colocá-la em várias fotos de uma vez?', 'Sim. Escolha todas: a mesma marca é aplicada a cada uma e você as baixa juntas em um ZIP.'],
      ],
    },
    'convertir-un-pdf-a-powerpoint': {
      slug: 'converter-pdf-em-powerpoint',
      title: 'Como converter um PDF em PowerPoint para apresentar, grátis | DocuSmart',
      description:
        'Transforme um PDF em PowerPoint (.pptx): cada página vira um slide igual ao original, pronto para apresentar. Grátis e sem enviar o arquivo.',
      h1: 'Como converter um PDF em PowerPoint',
      lead: 'Mandaram para você um relatório ou uma aula em PDF e você precisa apresentá-lo em uma reunião. Aqui você o converte em uma apresentação de PowerPoint, com um slide por página.',
      sections: [
        {
          h2: 'Para que serve',
          body: [
            'Um PDF não é cômodo de apresentar: é preciso dar zoom e rolar pela página. No PowerPoint você avança slide por slide em tela cheia, e ainda pode adicionar uma capa, anotações para você ou slides novos entre as páginas.',
          ],
        },
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [PDF para PowerPoint](/pdf-a-powerpoint) e toque para escolher um PDF, ou arraste-o para a página. Ele aparece na lista com o nome e o peso.',
            'Toque em **Converter**. Ao terminar, você verá **Aqui está sua apresentação do PowerPoint**, com o PDF original ao lado e o arquivo .pptx com o seu peso, como na imagem.',
            'Mude o nome se quiser e toque em **Baixar**, ou envie direto com **Compartilhar**, **Google Drive** ou **Dropbox**.',
          ],
        },
        {
          h2: 'Como a apresentação fica',
          body: [
            { ul: [
              '**Um slide por página**: todas as páginas do PDF, na mesma ordem.',
              '**Igual ao PDF**: cada página é colocada como uma imagem, então as letras, as cores e o design ficam como no original.',
              '**Tamanho do slide**: segue o formato das páginas do PDF, horizontal ou vertical. Se houver páginas de formatos diferentes, vale o que mais se repete e as demais ficam centralizadas, sem deformar.',
            ] },
            'Como cada página é uma imagem, o texto não pode ser editado diretamente. Mas você pode colocar por cima caixas de texto, setas ou destaques, e adicionar slides novos.',
            { tip: 'Se o que você precisa é mudar o texto, converta o PDF com o [PDF para Word](/pdf-a-word) e copie de lá o que for usar nos seus slides.' },
          ],
        },
        {
          h2: 'Onde abrir',
          body: [
            'O arquivo .pptx abre no PowerPoint, no Google Slides e no LibreOffice Impress. Para fazer o caminho inverso, de uma apresentação para PDF, use o [PowerPoint para PDF](/powerpoint-a-pdf). E se você só quer as páginas como fotos, por exemplo para uma publicação, use o [PDF para JPG](/pdf-a-jpg).',
          ],
        },
        {
          h2: 'Seu PDF não sai do seu aparelho',
          body: [
            'A conversão é feita dentro do seu navegador: o PDF não é enviado a nenhum servidor. Isso importa com relatórios internos, propostas ou material de aula que ainda não é público.',
          ],
        },
      ],
      steps: [
        { name: 'Escolha o PDF', text: 'Acesse docusmart.online/pt/pdf-para-powerpoint e escolha o arquivo.' },
        { name: 'Converta', text: 'Toque em Converter.' },
        { name: 'Confira', text: 'Veja o resultado ao lado do PDF original.' },
        { name: 'Baixe', text: 'Baixe o .pptx ou compartilhe-o.' },
      ],
      faq: [
        ['Posso editar o texto no PowerPoint?', 'Não diretamente: cada página vai como imagem para ficar igual ao PDF. Você pode adicionar caixas de texto por cima e slides novos.'],
        ['De que tamanho ficam os slides?', 'Com o formato das páginas do PDF: horizontais se o PDF for horizontal e verticais se for vertical.'],
        ['Funciona no Google Slides?', 'Sim. O .pptx abre no PowerPoint, no Google Slides e no LibreOffice Impress.'],
      ],
    },
    'unir-varios-videos-en-uno': {
      slug: 'juntar-varios-videos-em-um',
      title: 'Como juntar vários vídeos em um só, grátis e sem marca d’água | DocuSmart',
      description:
        'Junte até 20 vídeos em um único MP4, na ordem que você escolher, com o som de cada um no seu lugar. Grátis, sem marca d’água e sem enviar seus vídeos.',
      h1: 'Como juntar vários vídeos em um',
      lead: 'Os clipes de uma viagem, as partes de uma gravação que foi interrompida ou várias tomadas de uma apresentação: com o Juntar vídeos você os coloca um depois do outro e fica com um único arquivo.',
      sections: [
        {
          h2: 'Para que serve',
          body: [
            'Mandar dez vídeos soltos por chat é incômodo e eles chegam fora de ordem. Um único vídeo é enviado, publicado e assistido de uma vez, na ordem que você decidiu.',
          ],
        },
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [Juntar vídeos](/unir-videos) e toque em **Escolha ou arraste os vídeos** para selecionar dois ou mais: MP4, MOV ou WebM. Cada um aparece na lista com o nome e o peso. Para incluir outros, use **Adicionar mais arquivos**.',
            'Ordene-os com as setas de subir e descer, como na imagem: o primeiro da lista é o começo do vídeo. Com o X você tira um da lista.',
            'Toque em **Juntar vídeos**. Ao terminar, você verá **Pronto**, com um player para conferir o resultado antes de baixá-lo com **Baixar**.',
          ],
        },
        {
          h2: 'Como o vídeo fica',
          body: [
            { ul: [
              '**Formato**: um único arquivo MP4.',
              '**Tamanho da imagem**: o do primeiro vídeo da lista, até 1080 pixels de altura. Os vídeos com outro formato se ajustam sem deformar, com faixas pretas.',
              '**Som**: cada vídeo mantém o seu no seu lugar. Se um não tiver som, esse trecho fica em silêncio e o resto continua sincronizado.',
              '**Quantidade**: até 20 vídeos de uma vez.',
            ] },
            'Como o primeiro vídeo define o formato do resultado, coloque primeiro um com a orientação que você quer: vertical se for para stories, horizontal se for para uma tela ou uma TV.',
            { tip: 'Os vídeos são recodificados um por um, então juntar vários longos pode levar alguns minutos. Deixe a aba aberta enquanto acompanha o progresso; se mudar de ideia, **Cancelar** interrompe.' },
          ],
        },
        {
          h2: 'Antes e depois de juntar',
          body: [
            'Se um clipe tem segundos sobrando no começo ou no fim, corte-o primeiro com o [Cortar áudio ou vídeo](/recortar-audio-video). E se o vídeo final ficar pesado demais para o WhatsApp ou o e-mail, reduza o peso depois com o [Comprimir vídeo](/comprimir-video).',
          ],
        },
        {
          h2: 'Seus vídeos não saem do seu aparelho',
          body: [
            'Os vídeos são juntados dentro do seu navegador: não são enviados a nenhum servidor e o resultado sai sem marca d’água. Você não precisa criar uma conta nem instalar um editor de vídeo.',
          ],
        },
      ],
      steps: [
        { name: 'Escolha os vídeos', text: 'Acesse docusmart.online/pt/juntar-videos e escolha dois ou mais vídeos.' },
        { name: 'Ordene-os', text: 'Use as setas: o primeiro da lista é o começo.' },
        { name: 'Junte-os', text: 'Toque em Juntar vídeos e confira o resultado no player.' },
        { name: 'Baixe', text: 'Baixe o MP4 ou compartilhe-o.' },
      ],
      faq: [
        ['Quantos vídeos posso juntar?', 'Até 20 de uma vez.'],
        ['O som fica dessincronizado?', 'Não. Cada vídeo mantém o seu som no seu lugar, e os que não têm som ficam em silêncio.'],
        ['Posso juntar vídeos verticais e horizontais?', 'Sim. O resultado segue o formato do primeiro e os demais se ajustam sem deformar, com faixas pretas.'],
      ],
    },
    'convertir-un-video-en-gif': {
      slug: 'converter-um-video-em-gif',
      title: 'Como converter um vídeo em GIF animado, grátis e sem marca d’água | DocuSmart',
      description:
        'Faça um GIF animado com um trecho de até 30 segundos de um vídeo: escolha o início, o fim, a largura e a fluidez. Grátis, sem marca d’água e sem enviar o vídeo.',
      h1: 'Como converter um vídeo em GIF',
      lead: 'Uma reação para o chat, um passo a passo curto para um e-mail ou uma animação para uma apresentação: com o Vídeo para GIF você escolhe o momento do vídeo e o transforma em um GIF que se repete sozinho.',
      sections: [
        {
          h2: 'Para que serve',
          body: [
            'Um GIF toca sozinho e se repete sem parar, sem botão de play, em quase qualquer lugar onde dá para colocar uma imagem: chats, e-mails, documentos ou apresentações. Em compensação, não tem som e serve para trechos curtos.',
          ],
        },
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [Vídeo para GIF](/video-a-gif) e escolha um vídeo: MP4, MOV ou WebM. Você verá o nome, o peso, a duração e as medidas dele, e um player.',
            'Digite o trecho em **Início** e **Fim**, e escolha a **Largura do GIF** e a **Fluidez**, como na imagem. Embaixo você verá a **Duração do corte**.',
            'Toque em **Criar GIF**. Ao terminar, você verá **Pronto** com o GIF já em movimento; baixe-o com **Baixar**.',
          ],
        },
        {
          h2: 'Escolher o trecho',
          body: [
            'O **Fim** vem marcado na duração total do vídeo. Digite os tempos como **1:23** (um minuto e 23 segundos) ou **1:23.5** se precisar de meio segundo a mais. Se você não souber o segundo exato, reproduza o vídeo, pause no ponto e toque em **Marcar início aqui** ou **Marcar fim aqui**.',
            'Um GIF pode durar até 30 segundos. Se o trecho for mais longo, são usados os primeiros 30 segundos, e a ferramenta avisa antes de criá-lo.',
          ],
        },
        {
          h2: 'Largura e fluidez',
          body: [
            { ul: [
              '**320 px**: o mais leve, para chats e e-mails.',
              '**480 px**: vem selecionado.',
              '**640 px**: mais nítido, mas pesa mais.',
              '**10 quadros/s** vem selecionado; **15 quadros/s** fica mais fluido e pesa mais.',
            ] },
            'A altura é calculada sozinha, sem deformar a imagem. Se o vídeo for mais estreito que a largura escolhida, o GIF mantém a largura do vídeo: ele não é ampliado. Cada quadro usa até 256 cores, o máximo do formato GIF, então degradês suaves podem parecer um pouco escalonados.',
            { tip: 'Um GIF pesa muito mais que um vídeo da mesma duração. Se o seu ficar pesado, encurte o trecho, baixe para 320 px ou deixe em 10 quadros/s. Se o vídeo estiver de lado, endireite-o antes com o [Girar vídeo](/girar-video).' },
          ],
        },
        {
          h2: 'Seu vídeo não sai do seu aparelho',
          body: [
            'O GIF é criado dentro do seu navegador: o vídeo não é enviado a nenhum servidor e o resultado sai sem marca d’água. Se o que você quer é um pedaço do vídeo com som, use o [Cortar áudio ou vídeo](/recortar-audio-video).',
          ],
        },
      ],
      steps: [
        { name: 'Escolha o vídeo', text: 'Acesse docusmart.online/pt/video-para-gif e escolha o vídeo.' },
        { name: 'Marque o trecho', text: 'Digite o início e o fim ou marque-os enquanto o reproduz.' },
        { name: 'Escolha largura e fluidez', text: '320, 480 ou 640 px, e 10 ou 15 quadros por segundo.' },
        { name: 'Crie o GIF', text: 'Toque em Criar GIF e baixe-o.' },
      ],
      faq: [
        ['Quanto o GIF pode durar?', 'Até 30 segundos. Se você escolher um trecho mais longo, são usados os primeiros 30 segundos.'],
        ['O GIF tem som?', 'Não: o formato GIF não guarda som. Para um pedaço com som, corte o vídeo.'],
        ['Ele se repete sozinho?', 'Sim. O GIF se repete sem parar, sem marca d’água.'],
      ],
    },
    'comparar-dos-textos': {
      slug: 'comparar-dois-textos',
      title: 'Como comparar dois textos e encontrar as diferenças, grátis | DocuSmart',
      description:
        'Cole duas versões de um texto e veja o que foi adicionado e o que foi apagado, palavra por palavra ou linha por linha, juntos ou lado a lado. Grátis e sem enviar seus textos.',
      h1: 'Como comparar dois textos',
      lead: 'Devolvem para você um contrato, uma redação ou um e-mail “com umas mudanças” e não dizem quais. Com o Comparar textos você cola as duas versões e vê cada diferença marcada no seu lugar.',
      sections: [
        {
          h2: 'Para que serve',
          body: [
            'Ler duas versões lado a lado procurando o que mudou é lento, e um número ou uma palavra solta passam fácil. A comparação encontra todos, até uma vírgula ou uma letra.',
          ],
        },
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [Comparar textos](/comparar-textos). Cole a versão anterior em **Texto original** e a nova em **Texto modificado**. Você também pode usar **Abrir arquivo** em cada lado para carregar um .txt, um Word (.docx) ou um PDF.',
            'Escolha **Por palavras** ou **Por linhas** e, se quiser, marque **Ignorar maiúsculas**, **Ignorar espaços** ou **Ignorar acentos**. Depois toque em **Comparar textos**.',
            'Em **Diferenças**, o que foi apagado aparece riscado em vermelho e o que foi adicionado, em verde, como na imagem. Acima você verá quantas palavras foram adicionadas e quantas foram apagadas, e a porcentagem de semelhança.',
            { tip: 'Se você colou os textos trocados, **Inverter** troca-os de lugar.' },
          ],
        },
        {
          h2: 'Que opções escolher',
          body: [
            { ul: [
              '**Por palavras**: mostra que palavras mudaram dentro de cada frase. É o melhor para contratos, trabalhos e e-mails.',
              '**Por linhas**: marca as linhas inteiras que mudaram. Serve para listas, dados ou código.',
              '**Ignorar maiúsculas** e **Ignorar espaços**: para que uma mudança de “Pagamento” para “pagamento” ou um espaço a mais não contem como diferença.',
              '**Ignorar acentos**: “Você” e “Voce” contam como iguais. O ñ do espanhol é respeitado, porque é outra letra.',
            ] },
            'Se você já comparou, ao mudar uma opção o resultado se atualiza sozinho. E quando uma palavra muda em poucas letras, por exemplo “contrato” por “contratos”, só a letra que mudou é marcada.',
          ],
        },
        {
          h2: 'Ver e salvar o resultado',
          body: [
            'Em **Visualização**, **Juntos** mostra um único texto com as mudanças marcadas no lugar, e **Lado a lado** coloca as duas versões em colunas, com as linhas numeradas e cada linha alterada diante da sua substituta. Se os textos não tiverem nenhuma diferença, você verá **Os dois textos são iguais.**',
            'Com **Copiar diferenças** você copia o resultado como texto, com o que foi apagado entre [- -] e o que foi adicionado entre {+ +}, para colar em um e-mail ou um documento.',
            { tip: 'Para duas versões de um PDF você também tem o [Comparar PDF](/comparar-pdf), que diz em que página está cada mudança. Se o PDF for digitalizado, ele não tem texto, e o Abrir arquivo avisa para você passá-lo primeiro pelo OCR.' },
          ],
        },
        {
          h2: 'Seus textos não saem do seu aparelho',
          body: [
            'A comparação é feita dentro do seu navegador: os textos não são enviados a nenhum servidor nem ficam salvos. Isso importa com o que mais se costuma comparar, como contratos, propostas ou trabalhos ainda não entregues.',
          ],
        },
      ],
      steps: [
        { name: 'Cole os textos', text: 'Acesse docusmart.online/pt/comparar-textos e cole o original e o modificado, ou abra os arquivos.' },
        { name: 'Escolha as opções', text: 'Por palavras ou por linhas e, se quiser, ignorar maiúsculas, espaços ou acentos.' },
        { name: 'Compare', text: 'Toque em Comparar textos.' },
        { name: 'Confira', text: 'O que foi apagado sai riscado em vermelho e o que foi adicionado, em verde, juntos ou lado a lado.' },
      ],
      faq: [
        ['O que significa a porcentagem de semelhança?', 'É a proporção de palavras que os dois textos têm em comum. 100% é idêntico; quanto mais baixa, mais mudanças há.'],
        ['Posso comparar arquivos do Word ou PDF?', 'Sim: com Abrir arquivo você carrega um .docx ou um PDF com texto em cada lado. Para PDF você também tem o Comparar PDF.'],
        ['Meus textos são enviados a algum servidor?', 'Não. A comparação é feita no seu navegador e os textos não saem do seu aparelho.'],
      ],
    },
  },
  alts: {
    'quitar-la-contrasena-de-un-pdf': [
      'Desbloquear PDF concluído: o PDF protegido e a cópia sem senha lado a lado, com o aviso de que ele já abre sem senha nem restrições e o botão Baixar.',
    ],
    'hacer-una-foto-tamano-documento': [
      'Foto para documento com a medida 3,5 × 4,5 cm, o quadro sobre o rosto, o tamanho de impressão de 413 × 531 px a 300 dpi, o fundo Branco e a folha de 10 × 15 cm com 8 cópias.',
    ],
    'resumir-un-pdf': [
      'Resumir PDF com o resumo de um relatório: quantas palavras ele tinha e quantas ficaram, as palavras-chave, o resumo em tópicos e os botões Copiar, .txt e Word.',
    ],
    'poner-marca-de-agua-a-una-foto': [
      'Marca d’água em imagens com duas fotos na lista, o texto © Seu nome em mosaico, as barras de tamanho e opacidade, a pré-visualização e o botão Aplicar a 2 imagens.',
    ],
    'convertir-un-pdf-a-powerpoint': [
      'PDF para PowerPoint: à esquerda o PDF original de 3 páginas e à direita a apresentação PPTX com o seu peso, sob o título Aqui está sua apresentação do PowerPoint, com o nome do arquivo e o botão Baixar.',
    ],
    'unir-varios-videos-en-uno': [
      'Juntar vídeos com três vídeos na lista (chegada, praia e jantar), setas para subir e descer cada um, a área para adicionar mais arquivos e o botão Juntar vídeos.',
    ],
    'convertir-un-video-en-gif': [
      'Vídeo para GIF com um vídeo carregado, a largura de 480 px e a fluidez de 10 quadros/s selecionadas, o trecho de 0:02 a 0:05 com a sua duração e o botão Criar GIF.',
    ],
    'comparar-dos-textos': [
      'Comparar textos: duas versões de uma cláusula de aluguel e, em Diferenças, trinta riscado em vermelho e sessenta em verde, com o resumo de palavras adicionadas e apagadas, a porcentagem de semelhança e o botão Copiar diferenças.',
    ],
  },
}
