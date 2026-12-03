// Guías del lote 5 (W-101) en portugués de Brasil: textos y textos alternativos de sus capturas.
export default {
  guides: {
    'reducir-el-peso-de-una-foto': {
      slug: 'reduzir-o-peso-de-uma-foto',
      title: 'Como reduzir o peso de uma foto ou imagem, grátis e sem enviar | DocuSmart',
      description:
        'Diminua o peso das suas fotos JPG, PNG, WebP ou HEIC para e-mail, WhatsApp ou um formulário que pede menos de 200 KB. Grátis, em lote e sem enviar nada.',
      h1: 'Como reduzir o peso de uma foto',
      lead: 'Uma foto de celular pode pesar 4 ou 5 MB: demais para um e-mail, uma página da web ou o portal que só aceita arquivos de 200 KB. Aqui você a deixa leve sem que a diferença apareça.',
      sections: [
        {
          h2: 'Para que serve',
          body: [
            'Fotos leves são enviadas mais rápido, ocupam menos espaço no celular e fazem uma página da web carregar antes. Além disso, muitos serviços on-line põem um limite de peso para a foto ou o documento digitalizado, e se você passar dele o sistema não deixa continuar.',
          ],
        },
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [Comprimir imagem](/comprimir-imagen) e toque para escolher uma ou várias imagens: JPG, PNG, WebP, HEIC, GIF ou BMP. Você pode adicionar mais depois; cada uma aparece na lista com o seu peso.',
            'Escolha o **Nível de compressão**, o **Formato** e, se pedirem um peso específico, o **Tamanho máximo**, como na imagem. Depois toque em **Comprimir** (com várias fotos, o botão diz quantas são).',
            'Você verá a foto antes e depois, e quanto ela diminuiu: por exemplo, “De 3,8 MB para 420 KB (89% menos)”. Baixe cada imagem com o seu botão ou, se forem várias, todas juntas em um ZIP.',
          ],
        },
        {
          h2: 'Qual nível escolher',
          body: [
            { ul: [
              '**Baixa**: quase sem diferença visível; mantém o tamanho original da foto.',
              '**Recomendada**: bom equilíbrio; deixa a foto com até 2560 px no lado maior, ideal para enviar ou publicar.',
              '**Máxima**: o mais leve; até 1600 px no lado maior, para e-mail ou WhatsApp.',
              '**Personalizada**: você escolhe a **Qualidade** com uma barra, de 10% a 100%.',
            ] },
            'Se uma foto já estava otimizada e não dá para reduzir mais, o DocuSmart devolve a original em vez de uma cópia que pese o mesmo ou mais.',
          ],
        },
        {
          h2: 'Quando pedem um peso exato',
          body: [
            'Em **Tamanho máximo**, escolha 50 KB, 100 KB, 200 KB, 500 KB ou 1 MB, ou **Outro** para digitar o número de KB que pedem. O DocuSmart primeiro baixa a qualidade e, se não for suficiente, também o tamanho da imagem até caber. Se uma foto não conseguir chegar a esse peso sem estragar demais, ele avisa qual é, para você tentar um limite maior.',
            'Em **Formato**, **Igual ao original** mantém cada imagem no seu formato: um PNG continua PNG, então conserva o fundo transparente. **JPG** é o mais aceito em formulários, e **WebP** pesa ainda menos e serve para páginas da web.',
            { tip: 'Se o que você precisa é de uma medida em pixels (por exemplo, 1080 de largura), use primeiro o [Redimensionar imagem](/redimensionar-imagen) e depois comprima.' },
          ],
        },
        {
          h2: 'Suas fotos não saem do seu aparelho',
          body: [
            'A compressão é feita dentro do seu navegador: as fotos não são enviadas a nenhum servidor. Além disso, ao comprimir, os dados ocultos da foto (EXIF) são removidos, como a localização GPS, que você não precisa mandar para ninguém.',
          ],
        },
      ],
      steps: [
        { name: 'Escolha as fotos', text: 'Acesse docusmart.online/pt/comprimir-imagem e escolha uma ou várias imagens.' },
        { name: 'Escolha o nível', text: 'Baixa, Recomendada, Máxima ou Personalizada e, se pedirem, um tamanho máximo.' },
        { name: 'Comprima', text: 'Toque em Comprimir e compare o antes e o depois.' },
        { name: 'Baixe', text: 'Baixe cada imagem ou todas juntas em um ZIP.' },
      ],
      faq: [
        ['Quanto o peso diminui?', 'Depende da foto. Com o nível Recomendada, uma foto de celular costuma diminuir entre 60% e 90%.'],
        ['Dá para notar a diferença?', 'Com os níveis Baixa e Recomendada, a olho nu quase não. O nível Máxima também reduz as medidas, para 1600 px no lado maior.'],
        ['Posso comprimir várias fotos de uma vez?', 'Sim. Escolha todas: elas são comprimidas com as mesmas opções e você as baixa juntas em um ZIP.'],
      ],
    },
    'recortar-una-foto': {
      slug: 'cortar-uma-foto',
      title: 'Como cortar uma foto em quadrado, 16:9 ou livre, grátis | DocuSmart',
      description:
        'Corte uma foto em 1:1 para o seu perfil, em 16:9 para uma capa ou à mão livre, arrastando o quadro. Grátis, sem perder qualidade e sem enviar a foto.',
      h1: 'Como cortar uma foto',
      lead: 'Tirar o que sobra nas bordas, deixar uma foto quadrada para o seu perfil ou ajustá-la à medida de uma capa: com o Cortar imagem você escolhe o quadro e fica só com essa parte.',
      sections: [
        {
          h2: 'Para que serve',
          body: [
            'Uma foto raramente sai com o enquadramento perfeito: fica um pedaço de mesa, um dedo no canto ou céu demais. E muitas plataformas pedem um formato específico, como a foto de perfil quadrada ou a capa comprida. Cortar deixa você escolher exatamente qual parte aparece e, de quebra, a foto fica mais leve, porque tem menos pixels.',
          ],
        },
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [Cortar imagem](/recortar-imagen) e toque para escolher uma imagem. Você verá o nome e as medidas em pixels e, em cima da foto, um quadro.',
            'Escolha uma **Proporção** ou deixe em **Livre**, e ajuste o quadro arrastando as bordas, os cantos ou o quadro inteiro, como na imagem. Embaixo você verá o tamanho que o resultado terá em pixels. Se errar, **Redefinir** centraliza o quadro de novo.',
            'Toque em **Recortar imagem**. Compare a foto antes e depois e baixe.',
          ],
        },
        {
          h2: 'Qual proporção usar',
          body: [
            { ul: [
              '**1:1** (quadrada): fotos de perfil no WhatsApp, no Instagram e na maioria das redes.',
              '**16:9**: capas, miniaturas de vídeo e telas largas. **9:16** é o mesmo, mas na vertical, para stories.',
              '**4:3** e **3:4**: as das fotos impressas e de muitas câmeras.',
              '**Livre**: o quadro fica com o formato que você quiser, para tirar só uma borda.',
            ] },
            'Com uma proporção fixa, ao mover uma borda a outra se ajusta sozinha para que o formato não mude. Assim você não precisa calcular nada: só move o quadro até que o importante fique dentro, por exemplo o seu rosto no centro da foto de perfil.',
            { tip: 'Se depois você precisar de uma medida exata, como 1080 × 1080 px, corte primeiro em 1:1 e depois use o [Redimensionar imagem](/redimensionar-imagen).' },
          ],
        },
        {
          h2: 'Não perde qualidade',
          body: [
            'Ao cortar, só a parte de fora do quadro é removida: o que você mantém conserva a resolução, sem ser comprimido mais que o necessário. Se o arquivo ainda ficar pesado, você pode reduzir o peso depois com o [Comprimir imagem](/comprimir-imagen).',
          ],
        },
        {
          h2: 'Sua foto não sai do seu aparelho',
          body: [
            'Tudo é feito no seu navegador: a foto não é enviada a nenhum servidor. Os dados ocultos da foto (EXIF), como a localização GPS, também são removidos.',
          ],
        },
      ],
      steps: [
        { name: 'Escolha a foto', text: 'Acesse docusmart.online/pt/cortar-imagem e escolha a imagem.' },
        { name: 'Escolha a proporção', text: 'Livre, 1:1, 16:9 ou outra.' },
        { name: 'Ajuste o quadro', text: 'Arraste as bordas, os cantos ou o quadro inteiro.' },
        { name: 'Corte', text: 'Toque em Recortar imagem e baixe o resultado.' },
      ],
      faq: [
        ['Que proporção uso para uma foto de perfil?', '1:1, a quadrada. Para capas e vídeos, 16:9; para stories, 9:16.'],
        ['Perde qualidade ao cortar?', 'Não: só a parte de fora do quadro é removida, e o resto conserva a resolução.'],
        ['Posso cortar várias fotos de uma vez?', 'Não: o corte é feito foto por foto, porque cada uma precisa do seu próprio quadro.'],
      ],
    },
    'convertir-un-word-a-pdf': {
      slug: 'converter-word-em-pdf',
      title: 'Como converter Word em PDF grátis, sem Office e sem cadastro | DocuSmart',
      description:
        'Transforme um documento do Word (.docx) em PDF com títulos, tabelas, imagens e números de página, no celular ou no computador. Grátis e sem enviar o arquivo.',
      h1: 'Como converter um Word em PDF',
      lead: 'O PDF aparece igual em qualquer aparelho e ninguém o altera sem querer. Por isso é o formato pedido para currículos, trabalhos e processos seletivos. Aqui você converte o seu Word sem ter o Office instalado.',
      sections: [
        {
          h2: 'Para que serve',
          body: [
            'Um documento do Word pode aparecer diferente conforme o programa, a versão ou as fontes do aparelho que o abre: as tabelas saem do lugar, as quebras de página mudam. Um PDF fica fixo. Converta antes de enviar um currículo, entregar um trabalho ou subir um documento em um portal.',
          ],
        },
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [Word para PDF](/word-a-pdf) e toque para selecionar um documento do Word (.docx), ou arraste-o para a página. Ele aparece na lista com o nome e o peso.',
            'Toque em **Converter**. Em poucos segundos você verá **Assim ficou seu PDF**, com a prévia do resultado ao lado do documento original, como na imagem.',
            'Confira as páginas, mude o nome se quiser e toque em **Baixar**, ou envie direto com **Compartilhar**, **Google Drive** ou **Dropbox**.',
          ],
        },
        {
          h2: 'O que é mantido',
          body: [
            { ul: [
              '**Página**: o tamanho, as margens, o cabeçalho e o rodapé com o número da página.',
              '**Texto**: os títulos, as cores, o realce, os recuos e o espaçamento entre linhas.',
              '**Listas e tabelas**: os marcadores e a numeração, e as tabelas com suas larguras, células mescladas e fundos.',
              '**Imagens**: no seu tamanho.',
            ] },
            'O texto usa fontes livres com as mesmas medidas da Calibri e da Times New Roman, então as linhas e as páginas quebram quase no mesmo lugar. Gráficos, SmartArt e imagens que flutuam em volta do texto podem ficar diferentes: confira essas páginas na prévia.',
            { tip: 'Só funciona com .docx (Word 2007 em diante). Se o seu arquivo é um .doc antigo, abra-o no Word e salve como .docx.' },
          ],
        },
        {
          h2: 'E o contrário',
          body: [
            'Se você tem um PDF e precisa editá-lo no Word, use o [PDF para Word](/pdf-a-word). E se o PDF que ficou pesa demais para um e-mail ou um portal, reduza o peso com o [Comprimir PDF](/comprimir-pdf).',
          ],
        },
        {
          h2: 'Seu documento não sai do seu aparelho',
          body: [
            'A conversão é feita dentro do seu navegador: o documento não é enviado a nenhum servidor. Isso importa com o que quase sempre se converte em PDF, como contratos, currículos ou trabalhos ainda não entregues.',
          ],
        },
      ],
      steps: [
        { name: 'Escolha o Word', text: 'Acesse docusmart.online/pt/word-para-pdf e escolha o documento .docx.' },
        { name: 'Converta', text: 'Toque em Converter.' },
        { name: 'Confira', text: 'Veja a prévia do PDF ao lado do original.' },
        { name: 'Baixe', text: 'Baixe o PDF ou compartilhe.' },
      ],
      faq: [
        ['Fica igual ao Word?', 'Muito parecido: mantém margens, cabeçalhos, tabelas, listas e imagens. Gráficos, SmartArt e imagens flutuantes podem ficar diferentes.'],
        ['Funciona com arquivos .doc?', 'Não: só .docx. Abra o .doc no Word e salve como .docx.'],
        ['Preciso ter o Office?', 'Não. O DocuSmart faz a conversão no seu navegador, no celular ou no computador.'],
      ],
    },
    'convertir-un-excel-a-pdf': {
      slug: 'converter-excel-em-pdf',
      title: 'Como converter Excel em PDF com cada planilha como tabela, grátis | DocuSmart',
      description:
        'Transforme uma pasta de trabalho do Excel (.xlsx) em PDF: cada planilha vira uma tabela com o cabeçalho em todas as páginas. Grátis e sem instalar nada.',
      h1: 'Como converter um Excel em PDF',
      lead: 'Para enviar um orçamento, um inventário ou um relatório que ninguém deve alterar, o melhor é um PDF. Aqui você converte a sua pasta de trabalho do Excel e cada planilha vira uma tabela fácil de ler e imprimir.',
      sections: [
        {
          h2: 'Para que serve',
          body: [
            'Uma planilha pode ser alterada sem querer e, ao abri-la em outro programa, às vezes as colunas não cabem ou a impressão sai cortada. Em PDF os números ficam fixos e aparecem iguais em qualquer aparelho, ideal para mandar um orçamento, uma lista de preços ou um relatório.',
          ],
        },
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [Excel para PDF](/excel-a-pdf) e toque para selecionar uma pasta de trabalho do Excel (.xlsx), ou arraste-a para a página.',
            'Toque em **Converter**. Em poucos segundos você verá **Assim ficou seu PDF**, com a prévia ao lado do arquivo original, como na imagem.',
            'Confira as páginas, mude o nome se quiser e toque em **Baixar**, ou envie direto com **Compartilhar**, **Google Drive** ou **Dropbox**.',
          ],
        },
        {
          h2: 'Como fica cada planilha',
          body: [
            { ul: [
              '**Uma tabela por planilha**: cada planilha da pasta de trabalho vira uma tabela no PDF.',
              '**Cabeçalho em todas as páginas**: se a tabela ocupa várias páginas, a linha de títulos se repete no alto, para você não ter que voltar para ver o que era cada coluna.',
              '**Planilhas largas**: com mais de 6 colunas o PDF usa a página na horizontal e, com mais de 10, uma letra menor, para que tudo caiba.',
              '**Números**: são salvos os valores (os resultados das fórmulas), com os números alinhados à direita.',
            ] },
            'As cores, as bordas e os gráficos do Excel não são incluídos: o PDF mostra os dados em uma tabela limpa.',
            { tip: 'Se uma planilha tem colunas demais, copie antes para outra planilha só as que você precisa mostrar. O PDF ficará muito mais fácil de ler.' },
          ],
        },
        {
          h2: 'Outras conversões do Excel',
          body: [
            'Se você tem a tabela em um PDF e precisa dela no Excel para somar ou filtrar, use o [PDF para Excel](/pdf-a-excel). E se um programa ou uma plataforma pede os dados em CSV, use o [Excel para CSV](/excel-a-csv).',
          ],
        },
        {
          h2: 'Seus dados não saem do seu aparelho',
          body: [
            'A conversão é feita dentro do seu navegador: a pasta de trabalho não é enviada a nenhum servidor. Isso importa com o que uma planilha costuma ter, como preços, folhas de pagamento ou dados de clientes.',
          ],
        },
      ],
      steps: [
        { name: 'Escolha o Excel', text: 'Acesse docusmart.online/pt/excel-para-pdf e escolha a pasta de trabalho .xlsx.' },
        { name: 'Converta', text: 'Toque em Converter.' },
        { name: 'Confira', text: 'Veja na prévia como ficou cada planilha.' },
        { name: 'Baixe', text: 'Baixe o PDF ou compartilhe.' },
      ],
      faq: [
        ['E se a planilha for muito larga?', 'Com mais de 6 colunas o PDF usa a página na horizontal e, com mais de 10, uma letra menor.'],
        ['As fórmulas são mantidas?', 'Os resultados delas são mantidos. As cores, as bordas e os gráficos não são incluídos.'],
        ['Funciona com arquivos .xls antigos?', 'Não: só .xlsx. Abra o arquivo no Excel e salve como .xlsx.'],
      ],
    },
    'llenar-un-formulario-pdf': {
      slug: 'preencher-um-formulario-pdf',
      title: 'Como preencher um formulário PDF sem imprimir, grátis | DocuSmart',
      description:
        'Preencha os campos de um formulário PDF no celular ou no computador, salve suas respostas e nivele o PDF para enviar. Grátis e sem enviar seus dados.',
      h1: 'Como preencher um formulário PDF sem imprimir',
      lead: 'Solicitações, inscrições, atualizações cadastrais: muitos formulários chegam em PDF com campos para escrever. Aqui você os preenche na tela, sem imprimir nem digitalizar, e os deixa prontos para enviar.',
      sections: [
        {
          h2: 'Para que serve',
          body: [
            'Imprimir um formulário, preencher à mão e digitalizar leva tempo, e às vezes a letra não dá para entender. Se o PDF tem campos preenchíveis, você pode digitar as respostas direto, conferir se não falta nada e enviar em minutos.',
          ],
        },
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [Preencher formulário PDF](/llenar-formulario-pdf) e toque para selecionar o formulário PDF. O DocuSmart encontra os campos, diz quantos são e os marca na página.',
            'Digite suas respostas na lista de campos, organizada por página, como na imagem. Ao tocar em um quadro da página, o campo dele se abre, e vice-versa. Os obrigatórios têm um asterisco, e embaixo você vê quantos campos já têm resposta.',
            'Se for enviar, marque **Nivelar o formulário** e toque em **Preencher formulário**. Você verá **Assim ficou seu formulário**: confira e baixe.',
            { tip: 'Se faltar algum campo obrigatório, o DocuSmart diz quais antes que você envie o formulário incompleto.' },
          ],
        },
        {
          h2: 'Que campos dá para preencher',
          body: [
            { ul: [
              '**Caixas de texto**: nomes, endereços, datas. Se o campo tem um limite de caracteres, você verá quantos já usou.',
              '**Caixas de seleção**: para marcar ou desmarcar.',
              '**Opções**: você escolhe uma entre várias; com **Limpar a seleção** deixa em branco de novo.',
              '**Listas suspensas**: aparece **— Escolha uma opção —** até você escolher.',
            ] },
            'Funciona com formulários PDF com campos preenchíveis (AcroForm), que são a grande maioria. Se o PDF não tem campos, o DocuSmart avisa, e você pode criá-los com **Criar campos** ou escrever por cima com o [Editar PDF](/editar-pdf).',
          ],
        },
        {
          h2: 'Nivelar, salvar e preencher de novo',
          body: [
            '**Nivelar** transforma as respostas em parte fixa do documento: elas aparecem iguais em qualquer leitor e não podem mais ser alteradas. É o recomendado para enviar. Se você não nivelar, o formulário continua editável e você pode completá-lo depois, aqui ou em qualquer leitor de PDF.',
            'Com **Salvar respostas** você baixa um arquivo com o que digitou e, com **Carregar respostas**, coloca tudo de volta no mesmo formulário. É útil para formulários que você preenche todo mês ou todo semestre. Se também for preciso assinar, faça isso depois com o [Assinar PDF](/firmar-pdf).',
          ],
        },
        {
          h2: 'Seus dados não saem do seu aparelho',
          body: [
            'O formulário e suas respostas são processados dentro do seu navegador; nada é enviado a um servidor. Isso importa, porque um formulário costuma pedir o número do seu documento, o seu endereço ou dados de saúde.',
          ],
        },
      ],
      steps: [
        { name: 'Abra o formulário', text: 'Acesse docusmart.online/pt/preencher-formulario-pdf e escolha o PDF.' },
        { name: 'Digite suas respostas', text: 'Preencha cada campo; os obrigatórios têm asterisco.' },
        { name: 'Nivele', text: 'Marque Nivelar o formulário se for enviá-lo.' },
        { name: 'Salve', text: 'Toque em Preencher formulário e baixe o PDF.' },
      ],
      faq: [
        ['O que significa nivelar?', 'Que as respostas ficam fixas no documento e não podem mais ser alteradas. Sem nivelar, o formulário continua editável.'],
        ['O que faço se o PDF não tem campos?', 'Você pode criá-los com Criar campos ou escrever por cima com o Editar PDF.'],
        ['Posso continuar preenchendo depois?', 'Sim, se não nivelar. Você também pode salvar suas respostas em um arquivo e carregá-las de novo.'],
      ],
    },
    'sacar-las-imagenes-de-un-pdf': {
      slug: 'extrair-as-imagens-de-um-pdf',
      title: 'Como extrair as imagens de um PDF na qualidade original | DocuSmart',
      description:
        'Extraia as fotos, logos e gráficos de um PDF, cada um separado e sem perder qualidade. Escolha quais quer e baixe em um ZIP. Grátis e sem enviar nada.',
      h1: 'Como extrair as imagens de um PDF',
      lead: 'A foto de um produto em um catálogo, o logo de um documento, uma planta dentro de um relatório: com o Extrair imagens você as tira exatamente como estão no PDF, sem prints borrados.',
      sections: [
        {
          h2: 'Para que serve',
          body: [
            'Um print perde resolução e leva junto o que está em volta. Extrair a imagem dá a você o arquivo original que foi colocado dentro do PDF, no tamanho real, pronto para usar em uma apresentação, uma página da web ou uma publicação. E se o PDF tem muitas fotos, você tira todas de uma vez em vez de capturá-las uma por uma.',
          ],
        },
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [Extrair imagens de um PDF](/extraer-imagenes-pdf) e toque para selecionar um PDF. Você verá uma prévia das páginas.',
            'Toque em **Buscar imagens**. Aparecem todas as fotos e gráficos que ele contém, cada um com a página de onde vem, as medidas, o formato e o peso, como na imagem.',
            'Toque nas que quiser para escolhê-las, ou use **Selecionar todas**. Baixe uma por uma com o botão de cada uma ou todas as escolhidas juntas em um ZIP.',
          ],
        },
        {
          h2: 'Qualidade e enfeites',
          body: [
            { ul: [
              '**Fotos JPEG**: saem idênticas às originais, copiadas como estão.',
              '**As demais**: são salvas em PNG, que não perde qualidade.',
              '**Imagens pequenas**: a opção de omitir ícones, marcadores e enfeites com menos de 40 px já vem marcada, para que não encham a lista. Desmarque se você procura justamente um ícone.',
            ] },
            'Se alguma imagem usa um formato pouco comum que o navegador não consegue converter (JPEG 2000, fax ou JBIG2), o DocuSmart avisa quantas são. Acima dos resultados ele também diz quantas imagens serão salvas no ZIP.',
            { tip: 'Não aparece nada? Se o PDF é um documento digitalizado, cada página é uma única imagem grande: para isso, use o [PDF para JPG](/pdf-a-jpg).' },
          ],
        },
        {
          h2: 'Só as fotos ou a página inteira?',
          body: [
            'O Extrair imagens tira só o que está dentro, sem o texto. Se você quer a página completa como imagem, com o layout, use o [PDF para JPG](/pdf-a-jpg). E se as fotos que você extraiu pesam muito, reduza o peso com o [Comprimir imagem](/comprimir-imagen).',
          ],
        },
        {
          h2: 'Seu PDF não sai do seu aparelho',
          body: [
            'Tudo é feito dentro do seu navegador: o PDF não é enviado a nenhum servidor. Respeite os direitos autorais: use imagens de documentos seus ou que você tenha permissão para usar.',
          ],
        },
      ],
      steps: [
        { name: 'Escolha o PDF', text: 'Acesse docusmart.online/pt/extrair-imagens-pdf e escolha o arquivo.' },
        { name: 'Busque as imagens', text: 'Toque em Buscar imagens.' },
        { name: 'Escolha as que quer', text: 'Toque nelas ou use Selecionar todas.' },
        { name: 'Baixe', text: 'Uma por uma ou todas juntas em um ZIP.' },
      ],
      faq: [
        ['As imagens perdem qualidade?', 'Não. As fotos JPEG saem idênticas às originais e as demais são salvas em PNG, que não perde qualidade.'],
        ['Por que não aparece nada em um PDF digitalizado?', 'Porque cada página digitalizada é uma única imagem. Para isso, use o PDF para JPG.'],
        ['Qual é a diferença para o PDF para JPG?', 'O PDF para JPG transforma cada página inteira em uma imagem; o Extrair imagens tira só as fotos e os gráficos que estão dentro.'],
      ],
    },
    'leer-un-codigo-qr': {
      slug: 'ler-um-codigo-qr',
      title: 'Como ler um código QR com a câmera ou a partir de uma foto | DocuSmart',
      description:
        'Leia um código QR com a câmera do celular ou do computador, ou a partir de uma foto, um print ou um PDF. Mostra aonde ele leva antes de abrir. Grátis e sem app.',
      h1: 'Como ler um código QR',
      lead: 'Um QR em um cartaz, na mesa de um restaurante ou em um print que mandaram para você no chat: aqui você o lê no navegador, sem instalar um aplicativo, e vê o que ele contém antes de abrir qualquer coisa.',
      sections: [
        {
          h2: 'Para que serve',
          body: [
            'Nem todo celular lê QR pela câmera, e um computador quase nunca. Além disso, muitas vezes o código não está na sua frente, e sim em uma foto, um print ou um PDF. Com o Ler código QR você o lê em qualquer um desses casos.',
          ],
        },
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [Ler código QR](/leer-codigo-qr). Em **Câmera**, toque em **Abrir câmera** e aponte para o código; na primeira vez, o navegador pede permissão para usá-la. Em **De uma imagem**, toque em **Escolher imagem ou PDF** e escolha a foto, o print ou o documento.',
            'O código é lido sozinho. Você verá que tipo de dado é (**URL**, **Texto**, **Wi-Fi**, **Contato**, **E-mail**, **Telefone** e outros) e o conteúdo, como na imagem.',
            'Use o botão que corresponder: **Abrir link**, **Copiar**, **Copiar senha** de uma rede Wi-Fi ou **Salvar contato (.vcf)**. Para ler outro, toque em **Ler outro QR**.',
            { tip: 'Você também pode colar um print com um QR (Ctrl+V) sem salvá-lo antes como arquivo.' },
          ],
        },
        {
          h2: 'Antes de abrir um link',
          body: [
            'Um QR pode levar a qualquer página, por isso o DocuSmart nunca a abre sozinho. Primeiro ele mostra **Este link leva a:** com o nome do site, para você conferir se é o que espera, e avisa se o link não é criptografado (http) ou se o domínio usa letras de outros alfabetos que podem imitar outro site.',
            { ul: [
              'Desconfie de QR colados por cima de outros em lugares públicos.',
              'Não digite senhas nem dados de pagamento em uma página que você abriu por um QR se não tiver certeza de que é a correta.',
            ] },
          ],
        },
        {
          h2: 'Wi-Fi, contatos e QR protegidos',
          body: [
            'Com um QR de **Wi-Fi** você vê o nome da rede e pode copiar a senha; o navegador não consegue se conectar por você, então cole a senha nas configurações de Wi-Fi. Se o código foi criado com o DocuSmart e tem senha, ele pede essa senha para mostrar o conteúdo. Para fazer os seus próprios códigos, use o [Criar e ler códigos QR](/crear-codigo-qr).',
          ],
        },
        {
          h2: 'A imagem não sai do seu aparelho',
          body: [
            'O código é lido dentro do seu navegador: nem a imagem da câmera nem as suas fotos são enviadas a nenhum servidor. Os QR que você lê ficam no histórico, que é salvo só neste navegador.',
          ],
        },
      ],
      steps: [
        { name: 'Abra o leitor', text: 'Acesse docusmart.online/pt/ler-codigo-qr.' },
        { name: 'Escolha a origem', text: 'Câmera para apontar para o código, ou De uma imagem para uma foto, um print ou um PDF.' },
        { name: 'Confira o conteúdo', text: 'Veja o tipo de dado e, se for um link, a que site ele leva.' },
        { name: 'Use', text: 'Abra o link, copie o texto ou salve o contato.' },
      ],
      faq: [
        ['Preciso instalar um aplicativo?', 'Não. Funciona no navegador do celular ou do computador.'],
        ['Posso ler um QR que está em uma foto ou em um PDF?', 'Sim. Escolha De uma imagem e selecione a foto, o print ou o PDF, ou cole o print com Ctrl+V.'],
        ['É seguro abrir o link de um QR?', 'Antes de abrir, mostramos a que site ele leva. Desconfie dos que pedem seus dados ou pagamentos.'],
      ],
    },
    'abrir-un-archivo-rar-o-zip': {
      slug: 'abrir-um-arquivo-rar-ou-zip',
      title: 'Como abrir um arquivo RAR, ZIP ou 7Z sem instalar programas | DocuSmart',
      description:
        'Descompacte arquivos RAR, ZIP, 7Z, TAR ou GZ no navegador, inclusive com senha. Escolha o que extrair e baixe. Grátis, sem instalar nada e sem enviar o arquivo.',
      h1: 'Como abrir um arquivo RAR ou ZIP',
      lead: 'Mandaram um RAR ou um ZIP para você e o seu celular ou o computador do trabalho não abre. Aqui você o descompacta no navegador, vê o que tem dentro e tira só o que precisa.',
      sections: [
        {
          h2: 'Para que serve',
          body: [
            'Os arquivos compactados juntam muitos documentos em um só, mas para usá-los é preciso abri-los. Em um celular ou em um computador onde você não pode instalar programas, isso costuma ser um problema, principalmente com RAR e 7Z.',
          ],
        },
        {
          h2: 'Passo a passo',
          body: [
            'Abra o [Descompactar RAR, ZIP e 7Z](/descomprimir-archivos) e toque para abrir um arquivo compactado: ZIP, RAR, 7Z, TAR, GZ, ISO, CAB e outros. Se ele estiver dividido em várias partes (.001, .002…), escolha todas de uma vez.',
            'Você verá a lista de arquivos que ele contém, com o peso de cada um, como na imagem. Todos vêm marcados: desmarque os que não quiser, ou use **Todos** e **Nenhum**.',
            'Toque em **Extrair arquivos** (ou **Extrair 3 escolhidos**, se não quiser todos). Baixe cada arquivo com o seu botão ou todos juntos em um ZIP, com as pastas. PDFs, imagens e textos podem ser vistos antes com o ícone do olho.',
          ],
        },
        {
          h2: 'Se tiver senha',
          body: [
            'Se o arquivo estiver protegido, o DocuSmart avisa com **Este arquivo tem senha** e pede a **Senha** antes de extraí-lo. Nos 7Z que também escondem os nomes dos arquivos, ele pede a senha primeiro para poder mostrar a lista.',
            { tip: 'Se a senha não estiver correta, ele avisa e você pode digitá-la de novo. Confira maiúsculas e minúsculas: elas fazem diferença.' },
          ],
        },
        {
          h2: 'Que formatos ele abre',
          body: [
            { ul: [
              '**ZIP**: o mais comum; o Windows e os celulares também o abrem.',
              '**RAR** (inclusive RAR5) e **7Z**: os que normalmente precisam do WinRAR ou do 7-Zip.',
              '**TAR**, **GZ**, **BZ2**, **XZ** e **TAR.GZ**: frequentes em downloads de programas e backups.',
            ] },
            'O motor é o 7-Zip, o mesmo do aplicativo para computador. Se o arquivo for muito grande, lembre que tudo é processado na memória do navegador. Para fazer o caminho inverso e juntar arquivos em um ZIP, use o [Compactar arquivos (ZIP e 7Z)](/comprimir-archivos).',
          ],
        },
        {
          h2: 'Seus arquivos não saem do seu aparelho',
          body: [
            'Tudo é descompactado dentro do seu navegador: o arquivo não é enviado a nenhum servidor. Só o abra se souber de onde vem: um arquivo compactado pode conter programas, e isso não muda por abri-lo aqui.',
          ],
        },
      ],
      steps: [
        { name: 'Escolha o arquivo', text: 'Acesse docusmart.online/pt/descompactar-arquivos e escolha o RAR, ZIP ou 7Z.' },
        { name: 'Digite a senha', text: 'Só se o arquivo tiver uma.' },
        { name: 'Escolha o que extrair', text: 'Deixe marcados os arquivos que você quer.' },
        { name: 'Extraia', text: 'Toque em Extrair arquivos e baixe.' },
      ],
      faq: [
        ['Que formatos posso abrir?', 'RAR (inclusive RAR5), ZIP, 7Z, TAR, GZ, BZ2, XZ e TAR.GZ, entre outros.'],
        ['Funciona com arquivos com senha?', 'Sim, se você souber a senha.'],
        ['Posso criar um RAR?', 'Não: o formato RAR é proprietário. Para criar um novo, use ZIP ou 7Z no Compactar arquivos.'],
      ],
    },
  },
  alts: {
    'reducir-el-peso-de-una-foto': [
      'Comprimir imagem com duas fotos na lista, o nível Recomendada, o formato Igual ao original, o tamanho máximo de 200 KB selecionado e o botão Comprimir 2 imagens.',
    ],
    'recortar-una-foto': [
      'Cortar imagem com a proporção 1:1 selecionada, o quadro quadrado sobre a foto de um documento, o resultado de 1200 × 1200 px, o botão Redefinir e o botão Recortar imagem.',
    ],
    'convertir-un-word-a-pdf': [
      'Word para PDF: o relatório de andamento antes e depois, com o título, os marcadores, uma tabela com cabeçalho azul e o número da página no rodapé, já convertido em um PDF de 1 página.',
    ],
    'convertir-un-excel-a-pdf': [
      'Excel para PDF: um orçamento com as colunas Produto, Quantidade, Preço unitário e Total, convertido em uma tabela em um PDF de 1 página com os números alinhados à direita.',
    ],
    'llenar-un-formulario-pdf': [
      'Preencher formulário PDF: a página com os campos marcados e, ao lado, o nome, o número do documento e a cidade já preenchidos, o aviso de que falta o e-mail, a opção Nivelar e o botão Preencher formulário.',
    ],
    'sacar-las-imagenes-de-un-pdf': [
      'Extrair imagens com a foto encontrada na página 1, de 1200×1600 em JPG, selecionada para baixar.',
    ],
    'leer-un-codigo-qr': [
      'Ler QR de uma imagem: o código lido é uma URL, https://docusmart.online, com o aviso Este link leva a: docusmart.online e os botões Abrir link e Copiar.',
    ],
    'abrir-un-archivo-rar-o-zip': [
      'Descompactar RAR, ZIP e 7Z com documentos.zip aberto: 5 de 5 arquivos selecionados, entre eles uma pasta de fotos e dois PDFs, os botões Todos e Nenhum, e o botão Extrair arquivos.',
    ],
  },
}
