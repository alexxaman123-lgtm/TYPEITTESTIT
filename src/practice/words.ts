import type { Locale } from "../lib/i18n";

/**
 * Everyday words for the early lessons, when only a few keys are known and the big word lists
 * have little to offer. Which lesson a word belongs to is worked out from the keyboard.
 */
export const MORE_WORDS: Partial<Record<Locale, string>> = {
  en: "as ask all fall sad lad dad add salad flask falls asks dads lads alas has had half hall glad flag gas dash flash glass shall halls flags ash hash saga gala she he sea see like life side field idea leg egg head safe sale lake ideal slide file fish dish hill kids sail skill silk seal shed held jail zebra zero lazy fox box next exam pizza jazz quiz relax text taxi zoo extra",
  es: "las sal sala salas falda faldas alas ala salsa dada daña saña añada asada salada falla jala haga hagas hada hadas halla gafas gala galas alga algas saga gasa gas hala ella ellas ese esa idea ideas isla islas diga siga elige hija hijas deja dejas desea aldea seis sed lija dile fiel legal sigla agua sur rueda regla grasa guerra fuera jugar jugada figura seguridad dura igual jaula usar risa girar regular larga zapato taza extra azul luz feliz pez cabeza brazo zona examen texto plaza mezcla diez",
  de: "das als da falls lass fass saal skala ja öl dass all kajak salsa hals glas gas jagd lag sah kahl fahl jäh gala saga geh sehe seil keil leise dies siegel kiesel heil segel igel esel hilfe eile ideal diese sie lied liege käse höhle löffel lege sage eis edel jede alle hexe taxi boxer text yoga typ system pyjama party handy mixer extra axt luxus symbol baby hobby straße groß süß weiß fuß heiß spaß gruß fleißig außen draußen größe",
  fr: "les mes ses des elle elles femme mal aile salle fille mille dame lame salade malade aide aime famille faim sale gage aigle image magie gala agile glisse sage haie halle gel message gamme gifle taxi texte exemple examen deux yeux prix voix choix heureux wagon kiwi animaux bateaux cheveux jeux mieux doux roux",
  it: "sala salsa alla dalla dal falla falda sa da la ala gala gas saga alga più così lunedì giù laggiù virtù martedì mercoledì giovedì venerdì tribù gioventù",
  pt: "sala salada fala falas asa asas das fada fadas laça faça alça salsa dada gala galas haja alga algas saga afaga",
  pl: "jak las sala fala skala kasa laska kajak fasada daj dla lada salsa lalka hak halka flaga saga gala hala ile idea deska kilka dalej jedli jakie lekki siadaj liga fale lis siedli skale klej rak gra ulga drugie druga kura jura rejs serial figura galeria rada fakir lekarka skarga hura kurs kuferek ser rafa kariera",
  tr: "kasa dal kaş şaka fal kafa sakal asla laf sal şal saf sala daha hafif sahil sahi haki gaga dahil silgi ilgi kişi hadi iki diş fiil şifa hala kek emek ekmek makam kama akma ekme kalem elma ayak kimya kule kayak aile kilim yemek kelime ilk uyku kuyu uyum yayla leylek",
  uk: "вода лава два віл лід діла вал дід вола дав влада вдова жало від до давав право правда пара ріпа порада опора радіо провід жар дар пора рада папір опір вправа відро ваша душа шафа ваш шов шар дупло удар пішов прошу душ",
  id: "ada dada kala jasa lada alas saja jaksa kakak salak akal kadal gagah gajah salah kalah hal jaga sah laga dahaga halal lah zaman zebra izin ijazah lezat zat zamrud rezeki zona gizi mozaik zigzag zaitun",
  ko: "나라 어머니 언니 나이 아이 머리 이마 아니 미리 안 남 말 일 날 인어 만남 미나리 얼마 엄마 호랑이 오리 노랑 하나 할머니 모임 오이 허리 하마 몸 노인 로마 홀로 다리 달 돌 어디 마당 라디오 야호",
};

