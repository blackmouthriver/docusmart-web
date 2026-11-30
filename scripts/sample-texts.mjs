// Muestras de las capturas de guías en cada idioma (W-101): un inventario en CSV, un texto corto sobre
// el agua y una presentación. Todo inventado. El español sale de scripts/screenshots.mjs.
import { strFromU8, strToU8, unzipSync, zipSync } from 'fflate'

/** [encabezados, productos, proveedores, precios, separador de columnas]. */
const CSV = {
  es: [['Código', 'Producto', 'Cantidad', 'Precio', 'Proveedor'], ['Cuaderno argollado', 'Lápiz negro N.° 2', 'Resma carta', 'Carpeta plástica', 'Marcador borrable', 'Borrador de nata'], ['Papelería Central', 'Distribuidora Andina', 'Útiles del Norte'], ['6.500', '900', '18.900', '2.300', '3.800', '700'], ';'],
  en: [['Code', 'Product', 'Quantity', 'Price', 'Supplier'], ['Spiral notebook', 'No. 2 pencil', 'Ream of paper', 'Plastic folder', 'Whiteboard marker', 'Eraser'], ['Central Stationery', 'Valley Supplies', 'North Office'], ['3.50', '0.40', '7.90', '1.25', '1.80', '0.60'], ','],
  pt: [['Código', 'Produto', 'Quantidade', 'Preço', 'Fornecedor'], ['Caderno espiral', 'Lápis preto nº 2', 'Resma de papel', 'Pasta plástica', 'Marcador de quadro', 'Borracha'], ['Papelaria Central', 'Distribuidora do Vale', 'Escritório Norte'], ['12,50', '1,20', '28,90', '4,50', '6,80', '1,50'], ';'],
  fr: [['Code', 'Produit', 'Quantité', 'Prix', 'Fournisseur'], ['Cahier à spirale', 'Crayon noir HB', 'Ramette de papier', 'Chemise plastique', 'Feutre effaçable', 'Gomme'], ['Papeterie Centrale', 'Fournitures du Val', 'Bureau du Nord'], ['3,20', '0,45', '5,90', '1,10', '1,75', '0,60'], ';'],
  it: [['Codice', 'Prodotto', 'Quantità', 'Prezzo', 'Fornitore'], ['Quaderno a spirale', 'Matita nera HB', 'Risma di carta', 'Cartellina di plastica', 'Pennarello cancellabile', 'Gomma'], ['Cartoleria Centrale', 'Forniture della Valle', 'Ufficio Nord'], ['3,20', '0,45', '5,90', '1,10', '1,75', '0,60'], ';'],
  de: [['Code', 'Produkt', 'Menge', 'Preis', 'Lieferant'], ['Spiralblock', 'Bleistift HB', 'Druckerpapier', 'Sammelmappe', 'Whiteboard-Marker', 'Radiergummi'], ['Schreibwaren Zentral', 'Bürobedarf Tal', 'Büro Nord'], ['3,20', '0,45', '5,90', '1,10', '1,75', '0,60'], ';'],
  ca: [['Codi', 'Producte', 'Quantitat', 'Preu', 'Proveïdor'], ['Llibreta d’espiral', 'Llapis negre núm. 2', 'Paquet de paper', 'Carpeta de plàstic', 'Retolador de pissarra', 'Goma d’esborrar'], ['Papereria Central', 'Subministraments la Vall', 'Oficina Nord'], ['3,20', '0,45', '5,90', '1,10', '1,75', '0,60'], ';'],
  eu: [['Kodea', 'Produktua', 'Kopurua', 'Prezioa', 'Hornitzailea'], ['Kiribildun koadernoa', '2. zk. arkatza', 'Paper-paketea', 'Plastikozko karpeta', 'Arbelerako markatzailea', 'Borragoma'], ['Erdiko Paper-denda', 'Haraneko Hornidurak', 'Iparreko Bulegoa'], ['3,20', '0,45', '5,90', '1,10', '1,75', '0,60'], ';'],
  ru: [['Код', 'Товар', 'Количество', 'Цена', 'Поставщик'], ['Тетрадь на спирали', 'Карандаш чёрный', 'Пачка бумаги', 'Папка пластиковая', 'Маркер для доски', 'Ластик'], ['Центр канцтоваров', 'Офис-Снаб', 'Северный склад'], ['180', '25', '420', '65', '110', '30'], ';'],
  ja: [['コード', '商品', '数量', '価格', '仕入先'], ['リングノート', '鉛筆HB', 'コピー用紙', 'クリアファイル', 'ホワイトボード用マーカー', '消しゴム'], ['中央文具', '谷商事', '北オフィス'], ['350', '60', '700', '120', '180', '80'], ','],
  ko: [['코드', '제품', '수량', '가격', '공급업체'], ['스프링 노트', 'HB 연필', '복사 용지', '플라스틱 파일', '보드 마커', '지우개'], ['중앙문구', '한빛상사', '북부오피스'], ['3500', '500', '8900', '1200', '1800', '700'], ','],
  zh: [['编号', '产品', '数量', '价格', '供应商'], ['线圈笔记本', 'HB 铅笔', '复印纸', '塑料文件夹', '白板笔', '橡皮'], ['中央文具', '山谷商贸', '北方办公'], ['12.5', '1.5', '25.9', '4', '6', '2'], ','],
}
const CODES = ['00125', '00126', '00210', '00211', '00305', '00306']
const QUANTITIES = [40, 120, 15, 60, 35, 80]

