export interface CalcUi {
  format: string; calcTitle: string; counted: string; chars: string; words: string; minutes: string; seconds: string; errors: string; net: string; gross: string; cpm: string; accuracy: string;
  convertTitle: string; units: Record<"wpm" | "cpm" | "kph" | "ja", string>; note: string;
}
export interface CalcCopy {
  title: string; description: string; h1: string; intro: string; ui: CalcUi;
  formula: [string, string[]]; example: [string, string]; differ: [string, string]; table: [title: string, ...heads: string[]]; faqTitle: string; faq: Array<[string, string]>;
}
export const CALC_LOCALES = ["en", "ja"] as const;

/** Last column of the table: how long a page takes, or in Japanese the characters after conversion. */
export function perPage(wpm: number, ja: boolean): string { const keys = wpm * 5, seconds = Math.round(108000 / keys); return ja ? `約${Math.round(keys / 2.3)}字` : `${Math.floor(seconds / 60)} min ${String(seconds % 60).padStart(2, "0")} s`; }

export const CALCULATOR: Record<(typeof CALC_LOCALES)[number], CalcCopy> = {
  en: {
    title: "WPM Calculator: Words per Minute, CPM and KPH | GOATTYPE",
    description: "Work out your typing speed from characters, minutes and mistakes. Shows gross and net WPM, CPM, KPH and accuracy, and converts between the units.",
    h1: "WPM calculator", intro: "You timed yourself somewhere else, or a job ad asks for a speed in a unit you don't know? Put the numbers in here.",
    ui: {
      format: "en-US", calcTitle: "Work out your speed", counted: "What you counted", chars: "Characters", words: "Words", minutes: "Minutes", seconds: "Seconds", errors: "Mistakes", net: "net", gross: "Gross WPM", cpm: "Characters per minute", accuracy: "Accuracy",
      convertTitle: "Convert a speed", units: { wpm: "Words per minute (WPM)", cpm: "Characters per minute (CPM)", kph: "Keystrokes per hour (KPH)", ja: "" }, note: "Type into any field and the others follow. One word is five characters.",
    },
    formula: ["How words per minute are calculated", ["One word is five characters, and spaces count. That way a text full of long words is worth as much as one full of short words.", "Gross WPM is everything you typed: characters ÷ 5 ÷ minutes. Net WPM takes off one word for every mistake that is still in the text: gross WPM − mistakes ÷ minutes."]],
    example: ["An example", "You type 1,540 characters in 5 minutes and leave 4 mistakes. 1,540 ÷ 5 makes 308 words, and 308 ÷ 5 minutes makes 61.6 gross WPM. The 4 mistakes cost 4 ÷ 5 = 0.8. Your net speed is 60.8, so about 61 WPM."],
    differ: ["Why two websites give you two numbers", "Some count every key you press, some only the right ones, and some take a whole word off for a single wrong letter. Our own typing test counts only the characters of words that are right in the end, so there is nothing left to subtract. If you compare results, use the same site, the same length and the same kind of text."],
    table: ["WPM, CPM and KPH side by side", "WPM", "CPM", "KPH", "A page of 1,800 characters takes"],
    faqTitle: "Questions about typing speed units",
    faq: [
      ["How many WPM is 10,000 KPH?", "About 33 WPM. An hour has 60 minutes and a word has 5 characters, so divide KPH by 300."],
      ["How many characters per minute is 60 WPM?", "300 characters per minute, or five every second."],
      ["Is a word really always five characters?", "For typing speed, yes. It is an agreement, not a count of real words. In languages with long words, such as German or Finnish, a real word is often longer, and the result would otherwise not be comparable."],
      ["Which number do employers want?", "Usually net WPM for office jobs and KPH for data entry. If the ad doesn't say, ask. A gross speed looks better but is easy to misunderstand."],
    ],
  },
  ja: {
    title: "タイピング速度の計算｜WPM・打/分・KPHを換算【GOATTYPE】",
    description: "入力した文字数と時間から、タイピングの速さを計算します。WPM・打/分・KPH・1分あたりの文字数をまとめて換算。計算方法と早見表つき、登録不要です。",
    h1: "タイピング速度の計算", intro: "ほかのサイトや検定の結果を、別の単位に直したいときに使ってください。WPM、打/分、KPH、変換後の文字数を換算できます。",
    ui: {
      format: "ja-JP", calcTitle: "速さを計算する", counted: "数えたもの", chars: "打鍵数", words: "英単語の数", minutes: "分", seconds: "秒", errors: "ミスの数", net: "ミスを引いた速さ", gross: "ミスを引く前", cpm: "打/分", accuracy: "正確率",
      convertTitle: "単位を換算する", units: { wpm: "WPM（1分あたりの単語数）", cpm: "打/分（1分あたりの打鍵数）", kph: "KPH（1時間あたりの打鍵数）", ja: "文字/分（漢字に変換したあと）" }, note: "どの欄に入力しても、ほかの欄が変わります。1単語は5打鍵、変換後の1文字は約2.3打鍵として計算しています。2.3は、このサイトの日本語の文章を数えた値です。",
    },
    formula: ["計算方法", ["WPMでは、スペースも入れて5打鍵を1単語と数えます。長い単語が多い文章でも、短い単語が多い文章でも、公平にくらべるためです。", "ミスを引く前の速さは「打鍵数 ÷ 5 ÷ 分」。ミスを引いた速さは、直さずに残したミス1つにつき1単語を引いて「ミスを引く前の速さ − ミスの数 ÷ 分」で求めます。"]],
    example: ["計算の例", "5分間で1,540打、ミスが4つ残ったとします。1,540 ÷ 5 で308単語、308 ÷ 5分 で61.6WPM。ミスの分は 4 ÷ 5 = 0.8 なので、61.6 − 0.8 = 60.8。およそ61WPMです。"],
    differ: ["日本語の「文字/分」とのちがい", "学校の調査や検定では、漢字に変換したあとの文字数で速さを表します。「今日は晴れ」は5文字ですが、ローマ字では kyouhahare の10打です。だから、打/分の数字は文字/分よりずっと大きくなります。実際の検定では変換の時間もかかるので、換算した文字数は目安と考えてください。"],
    table: ["早見表", "WPM", "打/分", "KPH", "変換後の文字/分（目安）"],
    faqTitle: "単位についてのよくある質問",
    faq: [
      ["60WPMは1分間に何打ですか？", "300打です。1秒に5回キーを押す計算になります。"],
      ["200打/分は何WPMですか？", "40WPMです。打/分を5で割るとWPMになります。"],
      ["10,000KPHは速いですか？", "1分あたり約167打、33WPMにあたります。アメリカのオハイオ州が、データ入力の一部の職種に求めている速さです。くわしくは<a href=\"/ja/ten-key-test/\">テンキー練習</a>のページへ。"],
      ["検定の級と自分の速さをくらべるには？", "<a href=\"/ja/typing-exam/\">タイピング検定の級と合格ライン</a>のページで、10分間の文字数からどの級に届くかを調べられます。"],
    ],
  },
};
