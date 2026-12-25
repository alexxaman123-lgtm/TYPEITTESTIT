import { LOCALE_META, type Locale } from "../../lib/i18n";

const link = (href: string, text: string) => `<a href="${href}" target="_blank" rel="noreferrer" class="link">${text}</a>`;
const MAIL = '<a href="mailto:hello@typeittestit.com" class="link">hello@typeittestit.com</a>';
const ADS = link("https://adssettings.google.com/", "Google Ads Settings"), CHOICES = link("https://www.aboutads.info/choices/", "aboutads.info"), PARTNERS = "https://policies.google.com/technologies/partner-sites";
export type Section = { h: string; body: string };
export type PrivacyText = { lastUpdated: string; sections: Section[] };

/** Day of the last change to the text below. */
export const PRIVACY_DATE = "2026-12-25";
const UPDATED: Record<Locale, string> = { en: "Last updated: ", es: "Última actualización: ", de: "Zuletzt aktualisiert: ", fr: "Dernière mise à jour : ", it: "Ultimo aggiornamento: ", pt: "Última atualização: ", pl: "Ostatnia aktualizacja: ", tr: "Son güncelleme: ", uk: "Останнє оновлення: ", id: "Terakhir diperbarui: ", zh: "最后更新：", ja: "最終更新日：", ko: "최종 업데이트: " };

/**
 * The same eight points in every language, in this order: in short, without an account, with an
 * account, statistics, advertising (with the wording Google asks for), what we don't do, rights, contact.
 */