export function sampleCsv(lang) {
  const [head, products, suppliers, prices, sep] = CSV[lang]
  return [head, ...products.map((p, i) => [CODES[i], p, QUANTITIES[i], prices[i], suppliers[Math.floor(i / 2)]])].map((r) => r.join(sep)).join('\r\n')
}

const TEXT = {
  en: [
    'Water is the most important resource for life on the planet. Without water there are no crops, no animals and no cities. That is why taking care of water is everyone’s job.',
    'At home we can save water with simple actions: turn off the tap while we brush our teeth, take short showers and fix leaks in time. At school we can help too, by collecting rain to water the plants.',
    'If each family saves a little water every day, by the end of the year the savings are huge. The water we do not waste today is the water we will have tomorrow.',
  ],
  pt: [
    'A água é o recurso mais importante para a vida no planeta. Sem água não há plantações, não há animais e não há cidades. Por isso, cuidar da água é uma tarefa de todos.',
    'Em casa podemos economizar água com gestos simples: fechar a torneira enquanto escovamos os dentes, tomar banhos curtos e consertar vazamentos a tempo. Na escola também podemos ajudar, recolhendo água da chuva para regar as plantas.',
    'Se cada família economiza um pouco de água por dia, no fim do ano a economia é enorme. A água que não gastamos hoje é a água que teremos amanhã.',
  ],
  fr: [
    'L’eau est la ressource la plus importante pour la vie sur la planète. Sans eau, il n’y a ni cultures, ni animaux, ni villes. C’est pourquoi prendre soin de l’eau est l’affaire de tous.',
    'À la maison, nous pouvons économiser l’eau avec des gestes simples : fermer le robinet en se brossant les dents, prendre des douches courtes et réparer les fuites à temps. À l’école aussi, nous pouvons aider en recueillant l’eau de pluie pour arroser les plantes.',
    'Si chaque famille économise un peu d’eau chaque jour, l’économie est énorme à la fin de l’année. L’eau que nous ne gaspillons pas aujourd’hui est l’eau que nous aurons demain.',
  ],
  it: [
    'L’acqua è la risorsa più importante per la vita sul pianeta. Senza acqua non ci sono raccolti, non ci sono animali e non ci sono città. Per questo prendersi cura dell’acqua è compito di tutti.',
    'A casa possiamo risparmiare acqua con gesti semplici: chiudere il rubinetto mentre ci laviamo i denti, fare docce brevi e riparare le perdite in tempo. Anche a scuola possiamo aiutare, raccogliendo l’acqua piovana per annaffiare le piante.',
    'Se ogni famiglia risparmia un po’ d’acqua ogni giorno, a fine anno il risparmio è enorme. L’acqua che non sprechiamo oggi è l’acqua che avremo domani.',
  ],
  de: [
    'Wasser ist die wichtigste Grundlage für das Leben auf der Erde. Ohne Wasser gibt es keine Ernten, keine Tiere und keine Städte. Darum ist es die Aufgabe von uns allen, das Wasser zu schützen.',
    'Zu Hause können wir mit einfachen Mitteln Wasser sparen: den Hahn beim Zähneputzen zudrehen, kurz duschen und Lecks rasch reparieren. Auch in der Schule können wir helfen und Regen sammeln, um die Pflanzen zu gießen.',
    'Wenn jede Familie jeden Tag ein wenig Wasser spart, ist die Ersparnis am Ende des Jahres riesig. Das Wasser, das wir heute nicht verschwenden, ist das Wasser von morgen.',
  ],
  ca: [
    'L’aigua és el recurs més important per a la vida al planeta. Sense aigua no hi ha conreus, no hi ha animals i no hi ha ciutats. Per això cuidar l’aigua és una tasca de tots.',
    'A casa podem estalviar aigua amb gestos senzills: tancar l’aixeta mentre ens rentem les dents, fer dutxes curtes i reparar les fuites a temps. A l’escola també podem ajudar, recollint aigua de pluja per regar les plantes.',
    'Si cada família estalvia una mica d’aigua cada dia, a final d’any l’estalvi és enorme. L’aigua que no gastem avui és l’aigua que tindrem demà.',
  ],
  eu: [
    'Ura da planetako bizitzarako baliabiderik garrantzitsuena. Urik gabe ez dago laborerik, ez dago animaliarik eta ez dago hiririk. Horregatik, ura zaintzea guztion lana da.',
    'Etxean ura aurrez dezakegu keinu errazekin: txorrota itxi hortzak garbitzen ditugun bitartean, dutxa laburrak hartu eta ihesak garaiz konpondu. Ikastetxean ere lagun dezakegu, euri-ura bilduz landareak ureztatzeko.',
    'Familia bakoitzak egunero ur pixka bat aurrezten badu, urte amaieran aurrezpena itzela da. Gaur alferrik galtzen ez dugun ura bihar izango dugun ura da.',
  ],
  ru: [
    'Вода — самый важный ресурс для жизни на планете. Без воды нет урожая, нет животных и нет городов. Поэтому беречь воду — задача каждого.',
    'Дома мы можем экономить воду простыми способами: закрывать кран, пока чистим зубы, недолго принимать душ и вовремя чинить протечки. В школе мы тоже можем помочь: собирать дождевую воду для полива растений.',
    'Если каждая семья будет каждый день экономить немного воды, к концу года экономия станет огромной. Вода, которую мы не тратим сегодня, — это вода, которая будет у нас завтра.',
  ],
  ja: [
    '水は、地球上の生命にとって最も大切な資源です。水がなければ、作物も動物も町もありません。だから、水を大切にすることはみんなの役目です。',
    '家では、簡単な工夫で水を節約できます。歯を磨くあいだは蛇口を閉め、シャワーは短くし、水漏れは早めに直しましょう。学校でも、雨水を集めて植物にやることで協力できます。',
    'どの家庭も毎日少しずつ水を節約すれば、一年の終わりには大きな節約になります。今日むだにしなかった水が、明日の水になるのです。',
  ],
  ko: [
    '물은 지구의 생명에게 가장 중요한 자원입니다. 물이 없으면 농작물도, 동물도, 도시도 없습니다. 그래서 물을 아끼는 일은 우리 모두의 몫입니다.',
    '집에서는 간단한 행동으로 물을 아낄 수 있습니다. 이를 닦는 동안 수도꼭지를 잠그고, 샤워를 짧게 하고, 새는 곳을 제때 고치면 됩니다. 학교에서도 빗물을 모아 식물에 주며 도울 수 있습니다.',
    '모든 가정이 매일 물을 조금씩 아끼면 연말에는 큰 절약이 됩니다. 오늘 낭비하지 않은 물이 내일 우리가 쓸 물입니다.',
  ],
  zh: [
    '水是地球上生命最重要的资源。没有水，就没有庄稼，没有动物，也没有城市。所以，爱护水是每个人的责任。',
    '在家里，我们可以用简单的做法节约用水：刷牙时关上水龙头，缩短淋浴时间，及时修理漏水的地方。在学校，我们也可以收集雨水来浇灌植物。',
    '如果每个家庭每天都节约一点水，到年底就能省下很多。今天没有浪费的水，就是我们明天要用的水。',
  ],
}
export const sampleText = (lang, es) => (lang === 'es' ? es : TEXT[lang].join('\n\n'))

