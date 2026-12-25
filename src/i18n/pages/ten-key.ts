export interface TenKeyUi {
  format: string; time: string; minutes: string; kind: string; kinds: Record<"whole" | "decimal" | "mixed", string>;
  start: string; stop: string; numLock: string; left: string; accuracy: string; entries: string; asWpm: string; best: string; missed: string; topRow: string; again: string; total: string;
}
export interface TenKeyCopy {
  title: string; description: string; h1: string; intro: string; ui: TenKeyUi;
  hand: [string, string]; kph: [string, string]; table: [string, string, string];
  good: [string, string[]]; faster: [string, string[]]; faqTitle: string; faq: Array<[string, string]>;
}
export const TEN_KEY_LOCALES = ["en", "ja"] as const;

const OHIO = "https://dam.assets.ohio.gov/image/upload/das.ohio.gov/employee-relations/classification-compensation/classification-specifications/1000-1999/1233.pdf";
const OSHA = "https://www.osha.gov/etools/computer-workstations/components/keyboards";

export const TEN_KEY: Record<(typeof TEN_KEY_LOCALES)[number], TenKeyCopy> = {
  en: {
    title: "10 Key Typing Test: Free Number Pad Practice | GOATTYPE",
    description: "Free 10 key test with KPH and accuracy. Enter amounts on the number pad for 1, 3 or 5 minutes, watch the paper tape grow and see which digits you miss.",
    h1: "10 key typing test", intro: "Enter each amount on your number pad and press Enter. You get your keystrokes per hour, your accuracy and a paper tape of everything you typed.",
    ui: {
      format: "en-US", time: "Length", minutes: "{n} min", kind: "Amounts", kinds: { whole: "Whole numbers", decimal: "With cents", mixed: "Mixed" },
      start: "Type the first digit to start the clock.", stop: "Esc starts over.", numLock: "Num Lock is off, so the pad moves the cursor instead. Press Num Lock once.", left: "Seconds left", accuracy: "Accuracy", entries: "Amounts right", asWpm: "As WPM", best: "Your best", missed: "Digits you missed",
      topRow: "You mostly used the digits above the letters. Employers mean the number pad when they ask for 10 key speed.", again: "Again", total: "Total",
    },
    hand: ["Where your fingers go", "Rest your right hand on the middle row: index finger on 4, middle finger on 5, ring finger on 6. The 5 has a small bump, so you can find it without looking. From there every finger looks after its own column. The index finger takes 1, 4 and 7, the middle finger 2, 5 and 8, the ring finger 3, 6, 9 and the decimal point. The thumb presses 0. The little finger presses Enter and plus."],
    kph: ["What KPH means", "KPH stands for keystrokes per hour. Data entry is measured this way because amounts have no words to count. This test counts every correct digit, and also Enter when the whole amount was right, and scales the result up to one hour. Divide KPH by 300 to get words per minute: a word is five keystrokes and an hour has sixty minutes."],
    table: ["KPH", "Keystrokes per minute", "WPM"],
    good: ["What is a good 10 key speed?", [`Many pages quote an average without saying where it comes from. We looked for one with a source and found none. Here are two figures you can check yourself: the State of Ohio asks data entry operators in its wage record department for <a href="${OHIO}">at least 10,000 net keystrokes per hour</a>. And the US workplace safety agency OSHA writes that a proficient typist can easily <a href="${OSHA}">do more than 18,000 per hour</a>.`, "Both figures are for a full keyboard. Random amounts are harder than flowing text, because no familiar words help you along. So compare yourself with your own last result first."]],
    faster: ["How to get faster", ["Keep your hand anchored on 4, 5 and 6, and come back there after every reach.", "Read the whole amount before you type it. Typing digit by digit makes your eyes jump back and forth.", "Accuracy first. In a real job, one wrong amount costs more time than ten slow ones.", "Look at the digits you missed. If it is always the same one, the wrong finger is probably pressing it.", "Practise with cents too. The ring finger needs time to get used to the decimal point."]],
    faqTitle: "Questions about the 10 key test",
    faq: [
      ["What does 10 key by touch mean?", "Entering numbers on the number pad without looking at your hand. The name comes from the ten digit keys of old adding machines. You will find the phrase in many job ads for accounting, banking and data entry."],
      ["Can I take the test without a number pad?", "Yes, the digits above the letters work as well. The result is not comparable, though, because your hands move in a different way. A separate number pad for USB or Bluetooth turns a laptop into a full keyboard."],
      ["Why does nothing happen when I press the number pad?", "Num Lock is probably off. In that case the keys move the cursor instead of typing digits. Press Num Lock once and try again."],
      ["Why are the amounts shown without commas?", "Because you don't type them either. Accounting software adds the separators by itself."],
    ],
  },
  ja: {
    title: "テンキー練習・速度測定｜KPHと正確率がわかる無料テスト【GOATTYPE】",
    description: "無料のテンキー練習。1分・3分・5分で金額を入力し、1時間あたりの打鍵数（KPH）と正確率を測れます。指の置き方や、まちがえやすい数字もわかります。",
    h1: "テンキー練習", intro: "表示された金額をテンキーで入力し、1件ごとにEnterを押してください。速さ（KPH）と正確率がわかり、打った数字はレシートのように残ります。",
    ui: {
      format: "ja-JP", time: "時間", minutes: "{n}分", kind: "金額の種類", kinds: { whole: "整数", decimal: "小数あり", mixed: "まぜる" },
      start: "最初の数字を打つと、時計が動き出します。", stop: "Escで最初からやり直せます。", numLock: "Num Lockがオフになっています。Num Lockキーを1回押してください。", left: "残り（秒）", accuracy: "正確率", entries: "正しい件数", asWpm: "WPM換算", best: "自己ベスト", missed: "まちがえた数字",
      topRow: "おもに文字の上の数字キーを使いました。求人などで「テンキーの速さ」というときは、右側のテンキーを指します。", again: "もう一度", total: "合計",
    },
    hand: ["指の置き方", "右手を中段に置きます。人差し指が4、中指が5、薬指が6です。5には小さな出っぱりがあるので、見なくても位置がわかります。そこから、指ごとに縦の列を受け持ちます。人差し指は1・4・7、中指は2・5・8、薬指は3・6・9と小数点。0は親指、Enterと＋は小指で押します。"],
    kph: ["KPHとは", "KPHは keystrokes per hour の略で、1時間あたりの打鍵数です。金額には「単語」がないので、データ入力ではこの単位がよく使われます。このテストでは、正しく打てた数字と、金額が全部合っていたときのEnterを数え、1時間分に直しています。60で割ると、1分あたりの打鍵数（打/分）になります。"],
    table: ["KPH", "打/分", "WPM"],
    good: ["どのくらい打てれば速い？", [`日本のテンキー入力について、出典のはっきりした平均値は見つかりませんでした。自分で確かめられる数字を2つ紹介します。アメリカのオハイオ州は、賃金記録部門のデータ入力担当者に<a href="${OHIO}">1時間10,000打以上</a>を求めています（英語）。アメリカの労働安全衛生局（OSHA）は、熟練した人なら<a href="${OSHA}">1時間18,000打を楽に超える</a>と書いています（英語）。`, "どちらもふつうのキーボードでの数字です。ばらばらの金額は、文章より打ちにくいもの。まずは前回の自分とくらべてみてください。"]],
    faster: ["速くなるコツ", ["手は4・5・6の上に固定し、遠くのキーを押したらすぐに戻す。", "金額は、打つ前に全部読む。1桁ずつ見ると、目が何度も往復します。", "速さより先に正確さ。仕事では、1件のまちがいを直すほうが時間がかかります。", "まちがえた数字を確認する。いつも同じ数字なら、ちがう指で押しているのかもしれません。", "小数ありでも練習する。小数点を薬指で押すのは、慣れるまで時間がかかります。"]],
    faqTitle: "テンキー練習のよくある質問",
    faq: [
      ["テンキーがないパソコンでも測れますか？", "文字の上にある数字キーでも入力できます。ただし手の動きがちがうので、結果はくらべられません。USBやBluetoothのテンキーをつなげば、ノートパソコンでも練習できます。"],
      ["テンキーを押しても反応しません。", "Num Lockがオフになっている可能性があります。その場合、数字ではなくカーソルが動きます。Num Lockキーを1回押してから、もう一度試してください。"],
      ["電卓と数字の並びは同じですか？", "同じです。パソコンのテンキーも電卓も、下から1・2・3、4・5・6、7・8・9と並びます。電話は上から1・2・3なので逆です。"],
      ["金額にカンマがないのはなぜですか？", "入力するときにカンマは打たないからです。会計ソフトや表計算ソフトが、あとから自動で付けてくれます。"],
    ],
  },
};
