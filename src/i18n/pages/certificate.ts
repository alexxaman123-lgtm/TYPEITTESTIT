/** Words used by the certificate tool and on the sheet itself. `{acc}`, `{n}`, `{min}` (with its unit), `{lang}` and `{cpm}` are filled in. */
export interface CertificateUi {
  title: string; name: string; note: string; result: string; print: string; save: string; sample: string; toTest: string; sampleAlt: string; alt: string; news: string; make: string; file: string;
  sheet: { kind: string; yourName: string; typed: string; unit: string; line: string; strokes: string; rule: string; place: string };
}
export interface CertificateCopy {
  title: string; description: string; h1: string; lede: string; also: string[]; features: string[]; ui: CertificateUi;
  says: [string, string]; worth: [string, string[]]; tips: [string, string[]]; faqTitle: string; faq: Array<[string, string]>; cta: Array<[label: string, path: string]>;
}
export const CERTIFICATE_LOCALES = ["en", "es", "fr", "pt", "id"] as const;
export type CertificateLocale = (typeof CERTIFICATE_LOCALES)[number];

const CALHR = "https://calcareers.ca.gov/CalHRPublic/GeneralInfo/TypingCertification.aspx";

export const CERTIFICATE: Record<CertificateLocale, CertificateCopy> = {
  en: {
    title: "Typing Certificate: Free 5 Minute Typing Test | GOATTYPE",
    description: "Take a free 5 minute typing test and get a certificate with your WPM and accuracy. Print it or save it as a PDF. No sign-up, and your name stays on your device.",
    h1: "Typing test with certificate", lede: "Type for five minutes. With 95% accuracy or better, you can put your name on a certificate and print it or save it as a PDF.",
    also: ["Typing certificate", "5 minute typing test"], features: ["5 minute typing test", "Certificate with WPM and accuracy", "Print or save as PDF"],
    ui: {
      title: "Your certificate", name: "Your name", note: "It is only written on the picture. We don't save or send it.", result: "Result", print: "Print or save as PDF", save: "Download picture",
      sample: "This is what it looks like. Finish a test of one minute or longer with at least 95% accuracy, and your own result appears here.", toTest: "Go to the test", sampleAlt: "Sample certificate", alt: "Certificate: {wpm} words per minute", news: "{wpm} WPM with {acc}% accuracy.", make: "Make the certificate", file: "typing-certificate",
      sheet: { kind: "Typing certificate", yourName: "Your name", typed: "typed", unit: "words per minute", line: "with {acc}% accuracy in a {n} minute {lang} test", strokes: "That is {cpm} correct characters per minute.", rule: "Five characters are one word, and only correct words count.", place: "Taken without supervision on typeittestit.com" },
    },
    says: ["What the certificate says", "Your name, your speed in words per minute, your accuracy, the length and language of the test, and the date. Speed is counted the way most tests do it: five characters make one word, spaces included, and only words that are right in the end count. A certificate is available from 95% accuracy, because speed without accuracy is no use to anyone."],
    worth: ["What it is worth", ["It shows what you can do, but it proves nothing. You took the test alone, and you typed the name yourself. For many applications that is fine as a first impression, and the employer will test you again anyway.", `Some public employers need more. The State of California, for example, <a href="${CALHR}">only accepts certificates</a> from tests that were at least five minutes long and supervised, in person or by video, with a minimum of 40 WPM. Temp agencies, adult schools and job centres often offer such tests. Use this page to find out whether you would pass before you pay for one.`]],
    tips: ["How to get a good result", ["Take a shorter test first to warm up. Cold fingers cost a few words.", "Start a little slower than you could. Five minutes are long, and most people are quickest in the first one.", "Correct a mistake while you are still in the word. Once you have pressed the space bar, let it go.", "Take the test two or three times on different days and use the result you can repeat."]],
    faqTitle: "Questions about the certificate",
    faq: [
      ["Is the certificate really free?", "Yes. There is no charge, no account and no watermark. It is drawn in your browser from your own result."],
      ["Will an employer accept it?", "That is up to them. As a first impression it can help. If the job requires a supervised certificate, this one won't do, because nobody watched you take the test, and the sheet says so. Ask before you apply."],
      ["How long should the test be?", "Five minutes, if it is for a job. That is the length employers usually name, and it shows that you can hold your speed. Shorter tests of one, two or three minutes work too, and the length is printed on the sheet."],
      ["Which result is on the certificate?", "Your best five minute test at first. You can pick any other result from this device, as long as it lasted at least a minute and reached 95% accuracy."],
      ["Does it expire?", "Not here. But a speed from three years ago says little about today, so take a new test before you send it. The date is on the sheet."],
    ],
    cta: [["Prepare for a job typing test", "/blog/typing-test-for-job-interview/"], ["Learn touch typing", "/typing-practice/"]],
  },
  es: {
    title: "Certificado de mecanografía gratis: test online | GOATTYPE",
    description: "Haz un examen de mecanografía online de 5 minutos y consigue un certificado gratis con tus WPM, tus pulsaciones por minuto y tu precisión. Sin registro.",
    h1: "Examen de mecanografía con certificado", lede: "Escribe durante cinco minutos. Con un 95 % de precisión o más, puedes poner tu nombre en un certificado, imprimirlo o guardarlo en PDF.",
    also: ["Certificado de mecanografía", "Examen de mecanografía online"], features: ["Examen de mecanografía de 5 minutos", "Certificado con WPM, pulsaciones y precisión", "Imprimir o guardar en PDF"],
    ui: {
      title: "Tu certificado", name: "Tu nombre", note: "Solo se escribe en la imagen. No lo guardamos ni lo enviamos.", result: "Resultado", print: "Imprimir o guardar en PDF", save: "Descargar imagen",
      sample: "Así queda. Termina un test de un minuto o más con al menos un 95 % de precisión y aquí aparecerá tu propio resultado.", toTest: "Ir al test", sampleAlt: "Certificado de ejemplo", alt: "Certificado: {wpm} palabras por minuto", news: "{wpm} WPM con un {acc} % de precisión.", make: "Crear el certificado", file: "certificado-mecanografia",
      sheet: { kind: "Certificado de mecanografía", yourName: "Tu nombre", typed: "ha escrito", unit: "palabras por minuto", line: "con un {acc} % de precisión en un test de {min} en {lang}", strokes: "Equivale a {cpm} pulsaciones correctas por minuto.", rule: "Cinco caracteres son una palabra, y solo cuentan las palabras correctas.", place: "Hecho sin supervisión en typeittestit.com" },
    },
    says: ["Qué pone en el certificado", "Tu nombre, tu velocidad en palabras y en pulsaciones por minuto, tu precisión, la duración y el idioma del test y la fecha. La velocidad se calcula como en la mayoría de los tests: cinco caracteres son una palabra, espacios incluidos, y solo cuentan las palabras que quedan bien escritas."],
    worth: ["Para qué sirve y para qué no", ["Demuestra lo que sabes hacer, pero no es un título oficial. Has hecho el examen a solas y el nombre lo has puesto tú. Como carta de presentación para una oferta de oficina suele bastar, y la empresa te hará su propia prueba de todos modos.", "Si unas bases de oposición o una convocatoria piden un certificado oficial, necesitas el de una academia u organismo reconocido, con examen presencial. Usa esta página para comprobar si estás en el nivel que piden antes de pagar uno."]],
    tips: ["Cómo conseguir un buen resultado", ["Calienta antes con un test corto. Con los dedos fríos se pierden palabras.", "Empieza un poco más despacio de lo que podrías. Cinco minutos son largos y casi todo el mundo va más rápido en el primero.", "Corrige el error mientras sigas en la misma palabra. Si ya has pulsado el espacio, déjalo.", "Repite el examen dos o tres días distintos y quédate con el resultado que puedas repetir."]],
    faqTitle: "Preguntas sobre el certificado",
    faq: [
      ["¿El certificado es gratis de verdad?", "Sí. No se paga nada, no hace falta cuenta y no lleva marca de agua. Se dibuja en tu navegador con tu propio resultado."],
      ["¿Es un certificado oficial?", "No. Nadie te ha visto hacer el examen, y la hoja lo dice. Si en tu convocatoria piden un certificado oficial, pregunta qué centros aceptan."],
      ["¿Puedo hacer el examen sin acentos?", "Sí. Abre «Ajustes» encima del test y marca «Sin acentos», o «Sin mayúsculas ni puntuación» si tu prueba es así."],
      ["¿Cuántas pulsaciones por minuto piden?", "Depende de la convocatoria. Para comparar, multiplica tus WPM por cinco: 40 WPM son 200 pulsaciones por minuto. Ten en cuenta que algunas pruebas restan pulsaciones por cada error."],
      ["¿Qué resultado aparece en la hoja?", "Al principio, el mejor de tus tests de cinco minutos. Puedes elegir cualquier otro de este dispositivo, siempre que dure al menos un minuto y llegue al 95 % de precisión."],
    ],
    cta: [["Curso de mecanografía", "/es/typing-practice/"], ["Test en inglés", "/es/english-typing/"]],
  },
  fr: {
    title: "Certificat de dactylographie gratuit en ligne | GOATTYPE",
    description: "Passez un test de dactylographie en ligne de 5 minutes et obtenez un certificat gratuit avec votre vitesse de frappe et votre précision. Sans inscription.",
    h1: "Test de dactylographie avec certificat", lede: "Tapez pendant cinq minutes. À partir de 95 % de précision, vous pouvez mettre votre nom sur un certificat, l'imprimer ou l'enregistrer en PDF.",
    also: ["Certificat de dactylographie", "Test de dactylographie en ligne"], features: ["Test de dactylographie de 5 minutes", "Certificat avec vitesse et précision", "Impression ou PDF"],
    ui: {
      title: "Votre certificat", name: "Votre nom", note: "Il est seulement écrit sur l'image. Nous ne l'enregistrons pas et ne l'envoyons pas.", result: "Résultat", print: "Imprimer ou enregistrer en PDF", save: "Télécharger l'image",
      sample: "Voici à quoi il ressemble. Terminez un test d'une minute ou plus avec au moins 95 % de précision, et votre propre résultat apparaît ici.", toTest: "Aller au test", sampleAlt: "Exemple de certificat", alt: "Certificat : {wpm} mots par minute", news: "{wpm} WPM avec {acc} % de précision.", make: "Créer le certificat", file: "certificat-dactylographie",
      sheet: { kind: "Certificat de dactylographie", yourName: "Votre nom", typed: "a tapé", unit: "mots par minute", line: "avec {acc} % de précision, test de {min} en {lang}", strokes: "Soit {cpm} caractères corrects par minute.", rule: "Cinq caractères font un mot, et seuls les mots corrects comptent.", place: "Test passé sans surveillance sur typeittestit.com" },
    },
    says: ["Ce que dit le certificat", "Votre nom, votre vitesse en mots et en caractères par minute, votre précision, la durée et la langue du test, et la date. La vitesse est calculée comme dans la plupart des tests : cinq caractères font un mot, espaces compris, et seuls les mots justes à la fin comptent."],
    worth: ["Ce qu'il vaut", ["Il montre ce que vous savez faire, mais ce n'est pas un diplôme. Le test s'est fait sans surveillance, et c'est vous qui avez écrit le nom. Pour une première candidature, cela suffit souvent, et l'employeur fera de toute façon passer son propre test.", "Si un concours ou une offre exige une certification reconnue, il vous faut celle d'un organisme agréé, avec un examen surveillé. Servez-vous de cette page pour savoir si vous avez le niveau avant de payer."]],
    tips: ["Comment obtenir un bon résultat", ["Échauffez-vous avec un test court. Des doigts froids coûtent quelques mots.", "Commencez un peu moins vite que vous ne le pourriez. Cinq minutes, c'est long, et presque tout le monde va plus vite dans la première.", "Corrigez une faute tant que vous êtes dans le mot. Une fois l'espace tapé, continuez.", "Passez le test deux ou trois fois, à des jours différents, et gardez le résultat que vous savez refaire."]],
    faqTitle: "Questions sur le certificat",
    faq: [
      ["Le certificat est-il vraiment gratuit ?", "Oui. Rien à payer, pas de compte, pas de filigrane. Il est dessiné dans votre navigateur à partir de votre propre résultat."],
      ["Est-ce un certificat officiel ?", "Non. Personne ne vous a vu passer le test, et la feuille le précise. Si votre concours demande une certification, vérifiez quels organismes sont acceptés."],
      ["Puis-je passer le test sans accents ?", "Oui. Ouvrez « Réglages » au-dessus du test et cochez « Sans accents ». Les mots restent les mêmes, sans leurs signes."],
      ["Quel résultat figure sur la feuille ?", "D'abord le meilleur de vos tests de cinq minutes. Vous pouvez en choisir un autre sur cet appareil, s'il a duré au moins une minute et atteint 95 % de précision."],
      ["Le certificat expire-t-il ?", "Pas ici. Mais une vitesse vieille de trois ans dit peu de choses, alors refaites le test avant de l'envoyer. La date est sur la feuille."],
    ],
    cta: [["Apprendre à taper au clavier", "/fr/typing-practice/"], ["Test en anglais", "/fr/english-typing/"]],
  },
  pt: {
    title: "Certificado de digitação grátis: teste online | GOATTYPE",
    description: "Faça um teste de digitação online de 5 minutos e receba um certificado grátis com seus WPM, seus toques por minuto e sua precisão. Sem cadastro.",
    h1: "Teste de digitação com certificado", lede: "Digite por cinco minutos. Com 95% de precisão ou mais, você põe seu nome em um certificado e imprime ou salva em PDF.",
    also: ["Certificado de digitação", "Teste de digitação de 5 minutos"], features: ["Teste de digitação de 5 minutos", "Certificado com WPM, toques e precisão", "Imprimir ou salvar em PDF"],
    ui: {
      title: "Seu certificado", name: "Seu nome", note: "Ele só é escrito na imagem. Não guardamos nem enviamos.", result: "Resultado", print: "Imprimir ou salvar em PDF", save: "Baixar imagem",
      sample: "É assim que ele fica. Termine um teste de um minuto ou mais com pelo menos 95% de precisão, e o seu resultado aparece aqui.", toTest: "Ir para o teste", sampleAlt: "Certificado de exemplo", alt: "Certificado: {wpm} palavras por minuto", news: "{wpm} WPM com {acc}% de precisão.", make: "Criar o certificado", file: "certificado-digitacao",
      sheet: { kind: "Certificado de digitação", yourName: "Seu nome", typed: "digitou", unit: "palavras por minuto", line: "com {acc}% de precisão em um teste de {min} em {lang}", strokes: "São {cpm} toques corretos por minuto.", rule: "Cinco caracteres são uma palavra, e só contam as palavras corretas.", place: "Feito sem supervisão em typeittestit.com" },
    },
    says: ["O que está no certificado", "Seu nome, sua velocidade em palavras e em toques por minuto, sua precisão, a duração e o idioma do teste e a data. A velocidade é calculada como na maioria dos testes: cinco caracteres são uma palavra, contando os espaços, e só valem as palavras que ficaram certas."],
    worth: ["Para que serve e para que não serve", ["Ele mostra o que você sabe fazer, mas não é um documento oficial. Ninguém acompanhou o teste, e o nome foi escrito por você. Para um primeiro contato com uma empresa costuma bastar, e ela vai aplicar a própria prova de qualquer jeito.", "Se o edital de um concurso ou uma vaga pedir certificado reconhecido, você precisa do certificado de uma escola ou instituição, com prova presencial. Use esta página para saber se já está no nível pedido antes de pagar por um curso."]],
    tips: ["Como conseguir um bom resultado", ["Aqueça com um teste curto. Dedos frios custam algumas palavras.", "Comece um pouco mais devagar do que você consegue. Cinco minutos são longos, e quase todo mundo é mais rápido no primeiro.", "Corrija o erro enquanto ainda está na palavra. Depois do espaço, siga em frente.", "Faça o teste em dois ou três dias diferentes e use o resultado que você consegue repetir."]],
    faqTitle: "Perguntas sobre o certificado",
    faq: [
      ["O certificado é grátis mesmo?", "É. Não há nada a pagar, não precisa de conta e não tem marca d'água. Ele é desenhado no seu navegador com o seu próprio resultado."],
      ["Ele vale para concurso?", "Não como documento oficial, porque ninguém viu você fazer a prova, e a folha diz isso. Nos concursos com prova de digitação, o que conta é a prova aplicada pela banca. Aqui você treina para ela."],
      ["Posso fazer o teste sem acento e sem pontuação?", "Pode. Abra “Ajustes” acima do teste e marque “Sem acentos” e “Sem maiúsculas nem pontuação”."],
      ["O que são toques líquidos?", "São os toques que sobram depois de descontar os erros. Cada edital tem a sua regra de desconto, então leia com atenção. Aqui, uma palavra com erro simplesmente não conta."],
      ["Qual resultado aparece na folha?", "No começo, o melhor dos seus testes de cinco minutos. Você pode escolher qualquer outro deste aparelho, desde que tenha durado pelo menos um minuto e chegado a 95% de precisão."],
    ],
    cta: [["Curso de digitação", "/pt/typing-practice/"], ["Teste em inglês", "/pt/english-typing/"]],
  },
  id: {
    title: "Tes mengetik dengan sertifikat gratis | GOATTYPE",
    description: "Ikuti tes mengetik 5 menit dan dapatkan sertifikat mengetik gratis berisi WPM, ketukan per menit, dan akurasi Anda. Bisa dicetak atau disimpan sebagai PDF.",
    h1: "Tes mengetik dengan sertifikat", lede: "Mengetiklah selama lima menit. Dengan akurasi 95% atau lebih, Anda bisa menulis nama pada sertifikat, lalu mencetaknya atau menyimpannya sebagai PDF.",
    also: ["Sertifikat mengetik", "Sertifikat mengetik 10 jari", "Tes mengetik 5 menit"], features: ["Tes mengetik 5 menit", "Sertifikat berisi WPM, ketukan, dan akurasi", "Cetak atau simpan sebagai PDF"],
    ui: {
      title: "Sertifikat Anda", name: "Nama Anda", note: "Nama hanya ditulis pada gambar. Kami tidak menyimpan atau mengirimkannya.", result: "Hasil", print: "Cetak atau simpan sebagai PDF", save: "Unduh gambar",
      sample: "Beginilah tampilannya. Selesaikan tes minimal satu menit dengan akurasi paling sedikit 95%, dan hasil Anda akan muncul di sini.", toTest: "Ke tes", sampleAlt: "Contoh sertifikat", alt: "Sertifikat: {wpm} kata per menit", news: "{wpm} WPM dengan akurasi {acc}%.", make: "Buat sertifikat", file: "sertifikat-mengetik",
      sheet: { kind: "Sertifikat mengetik", yourName: "Nama Anda", typed: "mengetik", unit: "kata per menit", line: "dengan akurasi {acc}% dalam tes {min} berbahasa {lang}", strokes: "Setara dengan {cpm} ketukan benar per menit.", rule: "Lima karakter dihitung satu kata, dan hanya kata yang benar yang dihitung.", place: "Dikerjakan tanpa pengawas di typeittestit.com" },
    },
    says: ["Isi sertifikat", "Nama, kecepatan dalam kata dan ketukan per menit, akurasi, lama dan bahasa tes, serta tanggalnya. Kecepatan dihitung seperti pada kebanyakan tes: lima karakter adalah satu kata, termasuk spasi, dan hanya kata yang akhirnya benar yang dihitung."],
    worth: ["Apa gunanya", ["Sertifikat ini menunjukkan kemampuan Anda, tetapi bukan dokumen resmi. Anda mengerjakan tes sendiri dan menulis nama sendiri. Untuk melengkapi lamaran kerja biasanya cukup, dan perusahaan tetap akan memberi tes sendiri.", "Jika lowongan meminta sertifikat resmi, Anda memerlukan sertifikat dari lembaga kursus atau lembaga sertifikasi dengan ujian yang diawasi. Pakailah halaman ini untuk memeriksa apakah kecepatan Anda sudah cukup sebelum membayar."]],
    tips: ["Cara mendapat hasil yang bagus", ["Lakukan pemanasan dengan tes pendek. Jari yang kaku membuat beberapa kata hilang.", "Mulailah sedikit lebih pelan dari kemampuan Anda. Lima menit itu lama, dan kebanyakan orang paling cepat di menit pertama.", "Perbaiki kesalahan selagi masih di kata yang sama. Kalau spasi sudah ditekan, lanjutkan saja.", "Ulangi tes pada dua atau tiga hari yang berbeda dan pakai hasil yang bisa Anda ulangi."]],
    faqTitle: "Pertanyaan tentang sertifikat",
    faq: [
      ["Apakah sertifikatnya benar-benar gratis?", "Ya. Tidak ada biaya, tidak perlu akun, dan tidak ada tanda air. Sertifikat dibuat di browser Anda dari hasil Anda sendiri."],
      ["Apakah ini sertifikat resmi?", "Bukan. Tidak ada yang mengawasi tes Anda, dan itu tertulis pada lembarnya. Tanyakan dulu kepada perusahaan sertifikat apa yang mereka terima."],
      ["Berapa WPM untuk pekerjaan kantor?", "Setiap perusahaan punya syarat sendiri. Sebagai pembanding, rata-rata dalam penelitian terhadap 168.000 orang adalah 52 WPM, atau 260 ketukan per menit."],
      ["Hasil mana yang muncul di sertifikat?", "Mula-mula hasil terbaik dari tes lima menit Anda. Anda bisa memilih hasil lain di perangkat ini, asalkan tesnya minimal satu menit dan akurasinya 95%."],
      ["Apakah harus mengetik 10 jari?", "Tidak, yang dinilai hanya hasilnya. Tetapi dengan sepuluh jari kecepatan lebih mudah dipertahankan selama lima menit. Mulailah dari <a href=\"/id/typing-practice/\">kursus mengetik 10 jari</a>."],
    ],
    cta: [["Belajar mengetik 10 jari", "/id/typing-practice/"], ["Tes bahasa Inggris", "/id/english-typing/"]],
  },
};
