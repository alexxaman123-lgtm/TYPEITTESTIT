/** Every symbol on a keyboard: what it is called in Japanese, and where it sits on a Japanese and on a US keyboard. */
export type SignBoard = "jis" | "ansi";

/** What is printed on the keys: without Shift, with Shift. */
export const FACES: Record<SignBoard, Record<string, [plain: string, shifted: string]>> = {
  jis: {
    Digit1: ["1", "!"], Digit2: ["2", "\""], Digit3: ["3", "#"], Digit4: ["4", "$"], Digit5: ["5", "%"], Digit6: ["6", "&"], Digit7: ["7", "'"], Digit8: ["8", "("], Digit9: ["9", ")"], Digit0: ["0", ""], Minus: ["-", "="], Equal: ["^", "~"], IntlYen: ["¥", "|"],
    BracketLeft: ["@", "`"], BracketRight: ["[", "{"], Semicolon: [";", "+"], Quote: [":", "*"], Backslash: ["]", "}"], Comma: [",", "<"], Period: [".", ">"], Slash: ["/", "?"], IntlRo: ["\\", "_"],
  },
  ansi: {
    Backquote: ["`", "~"], Digit1: ["1", "!"], Digit2: ["2", "@"], Digit3: ["3", "#"], Digit4: ["4", "$"], Digit5: ["5", "%"], Digit6: ["6", "^"], Digit7: ["7", "&"], Digit8: ["8", "*"], Digit9: ["9", "("], Digit0: ["0", ")"], Minus: ["-", "_"], Equal: ["=", "+"],
    BracketLeft: ["[", "{"], BracketRight: ["]", "}"], Backslash: ["\\", "|"], Semicolon: [";", ":"], Quote: ["'", "\""], Comma: [",", "<"], Period: [".", ">"], Slash: ["/", "?"],
  },
};

export interface Sign { sign: string; name: string; also: string; use: string }
export const SIGNS: Sign[] = [
  { sign: "@", name: "アットマーク", also: "単価記号", use: "メールアドレス、SNSのユーザー名" },
  { sign: "_", name: "アンダーバー", also: "アンダースコア、アンダーライン、下線", use: "メールアドレス、ファイル名" },
  { sign: "-", name: "ハイフン", also: "マイナス", use: "電話番号、郵便番号、引き算" },
  { sign: "/", name: "スラッシュ", also: "斜線", use: "日付、Webサイトのアドレス、割り算" },
  { sign: ".", name: "ピリオド", also: "ドット、終止符", use: "英文の終わり、小数点、アドレス" },
  { sign: ",", name: "カンマ", also: "コンマ", use: "英文の区切り、金額のけた区切り" },
  { sign: ":", name: "コロン", also: "", use: "時刻（9:30）、見出しのあと" },
  { sign: ";", name: "セミコロン", also: "", use: "英文の区切り、プログラム" },
  { sign: "!", name: "エクスクラメーションマーク", also: "感嘆符、びっくりマーク", use: "強調" },
  { sign: "?", name: "クエスチョンマーク", also: "疑問符、はてなマーク", use: "疑問文" },
  { sign: "#", name: "ナンバーサイン", also: "番号記号、いげた、ハッシュ", use: "ハッシュタグ、番号。音楽の♯（シャープ）とは別の記号" },
  { sign: "&", name: "アンパサンド", also: "アンド", use: "会社名、「〜と〜」" },
  { sign: "%", name: "パーセント", also: "百分率記号", use: "割合" },
  { sign: "$", name: "ドル記号", also: "ダラー", use: "金額、表計算の絶対参照" },
  { sign: "¥", name: "円記号", also: "えん", use: "金額" },
  { sign: "\"", name: "ダブルクォーテーション", also: "二重引用符", use: "引用、ことばの強調" },
  { sign: "'", name: "シングルクォーテーション", also: "アポストロフィ、引用符", use: "英語の短縮形（don't）" },
  { sign: "(", name: "丸かっこ（始め）", also: "小かっこ、パーレン", use: "補足、数式" },
  { sign: ")", name: "丸かっこ（終わり）", also: "小かっこ、パーレン", use: "補足、数式" },
  { sign: "[", name: "角かっこ（始め）", also: "大かっこ、ブラケット", use: "注記、数式、プログラム" },
  { sign: "]", name: "角かっこ（終わり）", also: "大かっこ、ブラケット", use: "注記、数式、プログラム" },
  { sign: "{", name: "波かっこ（始め）", also: "中かっこ、ブレース", use: "数式、プログラム" },
  { sign: "}", name: "波かっこ（終わり）", also: "中かっこ、ブレース", use: "数式、プログラム" },
  { sign: "<", name: "小なり", also: "不等号（より小さい）、山かっこ", use: "大小の比較、HTML" },
  { sign: ">", name: "大なり", also: "不等号（より大きい）、山かっこ", use: "大小の比較、返信メールの引用" },
  { sign: "=", name: "イコール", also: "等号", use: "計算、表計算の式の始まり" },
  { sign: "+", name: "プラス", also: "加算記号", use: "足し算、国番号（+81）" },
  { sign: "*", name: "アスタリスク", also: "アステリスク、星印", use: "かけ算、注記" },
  { sign: "~", name: "チルダ", also: "ティルデ、波形", use: "Webサイトのアドレス" },
  { sign: "^", name: "キャレット", also: "ハット、サーカムフレックス", use: "べき乗（2^3）" },
  { sign: "|", name: "縦棒", also: "バーティカルバー、パイプ", use: "項目の区切り、プログラム" },
  { sign: "\\", name: "バックスラッシュ", also: "逆斜線", use: "Windowsのフォルダの区切り" },
  { sign: "`", name: "バッククォート", also: "グレーブアクセント、逆引用符", use: "プログラム、Markdown" },
];

export interface SignKey { code: string; shift: boolean }
/** The key for a symbol, or nothing if this keyboard doesn't have it. */
export function keyOf(sign: string, board: SignBoard): SignKey | null {
  for (const shift of [false, true]) for (const [code, face] of Object.entries(FACES[board])) if (face[shift ? 1 : 0] === sign) return { code, shift };
  return null;
}
/** How people say it: Shift and the key with this on it. The key next to the right Shift is known by its kana. */
export function howTo(sign: string, board: SignBoard): string {
  const key = keyOf(sign, board); if (!key) return "";
  return `${key.shift ? "Shift + " : ""}${key.code === "IntlRo" ? "ろ" : FACES[board][key.code][0]}`;
}
/** Which keyboard does the computer think it has? One key press can tell, if the two layouts disagree about it. */
export function layoutFrom(code: string, shift: boolean, key: string): SignBoard | null {
  const at = shift ? 1 : 0, said = key === "\\" && code === "IntlYen" ? "¥" : key, jis = FACES.jis[code]?.[at], us = FACES.ansi[code]?.[at];
  if (jis === us || !key) return null;
  return said === jis ? "jis" : said === us ? "ansi" : null;
}
