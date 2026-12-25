import type { Locale } from "../../lib/i18n";

export interface AboutText { intro: string; free: string; account: string; contact: string }

/** How we work and what keeps the site going: two headings with a paragraph each. */
export const HOW: Record<Locale, [string, string, string, string]> = {
  en: ["How the guides are made","We only quote figures that we can trace back to their source, and we link to it. Where we found no reliable number, we say so. If you find a mistake, write to us and we will correct it.","Who pays for this","The site is free and paid for by advertising. Advertisers have no say in what we write."],
  es: ["Cómo se hacen las guías","Solo citamos cifras cuyo origen podemos comprobar, y enlazamos la fuente. Si no encontramos un dato fiable, lo decimos. ¿Has visto un error? Escríbenos y lo corregimos.","Quién paga esto","El sitio es gratis y se financia con publicidad. Los anunciantes no influyen en lo que escribimos."],
  de: ["Wie die Texte entstehen","Wir nennen nur Zahlen, deren Herkunft wir nachprüfen können, und verlinken die Quelle. Wo wir keine verlässliche Zahl gefunden haben, sagen wir das. Fehler entdeckt? Schreib uns, wir korrigieren ihn.","Wer das bezahlt","Die Seite ist kostenlos und finanziert sich durch Werbung. Werbekunden haben keinen Einfluss auf das, was wir schreiben."],
  fr: ["Comment nous écrivons","Nous ne citons que des chiffres dont nous avons pu vérifier l'origine, avec un lien vers la source. Quand nous n'avons pas trouvé de chiffre fiable, nous le disons. Une erreur ? Écrivez-nous, nous la corrigerons.","Qui paie","Le site est gratuit et financé par la publicité. Les annonceurs n'ont aucune influence sur nos textes."],
  it: ["Come nascono i testi","Citiamo solo numeri di cui possiamo verificare l'origine, con il link alla fonte. Se non abbiamo trovato un dato affidabile, lo diciamo. Hai trovato un errore? Scrivici e lo correggiamo.","Chi paga tutto questo","Il sito è gratuito e si finanzia con la pubblicità. Gli inserzionisti non hanno voce in quello che scriviamo."],
  pt: ["Como os textos são feitos","Só citamos números cuja origem conseguimos verificar, com link para a fonte. Quando não achamos um dado confiável, dizemos isso. Encontrou um erro? Escreva para nós e corrigimos.","Quem paga por isso","O site é gratuito e financiado por publicidade. Os anunciantes não influenciam o que escrevemos."],
  pl: ["Jak powstają teksty","Podajemy tylko liczby, których pochodzenie da się sprawdzić, i linkujemy do źródła. Jeśli nie znaleźliśmy wiarygodnych danych, mówimy o tym. Widzisz błąd? Napisz do nas, poprawimy go.","Kto za to płaci","Strona jest bezpłatna i utrzymuje się z reklam. Reklamodawcy nie mają wpływu na to, co piszemy."],
  tr: ["Yazılar nasıl hazırlanıyor","Yalnızca kaynağını doğrulayabildiğimiz rakamları veriyor ve kaynağa bağlantı koyuyoruz. Güvenilir bir rakam bulamadıysak bunu söylüyoruz. Bir hata mı gördün? Yaz, düzeltelim.","Bunu kim ödüyor","Site ücretsiz ve reklamlarla ayakta duruyor. Reklam verenlerin yazdıklarımızda söz hakkı yok."],
  uk: ["Як створюються тексти","Ми наводимо лише ті цифри, походження яких можемо перевірити, і даємо посилання на джерело. Якщо надійних даних не знайшли, так і пишемо. Помітили помилку? Напишіть, і ми виправимо.","Хто за це платить","Сайт безкоштовний і фінансується рекламою. Рекламодавці не впливають на те, що ми пишемо."],
  id: ["Cara kami menulis","Kami hanya mengutip angka yang asalnya bisa kami periksa, dan kami menautkan sumbernya. Kalau tidak menemukan angka yang bisa dipercaya, kami mengatakannya. Menemukan kesalahan? Tulis kepada kami dan akan kami perbaiki.","Siapa yang membayar","Situs ini gratis dan dibiayai oleh iklan. Pengiklan tidak ikut menentukan apa yang kami tulis."],
  zh: ["内容如何写成","我们只引用能查到出处的数字，并附上来源链接。找不到可靠数据时，我们会直接说明。如果发现错误，请写信告诉我们，我们会更正。","谁来承担费用","网站免费，靠广告维持。广告主不能影响我们写什么。"],
  ja: ["記事の作り方","出典を確かめられた数字だけを載せ、元のページへのリンクを付けています。信頼できる数字が見つからなかったときは、そのとおりに書きます。まちがいに気づいたら、お知らせください。直します。","運営費について","サイトは無料で、広告の収入で運営しています。広告主が記事の内容に関わることはありません。"],
  ko: ["글은 이렇게 씁니다","출처를 확인할 수 있는 숫자만 싣고 원문 링크를 붙입니다. 믿을 만한 숫자를 찾지 못했을 때는 그렇다고 씁니다. 잘못된 내용을 발견하면 알려 주세요. 고치겠습니다.","운영비는 어디서 나오나요","사이트는 무료이며 광고 수익으로 운영됩니다. 광고주는 글의 내용에 관여하지 않습니다."],
};