/** Textos de tests/fixtures/office/presentacion.pptx, en el orden en que aparecen. */
const SLIDES_ES = ['Informe trimestral', 'Ventas 2026 - Región Andina', 'Resultados principales', 'Las ventas subieron 12 %', 'Nuevos clientes: 340', 'Bogotá y Medellín lideran', 'Crecimiento del canal en línea', 'Detalle por ciudad', 'Meta cumplida', 'Ciudad', 'Ventas', 'Bogotá', 'Medellín']
const SLIDES = {
  en: ['Quarterly report', 'Sales 2026 - North Region', 'Main results', 'Sales rose 12%', 'New customers: 340', 'Boston and Chicago lead', 'Growth of the online channel', 'Detail by city', 'Goal met', 'City', 'Sales', 'Boston', 'Chicago'],
  pt: ['Relatório trimestral', 'Vendas 2026 - Região Sul', 'Principais resultados', 'As vendas subiram 12%', 'Novos clientes: 340', 'Curitiba e Porto Alegre lideram', 'Crescimento do canal on-line', 'Detalhe por cidade', 'Meta cumprida', 'Cidade', 'Vendas', 'Curitiba', 'Porto Alegre'],
  fr: ['Rapport trimestriel', 'Ventes 2026 - Région Sud', 'Principaux résultats', 'Les ventes ont augmenté de 12 %', 'Nouveaux clients : 340', 'Lyon et Marseille en tête', 'Croissance du canal en ligne', 'Détail par ville', 'Objectif atteint', 'Ville', 'Ventes', 'Lyon', 'Marseille'],
  it: ['Relazione trimestrale', 'Vendite 2026 - Area Nord', 'Risultati principali', 'Le vendite sono salite del 12%', 'Nuovi clienti: 340', 'Torino e Bologna in testa', 'Crescita del canale online', 'Dettaglio per città', 'Obiettivo raggiunto', 'Città', 'Vendite', 'Torino', 'Bologna'],
  de: ['Quartalsbericht', 'Umsatz 2026 - Region Süd', 'Wichtigste Ergebnisse', 'Der Umsatz stieg um 12 %', 'Neue Kunden: 340', 'Köln und Bremen führen', 'Wachstum im Onlinekanal', 'Details nach Stadt', 'Ziel erreicht', 'Stadt', 'Umsatz', 'Köln', 'Bremen'],
  ca: ['Informe trimestral', 'Vendes 2026 - Regió Nord', 'Resultats principals', 'Les vendes han pujat un 12 %', 'Nous clients: 340', 'Girona i Lleida lideren', 'Creixement del canal en línia', 'Detall per ciutat', 'Objectiu complert', 'Ciutat', 'Vendes', 'Girona', 'Lleida'],
  eu: ['Hiruhileko txostena', '2026ko salmentak - Iparraldea', 'Emaitza nagusiak', 'Salmentak % 12 igo dira', 'Bezero berriak: 340', 'Bilbo eta Gasteiz buruan', 'Lineako kanalaren hazkundea', 'Xehetasuna hirika', 'Helburua beteta', 'Hiria', 'Salmentak', 'Bilbo', 'Gasteiz'],
  ru: ['Квартальный отчёт', 'Продажи 2026 — Север', 'Главные результаты', 'Продажи выросли на 12 %', 'Новые клиенты: 340', 'Лидируют Казань и Пермь', 'Рост онлайн-канала', 'Данные по городам', 'Цель достигнута', 'Город', 'Продажи', 'Казань', 'Пермь'],
  ja: ['四半期報告', '2026年 売上 - 北地域', '主な結果', '売上は12%増', '新規顧客：340', '札幌と仙台がトップ', 'オンライン販売の成長', '都市別の詳細', '目標達成', '都市', '売上', '札幌', '仙台'],
  ko: ['분기 보고서', '2026년 매출 - 북부 지역', '주요 결과', '매출 12% 증가', '신규 고객: 340', '서울과 인천이 선두', '온라인 채널 성장', '도시별 상세', '목표 달성', '도시', '매출', '서울', '인천'],
  zh: ['季度报告', '2026 年销售 - 北部地区', '主要成果', '销售额增长 12%', '新客户：340', '北京和天津领先', '线上渠道增长', '各城市明细', '目标达成', '城市', '销售额', '北京', '天津'],
}
/** La portada de la presentación en un idioma (la nombran los textos alternativos). */
export const slideTitle = (lang) => (lang === 'es' ? SLIDES_ES : SLIDES[lang])[0]

export function samplePptx(lang, bytes) {
  if (lang === 'es') return bytes
  const files = unzipSync(new Uint8Array(bytes))
  const texts = new Map(SLIDES_ES.map((t, i) => [t, SLIDES[lang][i]]))
  let found = 0
  for (const [name, data] of Object.entries(files)) {
    if (!/ppt\/slides\/slide\d+\.xml$/.test(name)) continue
    const xml = strFromU8(data).replace(/<a:t>(.*?)<\/a:t>/g, (m, t) => {
      if (!texts.has(t)) return m
      found++
      return `<a:t>${texts.get(t)}</a:t>`
    })
    files[name] = strToU8(xml)
  }
  if (found < SLIDES_ES.length) throw new Error(`presentación de muestra (${lang}): solo ${found} textos traducidos`)
  return Buffer.from(zipSync(files))
}
