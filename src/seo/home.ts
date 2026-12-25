import type { Locale } from "../lib/i18n";

export interface HomeCopy { title: string; description: string; h1: string; lede: string; appName: string; also?: string[]; features: string[] }

/**
 * Home page copy per language. Titles and descriptions use the words people in
 * each country actually searched for in Search Console (December 2026), for
 * example "klavye yazma hızı testi", "test na szybkość pisania",
 * "simulador de digitação" and ゴットタイピング / タイピングゴット.
 */
export const HOME: Record<Locale, HomeCopy> = {
  en: {
    title: "Typing Test: Free Online WPM Typing Speed Test | GOATTYPE",
    description: "Free typing test with WPM, raw speed, accuracy and consistency on a second-by-second graph. From 15 seconds to 5 minutes, 13 languages, no sign-up.",
    h1: "Free typing test", lede: "You type, and a goat climbs the mountain as fast as you do. Then see your WPM, accuracy and consistency, second by second.",
    appName: "GOATTYPE typing test", also: ["Typing speed test", "WPM test"], features: ["Typing speed in WPM", "Accuracy and consistency", "Second-by-second speed graph", "15 second to 5 minute tests", "13 typing languages", "Custom text", "16 key sounds", "Leaderboard"],
  },
  es: {
    title: "Test de mecanografía online gratis: mide tus WPM | GOATTYPE",
    description: "Test de velocidad de escritura gratis: WPM, precisión y regularidad en un gráfico. De 15 segundos a 5 minutos, en 13 idiomas y sin registro.",
    h1: "Test de mecanografía gratis", lede: "Tú escribes y una cabra sube la montaña a tu ritmo. Después ves tus WPM, tu precisión y tu regularidad, segundo a segundo.",
    appName: "Test de mecanografía GOATTYPE", also: ["Test de velocidad de escritura"], features: ["Velocidad en WPM", "Precisión y regularidad", "Gráfico segundo a segundo", "Tests de 15 segundos a 5 minutos", "Texto personalizado", "Clasificación"],
  },
  de: {
    title: "Schreibtest online: Tippgeschwindigkeit in WPM | GOATTYPE",
    description: "Kostenloser Tipptest mit WPM, Genauigkeit und Gleichmäßigkeit im Diagramm. Von 15 Sekunden bis 5 Minuten, in 13 Sprachen, ohne Anmeldung.",
    h1: "Kostenloser Schreibtest", lede: "Du tippst, und eine Ziege klettert in deinem Tempo auf den Berg. Danach siehst du WPM, Genauigkeit und Gleichmäßigkeit, Sekunde für Sekunde.",
    appName: "GOATTYPE Schreibtest", also: ["Tipptest", "Tippgeschwindigkeit testen"], features: ["Tippgeschwindigkeit in WPM", "Genauigkeit und Gleichmäßigkeit", "Diagramm Sekunde für Sekunde", "Tests von 15 Sekunden bis 5 Minuten", "Eigener Text", "Rangliste"],
  },
  fr: {
    title: "Test de vitesse de frappe gratuit en ligne | GOATTYPE",
    description: "Test de vitesse de frappe en ligne : mots par minute, précision et régularité sur un graphique. De 15 secondes à 5 minutes, sans inscription.",
    h1: "Test de frappe gratuit", lede: "Vous tapez, et une chèvre gravit la montagne à votre rythme. Ensuite, découvrez votre vitesse, votre précision et votre régularité, seconde par seconde.",
    appName: "Test de frappe GOATTYPE", also: ["Test de vitesse de frappe", "Test de dactylographie"], features: ["Vitesse en mots par minute", "Précision et régularité", "Graphique seconde par seconde", "Tests de 15 secondes à 5 minutes", "Texte personnalisé", "Classement"],
  },
  it: {
    title: "Test di digitazione gratis: misura i tuoi WPM | GOATTYPE",
    description: "Test di velocità di scrittura alla tastiera: WPM, precisione e costanza in un grafico. Da 15 secondi a 5 minuti, in 13 lingue, senza registrazione.",
    h1: "Test di digitazione gratis", lede: "Tu scrivi e una capra scala la montagna al tuo ritmo. Poi vedi WPM, precisione e costanza, secondo per secondo.",
    appName: "Test di digitazione GOATTYPE", also: ["Test velocità di scrittura", "Test di dattilografia"], features: ["Velocità in WPM", "Precisione e costanza", "Grafico secondo per secondo", "Test da 15 secondi a 5 minuti", "Testo personalizzato", "Classifica"],
  },
  pt: {
    title: "Teste de digitação online grátis: meça seus WPM | GOATTYPE",
    description: "Teste e simulador de digitação grátis: WPM, precisão e regularidade em um gráfico. De 15 segundos a 5 minutos, em 13 idiomas e sem cadastro.",
    h1: "Teste de digitação grátis", lede: "Você digita e uma cabra sobe a montanha no seu ritmo. Depois, veja seus WPM, sua precisão e sua regularidade, segundo a segundo.",
    appName: "Teste de digitação GOATTYPE", also: ["Simulador de digitação", "Teste de velocidade de digitação"], features: ["Velocidade em WPM", "Precisão e regularidade", "Gráfico segundo a segundo", "Testes de 15 segundos a 5 minutos", "Texto personalizado", "Ranking"],
  },
  pl: {
    title: "Test szybkości pisania na klawiaturze online | GOATTYPE",
    description: "Darmowy test na szybkość pisania: WPM, dokładność i równomierność na wykresie. Od 15 sekund do 5 minut, w 13 językach, bez rejestracji.",
    h1: "Darmowy test pisania", lede: "Ty piszesz, a koza wspina się na górę w twoim tempie. Potem zobaczysz WPM, dokładność i równomierność, sekunda po sekundzie.",
    appName: "Test pisania GOATTYPE", also: ["Test na szybkość pisania", "Test szybkości pisania"], features: ["Szybkość w WPM", "Dokładność i równomierność", "Wykres sekunda po sekundzie", "Testy od 15 sekund do 5 minut", "Własny tekst", "Ranking"],
  },
  tr: {
    title: "Klavye yazma hızı testi: ücretsiz WPM ölç | GOATTYPE",
    description: "Hızlı yazma testiyle dakikada kaç kelime yazdığını ölç: WPM, doğruluk ve tutarlılık grafikte. 15 saniyeden 5 dakikaya, 13 dilde, kayıt gerekmez.",
    h1: "Klavye yazma hızı testi", lede: "Sen yazarsın, bir keçi senin hızında dağa tırmanır. Sonra hızını, doğruluğunu ve tutarlılığını saniye saniye görürsün.",
    appName: "GOATTYPE yazma hızı testi", also: ["Hızlı yazma testi", "Yazma hız testi"], features: ["WPM cinsinden hız", "Doğruluk ve tutarlılık", "Saniye saniye grafik", "15 saniyeden 5 dakikaya testler", "Kendi metnin", "Sıralama"],
  },
  uk: {
    title: "Тест швидкості друку онлайн безкоштовно | GOATTYPE",
    description: "Безкоштовний тест швидкості друку: WPM, точність і стабільність на графіку. Від 15 секунд до 5 хвилин, 13 мовами, без реєстрації.",
    h1: "Безкоштовний тест друку", lede: "Ви друкуєте, а коза піднімається на гору у вашому темпі. Потім побачите швидкість, точність і стабільність щосекунди.",
    appName: "Тест друку GOATTYPE", also: ["Тест швидкості друку"], features: ["Швидкість у WPM", "Точність і стабільність", "Графік щосекунди", "Тести від 15 секунд до 5 хвилин", "Власний текст", "Рейтинг"],
  },
  id: {
    title: "Tes kecepatan mengetik online gratis | GOATTYPE",
    description: "Tes mengetik gratis: WPM, akurasi, dan konsistensi dalam grafik. Dari 15 detik sampai 5 menit, dalam 13 bahasa, tanpa perlu mendaftar.",
    h1: "Tes mengetik gratis", lede: "Anda mengetik, seekor kambing mendaki gunung secepat Anda. Lalu lihat kecepatan, akurasi, dan konsistensi, detik demi detik.",
    appName: "Tes mengetik GOATTYPE", also: ["Tes kecepatan mengetik"], features: ["Kecepatan dalam WPM", "Akurasi dan konsistensi", "Grafik detik demi detik", "Tes 15 detik sampai 5 menit", "Teks sendiri", "Papan peringkat"],
  },
  zh: {
    title: "在线打字测试：免费测打字速度和准确率 | GOATTYPE",
    description: "免费在线打字测试，用图表逐秒显示每分钟字数、WPM、准确率和稳定度。时长从 15 秒到 5 分钟，支持 13 种语言，无需注册，打开即用。",
    h1: "免费打字测试", lede: "你打字，山羊就按你的速度登山。结束后逐秒查看速度、准确率和稳定度。",
    appName: "GOATTYPE 打字测试", also: ["打字速度测试", "在线打字练习"], features: ["每分钟字数与 WPM", "准确率和稳定度", "逐秒速度图表", "15 秒到 5 分钟", "自定义文字", "排行榜"],
  },
  ja: {
    title: "ゴットタイピング｜無料タイピングテスト・練習【GOATTYPE】",
    description: "「タイピングゴット」とも呼ばれる無料タイピングテスト、GOATTYPE（ゴットタイピング）。ローマ字入力対応で、打/分・WPM・正確率を1秒ごとのグラフで確認。15秒〜5分、登録不要。",
    h1: "ゴットタイピング", lede: "無料タイピングテスト。打つほどに、ヤギが山を登ります。終わったら、速さ・正確率・安定度が1秒ごとにわかります。",
    appName: "GOATTYPE（ゴットタイピング）", also: ["ゴットタイピング", "タイピングゴット", "無料タイピングテスト"], features: ["ローマ字入力に対応", "打/分とWPM", "正確率と安定度", "1秒ごとのスピードグラフ", "15秒〜5分のテスト", "16種類の打鍵音", "ランキング"],
  },
  ko: {
    title: "무료 타자 속도 테스트 · 타자 연습 | GOATTYPE",
    description: "무료 타자 속도 테스트: 분당 타수, WPM, 정확도, 일관성을 초 단위 그래프로 확인하세요. 15초부터 5분까지, 13개 언어, 가입 없이 바로 시작.",
    h1: "무료 타자 속도 테스트", lede: "타이핑하면 염소가 당신의 속도로 산을 오릅니다. 끝나면 속도, 정확도, 일관성을 초 단위로 볼 수 있습니다.",
    appName: "GOATTYPE 타자 속도 테스트", also: ["타자 연습", "타자 속도 측정"], features: ["분당 타수와 WPM", "정확도와 일관성", "초 단위 속도 그래프", "15초~5분 테스트", "내 글로 연습", "순위표"],
  },
};
