import type { Locale } from "../lib/i18n";

type SeoDict = {
  metaHeading: string;
  introA: string;
  introB: string;
  howHeading: string;
  howA: string;
  howB: string;
  chartHeading: string;
  chartIntro: string;
  tableLevel: string;
  tableWpm: string;
  tableMeaning: string;
  tableNext: string;
};

const SEO: Record<Exclude<Locale, "en">, SeoDict> = {
  es: { metaHeading: "\u00bfQu\u00e9 es un test de mecanograf\u00eda gratis?", introA: "Un <strong>test de mecanograf\u00eda gratis</strong> mide en segundos tu velocidad de escritura y tu precisi\u00f3n al teclear un texto durante un tiempo determinado. GOATTYPE calcula tu WPM (palabras por minuto), tu precisi\u00f3n y tus errores al finalizar cada intento.", introB: "Puedes practicar sin crear una cuenta: elige dificultad y duraci\u00f3n, escribe el texto mostrado y consulta tus resultados al instante. Es una forma r\u00e1pida y honesta de medir tu velocidad de escritura online. El test de mecanografía de 1 minuto es perfecto para un chequeo rápido, mientras que las pruebas más largas te ayudan a trabajar la constancia.", howHeading: "C\u00f3mo funciona el test de mecanograf\u00eda online y qui\u00e9n puede usarlo", howA: "Elige entre las dificultades F\u00e1cil, Medio o Dif\u00edcil y selecciona una duraci\u00f3n de 1, 2, 3 o 5 minutos. El cron\u00f3metro se activa autom\u00e1ticamente en cuanto empiezas a escribir, y el indicador de posici\u00f3n te muestra siempre d\u00f3nde est\u00e1s en el texto.", howB: "Este test de mecanograf\u00eda es \u00fatil para estudiantes, profesionales, principiantes y cualquier persona que quiera medir o mejorar su velocidad de escritura en teclado. Puedes repetir la prueba tantas veces como quieras para trabajar tu precisi\u00f3n antes de aumentar la velocidad. Tambi\u00e9n puedes usar el modo personalizado para practicar con tu propio texto, ideal para una pr\u00e1ctica de texto m\u00e1s espec\u00edfica.", chartHeading: "Tabla de velocidad de mecanograf\u00eda", chartIntro: "El WPM es un buen punto de referencia, pero conviene interpretarlo junto con la precisi\u00f3n y las condiciones de la prueba. Compara tus propios resultados en condiciones similares para ver tu progreso real.", tableLevel: "Nivel", tableWpm: "WPM", tableMeaning: "Qu\u00e9 significa", tableNext: "Siguiente objetivo" },
  de: { metaHeading: "Was ist ein kostenloser Schreibtest?", introA: "Ein <strong>kostenloser Schreibtest</strong> misst in Sekunden, wie schnell und genau du einen angezeigten Text auf der Tastatur eingibst. GOATTYPE berechnet nach jedem Versuch deine WPM (W\u00f6rter pro Minute), deine Genauigkeit und deine Fehler.", introB: "Du kannst ohne Konto \u00fcben: W\u00e4hle Schwierigkeit und Dauer, tippe den angezeigten Text und sieh deine Ergebnisse sofort. Es ist eine schnelle und ehrliche Art, deine Tippgeschwindigkeit online zu messen. Der 1-Minuten-Schreibtest eignet sich für einen schnellen Check, während längere Tests Ausdauer und Rhythmus trainieren.", howHeading: "So funktioniert der Online-Schreibtest und wer ihn nutzen kann", howA: "W\u00e4hle zwischen Leicht, Mittel oder Schwer und w\u00e4hle eine Dauer von 1, 2, 3 oder 5 Minuten. Der Timer startet automatisch, sobald du zu tippen beginnst, und der Cursor zeigt dir immer deine aktuelle Position im Text.", howB: "Dieser Schreibtest ist n\u00fctzlich f\u00fcr Sch\u00fcler, Berufst\u00e4tige, Anf\u00e4nger und alle, die ihre Tippgeschwindigkeit messen oder verbessern m\u00f6chten. Du kannst den Test beliebig oft wiederholen, um zuerst deine Genauigkeit zu verbessern, bevor du die Geschwindigkeit steigerst. Du kannst au\u00dferdem den benutzerdefinierten Modus nutzen, um mit deinem eigenen Text zu \u00fcben \u2013 ideal f\u00fcr gezieltes Text-Training.", chartHeading: "Tippgeschwindigkeits-Tabelle", chartIntro: "WPM ist ein guter Richtwert, sollte aber zusammen mit Genauigkeit und Testbedingungen betrachtet werden. Vergleiche deine eigenen Ergebnisse unter \u00e4hnlichen Bedingungen, um echten Fortschritt zu sehen.", tableLevel: "Stufe", tableWpm: "WPM", tableMeaning: "Bedeutung", tableNext: "N\u00e4chstes Ziel" },
  fr: { metaHeading: "Qu'est-ce qu'un test de frappe gratuit ?", introA: "Un <strong>test de frappe gratuit</strong> mesure en quelques secondes votre vitesse de frappe et votre pr\u00e9cision en tapant un texte affich\u00e9 pendant une dur\u00e9e d\u00e9termin\u00e9e. GOATTYPE calcule votre WPM (mots par minute), votre pr\u00e9cision et vos erreurs \u00e0 la fin de chaque essai.", introB: "Vous pouvez vous entra\u00eener sans cr\u00e9er de compte : choisissez la difficult\u00e9 et la dur\u00e9e, tapez le texte affich\u00e9 et consultez vos r\u00e9sultats instantan\u00e9ment. C'est une fa\u00e7on rapide et honn\u00eate de mesurer votre vitesse de frappe en ligne. Le test de frappe d’une minute est parfait pour un contrôle rapide, tandis que les tests plus longs travaillent la régularité.", howHeading: "Comment fonctionne le test de frappe en ligne et qui peut l'utiliser", howA: "Choisissez entre Facile, Moyen ou Difficile, puis s\u00e9lectionnez une dur\u00e9e de 1, 2, 3 ou 5 minutes. Le chronom\u00e8tre d\u00e9marre automatiquement d\u00e8s que vous commencez \u00e0 taper, et le curseur indique toujours votre position actuelle dans le texte.", howB: "Ce test de frappe est utile pour les \u00e9tudiants, les professionnels, les d\u00e9butants et toute personne souhaitant mesurer ou am\u00e9liorer sa vitesse de frappe au clavier. Vous pouvez r\u00e9p\u00e9ter le test autant de fois que vous le souhaitez pour travailler votre pr\u00e9cision avant d'augmenter votre vitesse. Vous pouvez aussi utiliser le mode personnalis\u00e9 pour taper votre propre texte, id\u00e9al pour un entrainement textuel cibl\u00e9.", chartHeading: "Tableau des vitesses de frappe", chartIntro: "Le WPM est une bonne r\u00e9f\u00e9rence, mais il doit \u00eatre interpr\u00e9t\u00e9 avec la pr\u00e9cision et les conditions du test. Comparez vos propres r\u00e9sultats dans des conditions similaires pour voir vos progr\u00e8s r\u00e9els.", tableLevel: "Niveau", tableWpm: "WPM", tableMeaning: "Signification", tableNext: "Objectif suivant" },
  it: { metaHeading: "Cos'\u00e8 un test di digitazione gratuito?", introA: "Un <strong>test di digitazione gratuito</strong> misura in pochi secondi la tua velocit\u00e0 e precisione digitando un testo visualizzato per un tempo stabilito. GOATTYPE calcola il tuo WPM (parole al minuto), la precisione e gli errori al termine di ogni tentativo.", introB: "Puoi allenarti senza creare un account: scegli difficolt\u00e0 e durata, digita il testo mostrato e visualizza subito i tuoi risultati. \u00c8 un modo rapido e onesto per misurare la tua velocità di digitazione online. Il test di digitazione da 1 minuto è ideale per un controllo rapido, mentre le prove più lunghe allenano la costanza.", howHeading: "Come funziona il test di digitazione online e chi pu\u00f2 usarlo", howA: "Scegli tra Facile, Medio o Difficile e seleziona una durata di 1, 2, 3 o 5 minuti. Il timer si avvia automaticamente non appena inizi a digitare, e il cursore mostra sempre la tua posizione attuale nel testo.", howB: "Questo test di digitazione \u00e8 utile per studenti, professionisti, principianti e chiunque voglia misurare o migliorare la propria velocit\u00e0 di digitazione. Puoi ripetere il test tutte le volte che vuoi per lavorare sulla precisione prima di aumentare la velocit\u00e0. Puoi anche usare la modalit\u00e0 personalizzata per digitare un testo a tua scelta, ideale per un'esercitazione di testo mirata.", chartHeading: "Tabella delle velocit\u00e0 di digitazione", chartIntro: "Il WPM \u00e8 un buon punto di riferimento, ma va interpretato insieme alla precisione e alle condizioni del test. Confronta i tuoi risultati in condizioni simili per vedere i tuoi progressi reali.", tableLevel: "Livello", tableWpm: "WPM", tableMeaning: "Significato", tableNext: "Prossimo obiettivo" },
  pt: { metaHeading: "O que \u00e9 um teste de digita\u00e7\u00e3o gratuito?", introA: "Um <strong>teste de digita\u00e7\u00e3o gratuito</strong> mede em segundos sua velocidade e precis\u00e3o ao digitar um texto exibido durante um tempo definido. O GOATTYPE calcula seu WPM (palavras por minuto), precis\u00e3o e erros ao final de cada tentativa.", introB: "Voc\u00ea pode praticar sem criar uma conta: escolha dificuldade e dura\u00e7\u00e3o, digite o texto exibido e veja seus resultados instantaneamente. \u00c9 uma forma r\u00e1pida e honesta de medir sua velocidade de digitação online. O teste de digitação de 1 minuto é ideal para uma verificação rápida, enquanto os testes mais longos treinam a consistência.", howHeading: "Como funciona o teste de digita\u00e7\u00e3o online e quem pode us\u00e1-lo", howA: "Escolha entre F\u00e1cil, M\u00e9dio ou Dif\u00edcil e selecione uma dura\u00e7\u00e3o de 1, 2, 3 ou 5 minutos. O cron\u00f4metro come\u00e7a automaticamente assim que voc\u00ea come\u00e7a a digitar, e o cursor sempre mostra sua posi\u00e7\u00e3o atual no texto.", howB: "Este teste de digita\u00e7\u00e3o \u00e9 \u00fatil para estudantes, profissionais, principiantes e qualquer pessoa que queira medir ou melhorar sua velocidade de digita\u00e7\u00e3o. Voc\u00ea pode repetir o teste quantas vezes quiser para trabalhar sua precis\u00e3o antes de aumentar a velocidade. Voc\u00ea tamb\u00e9m pode usar o modo personalizado para digitar seu pr\u00f3prio texto, ideal para uma pr\u00e1tica de texto mais espec\u00edfica.", chartHeading: "Tabela de velocidade de digita\u00e7\u00e3o", chartIntro: "O WPM \u00e9 uma boa refer\u00eancia, mas deve ser interpretado junto com a precis\u00e3o e as condi\u00e7\u00f5es do teste. Compare seus pr\u00f3prios resultados em condi\u00e7\u00f5es semelhantes para ver seu progresso real.", tableLevel: "N\u00edvel", tableWpm: "WPM", tableMeaning: "O que significa", tableNext: "Pr\u00f3xima meta" },
  pl: { metaHeading: "Co to jest darmowy test pisania?", introA: "<strong>Darmowy test pisania</strong> w kilka sekund mierzy Twoj\u0105 szybko\u015b\u0107 i dok\u0142adno\u015b\u0107 podczas pisania wy\u015bwietlonego tekstu w okre\u015blonym czasie. GOATTYPE obliczy Tw\u00f3j WPM (s\u0142owa na minut\u0119), dok\u0142adno\u015b\u0107 i b\u0142\u0119dy po ka\u017cdej pr\u00f3bie.", introB: "Mo\u017cesz trenowa\u0107 bez konta: wybierz trudno\u015b\u0107 i czas trwania, wpisz wy\u015bwietlony tekst i zobacz wyniki natychmiast. To szybki i uczciwy spos\u00f3b na sprawdzenie swojej szybkości pisania online. Jednominutowy test pisania sprawdzi się przy szybkiej kontroli, a dłuższe testy pomagają pracować nad równym tempem.", howHeading: "Jak dzia\u0142a test pisania online i kto mo\u017ce go u\u017cywa\u0107", howA: "Wybierz \u0141atwy, \u015aredni lub Trudny poziom, a nast\u0119pnie czas trwania 1, 2, 3 lub 5 minut. Stoper uruchamia si\u0119 automatycznie, gdy zaczynasz pisa\u0107, a kursor zawsze wskazuje Twoj\u0105 aktualn\u0105 pozycj\u0119 w tek\u015bcie.", howB: "Ten test pisania jest przydatny dla uczni\u00f3w, profesjonalist\u00f3w, pocz\u0105tkuj\u0105cych i ka\u017cdego, kto chce zmierzy\u0107 lub poprawi\u0107 swoj\u0105 szybko\u015b\u0107 pisania. Mo\u017cesz powtarza\u0107 test tak cz\u0119sto, jak chcesz, aby najpierw popracowa\u0107 nad dok\u0142adno\u015bci\u0105, a potem zwi\u0119ksza\u0107 szybko\u015b\u0107. Mo\u017cesz te\u017c skorzysta\u0107 z trybu niestandardowego, aby pisa\u0107 w\u0142asny tekst \u2014 to \u015bwietna praktyka tekstu dopasowana do Twoich potrzeb.", chartHeading: "Tabela szybko\u015bci pisania", chartIntro: "WPM to dobry punkt odniesienia, ale nale\u017cy go interpretowa\u0107 wraz z dok\u0142adno\u015bci\u0105 i warunkami testu. Por\u00f3wnuj w\u0142asne wyniki w podobnych warunkach, aby zobaczy\u0107 realne post\u0119py.", tableLevel: "Poziom", tableWpm: "WPM", tableMeaning: "Co to znaczy", tableNext: "Nast\u0119pny cel" },
  tr: { metaHeading: "\u00dccretsiz yazma testi nedir?", introA: "<strong>\u00dccretsiz yazma testi</strong>, belirli bir s\u00fcre i\u00e7inde g\u00f6sterilen bir metni yazarken h\u0131z\u0131n\u0131 ve do\u011frulu\u011funu saniyeler i\u00e7inde \u00f6l\u00e7er. GOATTYPE, her denemenin sonunda WPM'ini (dakikadaki kelime say\u0131s\u0131), do\u011frulu\u011funu ve hatalar\u0131n\u0131 hesaplar.", introB: "Hesap olu\u015fturmadan pratik yapabilirsin: zorluk ve s\u00fcre se\u00e7, g\u00f6sterilen metni yaz ve sonu\u00e7lar\u0131n\u0131 an\u0131nda g\u00f6r. \u00c7evrimi\u00e7i yazma hızını ölçmenin hızlı ve dürüst bir yoludur. 1 dakikalık klavye hız testi hızlı bir kontrol için idealdir; daha uzun testler ritim ve dayanıklılığı geliştirir.", howHeading: "\u00c7evrimi\u00e7i yazma testi nas\u0131l \u00e7al\u0131\u015f\u0131r ve kimler kullanabilir", howA: "Kolay, Orta veya Zor aras\u0131ndan se\u00e7, ard\u0131ndan 1, 2, 3 veya 5 dakikal\u0131k bir s\u00fcre belirle. Yazmaya ba\u015flad\u0131\u011f\u0131n anda zamanlay\u0131c\u0131 otomatik olarak ba\u015flar ve imle\u00e7 her zaman metindeki mevcut konumunu g\u00f6sterir.", howB: "Bu yazma testi \u00f6\u011frenciler, profesyoneller, yeni ba\u015flayanlar ve yazma h\u0131z\u0131n\u0131 \u00f6l\u00e7mek veya geli\u015ftirmek isteyen herkes i\u00e7in kullan\u0131\u015fl\u0131d\u0131r. H\u0131z\u0131n\u0131 art\u0131rmadan \u00f6nce do\u011frulu\u011fun \u00fczerinde \u00e7al\u0131\u015fmak i\u00e7in testi istedi\u011fin kadar tekrarlayabilirsin. Kendi metnini yazmak i\u00e7in \u00f6zel modu da kullanabilirsin; bu, hedefe y\u00f6nelik bir metin prati\u011fi i\u00e7in idealdir.", chartHeading: "Yazma h\u0131z\u0131 tablosu", chartIntro: "WPM iyi bir referans noktas\u0131d\u0131r, ancak do\u011fruluk ve test ko\u015fullar\u0131yla birlikte de\u011ferlendirilmelidir. Ger\u00e7ek ilerlemeni g\u00f6rmek i\u00e7in kendi sonu\u00e7lar\u0131n\u0131 benzer ko\u015fullarda kar\u015f\u0131la\u015ft\u0131r.", tableLevel: "Seviye", tableWpm: "WPM", tableMeaning: "Ne anlama gelir", tableNext: "Sonraki hedef" },
  uk: { metaHeading: "\u0429\u043e \u0442\u0430\u043a\u0435 \u0431\u0435\u0437\u043a\u043e\u0448\u0442\u043e\u0432\u043d\u0438\u0439 \u0442\u0435\u0441\u0442 \u043d\u0430\u0431\u043e\u0440\u0443 \u0442\u0435\u043a\u0441\u0442\u0443?", introA: "<strong>\u0411\u0435\u0437\u043a\u043e\u0448\u0442\u043e\u0432\u043d\u0438\u0439 \u0442\u0435\u0441\u0442 \u043d\u0430\u0431\u043e\u0440\u0443 \u0442\u0435\u043a\u0441\u0442\u0443</strong> \u0437\u0430 \u043a\u0456\u043b\u044c\u043a\u0430 \u0441\u0435\u043a\u0443\u043d\u0434 \u0432\u0438\u043c\u0456\u0440\u044e\u0454 \u0432\u0430\u0448\u0443 \u0448\u0432\u0438\u0434\u043a\u0456\u0441\u0442\u044c \u0456 \u0442\u043e\u0447\u043d\u0456\u0441\u0442\u044c \u043f\u0456\u0434 \u0447\u0430\u0441 \u0432\u0432\u0435\u0434\u0435\u043d\u043d\u044f \u043f\u043e\u043a\u0430\u0437\u0430\u043d\u043e\u0433\u043e \u0442\u0435\u043a\u0441\u0442\u0443 \u0437\u0430 \u0432\u0438\u0437\u043d\u0430\u0447\u0435\u043d\u0438\u0439 \u0447\u0430\u0441. GOATTYPE \u0440\u043e\u0437\u0440\u0430\u0445\u043e\u0432\u0443\u0454 \u0432\u0430\u0448 WPM (\u0441\u043b\u0456\u0432 \u0437\u0430 \u0445\u0432\u0438\u043b\u0438\u043d\u0443), \u0442\u043e\u0447\u043d\u0456\u0441\u0442\u044c \u0456 \u043f\u043e\u043c\u0438\u043b\u043a\u0438 \u043f\u0456\u0441\u043b\u044f \u043a\u043e\u0436\u043d\u043e\u0457 \u0441\u043f\u0440\u043e\u0431\u0438.", introB: "\u0412\u0438 \u043c\u043e\u0436\u0435\u0442\u0435 \u0442\u0440\u0435\u043d\u0443\u0432\u0430\u0442\u0438\u0441\u044f \u0431\u0435\u0437 \u0441\u0442\u0432\u043e\u0440\u0435\u043d\u043d\u044f \u043e\u0431\u043b\u0456\u043a\u043e\u0432\u043e\u0433\u043e \u0437\u0430\u043f\u0438\u0441\u0443: \u0432\u0438\u0431\u0435\u0440\u0456\u0442\u044c \u0441\u043a\u043b\u0430\u0434\u043d\u0456\u0441\u0442\u044c \u0456 \u0442\u0440\u0438\u0432\u0430\u043b\u0456\u0441\u0442\u044c, \u0432\u0432\u0435\u0434\u0456\u0442\u044c \u043f\u043e\u043a\u0430\u0437\u0430\u043d\u0438\u0439 \u0442\u0435\u043a\u0441\u0442 \u0456 \u043e\u0434\u0440\u0430\u0437\u0443 \u043f\u043e\u0431\u0430\u0447\u0438\u0442\u0435 \u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442\u0438. \u0426\u0435 \u0448\u0432\u0438\u0434\u043a\u0438\u0439 \u0456 \u0447\u0435\u0441\u043d\u0438\u0439 \u0441\u043f\u043e\u0441\u0456\u0431 \u0432\u0438\u043c\u0456\u0440\u044f\u0442\u0438 швидкість набору тексту онлайн. Однохвилинний тест друку підійде для швидкої перевірки, а довші тести допоможуть відпрацювати стабільний темп.", howHeading: "\u042f\u043a \u043f\u0440\u0430\u0446\u044e\u0454 \u043e\u043d\u043b\u0430\u0439\u043d-\u0442\u0435\u0441\u0442 \u043d\u0430\u0431\u043e\u0440\u0443 \u0442\u0435\u043a\u0441\u0442\u0443 \u0456 \u0445\u0442\u043e \u043c\u043e\u0436\u0435 \u043d\u0438\u043c \u043a\u043e\u0440\u0438\u0441\u0442\u0443\u0432\u0430\u0442\u0438\u0441\u044f", howA: "\u0412\u0438\u0431\u0435\u0440\u0456\u0442\u044c \u041b\u0435\u0433\u043a\u0438\u0439, \u0421\u0435\u0440\u0435\u0434\u043d\u0456\u0439 \u0430\u0431\u043e \u0421\u043a\u043b\u0430\u0434\u043d\u0438\u0439 \u0440\u0456\u0432\u0435\u043d\u044c, \u0430 \u043f\u043e\u0442\u0456\u043c \u0442\u0440\u0438\u0432\u0430\u043b\u0456\u0441\u0442\u044c 1, 2, 3 \u0430\u0431\u043e 5 \u0445\u0432\u0438\u043b\u0438\u043d. \u0422\u0430\u0439\u043c\u0435\u0440 \u0430\u0432\u0442\u043e\u043c\u0430\u0442\u0438\u0447\u043d\u043e \u0437\u0430\u043f\u0443\u0441\u043a\u0430\u0454\u0442\u044c\u0441\u044f, \u0449\u043e\u0439\u043d\u043e \u0432\u0438 \u043f\u043e\u0447\u0438\u043d\u0430\u0454\u0442\u0435 \u0432\u0432\u043e\u0434\u0438\u0442\u0438 \u0442\u0435\u043a\u0441\u0442, \u0430 \u043a\u0443\u0440\u0441\u043e\u0440 \u0437\u0430\u0432\u0436\u0434\u0438 \u043f\u043e\u043a\u0430\u0437\u0443\u0454 \u0432\u0430\u0448\u0443 \u043f\u043e\u0442\u043e\u0447\u043d\u0443 \u043f\u043e\u0437\u0438\u0446\u0456\u044e \u0432 \u0442\u0435\u043a\u0441\u0442\u0456.", howB: "\u0426\u0435\u0439 \u0442\u0435\u0441\u0442 \u043d\u0430\u0431\u043e\u0440\u0443 \u0442\u0435\u043a\u0441\u0442\u0443 \u043a\u043e\u0440\u0438\u0441\u043d\u0438\u0439 \u0434\u043b\u044f \u0441\u0442\u0443\u0434\u0435\u043d\u0442\u0456\u0432, \u043f\u0440\u043e\u0444\u0435\u0441\u0456\u043e\u043d\u0430\u043b\u0456\u0432, \u043f\u043e\u0447\u0430\u0442\u043a\u0456\u0432\u0446\u0456\u0432 \u0456 \u0431\u0443\u0434\u044c-\u043a\u043e\u0433\u043e, \u0445\u0442\u043e \u0445\u043e\u0447\u0435 \u0432\u0438\u043c\u0456\u0440\u044f\u0442\u0438 \u0430\u0431\u043e \u043f\u043e\u043a\u0440\u0430\u0449\u0438\u0442\u0438 \u0448\u0432\u0438\u0434\u043a\u0456\u0441\u0442\u044c \u043d\u0430\u0431\u043e\u0440\u0443 \u0442\u0435\u043a\u0441\u0442\u0443. \u0412\u0438 \u043c\u043e\u0436\u0435\u0442\u0435 \u043f\u043e\u0432\u0442\u043e\u0440\u044e\u0432\u0430\u0442\u0438 \u0442\u0435\u0441\u0442 \u0441\u0442\u0456\u043b\u044c\u043a\u0438 \u0440\u0430\u0437\u0456\u0432, \u0441\u043a\u0456\u043b\u044c\u043a\u0438 \u0445\u043e\u0447\u0435\u0442\u0435, \u0449\u043e\u0431 \u0441\u043f\u043e\u0447\u0430\u0442\u043a\u0443 \u043f\u043e\u043f\u0440\u0430\u0446\u044e\u0432\u0430\u0442\u0438 \u043d\u0430\u0434 \u0442\u043e\u0447\u043d\u0456\u0441\u0442\u044e, \u0430 \u043f\u043e\u0442\u0456\u043c \u0437\u0431\u0456\u043b\u044c\u0448\u0443\u0432\u0430\u0442\u0438 \u0448\u0432\u0438\u0434\u043a\u0456\u0441\u0442\u044c. \u0412\u0438 \u0442\u0430\u043a\u043e\u0436 \u043c\u043e\u0436\u0435\u0442\u0435 \u0441\u043a\u043e\u0440\u0438\u0441\u0442\u0430\u0442\u0438\u0441\u044f \u0432\u043b\u0430\u0441\u043d\u0438\u043c \u0440\u0435\u0436\u0438\u043c\u043e\u043c, \u0449\u043e\u0431 \u0434\u0440\u0443\u043a\u0443\u0432\u0430\u0442\u0438 \u0441\u0432\u0456\u0439 \u0442\u0435\u043a\u0441\u0442 \u2014 \u0446\u0435 \u0447\u0443\u0434\u043e\u0432\u0430 \u0442\u0435\u043a\u0441\u0442\u043e\u0432\u0430 \u043f\u0440\u0430\u043a\u0442\u0438\u043a\u0430 \u043f\u0456\u0434 \u0432\u0430\u0448\u0456 \u043f\u043e\u0442\u0440\u0435\u0431\u0438.", chartHeading: "\u0422\u0430\u0431\u043b\u0438\u0446\u044f \u0448\u0432\u0438\u0434\u043a\u043e\u0441\u0442\u0456 \u043d\u0430\u0431\u043e\u0440\u0443 \u0442\u0435\u043a\u0441\u0442\u0443", chartIntro: "WPM \u2014 \u0445\u043e\u0440\u043e\u0448\u0438\u0439 \u043e\u0440\u0456\u0454\u043d\u0442\u0438\u0440, \u0430\u043b\u0435 \u0439\u043e\u0433\u043e \u0432\u0430\u0440\u0442\u043e \u0440\u043e\u0437\u0433\u043b\u044f\u0434\u0430\u0442\u0438 \u0440\u0430\u0437\u043e\u043c \u0456\u0437 \u0442\u043e\u0447\u043d\u0456\u0441\u0442\u044e \u0442\u0430 \u0443\u043c\u043e\u0432\u0430\u043c\u0438 \u0442\u0435\u0441\u0442\u0443. \u041f\u043e\u0440\u0456\u0432\u043d\u044e\u0439\u0442\u0435 \u0432\u043b\u0430\u0441\u043d\u0456 \u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442\u0438 \u0437\u0430 \u043f\u043e\u0434\u0456\u0431\u043d\u0438\u0445 \u0443\u043c\u043e\u0432, \u0449\u043e\u0431 \u043f\u043e\u0431\u0430\u0447\u0438\u0442\u0438 \u0441\u043f\u0440\u0430\u0432\u0436\u043d\u0456\u0439 \u043f\u0440\u043e\u0433\u0440\u0435\u0441.", tableLevel: "\u0420\u0456\u0432\u0435\u043d\u044c", tableWpm: "WPM", tableMeaning: "\u0429\u043e \u043e\u0437\u043d\u0430\u0447\u0430\u0454", tableNext: "\u041d\u0430\u0441\u0442\u0443\u043f\u043d\u0430 \u0446\u0456\u043b\u044c" },
  id: { metaHeading: "Apa itu tes mengetik gratis?", introA: "<strong>Tes mengetik gratis</strong> mengukur dalam hitungan detik seberapa cepat dan akurat kamu mengetik teks yang ditampilkan dalam waktu tertentu. GOATTYPE menghitung WPM (kata per menit), akurasi, dan kesalahanmu setelah setiap percobaan.", introB: "Kamu bisa berlatih tanpa membuat akun: pilih tingkat kesulitan dan durasi, ketik teks yang ditampilkan, dan lihat hasilmu secara instan. Ini adalah cara cepat dan jujur untuk mengukur kecepatan mengetikmu secara online. Tes mengetik 1 menit cocok untuk pengecekan cepat, sedangkan tes yang lebih lama melatih konsistensi.", howHeading: "Cara kerja tes mengetik online dan siapa yang bisa menggunakannya", howA: "Pilih Mudah, Sedang, atau Sulit, lalu pilih durasi 1, 2, 3, atau 5 menit. Timer dimulai otomatis begitu kamu mulai mengetik, dan kursor selalu menunjukkan posisimu saat ini dalam teks.", howB: "Tes mengetik ini bermanfaat untuk siswa, profesional, pemula, dan siapa pun yang ingin mengukur atau meningkatkan kecepatan mengetiknya. Kamu bisa mengulang tes sesering yang kamu inginkan untuk melatih akurasi sebelum meningkatkan kecepatan. Kamu juga bisa menggunakan mode kustom untuk mengetik teks milikmu sendiri, cocok untuk teks latihan yang lebih spesifik.", chartHeading: "Tabel kecepatan mengetik", chartIntro: "WPM adalah acuan yang baik, tetapi sebaiknya ditafsirkan bersama akurasi dan kondisi tes. Bandingkan hasilmu sendiri dalam kondisi serupa untuk melihat kemajuan nyata.", tableLevel: "Tingkat", tableWpm: "WPM", tableMeaning: "Artinya", tableNext: "Target berikutnya" },
  zh: { metaHeading: "\u4ec0\u4e48\u662f\u514d\u8d39\u6253\u5b57\u6d4b\u8bd5\uff1f", introA: "<strong>\u514d\u8d39\u6253\u5b57\u6d4b\u8bd5</strong>\u80fd\u5728\u51e0\u79d2\u949f\u5185\u8861\u91cf\u4f60\u5728\u89c4\u5b9a\u65f6\u95f4\u5185\u8f93\u5165\u663e\u793a\u6587\u672c\u7684\u901f\u5ea6\u548c\u51c6\u786e\u5ea6\u3002GOATTYPE\u4f1a\u5728\u6bcf\u6b21\u5c1d\u8bd5\u7ed3\u675f\u540e\u8ba1\u7b97\u4f60\u7684WPM\uff08\u6bcf\u5206\u949f\u5b57\u6570\uff09\u3001\u51c6\u786e\u7387\u548c\u9519\u8bef\u6570\u3002", introB: "\u4f60\u53ef\u4ee5\u65e0\u9700\u6ce8\u518c\u8d26\u6237\u5373\u53ef\u7ec3\u4e60\uff1a\u9009\u62e9\u96be\u5ea6\u548c\u65f6\u957f\uff0c\u8f93\u5165\u663e\u793a\u7684\u6587\u672c\uff0c\u5373\u53ef\u7acb\u5373\u67e5\u770b\u7ed3\u679c\u3002\u8fd9\u662f\u4e00\u79cd\u5feb\u901f\u3001\u771f\u5b9e\u5730\u8861\u91cf在线打字速度的方式。 1 分钟打字测试适合快速检测,更长时间的测试有助于锻炼稳定的节奏。", howHeading: "\u5728\u7ebf\u6253\u5b57\u6d4b\u8bd5\u7684\u5de5\u4f5c\u539f\u7406\u4ee5\u53ca\u9002\u7528\u4eba\u7fa4", howA: "\u9009\u62e9\u7b80\u5355\u3001\u4e2d\u7b49\u6216\u56f0\u96be\u96be\u5ea6\uff0c\u7136\u540e\u9009\u62e91\u30012\u30013\u62165\u5206\u949f\u7684\u65f6\u957f\u3002\u5f53\u4f60\u5f00\u59cb\u8f93\u5165\u65f6\uff0c\u8ba1\u65f6\u5668\u4f1a\u81ea\u52a8\u542f\u52a8\uff0c\u5149\u6807\u4f1a\u4e00\u76f4\u663e\u793a\u4f60\u5728\u6587\u672c\u4e2d\u7684\u5f53\u524d\u4f4d\u7f6e\u3002", howB: "\u8fd9\u4e2a\u6253\u5b57\u6d4b\u8bd5\u5bf9\u5b66\u751f\u3001\u804c\u573a\u4eba\u58eb\u3001\u521d\u5b66\u8005\u4ee5\u53ca\u4efb\u4f55\u60f3\u8981\u8861\u91cf\u6216\u63d0\u5347\u6253\u5b57\u901f\u5ea6\u7684\u4eba\u90fd\u5f88\u6709\u7528\u3002\u4f60\u53ef\u4ee5\u968f\u610f\u91cd\u590d\u6d4b\u8bd5\uff0c\u5148\u63d0\u5347\u51c6\u786e\u7387\uff0c\u518d\u9010\u6b65\u63d0\u9ad8\u901f\u5ea6\u3002\u4f60\u8fd8\u53ef\u4ee5\u4f7f\u7528\u81ea\u5b9a\u4e49\u6a21\u5f0f\u8f93\u5165\u81ea\u5df1\u7684\u6587\u672c\uff0c\u8fdb\u884c\u66f4\u6709\u9488\u5bf9\u6027\u7684\u6587\u672c\u7ec3\u4e60\u3002", chartHeading: "\u6253\u5b57\u901f\u5ea6\u56fe\u8868", chartIntro: "WPM\u662f\u4e00\u4e2a\u5f88\u597d\u7684\u53c2\u8003\u6307\u6807\uff0c\u4f46\u5e94\u7ed3\u5408\u51c6\u786e\u7387\u548c\u6d4b\u8bd5\u6761\u4ef6\u6765\u89e3\u8bfb\u3002\u5728\u76f8\u4f3c\u6761\u4ef6\u4e0b\u6bd4\u8f83\u81ea\u5df1\u7684\u7ed3\u679c\uff0c\u80fd\u770b\u51fa\u771f\u6b63\u7684\u8fdb\u6b65\u3002", tableLevel: "\u7ea7\u522b", tableWpm: "WPM", tableMeaning: "\u542b\u4e49", tableNext: "\u4e0b\u4e00\u4e2a\u76ee\u6807" },
  ja: { metaHeading: "\u7121\u6599\u30bf\u30a4\u30d4\u30f3\u30b0\u30c6\u30b9\u30c8\u3068\u306f\uff1f", introA: "<strong>\u7121\u6599\u30bf\u30a4\u30d4\u30f3\u30b0\u30c6\u30b9\u30c8</strong>\u306f\u3001\u6c7a\u3081\u3089\u308c\u305f\u6642\u9593\u5185\u306b\u8868\u793a\u3055\u308c\u305f\u6587\u7ae0\u3092\u5165\u529b\u3059\u308b\u3053\u3068\u3067\u3001\u3042\u306a\u305f\u306e\u30bf\u30a4\u30d4\u30f3\u30b0\u901f\u5ea6\u3068\u6b63\u78ba\u3055\u3092\u6570\u79d2\u3067\u6e2c\u5b9a\u3057\u307e\u3059\u3002GOATTYPE\u306f\u3001\u5404\u8a66\u884c\u306e\u7d42\u4e86\u6642\u306bWPM\uff081\u5206\u3042\u305f\u308a\u306e\u5358\u8a9e\u6570\uff09\u3001\u6b63\u78ba\u7387\u3001\u30a8\u30e9\u30fc\u6570\u3092\u7b97\u51fa\u3057\u307e\u3059\u3002", introB: "\u30a2\u30ab\u30a6\u30f3\u30c8\u3092\u4f5c\u6210\u305b\u305a\u306b\u7df4\u7fd2\u3067\u304d\u307e\u3059\u3002\u96e3\u6613\u5ea6\u3068\u6642\u9593\u3092\u9078\u3073\u3001\u8868\u793a\u3055\u308c\u305f\u6587\u7ae0\u3092\u5165\u529b\u3059\u308c\u3070\u3001\u7d50\u679c\u306f\u3059\u3050\u306b\u8868\u793a\u3055\u308c\u307e\u3059\u3002\u30aa\u30f3\u30e9\u30a4\u30f3\u3067\u30bf\u30a4\u30d4\u30f3\u30b0\u901f\u5ea6\u3092\u6e2c\u308b\u3001手軽で正確な方法です。 1分タイピングテストは手軽なチェックに最適で、長めのテストは安定したリズム作りに役立ちます。", howHeading: "\u30aa\u30f3\u30e9\u30a4\u30f3\u30bf\u30a4\u30d4\u30f3\u30b0\u30c6\u30b9\u30c8\u306e\u4ed5\u7d44\u307f\u3068\u5bfe\u8c61\u8005", howA: "\u300c\u7c21\u5358\u300d\u300c\u666e\u901a\u300d\u300c\u96e3\u3057\u3044\u300d\u306e\u4e2d\u304b\u3089\u96e3\u6613\u5ea6\u3092\u9078\u3073\u30011\u5206\u30012\u5206\u30013\u5206\u30015\u5206\u306e\u4e2d\u304b\u3089\u6642\u9593\u3092\u9078\u3073\u307e\u3059\u3002\u6587\u5b57\u3092\u5165\u529b\u3057\u59cb\u3081\u308b\u3068\u540c\u6642\u306b\u30bf\u30a4\u30de\u30fc\u304c\u81ea\u52d5\u7684\u306b\u30b9\u30bf\u30fc\u30c8\u3057\u3001\u30ab\u30fc\u30bd\u30eb\u304c\u5e38\u306b\u6587\u7ae0\u5185\u306e\u73fe\u5728\u4f4d\u7f6e\u3092\u793a\u3057\u307e\u3059\u3002", howB: "\u3053\u306e\u30bf\u30a4\u30d4\u30f3\u30b0\u30c6\u30b9\u30c8\u306f\u3001\u5b66\u751f\u3001\u793e\u4f1a\u4eba\u3001\u521d\u5fc3\u8005\u3001\u305d\u3057\u3066\u30bf\u30a4\u30d4\u30f3\u30b0\u901f\u5ea6\u3092\u6e2c\u5b9a\u30fb\u5411\u4e0a\u3055\u305b\u305f\u3044\u3059\u3079\u3066\u306e\u4eba\u306b\u5f79\u7acb\u3061\u307e\u3059\u3002\u901f\u5ea6\u3092\u4e0a\u3052\u308b\u524d\u306b\u6b63\u78ba\u3055\u3092\u9ad8\u3081\u308b\u305f\u3081\u3001\u4f55\u5ea6\u3067\u3082\u30c6\u30b9\u30c8\u3092\u7e70\u308a\u8fd4\u3059\u3053\u3068\u304c\u3067\u304d\u307e\u3059\u3002\u307e\u305f\u3001\u30ab\u30b9\u30bf\u30e0\u30e2\u30fc\u30c9\u3092\u4f7f\u3048\u3070\u81ea\u5206\u306e\u30c6\u30ad\u30b9\u30c8\u3092\u5165\u529b\u3067\u304d\u3001\u3088\u308a\u7684\u3092\u7d5e\u3063\u305f\u30c6\u30ad\u30b9\u30c8\u7df4\u7fd2\u304c\u3067\u304d\u307e\u3059\u3002", chartHeading: "\u30bf\u30a4\u30d4\u30f3\u30b0\u901f\u5ea6\u30c1\u30e3\u30fc\u30c8", chartIntro: "WPM\u306f\u826f\u3044\u76ee\u5b89\u3067\u3059\u304c\u3001\u6b63\u78ba\u7387\u3084\u30c6\u30b9\u30c8\u6761\u4ef6\u3068\u5408\u308f\u305b\u3066\u89e3\u91c8\u3059\u3079\u304d\u3067\u3059\u3002\u4f3c\u305f\u6761\u4ef6\u3067\u81ea\u5206\u306e\u7d50\u679c\u3092\u6bd4\u8f03\u3059\u308b\u3053\u3068\u3067\u3001\u672c\u5f53\u306e\u9032\u6b69\u3092\u78ba\u8a8d\u3067\u304d\u307e\u3059\u3002", tableLevel: "\u30ec\u30d9\u30eb", tableWpm: "WPM", tableMeaning: "\u610f\u5473", tableNext: "\u6b21\u306e\u76ee\u6a19" },
  ko: { metaHeading: "무료 타자 테스트란?", introA: "<strong>무료 타자 테스트</strong>는 정해진 시간 동안 표시된 텍스트를 입력하면서 타자 속도와 정확도를 몇 초 만에 측정합니다. GOATTYPE는 각 시도가 끝날 때마다 WPM(분당 단어 수), 정확도, 오류 수를 계산합니다.", introB: "계정을 만들지 않고도 연습할 수 있습니다. 난이도와 시간을 선택하고, 표시된 텍스트를 입력하면 결과를 즉시 확인할 수 있습니다. 온라인 타자 속도를 빠르고 정확하게 측정하는 방법입니다. 1분 타자 테스트는 빠른 점검에 적합하고, 더 긴 테스트는 꾸준한 리듬을 기르는 데 도움이 됩니다.", howHeading: "온라인 타자 테스트의 작동 방식과 사용 대상", howA: "쉬움, 보통, 어려움 중에서 난이도를 선택한 후 1분, 2분, 3분, 5분 중 시간을 선택하세요. 입력을 시작하는 순간 타이머가 자동으로 시작되고, 커서는 텍스트에서 현재 위치를 항상 보여줍니다.", howB: "이 타자 테스트는 학생, 직장인, 초보자 및 타자 속도를 측정하거나 향상시키고 싶은 모든 사람에게 유용합니다. 속도를 높이기 전에 정확도를 다지기 위해 원하는 만큼 테스트를 반복할 수 있습니다. 또한 자신이 원하는 텍스트를 입력할 수 있는 커스텀 모드를 사용하여 더 맞춤화된 텍스트 연습이 가능합니다.", chartHeading: "타자 속도 차트", chartIntro: "WPM은 좋은 기준점이지만 정확도와 테스트 조건과 함께 해석해야 합니다. 비슷한 조건에서 자신의 결과를 비교해 보세요.", tableLevel: "수준", tableWpm: "WPM", tableMeaning: "의미", tableNext: "다음 목표" },
};

