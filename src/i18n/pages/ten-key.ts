export interface TenKeyUi {
  format: string; time: string; minutes: string; kind: string; kinds: Record<"whole" | "decimal" | "mixed", string>;
  start: string; stop: string; numLock: string; left: string; accuracy: string; entries: string; asWpm: string; best: string; missed: string; topRow: string; again: string; total: string;
}
export interface TenKeyCopy {
  title: string; description: string; h1: string; intro: string; ui: TenKeyUi;
  hand: [string, string]; kph: [string, string]; table: [string, string, string];
  good: [string, string[]]; faster: [string, string[]]; faqTitle: string; faq: Array<[string, string]>;
}
export const TEN_KEY_LOCALES = ["en", "ja", "id", "zh"] as const;

const OHIO = "https://dam.assets.ohio.gov/image/upload/das.ohio.gov/employee-relations/classification-compensation/classification-specifications/1000-1999/1233.pdf";
const OSHA = "https://www.osha.gov/etools/computer-workstations/components/keyboards";

export const TEN_KEY: Record<(typeof TEN_KEY_LOCALES)[number], TenKeyCopy> = {
  en: {
    title: "10 Key Typing Test: Free Number Pad Practice | GOATTYPE",
    description: "Free 10 key test with KPH and accuracy. Enter amounts on the number pad for 1, 3 or 5 minutes, watch the paper tape grow and see which digits you miss.",
    h1: "10 key typing test", intro: "Enter each amount on your number pad and press Enter. You get your keystrokes per hour, your accuracy and a paper tape of everything you typed.",
    ui: {
      format: "en-US", time: "Length", minutes: "{n} min", kind: "Amounts", kinds: { whole: "Whole numbers", decimal: "With cents", mixed: "Mixed" },
      start: "Type the first digit to start the clock.", stop: "Esc starts over.", numLock: "Num Lock is off, so the pad moves the cursor instead. Press Num Lock once.", left: "Seconds left", accuracy: "Accuracy", entries: "Amounts right", asWpm: "As WPM", best: "Your best", missed: "Digits you missed",
      topRow: "You mostly used the digits above the letters. Employers mean the number pad when they ask for 10 key speed.", again: "Again", total: "Total",
    },
    hand: ["Where your fingers go", "Rest your right hand on the middle row: index finger on 4, middle finger on 5, ring finger on 6. The 5 has a small bump, so you can find it without looking. From there every finger looks after its own column. The index finger takes 1, 4 and 7, the middle finger 2, 5 and 8, the ring finger 3, 6, 9 and the decimal point. The thumb presses 0. The little finger presses Enter and plus."],
    kph: ["What KPH means", "KPH stands for keystrokes per hour. Data entry is measured this way because amounts have no words to count. This test counts every correct digit, and also Enter when the whole amount was right, and scales the result up to one hour. Divide KPH by 300 to get words per minute: a word is five keystrokes and an hour has sixty minutes."],
    table: ["KPH", "Keystrokes per minute", "WPM"],
    good: ["What is a good 10 key speed?", [`Many pages quote an average without saying where it comes from. We looked for one with a source and found none. Here are two figures you can check yourself: the State of Ohio asks data entry operators in its wage record department for <a href="${OHIO}">at least 10,000 net keystrokes per hour</a>. And the US workplace safety agency OSHA writes that a proficient typist can easily <a href="${OSHA}">do more than 18,000 per hour</a>.`, "Both figures are for a full keyboard. Random amounts are harder than flowing text, because no familiar words help you along. So compare yourself with your own last result first."]],
    faster: ["How to get faster", ["Keep your hand anchored on 4, 5 and 6, and come back there after every reach.", "Read the whole amount before you type it. Typing digit by digit makes your eyes jump back and forth.", "Accuracy first. In a real job, one wrong amount costs more time than ten slow ones.", "Look at the digits you missed. If it is always the same one, the wrong finger is probably pressing it.", "Practise with cents too. The ring finger needs time to get used to the decimal point."]],
    faqTitle: "Questions about the 10 key test",
    faq: [
      ["What does 10 key by touch mean?", "Entering numbers on the number pad without looking at your hand. The name comes from the ten digit keys of old adding machines. You will find the phrase in many job ads for accounting, banking and data entry."],
      ["Can I take the test without a number pad?", "Yes, the digits above the letters work as well. The result is not comparable, though, because your hands move in a different way. A separate number pad for USB or Bluetooth turns a laptop into a full keyboard."],
      ["Why does nothing happen when I press the number pad?", "Num Lock is probably off. In that case the keys move the cursor instead of typing digits. Press Num Lock once and try again."],
      ["Why are the amounts shown without commas?", "Because you don't type them either. Accounting software adds the separators by itself."],
    ],
  },
  id: {
    title: "Tes mengetik angka: latihan keypad numerik | GOATTYPE",
    description: "Tes mengetik angka gratis: masukkan jumlah dengan keypad numerik selama 1, 3, atau 5 menit, lalu lihat kecepatan (KPH), akurasi, dan angka yang sering salah.",
    h1: "Tes mengetik angka", intro: "Ketik setiap jumlah dengan keypad numerik, lalu tekan Enter. Anda mendapat ketukan per jam, akurasi, dan struk berisi semua yang Anda ketik.",
    ui: {
      format: "id-ID", time: "Lama", minutes: "{n} menit", kind: "Jenis angka", kinds: { whole: "Bilangan bulat", decimal: "Dengan desimal", mixed: "Campuran" },
      start: "Waktu mulai berjalan saat Anda mengetik angka pertama.", stop: "Tekan Esc untuk mengulang.", numLock: "Num Lock mati, jadi keypad hanya menggerakkan kursor. Tekan Num Lock sekali.", left: "Sisa detik", accuracy: "Akurasi", entries: "Jumlah yang benar", asWpm: "Setara WPM", best: "Terbaik Anda", missed: "Angka yang salah",
      topRow: "Anda lebih banyak memakai angka di atas huruf. Yang dimaksud lowongan kerja dengan kecepatan angka biasanya keypad numerik di sebelah kanan.", again: "Ulangi", total: "Total",
    },
    hand: ["Letak jari", "Letakkan tangan kanan di baris tengah: telunjuk di 4, jari tengah di 5, jari manis di 6. Tombol 5 punya tonjolan kecil, jadi bisa ditemukan tanpa melihat. Dari situ setiap jari mengurus kolomnya sendiri. Telunjuk menekan 1, 4, dan 7, jari tengah 2, 5, dan 8, jari manis 3, 6, 9, dan tanda desimal. Ibu jari menekan 0. Kelingking menekan Enter dan tanda tambah."],
    kph: ["Apa itu KPH", "KPH adalah singkatan dari keystrokes per hour, yaitu ketukan per jam. Entri data diukur dengan satuan ini karena angka tidak punya kata yang bisa dihitung. Tes ini menghitung setiap angka yang benar, juga Enter jika seluruh jumlahnya benar, lalu mengubah hasilnya menjadi satu jam. Bagi KPH dengan 60 untuk mendapat ketukan per menit, atau dengan 300 untuk mendapat WPM."],
    table: ["KPH", "Ketukan per menit", "WPM"],
    good: ["Berapa kecepatan yang bagus?", [`Banyak situs menyebut angka rata-rata tanpa sumber. Kami tidak menemukan rata-rata yang jelas asalnya. Berikut dua angka yang bisa Anda periksa sendiri. Negara bagian Ohio di Amerika Serikat meminta <a href="${OHIO}">paling sedikit 10.000 ketukan bersih per jam</a> dari petugas entri datanya (bahasa Inggris). Lembaga keselamatan kerja OSHA menulis bahwa orang yang mahir dengan mudah <a href="${OSHA}">melewati 18.000 ketukan per jam</a> (bahasa Inggris).`, "Kedua angka itu untuk keyboard biasa. Deretan angka acak lebih sulit daripada teks, jadi bandingkan dulu dengan hasil Anda yang terakhir."]],
    faster: ["Cara menjadi lebih cepat", ["Tangan tetap di 4, 5, dan 6. Setelah menjangkau tombol lain, kembalilah ke sana.", "Baca seluruh jumlah sebelum mengetiknya. Kalau dibaca satu per satu, mata harus bolak-balik.", "Akurasi dulu. Di pekerjaan sungguhan, satu angka yang salah memakan waktu lebih banyak daripada sepuluh yang lambat.", "Perhatikan angka yang sering salah. Jika selalu angka yang sama, mungkin jarinya yang keliru.", "Berlatihlah juga dengan desimal. Jari manis perlu waktu untuk terbiasa dengan tanda desimal."]],
    faqTitle: "Pertanyaan tentang tes angka",
    faq: [
      ["Bisakah tes ini dikerjakan tanpa keypad numerik?", "Bisa, angka di atas huruf juga berfungsi. Tetapi hasilnya tidak bisa dibandingkan, karena gerakan tangannya berbeda. Keypad USB atau Bluetooth bisa dipasang ke laptop."],
      ["Mengapa tidak terjadi apa-apa saat saya menekan angka?", "Kemungkinan Num Lock mati. Dalam keadaan itu, tombolnya menggerakkan kursor. Tekan Num Lock sekali lalu coba lagi."],
      ["Mengapa jumlahnya ditulis tanpa titik ribuan?", "Karena Anda juga tidak mengetiknya. Program akuntansi menambahkan pemisah ribuan sendiri."],
      ["Apakah susunan angkanya sama dengan ponsel?", "Tidak. Di keypad komputer dan kalkulator, 7, 8, 9 ada di baris atas. Di ponsel, 1, 2, 3 yang ada di atas."],
    ],
  },
  zh: {
    title: "数字键盘练习：小键盘速度在线测试 | GOATTYPE",
    description: "免费的数字键盘练习。用小键盘输入金额，时长 1、3 或 5 分钟，测出每小时击键数（KPH）和准确率，还能看到自己常按错的数字。",
    h1: "数字键盘练习", intro: "用小键盘输入屏幕上的金额，每输完一个按回车。结束后可以看到速度（KPH）和准确率，输入过的数字会像小票一样留下来。",
    ui: {
      format: "zh-CN", time: "时长", minutes: "{n} 分钟", kind: "金额类型", kinds: { whole: "整数", decimal: "带小数", mixed: "混合" },
      start: "输入第一个数字，计时就开始。", stop: "按 Esc 重新开始。", numLock: "Num Lock 没有打开，小键盘现在只能移动光标。请按一次 Num Lock。", left: "剩余秒数", accuracy: "准确率", entries: "正确笔数", asWpm: "折合 WPM", best: "个人最佳", missed: "按错的数字",
      topRow: "你主要用了字母上方的数字键。招聘里说的数字录入速度，通常指右侧的小键盘。", again: "再来一次", total: "合计",
    },
    hand: ["手指怎么放", "右手放在中间一排：食指在 4，中指在 5，无名指在 6。5 上有一个小凸点，不用看也能找到。每根手指负责自己的一列：食指按 1、4、7，中指按 2、5、8，无名指按 3、6、9 和小数点。拇指按 0，小指按回车和加号。"],
    kph: ["KPH 是什么", "KPH 是 keystrokes per hour 的缩写，意思是每小时击键数。金额里没有“词”可数，所以数据录入常用这个单位。本测试统计正确输入的数字，整笔金额都对时再加上回车，然后换算成一小时。除以 60 就是每分钟击键数，除以 300 就是 WPM。"],
    table: ["KPH", "每分钟击键数", "WPM"],
    good: ["多快算快？", [`很多网站给出的平均值都没有注明出处，我们也没有找到可靠的来源。这里有两个可以自己核实的数字。美国俄亥俄州要求工资记录部门的数据录入员<a href="${OHIO}">每小时至少 10,000 次有效击键</a>（英文）。美国职业安全与健康管理局写道，熟练的打字员<a href="${OSHA}">很容易超过每小时 18,000 次</a>（英文）。`, "这两个数字说的都是普通键盘。随机的金额比文章难打，先和自己上一次的成绩比。"]],
    faster: ["怎样提高速度", ["手固定在 4、5、6 上，按完别的键马上回来。", "先把整个金额看完再输入。一位一位地看，眼睛要来回跑很多次。", "先求准，再求快。工作中改一个错误的金额，比慢慢输入十个还费时间。", "留意常按错的数字。如果总是同一个，多半是用错了手指。", "带小数的也要练。无名指按小数点需要时间适应。"]],
    faqTitle: "数字键盘的常见问题",
    faq: [
      ["没有小键盘也能测吗？", "可以，字母上方的数字键也能用。不过手的动作不一样，成绩不能直接比较。笔记本电脑可以外接 USB 或蓝牙小键盘。"],
      ["按小键盘没有反应怎么办？", "多半是 Num Lock 没有打开。这时按键只会移动光标。按一次 Num Lock 再试。"],
      ["小键盘和手机的数字排列一样吗？", "不一样。电脑小键盘和计算器从上往下是 7、8、9，手机从上往下是 1、2、3。"],
      ["金额为什么没有千位分隔符？", "因为输入时也不用打。财务软件会自动加上。"],
    ],
  },
  ja: {
    title: "テンキー練習｜速さ（KPH）と正確率を無料で測定【GOATTYPE】",
    description: "無料のテンキー練習。1分・3分・5分で金額を入力し、1時間あたりの打鍵数（KPH）と正確率を測れます。指の置き方や、まちがえやすい数字もわかります。",
    h1: "テンキー練習", intro: "表示された金額をテンキーで入力し、1件ごとにEnterを押してください。速さ（KPH）と正確率がわかり、打った数字はレシートのように残ります。",
    ui: {
      format: "ja-JP", time: "時間", minutes: "{n}分", kind: "金額の種類", kinds: { whole: "整数", decimal: "小数あり", mixed: "まぜる" },
      start: "最初の数字を打つと、時計が動き出します。", stop: "Escで最初からやり直せます。", numLock: "Num Lockがオフになっています。Num Lockキーを1回押してください。", left: "残り（秒）", accuracy: "正確率", entries: "正しい件数", asWpm: "WPM換算", best: "自己ベスト", missed: "まちがえた数字",
      topRow: "おもに文字の上の数字キーを使いました。求人などで「テンキーの速さ」というときは、右側のテンキーを指します。", again: "もう一度", total: "合計",
    },
    hand: ["指の置き方", "右手を中段に置きます。人差し指が4、中指が5、薬指が6です。5には小さな出っぱりがあるので、見なくても位置がわかります。そこから、指ごとに縦の列を受け持ちます。人差し指は1・4・7、中指は2・5・8、薬指は3・6・9と小数点。0は親指、Enterと＋は小指で押します。"],
    kph: ["KPHとは", "KPHは keystrokes per hour の略で、1時間あたりの打鍵数です。金額には「単語」がないので、データ入力ではこの単位がよく使われます。このテストでは、正しく打てた数字と、金額が全部合っていたときのEnterを数え、1時間分に直しています。60で割ると、1分あたりの打鍵数（打/分）になります。"],
    table: ["KPH", "打/分", "WPM"],
    good: ["どのくらい打てれば速い？", [`日本のテンキー入力について、出典のはっきりした平均値は見つかりませんでした。自分で確かめられる数字を2つ紹介します。アメリカのオハイオ州は、賃金記録部門のデータ入力担当者に<a href="${OHIO}">1時間10,000打以上</a>を求めています（英語）。アメリカの労働安全衛生局（OSHA）は、熟練した人なら<a href="${OSHA}">1時間18,000打を楽に超える</a>と書いています（英語）。`, "どちらもふつうのキーボードでの数字です。ばらばらの金額は、文章より打ちにくいもの。まずは前回の自分とくらべてみてください。"]],
    faster: ["速くなるコツ", ["手は4・5・6の上に固定し、遠くのキーを押したらすぐに戻す。", "金額は、打つ前に全部読む。1桁ずつ見ると、目が何度も往復します。", "速さより先に正確さ。仕事では、1件のまちがいを直すほうが時間がかかります。", "まちがえた数字を確認する。いつも同じ数字なら、ちがう指で押しているのかもしれません。", "小数ありでも練習する。小数点を薬指で押すのは、慣れるまで時間がかかります。"]],
    faqTitle: "テンキー練習のよくある質問",
    faq: [
      ["テンキーがないパソコンでも測れますか？", "文字の上にある数字キーでも入力できます。ただし手の動きがちがうので、結果はくらべられません。USBやBluetoothのテンキーをつなげば、ノートパソコンでも練習できます。"],
      ["テンキーを押しても反応しません。", "Num Lockがオフになっている可能性があります。その場合、数字ではなくカーソルが動きます。Num Lockキーを1回押してから、もう一度試してください。"],
      ["電卓と数字の並びは同じですか？", "同じです。パソコンのテンキーも電卓も、下から1・2・3、4・5・6、7・8・9と並びます。電話は上から1・2・3なので逆です。"],
      ["金額にカンマがないのはなぜですか？", "入力するときにカンマは打たないからです。会計ソフトや表計算ソフトが、あとから自動で付けてくれます。"],
    ],
  },
};