const SECTIONS: Record<Locale, Array<[string, string]>> = {
  en: [
    ["In short", "You can use GOATTYPE without an account. What you type stays in your browser. If you log in, we store your results so that you can see them again. The site is paid for by advertising."],
    ["Without an account", "Your settings, your best results, your recent runs and your progress in the typing course are kept in your browser's local storage, on your own device. We can't see them, and they are gone when you clear your browser data. The text you type, including any text you paste, is never sent to us."],
    ["With an account", "Logging in is optional and works with your Google account. Google and our database provider Supabase then process your email address, your name, your profile picture and an ID. We store your username and your results: speed, accuracy, length, difficulty and date. Everyone can see your username and these results on the leaderboard, but never your email address or your real name. If you are under 13, please use the site without an account."],
    ["Visitor statistics", "We use Google Analytics to see which pages are visited and on which kinds of devices. Google sets cookies for this. If you visit from the European Economic Area, the United Kingdom or Switzerland, these cookies stay off unless you agree to them."],
    ["Advertising", `We work with Google AdSense. Third-party vendors, including Google, use cookies to show ads based on your earlier visits to this website or other websites. Google's advertising cookies enable Google and its partners to show you ads based on your visits to this site and other sites on the internet. You can switch off personalized advertising in the ${ADS}. For many other vendors you can do so at ${CHOICES}. ${link(PARTNERS, "How Google uses information from sites that use its services")}.`],
    ["What we don't do", "We don't sell your data. We don't send newsletters. We don't use your Google account for advertising."],
    ["Your rights", `You can ask us what we have stored about you, have it corrected, or have your account deleted with everything in it. Write to ${MAIL}. We may ask you to show that the account is yours. In the EU and the UK you can also complain to your data protection authority.`],
    ["Changes and contact", `If this page changes, so does the date at the top. Questions about it? ${MAIL}`],
  ],
  es: [
    ["En pocas palabras", "Puedes usar GOATTYPE sin cuenta. Lo que escribes se queda en tu navegador. Si inicias sesión, guardamos tus resultados para que puedas volver a verlos. El sitio se financia con publicidad."],
    ["Sin cuenta", "Tus ajustes, tus récords, tus últimos tests y tu progreso en el curso se guardan en el almacenamiento local del navegador, en tu propio dispositivo. Nosotros no podemos verlos, y desaparecen si borras los datos del navegador. El texto que escribes, también el que pegas, nunca se nos envía."],
    ["Con cuenta", "Iniciar sesión es opcional y se hace con tu cuenta de Google. En ese caso, Google y nuestro proveedor de base de datos, Supabase, tratan tu correo electrónico, tu nombre, tu foto de perfil y un identificador. Guardamos tu nombre de usuario y tus resultados: velocidad, precisión, duración, dificultad y fecha. En la clasificación todos pueden ver tu nombre de usuario y esos resultados, pero nunca tu correo ni tu nombre real. Si tienes menos de 13 años, usa el sitio sin cuenta."],
    ["Estadísticas de visitas", "Usamos Google Analytics para saber qué páginas se visitan y con qué tipo de dispositivos. Para ello, Google utiliza cookies. Si nos visitas desde el Espacio Económico Europeo, el Reino Unido o Suiza, esas cookies permanecen desactivadas salvo que las aceptes."],
    ["Publicidad", `Trabajamos con Google AdSense. Proveedores externos, incluido Google, utilizan cookies para mostrar anuncios basados en tus visitas anteriores a este u otros sitios web. Las cookies de publicidad de Google permiten a Google y a sus socios mostrarte anuncios según tus visitas a este sitio y a otros sitios de internet. Puedes desactivar la publicidad personalizada en ${ADS}. Para muchos otros proveedores puedes hacerlo en ${CHOICES}. ${link(PARTNERS, "Cómo usa Google la información de los sitios que utilizan sus servicios")}.`],
    ["Lo que no hacemos", "No vendemos tus datos. No enviamos boletines. No usamos tu cuenta de Google para publicidad."],
    ["Tus derechos", `Puedes preguntarnos qué datos tuyos guardamos, pedir que los corrijamos o que eliminemos tu cuenta con todo su contenido. Escribe a ${MAIL}. Es posible que te pidamos demostrar que la cuenta es tuya. En la UE y el Reino Unido también puedes reclamar ante tu autoridad de protección de datos.`],
    ["Cambios y contacto", `Si esta página cambia, también cambia la fecha de arriba. ¿Preguntas? ${MAIL}`],
  ],
  de: [
    ["Kurz gesagt", "Du kannst GOATTYPE ohne Konto benutzen. Was du tippst, bleibt in deinem Browser. Wenn du dich anmeldest, speichern wir deine Ergebnisse, damit du sie wiedersehen kannst. Die Seite finanziert sich durch Werbung."],
    ["Ohne Konto", "Deine Einstellungen, deine Bestleistungen, deine letzten Tests und dein Fortschritt im Tippkurs liegen im lokalen Speicher deines Browsers, also auf deinem eigenen Gerät. Wir können sie nicht sehen, und sie sind weg, wenn du deine Browserdaten löschst. Der Text, den du tippst oder einfügst, wird nie an uns geschickt."],
    ["Mit Konto", "Die Anmeldung ist freiwillig und läuft über dein Google-Konto. Google und unser Datenbankanbieter Supabase verarbeiten dann deine E-Mail-Adresse, deinen Namen, dein Profilbild und eine Kennung. Wir speichern deinen Benutzernamen und deine Ergebnisse: Tempo, Genauigkeit, Dauer, Schwierigkeit und Datum. In der Rangliste können alle deinen Benutzernamen und diese Ergebnisse sehen, aber nie deine E-Mail-Adresse oder deinen echten Namen. Wenn du unter 13 bist, benutze die Seite bitte ohne Konto."],
    ["Besucherstatistik", "Mit Google Analytics sehen wir, welche Seiten besucht werden und mit welcher Art von Gerät. Google setzt dafür Cookies. Kommst du aus dem Europäischen Wirtschaftsraum, dem Vereinigten Königreich oder der Schweiz, bleiben diese Cookies aus, solange du ihnen nicht zustimmst."],
    ["Werbung", `Wir arbeiten mit Google AdSense. Drittanbieter, darunter Google, verwenden Cookies, um Anzeigen auf Grundlage deiner früheren Besuche auf dieser oder anderen Websites zu zeigen. Mit den Werbe-Cookies können Google und seine Partner dir Anzeigen zeigen, die auf deinen Besuchen auf dieser und anderen Websites beruhen. Personalisierte Werbung kannst du in den ${ADS} abschalten. Für viele andere Anbieter geht das unter ${CHOICES}. ${link(PARTNERS, "Wie Google Daten von Websites verwendet, die seine Dienste nutzen")}.`],
    ["Was wir nicht tun", "Wir verkaufen deine Daten nicht. Wir verschicken keine Newsletter. Wir nutzen dein Google-Konto nicht für Werbung."],
    ["Deine Rechte", `Du kannst uns fragen, was wir über dich gespeichert haben, es berichtigen lassen oder dein Konto mit allem darin löschen lassen. Schreib an ${MAIL}. Vielleicht bitten wir dich um einen Nachweis, dass das Konto dir gehört. In der EU und im Vereinigten Königreich kannst du dich außerdem bei deiner Datenschutzbehörde beschweren.`],
    ["Änderungen und Kontakt", `Wenn sich diese Seite ändert, ändert sich auch das Datum oben. Fragen dazu? ${MAIL}`],
  ],
  fr: [
    ["En bref", "Vous pouvez utiliser GOATTYPE sans compte. Ce que vous tapez reste dans votre navigateur. Si vous vous connectez, nous enregistrons vos résultats pour que vous puissiez les revoir. Le site est financé par la publicité."],
    ["Sans compte", "Vos réglages, vos records, vos derniers tests et vos progrès dans le cours sont conservés dans le stockage local du navigateur, sur votre propre appareil. Nous ne pouvons pas les voir, et ils disparaissent si vous effacez les données du navigateur. Le texte que vous tapez ou collez ne nous est jamais envoyé."],
    ["Avec un compte", "La connexion est facultative et passe par votre compte Google. Google et notre fournisseur de base de données, Supabase, traitent alors votre adresse e-mail, votre nom, votre photo de profil et un identifiant. Nous enregistrons votre pseudo et vos résultats : vitesse, précision, durée, difficulté et date. Au classement, tout le monde peut voir votre pseudo et ces résultats, mais jamais votre adresse e-mail ni votre vrai nom. Si vous avez moins de 13 ans, utilisez le site sans compte."],
    ["Statistiques de visite", "Google Analytics nous indique quelles pages sont consultées et sur quel type d'appareil. Google dépose des cookies pour cela. Si vous venez de l'Espace économique européen, du Royaume-Uni ou de la Suisse, ces cookies restent désactivés tant que vous ne les acceptez pas."],
    ["Publicité", `Nous travaillons avec Google AdSense. Des fournisseurs tiers, dont Google, utilisent des cookies pour diffuser des annonces selon vos visites précédentes sur ce site ou sur d'autres sites. Les cookies publicitaires de Google permettent à Google et à ses partenaires de vous montrer des annonces selon vos visites sur ce site et ailleurs sur internet. Vous pouvez désactiver la publicité personnalisée dans les ${ADS}. Pour beaucoup d'autres fournisseurs, c'est possible sur ${CHOICES}. ${link(PARTNERS, "Comment Google utilise les données des sites qui font appel à ses services")}.`],
    ["Ce que nous ne faisons pas", "Nous ne vendons pas vos données. Nous n'envoyons pas de lettre d'information. Nous n'utilisons pas votre compte Google pour la publicité."],
    ["Vos droits", `Vous pouvez nous demander quelles données nous avons sur vous, les faire corriger, ou faire supprimer votre compte avec tout son contenu. Écrivez à ${MAIL}. Nous pourrons vous demander de prouver que le compte est bien le vôtre. Dans l'UE et au Royaume-Uni, vous pouvez aussi saisir votre autorité de protection des données.`],
    ["Modifications et contact", `Si cette page change, la date en haut change aussi. Une question ? ${MAIL}`],
  ],
  it: [
    ["In breve", "Puoi usare GOATTYPE senza account. Quello che scrivi resta nel tuo browser. Se accedi, salviamo i tuoi risultati perché tu possa rivederli. Il sito si finanzia con la pubblicità."],
    ["Senza account", "Le impostazioni, i record, gli ultimi test e i progressi nel corso restano nella memoria locale del browser, sul tuo dispositivo. Noi non possiamo vederli, e spariscono se cancelli i dati del browser. Il testo che scrivi o incolli non ci viene mai inviato."],
    ["Con un account", "L'accesso è facoltativo e avviene con il tuo account Google. In quel caso Google e il nostro fornitore di database, Supabase, trattano il tuo indirizzo email, il nome, la foto del profilo e un identificativo. Salviamo il nome utente e i risultati: velocità, precisione, durata, difficoltà e data. In classifica tutti possono vedere il nome utente e questi risultati, ma mai l'email o il tuo vero nome. Se hai meno di 13 anni, usa il sito senza account."],
    ["Statistiche delle visite", "Con Google Analytics vediamo quali pagine vengono visitate e con che tipo di dispositivo. Per questo Google usa dei cookie. Se ci visiti dallo Spazio economico europeo, dal Regno Unito o dalla Svizzera, questi cookie restano disattivati finché non li accetti."],
    ["Pubblicità", `Collaboriamo con Google AdSense. Fornitori terzi, tra cui Google, usano cookie per mostrare annunci in base alle tue visite precedenti a questo o ad altri siti. I cookie pubblicitari di Google permettono a Google e ai suoi partner di mostrarti annunci in base alle visite a questo sito e ad altri siti su internet. Puoi disattivare la pubblicità personalizzata nelle ${ADS}. Per molti altri fornitori puoi farlo su ${CHOICES}. ${link(PARTNERS, "Come Google usa le informazioni dei siti che utilizzano i suoi servizi")}.`],
    ["Che cosa non facciamo", "Non vendiamo i tuoi dati. Non inviamo newsletter. Non usiamo il tuo account Google per la pubblicità."],
    ["I tuoi diritti", `Puoi chiederci quali dati abbiamo su di te, farli correggere o far eliminare l'account con tutto il suo contenuto. Scrivi a ${MAIL}. Potremmo chiederti di dimostrare che l'account è tuo. Nell'UE e nel Regno Unito puoi anche rivolgerti al garante per la protezione dei dati.`],
    ["Modifiche e contatti", `Se questa pagina cambia, cambia anche la data in alto. Domande? ${MAIL}`],
  ],
  pt: [
    ["Em resumo", "Você pode usar o GOATTYPE sem conta. O que você digita fica no seu navegador. Se fizer login, guardamos seus resultados para que você possa revê-los. O site é financiado por publicidade."],
    ["Sem conta", "Suas configurações, seus recordes, seus últimos testes e seu progresso no curso ficam no armazenamento local do navegador, no seu próprio aparelho. Nós não conseguimos vê-los, e eles somem se você limpar os dados do navegador. O texto que você digita ou cola nunca é enviado para nós."],
    ["Com conta", "O login é opcional e usa sua conta do Google. Nesse caso, o Google e nosso provedor de banco de dados, a Supabase, tratam seu e-mail, seu nome, sua foto de perfil e um identificador. Guardamos seu nome de usuário e seus resultados: velocidade, precisão, duração, dificuldade e data. No ranking, todos podem ver seu nome de usuário e esses resultados, mas nunca seu e-mail nem seu nome verdadeiro. Se você tem menos de 13 anos, use o site sem conta."],
    ["Estatísticas de visitas", "Usamos o Google Analytics para saber quais páginas são visitadas e em que tipo de aparelho. Para isso, o Google usa cookies. Se você nos visita do Espaço Econômico Europeu, do Reino Unido ou da Suíça, esses cookies ficam desligados até você aceitar."],
    ["Publicidade", `Trabalhamos com o Google AdSense. Fornecedores terceiros, incluindo o Google, usam cookies para exibir anúncios com base em suas visitas anteriores a este ou a outros sites. Os cookies de publicidade do Google permitem que o Google e seus parceiros mostrem anúncios com base nas suas visitas a este site e a outros sites na internet. Você pode desativar a publicidade personalizada em ${ADS}. Para muitos outros fornecedores, isso é possível em ${CHOICES}. ${link(PARTNERS, "Como o Google usa informações de sites que utilizam seus serviços")}.`],
    ["O que não fazemos", "Não vendemos seus dados. Não enviamos newsletter. Não usamos sua conta do Google para publicidade."],
    ["Seus direitos", `Você pode perguntar o que temos guardado sobre você, pedir correção ou pedir que sua conta seja excluída com tudo o que há nela. Escreva para ${MAIL}. Podemos pedir uma prova de que a conta é sua. No Brasil, na UE e no Reino Unido, você também pode reclamar à autoridade de proteção de dados.`],
    ["Mudanças e contato", `Se esta página mudar, a data no topo muda também. Dúvidas? ${MAIL}`],
  ],
  pl: [
    ["W skrócie", "Możesz korzystać z GOATTYPE bez konta. To, co piszesz, zostaje w twojej przeglądarce. Jeśli się zalogujesz, zapisujemy twoje wyniki, żeby można było do nich wrócić. Strona utrzymuje się z reklam."],
    ["Bez konta", "Ustawienia, rekordy, ostatnie testy i postępy w kursie są zapisywane w pamięci lokalnej przeglądarki, na twoim urządzeniu. My ich nie widzimy, a po wyczyszczeniu danych przeglądarki znikają. Tekst, który wpisujesz lub wklejasz, nigdy nie jest do nas wysyłany."],
    ["Z kontem", "Logowanie jest dobrowolne i odbywa się przez konto Google. Google i nasz dostawca bazy danych, Supabase, przetwarzają wtedy adres e-mail, imię i nazwisko, zdjęcie profilowe oraz identyfikator. Zapisujemy nazwę użytkownika i wyniki: szybkość, dokładność, czas, poziom trudności i datę. W rankingu każdy widzi nazwę użytkownika i te wyniki, ale nigdy adres e-mail ani prawdziwe nazwisko. Jeśli masz mniej niż 13 lat, korzystaj ze strony bez konta."],
    ["Statystyki odwiedzin", "Dzięki Google Analytics wiemy, które strony są odwiedzane i na jakich urządzeniach. Google używa do tego plików cookie. Jeśli odwiedzasz nas z Europejskiego Obszaru Gospodarczego, Wielkiej Brytanii lub Szwajcarii, pliki te są wyłączone, dopóki się na nie nie zgodzisz."],
    ["Reklamy", `Współpracujemy z Google AdSense. Dostawcy zewnętrzni, w tym Google, używają plików cookie, aby wyświetlać reklamy na podstawie twoich wcześniejszych wizyt na tej lub innych stronach. Reklamowe pliki cookie Google pozwalają Google i jego partnerom pokazywać reklamy na podstawie wizyt na tej stronie i na innych stronach w internecie. Reklamy spersonalizowane możesz wyłączyć w ${ADS}. W przypadku wielu innych dostawców zrobisz to na ${CHOICES}. ${link(PARTNERS, "Jak Google wykorzystuje informacje ze stron korzystających z jego usług")}.`],
    ["Czego nie robimy", "Nie sprzedajemy twoich danych. Nie wysyłamy newsletterów. Nie używamy twojego konta Google do reklam."],
    ["Twoje prawa", `Możesz zapytać, co o tobie przechowujemy, poprosić o poprawienie tych danych albo o usunięcie konta z całą zawartością. Napisz na ${MAIL}. Możemy poprosić o potwierdzenie, że konto należy do ciebie. W UE i Wielkiej Brytanii możesz też złożyć skargę do organu ochrony danych.`],
    ["Zmiany i kontakt", `Jeśli ta strona się zmieni, zmieni się też data na górze. Pytania? ${MAIL}`],
  ],
  tr: [
    ["Kısaca", "GOATTYPE'ı hesap açmadan kullanabilirsin. Yazdıkların tarayıcında kalır. Giriş yaparsan sonuçlarını saklarız, böylece onlara yeniden bakabilirsin. Site reklamlarla ayakta durur."],
    ["Hesapsız kullanım", "Ayarların, rekorların, son testlerin ve kurstaki ilerlemen tarayıcının yerel depolama alanında, yani kendi cihazında durur. Biz bunları göremeyiz; tarayıcı verilerini silersen onlar da silinir. Yazdığın ya da yapıştırdığın metin bize hiçbir zaman gönderilmez."],
    ["Hesapla kullanım", "Giriş yapmak isteğe bağlıdır ve Google hesabınla olur. Bu durumda Google ve veritabanı sağlayıcımız Supabase e-posta adresini, adını, profil fotoğrafını ve bir kimlik numarasını işler. Biz kullanıcı adını ve sonuçlarını saklarız: hız, doğruluk, süre, zorluk ve tarih. Sıralamada kullanıcı adını ve bu sonuçları herkes görebilir, ama e-posta adresin ya da gerçek adın asla görünmez. 13 yaşından küçüksen lütfen siteyi hesapsız kullan."],
    ["Ziyaretçi istatistikleri", "Hangi sayfaların hangi tür cihazlarla ziyaret edildiğini Google Analytics ile görürüz. Google bunun için çerez kullanır. Avrupa Ekonomik Alanı, Birleşik Krallık ya da İsviçre'den geliyorsan, sen onaylamadıkça bu çerezler kapalı kalır."],
    ["Reklamlar", `Google AdSense ile çalışıyoruz. Google dahil üçüncü taraf sağlayıcılar, bu siteye ya da başka sitelere yaptığın önceki ziyaretlere göre reklam göstermek için çerez kullanır. Google'ın reklam çerezleri, Google'ın ve iş ortaklarının bu siteye ve internetteki diğer sitelere yaptığın ziyaretlere göre sana reklam göstermesini sağlar. Kişiselleştirilmiş reklamları ${ADS} sayfasından kapatabilirsin. Diğer birçok sağlayıcı için bunu ${CHOICES} adresinde yapabilirsin. ${link(PARTNERS, "Google, hizmetlerini kullanan sitelerden gelen bilgileri nasıl kullanır")}.`],
    ["Neyi yapmayız", "Verilerini satmayız. Bülten göndermeyiz. Google hesabını reklam için kullanmayız."],
    ["Hakların", `Hakkında ne sakladığımızı sorabilir, düzeltilmesini ya da hesabının içindeki her şeyle birlikte silinmesini isteyebilirsin. ${MAIL} adresine yaz. Hesabın sana ait olduğunu göstermeni isteyebiliriz. AB'de, Birleşik Krallık'ta ve Türkiye'de veri koruma kurumuna da başvurabilirsin.`],
    ["Değişiklikler ve iletişim", `Bu sayfa değişirse yukarıdaki tarih de değişir. Soruların mı var? ${MAIL}`],
  ],
  uk: [
    ["Коротко", "GOATTYPE можна користуватися без облікового запису. Те, що ви друкуєте, лишається у вашому браузері. Якщо ви увійдете, ми збережемо ваші результати, щоб ви могли переглянути їх знову. Сайт фінансується рекламою."],
    ["Без облікового запису", "Ваші налаштування, рекорди, останні тести та прогрес у курсі зберігаються в локальному сховищі браузера, на вашому пристрої. Ми їх не бачимо, і вони зникнуть, якщо ви очистите дані браузера. Текст, який ви друкуєте або вставляєте, ніколи нам не надсилається."],
    ["З обліковим записом", "Вхід необов'язковий і відбувається через обліковий запис Google. Тоді Google і наш постачальник бази даних Supabase обробляють вашу електронну адресу, ім'я, фото профілю та ідентифікатор. Ми зберігаємо ваше ім'я користувача й результати: швидкість, точність, тривалість, складність і дату. У рейтингу всі бачать ваше ім'я користувача та ці результати, але ніколи не бачать вашої адреси чи справжнього імені. Якщо вам менше 13 років, користуйтеся сайтом без облікового запису."],
    ["Статистика відвідувань", "За допомогою Google Analytics ми бачимо, які сторінки відвідують і з яких пристроїв. Google використовує для цього файли cookie. Якщо ви заходите з Європейської економічної зони, Великої Британії чи Швейцарії, ці файли вимкнені, доки ви не погодитеся."],
    ["Реклама", `Ми працюємо з Google AdSense. Сторонні постачальники, зокрема Google, використовують файли cookie, щоб показувати рекламу на основі ваших попередніх відвідувань цього чи інших сайтів. Рекламні файли cookie дають Google і його партнерам змогу показувати вам рекламу на основі відвідувань цього сайту та інших сайтів в інтернеті. Персоналізовану рекламу можна вимкнути в ${ADS}. Для багатьох інших постачальників це можна зробити на ${CHOICES}. ${link(PARTNERS, "Як Google використовує інформацію із сайтів, що користуються його службами")}.`],
    ["Чого ми не робимо", "Ми не продаємо ваші дані. Ми не надсилаємо розсилок. Ми не використовуємо ваш обліковий запис Google для реклами."],
    ["Ваші права", `Ви можете запитати, що ми про вас зберігаємо, попросити це виправити або видалити обліковий запис з усім його вмістом. Напишіть на ${MAIL}. Ми можемо попросити підтвердити, що обліковий запис належить вам. В ЄС та Великій Британії ви також можете поскаржитися до органу із захисту даних.`],
    ["Зміни та контакт", `Якщо ця сторінка зміниться, зміниться й дата вгорі. Маєте запитання? ${MAIL}`],
  ],
  id: [
    ["Singkatnya", "Anda bisa memakai GOATTYPE tanpa akun. Apa yang Anda ketik tetap berada di browser Anda. Kalau Anda masuk, kami menyimpan hasil Anda supaya bisa dilihat lagi. Situs ini dibiayai oleh iklan."],
    ["Tanpa akun", "Pengaturan, rekor, tes terakhir, dan kemajuan Anda di kursus disimpan di penyimpanan lokal browser, di perangkat Anda sendiri. Kami tidak bisa melihatnya, dan semuanya hilang kalau Anda menghapus data browser. Teks yang Anda ketik atau tempel tidak pernah dikirim kepada kami."],
    ["Dengan akun", "Masuk bersifat opsional dan memakai akun Google Anda. Google dan penyedia basis data kami, Supabase, kemudian memproses alamat email, nama, foto profil, dan sebuah ID. Kami menyimpan nama pengguna dan hasil Anda: kecepatan, akurasi, durasi, tingkat kesulitan, dan tanggal. Di papan peringkat, semua orang bisa melihat nama pengguna dan hasil itu, tetapi tidak pernah alamat email atau nama asli Anda. Kalau usia Anda di bawah 13 tahun, gunakan situs ini tanpa akun."],
    ["Statistik pengunjung", "Kami memakai Google Analytics untuk melihat halaman mana yang dikunjungi dan dengan jenis perangkat apa. Untuk itu Google memakai cookie. Kalau Anda berkunjung dari Wilayah Ekonomi Eropa, Inggris Raya, atau Swiss, cookie ini tetap mati sampai Anda menyetujuinya."],
    ["Iklan", `Kami bekerja sama dengan Google AdSense. Vendor pihak ketiga, termasuk Google, memakai cookie untuk menayangkan iklan berdasarkan kunjungan Anda sebelumnya ke situs ini atau situs lain. Cookie iklan Google memungkinkan Google dan mitranya menayangkan iklan berdasarkan kunjungan Anda ke situs ini dan situs lain di internet. Anda bisa mematikan iklan yang dipersonalisasi di ${ADS}. Untuk banyak vendor lain, Anda bisa melakukannya di ${CHOICES}. ${link(PARTNERS, "Bagaimana Google memakai informasi dari situs yang menggunakan layanannya")}.`],
    ["Yang tidak kami lakukan", "Kami tidak menjual data Anda. Kami tidak mengirim buletin. Kami tidak memakai akun Google Anda untuk iklan."],
    ["Hak Anda", `Anda bisa menanyakan data apa yang kami simpan, meminta koreksi, atau meminta akun Anda dihapus beserta seluruh isinya. Tulis ke ${MAIL}. Kami mungkin meminta bukti bahwa akun itu milik Anda. Di Uni Eropa dan Inggris Raya, Anda juga bisa mengadu ke otoritas perlindungan data.`],
    ["Perubahan dan kontak", `Kalau halaman ini berubah, tanggal di atas ikut berubah. Ada pertanyaan? ${MAIL}`],
  ],
  zh: [
    ["简单来说", "不注册也能使用 GOATTYPE。你输入的内容只留在你的浏览器里。如果登录，我们会保存你的成绩，方便你以后查看。本网站靠广告维持。"],
    ["不登录时", "你的设置、最佳成绩、最近的测试和课程进度都保存在浏览器的本地存储中，也就是你自己的设备上。我们看不到这些数据，清除浏览器数据后它们就会消失。你输入或粘贴的文字绝不会发送给我们。"],
    ["登录后", "登录是可选的，使用你的 Google 账号。登录后，Google 和我们的数据库服务商 Supabase 会处理你的邮箱地址、姓名、头像和一个识别号。我们保存你的用户名和成绩：速度、准确率、时长、难度和日期。所有人都能在排行榜上看到你的用户名和这些成绩，但绝不会看到你的邮箱或真实姓名。未满 13 岁的用户请不要登录，直接使用即可。"],
    ["访问统计", "我们使用 Google Analytics 了解哪些页面被访问、使用的是哪类设备。Google 为此会使用 Cookie。如果你从欧洲经济区、英国或瑞士访问，在你同意之前，这些 Cookie 保持关闭。"],
    ["广告", `我们与 Google AdSense 合作。包括 Google 在内的第三方供应商会使用 Cookie，根据你以前对本网站或其他网站的访问来展示广告。Google 的广告 Cookie 使 Google 及其合作伙伴能够根据你对本网站和互联网上其他网站的访问来展示广告。你可以在 ${ADS} 中关闭个性化广告。对于许多其他供应商，可以在 ${CHOICES} 进行设置。${link(PARTNERS, "Google 如何使用来自使用其服务的网站的信息")}。`],
    ["我们不会做的事", "我们不出售你的数据，不发送推广邮件，也不会把你的 Google 账号用于广告。"],
    ["你的权利", `你可以询问我们保存了哪些与你有关的数据，要求更正，或要求删除账号及其中的全部内容。请写信至 ${MAIL}。我们可能会请你证明该账号属于你。在欧盟和英国，你还可以向当地的数据保护机构投诉。`],
    ["变更与联系", `本页内容如有变化，上方的日期也会更新。有疑问请联系 ${MAIL}。`],
  ],
  ja: [
    ["要点", "GOATTYPEは、登録しなくても使えます。入力した文章は、お使いのブラウザの中だけに残ります。ログインすると、あとから見返せるように結果を保存します。サイトは広告の収入で運営しています。"],
    ["ログインしない場合", "設定、自己ベスト、最近のテスト結果、練習の進み具合は、ブラウザのローカルストレージ、つまりお使いの端末の中に保存されます。こちらから見ることはできません。ブラウザのデータを消すと、いっしょに消えます。入力した文章や貼り付けた文章が、こちらに送られることはありません。"],
    ["ログインした場合", "ログインは任意で、Googleアカウントを使います。その際、GoogleとデータベースのSupabaseが、メールアドレス、名前、プロフィール写真、識別用のIDを処理します。保存するのは、ユーザー名と結果（速さ、正確率、時間、難易度、日付）です。ランキングでは、ユーザー名とこれらの結果をだれでも見ることができます。メールアドレスや本名が表示されることはありません。13歳未満の方は、ログインせずにご利用ください。"],
    ["アクセス解析", "どのページがどのような端末で見られているかを知るために、Google Analyticsを使っています。Googleはそのためにクッキー（Cookie）を使います。欧州経済領域、イギリス、スイスからアクセスした場合は、同意するまでこのクッキーは使われません。"],
    ["広告", `Google AdSenseを利用しています。Googleなどの第三者配信事業者は、クッキーを使って、お客様が過去にこのサイトやほかのサイトを訪れた情報にもとづいて広告を配信します。Googleの広告クッキーにより、Googleとそのパートナーは、このサイトやほかのサイトへのアクセス情報にもとづいた広告を表示できます。パーソナライズ広告は${ADS}で無効にできます。ほかの多くの配信事業者については、${CHOICES}で設定できます。くわしくは「${link(PARTNERS, "Googleのサービスを使用するサイトから収集した情報のGoogleによる使用")}」をご覧ください。`],
    ["しないこと", "データを販売しません。メールマガジンを送りません。Googleアカウントを広告に使いません。"],
    ["ご自身の情報について", `保存されている情報の確認や訂正、アカウントとその中のデータの削除を依頼できます。${MAIL} までご連絡ください。ご本人のアカウントであることを確認させていただく場合があります。`],
    ["変更とお問い合わせ", `内容を変更したときは、上の日付も更新します。ご質問は ${MAIL} までお寄せください。`],
  ],
  ko: [
    ["간단히 말하면", "GOATTYPE은 가입하지 않아도 쓸 수 있습니다. 입력한 내용은 사용자의 브라우저 안에만 남습니다. 로그인하면 나중에 다시 볼 수 있도록 결과를 저장합니다. 사이트는 광고 수익으로 운영됩니다."],
    ["로그인하지 않을 때", "설정, 최고 기록, 최근 테스트, 타자 연습 진행 상황은 브라우저의 로컬 저장소, 즉 사용자의 기기에 보관됩니다. 저희는 볼 수 없으며, 브라우저 데이터를 지우면 함께 사라집니다. 입력하거나 붙여 넣은 글은 저희에게 전송되지 않습니다."],
    ["로그인했을 때", "로그인은 선택 사항이며 구글 계정을 사용합니다. 이때 구글과 데이터베이스 제공업체인 Supabase가 이메일 주소, 이름, 프로필 사진, 식별용 ID를 처리합니다. 저희는 사용자 이름과 결과(속도, 정확도, 시간, 난이도, 날짜)를 저장합니다. 순위표에서는 누구나 사용자 이름과 이 결과를 볼 수 있지만, 이메일 주소나 실제 이름은 절대 표시되지 않습니다. 만 13세 미만이라면 로그인하지 말고 이용해 주세요."],
    ["방문 통계", "어떤 페이지를 어떤 종류의 기기로 보는지 알기 위해 Google Analytics를 사용합니다. 구글은 이를 위해 쿠키를 사용합니다. 유럽 경제 지역, 영국, 스위스에서 방문한 경우에는 동의하기 전까지 이 쿠키가 꺼져 있습니다."],
    ["광고", `Google AdSense를 이용합니다. 구글을 포함한 제3자 업체는 쿠키를 사용해 이 사이트나 다른 사이트를 방문한 기록을 바탕으로 광고를 보여 줍니다. 구글의 광고 쿠키를 통해 구글과 파트너는 이 사이트와 인터넷의 다른 사이트 방문 기록을 바탕으로 광고를 보여 줄 수 있습니다. 맞춤 광고는 ${ADS}에서 끌 수 있습니다. 그 밖의 많은 업체는 ${CHOICES}에서 설정할 수 있습니다. ${link(PARTNERS, "구글 서비스를 사용하는 사이트의 정보를 구글이 사용하는 방법")}.`],
    ["하지 않는 일", "데이터를 팔지 않습니다. 광고 메일을 보내지 않습니다. 구글 계정을 광고에 사용하지 않습니다."],
    ["사용자의 권리", `저장된 정보를 확인하거나 고쳐 달라고 요청할 수 있고, 계정과 그 안의 모든 데이터를 삭제해 달라고 요청할 수도 있습니다. ${MAIL}으로 연락해 주세요. 본인 계정인지 확인을 부탁드릴 수 있습니다.`],
    ["변경 및 문의", `이 페이지의 내용이 바뀌면 위의 날짜도 바뀝니다. 궁금한 점은 ${MAIL}으로 보내 주세요.`],
  ],
};

const day = (locale: Locale) => new Intl.DateTimeFormat(LOCALE_META[locale].bcp47, { dateStyle: "long", timeZone: "UTC" }).format(new Date(PRIVACY_DATE));
export const TEXT = Object.fromEntries(Object.entries(SECTIONS).map(([l, list]) => [l, { lastUpdated: UPDATED[l as Locale] + day(l as Locale), sections: list.map(([h, body]) => ({ h, body })) }])) as Record<Locale, PrivacyText>;
