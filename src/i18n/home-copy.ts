import type { Locale } from "../lib/i18n";

/**
 * What visitors read below the test. Facts used here:
 * - Average 52 WPM, fastest tenth above about 78 WPM: Dhakal et al., "Observations
 *   on Typing from 136 Million Keystrokes", CHI 2018 (168,000 people).
 * - Japanese school figures: MEXT survey of information literacy, 2024 school year.
 */
export interface HomeText {
  scoreTitle: string; score: Array<[string, string]>;
  fasterTitle: string; faster: string[];
  faqTitle: string; faq: Array<[string, string]>;
}
export const STUDY = "https://userinterfaces.aalto.fi/136Mkeystrokes/";
const study = (text: string) => `<a class="link" href="${STUDY}">${text}</a>`;

export const HOME_TEXT: Record<Locale, HomeText> = {
  en: {
    scoreTitle: "What the numbers mean",
    score: [["WPM", "The characters in every word you typed correctly, spaces included, divided by five and scaled to one minute. A word with a mistake left in it earns nothing."], ["Raw", "The same sum with the mistakes counted too. A wide gap between raw and WPM means errors are costing you, not slow fingers."], ["Accuracy", "Correct key presses out of all key presses. Fixing a typo rescues your WPM, but the wrong key still counts here."], ["Consistency", "How even your speed was from one second to the next. 100% would mean it never changed at all."]],
    fasterTitle: "How to get faster",
    faster: ["Find the speed at which you make almost no mistakes, and stay there for a week. Speed follows accuracy, not the other way round.", "Look at the text, never at your hands. It feels worse for a few days, and then it stops.", "Practise the keys you miss. The results list them after every test. Ten minutes a day beats an hour on Sunday."],
    faqTitle: "Questions people ask",
    faq: [["Is the typing test free?", "Yes, all of it. You don't need an account either: logging in only adds a saved history and a place on the leaderboard."], ["What is a good typing speed?", `In ${study("a study of 168,000 people typing online")}, the average was 52 WPM, and one in ten typed faster than about 78 WPM. For everyday work, staying above 95% accuracy matters more than the last few WPM.`], ["Why is my score different on other sites?", "Mostly because of the text and the rules. GOATTYPE counts the way Monkeytype does: five characters make a word, and a word with a mistake doesn't count. Sites that ignore mistakes show higher numbers."], ["How long should a test be?", "One minute is the usual standard and the best length for comparing. Fifteen and thirty seconds show your top speed; three and five minutes show whether you can keep it up."], ["Can I practise with my own text?", "Yes. Choose “My text” above the test and paste an essay, a script or anything else you need to type."]],
  },
  es: {
    scoreTitle: "Qué significan los números",
    score: [["WPM", "Los caracteres de cada palabra bien escrita, con sus espacios, divididos entre cinco y llevados a un minuto. Una palabra con un error sin corregir no suma nada."], ["Bruto", "La misma cuenta, pero incluyendo los errores. Si hay mucha diferencia con los WPM, lo que te frena son los fallos, no los dedos."], ["Precisión", "Pulsaciones correctas sobre el total. Corregir un error salva tus WPM, pero la tecla equivocada sigue contando aquí."], ["Regularidad", "Lo constante que fue tu velocidad de un segundo a otro. Un 100 % significaría que no cambió nunca."]],
    fasterTitle: "Cómo escribir más rápido",
    faster: ["Busca la velocidad a la que casi no fallas y quédate ahí una semana. La velocidad llega después de la precisión, no al revés.", "Mira el texto, nunca las manos. Los primeros días cuesta más; luego deja de costar.", "Practica las teclas que fallas. Al terminar cada test las verás en una lista. Diez minutos al día valen más que una hora el domingo."],
    faqTitle: "Preguntas frecuentes",
    faq: [["¿El test de mecanografía es gratis?", "Sí, todo. Tampoco hace falta cuenta: iniciar sesión solo añade el historial y un puesto en la clasificación."], ["¿Cuál es una buena velocidad de escritura?", `En ${study("un estudio con 168.000 personas")} la media fue de 52 WPM, y una de cada diez superaba los 78 WPM. Para el día a día importa más mantener una precisión superior al 95 %.`], ["¿Por qué obtengo otro resultado en otras webs?", "Por el texto y por las reglas. GOATTYPE cuenta igual que Monkeytype: cinco caracteres son una palabra, y una palabra con errores no cuenta. Las webs que ignoran los errores dan cifras más altas."], ["¿Cuánto debe durar un test?", "Un minuto es lo habitual y lo mejor para comparar. Quince o treinta segundos muestran tu velocidad máxima; tres o cinco minutos, si eres capaz de mantenerla."], ["¿Puedo practicar con mi propio texto?", "Sí. Elige «Mi texto» encima del test y pega un trabajo, un guion o lo que necesites escribir."]],
  },
  de: {
    scoreTitle: "Was die Zahlen bedeuten",
    score: [["WPM", "Die Zeichen aller richtig getippten Wörter samt Leerzeichen, geteilt durch fünf und auf eine Minute gerechnet. Ein Wort, in dem ein Fehler stehen bleibt, zählt nicht."], ["Brutto", "Dieselbe Rechnung, aber mit den Fehlern. Liegt Brutto weit über WPM, bremsen dich die Fehler und nicht die Finger."], ["Genauigkeit", "Richtige Tastenanschläge im Verhältnis zu allen. Wer einen Tippfehler korrigiert, rettet seine WPM, aber der falsche Anschlag zählt hier trotzdem."], ["Gleichmäßigkeit", "Wie konstant dein Tempo von Sekunde zu Sekunde war. 100 % hieße: überhaupt keine Schwankung."]],
    fasterTitle: "So wirst du schneller",
    faster: ["Finde das Tempo, bei dem du fast keine Fehler machst, und bleib eine Woche dabei. Tempo folgt der Genauigkeit, nicht umgekehrt.", "Schau auf den Text, nie auf die Hände. Ein paar Tage fühlt es sich schlechter an, dann nicht mehr.", "Übe die Tasten, die du verfehlst. Nach jedem Test stehen sie im Ergebnis. Zehn Minuten am Tag bringen mehr als eine Stunde am Sonntag."],
    faqTitle: "Häufige Fragen",
    faq: [["Ist der Schreibtest kostenlos?", "Ja, komplett. Ein Konto brauchst du auch nicht: Die Anmeldung bringt nur einen gespeicherten Verlauf und einen Platz in der Rangliste."], ["Was ist eine gute Tippgeschwindigkeit?", `In ${study("einer Studie mit 168.000 Personen")} lag der Durchschnitt bei 52 WPM, jede zehnte Person schaffte mehr als etwa 78 WPM. Im Alltag ist eine Genauigkeit über 95 % wichtiger als die letzten paar WPM.`], ["Warum ist mein Ergebnis auf anderen Seiten anders?", "Das liegt am Text und an den Regeln. GOATTYPE zählt wie Monkeytype: Fünf Zeichen sind ein Wort, und ein fehlerhaftes Wort zählt nicht. Seiten, die Fehler ignorieren, zeigen höhere Werte."], ["Wie lang sollte ein Test sein?", "Eine Minute ist üblich und am besten vergleichbar. 15 oder 30 Sekunden zeigen dein Spitzentempo, drei oder fünf Minuten, ob du es halten kannst."], ["Kann ich mit eigenem Text üben?", "Ja. Wähle über dem Test „Mein Text“ und füge einen Aufsatz, ein Skript oder etwas anderes ein, das du tippen musst."]],
  },
  fr: {
    scoreTitle: "Ce que disent les chiffres",
    score: [["WPM", "Les caractères de chaque mot tapé correctement, espaces compris, divisés par cinq et ramenés à une minute. Un mot qui garde une erreur ne rapporte rien."], ["Brut", "Le même calcul, erreurs comprises. Un grand écart avec les WPM signifie que ce sont vos fautes qui vous ralentissent, pas vos doigts."], ["Précision", "Les frappes correctes sur l'ensemble des frappes. Corriger une faute sauve vos WPM, mais la mauvaise touche compte quand même ici."], ["Régularité", "La stabilité de votre vitesse d'une seconde à l'autre. 100 % voudrait dire qu'elle n'a jamais varié."]],
    fasterTitle: "Comment taper plus vite",
    faster: ["Trouvez la vitesse à laquelle vous ne faites presque pas d'erreurs et restez-y une semaine. La vitesse suit la précision, jamais l'inverse.", "Regardez le texte, jamais vos mains. C'est désagréable quelques jours, puis cela passe.", "Travaillez les touches que vous manquez : les résultats en donnent la liste après chaque test. Dix minutes par jour valent mieux qu'une heure le dimanche."],
    faqTitle: "Questions fréquentes",
    faq: [["Le test de frappe est-il gratuit ?", "Oui, entièrement, et sans compte. Se connecter ajoute seulement un historique et une place au classement."], ["Quelle est une bonne vitesse de frappe ?", `Dans ${study("une étude portant sur 168 000 personnes")}, la moyenne était de 52 WPM, et une personne sur dix dépassait environ 78 WPM. Au quotidien, rester au-dessus de 95 % de précision compte davantage.`], ["Pourquoi mon score change-t-il d'un site à l'autre ?", "À cause du texte et des règles. GOATTYPE compte comme Monkeytype : cinq caractères font un mot, et un mot fautif ne compte pas. Les sites qui ignorent les erreurs affichent des chiffres plus élevés."], ["Quelle durée choisir ?", "Une minute est la référence, idéale pour comparer. Quinze ou trente secondes montrent votre vitesse de pointe ; trois ou cinq minutes, votre endurance."], ["Puis-je m'entraîner avec mon propre texte ?", "Oui. Choisissez « Mon texte » au-dessus du test et collez une rédaction, un script ou tout autre texte à taper."]],
  },
  it: {
    scoreTitle: "Che cosa dicono i numeri",
    score: [["WPM", "I caratteri di ogni parola scritta correttamente, spazi compresi, divisi per cinque e riportati a un minuto. Una parola con un errore non corretto non vale nulla."], ["Lordo", "Lo stesso calcolo, errori compresi. Se è molto più alto dei WPM, a rallentarti sono gli sbagli e non le dita."], ["Precisione", "I tasti giusti sul totale dei tasti premuti. Correggere un errore salva i WPM, ma il tasto sbagliato qui conta lo stesso."], ["Costanza", "Quanto è stata uniforme la velocità da un secondo all'altro. 100% vorrebbe dire nessuna variazione."]],
    fasterTitle: "Come diventare più veloci",
    faster: ["Trova la velocità alla quale non sbagli quasi mai e restaci per una settimana. La velocità segue la precisione, non il contrario.", "Guarda il testo, mai le mani. Per qualche giorno è peggio, poi passa.", "Allena i tasti che sbagli: dopo ogni test li trovi elencati nei risultati. Dieci minuti al giorno valgono più di un'ora la domenica."],
    faqTitle: "Domande frequenti",
    faq: [["Il test di digitazione è gratuito?", "Sì, del tutto. Non serve nemmeno un account: accedere aggiunge solo la cronologia e un posto in classifica."], ["Qual è una buona velocità di scrittura?", `In ${study("uno studio su 168.000 persone")} la media era di 52 WPM, e una persona su dieci superava circa 78 WPM. Ogni giorno conta di più restare sopra il 95% di precisione.`], ["Perché su altri siti ottengo un risultato diverso?", "Dipende dal testo e dalle regole. GOATTYPE conta come Monkeytype: cinque caratteri fanno una parola, e una parola con errori non vale. I siti che ignorano gli errori mostrano numeri più alti."], ["Quanto deve durare un test?", "Un minuto è lo standard e la durata migliore per i confronti. Quindici o trenta secondi mostrano la velocità massima, tre o cinque minuti la resistenza."], ["Posso esercitarmi con un mio testo?", "Sì. Scegli «Il mio testo» sopra il test e incolla un tema, un copione o qualsiasi cosa tu debba scrivere."]],
  },
  pt: {
    scoreTitle: "O que os números dizem",
    score: [["WPM", "Os caracteres de cada palavra digitada corretamente, com os espaços, divididos por cinco e convertidos para um minuto. Uma palavra que fica com erro não vale nada."], ["Bruto", "A mesma conta, incluindo os erros. Se a diferença para os WPM for grande, o que atrapalha são os erros, não os dedos."], ["Precisão", "Teclas certas sobre o total de teclas. Corrigir um erro salva seus WPM, mas a tecla errada continua contando aqui."], ["Regularidade", "O quanto sua velocidade se manteve de um segundo para o outro. 100% significaria nenhuma variação."]],
    fasterTitle: "Como digitar mais rápido",
    faster: ["Descubra a velocidade em que você quase não erra e fique nela por uma semana. A velocidade vem depois da precisão, não antes.", "Olhe para o texto, nunca para as mãos. Por alguns dias parece pior; depois passa.", "Treine as teclas que você erra: os resultados mostram a lista após cada teste. Dez minutos por dia valem mais que uma hora no domingo."],
    faqTitle: "Perguntas frequentes",
    faq: [["O teste de digitação é grátis?", "Sim, inteiro. Também não precisa de conta: entrar só acrescenta o histórico e um lugar no ranking."], ["Qual é uma boa velocidade de digitação?", `Em ${study("um estudo com 168 mil pessoas")}, a média foi de 52 WPM, e uma em cada dez passava de cerca de 78 WPM. No dia a dia, manter a precisão acima de 95% importa mais.`], ["Por que meu resultado muda em outros sites?", "Por causa do texto e das regras. O GOATTYPE conta como o Monkeytype: cinco caracteres formam uma palavra, e palavra com erro não vale. Sites que ignoram erros mostram números maiores."], ["Quanto tempo o teste deve durar?", "Um minuto é o padrão e o melhor para comparar. Quinze ou trinta segundos mostram sua velocidade máxima; três ou cinco minutos, se você consegue mantê-la."], ["Posso treinar com meu próprio texto?", "Sim. Escolha “Meu texto” acima do teste e cole uma redação, um roteiro ou o que precisar digitar."]],
  },
  pl: {
    scoreTitle: "Co oznaczają liczby",
    score: [["WPM", "Znaki ze wszystkich poprawnie wpisanych słów, razem ze spacjami, podzielone przez pięć i przeliczone na minutę. Słowo z niepoprawionym błędem nic nie daje."], ["Brutto", "To samo, ale z błędami. Duża różnica względem WPM oznacza, że spowalniają cię pomyłki, a nie palce."], ["Dokładność", "Poprawne naciśnięcia w stosunku do wszystkich. Poprawienie literówki ratuje WPM, ale zły klawisz i tak się tu liczy."], ["Równomierność", "Jak stałe było twoje tempo z sekundy na sekundę. 100% oznaczałoby brak jakichkolwiek zmian."]],
    fasterTitle: "Jak pisać szybciej",
    faster: ["Znajdź tempo, przy którym prawie się nie mylisz, i trzymaj się go przez tydzień. Szybkość przychodzi po dokładności, nie odwrotnie.", "Patrz na tekst, nigdy na dłonie. Przez kilka dni jest gorzej, potem przestaje przeszkadzać.", "Ćwicz klawisze, które ci nie wychodzą. Po każdym teście znajdziesz je w wynikach. Dziesięć minut dziennie daje więcej niż godzina w niedzielę."],
    faqTitle: "Częste pytania",
    faq: [["Czy test pisania jest darmowy?", "Tak, w całości. Konto też nie jest potrzebne: logowanie dodaje tylko historię wyników i miejsce w rankingu."], ["Jaka szybkość pisania jest dobra?", `W ${study("badaniu z udziałem 168 tysięcy osób")} średnia wyniosła 52 WPM, a co dziesiąta osoba pisała szybciej niż około 78 WPM. Na co dzień ważniejsza jest dokładność powyżej 95%.`], ["Dlaczego na innych stronach mam inny wynik?", "Decydują tekst i zasady. GOATTYPE liczy tak jak Monkeytype: pięć znaków to słowo, a słowo z błędem się nie liczy. Strony, które pomijają błędy, pokazują wyższe liczby."], ["Jak długi powinien być test?", "Minuta to standard i najlepsza długość do porównań. Piętnaście i trzydzieści sekund pokazuje prędkość maksymalną, a trzy i pięć minut, czy umiesz ją utrzymać."], ["Czy mogę ćwiczyć na własnym tekście?", "Tak. Wybierz „Mój tekst” nad testem i wklej wypracowanie, scenariusz albo cokolwiek, co musisz przepisać."]],
  },
  tr: {
    scoreTitle: "Sayılar ne anlatıyor",
    score: [["WPM", "Doğru yazdığın her kelimenin karakterleri, boşluklarla birlikte beşe bölünür ve bir dakikaya oranlanır. İçinde hata kalan kelime puan getirmez."], ["Ham", "Aynı hesap, hatalar da dahil. WPM ile arası çok açıksa seni yavaşlatan parmakların değil, hataların."], ["Doğruluk", "Bastığın tüm tuşlar içinde doğru olanların oranı. Hatayı düzeltmek WPM'ini kurtarır ama yanlış tuş burada yine sayılır."], ["Tutarlılık", "Hızının saniyeden saniyeye ne kadar sabit kaldığı. %100, hiç değişmedi demektir."]],
    fasterTitle: "Nasıl daha hızlı yazılır",
    faster: ["Neredeyse hiç hata yapmadığın hızı bul ve bir hafta o hızda kal. Hız doğruluğun arkasından gelir, tersi olmaz.", "Metne bak, ellerine değil. Birkaç gün zor gelir, sonra geçer.", "Kaçırdığın tuşları çalış. Her testten sonra sonuçlarda listelenir. Günde on dakika, pazar günü bir saatten iyidir."],
    faqTitle: "Sık sorulanlar",
    faq: [["Yazma testi ücretsiz mi?", "Evet, tamamı. Hesap da gerekmez; giriş yapmak yalnızca geçmişini kaydeder ve seni sıralamaya ekler."], ["İyi bir yazma hızı kaçtır?", `${study("168 bin kişiyle yapılan bir araştırmada")} ortalama 52 WPM çıktı; her on kişiden biri yaklaşık 78 WPM'den hızlıydı. Günlük işlerde %95'in üzerinde doğruluk daha önemlidir.`], ["Başka sitelerde neden farklı sonuç alıyorum?", "Metin ve kurallar farklı olduğu için. GOATTYPE, Monkeytype gibi sayar: beş karakter bir kelimedir ve hatalı kelime sayılmaz. Hataları görmezden gelen siteler daha yüksek sayı gösterir."], ["Test ne kadar sürmeli?", "Bir dakika standarttır ve karşılaştırma için en iyisidir. On beş ve otuz saniye en yüksek hızını, üç ve beş dakika bunu koruyup koruyamadığını gösterir."], ["Kendi metnimle çalışabilir miyim?", "Evet. Testin üstünden “Kendi metnim” seçeneğini aç ve yazman gereken metni yapıştır."]],
  },
  uk: {
    scoreTitle: "Що означають ці числа",
    score: [["WPM", "Символи всіх правильно набраних слів разом із пробілами, поділені на п'ять і перераховані на хвилину. Слово, у якому лишилася помилка, нічого не дає."], ["Брутто", "Той самий підрахунок, але з помилками. Якщо різниця з WPM велика, вас сповільнюють помилки, а не пальці."], ["Точність", "Частка правильних натискань серед усіх. Виправлення рятує WPM, але хибна клавіша тут усе одно враховується."], ["Стабільність", "Наскільки рівною була швидкість від секунди до секунди. 100% означало б, що вона не змінювалася."]],
    fasterTitle: "Як друкувати швидше",
    faster: ["Знайдіть темп, у якому майже не помиляєтеся, і тримайтеся його тиждень. Швидкість приходить після точності, а не навпаки.", "Дивіться на текст, а не на руки. Кілька днів буде гірше, а потім минеться.", "Тренуйте клавіші, на яких помиляєтеся: після кожного тесту вони є в результатах. Десять хвилин щодня кращі за годину в неділю."],
    faqTitle: "Поширені запитання",
    faq: [["Чи безкоштовний тест друку?", "Так, повністю. Обліковий запис теж не потрібен: вхід лише додає історію та місце в рейтингу."], ["Яка швидкість друку вважається доброю?", `У ${study("дослідженні за участю 168 тисяч людей")} середній результат становив 52 WPM, а кожен десятий друкував швидше ніж приблизно 78 WPM. Щодня важливіше тримати точність понад 95%.`], ["Чому на інших сайтах мій результат інший?", "Через текст і правила. GOATTYPE рахує так само, як Monkeytype: п'ять символів це слово, а слово з помилкою не зараховується. Сайти, що ігнорують помилки, показують вищі числа."], ["Скільки має тривати тест?", "Одна хвилина є звичним стандартом і найкраще підходить для порівняння. 15 і 30 секунд показують максимальну швидкість, 3 і 5 хвилин показують, чи можете ви її втримати."], ["Чи можна тренуватися на власному тексті?", "Так. Виберіть «Мій текст» над тестом і вставте твір, сценарій або будь-що, що потрібно набрати."]],
  },
  id: {
    scoreTitle: "Arti angka-angkanya",
    score: [["WPM", "Karakter dari setiap kata yang diketik dengan benar, termasuk spasi, dibagi lima dan dihitung per menit. Kata yang masih salah tidak dihitung."], ["Kotor", "Hitungan yang sama, tetapi kesalahan ikut dihitung. Jika selisihnya jauh dari WPM, yang memperlambat Anda adalah salah ketik, bukan jari."], ["Akurasi", "Tombol yang benar dibanding semua tombol yang ditekan. Memperbaiki salah ketik menyelamatkan WPM, tetapi tombol yang salah tetap tercatat di sini."], ["Konsistensi", "Seberapa stabil kecepatan Anda dari detik ke detik. 100% berarti tidak berubah sama sekali."]],
    fasterTitle: "Cara mengetik lebih cepat",
    faster: ["Temukan kecepatan saat Anda hampir tidak pernah salah, lalu bertahan di situ selama seminggu. Kecepatan mengikuti akurasi, bukan sebaliknya.", "Lihat teksnya, jangan tangan Anda. Beberapa hari terasa lebih sulit, lalu hilang.", "Latih tombol yang sering meleset; daftarnya muncul di hasil setiap tes. Sepuluh menit sehari lebih baik daripada satu jam di hari Minggu."],
    faqTitle: "Pertanyaan umum",
    faq: [["Apakah tes mengetik ini gratis?", "Ya, semuanya. Akun juga tidak wajib: masuk hanya menambahkan riwayat dan posisi di papan peringkat."], ["Berapa kecepatan mengetik yang bagus?", `Dalam ${study("penelitian terhadap 168.000 orang")}, rata-ratanya 52 WPM, dan satu dari sepuluh orang mengetik lebih cepat dari sekitar 78 WPM. Untuk pekerjaan sehari-hari, akurasi di atas 95% lebih penting.`], ["Mengapa hasil saya berbeda di situs lain?", "Karena teks dan aturannya. GOATTYPE menghitung seperti Monkeytype: lima karakter adalah satu kata, dan kata yang salah tidak dihitung. Situs yang mengabaikan kesalahan menampilkan angka lebih tinggi."], ["Berapa lama sebaiknya tesnya?", "Satu menit adalah standar dan paling cocok untuk membandingkan. Lima belas dan tiga puluh detik menunjukkan kecepatan puncak; tiga dan lima menit menunjukkan daya tahan."], ["Bisakah saya berlatih dengan teks sendiri?", "Bisa. Pilih “Teks saya” di atas tes, lalu tempel esai, naskah, atau apa pun yang perlu Anda ketik."]],
  },
  zh: {
    scoreTitle: "这些数字是什么意思",
    score: [["字/分", "每分钟正确输入的字数，是中文打字最常用的速度单位。"], ["WPM", "国际通用的算法：把正确输入的字符（含空格）除以 5，再换算成一分钟。有错没改的词不计分。"], ["准确率", "正确按键占全部按键的比例。改正错字能保住速度，但按错的那一下仍会计入这里。"], ["稳定度", "每一秒的速度是否均匀。100% 表示速度完全没有变化。"]],
    fasterTitle: "怎样打得更快",
    faster: ["先找到几乎不出错的速度，保持一周。速度跟着准确率走，而不是反过来。", "看文章，不要看手。刚开始几天会觉得更慢，之后就好了。", "专门练习容易按错的键，每次测试后结果里都会列出来。每天十分钟，胜过周末一小时。"],
    faqTitle: "常见问题",
    faq: [["打字测试免费吗？", "完全免费，也不需要注册。登录后只是多了历史记录和排行榜。"], ["打字速度多少算快？", `在${study("一项有 16.8 万人参加的研究")}中，英文打字平均为 52 WPM，约十分之一的人超过 78 WPM。日常使用中，准确率保持在 95% 以上更重要。`], ["为什么和其他网站的成绩不一样？", "因为文章和规则不同。GOATTYPE 的算法与 Monkeytype 相同：五个字符算一个词，有错的词不计分。忽略错误的网站，数字会更高。"], ["测试多长时间合适？", "一分钟是通用标准，最适合比较。15 秒和 30 秒看最高速度，3 分钟和 5 分钟看能否保持。"], ["可以用自己的文章练习吗？", "可以。在测试上方选择“自定义”，粘贴作文、稿件或任何需要练习的文字。"]],
  },
  ja: {
    scoreTitle: "結果の見方",
    score: [["打/分", "1分間に正しく打てたキーの数です。日本のタイピングサイトでは、この数字を「WPM」と表示していることもあります。"], ["WPM", "世界標準の数え方にあわせて、5打鍵を1単語とした速さです。打/分を5で割った数になります。"], ["正確率", "押したキーのうち、正しかった割合です。打ち直しても、間違えたキーは1回として数えます。"], ["安定度", "1秒ごとの速さのばらつきです。100%に近いほど、一定のリズムで打てています。"]],
    fasterTitle: "速く打つためのコツ",
    faster: ["まずは、ほとんどミスしない速さで打ちましょう。速さは、正確さのあとについてきます。", "手元ではなく、画面を見ましょう。最初の数日はもどかしくても、指が場所を覚えると一気に楽になります。", "苦手なキーを重点的に練習しましょう。テストのあとに「練習したいキー」が表示されます。1日10分でも、続けると変わります。"],
    faqTitle: "よくある質問",
    faq: [["ゴットタイピングは無料ですか？", "はい、すべて無料です。登録しなくても使えます。ログインすると、履歴の保存とランキングへの参加ができます。"], ["「タイピングゴット」と同じサイトですか？", "はい。正式な名前はGOATTYPE（ゴットタイピング）です。GOATは「史上最高（Greatest Of All Time）」の略で、英語の「ヤギ」とかけています。「タイピングゴット」「ゴットタイピング」のどちらで検索しても、このサイトのことです。"], ["ローマ字の打ち方に決まりはありますか？", "ありません。「し」は shi でも si でも、「じ」は ji でも zi でも正解です。あなたの打ち方にあわせて、画面のガイドも変わります。"], ["学校のChromebookやタブレットでも使えますか？", "はい。インストールは不要で、ブラウザだけで動きます。スマートフォンやタブレットでは、フリック入力でもテストできます。"], ["どのくらい打てれば速いですか？", "文部科学省の2024年度の調査では、1分間に入力できた文字数の平均は、小学5年生で23.0字、中学2年生で33.2字、高校2年生で35.2字でした。くわしくは<a class=\"link\" href=\"/ja/typing-speed-average/\">タイピング速度の平均</a>をご覧ください。"]],
  },
  ko: {
    scoreTitle: "숫자가 뜻하는 것",
    score: [["타/분", "1분 동안 정확하게 누른 자판 수입니다. 한글은 자모 하나를 한 타로 셉니다."], ["WPM", "국제 표준 방식입니다. 맞게 입력한 글자를 5로 나누어 1분 기준으로 환산하며, 오타가 남은 단어는 점수에 들어가지 않습니다."], ["정확도", "누른 자판 가운데 맞은 비율입니다. 오타를 고쳐도 잘못 누른 기록은 여기에 남습니다."], ["일관성", "속도가 매초 얼마나 고르게 유지되었는지를 나타냅니다. 100%는 전혀 변하지 않았다는 뜻입니다."]],
    fasterTitle: "더 빨라지는 방법",
    faster: ["거의 틀리지 않는 속도를 찾아 일주일 동안 유지해 보세요. 속도는 정확도를 따라옵니다.", "손이 아니라 화면을 보세요. 며칠은 답답하지만 곧 익숙해집니다.", "자주 틀리는 키를 집중해서 연습하세요. 테스트가 끝나면 결과에 표시됩니다. 하루 10분이 일요일 한 시간보다 낫습니다."],
    faqTitle: "자주 묻는 질문",
    faq: [["타자 테스트는 무료인가요?", "네, 모두 무료이고 가입도 필요 없습니다. 로그인하면 기록 저장과 순위 참여가 추가됩니다."], ["어느 정도면 빠른 편인가요?", `${study("16만 8천 명이 참여한 연구")}에서 영문 타자 평균은 52 WPM이었고, 열 명 중 한 명은 약 78 WPM보다 빨랐습니다. 평소에는 정확도 95% 이상을 유지하는 것이 더 중요합니다.`], ["다른 사이트와 결과가 다른 이유는 무엇인가요?", "글과 규칙이 다르기 때문입니다. GOATTYPE은 Monkeytype과 같은 방식으로 계산합니다. 다섯 글자를 한 단어로 보고, 오타가 있는 단어는 세지 않습니다."], ["테스트 시간은 얼마가 좋나요?", "비교하기에는 1분이 표준입니다. 15초와 30초는 최고 속도를, 3분과 5분은 지구력을 보여 줍니다."], ["내 글로 연습할 수 있나요?", "네. 테스트 위의 ‘내 글’을 고르고 연습할 글을 붙여 넣으세요."]],
  },
};