export const TEXT: Record<Locale, AboutText> = {
  en: {
    intro: "GOATTYPE is a free typing test with a goat in it. You type, the goat climbs, and at the end you see how fast you were and what slowed you down.",
    free: "There is nothing to install and nothing to sign up for. The test works in thirteen languages, on a computer or a phone.",
    account: "You only need to log in if you want to keep your history or appear on the leaderboard. That uses your Google account. On the leaderboard, other people see only the username you choose.",
    contact: "Found a bug, or is your language missing? Write to us.",
  },
  es: {
    intro: "GOATTYPE es un test de mecanografía gratis con una cabra dentro. Tú escribes, la cabra sube y al final ves a qué velocidad ibas y qué te frenó.",
    free: "No hay que instalar nada ni registrarse. El test funciona en trece idiomas, en el ordenador y en el móvil.",
    account: "Solo necesitas iniciar sesión si quieres guardar tu historial o aparecer en la clasificación. Se hace con tu cuenta de Google. En la clasificación, los demás solo ven el nombre de usuario que elijas.",
    contact: "¿Has encontrado un error o falta tu idioma? Escríbenos.",
  },
  de: {
    intro: "GOATTYPE ist ein kostenloser Tipptest mit einer Ziege. Du tippst, die Ziege klettert, und am Ende siehst du, wie schnell du warst und was dich gebremst hat.",
    free: "Du musst nichts installieren und dich nicht registrieren. Der Test läuft in dreizehn Sprachen, am Computer und auf dem Handy.",
    account: "Anmelden musst du dich nur, wenn du deinen Verlauf speichern oder in der Bestenliste stehen willst. Das geht mit deinem Google-Konto. In der Bestenliste sehen andere nur den Benutzernamen, den du dir aussuchst.",
    contact: "Einen Fehler gefunden, oder fehlt deine Sprache? Schreib uns.",
  },
  fr: {
    intro: "GOATTYPE est un test de frappe gratuit, avec une chèvre. Vous tapez, la chèvre grimpe, et à la fin vous voyez votre vitesse et ce qui vous a ralenti.",
    free: "Rien à installer, aucune inscription. Le test existe en treize langues et fonctionne sur ordinateur comme sur téléphone.",
    account: "La connexion ne sert qu'à garder votre historique ou à figurer au classement. Elle passe par votre compte Google. Au classement, les autres ne voient que le pseudo que vous choisissez.",
    contact: "Un bug, une langue qui manque ? Écrivez-nous.",
  },
  it: {
    intro: "GOATTYPE è un test di battitura gratuito con una capra dentro. Tu scrivi, la capra sale e alla fine vedi quanto eri veloce e che cosa ti ha rallentato.",
    free: "Non devi installare niente né registrarti. Il test è in tredici lingue e funziona sul computer e sul telefono.",
    account: "L'accesso serve solo se vuoi salvare la cronologia o comparire in classifica. Si fa con il tuo account Google. In classifica gli altri vedono soltanto il nome utente che scegli.",
    contact: "Hai trovato un errore o manca la tua lingua? Scrivici.",
  },
  pt: {
    intro: "O GOATTYPE é um teste de digitação grátis com uma cabra. Você digita, a cabra sobe e, no fim, você vê a sua velocidade e o que atrasou você.",
    free: "Não precisa instalar nada nem criar conta. O teste funciona em treze idiomas, no computador e no celular.",
    account: "Você só precisa entrar se quiser guardar o seu histórico ou aparecer na classificação. O login usa a sua conta do Google. Na classificação, as outras pessoas veem apenas o nome de usuário que você escolher.",
    contact: "Achou um erro ou falta o seu idioma? Escreva para nós.",
  },
  pl: {
    intro: "GOATTYPE to darmowy test pisania na klawiaturze z kozą. Ty piszesz, koza się wspina, a na końcu widzisz, jak szybko Ci poszło i co Cię spowolniło.",
    free: "Niczego nie instalujesz i nie musisz się rejestrować. Test działa w trzynastu językach, na komputerze i na telefonie.",
    account: "Logowanie jest potrzebne tylko wtedy, gdy chcesz zapisywać historię albo trafić do rankingu. Używamy do tego konta Google. W rankingu inni widzą tylko wybraną przez Ciebie nazwę użytkownika.",
    contact: "Coś nie działa albo brakuje Twojego języka? Napisz do nas.",
  },
  tr: {
    intro: "GOATTYPE, içinde bir keçi olan ücretsiz bir klavye hız testidir. Sen yazarsın, keçi tırmanır; sonunda ne kadar hızlı olduğunu ve seni neyin yavaşlattığını görürsün.",
    free: "Bir şey yüklemen ya da kaydolman gerekmez. Test on üç dilde, bilgisayarda da telefonda da çalışır.",
    account: "Yalnızca geçmişini saklamak ya da lider tablosunda görünmek istiyorsan giriş yapman gerekir. Bunun için Google hesabın kullanılır. Lider tablosunda başkaları yalnızca seçtiğin kullanıcı adını görür.",
    contact: "Bir hata mı buldun, dilin mi eksik? Bize yaz.",
  },
  uk: {
    intro: "GOATTYPE — безкоштовний тест швидкості друку з козою. Ви друкуєте, коза піднімається, а наприкінці ви бачите свою швидкість і те, що вас сповільнило.",
    free: "Нічого не потрібно встановлювати, і реєструватися теж не треба. Тест працює тринадцятьма мовами, на комп'ютері й на телефоні.",
    account: "Входити потрібно лише тоді, коли ви хочете зберігати історію або потрапити до таблиці лідерів. Для цього використовується ваш обліковий запис Google. У таблиці інші бачать тільки обране вами ім'я користувача.",
    contact: "Знайшли помилку чи бракує вашої мови? Напишіть нам.",
  },
  id: {
    intro: "GOATTYPE adalah tes mengetik gratis dengan seekor kambing. Kamu mengetik, kambingnya mendaki, lalu di akhir kamu melihat seberapa cepat kamu dan apa yang memperlambatmu.",
    free: "Tidak perlu memasang apa pun atau mendaftar. Tesnya tersedia dalam tiga belas bahasa, di komputer maupun ponsel.",
    account: "Kamu hanya perlu masuk kalau ingin menyimpan riwayat atau tampil di papan peringkat. Masuknya memakai akun Google. Di papan peringkat, orang lain hanya melihat nama pengguna yang kamu pilih.",
    contact: "Menemukan bug, atau bahasamu belum ada? Tulis kepada kami.",
  },
  zh: {
    intro: "GOATTYPE 是一个免费的打字测试，里面有一只山羊。你打字，山羊登山，最后你会看到自己有多快，以及是什么拖慢了你。",
    free: "不用安装，也不用注册。测试支持十三种语言，在电脑和手机上都能用。",
    account: "只有想保存历史记录或登上排行榜时才需要登录。登录使用你的 Google 账号。在排行榜上，其他人只会看到你自己取的用户名。",
    contact: "发现了问题，或者没有你的语言？请写信告诉我们。",
  },
  ja: {
    intro: "GOATTYPE（ゴットタイピング）は、「開いたらすぐに測れる」ことを目指して作ったタイピングテストです。登録も、長い説明もいりません。",
    free: "WPM・打/分・正確率・安定度を1秒ごとに記録し、終わるとグラフで表示します。計算方法は世界標準にあわせているので、同じ数え方をするほかのサイトの結果とも比べられます。",
    account: "すべてのテストは、ログインしなくても使えます。Googleアカウントでログインすると、履歴の保存とランキングへの参加ができます。ランキングに表示されるのは、自分で決めたユーザー名だけです。",
    contact: "名前のGOATは「史上最高（Greatest Of All Time）」とヤギをかけたものです。文章の追加や不具合の修正は、みなさんの声をもとに続けています。お気づきの点があれば、お問い合わせページからお知らせください。",
  },
  ko: {
    intro: "GOATTYPE는 염소가 나오는 무료 타자 속도 테스트입니다. 타자를 치면 염소가 산을 오르고, 끝나면 얼마나 빨랐는지와 어디서 느려졌는지 볼 수 있습니다.",
    free: "설치도 가입도 필요 없습니다. 13개 언어를 지원하며 컴퓨터와 휴대폰에서 모두 쓸 수 있습니다.",
    account: "기록을 저장하거나 순위표에 오르고 싶을 때만 로그인하면 됩니다. 로그인에는 구글 계정을 사용합니다. 순위표에서 다른 사람에게는 직접 정한 사용자 이름만 보입니다.",
    contact: "버그를 발견했거나 원하는 언어가 없나요? 알려 주세요.",
  },
};
