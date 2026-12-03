export type GuideLocale = "es" | "de" | "pt" | "ja";
export const GUIDE_LOCALES: GuideLocale[] = ["es", "de", "pt", "ja"];
export const GUIDE_SLUG = "/typing-test-guide/";

export interface GuideCopy {
  title: string; description: string; h1: string; intro: string; cta: string; label: string;
  sections: Array<{ title: string; body: string }>;
  faqTitle: string; faqs: Array<{ q: string; a: string }>; moreTitle: string; moreKeyboard: string;
}

export const GUIDE_COPY: Record<GuideLocale, GuideCopy> = {
  es: {
    title: "Test de mecanografía online: cómo medir y mejorar tu velocidad | GOATTYPE",
    description: "Guía del test de mecanografía online: cómo se calculan las palabras por minuto (WPM), qué es una buena velocidad de escritura y cómo mejorar tu precisión.",
    h1: "Test de mecanografía online: cómo medir tu velocidad de escritura",
    intro: "Un test de mecanografía te muestra un texto, cuenta el tiempo desde la primera tecla y calcula tus palabras por minuto (WPM), tu precisión y tus errores. Esta guía explica cómo se obtienen esos números y qué hacer para mejorarlos.",
    cta: "Empezar el test de mecanografía", label: "Guía del test de mecanografía",
    sections: [
      { title: "Qué son las palabras por minuto (WPM)", body: "En un test de velocidad de escritura una palabra equivale a cinco caracteres, espacios incluidos. Así el resultado no depende de que las palabras sean largas o cortas. Si escribes 250 caracteres en un minuto, tu velocidad es de 50 WPM." },
      { title: "WPM bruto, WPM neto y precisión", body: "El WPM bruto cuenta todo lo que escribiste. El WPM neto resta los errores sin corregir, por lo que refleja mejor cuánto texto correcto produjiste. La precisión es el porcentaje de caracteres acertados. Para trabajos de oficina suelen importar el WPM neto y una precisión alta." },
      { title: "Qué velocidad de escritura es buena", body: "Muchos adultos escriben alrededor de 40 WPM. Entre 50 y 70 WPM es una buena velocidad para trabajo de oficina, y por encima de 80 WPM se considera rápida. Son rangos orientativos, no reglas fijas." },
      { title: "Cómo mejorar en el test", body: "Mira la pantalla y no el teclado, apoya los dedos en la fila base y busca primero precisión por encima del 95 %. Después sube la velocidad poco a poco. Haz sesiones cortas casi todos los días y repasa las letras en las que más fallas." },
      { title: "Elige la duración adecuada", body: "El test de 1 minuto sirve para seguir tu progreso a diario. Los tests de 2, 3 y 5 minutos muestran cómo mantienes el ritmo cuando te cansas. Compara siempre resultados de la misma duración." },
    ],
    faqTitle: "Preguntas frecuentes",
    faqs: [
      { q: "¿El test de mecanografía de GOATTYPE es gratis?", a: "Sí. Es gratuito y no necesitas registrarte. Puedes elegir tests de 1, 2, 3 o 5 minutos." },
      { q: "¿Cómo se calculan las palabras por minuto?", a: "Se dividen los caracteres escritos entre cinco y luego entre los minutos transcurridos. El WPM neto además descuenta los errores sin corregir." },
      { q: "¿Puedo practicar en español?", a: "Sí. GOATTYPE ofrece textos de práctica en 13 idiomas, entre ellos el español." },
    ],
    moreTitle: "Más herramientas", moreKeyboard: "Prueba de teclado online",
  },
  de: {
    title: "Schreibtest online: Tippgeschwindigkeit messen und verbessern | GOATTYPE",
    description: "Ratgeber zum Schreibtest und Tipptest online: So werden Wörter pro Minute (WPM) berechnet, was eine gute Tippgeschwindigkeit ist und wie du schneller und genauer schreibst.",
    h1: "Schreibtest online: So misst du deine Tippgeschwindigkeit",
    intro: "Ein Schreibtest zeigt dir einen Text, startet die Zeit mit dem ersten Tastendruck und berechnet Wörter pro Minute (WPM), Genauigkeit und Fehler. Dieser Ratgeber erklärt, wie diese Werte entstehen und wie du sie verbesserst.",
    cta: "Schreibtest starten", label: "Ratgeber Schreibtest",
    sections: [
      { title: "Was bedeutet Wörter pro Minute (WPM)", body: "Bei einem Tipptest zählt ein Wort fünf Zeichen, Leerzeichen eingeschlossen. So hängt das Ergebnis nicht von langen oder kurzen Wörtern ab. Wer in einer Minute 250 Zeichen tippt, kommt auf 50 WPM." },
      { title: "Brutto-WPM, Netto-WPM und Genauigkeit", body: "Brutto-WPM zählt alles, was du getippt hast. Netto-WPM zieht unkorrigierte Fehler ab und zeigt, wie viel korrekter Text entstanden ist. Die Genauigkeit ist der Anteil richtiger Zeichen. Bei Bewerbungstests zählen meist Netto-WPM und hohe Genauigkeit." },
      { title: "Was ist eine gute Tippgeschwindigkeit", body: "Viele Erwachsene schreiben etwa 40 WPM. 50 bis 70 WPM gelten im Büro als gut, über 80 WPM als schnell. Das sind grobe Richtwerte, keine festen Regeln." },
      { title: "So wirst du besser", body: "Schau auf den Bildschirm statt auf die Tastatur, halte die Finger auf der Grundreihe und strebe zuerst eine Genauigkeit über 95 Prozent an. Erhöhe das Tempo danach schrittweise. Übe kurz, aber fast täglich, und wiederhole die Buchstaben mit den meisten Fehlern." },
      { title: "Die passende Testdauer", body: "Der 1-Minuten-Test eignet sich für den täglichen Vergleich. Tests mit 2, 3 und 5 Minuten zeigen, wie gut du das Tempo hältst, wenn die Hände müde werden. Vergleiche immer gleich lange Tests." },
    ],
    faqTitle: "Häufige Fragen",
    faqs: [
      { q: "Ist der GOATTYPE Schreibtest kostenlos?", a: "Ja. Der Test ist kostenlos und ohne Anmeldung nutzbar. Du kannst 1, 2, 3 oder 5 Minuten wählen." },
      { q: "Wie werden Wörter pro Minute berechnet?", a: "Die getippten Zeichen werden durch fünf und dann durch die Minuten geteilt. Beim Netto-WPM werden zusätzlich unkorrigierte Fehler abgezogen." },
      { q: "Kann ich auf Deutsch üben?", a: "Ja. GOATTYPE bietet Übungstexte in 13 Sprachen, darunter Deutsch." },
    ],
    moreTitle: "Weitere Tools", moreKeyboard: "Tastatur testen online",
  },
  pt: {
    title: "Teste de digitação online: como medir e melhorar sua velocidade | GOATTYPE",
    description: "Guia do teste de digitação online: como as palavras por minuto (WPM) são calculadas, qual é uma boa velocidade de digitação e como melhorar sua precisão.",
    h1: "Teste de digitação online: como medir sua velocidade",
    intro: "Um teste de digitação mostra um texto, começa a contar o tempo na primeira tecla e calcula suas palavras por minuto (WPM), sua precisão e seus erros. Este guia explica como esses números são obtidos e como melhorá-los.",
    cta: "Começar o teste de digitação", label: "Guia do teste de digitação",
    sections: [
      { title: "O que são palavras por minuto (WPM)", body: "Em um teste de velocidade de digitação, uma palavra equivale a cinco caracteres, incluindo espaços. Assim o resultado não depende de palavras longas ou curtas. Se você digita 250 caracteres em um minuto, sua velocidade é de 50 WPM." },
      { title: "WPM bruto, WPM líquido e precisão", body: "O WPM bruto conta tudo o que você digitou. O WPM líquido desconta os erros não corrigidos e mostra melhor quanto texto correto você produziu. A precisão é a porcentagem de caracteres certos. Em processos seletivos, costumam importar o WPM líquido e uma precisão alta." },
      { title: "Qual é uma boa velocidade de digitação", body: "Muitos adultos digitam cerca de 40 WPM. Entre 50 e 70 WPM é uma boa velocidade para trabalho de escritório, e acima de 80 WPM é considerada rápida. São faixas aproximadas, não regras fixas." },
      { title: "Como melhorar no teste", body: "Olhe para a tela, não para o teclado, mantenha os dedos na fileira base e busque primeiro precisão acima de 95%. Depois aumente a velocidade aos poucos. Pratique em sessões curtas quase todo dia e revise as letras em que mais erra." },
      { title: "Escolha a duração certa", body: "O teste de 1 minuto serve para acompanhar o progresso diariamente. Os testes de 2, 3 e 5 minutos mostram como você mantém o ritmo quando cansa. Compare sempre testes da mesma duração." },
    ],
    faqTitle: "Perguntas frequentes",
    faqs: [
      { q: "O teste de digitação do GOATTYPE é grátis?", a: "Sim. É gratuito e não exige cadastro. Você pode escolher testes de 1, 2, 3 ou 5 minutos." },
      { q: "Como as palavras por minuto são calculadas?", a: "Os caracteres digitados são divididos por cinco e depois pelos minutos decorridos. O WPM líquido também desconta os erros não corrigidos." },
      { q: "Posso praticar em português?", a: "Sim. O GOATTYPE oferece textos de prática em 13 idiomas, incluindo o português." },
    ],
    moreTitle: "Mais ferramentas", moreKeyboard: "Teste de teclado online",
  },
  ja: {
    title: "タイピングテストのやり方｜WPMの計算と速度アップのコツ | GOATTYPE（ゴットタイピング）",
    description: "オンラインのタイピングテストでWPM（1分あたりの単語数）がどう計算されるか、平均的なタイピング速度の目安、正確率を上げて速くなる練習方法を解説します。",
    h1: "タイピングテストのやり方とWPMの見方",
    intro: "タイピングテストは、表示された文章を入力し、最初のキーからの時間をもとにWPM（1分あたりの単語数）、正確率、ミス数を表示します。この記事では、それぞれの数値の意味と、上達のコツを説明します。",
    cta: "タイピングテストを始める", label: "タイピングテストの解説",
    sections: [
      { title: "WPMとは", body: "タイピングテストでは、スペースを含む5文字を1単語として数えます。そのため単語の長さに左右されません。1分間に250文字入力すると50WPMになります。" },
      { title: "WPM（グロス）、ネットWPM、正確率", body: "グロスWPMは入力したすべての文字を数えた値です。ネットWPMは修正していないミスを差し引いた値で、正しく入力できた量を表します。正確率は正しい文字の割合です。就職試験などでは、ネットWPMと高い正確率が重視されます。" },
      { title: "平均的なタイピング速度の目安", body: "一般的な大人は約40WPMとされます。事務作業では50〜70WPMが十分な水準で、80WPMを超えると速いといえます。あくまで目安です。" },
      { title: "速くなる練習のコツ", body: "キーボードではなく画面を見て、ホームポジションに指を置きます。まず正確率95％以上を目指し、そのあと少しずつ速度を上げます。短い練習を毎日続け、よくミスする文字を重点的に練習しましょう。" },
      { title: "テスト時間の選び方", body: "1分テストは毎日の記録に向いています。2分・3分・5分のテストは、疲れてきたときにペースを保てるかを確認できます。比較するときは同じ時間のテストを使いましょう。" },
    ],
    faqTitle: "よくある質問",
    faqs: [
      { q: "GOATTYPEのタイピングテストは無料ですか？", a: "はい。無料で、登録は不要です。1分・2分・3分・5分から選べます。" },
      { q: "WPMはどう計算しますか？", a: "入力した文字数を5で割り、経過時間（分）で割ります。ネットWPMでは修正していないミスも差し引きます。" },
      { q: "日本語で練習できますか？", a: "はい。GOATTYPEは日本語を含む13言語の練習テキストに対応しています。ランキングにも参加できます。" },
    ],
    moreTitle: "その他のツール", moreKeyboard: "キーボードテスト",
  },
};
