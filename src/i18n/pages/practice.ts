import type { Locale } from "../../lib/i18n";

/** Words used while practising. */
export interface PracticeUi {
  lesson: string; newKeys: string;
  /** Lessons that are not about a few keys: special letters, whole sentences, numbers. */
  names: { accents: string; sentences: string; numbers: string };
  start: string; next: string; again: string;
  /** What to do now, after one, two or three stars. */
  verdict: [string, string, string];
  accuracy: string; mistakes: string; repeat: string;
  /** Thumb, then index to little finger, left hand first. */
  fingers: [string, string, string, string, string, string, string, string, string];
  progress: string; summit: string; needKeys: string;
}
export interface PracticeCopy {
  nav: string; title: string; description: string; h1: string; intro: string; ui: PracticeUi;
  works: [string, string]; hands: [string, string]; rules: [string, string[]];
  plan: [title: string, lesson: string, keys: string, words: string];
  faqTitle: string; faq: Array<[string, string]>;
}

const STUDY = "https://userinterfaces.aalto.fi/how-we-type/";

/** `{n}` is the number of lessons, `{f}` and `{j}` are the two keys with the bumps. */
export const PRACTICE: Record<Locale, PracticeCopy> = {
  en: {
    nav: "Practice", title: "Typing Practice: Free Touch Typing Lessons | GOATTYPE",
    description: "Learn touch typing in {n} free lessons. Each one adds a few keys, shows you the right finger on a 3D keyboard and uses real words you can already type.",
    h1: "Typing practice", intro: "Learn to type without looking. Every lesson adds a few keys, and the hands on the keyboard show you which finger to use.",
    ui: {
      lesson: "Lesson {n}", newKeys: "New keys", names: { accents: "Special letters", sentences: "Whole sentences", numbers: "Numbers" },
      start: "Rest your index fingers on {f} and {j}. Then press the key that lights up.", next: "Next lesson", again: "Once more",
      verdict: ["Finished. Go a little slower next time and aim for 95%.", "Good. One more round and it will stick.", "Clean. Your fingers know these keys now."],
      accuracy: "Accuracy", mistakes: "Mistakes", repeat: "Worth repeating",
      fingers: ["thumb", "left index finger", "left middle finger", "left ring finger", "left little finger", "right index finger", "right middle finger", "right ring finger", "right little finger"],
      progress: "{a} of {n} lessons climbed", summit: "That was the summit. Now see how fast you are in the test.", needKeys: "The lessons need a real keyboard. On a tablet you can connect one by Bluetooth.",
    },
    works: ["How the course works", "There are {n} lessons. The first one teaches four keys, and each one after that adds a few more. The words only use keys you have already met, so nothing takes you by surprise. If you press the wrong key, the course waits until you find the right one. Your progress stays in this browser. You don't need an account."],
    hands: ["Which finger presses which key", "Your index fingers rest on {f} and {j}. You can find both without looking, because they have a small bump. From there, every finger looks after its own columns. After each key it goes back to where it came from."],
    rules: ["How to practise so that it sticks", ["Look at the screen, not at your hands. If you can't resist, lay a tea towel over them.", "Type slowly enough to make almost no mistakes. Your fingers remember wrong movements just as well as right ones.", "Ten minutes a day are worth more than an hour on Sunday.", "Go on to the next lesson from 95% accuracy. Below that, do the same one again.", "Stop when the mistakes start to pile up. Tired fingers learn the wrong things."]],
    plan: ["All lessons", "Lesson", "New keys", "Words you will type"],
    faqTitle: "Questions about learning to type",
    faq: [
      ["How long does it take to learn touch typing?", "That depends on how often you practise, so nobody can promise you a date. Where the keys are comes first. Being as fast as you were before takes longer, and for a while you will be slower. Take a one-minute test once a week and you can watch the curve turn."],
      ["Do I really need all ten fingers?", `No. Researchers at Aalto University filmed how people type and found that <a href="${STUDY}">self-taught typists can be as fast as trained ones</a>. The quick ones keep their hands still and always use the same finger for the same key. Ten fingers are simply the easiest way to get there without looking.`],
      ["Why are the first lessons so odd?", "Because four keys don't make any words. It gets better with every lesson, and from the fourth on nearly everything you type is a real word."],
      ["Which keyboard layout does the course use?", "The one you have. Chrome and Edge can tell us what is printed on your keys. In other browsers you get the usual layout for the language of this page."],
    ],
  },
  es: {
    nav: "Practicar", title: "Curso de mecanografía gratis: aprende a escribir | GOATTYPE",
    description: "Aprende mecanografía con {n} lecciones gratis. Cada una añade unas pocas teclas, te muestra el dedo correcto en un teclado 3D y usa palabras reales.",
    h1: "Curso de mecanografía", intro: "Aprende a escribir sin mirar el teclado. Cada lección añade unas pocas teclas y las manos te muestran qué dedo usar.",
    ui: {
      lesson: "Lección {n}", newKeys: "Teclas nuevas", names: { accents: "Letras con tilde", sentences: "Frases enteras", numbers: "Números" },
      start: "Apoya los índices en {f} y {j}. Después pulsa la tecla que se ilumina.", next: "Siguiente lección", again: "Otra vez",
      verdict: ["Terminada. La próxima vez ve más despacio y busca el 95 %.", "Bien. Una ronda más y no se te olvida.", "Impecable. Tus dedos ya conocen estas teclas."],
      accuracy: "Precisión", mistakes: "Errores", repeat: "Conviene repetir",
      fingers: ["pulgar", "índice izquierdo", "corazón izquierdo", "anular izquierdo", "meñique izquierdo", "índice derecho", "corazón derecho", "anular derecho", "meñique derecho"],
      progress: "{a} de {n} lecciones superadas", summit: "Has llegado a la cima. Ahora mide tu velocidad en el test.", needKeys: "Las lecciones necesitan un teclado de verdad. En una tableta puedes conectar uno por Bluetooth.",
    },
    works: ["Cómo funciona el curso", "Son {n} lecciones. La primera enseña cuatro teclas y cada una de las siguientes añade unas pocas más. Las palabras solo usan teclas que ya conoces, así que no hay sorpresas. Si te equivocas, el curso espera hasta que encuentres la tecla correcta. Tu progreso se guarda en este navegador, sin cuenta."],
    hands: ["Qué dedo pulsa cada tecla", "Los índices descansan en {f} y {j}. Las encuentras sin mirar porque tienen un pequeño relieve. Desde ahí, cada dedo se ocupa de sus propias columnas y después de cada tecla vuelve a su sitio. En el teclado español, el meñique derecho descansa sobre la ñ."],
    rules: ["Cómo practicar para que funcione", ["Mira la pantalla, no las manos. Si no lo puedes evitar, tápalas con un paño.", "Escribe tan despacio que casi no falles. Los dedos memorizan los errores igual de bien que los aciertos.", "Diez minutos al día valen más que una hora el domingo.", "Pasa a la siguiente lección a partir del 95 % de precisión. Por debajo, repite la misma.", "Para cuando empiecen a acumularse los errores. Con los dedos cansados se aprende mal."]],
    plan: ["Todas las lecciones", "Lección", "Teclas nuevas", "Palabras que escribirás"],
    faqTitle: "Preguntas sobre aprender mecanografía",
    faq: [
      ["¿Cuánto se tarda en aprender mecanografía?", "Depende de cuánto practiques, así que nadie puede prometerte una fecha. Primero aprendes dónde están las teclas. Volver a tu velocidad de antes lleva más tiempo, y durante una temporada irás más lento. Haz un test de un minuto a la semana y verás cómo cambia la curva."],
      ["¿De verdad hacen falta los diez dedos?", `No. Un equipo de la Universidad Aalto grabó cómo escribe la gente y vio que <a href="${STUDY}">quienes aprendieron por su cuenta pueden ser tan rápidos como quienes hicieron un curso</a>. Los rápidos mueven poco las manos y usan siempre el mismo dedo para la misma tecla. Los diez dedos son, sencillamente, el camino más fácil para escribir sin mirar.`],
      ["¿Por qué las primeras lecciones son tan raras?", "Porque con cuatro teclas no sale ninguna palabra. Mejora en cada lección y desde la cuarta casi todo son palabras de verdad."],
      ["¿Qué distribución de teclado usa el curso?", "La tuya. Chrome y Edge pueden decirnos qué hay impreso en tus teclas. En otros navegadores se usa el teclado español."],
      ["¿El curso da un certificado?", "El curso no, pero el <a href=\"/es/typing-certificate/\">examen de mecanografía</a> sí: cinco minutos, gratis y listo para imprimir. No es un certificado oficial."],
    ],
  },
  de: {
    nav: "Üben", title: "10-Finger-Schreiben lernen: kostenloser Tippkurs | GOATTYPE",
    description: "Lerne das 10-Finger-System in {n} kostenlosen Lektionen. Jede bringt neue Tasten und zeigt dir auf einer 3D-Tastatur den richtigen Finger. Mit echten Wörtern.",
    h1: "10-Finger-Schreiben lernen", intro: "Lerne blind zu tippen. Jede Lektion bringt ein paar Tasten dazu, und die Hände auf der Tastatur zeigen dir den richtigen Finger.",
    ui: {
      lesson: "Lektion {n}", newKeys: "Neue Tasten", names: { accents: "Das ß", sentences: "Ganze Sätze", numbers: "Zahlen" },
      start: "Lege die Zeigefinger auf {f} und {j}. Dann drück die Taste, die leuchtet.", next: "Nächste Lektion", again: "Noch einmal",
      verdict: ["Geschafft. Tipp beim nächsten Mal etwas langsamer und peil 95 % an.", "Gut. Noch eine Runde, dann sitzt es.", "Sauber. Deine Finger kennen diese Tasten jetzt."],
      accuracy: "Genauigkeit", mistakes: "Fehler", repeat: "Lohnt sich zu wiederholen",
      fingers: ["Daumen", "linker Zeigefinger", "linker Mittelfinger", "linker Ringfinger", "linker kleiner Finger", "rechter Zeigefinger", "rechter Mittelfinger", "rechter Ringfinger", "rechter kleiner Finger"],
      progress: "{a} von {n} Lektionen geschafft", summit: "Das war der Gipfel. Jetzt miss im Test, wie schnell du bist.", needKeys: "Für die Lektionen brauchst du eine echte Tastatur. An ein Tablet kannst du eine per Bluetooth anschließen.",
    },
    works: ["So funktioniert der Kurs", "Es gibt {n} Lektionen. Die erste bringt dir vier Tasten bei, jede weitere legt ein paar dazu. Die Wörter bestehen nur aus Tasten, die du schon kennst, also überrascht dich nichts. Drückst du daneben, wartet der Kurs, bis du die richtige Taste findest. Dein Fortschritt bleibt in diesem Browser, ganz ohne Konto."],
    hands: ["Welcher Finger drückt welche Taste?", "Deine Zeigefinger liegen auf {f} und {j}. Beide findest du blind, denn sie haben eine kleine Erhebung. Die Grundreihe heißt asdf und jklö. Von dort aus kümmert sich jeder Finger um seine eigenen Spalten und kehrt nach jeder Taste an seinen Platz zurück."],
    rules: ["So übst du, damit es hängen bleibt", ["Schau auf den Bildschirm, nicht auf die Hände. Wenn du nicht widerstehen kannst, leg ein Geschirrtuch darüber.", "Tipp so langsam, dass du fast keine Fehler machst. Finger merken sich falsche Wege genauso gut wie richtige.", "Zehn Minuten am Tag bringen mehr als eine Stunde am Sonntag.", "Ab 95 % Genauigkeit geht es weiter. Darunter wiederhol lieber dieselbe Lektion.", "Hör auf, wenn sich die Fehler häufen. Müde Finger lernen das Falsche."]],
    plan: ["Alle Lektionen", "Lektion", "Neue Tasten", "Wörter, die du tippst"],
    faqTitle: "Fragen zum Tippenlernen",
    faq: [
      ["Wie lange dauert es, bis ich das 10-Finger-System kann?", "Das hängt davon ab, wie oft du übst, deshalb kann dir niemand ein Datum versprechen. Zuerst weißt du, wo die Tasten liegen. Bis du wieder so schnell bist wie vorher, dauert es länger, und eine Weile bist du langsamer. Mach einmal pro Woche einen Test über eine Minute, dann siehst du, wann die Kurve kippt."],
      ["Brauche ich wirklich alle zehn Finger?", `Nein. Forschende der Aalto-Universität haben Menschen beim Tippen gefilmt und festgestellt, dass <a href="${STUDY}">Autodidakten so schnell sein können wie geschulte Schreiber</a>. Die Schnellen halten die Hände ruhig und nehmen für dieselbe Taste immer denselben Finger. Mit zehn Fingern kommt man nur am einfachsten dahin, nicht mehr hinzusehen.`],
      ["Warum sind die ersten Lektionen so seltsam?", "Weil aus vier Tasten kein Wort entsteht. Mit jeder Lektion wird es besser, und ab der vierten tippst du fast nur noch echte Wörter."],
      ["Welche Tastaturbelegung nutzt der Kurs?", "Deine. Chrome und Edge können uns sagen, was auf deinen Tasten steht. In anderen Browsern gilt die deutsche Belegung QWERTZ."],
    ],
  },
  fr: {
    nav: "Leçons", title: "Apprendre à taper au clavier : cours gratuit | GOATTYPE",
    description: "Apprenez à taper à dix doigts en {n} leçons gratuites. Chacune ajoute quelques touches, montre le bon doigt sur un clavier 3D et utilise de vrais mots.",
    h1: "Apprendre à taper au clavier", intro: "Apprenez à taper sans regarder vos mains. Chaque leçon ajoute quelques touches, et les mains sur le clavier vous montrent quel doigt utiliser.",
    ui: {
      lesson: "Leçon {n}", newKeys: "Nouvelles touches", names: { accents: "Lettres accentuées", sentences: "Phrases entières", numbers: "Chiffres" },
      start: "Posez vos index sur {f} et {j}. Puis appuyez sur la touche qui s'allume.", next: "Leçon suivante", again: "Encore une fois",
      verdict: ["Terminé. Allez un peu moins vite la prochaine fois et visez 95 %.", "Bien. Encore un tour et ce sera acquis.", "Sans bavure. Vos doigts connaissent ces touches."],
      accuracy: "Précision", mistakes: "Erreurs", repeat: "À revoir",
      fingers: ["pouce", "index gauche", "majeur gauche", "annulaire gauche", "auriculaire gauche", "index droit", "majeur droit", "annulaire droit", "auriculaire droit"],
      progress: "{a} leçons sur {n} réussies", summit: "Vous voilà au sommet. Mesurez maintenant votre vitesse avec le test.", needKeys: "Les leçons demandent un vrai clavier. Sur une tablette, vous pouvez en connecter un par Bluetooth.",
    },
    works: ["Comment fonctionne le cours", "Il y a {n} leçons. La première enseigne quatre touches, les suivantes en ajoutent quelques-unes à chaque fois. Les mots n'utilisent que des touches déjà vues, donc aucune surprise. Si vous vous trompez, le cours attend que vous trouviez la bonne touche. Vos progrès restent dans ce navigateur, sans compte."],
    hands: ["Quel doigt pour quelle touche ?", "Vos index se posent sur {f} et {j}. On les trouve sans regarder grâce à leur petit relief. De là, chaque doigt s'occupe de ses propres colonnes, puis revient à sa place. Sur un clavier AZERTY, la rangée de repos est qsdf et jklm. Elle ne contient aucune voyelle : c'est pourquoi le E, le I et le A arrivent dès la troisième leçon."],
    rules: ["S'entraîner pour que ça reste", ["Regardez l'écran, pas vos mains. Si c'est trop tentant, posez un torchon dessus.", "Tapez assez lentement pour ne presque pas faire d'erreurs. Les doigts retiennent les mauvais gestes aussi bien que les bons.", "Dix minutes par jour valent mieux qu'une heure le dimanche.", "Passez à la leçon suivante à partir de 95 % de précision. En dessous, refaites la même.", "Arrêtez-vous quand les erreurs s'accumulent. Des doigts fatigués apprennent mal."]],
    plan: ["Toutes les leçons", "Leçon", "Nouvelles touches", "Mots à taper"],
    faqTitle: "Questions sur l'apprentissage du clavier",
    faq: [
      ["Combien de temps faut-il pour apprendre à taper à dix doigts ?", "Cela dépend de la fréquence de vos exercices, personne ne peut donc vous promettre une date. On retient d'abord la place des touches. Retrouver sa vitesse d'avant prend plus de temps, et pendant quelques semaines on tape moins vite. Faites un test d'une minute par semaine et vous verrez la courbe s'inverser."],
      ["Faut-il vraiment utiliser les dix doigts ?", `Non. Des chercheurs de l'université Aalto ont filmé des personnes en train de taper et constaté que <a href="${STUDY}">les autodidactes peuvent être aussi rapides que ceux qui ont suivi un cours</a>. Les plus rapides bougent peu les mains et utilisent toujours le même doigt pour la même touche. Les dix doigts sont simplement le chemin le plus facile pour ne plus regarder.`],
      ["Pourquoi les premières leçons sont-elles si étranges ?", "Parce que quatre touches ne font pas un mot. Dès la troisième leçon, les voyelles arrivent et vous tapez de vrais mots."],
      ["Quelle disposition de clavier le cours utilise-t-il ?", "La vôtre. Chrome et Edge peuvent nous dire ce qui est imprimé sur vos touches. Dans les autres navigateurs, c'est l'AZERTY."],
      ["Le cours donne-t-il un certificat ?", "Le cours non, mais le <a href=\"/fr/typing-certificate/\">test de dactylographie avec certificat</a> oui : cinq minutes, gratuit et prêt à imprimer. Ce n'est pas un certificat officiel."],
    ],
  },
  it: {
    nav: "Esercizi", title: "Corso di dattilografia gratis: scrivi a 10 dita | GOATTYPE",
    description: "Impara a scrivere a dieci dita con {n} lezioni gratuite. Ognuna aggiunge pochi tasti, mostra il dito giusto su una tastiera 3D e usa parole vere.",
    h1: "Corso di dattilografia", intro: "Impara a scrivere senza guardare la tastiera. Ogni lezione aggiunge pochi tasti e le mani ti mostrano quale dito usare.",
    ui: {
      lesson: "Lezione {n}", newKeys: "Tasti nuovi", names: { accents: "Le lettere ù e ì", sentences: "Frasi intere", numbers: "Numeri" },
      start: "Appoggia gli indici su {f} e {j}. Poi premi il tasto che si illumina.", next: "Lezione successiva", again: "Ancora una volta",
      verdict: ["Finita. La prossima volta vai un po' più piano e punta al 95%.", "Bene. Ancora un giro e resta in mente.", "Pulito. Le tue dita ormai conoscono questi tasti."],
      accuracy: "Precisione", mistakes: "Errori", repeat: "Da ripassare",
      fingers: ["pollice", "indice sinistro", "medio sinistro", "anulare sinistro", "mignolo sinistro", "indice destro", "medio destro", "anulare destro", "mignolo destro"],
      progress: "{a} lezioni su {n} superate", summit: "Sei in cima. Ora misura la tua velocità con il test.", needKeys: "Per le lezioni serve una tastiera vera. A un tablet puoi collegarne una via Bluetooth.",
    },
    works: ["Come funziona il corso", "Le lezioni sono {n}. La prima insegna quattro tasti, ognuna delle altre ne aggiunge qualcuno. Le parole usano solo tasti che conosci già, quindi niente sorprese. Se sbagli, il corso aspetta che trovi il tasto giusto. I progressi restano in questo browser, senza account."],
    hands: ["Quale dito per quale tasto", "Gli indici riposano su {f} e {j}. Li trovi senza guardare perché hanno un piccolo rilievo. Da lì ogni dito si occupa delle proprie colonne e dopo ogni tasto torna al suo posto. Sulla tastiera italiana il mignolo destro sta sulla ò e raggiunge anche à, è, ì e ù."],
    rules: ["Come esercitarsi perché resti", ["Guarda lo schermo, non le mani. Se non resisti, coprile con uno strofinaccio.", "Scrivi abbastanza piano da non sbagliare quasi mai. Le dita imparano i movimenti sbagliati bene quanto quelli giusti.", "Dieci minuti al giorno valgono più di un'ora la domenica.", "Passa alla lezione successiva dal 95% di precisione. Sotto, ripeti la stessa.", "Fermati quando gli errori aumentano. Con le dita stanche si impara male."]],
    plan: ["Tutte le lezioni", "Lezione", "Tasti nuovi", "Parole che scriverai"],
    faqTitle: "Domande su come imparare a scrivere",
    faq: [
      ["Quanto ci vuole per imparare a scrivere a dieci dita?", "Dipende da quanto ti eserciti, quindi nessuno può prometterti una data. Per prima cosa impari dove sono i tasti. Tornare alla velocità di prima richiede più tempo, e per un po' sarai più lento. Fai un test da un minuto alla settimana e vedrai la curva cambiare."],
      ["Servono davvero tutte e dieci le dita?", `No. Alcuni ricercatori dell'Università Aalto hanno ripreso molte persone mentre scrivevano e hanno visto che <a href="${STUDY}">chi ha imparato da solo può essere veloce quanto chi ha seguito un corso</a>. I più rapidi tengono ferme le mani e usano sempre lo stesso dito per lo stesso tasto. Le dieci dita sono semplicemente la strada più facile per non guardare più.`],
      ["Perché le prime lezioni sono così strane?", "Perché con quattro tasti non si forma nessuna parola. Migliora a ogni lezione, e dalla quarta scrivi quasi solo parole vere."],
      ["Quale layout di tastiera usa il corso?", "Il tuo. Chrome ed Edge possono dirci che cosa è stampato sui tuoi tasti. Negli altri browser vale la tastiera italiana."],
      ["Il corso rilascia un attestato valido per le graduatorie ATA?", "No. Nella tabella del Ministero (<a href=\"https://www.leggioggi.it/wp-content/uploads/2021/02/tabella_valutazione_titoli_ata.pdf\">bozza del 2021, PDF</a>) contano gli attestati di corsi professionali istituiti dallo Stato, dalle Regioni o da altri enti pubblici. Controlla sempre il bando in vigore. Qui impari gratis a scrivere a dieci dita, ma non rilasciamo attestati."],
    ],
  },
  pt: {
    nav: "Praticar", title: "Curso de digitação grátis: aprenda a digitar | GOATTYPE",
    description: "Aprenda a digitar com {n} lições grátis. Cada uma traz poucas teclas novas, mostra o dedo certo em um teclado 3D e usa palavras de verdade.",
    h1: "Curso de digitação", intro: "Aprenda a digitar sem olhar para o teclado. Cada lição traz poucas teclas novas, e as mãos mostram qual dedo usar.",
    ui: {
      lesson: "Lição {n}", newKeys: "Teclas novas", names: { accents: "Letras com acento", sentences: "Frases inteiras", numbers: "Números" },
      start: "Apoie os indicadores em {f} e {j}. Depois aperte a tecla que acender.", next: "Próxima lição", again: "Mais uma vez",
      verdict: ["Concluída. Na próxima, vá um pouco mais devagar e mire em 95%.", "Bom. Mais uma rodada e você não esquece.", "Perfeito. Seus dedos já conhecem essas teclas."],
      accuracy: "Precisão", mistakes: "Erros", repeat: "Vale repetir",
      fingers: ["polegar", "indicador esquerdo", "dedo médio esquerdo", "anelar esquerdo", "mindinho esquerdo", "indicador direito", "dedo médio direito", "anelar direito", "mindinho direito"],
      progress: "{a} de {n} lições concluídas", summit: "Você chegou ao topo. Agora veja sua velocidade no teste.", needKeys: "As lições precisam de um teclado de verdade. No tablet, dá para conectar um por Bluetooth.",
    },
    works: ["Como o curso funciona", "São {n} lições. A primeira ensina quatro teclas e cada uma das outras acrescenta mais algumas. As palavras só usam teclas que você já conhece, então nada pega você de surpresa. Se errar, o curso espera até você achar a tecla certa. Seu progresso fica neste navegador, sem cadastro."],
    hands: ["Qual dedo aperta qual tecla", "Os indicadores descansam em {f} e {j}. Dá para achar as duas sem olhar, porque têm um pequeno relevo. Dali, cada dedo cuida das suas próprias colunas e volta ao lugar depois de cada tecla. No teclado ABNT2, o mindinho direito descansa no ç."],
    rules: ["Como praticar para fixar", ["Olhe para a tela, não para as mãos. Se não conseguir, cubra as mãos com um pano de prato.", "Digite devagar o bastante para quase não errar. Os dedos guardam os movimentos errados tão bem quanto os certos.", "Dez minutos por dia valem mais do que uma hora no domingo.", "Passe para a próxima lição a partir de 95% de precisão. Abaixo disso, repita a mesma.", "Pare quando os erros começarem a se acumular. Dedo cansado aprende errado."]],
    plan: ["Todas as lições", "Lição", "Teclas novas", "Palavras que você vai digitar"],
    faqTitle: "Dúvidas sobre aprender a digitar",
    faq: [
      ["Quanto tempo leva para aprender a digitar sem olhar?", "Depende de quanto você pratica, então ninguém pode prometer uma data. Primeiro você aprende onde ficam as teclas. Voltar à velocidade de antes demora mais, e por um tempo você vai digitar mais devagar. Faça um teste de um minuto por semana e acompanhe a curva virar."],
      ["Preciso mesmo usar os dez dedos?", `Não. Pesquisadores da Universidade Aalto filmaram pessoas digitando e viram que <a href="${STUDY}">quem aprendeu sozinho pode ser tão rápido quanto quem fez curso</a>. Os rápidos mexem pouco as mãos e usam sempre o mesmo dedo para a mesma tecla. Os dez dedos são só o caminho mais fácil para parar de olhar.`],
      ["Por que as primeiras lições são tão estranhas?", "Porque quatro teclas não formam nenhuma palavra. Melhora a cada lição, e a partir da quarta quase tudo o que você digita é palavra de verdade."],
      ["Qual layout de teclado o curso usa?", "O seu. O Chrome e o Edge conseguem informar o que está impresso nas suas teclas. Nos outros navegadores vale o teclado brasileiro ABNT2."],
      ["O curso dá certificado?", "O curso não, mas o <a href=\"/pt/typing-certificate/\">teste de digitação com certificado</a> dá: cinco minutos, grátis e pronto para imprimir. Não é um documento oficial."],
    ],
  },
  pl: {
    nav: "Ćwiczenia", title: "Bezwzrokowe pisanie na klawiaturze: darmowy kurs | GOATTYPE",
    description: "Naucz się pisać bezwzrokowo w {n} darmowych lekcjach. Każda dodaje kilka klawiszy, pokazuje właściwy palec na klawiaturze 3D i używa prawdziwych słów.",
    h1: "Nauka pisania na klawiaturze", intro: "Naucz się pisać bez patrzenia na ręce. Każda lekcja dodaje kilka klawiszy, a dłonie na klawiaturze pokazują, którym palcem je naciskać.",
    ui: {
      lesson: "Lekcja {n}", newKeys: "Nowe klawisze", names: { accents: "Polskie znaki", sentences: "Całe zdania", numbers: "Liczby" },
      start: "Połóż palce wskazujące na {f} i {j}. Potem naciśnij klawisz, który się świeci.", next: "Następna lekcja", again: "Jeszcze raz",
      verdict: ["Zaliczone. Następnym razem pisz trochę wolniej i celuj w 95%.", "Dobrze. Jeszcze jedna runda i zostanie w palcach.", "Czysto. Twoje palce już znają te klawisze."],
      accuracy: "Dokładność", mistakes: "Błędy", repeat: "Warto powtórzyć",
      fingers: ["kciuk", "lewy palec wskazujący", "lewy palec środkowy", "lewy palec serdeczny", "lewy mały palec", "prawy palec wskazujący", "prawy palec środkowy", "prawy palec serdeczny", "prawy mały palec"],
      progress: "Ukończone lekcje: {a} z {n}", summit: "To był szczyt. Teraz sprawdź w teście, jak szybko piszesz.", needKeys: "Do lekcji potrzebna jest prawdziwa klawiatura. Do tabletu możesz podłączyć ją przez Bluetooth.",
    },
    works: ["Jak działa kurs", "Lekcji jest {n}. Pierwsza uczy czterech klawiszy, a każda następna dodaje kilka kolejnych. Słowa składają się tylko z klawiszy, które już znasz, więc nic cię nie zaskoczy. Jeśli się pomylisz, kurs poczeka, aż znajdziesz właściwy klawisz. Postępy zostają w tej przeglądarce, bez zakładania konta."],
    hands: ["Który palec naciska który klawisz", "Palce wskazujące leżą na {f} i {j}. Znajdziesz je bez patrzenia, bo mają małe wypustki. Stamtąd każdy palec obsługuje swoje kolumny i po każdym klawiszu wraca na miejsce. Polskie litery, takie jak ą, ć czy ł, wpisuje się z prawym klawiszem Alt."],
    rules: ["Jak ćwiczyć, żeby zostało w palcach", ["Patrz na ekran, nie na ręce. Jeśli trudno się powstrzymać, przykryj je ściereczką.", "Pisz tak wolno, żeby prawie się nie mylić. Palce zapamiętują złe ruchy równie dobrze jak dobre.", "Dziesięć minut dziennie daje więcej niż godzina w niedzielę.", "Przejdź dalej od 95% dokładności. Poniżej tego powtórz tę samą lekcję.", "Przerwij, gdy błędów zaczyna przybywać. Zmęczone palce uczą się źle."]],
    plan: ["Wszystkie lekcje", "Lekcja", "Nowe klawisze", "Słowa, które napiszesz"],
    faqTitle: "Pytania o naukę pisania",
    faq: [
      ["Ile trwa nauka pisania bezwzrokowego?", "To zależy od tego, jak często ćwiczysz, więc nikt nie obieca ci daty. Najpierw zapamiętasz, gdzie są klawisze. Powrót do dawnej szybkości trwa dłużej i przez jakiś czas będziesz pisać wolniej. Rób raz w tygodniu test na jedną minutę, a zobaczysz, kiedy krzywa się odwróci."],
      ["Czy naprawdę potrzebuję wszystkich dziesięciu palców?", `Nie. Badacze z Uniwersytetu Aalto nagrywali ludzi przy pisaniu i zauważyli, że <a href="${STUDY}">samoucy potrafią być równie szybcy jak osoby po kursie</a>. Szybcy prawie nie ruszają dłońmi i ten sam klawisz naciskają zawsze tym samym palcem. Dziesięć palców to po prostu najłatwiejsza droga do pisania bez patrzenia.`],
      ["Dlaczego pierwsze lekcje są takie dziwne?", "Bo z czterech klawiszy nie ułoży się żadne słowo. Z każdą lekcją jest lepiej, a od czwartej piszesz już prawie same prawdziwe słowa."],
      ["Jakiego układu klawiatury używa kurs?", "Twojego. Chrome i Edge potrafią powiedzieć, co jest nadrukowane na klawiszach. W innych przeglądarkach obowiązuje polski układ programisty."],
    ],
  },
  tr: {
    nav: "Alıştırma", title: "On parmak klavye: ücretsiz yazma dersleri | GOATTYPE",
    description: "10 parmak yazmayı {n} ücretsiz dersle öğren. Her ders birkaç tuş ekler, doğru parmağı 3B klavyede gösterir ve gerçek kelimeler kullanır.",
    h1: "On parmak klavye dersleri", intro: "Klavyeye bakmadan yazmayı öğren. Her ders birkaç tuş ekler, klavyedeki eller de hangi parmağı kullanacağını gösterir.",
    ui: {
      lesson: "Ders {n}", newKeys: "Yeni tuşlar", names: { accents: "Özel harfler", sentences: "Tam cümleler", numbers: "Sayılar" },
      start: "İşaret parmaklarını {f} ve {j} üzerine koy. Sonra ışığı yanan tuşa bas.", next: "Sonraki ders", again: "Bir kez daha",
      verdict: ["Bitti. Bir dahaki sefere biraz yavaşla ve %95'i hedefle.", "Güzel. Bir tur daha, sonra aklında kalır.", "Tertemiz. Parmakların bu tuşları artık tanıyor."],
      accuracy: "Doğruluk", mistakes: "Hatalar", repeat: "Tekrar etmeye değer",
      fingers: ["başparmak", "sol işaret parmağı", "sol orta parmak", "sol yüzük parmağı", "sol serçe parmak", "sağ işaret parmağı", "sağ orta parmak", "sağ yüzük parmağı", "sağ serçe parmak"],
      progress: "{n} dersin {a} tanesi tamam", summit: "Zirveye vardın. Şimdi testte ne kadar hızlı olduğuna bak.", needKeys: "Dersler için gerçek bir klavye gerekir. Tablete Bluetooth ile klavye bağlayabilirsin.",
    },
    works: ["Kurs nasıl işliyor", "Toplam {n} ders var. İlki dört tuş öğretir, sonrakilerin her biri birkaç tuş daha ekler. Kelimelerde yalnızca bildiğin tuşlar geçer, yani sürpriz yok. Yanlış tuşa basarsan kurs doğrusunu bulmanı bekler. İlerlemen bu tarayıcıda kalır, hesap gerekmez."],
    hands: ["Hangi tuşa hangi parmak basar", "İşaret parmakların {f} ve {j} üzerinde durur. Üzerlerindeki küçük çıkıntılar sayesinde bakmadan bulursun. Oradan her parmak kendi sütunlarıyla ilgilenir ve her tuştan sonra yerine döner. Q klavyede i harfi sağ serçe parmağa düşer, bu yüzden daha üçüncü derste karşına çıkar."],
    rules: ["Akılda kalması için nasıl çalışmalı", ["Ellerine değil ekrana bak. Dayanamıyorsan ellerinin üstünü bir bezle ört.", "Neredeyse hiç hata yapmayacak kadar yavaş yaz. Parmaklar yanlış hareketi de doğrusu kadar iyi öğrenir.", "Günde on dakika, pazar günü bir saatten daha çok işe yarar.", "%95 doğruluktan sonra diğer derse geç. Altındaysa aynı dersi tekrarla.", "Hatalar artmaya başlayınca bırak. Yorgun parmak yanlış öğrenir."]],
    plan: ["Tüm dersler", "Ders", "Yeni tuşlar", "Yazacağın kelimeler"],
    faqTitle: "On parmak öğrenmek hakkında sorular",
    faq: [
      ["On parmak yazmayı öğrenmek ne kadar sürer?", "Ne kadar sık çalıştığına bağlı, o yüzden kimse sana tarih veremez. Önce tuşların yerini öğrenirsin. Eski hızına dönmek daha uzun sürer ve bir süre daha yavaş yazarsın. Haftada bir kez bir dakikalık test yap, eğrinin ne zaman döndüğünü görürsün."],
      ["Gerçekten on parmak şart mı?", `Hayır. Aalto Üniversitesi'nden araştırmacılar insanları yazarken filme aldı ve <a href="${STUDY}">kendi kendine öğrenenlerin eğitim alanlar kadar hızlı olabildiğini</a> gördü. Hızlı yazanlar ellerini az oynatıyor ve aynı tuşa hep aynı parmakla basıyor. On parmak, bakmadan yazmaya giden en kolay yol, o kadar.`],
      ["İlk dersler neden bu kadar tuhaf?", "Çünkü dört tuştan kelime çıkmıyor. Her derste düzelir, dördüncüden sonra yazdıklarının neredeyse hepsi gerçek kelimedir."],
      ["Kurs hangi klavye düzenini kullanıyor?", "Seninkini. Chrome ve Edge tuşlarında ne yazdığını bize söyleyebiliyor. Diğer tarayıcılarda Türkçe Q klavye geçerli."],
      ["Kurs sertifika veriyor mu?", "Hayır. Resmî bir belge isteniyorsa halk eğitim merkezlerinin klavye kurslarına bak. Burada ücretsiz öğrenir ve sınava hazırlanırsın."],
    ],
  },
  uk: {
    nav: "Тренажер", title: "Клавіатурний тренажер онлайн: сліпий друк | GOATTYPE",
    description: "Навчіться друкувати наосліп українською за {n} безкоштовних уроків. Кожен додає кілька клавіш, показує потрібний палець на 3D-клавіатурі й використовує справжні слова.",
    h1: "Клавіатурний тренажер", intro: "Навчіться друкувати, не дивлячись на руки. Кожен урок додає кілька клавіш, а руки на клавіатурі показують, яким пальцем натискати.",
    ui: {
      lesson: "Урок {n}", newKeys: "Нові клавіші", names: { accents: "Особливі літери", sentences: "Цілі речення", numbers: "Числа" },
      start: "Покладіть вказівні пальці на {f} і {j}. Потім натисніть клавішу, що світиться.", next: "Наступний урок", again: "Ще раз",
      verdict: ["Готово. Наступного разу друкуйте трохи повільніше й цільтеся на 95%.", "Добре. Ще одне коло, і це залишиться в пальцях.", "Чисто. Ваші пальці вже знають ці клавіші."],
      accuracy: "Точність", mistakes: "Помилки", repeat: "Варто повторити",
      fingers: ["великий палець", "лівий вказівний", "лівий середній", "лівий безіменний", "лівий мізинець", "правий вказівний", "правий середній", "правий безіменний", "правий мізинець"],
      progress: "Пройдено уроків: {a} з {n}", summit: "Ви на вершині. Тепер перевірте свою швидкість у тесті.", needKeys: "Для уроків потрібна справжня клавіатура. До планшета її можна під'єднати через Bluetooth.",
    },
    works: ["Як працює курс", "Усього {n} уроків. Перший вчить чотирьох клавіш, кожен наступний додає ще кілька. Слова складаються лише з клавіш, які ви вже знаєте, тож несподіванок не буде. Якщо ви помилитеся, курс зачекає, доки ви знайдете потрібну клавішу. Прогрес зберігається в цьому браузері, без облікового запису."],
    hands: ["Який палець натискає яку клавішу", "Вказівні пальці лежать на {f} і {j}. Їх легко знайти наосліп, бо на них є маленькі виступи. Основний ряд української розкладки: фіва та олдж. Звідти кожен палець відповідає за свої стовпчики й після кожної клавіші повертається на місце."],
    rules: ["Як тренуватися, щоб запам'яталося", ["Дивіться на екран, а не на руки. Якщо важко втриматися, накрийте їх рушником.", "Друкуйте так повільно, щоб майже не помилятися. Пальці запам'ятовують хибні рухи так само добре, як і правильні.", "Десять хвилин щодня корисніші за годину в неділю.", "Переходьте далі від 95% точності. Якщо менше, повторіть той самий урок.", "Зупиніться, коли помилок стає більше. Втомлені пальці вчаться неправильно."]],
    plan: ["Усі уроки", "Урок", "Нові клавіші", "Слова, які ви надрукуєте"],
    faqTitle: "Запитання про навчання друку",
    faq: [
      ["Скільки часу потрібно, щоб навчитися друкувати наосліп?", "Це залежить від того, як часто ви тренуєтеся, тому дати вам ніхто не пообіцяє. Спершу ви запам'ятаєте, де які клавіші. Повернутися до колишньої швидкості довше, і певний час ви друкуватимете повільніше. Проходьте раз на тиждень тест на одну хвилину, і ви побачите, коли крива поверне."],
      ["Чи справді потрібні всі десять пальців?", `Ні. Дослідники з Університету Аалто знімали, як люди друкують, і побачили, що <a href="${STUDY}">самоуки можуть бути такими ж швидкими, як ті, хто пройшов курс</a>. Швидкі майже не рухають руками й завжди натискають ту саму клавішу тим самим пальцем. Десять пальців просто найлегший шлях до друку наосліп.`],
      ["Чому перші уроки такі дивні?", "Бо з чотирьох клавіш слів виходить небагато. З кожним уроком стає краще, а з четвертого ви друкуєте майже самі справжні слова."],
      ["Яку розкладку використовує курс?", "Стандартну українську. Мову на комп'ютері перемикати не обов'язково: курс дивиться, яку клавішу ви натиснули."],
    ],
  },
  id: {
    nav: "Latihan", title: "Belajar mengetik 10 jari gratis untuk pemula | GOATTYPE",
    description: "Belajar mengetik 10 jari dalam {n} pelajaran gratis. Tiap pelajaran menambah beberapa tombol dan menunjukkan jari yang tepat di keyboard 3D.",
    h1: "Belajar mengetik 10 jari", intro: "Belajar mengetik tanpa melihat keyboard. Setiap pelajaran menambah beberapa tombol, dan tangan di keyboard menunjukkan jari mana yang dipakai.",
    ui: {
      lesson: "Pelajaran {n}", newKeys: "Tombol baru", names: { accents: "Huruf khusus", sentences: "Kalimat utuh", numbers: "Angka" },
      start: "Letakkan jari telunjuk di {f} dan {j}. Lalu tekan tombol yang menyala.", next: "Pelajaran berikutnya", again: "Sekali lagi",
      verdict: ["Selesai. Lain kali sedikit lebih pelan dan kejar 95%.", "Bagus. Satu putaran lagi dan jari Anda akan ingat.", "Bersih. Jari Anda sudah hafal tombol ini."],
      accuracy: "Akurasi", mistakes: "Kesalahan", repeat: "Perlu diulang",
      fingers: ["jempol", "telunjuk kiri", "jari tengah kiri", "jari manis kiri", "kelingking kiri", "telunjuk kanan", "jari tengah kanan", "jari manis kanan", "kelingking kanan"],
      progress: "{a} dari {n} pelajaran selesai", summit: "Anda sampai di puncak. Sekarang ukur kecepatan Anda di tes.", needKeys: "Pelajaran ini butuh keyboard sungguhan. Di tablet, Anda bisa menyambungkannya lewat Bluetooth.",
    },
    works: ["Cara kerja kursus ini", "Ada {n} pelajaran. Yang pertama mengajarkan empat tombol, dan setiap pelajaran berikutnya menambah beberapa lagi. Kata-katanya hanya memakai tombol yang sudah Anda kenal, jadi tidak ada kejutan. Kalau salah tekan, kursus menunggu sampai Anda menemukan tombol yang benar. Kemajuan Anda disimpan di browser ini, tanpa akun."],
    hands: ["Jari mana untuk tombol mana", "Jari telunjuk beristirahat di {f} dan {j}. Keduanya mudah ditemukan tanpa melihat karena ada tonjolan kecil. Dari sana, setiap jari mengurus kolomnya sendiri dan kembali ke tempatnya setelah menekan tombol."],
    rules: ["Cara berlatih supaya melekat", ["Lihat layar, bukan tangan. Kalau sulit menahan diri, tutup tangan dengan kain.", "Mengetiklah cukup pelan sampai hampir tidak ada salah. Jari mengingat gerakan yang salah sama baiknya dengan yang benar.", "Sepuluh menit setiap hari lebih berguna daripada satu jam di hari Minggu.", "Lanjutkan setelah akurasi 95%. Di bawah itu, ulangi pelajaran yang sama.", "Berhenti ketika kesalahan mulai menumpuk. Jari yang lelah belajar hal yang salah."]],
    plan: ["Semua pelajaran", "Pelajaran", "Tombol baru", "Kata yang akan Anda ketik"],
    faqTitle: "Pertanyaan tentang belajar mengetik",
    faq: [
      ["Berapa lama belajar mengetik 10 jari?", "Tergantung seberapa sering Anda berlatih, jadi tidak ada yang bisa menjanjikan tanggalnya. Pertama-tama Anda hafal letak tombol. Kembali ke kecepatan semula butuh waktu lebih lama, dan untuk sementara Anda akan lebih lambat. Lakukan tes satu menit seminggu sekali dan lihat kapan kurvanya berbalik."],
      ["Apakah harus memakai sepuluh jari?", `Tidak. Peneliti di Universitas Aalto merekam cara orang mengetik dan menemukan bahwa <a href="${STUDY}">orang yang belajar sendiri bisa secepat orang yang pernah ikut kursus</a>. Yang cepat jarang menggerakkan tangannya dan selalu memakai jari yang sama untuk tombol yang sama. Sepuluh jari hanyalah jalan termudah untuk mengetik tanpa melihat.`],
      ["Mengapa pelajaran pertama terasa aneh?", "Karena empat tombol tidak bisa membentuk kata. Setiap pelajaran makin baik, dan sejak yang keempat hampir semuanya kata nyata."],
      ["Tata letak keyboard apa yang dipakai?", "Milik Anda. Chrome dan Edge bisa memberi tahu apa yang tercetak di tombol Anda. Di browser lain dipakai tata letak QWERTY."],
      ["Apakah kursus ini memberi sertifikat?", "Kursusnya tidak, tetapi <a href=\"/id/typing-certificate/\">tes mengetik dengan sertifikat</a> memberi: lima menit, gratis, dan siap dicetak. Itu bukan sertifikat resmi."],
    ],
  },
  zh: {
    nav: "练习", title: "打字练习：免费在线指法教程，从零学盲打 | GOATTYPE",
    description: "用 {n} 节免费课程学会盲打。每节只增加几个键，3D 键盘上的双手告诉你该用哪根手指，练习内容都是常用词的拼音。",
    h1: "打字指法练习", intro: "学会不看键盘打字。每节课只增加几个键，键盘上的双手会告诉你该用哪根手指。",
    ui: {
      lesson: "第 {n} 课", newKeys: "新按键", names: { accents: "特殊字母", sentences: "短句", numbers: "数字" },
      start: "把两根食指放在 {f} 和 {j} 上，然后按下亮起的键。", next: "下一课", again: "再来一次",
      verdict: ["完成了。下次稍微慢一点，争取达到 95%。", "不错，再练一遍就记住了。", "很干净，手指已经认识这些键了。"],
      accuracy: "准确率", mistakes: "错误", repeat: "值得再练",
      fingers: ["拇指", "左手食指", "左手中指", "左手无名指", "左手小指", "右手食指", "右手中指", "右手无名指", "右手小指"],
      progress: "已完成 {a} / {n} 课", summit: "你已经登顶了。现在去测一测打字速度吧。", needKeys: "课程需要实体键盘。平板电脑可以用蓝牙连接一个。",
    },
    works: ["课程怎么安排", "一共 {n} 课。第一课学四个键，之后每课再加几个。练习用的词只包含已经学过的键，不会突然出现陌生的字母。按错了，课程会等你找到正确的键。进度保存在这个浏览器里，不需要注册。"],
    hands: ["哪根手指按哪个键", "两根食指放在 {f} 和 {j} 上。这两个键上有小凸起，不用看也能摸到。从这里出发，每根手指负责自己的几列，按完就回到原位。空格键用拇指按。"],
    rules: ["怎样练才记得住", ["看屏幕，不看手。实在忍不住，就用一块布把手盖住。", "慢到几乎不出错为止。手指记住错误动作的本领，和记住正确动作一样好。", "每天十分钟，比星期天练一小时有用。", "准确率到 95% 再学下一课，没到就把这一课再做一遍。", "错误开始变多就停下来。手指累了，学到的是错的。"]],
    plan: ["全部课程", "课程", "新按键", "会练到的词"],
    faqTitle: "学习盲打的常见问题",
    faq: [
      ["学会盲打要多久？", "这取决于你多久练一次，没有人能给出确切日期。最先记住的是按键的位置。恢复到原来的速度要更久，而且有一段时间会比以前慢。每周做一次一分钟测试，就能看到曲线什么时候开始回升。"],
      ["一定要用十根手指吗？", `不一定。阿尔托大学的研究人员拍下了人们打字的过程，发现<a href="${STUDY}">自学的人可以和受过训练的人一样快</a>。打得快的人手很少移动，而且总是用同一根手指按同一个键。十指打字只是做到不看键盘的最简单的办法。`],
      ["练习的是拼音，绿色为什么写成 lvse？", "键盘上没有 ü，输入法用字母 v 代替它。所以女儿要打 nver，旅行要打 lvxing。"],
      ["练习时要不要打开中文输入法？", "都可以。课程看的是你按了哪个键，开着输入法也能识别。"],
    ],
  },
  ja: {
    nav: "練習", title: "タイピング練習｜初心者からブラインドタッチへ・無料【GOATTYPE】",
    description: "無料のタイピング練習。ホームポジションの指の位置から五十音、文章まで{n}レッスン。3Dキーボードの手を見ながら、ブラインドタッチ（タッチタイピング）が身につきます。登録不要。",
    h1: "タイピング練習", intro: "手元を見ずに打つ、ブラインドタッチの練習です。五十音を少しずつ増やしながら、どの指で押すかをキーボードの上の手が教えてくれます。",
    ui: {
      lesson: "レッスン{n}", newKeys: "新しい文字", names: { accents: "特別な文字", sentences: "文章", numbers: "数字" },
      start: "人差し指を{f}と{j}に置いて、光っているキーを押してください。", next: "次のレッスン", again: "もう一度",
      verdict: ["終わりました。次はもう少しゆっくり、95%を目標にしましょう。", "いい調子です。もう1回やれば身につきます。", "きれいに打てました。このキーはもう指が覚えています。"],
      accuracy: "正確率", mistakes: "ミス", repeat: "もう一度練習したい文字",
      fingers: ["親指", "左手の人差し指", "左手の中指", "左手の薬指", "左手の小指", "右手の人差し指", "右手の中指", "右手の薬指", "右手の小指"],
      progress: "{n}レッスン中 {a}つ完了", summit: "頂上に着きました。次はテストで速さを測ってみましょう。", needKeys: "練習にはキーボードが必要です。タブレットなら、Bluetoothのキーボードをつないでください。",
    },
    works: ["練習の進め方", "レッスンは全部で{n}あります。最初はホームポジションの8つのキーだけ。そのあとは「あ行」「か行」と、五十音表の順に文字を増やしていきます。出てくるのは、すでに習った文字だけでできた言葉です。まちがえると、正しいキーを押すまで先に進みません。進み具合はこのブラウザに保存されます。登録は要りません。"],
    hands: ["どの指でどのキーを押す？", "人差し指を{f}と{j}に置きます。この2つには小さな出っぱりがあるので、見なくてもわかります。そこからそれぞれの指が決まった列を受け持ち、押したら元の位置に戻ります。指の置き方だけを練習したい人は<a href=\"/ja/home-position/\">ホームポジション練習</a>へどうぞ。"],
    rules: ["身につく練習のコツ", ["画面を見て、手元は見ない。つい見てしまう人は、手の上にハンカチをかけてください。", "ほとんどミスをしない速さまで落とす。指は、まちがった動きも同じくらいよく覚えます。", "日曜日に1時間より、毎日10分。", "正確率が95%を超えたら次へ。届かなければ、同じレッスンをもう一度。", "ミスが増えてきたら休む。疲れた指は、まちがった動きを覚えます。"]],
    plan: ["レッスン一覧", "レッスン", "新しい文字", "出てくる言葉"],
    faqTitle: "タイピング練習のよくある質問",
    faq: [
      ["タッチタイピング（ブラインドタッチ）は、どのくらいで身につきますか？", "練習する回数によるので、何日とは言えません。まずキーの場所を覚えます。前と同じ速さに戻るにはもう少しかかり、しばらくは前より遅くなります。週に1回、1分のテストで測ると、どこで伸びはじめるかがわかります。"],
      ["ブラインドタッチとタッチタイピングは、ちがうものですか？", "同じものです。どちらも、手元を見ずに打つことを指します。「ブラインド」という言葉を避けて、いまは「タッチタイピング」と言うことが増えました。"],
      ["10本の指を全部使わないとだめですか？", `いいえ。フィンランドのアールト大学が、人がキーを打つ様子を撮影して調べたところ、<a href="${STUDY}">自己流の人でも、習った人と同じくらい速く打てる</a>ことがわかりました（英語）。速い人は手をあまり動かさず、同じキーをいつも同じ指で押しています。10本指は、手元を見ずに打つためのいちばん簡単な方法です。`],
      ["「し」は si と shi、どちらで打てばいいですか？", "どちらでも正解です。「ち」「つ」「じ」なども、知られている打ち方はすべて受けつけます。ほかの打ち方は<a href=\"/ja/romaji-table/\">ローマ字表</a>にまとめました。"],
      ["日本語入力をオンにする必要はありますか？", "オンでもオフでもかまいません。どのキーを押したかを見ているので、変換もいりません。"],
    ],
  },
  ko: {
    nav: "연습", title: "타자 연습: 초보자를 위한 무료 자리 연습 | GOATTYPE",
    description: "무료 타자 연습 {n}단계. 자리 연습부터 낱말, 짧은 글까지. 단계마다 글쇠를 몇 개씩 더하고, 3D 키보드 위의 손이 어느 손가락을 쓸지 알려 줍니다.",
    h1: "타자 연습", intro: "자판을 보지 않고 치는 연습입니다. 단계마다 글쇠가 몇 개씩 늘어나고, 키보드 위의 손이 어느 손가락을 쓸지 보여 줍니다.",
    ui: {
      lesson: "{n}단계", newKeys: "새 글쇠", names: { accents: "된소리와 ㅒ ㅖ", sentences: "짧은 글", numbers: "숫자" },
      start: "두 검지를 {f}와 {j}에 올려놓고, 불이 켜진 글쇠를 누르세요.", next: "다음 단계", again: "한 번 더",
      verdict: ["끝났습니다. 다음에는 조금 천천히, 95%를 목표로 해 보세요.", "좋습니다. 한 번만 더 하면 손에 익습니다.", "깔끔합니다. 이제 손가락이 이 글쇠를 기억합니다."],
      accuracy: "정확도", mistakes: "오타", repeat: "다시 연습할 글자",
      fingers: ["엄지", "왼손 검지", "왼손 중지", "왼손 약지", "왼손 새끼손가락", "오른손 검지", "오른손 중지", "오른손 약지", "오른손 새끼손가락"],
      progress: "{n}단계 중 {a}단계 완료", summit: "정상에 도착했습니다. 이제 테스트에서 속도를 재 보세요.", needKeys: "연습하려면 실제 키보드가 필요합니다. 태블릿에는 블루투스 키보드를 연결할 수 있습니다.",
    },
    works: ["연습은 이렇게 진행됩니다", "모두 {n}단계입니다. 첫 단계에서 글쇠 네 개를 배우고, 그다음부터 몇 개씩 늘려 갑니다. 이미 배운 글쇠로만 된 낱말이 나오기 때문에 갑자기 막히는 일이 없습니다. 틀리면 맞는 글쇠를 찾을 때까지 기다립니다. 진행 상황은 이 브라우저에 저장되며 가입은 필요 없습니다."],
    hands: ["어느 손가락으로 어느 글쇠를 누를까", "두 검지는 {f}와 {j}에 둡니다. 두 글쇠에는 작은 돌기가 있어서 보지 않고도 찾을 수 있습니다. 기본 자리는 왼손 ㅁㄴㅇㄹ, 오른손 ㅓㅏㅣ입니다. 거기서 손가락마다 맡은 줄의 글쇠를 누르고 제자리로 돌아옵니다."],
    rules: ["손에 익는 연습 방법", ["손이 아니라 화면을 보세요. 자꾸 보게 되면 손 위에 수건을 덮으세요.", "거의 틀리지 않을 만큼 천천히 치세요. 손가락은 잘못된 움직임도 똑같이 잘 기억합니다.", "일요일에 한 시간보다 매일 10분이 낫습니다.", "정확도가 95%를 넘으면 다음 단계로 가세요. 그보다 낮으면 같은 단계를 한 번 더 하세요.", "오타가 늘기 시작하면 멈추세요. 지친 손가락은 잘못 배웁니다."]],
    plan: ["전체 단계", "단계", "새 글쇠", "연습할 낱말"],
    faqTitle: "타자 연습에 대한 질문",
    faq: [
      ["자판을 안 보고 치려면 얼마나 걸리나요?", "얼마나 자주 연습하느냐에 달려 있어서 날짜를 약속할 수는 없습니다. 먼저 글쇠의 자리를 외우게 됩니다. 예전 속도로 돌아가는 데는 더 걸리고, 한동안은 오히려 느려집니다. 일주일에 한 번 1분 테스트로 재 보면 언제부터 빨라지는지 보입니다."],
      ["꼭 열 손가락을 다 써야 하나요?", `아닙니다. 핀란드 알토대학교 연구진이 사람들이 타자 치는 모습을 촬영해 보니 <a href="${STUDY}">혼자 익힌 사람도 배운 사람만큼 빠를 수 있었습니다</a>. 빠른 사람은 손을 거의 움직이지 않고, 같은 글쇠는 늘 같은 손가락으로 누릅니다. 열 손가락은 보지 않고 치는 가장 쉬운 길일 뿐입니다.`],
      ["한/영 전환을 해야 하나요?", "안 해도 됩니다. 어떤 글쇠를 눌렀는지를 보기 때문에 한글 상태든 영문 상태든 똑같이 인식합니다."],
      ["어떤 자판을 쓰나요?", "표준 두벌식입니다. 한국에서 파는 대부분의 키보드가 이 자판입니다."],
    ],
  },
};

/** The copy with its numbers filled in. */
export function practiceCopy(locale: Locale, lessons: number, f: string, j: string): PracticeCopy {
  const fill = (s: string) => s.replace(/\{f\}/g, f).replace(/\{j\}/g, j), c = PRACTICE[locale], count = (s: string) => fill(s).replace(/\{n\}/g, String(lessons));
  return { ...c, description: count(c.description), works: [c.works[0], count(c.works[1])], hands: [c.hands[0], fill(c.hands[1])], ui: { ...c.ui, start: fill(c.ui.start) } };
}
