import type { Locale } from "../../lib/i18n";

/** The page about key sounds. `nav` is its name in the menu. */
export interface SoundsText { nav: string; title: string; description: string; h1: string; intro: string; sections: Array<[string, string]> }

export const SOUNDS: Record<Locale, SoundsText> = {
  en: {
    nav: "Sounds", title: "Keyboard Sounds Online: 16 Key Sounds to Try | GOATTYPE", description: "Hear 16 keyboard sounds in your browser: thocky and clicky switches, Topre, typewriter, piano, koto, taiko and hooves. Pick one and type with it.",
    h1: "Keyboard sounds", intro: "Press any key, or tap one on the screen. The sound you leave switched on comes along to the typing test.",
    sections: [["Which one should I pick?", "Thock and Topre are soft and deep, so they stay pleasant through a long text. Clicky answers every key with a sharp click, and some people type more evenly with it. The instruments only play notes that fit together, so whatever you write comes out as a little tune."], ["Where do they come from?", "Your browser makes fourteen of the sixteen sounds itself, at the moment you press the key. That is why they start without a delay and no two presses sound exactly alike. Only the piano and the classic keyboard are recordings."]],
  },
  es: {
    nav: "Sonidos", title: "Sonidos de teclado: 16 para probar online | GOATTYPE", description: "Escucha 16 sonidos de teclado en tu navegador: teclas mecánicas, máquina de escribir, piano, koto, taiko y pezuñas. Elige uno y escribe con él.",
    h1: "Sonidos de teclado", intro: "Pulsa cualquier tecla o toca una en la pantalla. El sonido que dejes activado te acompaña en el test.",
    sections: [["¿Cuál elijo?", "Thock y Topre son suaves y graves, así que no cansan en textos largos. Clicky responde a cada tecla con un clic seco, y a algunas personas les ayuda a escribir con más regularidad. Los instrumentos solo tocan notas que combinan entre sí: escribas lo que escribas, sale una pequeña melodía."], ["¿De dónde salen?", "Catorce de los dieciséis los genera tu navegador en el momento en que pulsas la tecla. Por eso suenan sin retraso y no hay dos pulsaciones idénticas. Solo el piano y el teclado clásico son grabaciones."]],
  },
  de: {
    nav: "Klänge", title: "Tastaturgeräusche online: 16 Klänge testen | GOATTYPE", description: "16 Tastaturklänge direkt im Browser: mechanische Schalter, Schreibmaschine, Klavier, Koto, Taiko und Hufe. Such dir einen aus und tippe damit.",
    h1: "Tastaturklänge", intro: "Drück eine beliebige Taste oder tippe auf eine auf dem Bildschirm. Der Klang, den du eingeschaltet lässt, kommt mit in den Schreibtest.",
    sections: [["Welchen soll ich nehmen?", "Thock und Topre klingen weich und tief und bleiben auch bei langen Texten angenehm. Clicky antwortet auf jede Taste mit einem scharfen Klick, manche tippen damit gleichmäßiger. Die Instrumente spielen nur Töne, die zusammenpassen. Egal was du schreibst, es wird eine kleine Melodie."], ["Woher kommen sie?", "Vierzehn der sechzehn Klänge erzeugt dein Browser selbst, genau in dem Moment, in dem du die Taste drückst. Deshalb kommen sie ohne Verzögerung, und keine zwei Anschläge klingen gleich. Nur das Klavier und die klassische Tastatur sind Aufnahmen."]],
  },
  fr: {
    nav: "Sons", title: "Sons de clavier en ligne : 16 à essayer | GOATTYPE", description: "Écoutez 16 sons de clavier dans votre navigateur : touches mécaniques, machine à écrire, piano, koto, taiko et sabots. Choisissez et tapez avec.",
    h1: "Sons de clavier", intro: "Appuyez sur une touche, ou touchez-en une à l'écran. Le son que vous laissez activé vous suit dans le test de frappe.",
    sections: [["Lequel choisir ?", "Thock et Topre sont doux et graves, donc agréables même sur un long texte. Clicky répond à chaque touche par un clic net, et certains gardent ainsi un rythme plus régulier. Les instruments ne jouent que des notes qui vont ensemble : quoi que vous écriviez, cela devient une petite mélodie."], ["D'où viennent-ils ?", "Quatorze des seize sons sont créés par votre navigateur au moment où vous appuyez. Ils partent donc sans délai et deux frappes ne sont jamais tout à fait identiques. Seuls le piano et le clavier classique sont des enregistrements."]],
  },
  it: {
    nav: "Suoni", title: "Suoni della tastiera: 16 da provare online | GOATTYPE", description: "Ascolta 16 suoni di tastiera nel browser: tasti meccanici, macchina da scrivere, pianoforte, koto, taiko e zoccoli. Scegline uno e scrivi.",
    h1: "Suoni della tastiera", intro: "Premi un tasto qualsiasi o toccane uno sullo schermo. Il suono che lasci attivo ti segue nel test di digitazione.",
    sections: [["Quale scelgo?", "Thock e Topre sono morbidi e profondi, quindi restano piacevoli anche con testi lunghi. Clicky risponde a ogni tasto con uno scatto secco e c'è chi così scrive in modo più regolare. Gli strumenti suonano solo note che stanno bene insieme: qualunque cosa tu scriva, ne esce una piccola melodia."], ["Da dove vengono?", "Quattordici dei sedici suoni li crea il tuo browser nel momento in cui premi il tasto. Per questo partono senza ritardo e non ci sono due battute identiche. Solo il pianoforte e la tastiera classica sono registrazioni."]],
  },
  pt: {
    nav: "Sons", title: "Sons de teclado online: 16 para testar | GOATTYPE", description: "Ouça 16 sons de teclado no navegador: teclas mecânicas, máquina de escrever, piano, koto, taiko e cascos. Escolha um e digite com ele.",
    h1: "Sons de teclado", intro: "Aperte qualquer tecla ou toque em uma na tela. O som que ficar ligado acompanha você no teste de digitação.",
    sections: [["Qual eu escolho?", "Thock e Topre são macios e graves, então continuam agradáveis em textos longos. Clicky responde a cada tecla com um clique seco, e tem gente que digita com mais regularidade assim. Os instrumentos só tocam notas que combinam: seja o que for que você escreva, vira uma pequena melodia."], ["De onde eles vêm?", "Catorze dos dezesseis sons são criados pelo seu navegador no instante em que você aperta a tecla. Por isso saem sem atraso, e nenhum toque é igual ao outro. Só o piano e o teclado clássico são gravações."]],
  },
  pl: {
    nav: "Dźwięki", title: "Dźwięki klawiatury online: 16 do wyboru | GOATTYPE", description: "Posłuchaj 16 dźwięków klawiatury w przeglądarce: przełączniki mechaniczne, maszyna do pisania, pianino, koto, taiko i kopyta.",
    h1: "Dźwięki klawiatury", intro: "Naciśnij dowolny klawisz albo dotknij go na ekranie. Dźwięk, który zostawisz włączony, usłyszysz też w teście pisania.",
    sections: [["Który wybrać?", "Thock i Topre są miękkie i niskie, więc nie męczą przy długich tekstach. Clicky odpowiada na każdy klawisz ostrym kliknięciem i niektórzy piszą przy nim równiej. Instrumenty grają tylko dźwięki, które do siebie pasują. Cokolwiek napiszesz, wyjdzie z tego mała melodia."], ["Skąd się biorą?", "Czternaście z szesnastu dźwięków tworzy Twoja przeglądarka dokładnie w chwili naciśnięcia klawisza. Dlatego słychać je bez opóźnienia i żadne dwa uderzenia nie brzmią tak samo. Nagraniami są tylko pianino i klasyczna klawiatura."]],
  },
  tr: {
    nav: "Sesler", title: "Klavye sesleri: online 16 tuş sesi dene | GOATTYPE", description: "Tarayıcında 16 klavye sesi dinle: mekanik tuşlar, daktilo, piyano, koto, taiko ve toynaklar. Birini seç ve onunla yaz.",
    h1: "Klavye sesleri", intro: "Herhangi bir tuşa bas ya da ekrandaki bir tuşa dokun. Açık bıraktığın ses yazma testinde de seninle gelir.",
    sections: [["Hangisini seçmeliyim?", "Thock ve Topre yumuşak ve tok sesler, uzun metinlerde yormaz. Clicky her tuşa keskin bir tıkla karşılık verir, bazıları bununla daha düzenli yazar. Enstrümanlar yalnızca birbirine uyan notaları çalar. Ne yazarsan yaz, küçük bir ezgi çıkar."], ["Bu sesler nereden geliyor?", "On altı sesin on dördünü tarayıcın tuşa bastığın anda kendisi üretir. Bu yüzden gecikmeden duyulurlar ve hiçbir vuruş birbirinin aynısı olmaz. Yalnızca piyano ve klasik klavye kayıttır."]],
  },
  uk: {
    nav: "Звуки", title: "Звуки клавіатури онлайн: 16 варіантів | GOATTYPE", description: "Послухайте 16 звуків клавіатури у браузері: механічні перемикачі, друкарська машинка, піаніно, кото, тайко й копита. Оберіть свій.",
    h1: "Звуки клавіатури", intro: "Натисніть будь-яку клавішу або торкніться її на екрані. Звук, який ви залишите ввімкненим, буде і в тесті друку.",
    sections: [["Який обрати?", "Глухий стук і Topre м'які та низькі, тому не втомлюють на довгих текстах. Клацання відповідає на кожну клавішу чітким звуком, і дехто друкує з ним рівніше. Інструменти грають лише ноти, що пасують одна до одної. Хоч би що ви писали, вийде маленька мелодія."], ["Звідки вони беруться?", "Чотирнадцять із шістнадцяти звуків створює сам браузер у мить натискання. Тому вони лунають без затримки, а двох однакових ударів не буває. Записані лише піаніно та класична клавіатура."]],
  },
  id: {
    nav: "Suara", title: "Suara keyboard online: coba 16 suara tombol | GOATTYPE", description: "Dengarkan 16 suara keyboard di browser: switch mekanik, mesin tik, piano, koto, taiko, dan derap kaki. Pilih satu lalu mengetiklah.",
    h1: "Suara keyboard", intro: "Tekan tombol apa saja atau sentuh salah satu di layar. Suara yang Anda biarkan menyala ikut ke tes mengetik.",
    sections: [["Mana yang sebaiknya dipilih?", "Thock dan Topre lembut dan berat, jadi tetap nyaman untuk teks panjang. Clicky menjawab setiap tombol dengan klik tajam, dan sebagian orang mengetik lebih teratur dengannya. Alat musiknya hanya memainkan nada yang serasi. Apa pun yang Anda tulis akan menjadi melodi kecil."], ["Dari mana asalnya?", "Empat belas dari enam belas suara dibuat oleh browser Anda tepat saat tombol ditekan. Karena itu suaranya muncul tanpa jeda dan tidak ada dua ketukan yang persis sama. Hanya piano dan keyboard klasik yang berupa rekaman."]],
  },
  zh: {
    nav: "声音", title: "键盘声音在线试听：16 种按键音 | GOATTYPE", description: "在浏览器里试听 16 种键盘声音：麻将音、青轴、静电容、打字机、钢琴、日本筝、太鼓和羊蹄声。选一种，边打字边听。",
    h1: "键盘声音", intro: "按任意键，或点击屏幕上的按键。你选好的声音会一直带到打字测试里。",
    sections: [["该选哪一种？", "麻将音和静电容柔和低沉，打长文章也不会累。青轴每按一下都有清脆的响声，有些人听着它打字更稳。乐器只会弹出彼此和谐的音，所以无论你写什么，都会变成一小段旋律。"], ["这些声音从哪里来？", "十六种声音里有十四种是浏览器在你按键的瞬间生成的，所以没有延迟，也没有两次完全相同的敲击声。只有钢琴和经典键盘是录音。"]],
  },
  ja: {
    nav: "打鍵音", title: "打鍵音を試聴：コトコト・青軸など16種類【GOATTYPE】", description: "キーボードの打鍵音16種類をブラウザで試聴できます。コトコト系、青軸、静電容量、タイプライターからピアノ・箏・太鼓まで。選んだ音でそのままタイピング。",
    h1: "打鍵音を試聴", intro: "どのキーでも押してみてください。画面のキーをタップしても鳴ります。選んだ音は、そのままタイピングテストでも使えます。",
    sections: [["どの音を選べばいい？", "コトコトとスコスコ（静電容量）はやわらかく低い音なので、長い文章でも疲れません。カチカチ（青軸）は押すたびに歯切れよく鳴り、リズムを保ちやすいという人もいます。楽器は響きの合う音だけを鳴らすので、何を打っても小さな曲になります。"], ["音はどこから？", "16種類のうち14種類は、キーを押した瞬間にブラウザが作っています。だから遅れがなく、同じキーでも毎回わずかに違って聞こえます。録音を使っているのはピアノとクラシックだけです。"]],
  },
  ko: {
    nav: "소리", title: "키보드 소리 듣기: 타건음 16가지 | GOATTYPE", description: "브라우저에서 키보드 타건음 16가지를 들어 보세요. 도각도각, 청축, 무접점, 타자기부터 피아노와 고토, 북까지. 고른 소리로 바로 타이핑하세요.",
    h1: "키보드 타건음", intro: "아무 키나 눌러 보세요. 화면의 키를 눌러도 소리가 납니다. 켜 둔 소리는 타자 테스트에서도 그대로 들립니다.",
    sections: [["어떤 소리를 고를까요?", "도각도각과 무접점은 부드럽고 낮은 소리라 긴 글에도 피곤하지 않습니다. 청축은 누를 때마다 또렷하게 울려서 리듬을 맞추기 좋다는 사람도 있습니다. 악기는 서로 어울리는 음만 내기 때문에 무엇을 쳐도 짧은 멜로디가 됩니다."], ["소리는 어디서 나오나요?", "열여섯 가지 중 열네 가지는 키를 누르는 순간 브라우저가 직접 만듭니다. 그래서 지연이 없고 똑같은 소리가 두 번 나지 않습니다. 녹음된 소리는 피아노와 클래식뿐입니다."]],
  },
};
