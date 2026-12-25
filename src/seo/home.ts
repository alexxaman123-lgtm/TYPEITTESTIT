import type { Locale } from "../lib/i18n";

export interface HomeCopy { title: string; description: string; h1: string; lede: string; appName: string; also?: string[]; features: string[] }

/**
 * Home page copy per language. Titles and descriptions use the words people in
 * each country actually searched for in Search Console (December 2026), for
 * example "klavye yazma hızı testi", "test na szybkość pisania" and
 * "simulador de digitação". In Japan most visitors look for the site by the
 * name タイピングゴット, so that comes first there, before ゴットタイピング.
 */
export const HOME: Record<Locale, HomeCopy> = {
  en: {
    title: "Typing Test: Free Online WPM Typing Speed Test | GOATTYPE",
    description: "Free typing test with WPM, raw speed, accuracy and consistency on a second-by-second graph. From 15 seconds to 5 minutes, 13 languages, no sign-up.",
    h1: "Free typing test", lede: "You type, and a goat climbs the mountain as fast as you do. Then see your WPM, accuracy and consistency, second by second.",
    appName: "GOATTYPE typing test", also: ["Typing speed test", "WPM test"], features: ["Typing speed in WPM", "Accuracy and consistency", "Second-by-second speed graph", "15 second to 5 minute tests", "13 typing languages", "Custom text", "16 key sounds", "Leaderboard"],
  },
  es: {
    title: "Test de velocidad de escritura y mecanografía | GOATTYPE",
    description: "Test de mecanografía online gratis: mide tu velocidad en WPM y pulsaciones por minuto, con o sin acentos. De 15 segundos a 5 minutos, sin registro.",
    h1: "Test de mecanografía gratis", lede: "Tú escribes y una cabra sube la montaña a tu ritmo. Después ves tus WPM, tu precisión y tu regularidad, segundo a segundo.",
    appName: "Test de mecanografía GOATTYPE", also: ["Test de velocidad de escritura", "Test de velocidad de escritura en teclado"], features: ["Velocidad en WPM y pulsaciones por minuto", "Texto con o sin acentos", "Precisión y regularidad", "Gráfico segundo a segundo", "Tests de 15 segundos a 5 minutos", "Texto personalizado", "Clasificación"],
  },
  de: {
    title: "Schreibtest online: Tippgeschwindigkeit testen | GOATTYPE",
    description: "Kostenloser Tipptest: WPM, Anschläge pro Minute und Genauigkeit im Diagramm. Von 15 Sekunden bis 5 Minuten, mit oder ohne Umlaute, ohne Anmeldung.",
    h1: "Kostenloser Schreibtest", lede: "Du tippst, und eine Ziege klettert in deinem Tempo auf den Berg. Danach siehst du WPM, Genauigkeit und Gleichmäßigkeit, Sekunde für Sekunde.",
    appName: "GOATTYPE Schreibtest", also: ["Tipptest", "Tippgeschwindigkeit testen"], features: ["Tippgeschwindigkeit in WPM und Anschlägen pro Minute", "Genauigkeit und Gleichmäßigkeit", "Diagramm Sekunde für Sekunde", "Tests von 15 Sekunden bis 5 Minuten", "Eigener Text", "Rangliste"],
  },
  fr: {
    title: "Test de vitesse de frappe au clavier gratuit | GOATTYPE",
    description: "Test de frappe en ligne : mots par minute, caractères par minute et précision, avec ou sans accents. De 15 secondes à 5 minutes, sans inscription.",
    h1: "Test de frappe gratuit", lede: "Vous tapez, et une chèvre gravit la montagne à votre rythme. Ensuite, découvrez votre vitesse, votre précision et votre régularité, seconde par seconde.",
    appName: "Test de frappe GOATTYPE", also: ["Test de vitesse de frappe", "Test de dactylographie"], features: ["Vitesse en mots et en caractères par minute", "Texte avec ou sans accents", "Précision et régularité", "Graphique seconde par seconde", "Tests de 15 secondes à 5 minutes", "Texte personnalisé", "Classement"],
  },
  it: {
    title: "Test velocità di scrittura alla tastiera gratis | GOATTYPE",
    description: "Test di battitura online e gratuito: WPM, battute al minuto e precisione, con o senza accenti. Da 15 secondi a 5 minuti, senza registrazione.",
    h1: "Test di digitazione gratis", lede: "Tu scrivi e una capra scala la montagna al tuo ritmo. Poi vedi WPM, precisione e costanza, secondo per secondo.",
    appName: "Test di digitazione GOATTYPE", also: ["Test velocità di scrittura", "Test di battitura", "Test di dattilografia"], features: ["Velocità in WPM", "Precisione e costanza", "Grafico secondo per secondo", "Test da 15 secondi a 5 minuti", "Testo personalizzato", "Classifica"],
  },
  pt: {
    title: "Teste e simulador de digitação online grátis | GOATTYPE",
    description: "Teste de digitação online grátis: meça sua velocidade em WPM e toques por minuto, com ou sem acentos. De 15 segundos a 5 minutos, sem cadastro.",
    h1: "Teste de digitação grátis", lede: "Você digita e uma cabra sobe a montanha no seu ritmo. Depois, veja seus WPM, sua precisão e sua regularidade, segundo a segundo.",
    appName: "Teste de digitação GOATTYPE", also: ["Simulador de digitação", "Teste de velocidade de digitação"], features: ["Velocidade em WPM e toques por minuto", "Texto com ou sem acentos", "Precisão e regularidade", "Gráfico segundo a segundo", "Testes de 15 segundos a 5 minutos", "Texto personalizado", "Ranking"],
  },
  pl: {
    title: "Test szybkości pisania na klawiaturze online | GOATTYPE",
    description: "Darmowy test pisania na klawiaturze: WPM, znaki na minutę i dokładność, z polskimi znakami lub bez. Od 15 sekund do 5 minut, bez rejestracji.",
    h1: "Test na szybkość pisania", lede: "Ty piszesz, a koza wspina się na górę w twoim tempie. Potem zobaczysz WPM, dokładność i równomierność, sekunda po sekundzie.",
    appName: "Test pisania GOATTYPE", also: ["Test na szybkość pisania", "Test szybkości pisania"], features: ["Szybkość w WPM i znakach na minutę", "Tekst z polskimi znakami lub bez", "Dokładność i równomierność", "Wykres sekunda po sekundzie", "Testy od 15 sekund do 5 minut", "Własny tekst", "Ranking"],
  },
  tr: {
    title: "Klavye hız testi: yazma hızını ücretsiz ölç | GOATTYPE",
    description: "Hızlı yazı yazma testi: dakikada kaç kelime ve kaç vuruş yazdığını gör. 15 saniyeden 5 dakikaya, Q veya F klavyeyle, ücretsiz ve kayıtsız.",
    h1: "Klavye yazma hızı testi", lede: "Sen yazarsın, bir keçi senin hızında dağa tırmanır. Sonra hızını, doğruluğunu ve tutarlılığını saniye saniye görürsün.",
    appName: "GOATTYPE yazma hızı testi", also: ["Klavye hız testi", "Hızlı yazı yazma testi", "Yazma hız testi"], features: ["WPM ve dakikada vuruş cinsinden hız", "Doğruluk ve tutarlılık", "Saniye saniye grafik", "15 saniyeden 5 dakikaya testler", "Kendi metnin", "Sıralama"],
  },
  uk: {
    title: "Тест швидкості друку онлайн безкоштовно | GOATTYPE",
    description: "Безкоштовний тест швидкості друку українською: WPM, знаки за хвилину й точність. Є тест англійською. Від 15 секунд до 5 хвилин, без реєстрації.",
    h1: "Безкоштовний тест друку", lede: "Ви друкуєте, а коза піднімається на гору у вашому темпі. Потім побачите швидкість, точність і стабільність щосекунди.",
    appName: "Тест друку GOATTYPE", also: ["Тест швидкості друку"], features: ["Швидкість у WPM", "Точність і стабільність", "Графік щосекунди", "Тести від 15 секунд до 5 хвилин", "Власний текст", "Рейтинг"],
  },
  id: {
    title: "Tes kecepatan mengetik online gratis | GOATTYPE",
    description: "Tes mengetik cepat gratis: ukur WPM, ketukan per menit, dan akurasi. Bahasa Indonesia atau Inggris, dari 15 detik sampai 5 menit, tanpa mendaftar.",
    h1: "Tes mengetik gratis", lede: "Anda mengetik, seekor kambing mendaki gunung secepat Anda. Lalu lihat kecepatan, akurasi, dan konsistensi, detik demi detik.",
    appName: "Tes mengetik GOATTYPE", also: ["Tes kecepatan mengetik", "Tes mengetik cepat", "Tes ketik"], features: ["Kecepatan dalam WPM", "Akurasi dan konsistensi", "Grafik detik demi detik", "Tes 15 detik sampai 5 menit", "Teks sendiri", "Papan peringkat"],
  },
  zh: {
    title: "在线打字测试：免费测打字速度和准确率 | GOATTYPE",
    description: "免费在线打字测试，用图表逐秒显示每分钟字数、WPM、准确率和稳定度。时长从 15 秒到 5 分钟，支持 13 种语言，无需注册，打开即用。",
    h1: "免费打字测试", lede: "你打字，山羊就按你的速度登山。结束后逐秒查看速度、准确率和稳定度。",
    appName: "GOATTYPE 打字测试", also: ["打字速度测试", "在线打字练习"], features: ["每分钟字数与 WPM", "准确率和稳定度", "逐秒速度图表", "15 秒到 5 分钟", "自定义文字", "排行榜"],
  },
  ja: {
    title: "タイピングゴット｜無料タイピングテスト【ゴットタイピング】",
    description: "タイピングゴット（ゴットタイピング）は、登録不要の無料タイピングテスト。ローマ字入力で速度を測定し、打/分・WPM・正確率をグラフで確認。練習コース、変換ありの長文、英文タイピングも。",
    h1: "タイピングゴット", lede: "無料タイピングテスト「ゴットタイピング」です。打つほどに、ヤギが山を登ります。終わったら、速さ・正確率・安定度が1秒ごとにわかります。",
    appName: "タイピングゴット（GOATTYPE）", also: ["ゴットタイピング", "タイピングゴット", "GOATTYPE", "タイピング速度測定"], features: ["タイピング速度の測定", "ローマ字入力に対応", "打/分とWPM", "正確率と安定度", "1秒ごとのスピードグラフ", "15秒〜5分のテスト", "16種類の打鍵音", "ランキング"],
  },
  ko: {
    title: "타자 속도 측정: 무료 타자 테스트 · 타수 측정 | GOATTYPE",
    description: "무료 타자 속도 테스트: 분당 타수, WPM, 정확도, 일관성을 초 단위 그래프로 확인하세요. 15초부터 5분까지, 13개 언어, 가입 없이 바로 시작.",
    h1: "무료 타자 속도 테스트", lede: "타이핑하면 염소가 당신의 속도로 산을 오릅니다. 끝나면 속도, 정확도, 일관성을 초 단위로 볼 수 있습니다.",
    appName: "GOATTYPE 타자 속도 테스트", also: ["타자 연습", "타자 속도 측정", "타수 측정기"], features: ["분당 타수와 WPM", "정확도와 일관성", "초 단위 속도 그래프", "15초~5분 테스트", "내 글로 연습", "순위표"],
  },
};
