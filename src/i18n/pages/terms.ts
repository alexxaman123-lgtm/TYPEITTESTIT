import type { Locale } from "../../lib/i18n";

const MAIL = '<a href="mailto:hello@typeittestit.com" class="link">hello@typeittestit.com</a>';
export type Section = { h: string; body: string };

export type TermsText = { eyebrow: string; heading: string; lastUpdated: string; sections: Section[] };

export const TEXT: Record<Locale, TermsText> = {
  en: { eyebrow: "Legal", heading: "TERMS OF USE", lastUpdated: "Last updated: August 31, 2026", sections: [
    { h: "Use of the Service", body: "GOATTYPE is provided as a free tool for practicing and measuring typing speed. You may use the basic typing test without creating an account. Google Sign-In is optional, but is required for account-based saved progress and leaderboard participation." },
    { h: "Accounts and Usernames", body: "You are responsible for the username you choose and for activity carried out through your account. Usernames must be valid, respectful, and unique without regard to capitalization. Do not use usernames that are offensive, abusive, misleading, impersonate another person or organization, or otherwise violate these Terms. We may reject, change, or remove usernames that do not meet these rules." },
    { h: "Leaderboard and Fair Play", body: "If you participate in a leaderboard, your username, WPM, accuracy, difficulty, and result date may be displayed publicly. You must not submit manipulated, automated, fraudulent, or otherwise unfair results, or attempt to interfere with the service. We may remove results, restrict leaderboard access, or suspend accounts to protect fair play and the community." },
    { h: "Typing Results", body: "Results are generated from your own input. WPM, accuracy, errors, and other results are provided for personal and informational use and are not guaranteed to be accurate for any specific professional, academic, or employment purpose. Results from a test taken without signing in are not added to an account history or leaderboard." },
    { h: "Content and Acceptable Use", body: "The typing passages available on GOATTYPE are provided for practice purposes. Please use the service responsibly and do not attempt to interfere with, disrupt, or abuse the website." },
    { h: "Availability", body: "We aim to keep GOATTYPE available and useful, but the service is provided without a warranty that it will always be uninterrupted, error-free, or available in every circumstance." },
    { h: "Changes to These Terms", body: "These Terms of Use may be updated as the service changes. Continued use of GOATTYPE after an update means you accept the revised terms." },
    { h: "Contact", body: `If you have questions about these Terms of Use, please contact us at ${MAIL}.` },
  ] },
  es: { eyebrow: "Legal", heading: "TÉRMINOS DE USO", lastUpdated: "Última actualización: 31 de agosto de 2026", sections: [
    { h: "Uso del servicio", body: "GOATTYPE se ofrece como herramienta gratuita para practicar y medir la velocidad de escritura. Puedes usar el test básico sin crear una cuenta. Iniciar sesión con Google es opcional, pero se requiere para el progreso guardado y la participación en la clasificación." },
    { h: "Cuentas y nombres de usuario", body: "Eres responsable del nombre de usuario que elijas y de la actividad realizada a través de tu cuenta. Los nombres de usuario deben ser válidos, respetuosos y únicos sin distinción de mayúsculas. No uses nombres ofensivos, abusivos, engañosos o que suplanten a otra persona u organización. Podemos rechazar, cambiar o eliminar nombres que no cumplan estas reglas." },
    { h: "Clasificación y juego limpio", body: "Si participas en una clasificación, tu nombre de usuario, WPM, precisión, dificultad y fecha pueden mostrarse públicamente. No debes enviar resultados manipulados, automatizados, fraudulentos o injustos. Podemos eliminar resultados, restringir el acceso o suspender cuentas para proteger el juego limpio." },
    { h: "Resultados de mecanografía", body: "Los resultados se generan a partir de tu propia entrada. WPM, precisión, errores y demás resultados se ofrecen para uso personal e informativo, sin garantía de exactitud para fines profesionales o académicos. Los resultados sin iniciar sesión no se añaden a un historial ni a la clasificación." },
    { h: "Contenido y uso aceptable", body: "Los textos disponibles en GOATTYPE se ofrecen con fines de práctica. Utiliza el servicio de forma responsable y no intentes interferir con el sitio ni abusar de él." },
    { h: "Disponibilidad", body: "Buscamos mantener GOATTYPE disponible y útil, pero el servicio se ofrece sin garantía de que sea siempre ininterrumpido o esté libre de errores." },
    { h: "Cambios en estos Términos", body: "Estos Términos de Uso pueden actualizarse a medida que el servicio cambia. El uso continuado tras una actualización implica la aceptación de los términos revisados." },
    { h: "Contacto", body: `Si tienes preguntas sobre estos Términos de Uso, contáctanos en ${MAIL}.` },
  ] },
  de: { eyebrow: "Rechtliches", heading: "NUTZUNGSBEDINGUNGEN", lastUpdated: "Zuletzt aktualisiert: 31. August 2026", sections: [
    { h: "Nutzung des Dienstes & Konten", body: "GOATTYPE ist ein kostenloses Tool zum Üben und Messen der Schreibgeschwindigkeit; die Google-Anmeldung ist optional, aber für gespeicherten Fortschritt und die Bestenliste erforderlich. Du bist für deinen gewählten Benutzernamen verantwortlich; unangemessene Namen können entfernt werden." },
    { h: "Bestenliste & Ergebnisse", body: "Bei Teilnahme an der Bestenliste können Benutzername, WPM, Genauigkeit, Schwierigkeit und Datum öffentlich angezeigt werden; manipulierte oder unfaire Ergebnisse können entfernt werden. Ergebnisse dienen nur persönlichen und informativen Zwecken." },
    { h: "Inhalte & Verfügbarkeit", body: "Die Übungstexte dienen ausschließlich Übungszwecken; nutze den Dienst verantwortungsvoll. Wir bemühen uns, GOATTYPE verfügbar zu halten, garantieren jedoch keinen unterbrechungsfreien Betrieb." },
    { h: "Änderungen & Kontakt", body: `Diese Nutzungsbedingungen können sich ändern; die fortgesetzte Nutzung nach einer Aktualisierung gilt als Zustimmung. Fragen? ${MAIL}.` },
  ] },
  fr: { eyebrow: "Mentions légales", heading: "CONDITIONS D'UTILISATION", lastUpdated: "Dernière mise à jour : 31 août 2026", sections: [
    { h: "Utilisation du service et comptes", body: "GOATTYPE est un outil gratuit pour pratiquer et mesurer la vitesse de frappe ; la connexion Google est facultative mais requise pour la progression enregistrée et le classement. Vous êtes responsable du nom d'utilisateur choisi ; les noms inappropriés peuvent être supprimés." },
    { h: "Classement et résultats", body: "En cas de participation au classement, votre nom d'utilisateur, WPM, précision, difficulté et date peuvent être affichés publiquement ; les résultats manipulés ou déloyaux peuvent être supprimés. Les résultats sont fournis à titre personnel et informatif uniquement." },
    { h: "Contenu et disponibilité", body: "Les textes de pratique sont fournis à des fins d'entraînement ; utilisez le service de manière responsable. Nous visons à garder GOATTYPE disponible, sans garantir un fonctionnement ininterrompu." },
    { h: "Modifications et contact", body: `Ces conditions peuvent évoluer ; l'utilisation continue après une mise à jour vaut acceptation. Questions ? ${MAIL}.` },
  ] },
  it: { eyebrow: "Legale", heading: "TERMINI DI UTILIZZO", lastUpdated: "Ultimo aggiornamento: 31 agosto 2026", sections: [
    { h: "Uso del servizio e account", body: "GOATTYPE è uno strumento gratuito per esercitarsi e misurare la velocità di digitazione; l'accesso Google è facoltativo ma necessario per i progressi salvati e la classifica. Sei responsabile del nome utente scelto; i nomi inappropriati possono essere rimossi." },
    { h: "Classifica e risultati", body: "Partecipando alla classifica, nome utente, WPM, precisione, difficoltà e data possono essere mostrati pubblicamente; risultati manipolati o sleali possono essere rimossi. I risultati sono forniti solo a scopo personale e informativo." },
    { h: "Contenuti e disponibilità", body: "I testi di pratica sono forniti a scopo di allenamento; usa il servizio in modo responsabile. Cerchiamo di mantenere GOATTYPE disponibile, senza garantire un funzionamento ininterrotto." },
    { h: "Modifiche e contatti", body: `Questi Termini possono cambiare; l'uso continuato dopo un aggiornamento equivale ad accettazione. Domande? ${MAIL}.` },
  ] },
  pt: { eyebrow: "Legal", heading: "TERMOS DE USO", lastUpdated: "Última atualização: 31 de agosto de 2026", sections: [
    { h: "Uso do serviço e contas", body: "O GOATTYPE é uma ferramenta gratuita para praticar e medir a velocidade de digitação; o login com Google é opcional, mas necessário para o progresso salvo e a classificação. Você é responsável pelo nome de usuário escolhido; nomes inadequados podem ser removidos." },
    { h: "Classificação e resultados", body: "Ao participar da classificação, seu nome de usuário, WPM, precisão, dificuldade e data podem ser exibidos publicamente; resultados manipulados ou injustos podem ser removidos. Os resultados são fornecidos apenas para uso pessoal e informativo." },
    { h: "Conteúdo e disponibilidade", body: "Os textos de prática são fornecidos para fins de treino; use o serviço de forma responsável. Buscamos manter o GOATTYPE disponível, sem garantir funcionamento ininterrupto." },
    { h: "Alterações e contato", body: `Estes Termos podem mudar; o uso continuado após uma atualização representa aceitação. Dúvidas? ${MAIL}.` },
  ] },
  pl: { eyebrow: "Informacje prawne", heading: "WARUNKI KORZYSTANIA", lastUpdated: "Ostatnia aktualizacja: 31 sierpnia 2026", sections: [
    { h: "Korzystanie z usługi i konta", body: "GOATTYPE to bezpłatne narzędzie do ćwiczenia i mierzenia szybkości pisania; logowanie Google jest opcjonalne, ale wymagane do zapisanych postępów i rankingu. Odpowiadasz za wybraną nazwę użytkownika; niewłaściwe nazwy mogą zostać usunięte." },
    { h: "Ranking i wyniki", body: "Uczestnicząc w rankingu, nazwa użytkownika, WPM, dokładność, poziom trudności i data mogą być publicznie widoczne; zmanipulowane lub nieuczciwe wyniki mogą zostać usunięte. Wyniki służą jedynie celom osobistym i informacyjnym." },
    { h: "Treści i dostępność", body: "Teksty do ćwiczeń służą celom treningowym; korzystaj z usługi odpowiedzialnie. Staramy się zapewniać dostępność GOATTYPE, nie garantując nieprzerwanego działania." },
    { h: "Zmiany i kontakt", body: `Niniejsze Warunki mogą się zmieniać; dalsze korzystanie po aktualizacji oznacza akceptację. Pytania? ${MAIL}.` },
  ] },
  tr: { eyebrow: "Yasal", heading: "KULLANIM ŞARTLARI", lastUpdated: "Son güncelleme: 31 Ağustos 2026", sections: [
    { h: "Hizmet kullanımı ve hesaplar", body: "GOATTYPE, yazma hızını pratik yapmak ve ölçmek için ücretsiz bir araçtır; Google girişi isteğe bağlıdır ancak kaydedilmiş ilerleme ve lider tablosu için gereklidir. Seçtiğin kullanıcı adından sorumlusun; uygunsuz adlar kaldırılabilir." },
    { h: "Lider tablosu ve sonuçlar", body: "Lider tablosuna katılırken kullanıcı adın, WPM, doğruluk, zorluk ve tarih herkese açık gösterilebilir; manipüle edilmiş veya haksız sonuçlar kaldırılabilir. Sonuçlar yalnızca kişisel ve bilgilendirme amaçlıdır." },
    { h: "İçerik ve kullanılabilirlik", body: "Alıştırma metinleri pratik amaçlıdır; hizmeti sorumlu şekilde kullan. GOATTYPE'yi kullanılabilir tutmaya çalışırız, ancak kesintisiz çalışmayı garanti etmeyiz." },
    { h: "Değişiklikler ve iletişim", body: `Bu Şartlar değişebilir; güncellemeden sonra kullanmaya devam etmek kabul anlamına gelir. Sorular için: ${MAIL}.` },
  ] },
  uk: { eyebrow: "Правова інформація", heading: "УМОВИ ВИКОРИСТАННЯ", lastUpdated: "Останнє оновлення: 25 грудня 2026 р.", sections: [
    { h: "Користування сайтом", body: `GOATTYPE безкоштовно допомагає тренувати й вимірювати швидкість друку. Для тесту обліковий запис не потрібен. Вхід через Google необов'язковий, але потрібен, щоб зберігати історію та потрапити до рейтингу.` },
    { h: "Обліковий запис та ім'я користувача", body: `Ви відповідаєте за вибране ім'я користувача та за те, що відбувається у вашому обліковому записі. Ім'я не повинно ображати, вводити в оману чи видавати вас за іншу людину або організацію. Невідповідні імена ми можемо змінити або видалити.` },
    { h: "Рейтинг і чесна гра", body: `Якщо ви берете участь у рейтингу, ваше ім'я користувача, швидкість, точність, складність, тривалість і дата видимі всім. Не надсилайте підроблених чи автоматично створених результатів. Такі результати ми видаляємо, а за потреби блокуємо обліковий запис.` },
    { h: "Результати", body: `Результати призначені для вас особисто. Ми рахуємо ретельно, але не можемо гарантувати, що результат підійде для роботи, навчання чи іспиту.` },
    { h: "Доступність", body: `Ми намагаємося, щоб сайт працював завжди, але не можемо обіцяти, що він буде доступний без перерв і без помилок. Не заважайте його роботі.` },
    { h: "Зміни та контакт", body: `Якщо умови зміняться, зміниться й дата вгорі. Користуючись сайтом далі, ви погоджуєтеся з новою версією. Запитання: ${MAIL}.` },
  ] },
  id: { eyebrow: "Legal", heading: "KETENTUAN PENGGUNAAN", lastUpdated: "Terakhir diperbarui: 31 Agustus 2026", sections: [
    { h: "Penggunaan layanan dan akun", body: "GOATTYPE adalah alat gratis untuk berlatih dan mengukur kecepatan mengetik; login Google bersifat opsional tetapi diperlukan untuk progres tersimpan dan papan peringkat. Kamu bertanggung jawab atas nama pengguna yang dipilih." },
    { h: "Papan peringkat dan hasil", body: "Saat berpartisipasi di papan peringkat, nama pengguna, WPM, akurasi, kesulitan, dan tanggal dapat ditampilkan secara publik; hasil yang dimanipulasi dapat dihapus. Hasil disediakan hanya untuk keperluan pribadi dan informasi." },
    { h: "Konten dan ketersediaan", body: "Teks latihan disediakan untuk tujuan latihan; gunakan layanan secara bertanggung jawab. Kami berupaya menjaga GOATTYPE tetap tersedia, tanpa menjamin operasi tanpa gangguan." },
    { h: "Perubahan dan kontak", body: `Ketentuan ini dapat berubah; penggunaan berkelanjutan setelah pembaruan berarti persetujuan. Pertanyaan? ${MAIL}.` },
  ] },
  zh: { eyebrow: "法律", heading: "使用条款", lastUpdated: "最后更新：2026年12月25日", sections: [
    { h: "使用本网站", body: `GOATTYPE 是免费的打字练习和测速工具。做测试不需要账号。使用 Google 登录是可选的，但保存历史记录和参加排行榜需要登录。` },
    { h: "账号与用户名", body: `你对自己选择的用户名以及账号中的行为负责。用户名不得带有侮辱性或误导性，也不得冒充他人或组织。不合适的用户名可能会被我们修改或删除。` },
    { h: "排行榜与公平竞争", body: `参加排行榜时，你的用户名、速度、准确率、难度、时长和日期对所有人可见。请不要提交伪造或由程序生成的成绩。我们会删除这类成绩，必要时停用账号。` },
    { h: "测试成绩", body: `成绩仅供个人参考。我们会认真计算，但不保证它适用于求职、学业或考试。` },
    { h: "可用性", body: `我们努力让网站保持可用，但不能保证始终不中断、没有错误。请不要干扰网站的运行。` },
    { h: "变更与联系", body: `条款如有变更，上方的日期也会更新。继续使用即表示接受新的版本。如有疑问，请联系 ${MAIL}。` },
  ] },
  ja: { eyebrow: "規約", heading: "利用規約", lastUpdated: "最終更新日：2026年12月25日", sections: [
    { h: "サービスの利用", body: `GOATTYPEは、タイピングの練習と測定ができる無料のサービスです。テストは登録なしで利用できます。Googleアカウントでのログインは任意ですが、履歴の保存とランキングへの参加には必要です。` },
    { h: "アカウントとユーザー名", body: `ユーザー名と、ご自身のアカウントで行われたことについては、ご本人が責任を負います。他人を傷つける名前、誤解を招く名前、他の人や団体になりすます名前は使えません。ふさわしくない名前は、変更または削除することがあります。` },
    { h: "ランキングと公正な利用", body: `ランキングに参加すると、ユーザー名、速さ、正確率、難易度、時間、日付がだれでも見られるようになります。改ざんした結果や、自動入力による結果は送らないでください。見つけた場合は結果を削除し、必要に応じてアカウントを停止します。` },
    { h: "結果について", body: `結果は、ご自身の参考のためのものです。正確に計算するよう努めていますが、就職、学業、検定などの目的に適していることを保証するものではありません。` },
    { h: "提供について", body: `いつでも使えるように努めていますが、中断や不具合がまったくないことは保証できません。サイトの運営を妨げる行為はしないでください。` },
    { h: "変更とお問い合わせ", body: `規約を変更したときは、上の日付も更新します。変更後も利用を続けた場合は、新しい規約に同意したものとみなします。ご質問は ${MAIL} までお寄せください。` },
  ] },
  ko: { eyebrow: "이용약관", heading: "이용약관", lastUpdated: "최종 업데이트: 2026년 12월 25일", sections: [
    { h: "서비스 이용", body: `GOATTYPE은 타자를 연습하고 속도를 측정하는 무료 서비스입니다. 테스트는 가입 없이 이용할 수 있습니다. 구글 계정 로그인은 선택 사항이지만, 기록을 저장하거나 순위표에 참여하려면 필요합니다.` },
    { h: "계정과 사용자 이름", body: `직접 정한 사용자 이름과 계정에서 이루어지는 활동에 대한 책임은 본인에게 있습니다. 다른 사람을 불쾌하게 하거나 오해하게 하는 이름, 다른 사람이나 단체를 사칭하는 이름은 쓸 수 없습니다. 부적절한 이름은 바꾸거나 삭제할 수 있습니다.` },
    { h: "순위표와 공정한 이용", body: `순위표에 참여하면 사용자 이름, 속도, 정확도, 난이도, 시간, 날짜를 누구나 볼 수 있습니다. 조작한 결과나 프로그램으로 만든 결과를 보내지 마세요. 그런 결과는 삭제하며, 필요하면 계정을 정지할 수 있습니다.` },
    { h: "테스트 결과", body: `결과는 개인적인 참고용입니다. 정확하게 계산하려고 노력하지만 취업, 학업, 시험에 적합하다고 보장하지는 않습니다.` },
    { h: "서비스 제공", body: `사이트가 항상 열려 있도록 노력하지만, 중단이나 오류가 전혀 없다고 보장할 수는 없습니다. 사이트 운영을 방해하지 말아 주세요.` },
    { h: "변경 및 문의", body: `약관이 바뀌면 위의 날짜도 바뀝니다. 이후에도 계속 이용하면 새 약관에 동의한 것으로 봅니다. 궁금한 점은 ${MAIL}으로 보내 주세요.` },
  ] },
};
