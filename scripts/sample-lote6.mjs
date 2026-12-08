// Datos de muestra del lote 6 (W-177) en cada idioma: marca de agua, clips, cláusula e informe (inventados).
//
// - watermark y clips coinciden con las palabras de los textos alternativos (tools/guides/lote6/<lang>.mjs).
//   Los clips se usan como nombre de archivo (`${clip}.webm`): palabras en minúscula, sin espacios.
// - clause: dos versiones de una cláusula de arriendo; cambian los días (treinta → sesenta),
//   la factura (→ electrónica) y el interés (1 % → 1,5 %). En ja/zh el número de días va entre
//   espacios para que el comparador por palabras lo muestre como palabra suelta.
// - report: informe de la biblioteca (5 párrafos) para el resumidor extractivo.

const join = (paragraphs) => paragraphs.join('\n\n')

export const LOTE6_SAMPLES = {
  es: {
    watermark: '© Tu nombre',
    clips: ['llegada', 'playa', 'cena'],
    clause: [
      'Cláusula quinta. El arrendatario pagará el canon mensual dentro de los treinta días siguientes a la entrega de la factura. Si el pago se retrasa, se cobrará un interés de mora del 1 % mensual.',
      'Cláusula quinta. El arrendatario pagará el canon mensual dentro de los sesenta días siguientes a la entrega de la factura electrónica. Si el pago se retrasa, se cobrará un interés de mora del 1,5 % mensual.',
    ],
    report: join([
      'Informe de gestión del primer semestre. Durante el primer semestre, la biblioteca municipal atendió a 18.400 visitantes, un 22 % más que en el mismo periodo del año anterior. El crecimiento se concentró en los fines de semana y en las actividades para niños.',
      'El programa de lectura en familia fue la actividad con más asistencia. Se realizaron 48 sesiones, con un promedio de 35 participantes por sesión. Los padres valoraron sobre todo los horarios de los sábados en la mañana.',
      'La sala de computadores se usó principalmente para tareas escolares y búsqueda de empleo. Los usuarios pidieron más equipos y una conexión a internet más rápida. Por eso, el informe recomienda ampliar la sala con diez equipos nuevos durante el segundo semestre.',
      'El préstamo de libros aumentó un 15 %. Los libros más pedidos fueron las novelas juveniles y los textos de apoyo para el colegio. En cambio, el préstamo de revistas siguió bajando, por lo que se propone reemplazar parte de las suscripciones por libros digitales.',
      'En cuanto al presupuesto, se ejecutó el 47 % de lo asignado para el año. Los mayores gastos fueron la compra de libros nuevos y el mantenimiento del edificio. El informe concluye que la biblioteca va por buen camino y que la prioridad del segundo semestre debe ser la sala de computadores.',
    ]),
  },

  en: {
    watermark: '© Your name',
    clips: ['arrival', 'beach', 'dinner'],
    clause: [
      'Clause five. The tenant shall pay the monthly rent within thirty days of receiving the invoice. If payment is late, default interest of 1% per month will be charged.',
      'Clause five. The tenant shall pay the monthly rent within sixty days of receiving the electronic invoice. If payment is late, default interest of 1.5% per month will be charged.',
    ],
    report: join([
      'First-half management report. During the first half of the year, the municipal library welcomed 18,400 visitors, 22% more than in the same period last year. The growth was concentrated on weekends and in activities for children.',
      'The family reading program was the best-attended activity. There were 48 sessions, with an average of 35 participants per session. Parents especially appreciated the Saturday morning time slots.',
      'The computer room was used mainly for schoolwork and job searching. Users asked for more computers and a faster internet connection. For that reason, the report recommends expanding the room with ten new computers during the second half of the year.',
      'Book lending rose by 15%. The most requested books were young adult novels and school study guides. Magazine lending, on the other hand, kept falling, so the report proposes replacing some of the subscriptions with e-books.',
      "As for the budget, 47% of the year's allocation has been spent. The largest expenses were the purchase of new books and building maintenance. The report concludes that the library is on the right track and that the priority for the second half should be the computer room.",
    ]),
  },

  pt: {
    watermark: '© Seu nome',
    clips: ['chegada', 'praia', 'jantar'],
    clause: [
      'Cláusula quinta. O locatário pagará o aluguel mensal em até trinta dias após o recebimento da fatura. Em caso de atraso no pagamento, serão cobrados juros de mora de 1% ao mês.',
      'Cláusula quinta. O locatário pagará o aluguel mensal em até sessenta dias após o recebimento da fatura eletrônica. Em caso de atraso no pagamento, serão cobrados juros de mora de 1,5% ao mês.',
    ],
    report: join([
      'Relatório de gestão do primeiro semestre. Durante o primeiro semestre, a biblioteca municipal atendeu 18.400 visitantes, 22% a mais que no mesmo período do ano anterior. O crescimento se concentrou nos fins de semana e nas atividades para crianças.',
      'O programa de leitura em família foi a atividade com maior público. Foram realizadas 48 sessões, com média de 35 participantes por sessão. Os pais valorizaram principalmente os horários de sábado de manhã.',
      'A sala de computadores foi usada principalmente para tarefas escolares e busca de emprego. Os usuários pediram mais computadores e uma conexão de internet mais rápida. Por isso, o relatório recomenda ampliar a sala com dez computadores novos durante o segundo semestre.',
      'O empréstimo de livros aumentou 15%. Os livros mais procurados foram os romances juvenis e os livros de apoio escolar. Já o empréstimo de revistas continuou caindo, por isso se propõe substituir parte das assinaturas por livros digitais.',
      'Quanto ao orçamento, foram executados 47% do valor previsto para o ano. Os maiores gastos foram a compra de livros novos e a manutenção do prédio. O relatório conclui que a biblioteca está no caminho certo e que a prioridade do segundo semestre deve ser a sala de computadores.',
    ]),
  },

  fr: {
    watermark: '© Votre nom',
    clips: ['arrivée', 'plage', 'dîner'],
    clause: [
      'Article cinq. Le locataire paiera le loyer mensuel dans les trente jours suivant la réception de la facture. En cas de retard de paiement, des intérêts de retard de 1 % par mois seront appliqués.',
      'Article cinq. Le locataire paiera le loyer mensuel dans les soixante jours suivant la réception de la facture électronique. En cas de retard de paiement, des intérêts de retard de 1,5 % par mois seront appliqués.',
    ],
    report: join([
      "Rapport de gestion du premier semestre. Au cours du premier semestre, la bibliothèque municipale a accueilli 18 400 visiteurs, soit 22 % de plus qu'à la même période l'année précédente. La hausse s'est concentrée sur les week-ends et sur les activités pour enfants.",
      "Le programme de lecture en famille a été l'activité la plus fréquentée. Au total, 48 séances ont eu lieu, avec en moyenne 35 participants par séance. Les parents ont surtout apprécié les créneaux du samedi matin.",
      "La salle informatique a surtout servi aux devoirs scolaires et à la recherche d'emploi. Les usagers ont demandé plus d'ordinateurs et une connexion internet plus rapide. C'est pourquoi le rapport recommande d'agrandir la salle avec dix nouveaux ordinateurs au second semestre.",
      'Le prêt de livres a augmenté de 15 %. Les livres les plus demandés ont été les romans jeunesse et les manuels de soutien scolaire. En revanche, le prêt de magazines a continué de baisser, si bien que le rapport propose de remplacer une partie des abonnements par des livres numériques.',
      "Côté budget, 47 % des crédits de l'année ont été dépensés. Les principales dépenses ont été l'achat de nouveaux livres et l'entretien du bâtiment. Le rapport conclut que la bibliothèque est sur la bonne voie et que la priorité du second semestre doit être la salle informatique.",
    ]),
  },

  it: {
    watermark: '© Il tuo nome',
    clips: ['arrivo', 'spiaggia', 'cena'],
    clause: [
      "Clausola quinta. Il conduttore pagherà il canone mensile entro trenta giorni dal ricevimento della fattura. In caso di ritardo nel pagamento, sarà applicato un interesse di mora dell'1% mensile.",
      "Clausola quinta. Il conduttore pagherà il canone mensile entro sessanta giorni dal ricevimento della fattura elettronica. In caso di ritardo nel pagamento, sarà applicato un interesse di mora dell'1,5% mensile.",
    ],
    report: join([
      "Relazione di gestione del primo semestre. Nel primo semestre la biblioteca comunale ha accolto 18.400 visitatori, il 22% in più rispetto allo stesso periodo dell'anno precedente. La crescita si è concentrata nei fine settimana e nelle attività per bambini.",
      "Il programma di lettura in famiglia è stato l'attività più frequentata. Si sono svolti 48 incontri, con una media di 35 partecipanti per incontro. I genitori hanno apprezzato soprattutto gli orari del sabato mattina.",
      "L'aula informatica è stata usata soprattutto per i compiti scolastici e la ricerca di lavoro. Gli utenti hanno chiesto più computer e una connessione internet più veloce. Per questo la relazione raccomanda di ampliare l'aula con dieci nuovi computer nel secondo semestre.",
      'Il prestito di libri è aumentato del 15%. I libri più richiesti sono stati i romanzi per ragazzi e i testi di supporto per la scuola. Il prestito di riviste, invece, ha continuato a calare, quindi si propone di sostituire parte degli abbonamenti con libri digitali.',
      "Quanto al bilancio, è stato speso il 47% dello stanziamento annuale. Le spese maggiori sono state l'acquisto di nuovi libri e la manutenzione dell'edificio. La relazione conclude che la biblioteca è sulla buona strada e che la priorità del secondo semestre deve essere l'aula informatica.",
    ]),
  },

  de: {
    watermark: '© Dein Name',
    clips: ['ankunft', 'strand', 'abendessen'],
    clause: [
      'Klausel fünf. Der Mieter zahlt die monatliche Miete innerhalb von dreißig Tagen nach Erhalt der Rechnung. Bei Zahlungsverzug werden Verzugszinsen von 1 % pro Monat berechnet.',
      'Klausel fünf. Der Mieter zahlt die monatliche Miete innerhalb von sechzig Tagen nach Erhalt der elektronischen Rechnung. Bei Zahlungsverzug werden Verzugszinsen von 1,5 % pro Monat berechnet.',
    ],
    report: join([
      'Tätigkeitsbericht für das erste Halbjahr. Im ersten Halbjahr besuchten 18.400 Menschen die Stadtbibliothek, 22 % mehr als im gleichen Zeitraum des Vorjahres. Der Zuwachs konzentrierte sich auf die Wochenenden und die Angebote für Kinder.',
      'Das Programm „Lesen in der Familie“ war die am besten besuchte Veranstaltung. Es fanden 48 Termine statt, mit durchschnittlich 35 Teilnehmenden pro Termin. Die Eltern schätzten vor allem die Termine am Samstagvormittag.',
      'Der Computerraum wurde vor allem für Hausaufgaben und die Jobsuche genutzt. Die Nutzerinnen und Nutzer wünschten sich mehr Rechner und eine schnellere Internetverbindung. Deshalb empfiehlt der Bericht, den Raum im zweiten Halbjahr um zehn neue Computer zu erweitern.',
      'Die Buchausleihe stieg um 15 %. Am häufigsten ausgeliehen wurden Jugendromane und Lernhilfen für die Schule. Die Ausleihe von Zeitschriften ging dagegen weiter zurück, daher wird vorgeschlagen, einen Teil der Abonnements durch E-Books zu ersetzen.',
      'Beim Budget wurden 47 % der für das Jahr bewilligten Mittel ausgegeben. Die größten Ausgaben waren der Kauf neuer Bücher und die Instandhaltung des Gebäudes. Der Bericht kommt zu dem Schluss, dass die Bibliothek auf einem guten Weg ist und der Computerraum im zweiten Halbjahr Vorrang haben sollte.',
    ]),
  },

  ca: {
    watermark: '© El teu nom',
    clips: ['arribada', 'platja', 'sopar'],
    clause: [
      "Clàusula cinquena. L'arrendatari pagarà la renda mensual dins dels trenta dies següents al lliurament de la factura. Si el pagament es retarda, es cobrarà un interès de demora de l'1 % mensual.",
      "Clàusula cinquena. L'arrendatari pagarà la renda mensual dins dels seixanta dies següents al lliurament de la factura electrònica. Si el pagament es retarda, es cobrarà un interès de demora de l'1,5 % mensual.",
    ],
    report: join([
      "Informe de gestió del primer semestre. Durant el primer semestre, la biblioteca municipal va atendre 18.400 visitants, un 22 % més que en el mateix període de l'any anterior. El creixement es va concentrar en els caps de setmana i en les activitats per a infants.",
      "El programa de lectura en família va ser l'activitat amb més assistència. Es van fer 48 sessions, amb una mitjana de 35 participants per sessió. Els pares van valorar sobretot els horaris de dissabte al matí.",
      "La sala d'ordinadors es va fer servir principalment per a deures escolars i recerca de feina. Els usuaris van demanar més equips i una connexió a internet més ràpida. Per això, l'informe recomana ampliar la sala amb deu equips nous durant el segon semestre.",
      "El préstec de llibres va augmentar un 15 %. Els llibres més demanats van ser les novel·les juvenils i els llibres de suport per a l'escola. En canvi, el préstec de revistes va continuar baixant, de manera que es proposa substituir part de les subscripcions per llibres digitals.",
      "Pel que fa al pressupost, s'ha executat el 47 % del que s'havia assignat per a l'any. Les despeses més grans van ser la compra de llibres nous i el manteniment de l'edifici. L'informe conclou que la biblioteca va per bon camí i que la prioritat del segon semestre ha de ser la sala d'ordinadors.",
    ]),
  },

  eu: {
    watermark: '© Zure izena',
    clips: ['iritsiera', 'hondartza', 'afaria'],
    clause: [
      'Bosgarren klausula. Errentariak hileko errenta ordainduko du faktura jaso eta hurrengo hogeita hamar egunen barruan. Ordainketa atzeratzen bada, hileko %1eko berandutze-interesa kobratuko da.',
      'Bosgarren klausula. Errentariak hileko errenta ordainduko du faktura elektronikoa jaso eta hurrengo hirurogei egunen barruan. Ordainketa atzeratzen bada, hileko %1,5eko berandutze-interesa kobratuko da.',
    ],
    report: join([
      'Lehen seihilekoaren kudeaketa-txostena. Lehen seihilekoan, udal liburutegiak 18.400 bisitari hartu zituen, aurreko urteko aldi berean baino %22 gehiago. Hazkundea asteburuetan eta haurrentzako jardueretan kontzentratu zen.',
      'Familian irakurtzeko programa izan zen jende gehien erakarri zuen jarduera. 48 saio egin ziren, saioko batez beste 35 parte-hartzailerekin. Gurasoek batez ere larunbat goizeetako ordutegiak baloratu zituzten.',
      'Ordenagailu-gela batez ere eskolako lanetarako eta lana bilatzeko erabili zen. Erabiltzaileek ekipo gehiago eta Interneteko konexio azkarragoa eskatu zituzten. Horregatik, txostenak gela hamar ekipo berrirekin handitzea gomendatzen du bigarren seihilekoan.',
      'Liburu-maileguak %15 egin zuen gora. Gehien eskatutako liburuak gazte-eleberriak eta eskolarako laguntza-testuak izan ziren. Aldiz, aldizkarien maileguak behera egiten jarraitu zuen; beraz, harpidetzen zati bat liburu digitalekin ordeztea proposatzen da.',
      'Aurrekontuari dagokionez, urterako esleitutakoaren %47 gauzatu da. Gastu handienak liburu berriak erostea eta eraikinaren mantentze-lanak izan ziren. Txostenak ondorioztatzen du liburutegia bide onetik doala eta bigarren seihilekoko lehentasuna ordenagailu-gela izan behar dela.',
    ]),
  },

  ru: {
    watermark: '© Ваше имя',
    clips: ['приезд', 'пляж', 'ужин'],
    clause: [
      'Пункт пятый. Срок оплаты ежемесячной арендной платы — тридцать дней с даты получения счёта. При просрочке платежа начисляются пени в размере 1 % в месяц.',
      'Пункт пятый. Срок оплаты ежемесячной арендной платы — шестьдесят дней с даты получения электронного счёта. При просрочке платежа начисляются пени в размере 1,5 % в месяц.',
    ],
    report: join([
      'Отчёт о работе за первое полугодие. За первое полугодие муниципальная библиотека приняла 18 400 посетителей — на 22 % больше, чем за тот же период прошлого года. Рост пришёлся в основном на выходные дни и мероприятия для детей.',
      'Самым посещаемым мероприятием стала программа семейного чтения. Было проведено 48 занятий, в среднем по 35 участников на каждом. Родители особенно оценили занятия по субботам в утренние часы.',
      'Компьютерный зал использовался в основном для выполнения школьных заданий и поиска работы. Посетители просили больше компьютеров и более быстрый интернет. Поэтому в отчёте рекомендуется расширить зал на десять новых компьютеров во втором полугодии.',
      'Выдача книг выросла на 15 %. Больше всего спрашивали подростковые романы и учебные пособия для школы. Выдача журналов, напротив, продолжала снижаться, поэтому предлагается заменить часть подписок электронными книгами.',
      'Что касается бюджета, израсходовано 47 % средств, выделенных на год. Основные расходы пришлись на покупку новых книг и содержание здания. В отчёте делается вывод, что библиотека движется в правильном направлении и что приоритетом второго полугодия должен стать компьютерный зал.',
    ]),
  },

  ja: {
    watermark: '© あなたの名前',
    clips: ['到着', 'ビーチ', '夕食'],
    clause: [
      '第五条。賃借人は、請求書の受領後 三十 日以内に月額賃料を支払うものとする。支払いが遅れた場合は、月1%の遅延損害金を請求する。',
      '第五条。賃借人は、電子請求書の受領後 六十 日以内に月額賃料を支払うものとする。支払いが遅れた場合は、月1.5%の遅延損害金を請求する。',
    ],
    report: join([
      '上半期の運営報告書。上半期、市立図書館の来館者数は18,400人で、前年同期より22%増加した。増加は主に週末と子ども向けの催しに集中した。',
      '最も参加者が多かったのは親子読書プログラムだった。全48回開催され、1回あたりの参加者は平均35人だった。保護者からは特に土曜午前の時間帯が好評だった。',
      'パソコン室は主に学校の宿題と求職活動に利用された。利用者からはパソコンの増設とより速いインターネット回線を求める声があった。そのため、報告書は下半期にパソコンを十台新たに導入して部屋を拡張することを勧めている。',
      '本の貸出は15%増加した。最も多く借りられたのは中高生向けの小説と学校の学習参考書だった。一方、雑誌の貸出は減少が続いており、購読の一部を電子書籍に切り替えることが提案されている。',
      '予算については、年間配分額の47%が執行された。主な支出は新しい本の購入と建物の維持管理だった。報告書は、図書館は順調に進んでおり、下半期の優先課題はパソコン室であると結論づけている。',
    ]),
  },

  ko: {
    watermark: '© 내 이름',
    clips: ['도착', '해변', '저녁-식사'],
    clause: [
      '제5조. 임차인은 청구서를 받은 날부터 삼십 일 이내에 월 임대료를 지급한다. 지급이 늦어지면 월 1%의 연체 이자를 부과한다.',
      '제5조. 임차인은 전자 청구서를 받은 날부터 육십 일 이내에 월 임대료를 지급한다. 지급이 늦어지면 월 1.5%의 연체 이자를 부과한다.',
    ],
    report: join([
      '상반기 운영 보고서. 상반기 동안 시립 도서관은 방문객 18,400명을 맞이했으며, 이는 전년 같은 기간보다 22% 늘어난 수치이다. 증가는 주로 주말과 어린이 프로그램에 집중되었다.',
      '가족 독서 프로그램은 참여율이 가장 높은 활동이었다. 모두 48회가 진행되었고, 회당 평균 35명이 참여했다. 부모들은 특히 토요일 오전 시간대를 높이 평가했다.',
      '컴퓨터실은 주로 학교 과제와 구직 활동에 사용되었다. 이용자들은 컴퓨터를 더 늘리고 인터넷 속도를 높여 달라고 요청했다. 이에 따라 보고서는 하반기에 새 컴퓨터 열 대를 들여 컴퓨터실을 확장할 것을 권고한다.',
      '도서 대출은 15% 증가했다. 가장 많이 대출된 책은 청소년 소설과 학교 학습 참고서였다. 반면 잡지 대출은 계속 줄어들어, 구독의 일부를 전자책으로 바꾸는 방안이 제안되었다.',
      '예산은 연간 배정액의 47%가 집행되었다. 가장 큰 지출 항목은 신간 도서 구입과 건물 유지 관리였다. 보고서는 도서관이 순조롭게 나아가고 있으며 하반기의 우선순위는 컴퓨터실이 되어야 한다고 결론짓는다.',
    ]),
  },

  zh: {
    watermark: '© 你的名字',
    clips: ['抵达', '海滩', '晚餐'],
    clause: [
      '第五条。承租人应在收到发票后 三十 天内支付月租金。如逾期付款，将按每月1%收取滞纳金。',
      '第五条。承租人应在收到电子发票后 六十 天内支付月租金。如逾期付款，将按每月1.5%收取滞纳金。',
    ],
    report: join([
      '上半年工作报告。上半年，市立图书馆共接待读者18,400人次，比去年同期增长22%。增长主要集中在周末和儿童活动。',
      '亲子阅读项目是参与人数最多的活动。共举办48场，平均每场35人参加。家长们尤其认可周六上午的时段。',
      '电脑室主要用于完成学校作业和求职。读者希望增加电脑数量并提高网速。因此，报告建议在下半年新增十台电脑，扩建电脑室。',
      '图书借阅量增长了15%。借阅最多的是青少年小说和学校辅导书。相比之下，杂志借阅量持续下降，因此建议将部分订阅改为电子书。',
      '在预算方面，全年拨款已执行47%。最大的支出是购买新书和建筑维护。报告认为，图书馆发展势头良好，下半年的重点应是电脑室。',
    ]),
  },
}

export const lote6Sample = (lang) => LOTE6_SAMPLES[lang] ?? LOTE6_SAMPLES.es