const LEVEL_META: Array<{ range: string; next: string }> = [
  { range: "0\u201329", next: "30" },
  { range: "30\u201344", next: "45" },
  { range: "45\u201359", next: "60" },
  { range: "60\u201379", next: "80" },
  { range: "80\u201399", next: "100" },
  { range: "100+", next: "\u2014" },
];

const LEVEL_NAMES: Record<Exclude<Locale, "en">, [string, string, string, string, string, string]> = {
  es: ["Principiante", "Cotidiano", "Bueno", "R\u00e1pido", "Avanzado", "100+"],
  de: ["Aufbauend", "Allt\u00e4glich", "Gut", "Schnell", "Fortgeschritten", "100+"],
  fr: ["En d\u00e9veloppement", "Quotidien", "Bon", "Rapide", "Avanc\u00e9", "100+"],
  it: ["In sviluppo", "Quotidiano", "Buono", "Veloce", "Avanzato", "100+"],
  pt: ["Em desenvolvimento", "Cotidiano", "Bom", "R\u00e1pido", "Avan\u00e7ado", "100+"],
  pl: ["Rozwijaj\u0105cy si\u0119", "Codzienny", "Dobry", "Szybki", "Zaawansowany", "100+"],
  tr: ["Geli\u015fen", "G\u00fcnl\u00fck", "\u0130yi", "H\u0131zl\u0131", "\u0130leri", "100+"],
  uk: ["\u041f\u043e\u0447\u0430\u0442\u043a\u043e\u0432\u0438\u0439", "\u041f\u043e\u0432\u0441\u044f\u043a\u0434\u0435\u043d\u043d\u0438\u0439", "\u0414\u043e\u0431\u0440\u0438\u0439", "\u0428\u0432\u0438\u0434\u043a\u0438\u0439", "\u041f\u0440\u043e\u0441\u0443\u043d\u0443\u0442\u0438\u0439", "100+"],
  id: ["Berkembang", "Sehari-hari", "Baik", "Cepat", "Mahir", "100+"],
  zh: ["\u63d0\u5347\u4e2d", "\u65e5\u5e38", "\u826f\u597d", "\u5feb\u901f", "\u8fdb\u9636", "100+"],
  ja: ["\u767a\u5c55\u4e2d", "\u65e5\u5e38\u30ec\u30d9\u30eb", "\u826f\u597d", "\u901f\u3044", "\u4e0a\u7d1a", "100+"],
  ko: ["\ubc1c\uc804 \uc911", "\uc77c\uc0c1\uc801", "\uc88b\uc74c", "\ubc60\ub9c8", "\uace0\uae09", "100+"],
};

