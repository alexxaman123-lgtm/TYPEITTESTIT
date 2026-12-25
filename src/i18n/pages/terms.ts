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
  uk: { eyebrow: "Правова інформація", heading: "УМОВИ ВИКОРИСТАНИЙ", lastUpdated: "Останнє оновлення: 31 серпня 2026 р.", sections: [
    { h: "Використання сервісу та акаунти", body: "GOATTYPE — безкоштовний інструмент для тренування та вимірювання швидкості друку; вхід через Google необов'язковий, але потрібний для збереженого прогресу і таблиці лідерів." },
    { h: "таблиця лідерів і результати", body: "Беручи участь у таблиці лідерів, ваше ім'я користувача, WPM, точність, складність і дата можуть відображатися публічно." },
    { h: "Контент і доступність", body: "Тексти для тренувань надаються з метою практики; користуйтеся сервісом відповідально." },
    { h: "Зміни та контакти", body: `Ці умови можуть змінюватися; питання: ${MAIL}.` },
  ] },
  id: { eyebrow: "Legal", heading: "KETENTUAN PENGGUNAAN", lastUpdated: "Terakhir diperbarui: 31 Agustus 2026", sections: [
    { h: "Penggunaan layanan dan akun", body: "GOATTYPE adalah alat gratis untuk berlatih dan mengukur kecepatan mengetik; login Google bersifat opsional tetapi diperlukan untuk progres tersimpan dan papan peringkat. Kamu bertanggung jawab atas nama pengguna yang dipilih." },
    { h: "Papan peringkat dan hasil", body: "Saat berpartisipasi di papan peringkat, nama pengguna, WPM, akurasi, kesulitan, dan tanggal dapat ditampilkan secara publik; hasil yang dimanipulasi dapat dihapus. Hasil disediakan hanya untuk keperluan pribadi dan informasi." },
    { h: "Konten dan ketersediaan", body: "Teks latihan disediakan untuk tujuan latihan; gunakan layanan secara bertanggung jawab. Kami berupaya menjaga GOATTYPE tetap tersedia, tanpa menjamin operasi tanpa gangguan." },
    { h: "Perubahan dan kontak", body: `Ketentuan ini dapat berubah; penggunaan berkelanjutan setelah pembaruan berarti persetujuan. Pertanyaan? ${MAIL}.` },
  ] },
  zh: { eyebrow: "法律", heading: "使用条款", lastUpdated: "最后更新：2026年8月31日", sections: [
    { h: "服务使用与账户", body: "GOATTYPE是一款免费的练习和测量打字速度的工具；谷歌登录是可选的，但已保存进度和排行榜功能需要登录。你需对所选用户名负责。" },
    { h: "排行榜与结果", body: "参与排行榜时，你的用户名、WPM、准确率、难度和日期可能会公开显示；篡改或不公平的结果可能被移除。结果仅供个人和参考用途。" },
    { h: "内容与可用性", body: "练习文本仅用于练习目的；请负责任地使用本服务。我们努力保持GOATTYPE的可用性，但不保证不间断或无错误运行。" },
    { h: "变更与联系方式", body: `本条款可能会变更；更新后继续使用即表示接受新条款。如有疑问，请联系${MAIL}。` },
  ] },
  ja: { eyebrow: "法的情報", heading: "利用規約", lastUpdated: "最終更新日：2026年8月31日", sections: [
    { h: "サービスの利用とアカウント", body: "GOATTYPEはタイピング速度を練習し測定するための無料ツールです。Googleグインは任意ですが、保存された進捗とリーダーボードには必要です。選択したユーザー名についてはご自身の責任となります。" },
    { h: "リーダーボードと結果", body: "リーダーボードに参加する場合、ユーザー名、WPM、正確率、難易度、日付が公開表示される場合があります。改ざんや不正な結果は削除される場合があります。" },
    { h: "コンテンツと可用性", body: "練習用テキストは練習目的で提供されます。サービスは責任をもってご利用ください。可用性の維持に努めますが、中断のない運用は保証されません。" },
    { h: "変更とお問い合わせ", body: `本利用規約は変更される場合があります。更新後も利用を継続する場合、変更に同意したとみなされます。ご質問は${MAIL}まで。` },
  ] },
  ko: { eyebrow: "법적 안내", heading: "이용약관", lastUpdated: "최종 업데이트: 2026년 8월 31일", sections: [
    { h: "서뱄스 이용 및 계정", body: "GOATTYPE는 타이핑 속도를 연습하고 주 측하기 위한 무로 도기입니다. Google 로깅은 선택 사항이지만 저장된 진행 상황과 리더보드에는 필요합니다. 선택한 사용자 이맄에 대한 책임은 본인에게 있습니다." },
    { h: "리더보드 및 결과", body: "리더보드에 참여할 경우 사용자 이맄, WPM, 정확도, 난이도, 날짜가 개니적으로 표시돼 수 있습니다. 조작되거나 번곱한 결과는 삭제될 수 있습니다. 결과는 개인적, 정밴 제원 및 무적럈 습니다." },
    { h: "컨텐츠 및 가용성", body: "연습용 테스트는 연습 목적으로 제개될 재리. 서뱄스를 첤임감 있게 사용해 주세요. GOATTYPE의 가용성을 유지하려 닸려잌 중닸지만, 중단 없는 운영을 보장하지는 않습니다." },
    { h: "벀경 및 문의", body: `본 이용약관은 변경될 수 있습니다. 업데이트 후에도 이용을 지속하실 경우 변경된 약관에 동의하는 것으로 간주됩니다. 문의: ${MAIL}.` },
  ] },
};
