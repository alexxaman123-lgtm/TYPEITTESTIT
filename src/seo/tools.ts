import type { Locale } from "../lib/i18n";

/** Tool pages beyond the ones every language has. The home page, the footer and nothing else read this list. */
export const TOOLS: Record<Locale, Array<[label: string, href: string]>> = {
  en: [["10 key test", "/ten-key-test/"], ["Code typing test", "/code-typing-test/"], ["Typing certificate", "/typing-certificate/"]],
  es: [["Examen con certificado", "/es/typing-certificate/"], ["Test en inglés", "/es/english-typing/"]],
  de: [["Anschläge pro Minute", "/de/anschlaege-pro-minute/"], ["Tipptest auf Englisch", "/de/english-typing/"]],
  fr: [["Test avec certificat", "/fr/typing-certificate/"], ["Test en anglais", "/fr/english-typing/"]],
  it: [["Test in inglese", "/it/english-typing/"]],
  pt: [["Teste com certificado", "/pt/typing-certificate/"], ["Teste em inglês", "/pt/english-typing/"]],
  pl: [["Test po angielsku", "/pl/english-typing/"]],
  tr: [["F klavye dersleri", "/tr/f-klavye/"], ["Zabıt kâtipliği testi", "/tr/zabit-katipligi-klavye-testi/"], ["İngilizce klavye testi", "/tr/english-typing/"]],
  uk: [["Тест англійською", "/uk/english-typing/"]],
  id: [["Tes dengan sertifikat", "/id/typing-certificate/"], ["Tes mengetik angka", "/id/ten-key-test/"], ["Tes bahasa Inggris", "/id/english-typing/"]],
  zh: [["英文打字测试", "/zh/english-typing/"], ["数字键盘练习", "/zh/ten-key-test/"]],
  ja: [["長文（変換あり）", "/ja/long-typing/"], ["英文タイピング", "/ja/english-typing/"], ["テンキー練習", "/ja/ten-key-test/"], ["コードのタイピング練習", "/ja/code-typing-test/"]],
  ko: [["긴 글 연습", "/ko/long-typing/"], ["영타 연습", "/ko/english-typing/"]],
};
