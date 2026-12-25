import type { Locale } from "../../lib/i18n";

/**
 * The typing test in English for people who speak something else. Japanese has a page of its own.
 * `{letters}` are the keys an English text needs much more often, `{en}` and `{own}` the share of
 * all letters they make up in English and in the language of the page. All three are counted.
 */
export interface EnglishCopy {
  title: string; description: string; h1: string; lede: string;
  keys: [title: string, before: string, after: string]; boards: [own: string, english: string];
  drills: [title: string, intro: string, button: string];
  /** Rare letters, combinations, capitals (name, why), symbols (name, why), frequent words (name, why). */
  sets: [string, string, string, string, string, string, string, string];
  tips: [string, string[]]; speed: [string, string];
  faqTitle: string; faq: Array<[string, string]>;
}
export type EnglishLocale = Exclude<Locale, "en" | "ja">;
export const ENGLISH_LOCALES = ["es", "de", "fr", "it", "pt", "pl", "tr", "uk", "id", "zh", "ko"] as const satisfies readonly EnglishLocale[];

export const ENGLISH: Record<EnglishLocale, EnglishCopy> = {
  es: {
    title: "Test de mecanografía en inglés: mide tus WPM | GOATTYPE",
    description: "Test de mecanografía en inglés con todo lo demás en español. Mide tus WPM, practica las letras que apenas usas en español y encuentra el apóstrofo.",
    h1: "Test de mecanografía en inglés", lede: "El texto está en inglés, todo lo demás en español. Escribe y mira cuántas WPM alcanzas.",
    keys: ["Por qué en inglés vas más lento", "Hemos contado qué teclas usan los textos en español y en inglés de esta web. Cuanto más vivo es el color, más se usa la tecla.", "{letters} suman el {en} % de las letras de un texto en inglés, pero solo el {own} % en español. Tus dedos las conocen peor, y ahí se van los segundos. Empieza por ellas."],
    boards: ["Español", "Inglés"], drills: ["Practica solo lo difícil", "Elige una lista y el test de arriba cambiará de texto.", "Practicar"],
    sets: ["Las letras que menos usas en español", "Combinaciones típicas del inglés", "Mayúsculas", "Con Mayús en la mano contraria", "Signos y cifras", "Apóstrofos, comillas y guiones", "Las 100 palabras más frecuentes", "Salen en cualquier texto"],
    tips: ["Lo que cambia al escribir en inglés", ["El apóstrofo (don't, it's) está a la derecha del 0. La tilde es otro signo y cuenta como error.", "I, los días, los meses y los idiomas se escriben con mayúscula.", "Los signos de interrogación y exclamación solo van al final."]],
    speed: ["¿Qué velocidad es buena en inglés?", "En un estudio, 168.000 personas copiaron frases en inglés. La media fue de 52 WPM, unas 260 pulsaciones por minuto, y una de cada diez superó las 78 WPM. Si en inglés escribes casi tan rápido como en español, ya es un buen resultado."],
    faqTitle: "Preguntas", faq: [["¿Necesito un teclado inglés?", "No. El teclado español tiene todas las letras del inglés. Solo cambian de sitio algunos signos."], ["¿Cuenta el resultado para la clasificación?", "Sí, a partir de un minuto y con un 95 % de precisión, si has iniciado sesión. Igual que en español."], ["¿Dónde aprendo a escribir sin mirar?", "En el <a href=\"/es/typing-practice/\">curso de mecanografía</a>. Los dedos se colocan igual en los dos idiomas."]],
  },
  de: {
    title: "Tipptest auf Englisch: Geschwindigkeit messen | GOATTYPE",
    description: "Tipptest mit englischem Text, alles andere auf Deutsch. Miss deine WPM, übe die Buchstaben, die im Deutschen selten sind, und finde den Apostroph.",
    h1: "Tipptest auf Englisch", lede: "Der Text ist englisch, alles andere deutsch. Tipp los und sieh, wie viele WPM du schaffst.",
    keys: ["Wo dich Englisch bremst", "Wir haben gezählt, welche Tasten die deutschen und die englischen Texte dieser Seite brauchen. Je kräftiger die Farbe, desto öfter.", "{letters} machen in einem englischen Text {en} % der Buchstaben aus, in einem deutschen nur {own} %. Deine Finger kennen sie schlechter, und genau dort bleibt Zeit liegen. Fang mit ihnen an."],
    boards: ["Deutsch", "Englisch"], drills: ["Nur das Schwierige üben", "Wähle eine Liste, dann wechselt oben der Text.", "Üben"],
    sets: ["Buchstaben, die im Deutschen selten sind", "Typisch englische Verbindungen", "Großbuchstaben", "Umschalttaste mit der anderen Hand", "Zeichen und Ziffern", "Apostroph, Anführungszeichen, Bindestrich", "Die 100 häufigsten Wörter", "Sie stecken in jedem Text"],
    tips: ["Was beim Tippen auf Englisch anders ist", ["Der Apostroph (don't, it's) liegt auf Umschalt und #. Der Akzent neben dem ß ist ein anderes Zeichen und zählt als Fehler.", "Nomen werden kleingeschrieben. Groß bleiben I, Namen, Wochentage, Monate und Sprachen.", "Auf einer englischen Tastatur sind Y und Z vertauscht. Auf deiner bleibt alles, wo es ist."]],
    speed: ["Welche Geschwindigkeit ist auf Englisch gut?", "In einer Studie schrieben 168.000 Menschen englische Sätze ab. Im Schnitt schafften sie 52 WPM, also 260 Anschläge pro Minute, und jede zehnte Person mehr als 78 WPM. Wenn du auf Englisch fast so schnell bist wie auf Deutsch, ist das ein gutes Ergebnis."],
    faqTitle: "Fragen", faq: [["Brauche ich eine englische Tastatur?", "Nein. Alle Buchstaben sind auch auf der deutschen Tastatur. Nur ein paar Zeichen liegen woanders, zum Beispiel der Apostroph."], ["Zählt das Ergebnis für die Rangliste?", "Ja, ab einer Minute und 95 % Genauigkeit, wenn du angemeldet bist. Genau wie auf Deutsch."], ["Wo lerne ich, ohne Hinsehen zu tippen?", "Im Kurs <a href=\"/de/typing-practice/\">10-Finger-Schreiben lernen</a>. Die Finger liegen in beiden Sprachen gleich."]],
  },
  fr: {
    title: "Test de frappe en anglais : mesurez vos WPM | GOATTYPE",
    description: "Test de dactylographie en anglais, tout le reste en français. Mesurez vos WPM et entraînez les lettres que le français utilise rarement.",
    h1: "Test de frappe en anglais", lede: "Le texte est en anglais, tout le reste en français. Tapez et voyez combien de WPM vous atteignez.",
    keys: ["Pourquoi l'anglais vous ralentit", "Nous avons compté les touches dont ont besoin les textes français et anglais de ce site. Plus la couleur est vive, plus la touche sert.", "{letters} représentent {en} % des lettres d'un texte anglais, contre {own} % en français. Vos doigts les connaissent moins bien, et c'est là que partent les secondes. Commencez par elles."],
    boards: ["Français", "Anglais"], drills: ["Travailler seulement ce qui bloque", "Choisissez une liste : le texte du test change aussitôt.", "S'entraîner"],
    sets: ["Les lettres rares en français", "Des suites typiques de l'anglais", "Majuscules", "Avec la touche Maj de l'autre main", "Signes et chiffres", "Apostrophes, guillemets, traits d'union", "Les 100 mots les plus fréquents", "On les retrouve dans tous les textes"],
    tips: ["Ce qui change en anglais", ["L'apostrophe (don't, it's) est sur la touche 4, comme en français. Les guillemets droits sont juste à côté, sur le 3.", "Pas d'espace avant le point d'interrogation, le point d'exclamation ou les deux-points.", "I, les jours, les mois et les langues prennent une majuscule."]],
    speed: ["Quelle vitesse est bonne en anglais ?", "Dans une étude, 168 000 personnes ont recopié des phrases en anglais. La moyenne était de 52 WPM, soit 260 caractères par minute, et une personne sur dix dépassait 78 WPM. Si vous tapez en anglais presque aussi vite qu'en français, c'est déjà un bon résultat."],
    faqTitle: "Questions", faq: [["Faut-il un clavier QWERTY ?", "Non, votre clavier AZERTY suffit. Passer en QWERTY oblige à réapprendre la place des lettres. Cela ne vaut la peine que si vous devez travailler sur un tel clavier."], ["Le résultat compte-t-il pour le classement ?", "Oui, à partir d'une minute et de 95 % de précision, si vous êtes connecté. Comme en français."], ["Où apprendre à taper sans regarder ?", "Avec le cours <a href=\"/fr/typing-practice/\">Apprendre à taper au clavier</a>. Les doigts se placent de la même façon dans les deux langues."]],
  },
  it: {
    title: "Test di velocità di scrittura in inglese | GOATTYPE",
    description: "Test di battitura in inglese, tutto il resto in italiano. Misura i tuoi WPM e allena le lettere che in italiano non usi quasi mai.",
    h1: "Test di scrittura in inglese", lede: "Il testo è in inglese, tutto il resto in italiano. Scrivi e scopri quanti WPM raggiungi.",
    keys: ["Perché in inglese vai più piano", "Abbiamo contato quali tasti servono ai testi italiani e inglesi di questo sito. Più il colore è acceso, più il tasto si usa.", "{letters} sono il {en}% delle lettere in un testo inglese e solo il {own}% in uno italiano. Le dita le conoscono meno, e i secondi si perdono lì. Comincia da queste."],
    boards: ["Italiano", "Inglese"], drills: ["Allena solo le parti difficili", "Scegli una lista e il test qui sopra cambia testo.", "Allenati"],
    sets: ["Lettere rare in italiano", "Gruppi tipici dell'inglese", "Maiuscole", "Con lo Shift dell'altra mano", "Segni e cifre", "Apostrofi, virgolette, trattini", "Le 100 parole più frequenti", "Tornano in ogni testo"],
    tips: ["Che cosa cambia in inglese", ["L'apostrofo (don't, it's) è a destra dello 0, come in italiano, ma spesso sta in mezzo alla parola.", "I, i giorni, i mesi e le lingue vogliono la maiuscola.", "Le parole finiscono spesso in consonante. In italiano succede di rado, e il ritmo cambia."]],
    speed: ["Quale velocità è buona in inglese?", "In uno studio 168.000 persone hanno copiato frasi in inglese. La media era di 52 WPM, cioè 260 battute al minuto, e una persona su dieci superava 78 WPM. Se in inglese sei veloce quasi come in italiano, è già un buon risultato."],
    faqTitle: "Domande", faq: [["Serve una tastiera inglese?", "No. La tastiera italiana ha tutte le lettere dell'inglese, anche J, K, W, X e Y."], ["Il risultato vale per la classifica?", "Sì, da un minuto in su e con almeno il 95% di precisione, se hai effettuato l'accesso. Come in italiano."], ["Dove imparo a scrivere senza guardare?", "Nel <a href=\"/it/typing-practice/\">corso di dattilografia</a>. Le dita si appoggiano allo stesso modo nelle due lingue."]],
  },
  pt: {
    title: "Teste de digitação em inglês: meça seus WPM | GOATTYPE",
    description: "Teste de digitação em inglês, com todo o resto em português. Meça seus WPM, treine as letras raras em português e descubra onde fica o apóstrofo.",
    h1: "Teste de digitação em inglês", lede: "O texto é em inglês, todo o resto em português. Digite e veja quantos WPM você alcança.",
    keys: ["Por que em inglês você digita mais devagar", "Contamos quais teclas os textos em português e em inglês deste site usam. Quanto mais viva a cor, mais a tecla é usada.", "{letters} somam {en}% das letras de um texto em inglês, mas só {own}% em português. Seus dedos conhecem menos essas teclas, e é ali que se perdem os segundos. Comece por elas."],
    boards: ["Português", "Inglês"], drills: ["Treine só o que é difícil", "Escolha uma lista e o texto do teste muda na hora.", "Treinar"],
    sets: ["Letras raras em português", "Combinações típicas do inglês", "Maiúsculas", "Com o Shift da outra mão", "Sinais e números", "Apóstrofos, aspas e hifens", "As 100 palavras mais comuns", "Aparecem em qualquer texto"],
    tips: ["O que muda em inglês", ["O apóstrofo (don't, it's) fica à esquerda do 1 no teclado ABNT2. O acento agudo é outro sinal e conta como erro.", "I, os dias da semana, os meses e os idiomas levam maiúscula.", "Não há acentos, então cada letra é um toque só."]],
    speed: ["Que velocidade é boa em inglês?", "Em um estudo, 168 mil pessoas copiaram frases em inglês. A média foi de 52 WPM, ou 260 toques por minuto, e uma em cada dez passou de 78 WPM. Se em inglês você digita quase tão rápido quanto em português, já é um bom resultado."],
    faqTitle: "Perguntas", faq: [["Preciso de um teclado americano?", "Não. O teclado brasileiro tem todas as letras do inglês. Só alguns sinais ficam em outro lugar."], ["O resultado vale para o ranking?", "Vale, a partir de um minuto e com 95% de precisão, se você entrou na sua conta. Igual ao português."], ["Onde aprendo a digitar sem olhar?", "No <a href=\"/pt/typing-practice/\">curso de digitação</a>. Os dedos ficam no mesmo lugar nos dois idiomas."]],
  },
  pl: {
    title: "Test pisania po angielsku na klawiaturze | GOATTYPE",
    description: "Test szybkości pisania po angielsku, cała reszta po polsku. Zmierz WPM, poćwicz litery rzadkie w polskim i zobacz, gdzie leży apostrof.",
    h1: "Test pisania po angielsku", lede: "Tekst jest po angielsku, cała reszta po polsku. Pisz i zobacz, ile WPM osiągniesz.",
    keys: ["Gdzie angielski cię spowalnia", "Policzyliśmy, których klawiszy wymagają polskie i angielskie teksty na tej stronie. Im żywszy kolor, tym częściej klawisz jest używany.", "{letters} to {en}% liter w tekście angielskim, a w polskim tylko {own}%. Palce znają je słabiej i tam uciekają sekundy. Zacznij od nich."],
    boards: ["Polski", "Angielski"], drills: ["Ćwicz tylko to, co trudne", "Wybierz listę, a test u góry zmieni tekst.", "Ćwicz"],
    sets: ["Litery rzadkie w polskim", "Połączenia typowe dla angielskiego", "Wielkie litery", "Shift drugą ręką", "Znaki i cyfry", "Apostrof, cudzysłów, łącznik", "100 najczęstszych słów", "Są w każdym tekście"],
    tips: ["Co się zmienia po angielsku", ["Apostrof (don't, it's) leży obok Entera. To jeden klawisz, bez Shifta.", "Wielką literą pisze się I, dni tygodnia, miesiące i języki.", "Prawy Alt odpoczywa: w angielskim nie ma ogonków ani kresek."]],
    speed: ["Jaka szybkość po angielsku jest dobra?", "W badaniu 168 tysięcy osób przepisywało angielskie zdania. Średnia wyniosła 52 WPM, czyli 260 znaków na minutę, a co dziesiąta osoba przekroczyła 78 WPM. Jeśli po angielsku piszesz prawie tak szybko jak po polsku, to dobry wynik."],
    faqTitle: "Pytania", faq: [["Czy muszę zmienić układ klawiatury?", "Nie. Polski układ programisty ma te same litery w tych samych miejscach co amerykański."], ["Czy wynik liczy się do rankingu?", "Tak, od jednej minuty i przy dokładności co najmniej 95%, jeśli się zalogujesz. Tak samo jak po polsku."], ["Gdzie nauczę się pisać bez patrzenia?", "W kursie <a href=\"/pl/typing-practice/\">Nauka pisania na klawiaturze</a>. Palce układa się w obu językach tak samo."]],
  },
  tr: {
    title: "İngilizce klavye hız testi: WPM ölç | GOATTYPE",
    description: "İngilizce metinle klavye hız testi, geri kalan her şey Türkçe. WPM'ini ölç, Türkçede az kullanılan harfleri çalış ve kesme işaretini bul.",
    h1: "İngilizce klavye hız testi", lede: "Metin İngilizce, geri kalan her şey Türkçe. Yaz ve kaç WPM'e ulaştığını gör.",
    keys: ["İngilizcede neden yavaşlıyorsun", "Bu sitedeki Türkçe ve İngilizce metinlerin hangi tuşları kullandığını saydık. Renk ne kadar canlıysa tuş o kadar çok kullanılıyor.", "{letters} harfleri İngilizce bir metnin %{en} kadarını oluşturuyor, Türkçede ise yalnızca %{own}. Parmakların bu tuşları daha az tanıyor, saniyeler de orada gidiyor. Önce onları çalış."],
    boards: ["Türkçe", "İngilizce"], drills: ["Yalnızca zor yerleri çalış", "Bir liste seç, yukarıdaki testin metni değişsin.", "Çalış"],
    sets: ["Türkçede az kullanılan harfler", "İngilizceye özgü birleşimler", "Büyük harfler", "Öteki elle Shift", "İşaretler ve rakamlar", "Kesme işareti, tırnak, tire", "En sık kullanılan 100 kelime", "Her metinde karşına çıkar"],
    tips: ["İngilizce yazarken ne değişiyor", ["Kesme işareti (don't, it's) Türkçe Q klavyede Shift ile 2 tuşundadır.", "İngilizcedeki küçük i noktalı, büyüğü noktasızdır: i ve I.", "I, günler, aylar ve diller büyük harfle başlar."]],
    speed: ["İngilizcede hangi hız iyi?", "Bir araştırmada 168 bin kişi İngilizce cümleleri kopyaladı. Ortalama 52 WPM, yani dakikada 260 vuruş çıktı; her on kişiden biri 78 WPM'i geçti. İngilizcede neredeyse Türkçedeki kadar hızlıysan bu iyi bir sonuç."],
    faqTitle: "Sorular", faq: [["Klavyemi İngilizceye çevirmem gerekir mi?", "Hayır. Türkçe klavyede Q, W ve X dahil İngilizcenin bütün harfleri var."], ["Sonuç sıralamaya girer mi?", "Evet, giriş yaptıysan ve test en az bir dakikaysa. Türkçedeki gibi %95 doğruluk gerekir."], ["Bakmadan yazmayı nerede öğrenirim?", "<a href=\"/tr/typing-practice/\">On parmak klavye derslerinde</a>. Parmakların yeri iki dilde de aynıdır."]],
  },
  uk: {
    title: "Тест швидкості друку англійською онлайн | GOATTYPE",
    description: "Тест друку англійською, усе інше українською. Виміряйте WPM, потренуйте клавіші, які в українській працюють рідко, і знайдіть апостроф.",
    h1: "Тест друку англійською", lede: "Текст англійською, усе інше українською. Увімкніть англійську розкладку, друкуйте й побачите свої WPM.",
    keys: ["Де англійська вас сповільнює", "Ми порахували, які клавіші потрібні українським та англійським текстам цього сайту. Що яскравіший колір, то частіше натискають клавішу.", "На клавіші {letters} припадає {en}% літер англійського тексту, а в українському ті самі місця дають лише {own}%. Пальці знають їх гірше, і саме там губляться секунди. Почніть із них."],
    boards: ["Українська", "Англійська"], drills: ["Тренуйте лише складне", "Виберіть список, і текст у тесті вгорі зміниться.", "Тренувати"],
    sets: ["Клавіші, що в українській відпочивають", "Типові англійські сполучення", "Великі літери", "Shift іншою рукою", "Знаки й цифри", "Апостроф, лапки, дефіс", "100 найчастіших слів", "Трапляються в кожному тексті"],
    tips: ["Що змінюється в англійській", ["Перемкніть розкладку до початку тесту: Windows і пробіл, на Mac Control і пробіл.", "Апостроф (don't, it's) лежить праворуч від крапки з комою, на місці літери Є.", "I, дні тижня, місяці та мови пишуться з великої літери."]],
    speed: ["Яка швидкість англійською добра?", "У дослідженні 168 тисяч людей переписували англійські речення. Середній результат становив 52 WPM, тобто 260 знаків за хвилину, а кожен десятий мав понад 78 WPM. Якщо англійською ви друкуєте майже так само швидко, як українською, це добрий результат."],
    faqTitle: "Запитання", faq: [["Чому тест рахує все як помилку?", "Найімовірніше, увімкнено українську розкладку. Перемкніть на англійську й почніть спочатку клавішею Tab."], ["Чи потрапляє результат до рейтингу?", "Так, якщо ви увійшли, тест тривав щонайменше хвилину, а точність не менша за 95%."], ["Де навчитися друкувати наосліп?", "У <a href=\"/uk/typing-practice/\">клавіатурному тренажері</a>. Пальці стоять однаково в обох мовах."]],
  },
  id: {
    title: "Tes mengetik bahasa Inggris online: ukur WPM | GOATTYPE",
    description: "Tes mengetik cepat bahasa Inggris, petunjuknya bahasa Indonesia. Ukur WPM, lalu latih huruf yang jarang dipakai dalam bahasa Indonesia.",
    h1: "Tes mengetik bahasa Inggris", lede: "Teksnya bahasa Inggris, sisanya bahasa Indonesia. Mulailah mengetik dan lihat berapa WPM Anda.",
    keys: ["Mengapa bahasa Inggris terasa lebih lambat", "Kami menghitung tombol apa saja yang dipakai teks bahasa Indonesia dan bahasa Inggris di situs ini. Makin terang warnanya, makin sering tombol itu dipakai.", "{letters} mencakup {en}% huruf dalam teks bahasa Inggris, tetapi hanya {own}% dalam bahasa Indonesia. Jari Anda kurang mengenalnya, dan di situlah waktu terbuang. Mulailah dari huruf-huruf ini."],
    boards: ["Bahasa Indonesia", "Bahasa Inggris"], drills: ["Latih bagian yang sulit saja", "Pilih satu daftar, lalu teks pada tes di atas akan berganti.", "Latih"],
    sets: ["Huruf yang jarang dalam bahasa Indonesia", "Gabungan khas bahasa Inggris", "Huruf besar", "Shift dengan tangan yang lain", "Tanda baca dan angka", "Apostrof, tanda kutip, tanda hubung", "100 kata paling umum", "Muncul di hampir semua teks"],
    tips: ["Yang berbeda dalam bahasa Inggris", ["Apostrof (don't, it's) ada di sebelah kiri Enter, tanpa Shift. Dalam bahasa Indonesia tombol ini jarang dipakai.", "I, nama hari, nama bulan, dan nama bahasa diawali huruf besar.", "Ejaan sering berbeda dari bunyinya. Ketiklah apa yang tertulis, bukan apa yang terdengar."]],
    speed: ["Berapa kecepatan yang bagus?", "Dalam sebuah penelitian, 168.000 orang menyalin kalimat bahasa Inggris. Rata-ratanya 52 WPM, atau 260 ketukan per menit, dan satu dari sepuluh orang melewati 78 WPM. Jika kecepatan Anda hampir sama dengan bahasa Indonesia, itu sudah bagus."],
    faqTitle: "Pertanyaan", faq: [["Perlu mengganti tata letak keyboard?", "Tidak. Keyboard di Indonesia umumnya sudah memakai tata letak Amerika (US)."], ["Apakah hasilnya masuk papan peringkat?", "Ya, jika Anda sudah masuk, tesnya minimal satu menit, dan akurasinya 95% atau lebih."], ["Di mana belajar mengetik tanpa melihat?", "Di kursus <a href=\"/id/typing-practice/\">Belajar mengetik 10 jari</a>. Letak jarinya sama untuk kedua bahasa."]],
  },
  zh: {
    title: "英文打字测试：在线测英文打字速度 WPM | GOATTYPE",
    description: "免费在线英文打字测试，中文界面。测出你的 WPM 和准确率，还能专门练习拼音里用得少的字母、大小写、标点和 100 个常用词。",
    h1: "英文打字测试", lede: "文章是英文，界面是中文。先把输入法切换到英文，再开始打字，看看你能达到多少 WPM。",
    keys: ["为什么打英文会慢下来", "我们统计了本站的拼音练习和英文文章各用到哪些键。颜色越亮，用得越多。", "{letters} 占英文字母的 {en}%，在拼音里只占 {own}%。手指对它们不够熟，时间就耗在这里。先练这几个键。"],
    boards: ["拼音", "英文"], drills: ["只练难的部分", "选一组，上面的测试就会换成对应的内容。", "开始练习"],
    sets: ["拼音里用得少的字母", "英文特有的组合", "大写字母", "用另一只手按 Shift", "标点和数字", "撇号、引号、连字符", "100 个最常用的词", "每篇文章里都会出现"],
    tips: ["打英文要注意什么", ["用中文输入法打英文时，全角标点会算错。先切换到英文再开始。", "撇号（don't、it's）在回车键左边，不用按 Shift。", "句号和逗号后面空一格。I、星期、月份和语言名称要大写。"]],
    speed: ["英文打字多快算快？", "在一项研究中，16.8 万人照着英文句子打字，平均 52 WPM，也就是每分钟 260 个字符。十个人里有一个超过 78 WPM。"],
    faqTitle: "常见问题", faq: [["为什么打什么都算错？", "多半是中文输入法还开着。切换到英文，再按 Tab 重新开始。"], ["成绩能上排行榜吗？", "能。登录后，测试至少一分钟，准确率不低于 95%。"], ["怎样学会盲打？", "从<a href=\"/zh/typing-practice/\">打字指法练习</a>开始。打中文和打英文，手指的位置是一样的。"]],
  },
  ko: {
    title: "영타 연습: 영어 타자 속도 테스트 | GOATTYPE",
    description: "한국어 화면에서 하는 영타 연습. 영어 문장으로 WPM과 정확도를 재고, 한글을 칠 때 잘 쓰지 않는 자리와 대문자, 문장 부호, 자주 쓰는 단어 100개를 연습하세요.",
    h1: "영타 연습", lede: "글은 영어, 나머지는 모두 한국어입니다. 한/영 키로 영문으로 바꾸고 바로 시작하세요.",
    keys: ["영타가 느려지는 자리", "이 사이트의 한글 글과 영어 글에서 어느 자판을 얼마나 쓰는지 세어 보았습니다. 색이 밝을수록 많이 쓰는 자리입니다.", "{letters} 자리는 영어 글에서 전체 글자의 {en}%를 차지하지만, 한글을 칠 때는 같은 자리를 {own}%만 씁니다. 손가락이 덜 익숙한 곳이라 여기서 시간이 빠져나갑니다. 이 글자부터 연습하세요."],
    boards: ["한글", "영어"], drills: ["어려운 부분만 연습하기", "하나를 고르면 위의 테스트 글이 바뀝니다.", "연습하기"],
    sets: ["한글에서는 잘 쓰지 않는 자리", "영어다운 글자 조합", "대문자", "반대쪽 손으로 Shift 누르기", "문장 부호와 숫자", "아포스트로피, 따옴표, 붙임표", "자주 쓰는 단어 100개", "어느 글에나 나오는 단어들"],
    tips: ["영어를 칠 때 달라지는 점", ["아포스트로피(don't, it's)는 엔터 왼쪽에 있고 Shift 없이 누릅니다.", "I, 요일, 달, 언어 이름은 대문자로 시작합니다. 글자와 반대쪽 손으로 Shift를 누르면 손 모양이 흐트러지지 않습니다.", "한글은 왼손 자음과 오른손 모음이 번갈아 나오지만, 영어는 한 손이 몇 글자를 이어 칠 때가 많습니다."]],
    speed: ["영타는 몇 타가 빠른 편인가요?", "한 연구에서 16만 8천 명이 영어 문장을 옮겨 쳤습니다. 평균은 52 WPM, 곧 분당 260타였고, 열 명 중 한 명은 78 WPM(분당 390타)을 넘었습니다."],
    faqTitle: "자주 묻는 질문", faq: [["아무리 쳐도 오타로 나옵니다.", "한글 입력 상태일 가능성이 큽니다. 한/영 키를 누른 뒤 Tab으로 다시 시작하세요."], ["결과가 순위표에 올라가나요?", "네. 로그인한 상태에서 1분 이상, 정확도 95% 이상이면 올라갑니다."], ["영문 자판을 처음부터 익히고 싶어요.", "<a href=\"/typing-practice/\">영어 과정</a>을 쓰세요. 설명은 영어지만 화면의 손이 어느 손가락을 쓸지 알려 줍니다. 한글 자판은 <a href=\"/ko/typing-practice/\">타자 연습</a>에서 익힐 수 있습니다."]],
  },
};
