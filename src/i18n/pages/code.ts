export interface CodeUi { choose: string; accuracy: string; best: string; aria: string; note: string; verdict: string; repeat: string; next: string; again: string }
export interface CodeCopy {
  title: string; description: string; h1: string; intro: string; ui: CodeUi;
  works: [string, string]; slower: [string, string]; table: [string, string, string]; matter: [string, string]; faster: [string, string[]]; faqTitle: string; faq: Array<[string, string]>;
}
export const CODE_LOCALES = ["en", "ja"] as const;

/** `{code}`, `{prose}` and `{n}` are counted from the texts themselves when the page is built. */
export const CODE_COPY: Record<(typeof CODE_LOCALES)[number], CodeCopy> = {
  en: {
    title: "Code Typing Test: JavaScript, Python, HTML, SQL | GOATTYPE",
    description: "A typing test for programmers. Type real code in JavaScript, Python, HTML, CSS, SQL or C, brackets and quotes included, and see which symbols slow you down.",
    h1: "Code typing test", intro: "Prose is easy. Type real code instead, with all its brackets, quotes and arrows, and find out which symbols slow you down.",
    ui: { choose: "Programming language", accuracy: "Accuracy", best: "Your best in {l}", aria: "Type the {l} code", note: "Click the code or just start typing. Press Enter at the end of a line; the indentation comes by itself. Esc starts over.", verdict: "{wpm} WPM with {acc}% accuracy in {s} seconds.", repeat: "Worth repeating", next: "Next snippet", again: "Once more" },
    works: ["How this test works", "Pick a language and type the snippet from start to end. Indentation is filled in for you, as in any editor, and doesn't count. If you hit the wrong key, the cursor waits for the right one and your accuracy drops. Speed is measured the usual way, with five characters to a word."],
    slower: ["Why code is slower than prose", "We counted. In the {n} snippets on this page, {code}% of the characters are neither letters nor digits nor spaces. In our English typing test it is {prose}%. Most of these symbols sit on the outer edge of the keyboard or behind Shift, and nearly all of them belong to the little fingers. So don't worry if your code speed is well below your usual WPM."],
    table: ["Language", "Symbols", "The most common ones"],
    matter: ["Does typing speed matter for programmers?", "Less than some people claim. Most of the work is reading and thinking, and nobody writes code at 100 WPM all day. What does help is not having to search for the curly bracket while you hold a thought. For that you need sure fingers more than fast ones."],
    faster: ["How to get better at symbols", ["Hold Shift with the other hand. For ( you press Shift on the left and 9 on the right.", "Learn brackets in pairs. Type () and {} and [] as one movement, then step back inside.", "Repeat the symbols from your result list. A dozen careful repetitions do more than another full run.", "On German, French, Spanish and many other layouts the brackets hide behind AltGr. Some programmers switch to the US layout just for coding."]],
    faqTitle: "Questions about typing code",
    faq: [
      ["What is a good WPM for code?", "There is no reliable average. Compare yourself with your own typing test: if you reach two thirds of your normal speed in code, the symbols are no longer in your way."],
      ["Does autocomplete make this pointless?", "No. Autocomplete finishes names for you, but you still type the operators, brackets and quotes around them, and those are exactly what this test trains."],
      ["Which keyboard layout should I use?", "The one your keyboard has. The test accepts the character you type, wherever it is on your layout, including AltGr combinations and dead keys."],
    ],
  },
  ja: {
    title: "プログラミングのタイピング練習｜JavaScript・Python・SQL【GOATTYPE】",
    description: "プログラマー向けのタイピング練習。JavaScript・Python・HTML・CSS・SQL・Cの本物のコードを、かっこや記号もふくめて入力。苦手な記号がわかります。",
    h1: "コードのタイピング練習", intro: "文章は速く打てるのに、コードになると手が止まる。そんな人のための練習です。かっこや引用符もそのまま打って、苦手な記号を見つけましょう。",
    ui: { choose: "プログラミング言語", accuracy: "正確率", best: "{l}の自己ベスト", aria: "{l}のコードを入力", note: "コードをクリックするか、そのまま打ち始めてください。行の終わりでEnterを押します。字下げは自動で入ります。Escでやり直し。", verdict: "{s}秒で{wpm}WPM、正確率は{acc}%でした。", repeat: "もう一度練習したい記号", next: "次のコード", again: "もう一度" },
    works: ["この練習のしくみ", "言語を選んで、コードを最初から最後まで打ちます。字下げはエディターと同じように自動で入り、打鍵数には数えません。まちがえると、正しいキーを押すまでカーソルが進まず、正確率が下がります。速さは、5文字を1単語とするWPMで表します。日本語入力はオフにしてください。"],
    slower: ["コードが文章より遅くなる理由", "実際に数えてみました。このページの{n}本のコードでは、全体の{code}%が、英字・数字・スペース以外の記号です。同じサイトの英語のテストでは{prose}%しかありません。記号の多くはキーボードの端か、Shiftキーの向こうにあり、ほとんどが小指の担当です。いつものWPMよりかなり下がっても、気にしなくて大丈夫です。"],
    table: ["言語", "記号の割合", "よく出る記号"],
    matter: ["プログラマーに速さは必要？", "よく言われるほどではありません。仕事の大半は、読むことと考えることだからです。役に立つのは、考えている途中で「波かっこはどこだっけ」と探さなくてすむこと。速さよりも、迷わない指が大切です。"],
    faster: ["記号に強くなるコツ", ["Shiftは反対の手で押す。右手で打つ記号なら、左のShiftを使います。", "かっこは2つ1組で覚える。()、{}、[]をひとつの動きとして打ち、カーソルを中に戻します。", "結果に出た記号だけをくり返す。もう1本打つより、苦手な記号を10回ていねいに打つほうが効きます。", "日本語配列（JIS）とUS配列では、記号の位置がちがいます。使うキーボードを決めてから練習しましょう。"]],
    faqTitle: "コードの練習についてのよくある質問",
    faq: [
      ["コードは何WPM打てれば十分ですか？", "出典のはっきりした平均値はありません。ふだんのタイピングテストの3分の2まで届けば、記号はもう壁ではないと考えてよいでしょう。"],
      ["JIS配列でもUS配列でも使えますか？", "使えます。キーの位置ではなく、入力された文字を見ているので、どちらの配列でもそのまま練習できます。"],
      ["自動補完があるので、練習は要らないのでは？", "補完してくれるのは名前だけです。演算子、かっこ、引用符は自分で打ちます。この練習で鍛えるのは、その部分です。"],
    ],
  },
};