const LEVEL_MEANINGS: Record<Exclude<Locale, "en">, [string, string, string, string, string, string]> = {
  es: ["Desarrolla el control b\u00e1sico del teclado y el ritmo.", "Un ritmo pr\u00e1ctico para la escritura cotidiana.", "Un ritmo s\u00f3lido para tareas de escritura habituales.", "Una velocidad fuerte para trabajos con mucha escritura.", "Alta velocidad manteniendo la precisi\u00f3n.", "Un referente muy r\u00e1pido para mecan\u00f3grafos expertos."],
  de: ["Grundlegende Tastaturkontrolle und Rhythmus aufbauen.", "Ein praktisches Tempo f\u00fcr allt\u00e4gliches Tippen.", "Ein solides Tempo f\u00fcr regelm\u00e4\u00dfige Schreibaufgaben.", "Ein starkes Tempo f\u00fcr schreibintensive Arbeit.", "Hohe Geschwindigkeit bei sorgf\u00e4ltiger Genauigkeit.", "Ein sehr schneller Ma\u00dfstab f\u00fcr erfahrene Tipper."],
  fr: ["D\u00e9velopper le contr\u00f4le de base du clavier et le rythme.", "Un rythme pratique pour la frappe quotidienne.", "Un rythme solide pour les t\u00e2ches d'\u00e9criture courantes.", "Une vitesse solide pour un travail d'\u00e9criture intense.", "Vitesse \u00e9lev\u00e9e avec une pr\u00e9cision soign\u00e9e.", "Une r\u00e9f\u00e9rence tr\u00e8s rapide pour les dactylographes exp\u00e9riment\u00e9s."],
  it: ["Costruire il controllo di base della tastiera e il ritmo.", "Un ritmo pratico per la digitazione quotidiana.", "Un ritmo solido per attivit\u00e0 di scrittura regolari.", "Una velocit\u00e0 solida per lavori con molta scrittura.", "Alta velocit\u00e0 con precisione attenta.", "Un riferimento molto veloce per dattilografi esperti."],
  pt: ["Desenvolver controle b\u00e1sico do teclado e ritmo.", "Um ritmo pr\u00e1tico para digita\u00e7\u00e3o cotidiana.", "Um ritmo s\u00f3lido para tarefas de escrita regulares.", "Uma velocidade forte para trabalhos com muita digita\u00e7\u00e3o.", "Alta velocidade com precis\u00e3o cuidadosa.", "Uma refer\u00eancia muito r\u00e1pida para digitadores experientes."],
  pl: ["Buduj podstawow\u0105 kontrol\u0119 klawiatury i rytm.", "Praktyczne tempo do codziennego pisania.", "Solidne tempo do regularnych zada\u0144 pisarskich.", "Mocna pr\u0119dko\u015b\u0107 do pracy wymagaj\u0105cej du\u017co pisania.", "Wysoka pr\u0119dko\u015b\u0107 przy zachowaniu dok\u0142adno\u015bci.", "Bardzo szybki poziom odniesienia dla do\u015bwiadczonych maszynist\u00f3w."],
  tr: ["Temel klavye kontrol\u00fc ve ritim geli\u015ftir.", "G\u00fcnl\u00fck yazma i\u00e7in pratik bir h\u0131z.", "D\u00fczenli yazma g\u00f6revleri i\u00e7in sa\u011flam bir h\u0131z.", "Yazma yo\u011fun i\u015fler i\u00e7in g\u00fc\u00e7l\u00fc bir h\u0131z.", "Dikkatli do\u011frulukla y\u00fcksek h\u0131z.", "Deneyimli daktilograflar i\u00e7in \u00e7ok h\u0131zl\u0131 bir referans."],
  uk: ["\u0420\u043e\u0437\u0432\u0438\u0432\u0430\u0439\u0442\u0435 \u0431\u0430\u0437\u043e\u0432\u0438\u0439 \u043a\u043e\u043d\u0442\u0440\u043e\u043b\u044c \u043a\u043b\u0430\u0432\u0456\u0430\u0442\u0443\u0440\u0438 \u0442\u0430 \u0440\u0438\u0442\u043c.", "\u041f\u0440\u0430\u043a\u0442\u0438\u0447\u043d\u0438\u0439 \u0442\u0435\u043c\u043f \u0434\u043b\u044f \u043f\u043e\u0432\u0441\u044f\u043a\u0434\u0435\u043d\u043d\u043e\u0433\u043e \u043d\u0430\u0431\u043e\u0440\u0443 \u0442\u0435\u043a\u0441\u0442\u0443.", "\u0421\u0442\u0430\u0431\u0456\u043b\u044c\u043d\u0438\u0439 \u0442\u0435\u043c\u043f \u0434\u043b\u044f \u0440\u0435\u0433\u0443\u043b\u044f\u0440\u043d\u0438\u0445 \u0437\u0430\u0432\u0434\u0430\u043d\u044c.", "\u0412\u0438\u0441\u043e\u043a\u0430 \u0448\u0432\u0438\u0434\u043a\u0456\u0441\u0442\u044c \u0434\u043b\u044f \u0440\u043e\u0431\u043e\u0442\u0438 \u0437 \u0432\u0435\u043b\u0438\u043a\u0438\u043c \u043e\u0431\u0441\u044f\u0433\u043e\u043c \u043d\u0430\u0431\u043e\u0440\u0443 \u0442\u0435\u043a\u0441\u0442\u0443.", "\u0412\u0438\u0441\u043e\u043a\u0430 \u0448\u0432\u0438\u0434\u043a\u0456\u0441\u0442\u044c \u0437\u0456 \u0441\u0442\u0430\u0440\u0430\u043d\u043d\u043e\u044e \u0442\u043e\u0447\u043d\u0456\u0441\u0442\u044e.", "\u0414\u0443\u0436\u0435 \u0448\u0432\u0438\u0434\u043a\u0438\u0439 \u043e\u0440\u0456\u0454\u043d\u0442\u0438\u0440 \u0434\u043b\u044f \u0434\u043e\u0441\u0432\u0456\u0434\u0447\u0435\u043d\u0438\u0445 \u0434\u0440\u0443\u043a\u0430\u0440\u0456\u0432."],
  id: ["Bangun kontrol keyboard dasar dan ritme.", "Kecepatan praktis untuk mengetik sehari-hari.", "Kecepatan yang solid untuk tugas menulis rutin.", "Kecepatan kuat untuk pekerjaan yang banyak mengetik.", "Kecepatan tinggi dengan akurasi yang cermat.", "Standar yang sangat cepat untuk pengetik berpengalaman."],
  zh: ["\u5efa\u7acb\u57fa\u672c\u7684\u952e\u76d8\u63a7\u5236\u548c\u8282\u594f\u3002", "\u9002\u5408\u65e5\u5e38\u6253\u5b57\u7684\u5b9e\u7528\u901f\u5ea6\u3002", "\u9002\u5408\u65e5\u5e38\u5199\u4f5c\u4efb\u52a1\u7684\u7a33\u5b9a\u901f\u5ea6\u3002", "\u9002\u5408\u5927\u91cf\u5199\u4f5c\u5de5\u4f5c\u7684\u5f3a\u52b2\u901f\u5ea6\u3002", "\u9ad8\u901f\u5ea6\u5e76\u4fdd\u6301\u8c28\u614e\u7684\u51c6\u786e\u7387\u3002", "\u5b8c\u7ec3\u6253\u5b57\u8005\u7684\u6781\u5feb\u57fa\u51c6\u3002"],
  ja: ["\u57fa\u672c\u7684\u306a\u30ad\u30fc\u30dc\u30fc\u30c9\u64cd\u4f5c\u3068\u30ea\u30ba\u30e0\u3092\u8eab\u306b\u3064\u3051\u308b\u3002", "\u65e5\u5e38\u306e\u30bf\u30a4\u30d4\u30f3\u30b0\u306b\u9069\u3057\u305f\u5b9f\u7528\u7684\u306a\u901f\u5ea6\u3002", "\u5b9a\u671f\u7684\u306a\u6587\u66f8\u4f5c\u6210\u306b\u9069\u3057\u305f\u5b89\u5b9a\u3057\u305f\u901f\u5ea6\u3002", "\u6587\u7ae0\u4f5c\u6210\u304c\u591a\u3044\u4f5c\u696d\u306b\u9069\u3057\u305f\u9ad8\u3044\u901f\u5ea6\u3002", "\u6b63\u78ba\u3055\u3092\u4fdd\u3061\u306a\u304c\u3089\u306e\u9ad8\u901f\u30bf\u30a4\u30d4\u30f3\u30b0\u3002", "\u7fd2\u719f\u3057\u305f\u30bf\u30a4\u30d4\u30b9\u30c8\u306e\u305f\u3081\u306e\u975e\u5e38\u306b\u901f\u3044\u57fa\u6e96\u3002"],
  ko: ["기본적인 키보드 조작과 리듬을 익힙니다.", "일상적인 타자에 적합한 실용적인 속도입니다.", "정기적인 작문 작업에 적합한 안정적인 속도입니다.", "타자를 많이 하는 작업에 적합한 빠른 속도입니다.", "정확도를 유지하면서 빠른 속도를 냅니다.", "숙련된 타자를 위한 매우 빠른 기준입니다."],
};