/** Chinese words with what is typed for them, without tones. The letter v stands for ü. */
export const PINYIN = `大 da|拉 la|卡 ka|发 fa|打发 dafa|拉萨 lasa|打卡 daka|发卡 faka|辣 la|沙发 shafa|沙拉 shala|大厦 dasha|嘎嘎 gaga|哈达 hada|哈哈 haha|刹 sha|大家 dajia|喝 he|是 shi|几个 jige|哥哥 gege|课 ke|弟弟 didi|家 jia|街 jie|姐姐 jiejie|立刻 like|黑 hei|给 gei|海 hai|开始 kaishi|来 lai|爱 ai|四 si|世界 shijie|历史 lishi|理解 lijie|大海 dahai|日 ri|树 shu|书 shu|六 liu|九 jiu|水 shui|贵 gui|回 hui|快 kuai|花 hua|话 hua|画 hua|开会 kaihui|日历 rili|日记 riji|故事 gushi|古代 gudai|数据 shuju|他 ta|她 ta|太 tai|头 tou|都 dou|多 duo|到 dao|高 gao|告诉 gaosu|好 hao|老师 laoshi|手 shou|火 huo|国 guo|说 shuo|狗 gou|口 kou|楼 lou|肉 rou|跳 tiao|土豆 tudou|豆腐 doufu|头发 toufa|图书 tushu|收到 shoudao|口袋 koudai|后来 houlai|老虎 laohu|我 wo|五 wu|外 wai|一 yi|衣服 yifu|也 ye|有 you|右 you|要 yao|牙 ya|鱼 yu|雨 yu|爬 pa|牌 pai|跑 pao|皮 pi|七 qi|气 qi|去 qu|球 qiu|其他 qita|桥 qiao|所以 suoyi|可以 keyi|有趣 youqu|外婆 waipo|雨衣 yuyi|邮票 youpiao|葡萄 putao|你好 nihao|年 nian|鸟 niao|牛奶 niunai|妈妈 mama|猫 mao|马 ma|门 men|米 mi|明天 mingtian|今天 jintian|山 shan|山羊 shanyang|月亮 yueliang|太阳 taiyang|音乐 yinyue|朋友 pengyou|苹果 pingguo|人 ren|问 wen|忙 mang|慢 man|蓝 lan|红 hong|银行 yinhang|英语 yingyu|运动 yundong|电影 dianying|电脑 diannao|冬天 dongtian|秋天 qiutian|键盘 jianpan|吃 chi|茶 cha|车 che|城市 chengshi|春天 chuntian|唱歌 changge|船 chuan|厨房 chufang|出发 chufa|菜 cai|聪明 congming|爸爸 baba|白 bai|八 ba|半 ban|办公室 bangongshi|帮忙 bangmang|北京 beijing|冰山 bingshan|不 bu|跑步 paobu|面包 mianbao|草莓 caomei|绿色 lvse|女儿 nver|绿茶 lvcha|小 xiao|谢谢 xiexie|下雪 xiaxue|雪山 xueshan|西瓜 xigua|新 xin|学习 xuexi|学校 xuexiao|星星 xingxing|香蕉 xiangjiao|想 xiang|在 zai|早上 zaoshang|早饭 zaofan|走 zou|最 zui|坐 zuo|昨天 zuotian|作业 zuoye|字 zi|自行车 zixingche|桌子 zhuozi|中国 zhongguo|中午 zhongwu|知道 zhidao|真 zhen|找 zhao|旅行 lvxing|打字 dazi|休息 xiuxi`;
export const PINYIN_LINES = "你好吗 nihaoma|我喜欢打字 woxihuandazi|今天天气很好 jintiantianqihenhao|山羊爬山 shanyangpashan|谢谢你 xiexieni|明天见 mingtianjian|我爱音乐 woaiyinyue|请喝茶 qinghecha|生日快乐 shengrikuaile|祝你好运 zhunihaoyun|好好学习 haohaoxuexi|天天向上 tiantianxiangshang|早上好 zaoshanghao|晚安 wanan|没关系 meiguanxi|慢慢来 manmanlai";

/** The Japanese course follows the kana table. Katakana is typed like hiragana. */
export const KANA: Array<[id: string, letters: string, words: string]> = [
  ["a", "あ い う え お", "あい いえ うえ あう いう あおい いい おおい うお おう いいえ おおう"],
  ["ka", "か き く け こ", "かお えき いけ あき こえ きく ここ あか くうき おおきい いく かう かき きおく けいかく あかい"],
  ["sa", "さ し す せ そ", "さけ すし かさ せかい いす しお そこ あさ おかし すいか せき すき しかく けしき おすし うそ あせ さいこう"],
  ["ta", "た ち つ て と", "たこ つき くち あした とし いと つくえ うた たけ ちかてつ とけい した そと つち たいせつ ちいさい おとうと たいこ"],
  ["na", "な に ぬ ね の", "なつ いぬ ねこ にく なに あに おかね なか ぬの さかな にし こねこ あなた きのう たぬき きのこ おなか"],
  ["ha", "は ひ ふ へ ほ", "はな ひと ふね ほし はこ はし ほそい ふたつ へそ はね ほね さいふ はなし ひこうき ふとい はたけ ほうほう"],
  ["ma", "ま み む め も", "まち みみ むし もち うみ なまえ あめ こめ まつ さむい みせ むすめ むすこ まめ もしもし みなみ のみもの うめ かめ"],
  ["yarawa", "や ゆ よ ら り る れ ろ わ を ん", "やま ゆき よる さくら とり くるま ゆうやけ いろ わたし ほん みかん せんせい やさい よやく きりん にわ ふゆ れきし さんすう しんかんせん やくそく おんせん にわとり ゆめ ひまわり"],
  ["daku", "が ざ だ ば ぱ", "かぎ みず でんわ ぱんだ えんぴつ たまご かぜ どうぶつ ばなな ぶどう てがみ ごはん さんぽ ぞう べんとう どようび げんき だいすき すずめ ひざ"],
  ["yoon", "きゃ しゅ ちょ", "きょう おちゃ しゃしん りょこう ひゃく びょういん ぎゅうにゅう じゅぎょう しゅくだい きんぎょ でんしゃ ちゅうい にんぎょう きょうりゅう じてんしゃ ちょうちょ しょうゆ きゅうり"],
  ["sokuon", "っ ー", "がっこう きって ざっし まっくろ コーヒー ノート スキー ケーキ サッカー カレー きっぷ しっぽ せっけん がっき テーブル サーカス いっしょ はっぱ バッタ"],
];
