export type GuideLocale = "es" | "de" | "pt" | "ja";
export const GUIDE_SLUG = "/typing-test-guide/";

export interface GuideCopy { title: string; description: string; h1: string; intro: string; crumb: string; cta: string; keyboard: string; sections: Array<[string, string[]]>; faqTitle: string; faqs: Array<[string, string]> }

/** What the test measures and how to use it, for languages without a full set of guides. */
export const GUIDE_COPY: Record<GuideLocale, GuideCopy> = {
  es: {
    title: "Cómo funciona el test de mecanografía: WPM y precisión", crumb: "Guía",
    description: "Qué miden las WPM, por qué cambian de una web a otra, cuál es una buena velocidad de escritura y cómo mejorarla con diez minutos al día.",
    h1: "Cómo entender tu test de mecanografía", intro: "Un test de mecanografía te da un número, pero ese número depende de reglas. Aquí tienes cuáles son, qué resultado es bueno y cómo subirlo.",
    cta: "Hacer el test", keyboard: "Comprobar mi teclado",
    sections: [
      ["Qué cuenta como palabra", ["Las palabras reales tienen distinta longitud, así que los tests usan una estándar: cinco caracteres, contando los espacios. Si escribes 250 caracteres correctos en un minuto, son 50 WPM, da igual que fueran cincuenta palabras cortas o treinta largas."]],
      ["WPM y velocidad bruta", ["La velocidad bruta incluye todo lo que escribes, errores incluidos. Las WPM solo cuentan las palabras que están bien de principio a fin. Es la misma regla que usa Monkeytype.", "Un ejemplo: escribes 300 caracteres en un minuto y dejas un error en cuatro palabras de cinco letras. La velocidad bruta es de 60 WPM. Esas palabras y sus espacios suman 24 caracteres que no cuentan, así que tu resultado es de unas 55 WPM."]],
      ["Qué velocidad es buena", ["En un estudio con 168.000 personas, la media fue de 52 WPM y una de cada diez superaba las 78 WPM. Para trabajar con comodidad importa más mantener la precisión por encima del 95 % que ganar las últimas cinco WPM."]],
      ["Qué duración elegir", ["Un minuto es lo habitual y lo mejor para comparar. Quince o treinta segundos muestran tu velocidad máxima. Con tres o cinco minutos sabrás si puedes mantenerla, que es lo que más se parece a trabajar de verdad."]],
      ["Cómo mejorar", ["Busca la velocidad a la que casi no fallas y quédate ahí unos días. Mira la pantalla, no las manos. Y después de cada test, practica las teclas que aparecen en «Teclas para practicar»: suelen ser pocas y siempre las mismas."]],
    ],
    faqTitle: "Preguntas", faqs: [["¿Conviene corregir los errores?", "Si lo notas en la misma palabra, sí: dos o tres pulsaciones salvan la palabra entera. Si lo notas cinco palabras después, sigue adelante."], ["¿Cuántas WPM piden en una oferta de trabajo?", "Depende del puesto. Para tareas de oficina suele bastar con 35 o 45; para introducir datos piden más. Manda siempre lo que diga la oferta."]],
  },
  de: {
    title: "Schreibtest verstehen: WPM, Brutto und Genauigkeit", crumb: "Ratgeber",
    description: "Was WPM wirklich misst, warum dein Ergebnis je nach Seite schwankt, welche Tippgeschwindigkeit gut ist und wie du sie in zehn Minuten am Tag steigerst.",
    h1: "Dein Schreibtest, erklärt", intro: "Ein Schreibtest liefert eine Zahl, aber hinter der Zahl stecken Regeln. Hier steht, welche das sind, welches Ergebnis gut ist und wie es besser wird.",
    cta: "Zum Schreibtest", keyboard: "Tastatur testen",
    sections: [
      ["Was als Wort zählt", ["Echte Wörter sind verschieden lang. Deshalb rechnen Schreibtests mit einem Standardwort aus fünf Zeichen, Leerzeichen inbegriffen. 250 richtige Zeichen in einer Minute sind also 50 WPM, egal ob es fünfzig kurze oder dreißig lange Wörter waren. Im Deutschen, mit seinen langen Wörtern, ist das besonders wichtig."]],
      ["WPM und Brutto", ["Brutto zählt alles, was du tippst, auch die Fehler. WPM zählt nur Wörter, die von vorne bis hinten stimmen. Dieselbe Regel gilt bei Monkeytype.", "Ein Beispiel: Du tippst 300 Zeichen in einer Minute und lässt in vier Wörtern mit je fünf Buchstaben einen Fehler stehen. Brutto sind das 60 WPM. Die vier Wörter samt Leerzeichen, zusammen 24 Zeichen, zählen aber nicht. Es bleiben rund 55 WPM."]],
      ["Welche Geschwindigkeit gut ist", ["In einer Studie mit 168.000 Personen lag der Durchschnitt bei 52 WPM, jede zehnte schaffte mehr als etwa 78. Im Alltag bringt eine Genauigkeit über 95 % mehr als die letzten fünf WPM."]],
      ["Welche Dauer passt", ["Eine Minute ist üblich und am besten vergleichbar. 15 oder 30 Sekunden zeigen dein Spitzentempo. Drei oder fünf Minuten zeigen, ob du es halten kannst, und kommen echter Arbeit am nächsten."]],
      ["So wirst du schneller", ["Finde das Tempo, bei dem du fast keine Fehler machst, und bleib ein paar Tage dabei. Schau auf den Bildschirm, nicht auf die Hände. Und übe nach jedem Test die Tasten, die unter „Tasten zum Üben“ stehen. Meist sind es wenige und immer dieselben."]],
    ],
    faqTitle: "Fragen", faqs: [["Soll ich Fehler korrigieren?", "Wenn du sie noch im selben Wort bemerkst, ja: Zwei, drei Anschläge retten das ganze Wort. Fünf Wörter später lohnt es sich nicht mehr."], ["Wie viele Anschläge pro Minute sind das?", "Multipliziere WPM mit fünf. 50 WPM entsprechen 250 Anschlägen pro Minute."]],
  },
  pt: {
    title: "Como funciona o teste de digitação: WPM e precisão", crumb: "Guia",
    description: "O que os WPM medem, por que mudam de um site para outro, qual é uma boa velocidade de digitação e como melhorar com dez minutos por dia.",
    h1: "Como entender seu teste de digitação", intro: "Um teste de digitação dá um número, mas por trás dele há regras. Veja quais são, que resultado é bom e como aumentar o seu.",
    cta: "Fazer o teste", keyboard: "Testar meu teclado",
    sections: [
      ["O que conta como palavra", ["As palavras têm tamanhos diferentes, então os testes usam uma palavra padrão: cinco caracteres, contando os espaços. Digitar 250 caracteres certos em um minuto dá 50 WPM, tanto faz se foram cinquenta palavras curtas ou trinta longas."]],
      ["WPM e velocidade bruta", ["A velocidade bruta inclui tudo o que você digita, até os erros. Os WPM só contam palavras certas do começo ao fim. É a mesma regra do Monkeytype.", "Um exemplo: você digita 300 caracteres em um minuto e deixa um erro em quatro palavras de cinco letras. A velocidade bruta é de 60 WPM. Essas palavras e seus espaços somam 24 caracteres que não contam, então seu resultado é de uns 55 WPM."]],
      ["Qual velocidade é boa", ["Em um estudo com 168 mil pessoas, a média foi de 52 WPM, e uma em cada dez passava de cerca de 78. No dia a dia, manter a precisão acima de 95% vale mais do que os últimos cinco WPM."]],
      ["Que duração escolher", ["Um minuto é o padrão e o melhor para comparar. Quinze ou trinta segundos mostram sua velocidade máxima. Três ou cinco minutos mostram se você consegue mantê-la, o que mais se parece com trabalho de verdade."]],
      ["Como melhorar", ["Encontre a velocidade em que você quase não erra e fique nela por alguns dias. Olhe para a tela, não para as mãos. E, depois de cada teste, treine as teclas da lista “Teclas para treinar”: costumam ser poucas e sempre as mesmas."]],
    ],
    faqTitle: "Perguntas", faqs: [["Vale a pena corrigir os erros?", "Se você perceber na mesma palavra, sim: dois ou três toques salvam a palavra inteira. Se perceber cinco palavras depois, siga em frente."], ["Serve como simulador para concurso?", "Serve para treinar. Escolha “Meu texto”, cole um texto do mesmo tipo da prova e use a duração indicada no edital."]],
  },
  ja: {
    title: "タイピングテストの見方｜打/分・WPM・正確率の意味", crumb: "テストの見方",
    description: "タイピングテストの「打/分」「WPM」「正確率」「安定度」は何を表しているのか。計算のしかた、サイトによって数字がちがう理由、テスト時間の選び方を例つきで説明します。",
    h1: "タイピングテストの見方", intro: "テストのあとに出る数字には、それぞれ意味があります。計算のしかたがわかると、次に何を練習すればよいかも見えてきます。",
    cta: "テストをはじめる", keyboard: "キーボードテスト",
    sections: [
      ["打/分とWPM", ["「打/分」は、1分間に正しく打てたキーの数です。ローマ字で「やま」と打てば、y・a・m・a の4打になります。", "「WPM」は、英語圏で使われてきた単位で、5打鍵を1単語として数えます。1分間に250打なら50WPMです。日本のタイピングサイトには、打/分のことをWPMと呼んでいるところもあるので、ほかのサイトとくらべるときは単位を確かめてください。"]],
      ["正確率", ["押したキーのうち、正しかったものの割合です。日本語のテストでは、まちがえたキーは入力されず、正しいキーを押すまで先に進みません。それでも、まちがえた1回は正確率に残ります。", "まずは95%以上を目標にしましょう。速さは、そのあとについてきます。"]],
      ["ミス込みと安定度", ["「ミス込み」は、まちがえたキーも数えた速さです。WPMとの差が大きいほど、ミスで時間を失っています。", "「安定度」は、1秒ごとの速さのばらつきです。速く打てる言葉と、手が止まる言葉の差が大きいと下がります。グラフの谷になっているところが、苦手な部分です。"]],
      ["テスト時間の選び方", ["毎日の記録には1分が向いています。15秒と30秒は、今出せる一番の速さを知りたいときに。3分と5分は、同じ速さを続けられるかを試すときに使いましょう。くらべるときは、いつも同じ時間・同じ難易度で。"]],
      ["次に練習すること", ["結果の「練習したいキー」には、ミスの多かったキーが並びます。多くの人は、数個のキーに集中しています。そのキーをふくむ言葉を何回か打ってから、もう一度テストしてみてください。"]],
    ],
    faqTitle: "よくある質問", faqs: [["ミスしたら、消して打ち直すのですか？", "日本語のテストでは、消す必要はありません。正しいキーを押せば、そのまま先に進みます。英語などのテストでは、Backspaceで直せます。"], ["ローマ字の打ち方がガイドとちがっても大丈夫ですか？", "大丈夫です。「し」は shi でも si でも正解になり、次からはあなたの打ち方にあわせてガイドが変わります。"]],
  },
};