function EnglishSeoContent() {
  return (
    <section
      id="typing-practice"
      className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="font-body text-text-muted space-y-12 [&_h2]:font-heading-4 [&_h2]:text-ink [&_h3]:font-heading-5 [&_h3]:text-ink [&_h3]:mt-8 [&_p]:mt-3 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_strong]:text-ink [&_strong]:font-semibold">
        <div>
          <h2>What Is a Free Typing Test?</h2>
          <p>
            A <strong>free typing test</strong> is a practical way to find out how quickly and accurately you can type on a keyboard. Instead of estimating your speed, you type a passage for a set amount of time and receive measurable results. The most useful results are your words per minute (WPM), typing accuracy, errors, and other performance details that show how well speed and control work together.
          </p>
          <p>
            GOATTYPE is an <strong>online typing test</strong> designed to make that process simple. You can begin from the homepage, choose a difficulty and duration, type directly in your browser, and review your result when the session ends. The core test does not require an account, making it suitable for a quick benchmark as well as regular <strong>typing test practice</strong>.
          </p>
        </div>

        <div>
          <h2>How the Online Typing Test Works</h2>
          <p>
            Choose Easy, Medium, or Hard difficulty and select the amount of time you want to practice. When you start entering the displayed passage, the test measures your typing activity while the live interface keeps you focused on the text and keyboard. You can also switch to custom mode for focused text practice when you want to type a passage of your own.
          </p>
          <p>
            During the session, live metrics give you feedback on your current pace and accuracy. At the end, the result panel brings the important measurements together so you can understand how the attempt went. This makes the tool useful both as a <strong>speed typing test</strong> and as a repeatable practice exercise.
          </p>
        </div>

        <div>
          <h3>How WPM and Typing Accuracy Are Measured</h3>
          <p>
            WPM stands for <strong>words per minute</strong> and is one of the most common ways to describe typing speed. The test uses the standard five-character word convention, which helps make scores comparable across passages. In simple terms, the number of characters you type and the time spent typing are used to calculate your pace.
          </p>
          <p>
            Accuracy adds an important second dimension. It reflects how closely your typed characters match the target text, so mistakes reduce the accuracy result. Looking at WPM and accuracy together is more informative than pursuing speed alone. A slightly slower result with consistently correct keystrokes can be a better indication of efficient typing than a faster attempt filled with errors.
          </p>
        </div>

        <div>
          <h2>Use Typing Test Practice to Improve Your Skills</h2>
          <p>
            The most useful <strong>typing test practice</strong> is consistent and purposeful. Take several tests over time rather than treating one score as a final grade. Keep the difficulty and duration consistent when you want to compare progress, then increase the challenge after the current level becomes comfortable. This turns a simple test into a repeatable way to work on keyboard control, rhythm, and accuracy.
          </p>
          <p>
            For better results, focus on clean keystrokes before trying to force a higher number. Keep your hands relaxed, pay attention to words that repeatedly cause mistakes, and allow speed to develop as accuracy becomes more reliable. A regular practice typing test can be useful for students, beginners, professionals, and adults who want a measurable way to build or refresh everyday keyboard skills.
          </p>
        </div>

        <div>
          <h3>Choose a 1, 2, 3, or 5 Minute Typing Test</h3>
          <p>
            Different practice sessions suit different goals. GOATTYPE currently offers four standard durations:
          </p>
          <ul>
            <li><strong>1 minute typing test:</strong> A quick benchmark, warm-up, or daily check when you want useful feedback without a long session.</li>
            <li><strong>2 minute test:</strong> A balanced session for practicing pace while still keeping the exercise short.</li>
            <li><strong>3 minute test:</strong> Helpful when you want to work on consistency and maintain your rhythm for longer.</li>
            <li><strong>5 minute typing test:</strong> A longer session for sustained typing speed, accuracy, and endurance.</li>
          </ul>
          <p>
            Short tests make it easy to repeat several focused attempts, while a longer session can reveal whether you can maintain your typing speed after the initial burst. Choose the duration that matches your goal instead of assuming that a longer test is always better.
          </p>
        </div>

        <div>
          <h2>English Typing and Keyboard Practice</h2>
          <p>
            The standard typing passages on this site are in English, so the homepage can also be used as an <strong>English typing test</strong>. Practicing with ordinary words and sentences helps you measure how comfortably you type English text on a standard keyboard without needing separate software.
          </p>
          <p>
            Because the exercise happens directly through your keyboard, it also provides focused <strong>keyboard typing practice</strong>. Try to look at the screen rather than the keys, maintain a consistent finger position, and correct recurring weak spots through repetition. Over time, these habits can make everyday writing feel more natural and controlled.
          </p>
        </div>

        <div>
          <h2>Who Can Use a Free Online Typing Test?</h2>
          <p>
            A <strong>free online typing test</strong> can be useful at almost any skill level. Beginners can start with Easy passages and concentrate on accurate keystrokes. Students can use short sessions as part of study or keyboard practice. Professionals can benchmark their current speed before work that involves substantial typing, while adults can use the test to refresh skills they have not practiced recently.
          </p>
          <p>
            The tool is also useful for anyone who is simply curious about their current WPM. Since a basic test can be started without signing in, you can use it for an occasional speed check or return regularly and compare your performance. Account features are available for users who want to save qualifying progress and participate in the public leaderboard.
          </p>
        </div>

        <div>
          <h2>What Makes a Useful Typing Test?</h2>
          <p>
            A useful <strong>typing test</strong> should make the result easy to understand and the practice easy to repeat. GOATTYPE combines timed passages, difficulty choices, live feedback, and a results view so you can see more than a single speed number. You can also use the custom test option when a particular passage or piece of text is more relevant to your practice.
          </p>
          <p>
            There is no single WPM score that defines a good typist. Your result depends on the passage, difficulty, duration, familiarity with the words, and concentration. The best way to use a WPM typing test is to compare your own results under similar conditions and aim for steady improvement without sacrificing accuracy.
          </p>
        </div>

        <div id="typing-speed-levels" className="scroll-mt-20 mt-16 pt-8 border-t border-hairline">
          <h2>Typing Speed Chart</h2>
          <p>
            WPM is a helpful benchmark, but it should be interpreted alongside accuracy and the conditions of the test. The ranges below are practical reference points, not strict grades or requirements. Your personal baseline and improvement over repeated tests are often more useful than comparison with a single number.
          </p>
          <div className="mt-6 overflow-hidden rounded-[24px] border border-hairline bg-canvas shadow-sm">
            <div className="grid grid-cols-3 border-b border-hairline bg-canvas-soft px-4 py-3 font-caption text-text-muted sm:grid-cols-4">
              <span>Level</span><span>WPM</span><span className="col-span-1 hidden sm:block">What it means</span><span>Next target</span>
            </div>
            {[
              ["Developing", "0\u201329", "Build basic keyboard control, rhythm, and accuracy.", "30"],
              ["Everyday", "30\u201344", "A practical pace for routine typing and school work.", "45"],
              ["Good", "45\u201359", "A solid pace for regular writing and office tasks.", "60"],
              ["Fast", "60\u201379", "A strong practical typing speed for many writing-heavy tasks.", "80"],
              ["Advanced", "80\u201399", "High-speed typing with an emphasis on maintaining accuracy.", "100"],
              ["100+", "100+", "A very fast benchmark reached by highly skilled typists.", "\u2014"],
            ].map(([level, range, meaning, next]) => (
              <div key={level} className="grid grid-cols-3 items-center gap-3 border-b border-hairline px-4 py-4 last:border-b-0 sm:grid-cols-4">
                <span className="font-heading-6 text-ink">{level}</span>
                <span className="font-mono font-bold text-accent">{range}</span>
                <span className="col-span-1 hidden font-body-sm text-text-muted sm:block">{meaning}</span>
                <span className="text-right font-body-sm font-semibold text-text-muted">{next === "\u2014" ? "\u2014" : `\u2191 ${next} WPM`}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 border-t border-hairline pt-8">
          <h2>Typing guides</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li><a href="/blog/typing-test-online/" className="text-accent underline">Typing test online: how it works and how to score higher</a></li>
            <li><a href="/blog/1-minute-typing-test/" className="text-accent underline">1 minute typing test: average scores and tips</a></li>
            <li><a href="/blog/wpm-test/" className="text-accent underline">WPM test: what words per minute means</a></li>
            <li><a href="/blog/good-typing-speed-benchmarks/" className="text-accent underline">What is a good typing speed? WPM benchmarks</a></li>
            <li><a href="/keyboard-test/" className="text-accent underline">Keyboard tester: check every key online</a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}

const GUIDE_LABEL: Partial<Record<Locale, string>> = { es: "Gu\u00eda del test de mecanograf\u00eda", de: "Ratgeber Schreibtest", pt: "Guia do teste de digita\u00e7\u00e3o", ja: "\u30bf\u30a4\u30d4\u30f3\u30b0\u30c6\u30b9\u30c8\u306e\u89e3\u8aac" };

export default function SeoContent({ locale = "en" as Locale }: { locale?: Locale }) {
  if (locale === "en") {
    return <EnglishSeoContent />;
  }

  const t = SEO[locale];
  const names = LEVEL_NAMES[locale];
  const meanings = LEVEL_MEANINGS[locale];

  return (
    <section id="typing-practice" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="font-body text-text-muted space-y-12 [&_h2]:font-heading-4 [&_h2]:text-ink [&_p]:mt-3 [&_strong]:text-ink [&_strong]:font-semibold">
        <div>
          <h2>{t.metaHeading}</h2>
          <p dangerouslySetInnerHTML={{ __html: t.introA }} />
          <p dangerouslySetInnerHTML={{ __html: t.introB }} />
        </div>
        <div>
          <h2>{t.howHeading}</h2>
          <p>{t.howA}</p>
          <p>{t.howB}</p>
        </div>
        <div id="typing-speed-levels" className="scroll-mt-20 mt-16 pt-8 border-t border-hairline">
          <h2>{t.chartHeading}</h2>
          <p>{t.chartIntro}</p>
          <div className="mt-6 overflow-hidden rounded-[24px] border border-hairline bg-canvas shadow-sm">
            <div className="grid grid-cols-3 border-b border-hairline bg-canvas-soft px-4 py-3 font-caption text-text-muted sm:grid-cols-4">
              <span>{t.tableLevel}</span><span>{t.tableWpm}</span><span className="col-span-1 hidden sm:block">{t.tableMeaning}</span><span>{t.tableNext}</span>
            </div>
            {names.map((name, i) => (
              <div key={name} className="grid grid-cols-3 items-center gap-3 border-b border-hairline px-4 py-4 last:border-b-0 sm:grid-cols-4">
                <span className="font-heading-6 text-ink">{name}</span>
                <span className="font-mono font-bold text-accent">{LEVEL_META[i].range}</span>
                <span className="col-span-1 hidden font-body-sm text-text-muted sm:block">{meanings[i]}</span>
                <span className="text-right font-body-sm font-semibold text-text-muted">{LEVEL_META[i].next === "\u2014" ? "\u2014" : `\u2191 ${LEVEL_META[i].next} WPM`}</span>
              </div>
            ))}
          </div>
        </div>
        {GUIDE_LABEL[locale] ? (
          <div className="mt-16 border-t border-hairline pt-8">
            <p><a href={`/${locale}/typing-test-guide/`} className="text-accent underline">{GUIDE_LABEL[locale]}</a></p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
