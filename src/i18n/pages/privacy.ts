import type { Locale } from "../../lib/i18n";

const MAIL = '<a href="mailto:hello@typeittestit.com" class="link">hello@typeittestit.com</a>';
const ADS = '<a href="https://adssettings.google.com/" target="_blank" rel="noreferrer" class="link">Google Ads Settings</a>';
const ADS_INFO = '<a href="https://www.aboutads.info/choices/" target="_blank" rel="noreferrer" class="link">aboutads.info</a>';
export type Section = { h: string; body: string };

export type PrivacyText = { eyebrow: string; heading: string; lastUpdated: string; sections: Section[] };

export const TEXT: Record<Locale, PrivacyText> = {
  en: { eyebrow: "Legal", heading: "PRIVACY POLICY", lastUpdated: "Last updated: September 4, 2026", sections: [
    { h: "Typing Tests Without an Account", body: "You can take a typing test on GOATTYPE without signing in. Anonymous test results are shown to you during and after the test, but are not saved to an account history, associated with an account, or included on the leaderboard." },
    { h: "Google Sign-In and Account Information", body: "Google Sign-In is optional. If you choose to sign in, Google and our authentication provider, Supabase, process the information needed to authenticate your account, including your email address, profile information, and authentication identifiers." },
    { h: "Progress and Leaderboard Information", body: "A signed-in account is required for account-based progress tracking and leaderboard participation. Leaderboard results may publicly display your chosen username, WPM, accuracy, difficulty, and the date of the result." },
    { h: "Cookies, Local Storage, Analytics, and Advertising", body: `We may use cookies, local storage, and similar technologies to operate the site, maintain sign-in sessions, understand usage, and support advertising. We use Google Analytics and may use Google AdSense. You can manage many cookies through your browser settings and Google's personalized advertising choices through ${ADS}. Learn about third-party choices at ${ADS_INFO}.` },
    { h: "Local Browser Data and Typing Content", body: "Your preferences and personal-best scores may be stored locally in your browser. Custom text pasted into custom typing mode is processed in your browser and is not transmitted to our servers." },
    { h: "How We Use and Share Information", body: "We use account and typing information for authentication, saved progress, leaderboard, analytics, and site operation. We do not sell your personal information or use your Google account for unrelated advertising." },
    { h: "Data Deletion and Your Choices", body: "You may request deletion of your account, username, and progress data by contacting us below. We may need to verify the request comes from the account holder." },
    { h: "Changes to This Policy", body: "We may update this Privacy Policy as GOATTYPE evolves. Any updated version will be published on this page." },
    { h: "Questions", body: `If you have questions about this Privacy Policy or want to request deletion, contact us at ${MAIL}.` },
  ] },
  es: { eyebrow: "Legal", heading: "POLÍTICA DE PRIVACIDAD", lastUpdated: "Última actualización: 4 de septiembre de 2026", sections: [
    { h: "Pruebas sin cuenta", body: "Puedes hacer un test en GOATTYPE sin iniciar sesión. Los resultados anónimos se muestran, pero no se guardan en un historial ni se incluyen en la clasificación." },
    { h: "Inicio de sesión con Google", body: "Iniciar sesión con Google es opcional. Google y Supabase procesan la información necesaria para autenticarte, incluyendo tu correo, perfil e identificadores." },
    { h: "Progreso y clasificación", body: "Se requiere una cuenta con sesión iniciada para el progreso guardado y la clasificación. Esta puede mostrar tu nombre de usuario, WPM, precisión, dificultad y fecha." },
    { h: "Cookies, almacenamiento, analítica y publicidad", body: `Usamos cookies, almacenamiento local, Google Analytics y quizás Google AdSense. Puedes gestionar cookies en tu navegador y la publicidad personalizada en ${ADS}. Ver opciones de terceros en ${ADS_INFO}.` },
    { h: "Datos locales y contenido personalizado", body: "Tus preferencias y mejores puntuaciones pueden guardarse localmente. El texto personalizado se procesa en tu navegador y no se envía a nuestros servidores." },
    { h: "Cómo usamos la información", body: "Usamos tus datos para autenticación, progreso, clasificación y analítica. No vendemos tu información ni usamos tu cuenta de Google para publicidad no relacionada." },
    { h: "Eliminación de datos", body: "Puedes solicitar la eliminación de tu cuenta y progreso contactándonos abajo; podemos verificar que la solicitud viene del titular." },
    { h: "Cambios en esta política", body: "Podemos actualizar esta política; la versión vigente se publica en esta página." },
    { h: "Preguntas", body: `Si tienes preguntas o deseas solicitar la eliminación, contáctanos en ${MAIL}.` },
  ] },
  de: { eyebrow: "Rechtliches", heading: "DATENSCHUTZERKLÄRUNG", lastUpdated: "Zuletzt aktualisiert: 4. September 2026", sections: [
    { h: "Ohne Konto testen", body: "Du kannst auf GOATTYPE ohne Anmeldung tippen; anonyme Ergebnisse werden angezeigt, aber nicht gespeichert oder in die Bestenliste aufgenommen." },
    { h: "Google-Anmeldung, Fortschritt & Bestenliste", body: "Die Google-Anmeldung ist optional und über Supabase abgesichert; ein angemeldetes Konto ist für gespeicherten Fortschritt und die öffentliche Bestenliste erforderlich." },
    { h: "Cookies, Speicher & Werbung", body: `Wir nutzen Cookies, lokalen Speicher, Google Analytics und ggf. Google AdSense; du kannst Einstellungen im Browser und unter ${ADS} verwalten.` },
    { h: "Nutzung, Weitergabe & Löschung", body: "Wir verkaufen deine Daten nicht und teilen nur öffentliche Bestenlisteninformationen; du kannst die Löschung deines Kontos jederzeit beantragen." },
    { h: "Änderungen & Kontakt", body: `Diese Richtlinie kann sich mit der Weiterentwicklung von GOATTYPE ändern; bei Fragen erreichst du uns unter ${MAIL}.` },
  ] },
  fr: { eyebrow: "Mentions légales", heading: "POLITIQUE DE CONFIDENTIALITÉ", lastUpdated: "Dernière mise à jour : 4 septembre 2026", sections: [
    { h: "Tester sans compte", body: "Vous pouvez utiliser GOATTYPE sans vous connecter ; les résultats anonymes sont affichés mais jamais enregistrés ni ajoutés au classement." },
    { h: "Connexion Google, progression et classement", body: "La connexion Google est facultative et sécurisée via Supabase ; un compte connecté est requis pour la progression enregistrée et le classement public." },
    { h: "Cookies, stockage et publicité", body: `Nous utilisons des cookies, le stockage local, Google Analytics et éventuellement Google AdSense ; gérez vos choix via votre navigateur ou les ${ADS}.` },
    { h: "Utilisation, partage et suppression", body: "Nous ne vendons pas vos données et ne partageons publiquement que les informations du classement ; vous pouvez demander la suppression à tout moment." },
    { h: "Modifications et contact", body: `Cette politique peut évoluer avec GOATTYPE ; pour toute question, contactez ${MAIL}.` },
  ] },
  it: { eyebrow: "Legale", heading: "INFORMATIVA SULLA PRIVACY", lastUpdated: "Ultimo aggiornamento: 4 settembre 2026", sections: [
    { h: "Test senza account", body: "Puoi usare GOATTYPE senza accedere; i risultati anonimi vengono mostrati ma non salvati né inclusi in classifica." },
    { h: "Accesso Google, progressi e classifica", body: "L'accesso con Google è facoltativo e gestito tramite Supabase; un account collegato è necessario per i progressi salvati e la classifica pubblica." },
    { h: "Cookie, archiviazione e pubblicità", body: `Utilizziamo cookie, archiviazione locale, Google Analytics ed eventualmente Google AdSense; gestisci le preferenze dal browser o dalle ${ADS}.` },
    { h: "Utilizzo, condivisione e cancellazione", body: "Non vendiamo i tuoi dati e condividiamo pubblicamente solo le informazioni di classifica; puoi richiedere la cancellazione in qualsiasi momento." },
    { h: "Modifiche e contatti", body: `Questa informativa può cambiare con l'evoluzione di GOATTYPE; per domande scrivi a ${MAIL}.` },
  ] },
  pt: { eyebrow: "Legal", heading: "POLÍTICA DE PRIVACIDADE", lastUpdated: "Última atualização: 4 de setembro de 2026", sections: [
    { h: "Testar sem conta", body: "Você pode usar o GOATTYPE sem entrar; os resultados anônimos são exibidos, mas nunca salvos ou incluídos na classificação." },
    { h: "Login Google, progresso e classificação", body: "O login com Google é opcional e processado via Supabase; uma conta conectada é necessária para o progresso salvo e a classificação pública." },
    { h: "Cookies, armazenamento e publicidade", body: `Usamos cookies, armazenamento local, Google Analytics e possivelmente Google AdSense; gerencie suas preferências no navegador ou nas ${ADS}.` },
    { h: "Uso, compartilhamento e exclusão", body: "Não vendemos seus dados e compartilhamos publicamente apenas as informações da classificação; você pode solicitar a exclusão a qualquer momento." },
    { h: "Alterações e contato", body: `Esta política pode mudar conforme o GOATTYPE evolui; em caso de dúvidas, contate ${MAIL}.` },
  ] },
  pl: { eyebrow: "Informacje prawne", heading: "POLITYKA PRYWATNOŚCI", lastUpdated: "Ostatnia aktualizacja: 4 września 2026", sections: [
    { h: "Testowanie bez konta", body: "Możesz korzystać z GOATTYPE bez logowania; anonimowe wyniki są wyświetlane, ale nigdy nie są zapisywane ani ujmowane w rankingu." },
    { h: "Logowanie Google, postępy i ranking", body: "Logowanie Google jest opcjonalne i obsługiwane przez Supabase; zalogowane konto jest potrzebne do zapisanych postępów i publicznego rankingu." },
    { h: "Pliki cookie, pamięć i reklamy", body: `Używamy plików cookie, pamięci lokalnej, Google Analytics i ewentualnie Google AdSense; zarządzaj ustawieniami w przeglądarce lub w ${ADS}.` },
    { h: "Wykorzystanie, udostępnianie i usuwanie", body: "Nie sprzedajemy Twoich danych i publicznie udostępniamy tylko informacje rankingowe; możesz w każdej chwili poprosić o usunięcie konta." },
    { h: "Zmiany i kontakt", body: `Ta polityka może się zmieniać wraz z rozwojem GOATTYPE; w razie pytań napisz na ${MAIL}.` },
  ] },
  tr: { eyebrow: "Yasal", heading: "GİZLİLİK POLİTİKASI", lastUpdated: "Son güncelleme: 4 Eylül 2026", sections: [
    { h: "Hesapsız test etme", body: "GOATTYPE'yi oturum açmadan kullanabilirsin; anonim sonuçlar gösterilir ama asla kaydedilmez veya lider tablosuna eklenmez." },
    { h: "Google girişi, ilerleme ve lider tablosu", body: "Google ile giriş isteğe bağlıdır ve Supabase üzerinden işlenir; kaydedilmiş ilerleme ve lider tablosu için oturum açılmış hesap gerekir." },
    { h: "Çerezler, depolama ve reklamcılık", body: `Siteyi çalıştırmak için çerezler, yerel depolama, Google Analytics ve gerekirse Google AdSense kullanırız; tercihlerini tarayıcından veya ${ADS}'ndan yönetebilirsin.` },
    { h: "Kullanım, paylaşım ve silme", body: "Verilerini satmayız ve herkese açık olarak yalnızca lider tablosu bilgilerini paylaşırız; hesabının silinmesini istediğin zaman talep edebilirsin." },
    { h: "Değişiklikler ve iletişim", body: `Bu politika GOATTYPE geliştikçe değişebilir; sorularınız için ${MAIL} adresine yazın.` },
  ] },
  uk: { eyebrow: "Правова інформація", heading: "ПОЛІТИКА КОНФІДЕНЦІЙНОСТІ", lastUpdated: "Останнє оновлення: 4 вересня 2026 р.", sections: [
    { h: "Тестування без акаунта", body: "Ви можете користуватися тестом без входу; анонімні результати ніколи не зберігаються та не потрапляють до таблиці лідерів." },
    { h: "Вхід Google, прогрес і таблиця лідерів", body: "Вхід через Google необов'язковий і обробляється через Supabase; акаунт із входом потрібен для збереженого прогресу та таблиці лідерів." },
    { h: "Файли cookie, сховище та реклама", body: `Ми використовуємо cookie, локальне сховище, Google Analytics і за потреби Google AdSense; керуйте налаштуваннями в браузері або в ${ADS}.` },
    { h: "Використання і видалення", body: "Ми не продаємо ваші дані і публічно передаємо лише інформацію таблиці лідерів; ви можете будь-коли видалити акаунт." },
    { h: "Зміни та контакти", body: `Ця політика може змінюватися; з питаннями звертайтеся на ${MAIL}.` },
  ] },
  id: { eyebrow: "Legal", heading: "KEBIJAKAN PRIVASI", lastUpdated: "Terakhir diperbarui: 4 September 2026", sections: [
    { h: "Menguji tanpa akun", body: "Kamu bisa menggunakan GOATTYPE tanpa masuk; hasil anonim ditampilkan tetapi tidak pernah disimpan atau dimasukkan ke papan peringkat." },
    { h: "Login Google, progres, dan papan peringkat", body: "Login Google bersifat opsional dan diproses melalui Supabase; akun yang masuk diperlukan untuk progres tersimpan dan papan peringkat publik." },
    { h: "Cookie, penyimpanan, dan iklan", body: `Kami menggunakan cookie, penyimpanan lokal, Google Analytics, dan mungkin Google AdSense; kelola preferensimu di browser atau di ${ADS}.` },
    { h: "Penggunaan, pembagian, dan penghapusan", body: "Kami tidak menjual datamu dan hanya membagikan informasi papan peringkat secara publik; kamu dapat meminta penghapusan akun kapan saja." },
    { h: "Perubahan dan kontak", body: `Kebijakan ini dapat berubah seiring perkembangan GOATTYPE; untuk pertanyaan, hubungi ${MAIL}.` },
  ] },
  zh: { eyebrow: "法律", heading: "隐私政策", lastUpdated: "最后更新：2026年9月4日", sections: [
    { h: "无需账户测试", body: "你可以在GOATTYPE上无需登录进行测试；匿名结果会显示给你，但绝不会被保存或列入排行榜。" },
    { h: "谷歌登录、进度与排行榜", body: "谷歌登录是可选的，并通过Supabase处理；已登录的账户是使用已保存进度和公开排行榜所必需的。" },
    { h: "Cookie、存储与广告", body: `我们使用Cookie、本地存储、谷歌分析，可能还使用谷歌广告联盟；你可以在浏览器中或在${ADS}中管理偏好。` },
    { h: "使用、共享与删除", body: "我们不会出售你的数据，公开共享的仅限排行榜信息；你可以随时申请删除账户。" },
    { h: "变更与联系方式", body: `本政策可能会随GOATTYPE的发展而变更；如有疑问，请联系${MAIL}。` },
  ] },
  ja: { eyebrow: "法的情報", heading: "プライバシーポリシー", lastUpdated: "最終更新日：2026年9月4日", sections: [
    { h: "アカウントなしでのテスト", body: "サインインせずにGOATTYPEを利用できます。匿名の結果は表示されますが、保存されたりリーダーボードに追加されることはありません。" },
    { h: "Googleサインイン、進捗、リーダーボード", body: "Googleサインインは任意で、Supabaseを通して処理されます。保存された進捗と公開リーダーボードにはサインインしたアカウントが必要です。" },
    { h: "クリッキー、ストレージ、広告", body: `サイト運営のためクリッキー、ローカルストレージ、Google Analytics、場合によりGoogle AdSenseを使用します。ブラウザ設定または${ADS}で管理できます。` },
    { h: "利用、共有、削除", body: "データを販売することはなく、公開共有するのはリーダーボード情報のみです。いつでもアカウントの削除をリキックノトできます。" },
    { h: "変更とお問い合わせ", body: `本ポリシーは変更されることがあります。ご質問は${MAIL}まで。` },
  ] },
  ko: { eyebrow: "법적 안내", heading: "개인정밴쭐리무컴", lastUpdated: "최종 업데이트: 2026년 9월 4일", sections: [
    { h: "계정 없이 테스하기", body: "로그인 없이 GOATTYPE를 이용할 수 있습니다. 익벅 결과는 표시되지만 저장되거나 리더보드에 포함되지 않습니다." },
    { h: "Google 로깅인, 진행 상황, 리더보드", body: "Google 로깅인은 선택 사항이지만 Supabase를 통해 훌리동됩니다. 저장된 진행 상황과 개인 리더보드에는 로깅인된 계정이 필요합니다." },
    { h: "쿠매, 저장소, 굍색", body: `사이트 운영을 위해 쿠매, 로칼 저장소, Google Analytics, 필요시 Google AdSense를 사용합니다. 보로자 설정이나 ${ADS}에서 관리할 수 있습니다.` },
    { h: "사용, 공유, 삭제", body: "개인정밴를 폐매하지 않으며 개인정밴 공개된 것은 리더보드 정밴뿐입니다. 언제단읜지 계정 및 데이타 삭제를 요정할 수 있습니다." },
    { h: "변경 및 문의", body: `GOATTYPE의 발전에 따라 이 정책이 변경될 수 있습니다. 문의사항은 ${MAIL}으로 연막해 주세요.` },
  ] },
};
