import { LOCALES, type Locale } from "../lib/i18n";

type PageId = "leaderboard" | "about" | "contact" | "account" | "privacy" | "terms";
/** Title and description per page, in the order of LOCALES: en es de fr it pt pl tr uk id zh ja ko. */
const META: Record<PageId, Array<[string, string]>> = {
  leaderboard: [
    ["Typing Test Leaderboard: Fastest WPM Scores | GOATTYPE", "The fastest typists on GOATTYPE, ranked by WPM or accuracy. One place per player, 95% accuracy or better, filtered by difficulty and test length."],
    ["Clasificación del test de mecanografía | GOATTYPE", "Los usuarios más rápidos de GOATTYPE por WPM o precisión. Un puesto por persona, 95 % de precisión como mínimo, con filtros por dificultad y duración."],
    ["Rangliste des Schreibtests: beste WPM | GOATTYPE", "Die schnellsten Tipper auf GOATTYPE nach WPM oder Genauigkeit. Ein Platz pro Person, mindestens 95 % Genauigkeit, filterbar nach Schwierigkeit und Dauer."],
    ["Classement du test de frappe | GOATTYPE", "Les plus rapides de GOATTYPE, par WPM ou par précision. Une place par personne, 95 % de précision minimum, avec filtres par difficulté et durée."],
    ["Classifica del test di digitazione | GOATTYPE", "I più veloci di GOATTYPE per WPM o precisione. Un posto a testa, almeno il 95% di precisione, con filtri per difficoltà e durata."],
    ["Ranking do teste de digitação | GOATTYPE", "Os mais rápidos do GOATTYPE por WPM ou precisão. Um lugar por pessoa, pelo menos 95% de precisão, com filtros por dificuldade e duração."],
    ["Ranking testu pisania: najlepsze WPM | GOATTYPE", "Najszybsi na GOATTYPE według WPM lub dokładności. Jedno miejsce na osobę, co najmniej 95% dokładności, filtry według trudności i czasu."],
    ["Yazma testi sıralaması: en hızlılar | GOATTYPE", "GOATTYPE'ın en hızlıları, WPM veya doğruluğa göre. Kişi başı bir sıra, en az %95 doğruluk, zorluk ve süreye göre filtreler."],
    ["Рейтинг тесту друку: найкращі WPM | GOATTYPE", "Найшвидші на GOATTYPE за WPM або точністю. Одне місце на людину, точність від 95%, фільтри за складністю та тривалістю."],
    ["Papan peringkat tes mengetik | GOATTYPE", "Pengetik tercepat di GOATTYPE menurut WPM atau akurasi. Satu tempat per orang, akurasi minimal 95%, dengan filter kesulitan dan durasi."],
    ["打字测试排行榜：最快成绩 | GOATTYPE", "GOATTYPE 打字最快的用户，可按 WPM 或准确率排序。每人一个名次，准确率不低于 95%，可按难度和时长筛选。"],
    ["タイピングランキング｜ゴットタイピング（GOATTYPE）", "ゴットタイピング（GOATTYPE）のタイピングランキング。WPM順・正確率順に並べ替えでき、難易度とテスト時間で絞り込めます。正確率95%以上の記録が対象です。"],
    ["타자 테스트 순위표 | GOATTYPE", "GOATTYPE에서 가장 빠른 사용자를 WPM 또는 정확도 순으로 확인하세요. 1인 1자리, 정확도 95% 이상, 난이도와 시간별 필터."],
  ],
  about: [
    ["About GOATTYPE: a Free Typing Test With a Goat", "Why GOATTYPE exists, how it counts your typing speed, and what an account is (and isn't) needed for."],
    ["Sobre GOATTYPE: test de mecanografía gratis", "Por qué existe GOATTYPE, cómo mide tu velocidad de escritura y para qué sirve (y para qué no) tener una cuenta."],
    ["Über GOATTYPE: der kostenlose Schreibtest", "Warum es GOATTYPE gibt, wie deine Tippgeschwindigkeit gemessen wird und wofür du ein Konto brauchst und wofür nicht."],
    ["À propos de GOATTYPE : test de frappe gratuit", "Pourquoi GOATTYPE existe, comment votre vitesse est mesurée et à quoi sert (ou non) un compte."],
    ["Chi siamo: il test di digitazione GOATTYPE", "Perché esiste GOATTYPE, come misura la tua velocità di scrittura e a che cosa serve (o non serve) un account."],
    ["Sobre o GOATTYPE: teste de digitação grátis", "Por que o GOATTYPE existe, como mede sua velocidade de digitação e para que serve (ou não) uma conta."],
    ["O GOATTYPE: darmowy test pisania", "Po co powstał GOATTYPE, jak mierzy szybkość pisania i do czego potrzebne jest konto, a do czego nie."],
    ["GOATTYPE hakkında: ücretsiz yazma testi", "GOATTYPE neden var, yazma hızını nasıl ölçüyor, hesap ne için gerekli, ne için değil."],
    ["Про GOATTYPE: безкоштовний тест друку", "Навіщо існує GOATTYPE, як він вимірює швидкість друку та для чого потрібен обліковий запис, а для чого ні."],
    ["Tentang GOATTYPE: tes mengetik gratis", "Mengapa GOATTYPE dibuat, bagaimana kecepatan mengetik dihitung, dan kapan akun diperlukan atau tidak."],
    ["关于 GOATTYPE：免费打字测试", "GOATTYPE 为什么存在、怎样计算打字速度，以及什么时候需要账号、什么时候不需要。"],
    ["GOATTYPE（ゴットタイピング）について", "無料タイピングテスト「ゴットタイピング（GOATTYPE）」の紹介ページ。サイトの考え方、速さの計算方法、ログインでできることをまとめました。"],
    ["GOATTYPE 소개: 무료 타자 테스트", "GOATTYPE을 만든 이유, 타자 속도를 계산하는 방법, 계정이 필요한 경우와 필요 없는 경우를 소개합니다."],
  ],
  contact: [
    ["Contact GOATTYPE", "Found a bug, missing a language or have an idea for the typing test? Write to hello@typeittestit.com."],
    ["Contacto | GOATTYPE", "¿Has encontrado un error, falta un idioma o tienes una idea para el test de mecanografía? Escribe a hello@typeittestit.com."],
    ["Kontakt | GOATTYPE", "Fehler gefunden, eine Sprache fehlt oder du hast eine Idee für den Schreibtest? Schreib an hello@typeittestit.com."],
    ["Contact | GOATTYPE", "Un bug, une langue manquante ou une idée pour le test de frappe ? Écrivez à hello@typeittestit.com."],
    ["Contatti | GOATTYPE", "Hai trovato un errore, manca una lingua o hai un'idea per il test di digitazione? Scrivi a hello@typeittestit.com."],
    ["Contato | GOATTYPE", "Encontrou um erro, falta um idioma ou tem uma ideia para o teste de digitação? Escreva para hello@typeittestit.com."],
    ["Kontakt | GOATTYPE, test pisania", "Masz pomysł na test pisania, brakuje języka albo coś nie działa? Napisz na hello@typeittestit.com."],
    ["İletişim | GOATTYPE", "Bir hata mı buldun, eksik bir dil mi var, yazma testi için bir fikrin mi var? hello@typeittestit.com adresine yaz."],
    ["Контакти | GOATTYPE", "Знайшли помилку, бракує мови чи маєте ідею для тесту друку? Пишіть на hello@typeittestit.com."],
    ["Kontak | GOATTYPE", "Menemukan bug, ada bahasa yang kurang, atau punya ide untuk tes mengetik? Tulis ke hello@typeittestit.com."],
    ["联系我们 | GOATTYPE", "发现问题、缺少语言或对打字测试有建议？请发邮件至 hello@typeittestit.com。"],
    ["お問い合わせ｜ゴットタイピング（GOATTYPE）", "ゴットタイピング（GOATTYPE）へのお問い合わせ。不具合の報告や、追加してほしい文章・機能のご要望は hello@typeittestit.com までお送りください。"],
    ["문의하기 | GOATTYPE", "오류를 발견했거나 추가할 언어, 타자 테스트에 대한 의견이 있다면 hello@typeittestit.com으로 보내 주세요."],
  ],
  account: ["Typing History", "Historial de escritura", "Tippverlauf", "Historique de frappe", "Cronologia di digitazione", "Histórico de digitação", "Historia pisania", "Yazma geçmişi", "Історія друку", "Riwayat mengetik", "打字记录", "タイピング履歴", "타자 기록"].map((t) => [`${t} | GOATTYPE`, t]),
  privacy: ["Privacy Policy", "Política de privacidad", "Datenschutzerklärung", "Politique de confidentialité", "Informativa sulla privacy", "Política de Privacidade", "Polityka prywatności", "Gizlilik Politikası", "Політика конфіденційності", "Kebijakan Privasi", "隐私政策", "プライバシーポリシー", "개인정보 처리방침"].map((t) => [`${t} | GOATTYPE`, `${t}: GOATTYPE, typeittestit.com.`]),
  terms: ["Terms of Use", "Términos de uso", "Nutzungsbedingungen", "Conditions d'utilisation", "Termini di utilizzo", "Termos de Uso", "Warunki korzystania", "Kullanım Koşulları", "Умови використання", "Ketentuan Penggunaan", "使用条款", "利用規約", "이용약관"].map((t) => [`${t} | GOATTYPE`, `${t}: GOATTYPE, typeittestit.com.`]),
};
export function pageMeta(page: PageId, locale: Locale): { title: string; description: string; name: string } {
  const [title, description] = META[page][LOCALES.indexOf(locale)];
  return { title, description, name: title.split(/ \| |｜|: | : |：/)[0] };
}
