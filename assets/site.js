/* =========================================================
   0. helpers
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* =========================================================
   1. data
   ========================================================= */
const WORDS = [
{h:'爱',p:"ài",e:"to love",lv:1},
{h:'八',p:"bā",e:"eight",lv:1},
{h:'爸爸',p:"bàba",e:"father",lv:1},
{h:'百',p:"bǎi",e:"hundred",lv:1},
{h:'杯子',p:"bēizi",e:"cup",lv:1},
{h:'北京',p:"Běijīng",e:"Beijing",lv:1},
{h:'本',p:"běn",e:"measure word for books",lv:1},
{h:'不',p:"bù",e:"not",lv:1},
{h:'茶',p:"chá",e:"tea",lv:1},
{h:'车',p:"chē",e:"car, vehicle",lv:1},
{h:'车站',p:"chēzhàn",e:"station",lv:1},
{h:'吃',p:"chī",e:"to eat",lv:1},
{h:'出租车',p:"chūzūchē",e:"taxi",lv:1},
{h:'错',p:"cuò",e:"wrong",lv:1},
{h:'打',p:"dǎ",e:"to hit, to play",lv:1},
{h:'大',p:"dà",e:"big",lv:1},
{h:'的',p:"de",e:"possessive particle",lv:1},
{h:'点',p:"diǎn",e:"a little; o'clock",lv:1},
{h:'电脑',p:"diànnǎo",e:"computer",lv:1},
{h:'电视',p:"diànshì",e:"television",lv:1},
{h:'电影',p:"diànyǐng",e:"movie",lv:1},
{h:'都',p:"dōu",e:"all, both",lv:1},
{h:'读',p:"dú",e:"to read",lv:1},
{h:'对',p:"duì",e:"correct, right",lv:1},
{h:'对不起',p:"duìbuqǐ",e:"sorry",lv:1},
{h:'多',p:"duō",e:"many, much",lv:1},
{h:'多少',p:"duōshao",e:"how much",lv:1},
{h:'儿子',p:"érzi",e:"son",lv:1},
{h:'二',p:"èr",e:"two",lv:1},
{h:'饭馆',p:"fànguǎn",e:"restaurant",lv:1},
{h:'飞机',p:"fēijī",e:"airplane",lv:1},
{h:'分',p:"fēn",e:"minute; cent",lv:1},
{h:'高兴',p:"gāoxìng",e:"happy",lv:1},
{h:'个',p:"gè",e:"general measure word",lv:1},
{h:'工作',p:"gōngzuò",e:"work, job",lv:1},
{h:'贵',p:"guì",e:"expensive",lv:1},
{h:'汉语',p:"Hànyǔ",e:"Chinese language",lv:1},
{h:'好',p:"hǎo",e:"good",lv:1},
{h:'好吃',p:"hǎochī",e:"tasty, delicious",lv:1},
{h:'号',p:"hào",e:"number; date",lv:1},
{h:'喝',p:"hē",e:"to drink",lv:1},
{h:'很',p:"hěn",e:"very",lv:1},
{h:'后',p:"hòu",e:"behind, after",lv:1},
{h:'回',p:"huí",e:"to return",lv:1},
{h:'会',p:"huì",e:"can, to know how",lv:1},
{h:'火车',p:"huǒchē",e:"train",lv:1},
{h:'鸡蛋',p:"jīdàn",e:"egg",lv:1},
{h:'几',p:"jǐ",e:"how many",lv:1},
{h:'家',p:"jiā",e:"home, family",lv:1},
{h:'件',p:"jiàn",e:"measure word for clothes",lv:1},
{h:'叫',p:"jiào",e:"to be called",lv:1},
{h:'今天',p:"jīntiān",e:"today",lv:1},
{h:'九',p:"jiǔ",e:"nine",lv:1},
{h:'咖啡',p:"kāfēi",e:"coffee",lv:1},
{h:'开',p:"kāi",e:"to open, to drive",lv:1},
{h:'看',p:"kàn",e:"to look, to watch",lv:1},
{h:'口',p:"kǒu",e:"mouth (measure for people)",lv:1},
{h:'块',p:"kuài",e:"piece; yuan (colloquial)",lv:1},
{h:'来',p:"lái",e:"to come",lv:1},
{h:'老师',p:"lǎoshī",e:"teacher",lv:1},
{h:'了',p:"le",e:"completed-action particle",lv:1},
{h:'累',p:"lèi",e:"tired",lv:1},
{h:'冷',p:"lěng",e:"cold",lv:1},
{h:'里',p:"lǐ",e:"inside, in",lv:1},
{h:'零',p:"líng",e:"zero",lv:1},
{h:'六',p:"liù",e:"six",lv:1},
{h:'妈妈',p:"māma",e:"mother",lv:1},
{h:'吗',p:"ma",e:"question particle",lv:1},
{h:'买',p:"mǎi",e:"to buy",lv:1},
{h:'卖',p:"mài",e:"to sell",lv:1},
{h:'忙',p:"máng",e:"busy",lv:1},
{h:'没',p:"méi",e:"not (have not)",lv:1},
{h:'没关系',p:"méi guānxi",e:"it's all right",lv:1},
{h:'米饭',p:"mǐfàn",e:"cooked rice",lv:1},
{h:'面条',p:"miàntiáo",e:"noodles",lv:1},
{h:'名字',p:"míngzi",e:"name",lv:1},
{h:'明天',p:"míngtiān",e:"tomorrow",lv:1},
{h:'哪',p:"nǎ",e:"which",lv:1},
{h:'哪儿',p:"nǎr",e:"where",lv:1},
{h:'那',p:"nà",e:"that",lv:1},
{h:'呢',p:"ne",e:"question particle (and you?)",lv:1},
{h:'能',p:"néng",e:"can, to be able",lv:1},
{h:'你',p:"nǐ",e:"you",lv:1},
{h:'你好',p:"nǐhǎo",e:"hello",lv:1},
{h:'你们',p:"nǐmen",e:"you (plural)",lv:1},
{h:'年',p:"nián",e:"year",lv:1},
{h:'牛奶',p:"niúnǎi",e:"milk",lv:1},
{h:'朋友',p:"péngyou",e:"friend",lv:1},
{h:'漂亮',p:"piàoliang",e:"pretty",lv:1},
{h:'苹果',p:"píngguǒ",e:"apple",lv:1},
{h:'七',p:"qī",e:"seven",lv:1},
{h:'汽车',p:"qìchē",e:"car",lv:1},
{h:'千',p:"qiān",e:"thousand",lv:1},
{h:'前',p:"qián",e:"front, before",lv:1},
{h:'钱',p:"qián",e:"money",lv:1},
{h:'请',p:"qǐng",e:"please; to invite",lv:1},
{h:'去',p:"qù",e:"to go",lv:1},
{h:'热',p:"rè",e:"hot",lv:1},
{h:'人',p:"rén",e:"person",lv:1},
{h:'认识',p:"rènshi",e:"to know (a person)",lv:1},
{h:'日',p:"rì",e:"day (of the month)",lv:1},
{h:'三',p:"sān",e:"three",lv:1},
{h:'商店',p:"shāngdiàn",e:"shop",lv:1},
{h:'上',p:"shàng",e:"up, on top",lv:1},
{h:'上午',p:"shàngwǔ",e:"morning",lv:1},
{h:'少',p:"shǎo",e:"few, little",lv:1},
{h:'谁',p:"shéi",e:"who",lv:1},
{h:'什么',p:"shénme",e:"what",lv:1},
{h:'十',p:"shí",e:"ten",lv:1},
{h:'时候',p:"shíhou",e:"time, moment",lv:1},
{h:'时间',p:"shíjiān",e:"time",lv:1},
{h:'是',p:"shì",e:"to be",lv:1},
{h:'手机',p:"shǒujī",e:"mobile phone",lv:1},
{h:'书',p:"shū",e:"book",lv:1},
{h:'水',p:"shuǐ",e:"water",lv:1},
{h:'水果',p:"shuǐguǒ",e:"fruit",lv:1},
{h:'睡觉',p:"shuìjiào",e:"to sleep",lv:1},
{h:'说',p:"shuō",e:"to speak",lv:1},
{h:'四',p:"sì",e:"four",lv:1},
{h:'岁',p:"suì",e:"years of age",lv:1},
{h:'他',p:"tā",e:"he, him",lv:1},
{h:'他们',p:"tāmen",e:"they",lv:1},
{h:'她',p:"tā",e:"she, her",lv:1},
{h:'太',p:"tài",e:"too, excessively",lv:1},
{h:'天气',p:"tiānqì",e:"weather",lv:1},
{h:'听',p:"tīng",e:"to listen",lv:1},
{h:'同学',p:"tóngxué",e:"classmate",lv:1},
{h:'外',p:"wài",e:"outside",lv:1},
{h:'晚上',p:"wǎnshang",e:"evening",lv:1},
{h:'万',p:"wàn",e:"ten thousand",lv:1},
{h:'为什么',p:"wèishénme",e:"why",lv:1},
{h:'问',p:"wèn",e:"to ask",lv:1},
{h:'我',p:"wǒ",e:"I, me",lv:1},
{h:'我们',p:"wǒmen",e:"we, us",lv:1},
{h:'五',p:"wǔ",e:"five",lv:1},
{h:'喜欢',p:"xǐhuan",e:"to like",lv:1},
{h:'下',p:"xià",e:"down, below",lv:1},
{h:'下午',p:"xiàwǔ",e:"afternoon",lv:1},
{h:'下雪',p:"xià xuě",e:"to snow",lv:1},
{h:'下雨',p:"xiàyǔ",e:"to rain",lv:1},
{h:'先生',p:"xiānsheng",e:"sir, mister",lv:1},
{h:'现在',p:"xiànzài",e:"now",lv:1},
{h:'想',p:"xiǎng",e:"to want, to miss",lv:1},
{h:'小',p:"xiǎo",e:"small",lv:1},
{h:'写',p:"xiě",e:"to write",lv:1},
{h:'谢谢',p:"xièxie",e:"thank you",lv:1},
{h:'新',p:"xīn",e:"new",lv:1},
{h:'星期',p:"xīngqī",e:"week",lv:1},
{h:'学生',p:"xuésheng",e:"student",lv:1},
{h:'学习',p:"xuéxí",e:"to study",lv:1},
{h:'学校',p:"xuéxiào",e:"school",lv:1},
{h:'要',p:"yào",e:"to want; will",lv:1},
{h:'也',p:"yě",e:"also, too",lv:1},
{h:'一',p:"yī",e:"one",lv:1},
{h:'衣服',p:"yīfu",e:"clothes",lv:1},
{h:'医生',p:"yīshēng",e:"doctor",lv:1},
{h:'医院',p:"yīyuàn",e:"hospital",lv:1},
{h:'椅子',p:"yǐzi",e:"chair",lv:1},
{h:'有',p:"yǒu",e:"to have",lv:1},
{h:'右',p:"yòu",e:"right",lv:1},
{h:'元',p:"yuán",e:"yuan",lv:1},
{h:'月',p:"yuè",e:"month",lv:1},
{h:'再见',p:"zàijiàn",e:"goodbye",lv:1},
{h:'在',p:"zài",e:"at, in",lv:1},
{h:'早上',p:"zǎoshang",e:"morning",lv:1},
{h:'怎么',p:"zěnme",e:"how",lv:1},
{h:'怎么样',p:"zěnmeyàng",e:"how about, how is it",lv:1},
{h:'找',p:"zhǎo",e:"to look for",lv:1},
{h:'这',p:"zhè",e:"this",lv:1},
{h:'只',p:"zhī",e:"measure word for animals",lv:1},
{h:'中国',p:"Zhōngguó",e:"China",lv:1},
{h:'中午',p:"zhōngwǔ",e:"noon",lv:1},
{h:'住',p:"zhù",e:"to live (somewhere)",lv:1},
{h:'桌子',p:"zhuōzi",e:"table",lv:1},
{h:'昨天',p:"zuótiān",e:"yesterday",lv:1},
{h:'左',p:"zuǒ",e:"left",lv:1},
{h:'坐',p:"zuò",e:"to sit",lv:1},
{h:'吧',p:"ba",e:"suggestion particle",lv:2},
{h:'白',p:"bái",e:"white",lv:2},
{h:'帮忙',p:"bāngmáng",e:"to help out",lv:2},
{h:'报纸',p:"bàozhǐ",e:"newspaper",lv:2},
{h:'北',p:"běi",e:"north",lv:2},
{h:'比',p:"bǐ",e:"than, to compare",lv:2},
{h:'便宜',p:"piányi",e:"cheap, inexpensive",lv:2},
{h:'别',p:"bié",e:"don't",lv:2},
{h:'宾馆',p:"bīnguǎn",e:"hotel",lv:2},
{h:'唱歌',p:"chànggē",e:"to sing",lv:2},
{h:'出',p:"chū",e:"to go out",lv:2},
{h:'穿',p:"chuān",e:"to wear",lv:2},
{h:'次',p:"cì",e:"time, occurrence",lv:2},
{h:'从',p:"cóng",e:"from",lv:2},
{h:'大家',p:"dàjiā",e:"everyone",lv:2},
{h:'到',p:"dào",e:"to arrive, to reach",lv:2},
{h:'得',p:"dé",e:"structural particle (degree)",lv:2},
{h:'地铁',p:"dìtiě",e:"subway",lv:2},
{h:'地图',p:"dìtú",e:"map",lv:2},
{h:'等',p:"děng",e:"to wait",lv:2},
{h:'东',p:"dōng",e:"east",lv:2},
{h:'懂',p:"dǒng",e:"to understand",lv:2},
{h:'房间',p:"fángjiān",e:"room",lv:2},
{h:'非常',p:"fēicháng",e:"extremely",lv:2},
{h:'风',p:"fēng",e:"wind",lv:2},
{h:'服务员',p:"fúwùyuán",e:"waiter, attendant",lv:2},
{h:'告诉',p:"gàosu",e:"to tell",lv:2},
{h:'哥哥',p:"gēge",e:"older brother",lv:2},
{h:'给',p:"gěi",e:"to give",lv:2},
{h:'公共汽车',p:"gōnggòng qìchē",e:"bus",lv:2},
{h:'公司',p:"gōngsī",e:"company",lv:2},
{h:'过',p:"guò",e:"to pass; experienced-action particle",lv:2},
{h:'还',p:"hái",e:"still, also",lv:2},
{h:'孩子',p:"háizi",e:"child",lv:2},
{h:'黑',p:"hēi",e:"black",lv:2},
{h:'红',p:"hóng",e:"red",lv:2},
{h:'火车站',p:"huǒchēzhàn",e:"train station",lv:2},
{h:'机场',p:"jīchǎng",e:"airport",lv:2},
{h:'健康',p:"jiànkāng",e:"healthy",lv:2},
{h:'教室',p:"jiàoshì",e:"classroom",lv:2},
{h:'结束',p:"jiéshù",e:"to end",lv:2},
{h:'姐姐',p:"jiějie",e:"older sister",lv:2},
{h:'介绍',p:"jièshào",e:"to introduce",lv:2},
{h:'近',p:"jìn",e:"near",lv:2},
{h:'进',p:"jìn",e:"to enter",lv:2},
{h:'旧',p:"jiù",e:"old",lv:2},
{h:'就',p:"jiù",e:"then, just",lv:2},
{h:'觉得',p:"juéde",e:"to feel, to think",lv:2},
{h:'开始',p:"kāishǐ",e:"to begin",lv:2},
{h:'考试',p:"kǎoshì",e:"exam",lv:2},
{h:'可能',p:"kěnéng",e:"maybe, possible",lv:2},
{h:'可以',p:"kěyǐ",e:"can, may",lv:2},
{h:'课',p:"kè",e:"lesson, class",lv:2},
{h:'快',p:"kuài",e:"fast",lv:2},
{h:'快乐',p:"kuàilè",e:"happy",lv:2},
{h:'蓝',p:"lán",e:"blue",lv:2},
{h:'篮球',p:"lánqiú",e:"basketball",lv:2},
{h:'离',p:"lí",e:"from (distance)",lv:2},
{h:'里面',p:"lǐmiàn",e:"inside",lv:2},
{h:'两',p:"liǎng",e:"two (before a measure word)",lv:2},
{h:'路',p:"lù",e:"road, route",lv:2},
{h:'旅游',p:"lǚyóu",e:"to travel",lv:2},
{h:'慢',p:"màn",e:"slow",lv:2},
{h:'每',p:"měi",e:"every, each",lv:2},
{h:'妹妹',p:"mèimei",e:"younger sister",lv:2},
{h:'门',p:"mén",e:"door, gate",lv:2},
{h:'男',p:"nán",e:"male",lv:2},
{h:'南',p:"nán",e:"south",lv:2},
{h:'您',p:"nín",e:"you (polite)",lv:2},
{h:'女',p:"nǚ",e:"female",lv:2},
{h:'旁边',p:"pángbiān",e:"beside, next to",lv:2},
{h:'跑步',p:"pǎobù",e:"to run",lv:2},
{h:'票',p:"piào",e:"ticket",lv:2},
{h:'妻子',p:"qīzi",e:"wife",lv:2},
{h:'起床',p:"qǐchuáng",e:"to get up",lv:2},
{h:'铅笔',p:"qiānbǐ",e:"pencil",lv:2},
{h:'晴',p:"qíng",e:"sunny",lv:2},
{h:'去年',p:"qùnián",e:"last year",lv:2},
{h:'让',p:"ràng",e:"to let, to allow",lv:2},
{h:'上班',p:"shàngbān",e:"to go to work",lv:2},
{h:'身体',p:"shēntǐ",e:"body, health",lv:2},
{h:'生病',p:"shēngbìng",e:"to fall ill",lv:2},
{h:'生日',p:"shēngrì",e:"birthday",lv:2},
{h:'事情',p:"shìqing",e:"matter, affair",lv:2},
{h:'手表',p:"shǒubiǎo",e:"wristwatch",lv:2},
{h:'舒服',p:"shūfu",e:"comfortable",lv:2},
{h:'说话',p:"shuōhuà",e:"to speak, to talk",lv:2},
{h:'送',p:"sòng",e:"to give, to deliver",lv:2},
{h:'虽然',p:"suīrán",e:"although",lv:2},
{h:'所以',p:"suǒyǐ",e:"therefore, so",lv:2},
{h:'它',p:"tā",e:"it",lv:2},
{h:'题',p:"tí",e:"question, problem (test)",lv:2},
{h:'跳舞',p:"tiàowǔ",e:"to dance",lv:2},
{h:'外面',p:"wàimiàn",e:"outside",lv:2},
{h:'完',p:"wán",e:"to finish",lv:2},
{h:'玩',p:"wán",e:"to play, to have fun",lv:2},
{h:'往',p:"wǎng",e:"towards",lv:2},
{h:'忘',p:"wàng",e:"to forget",lv:2},
{h:'问题',p:"wèntí",e:"question, problem",lv:2},
{h:'西',p:"xī",e:"west",lv:2},
{h:'西瓜',p:"xīguā",e:"watermelon",lv:2},
{h:'希望',p:"xīwàng",e:"to hope",lv:2},
{h:'习惯',p:"xíguàn",e:"habit",lv:2},
{h:'洗',p:"xǐ",e:"to wash",lv:2},
{h:'洗手间',p:"xǐshǒujiān",e:"restroom",lv:2},
{h:'小时',p:"xiǎoshí",e:"hour",lv:2},
{h:'笑',p:"xiào",e:"to laugh",lv:2},
{h:'行李箱',p:"xínglixiāng",e:"suitcase",lv:2},
{h:'姓',p:"xìng",e:"surname; to be surnamed",lv:2},
{h:'休息',p:"xiūxi",e:"to rest",lv:2},
{h:'雪',p:"xuě",e:"snow",lv:2},
{h:'颜色',p:"yánsè",e:"colour",lv:2},
{h:'眼睛',p:"yǎnjing",e:"eye",lv:2},
{h:'羊肉',p:"yángròu",e:"mutton",lv:2},
{h:'药',p:"yào",e:"medicine",lv:2},
{h:'药店',p:"yàodiàn",e:"pharmacy",lv:2},
{h:'一起',p:"yīqǐ",e:"together",lv:2},
{h:'已经',p:"yǐjīng",e:"already",lv:2},
{h:'意思',p:"yìsi",e:"meaning",lv:2},
{h:'因为',p:"yīnwèi",e:"because",lv:2},
{h:'阴',p:"yīn",e:"cloudy, overcast",lv:2},
{h:'音乐',p:"yīnyuè",e:"music",lv:2},
{h:'银行',p:"yínháng",e:"bank",lv:2},
{h:'饮料',p:"yǐnliào",e:"drink, beverage",lv:2},
{h:'应该',p:"yīnggāi",e:"should, ought to",lv:2},
{h:'游泳',p:"yóuyǒng",e:"swimming",lv:2},
{h:'右边',p:"yòubian",e:"right side",lv:2},
{h:'鱼',p:"yú",e:"fish",lv:2},
{h:'远',p:"yuǎn",e:"far",lv:2},
{h:'再',p:"zài",e:"again, once more",lv:2},
{h:'丈夫',p:"zhàngfu",e:"husband",lv:2},
{h:'着',p:"zhe",e:"aspect particle (continuous)",lv:2},
{h:'真',p:"zhēn",e:"really, genuine",lv:2},
{h:'正在',p:"zhèngzài",e:"in the middle of doing",lv:2},
{h:'知道',p:"zhīdào",e:"to know (a fact)",lv:2},
{h:'准备',p:"zhǔnbèi",e:"to prepare",lv:2},
{h:'走',p:"zǒu",e:"to walk, to go",lv:2},
{h:'足球',p:"zúqiú",e:"soccer",lv:2},
{h:'最',p:"zuì",e:"most",lv:2},
{h:'左边',p:"zuǒbian",e:"left side",lv:2},
{h:'阿姨',p:"āyí",e:"aunt; auntie",lv:3},
{h:'安静',p:"ānjìng",e:"quiet",lv:3},
{h:'把',p:"bǎ",e:"disposal marker (take sth and...)",lv:3},
{h:'班',p:"bān",e:"class, shift",lv:3},
{h:'搬',p:"bān",e:"to move (house, object)",lv:3},
{h:'办法',p:"bànfǎ",e:"way, method",lv:3},
{h:'办公室',p:"bàngōngshì",e:"office",lv:3},
{h:'半',p:"bàn",e:"half",lv:3},
{h:'包',p:"bāo",e:"bag; to wrap",lv:3},
{h:'饱',p:"bǎo",e:"full (after eating)",lv:3},
{h:'北方',p:"běifāng",e:"the north",lv:3},
{h:'被',p:"bèi",e:"by (passive marker)",lv:3},
{h:'鼻子',p:"bízi",e:"nose",lv:3},
{h:'比较',p:"bǐjiào",e:"fairly, relatively",lv:3},
{h:'比赛',p:"bǐsài",e:"match, competition",lv:3},
{h:'笔记本',p:"bǐjìběn",e:"notebook; laptop",lv:3},
{h:'必须',p:"bìxū",e:"must, have to",lv:3},
{h:'变化',p:"biànhuà",e:"change",lv:3},
{h:'表示',p:"biǎoshì",e:"to express, to indicate",lv:3},
{h:'表演',p:"biǎoyǎn",e:"to perform, performance",lv:3},
{h:'别人',p:"biérén",e:"other people",lv:3},
{h:'冰箱',p:"bīngxiāng",e:"refrigerator",lv:3},
{h:'才',p:"cái",e:"only then, just",lv:3},
{h:'菜单',p:"càidān",e:"menu",lv:3},
{h:'参加',p:"cānjiā",e:"to take part in",lv:3},
{h:'草',p:"cǎo",e:"grass",lv:3},
{h:'层',p:"céng",e:"storey, floor",lv:3},
{h:'差',p:"chà",e:"to differ; short of",lv:3},
{h:'超市',p:"chāoshì",e:"supermarket",lv:3},
{h:'衬衫',p:"chènshān",e:"shirt",lv:3},
{h:'成绩',p:"chéngjì",e:"grade, result (of a test)",lv:3},
{h:'城市',p:"chéngshì",e:"city",lv:3},
{h:'迟到',p:"chídào",e:"to be late",lv:3},
{h:'出生',p:"chūshēng",e:"to be born",lv:3},
{h:'除了',p:"chúle",e:"except, besides",lv:3},
{h:'厨房',p:"chúfáng",e:"kitchen",lv:3},
{h:'船',p:"chuán",e:"boat, ship",lv:3},
{h:'春',p:"chūn",e:"spring",lv:3},
{h:'词语',p:"cíyǔ",e:"word, term",lv:3},
{h:'从来',p:"cónglái",e:"ever, never (with 不)",lv:3},
{h:'粗心',p:"cūxīn",e:"careless",lv:3},
{h:'存',p:"cún",e:"to deposit, to save",lv:3},
{h:'打扫',p:"dǎsǎo",e:"to clean up",lv:3},
{h:'打算',p:"dǎsuàn",e:"to plan, intention",lv:3},
{h:'带',p:"dài",e:"to bring, to carry",lv:3},
{h:'担心',p:"dānxīn",e:"to worry",lv:3},
{h:'蛋糕',p:"dàngāo",e:"cake",lv:3},
{h:'当然',p:"dāngrán",e:"of course",lv:3},
{h:'地',p:"de",e:"ground, earth",lv:3},
{h:'地方',p:"dìfang",e:"place",lv:3},
{h:'灯',p:"dēng",e:"lamp, light",lv:3},
{h:'电梯',p:"diàntī",e:"lift, elevator",lv:3},
{h:'电子邮件',p:"diànzǐ yóujiàn",e:"email",lv:3},
{h:'丢',p:"diū",e:"to lose, to throw away",lv:3},
{h:'冬',p:"dōng",e:"winter",lv:3},
{h:'动物',p:"dòngwù",e:"animal",lv:3},
{h:'段',p:"duàn",e:"paragraph, section",lv:3},
{h:'锻炼',p:"duànliàn",e:"to exercise",lv:3},
{h:'对话',p:"duìhuà",e:"dialogue",lv:3},
{h:'饿',p:"è",e:"hungry",lv:3},
{h:'而且',p:"érqiě",e:"moreover, and also",lv:3},
{h:'发烧',p:"fāshāo",e:"to have a fever",lv:3},
{h:'发现',p:"fāxiàn",e:"to discover",lv:3},
{h:'方便',p:"fāngbiàn",e:"convenient",lv:3},
{h:'放',p:"fàng",e:"to put, to place",lv:3},
{h:'放心',p:"fàngxīn",e:"to feel relieved",lv:3},
{h:'附近',p:"fùjìn",e:"nearby",lv:3},
{h:'复习',p:"fùxí",e:"to review, to revise",lv:3},
{h:'敢',p:"gǎn",e:"to dare",lv:3},
{h:'感冒',p:"gǎnmào",e:"to catch a cold",lv:3},
{h:'感兴趣',p:"gǎn xìngqù",e:"to be interested in",lv:3},
{h:'干净',p:"gānjìng",e:"clean",lv:3},
{h:'刚才',p:"gāngcái",e:"just now",lv:3},
{h:'个子',p:"gèzi",e:"height, build (of a person)",lv:3},
{h:'根据',p:"gēnjù",e:"according to, based on",lv:3},
{h:'跟',p:"gēn",e:"with; to follow",lv:3},
{h:'更',p:"gèng",e:"more, even more",lv:3},
{h:'工资',p:"gōngzī",e:"salary, wage",lv:3},
{h:'公里',p:"gōnglǐ",e:"kilometre",lv:3},
{h:'功夫',p:"gōngfu",e:"kung fu; effort",lv:3},
{h:'共同',p:"gòngtóng",e:"common, shared",lv:3},
{h:'故事',p:"gùshi",e:"story",lv:3},
{h:'刮风',p:"guā fēng",e:"to be windy",lv:3},
{h:'关',p:"guān",e:"to close; to turn off",lv:3},
{h:'关系',p:"guānxì",e:"relationship, connection",lv:3},
{h:'关心',p:"guānxīn",e:"to care about",lv:3},
{h:'关于',p:"guānyú",e:"about, regarding",lv:3},
{h:'国家',p:"guójiā",e:"country",lv:3},
{h:'过去',p:"guòqù",e:"past; to go over",lv:3},
{h:'还是',p:"háishi",e:"or; still",lv:3},
{h:'害怕',p:"hàipà",e:"to be afraid",lv:3},
{h:'好像',p:"hǎoxiàng",e:"to seem, to be like",lv:3},
{h:'号码',p:"hàomǎ",e:"number",lv:3},
{h:'河',p:"hé",e:"river",lv:3},
{h:'黑板',p:"hēibǎn",e:"blackboard",lv:3},
{h:'后来',p:"hòulái",e:"later, afterwards",lv:3},
{h:'护照',p:"hùzhào",e:"passport",lv:3},
{h:'花',p:"huā",e:"flower; to spend",lv:3},
{h:'画',p:"huà",e:"to draw, picture",lv:3},
{h:'坏',p:"huài",e:"bad, broken",lv:3},
{h:'换',p:"huàn",e:"to change, to exchange",lv:3},
{h:'会议',p:"huìyì",e:"meeting, conference",lv:3},
{h:'或者',p:"huòzhě",e:"or, perhaps",lv:3},
{h:'机会',p:"jīhuì",e:"opportunity, chance",lv:3},
{h:'极',p:"jí",e:"extremely",lv:3},
{h:'几乎',p:"jīhū",e:"almost",lv:3},
{h:'计划',p:"jìhuà",e:"plan",lv:3},
{h:'记得',p:"jìde",e:"to remember",lv:3},
{h:'季节',p:"jìjié",e:"season",lv:3},
{h:'检查',p:"jiǎnchá",e:"to check, to examine",lv:3},
{h:'简单',p:"jiǎndān",e:"simple",lv:3},
{h:'见面',p:"jiànmiàn",e:"to meet",lv:3},
{h:'讲',p:"jiǎng",e:"to speak, to explain",lv:3},
{h:'角',p:"jiǎo",e:"corner; horn",lv:3},
{h:'脚',p:"jiǎo",e:"foot",lv:3},
{h:'教',p:"jiāo",e:"to teach",lv:3},
{h:'接',p:"jiē",e:"to receive, to pick up",lv:3},
{h:'街道',p:"jiēdào",e:"street",lv:3},
{h:'节目',p:"jiémù",e:"programme, show",lv:3},
{h:'节日',p:"jiérì",e:"festival",lv:3},
{h:'结婚',p:"jiéhūn",e:"to get married",lv:3},
{h:'解决',p:"jiějué",e:"to solve, to resolve",lv:3},
{h:'借',p:"jiè",e:"to borrow, to lend",lv:3},
{h:'经常',p:"jīngcháng",e:"often",lv:3},
{h:'经过',p:"jīngguò",e:"to pass by; process",lv:3},
{h:'经理',p:"jīnglǐ",e:"manager",lv:3},
{h:'久',p:"jiǔ",e:"long (of time)",lv:3},
{h:'句子',p:"jùzi",e:"sentence",lv:3},
{h:'决定',p:"juédìng",e:"to decide, decision",lv:3},
{h:'可爱',p:"kě'ài",e:"cute, lovely",lv:3},
{h:'渴',p:"kě",e:"thirsty",lv:3},
{h:'刻',p:"kè",e:"quarter of an hour",lv:3},
{h:'客人',p:"kèrén",e:"guest, customer",lv:3},
{h:'课文',p:"kèwén",e:"text (of a lesson)",lv:3},
{h:'空调',p:"kōngtiáo",e:"air conditioner",lv:3},
{h:'哭',p:"kū",e:"to cry",lv:3},
{h:'裤子',p:"kùzi",e:"trousers, pants",lv:3},
{h:'筷子',p:"kuàizi",e:"chopsticks",lv:3},
{h:'困',p:"kùn",e:"sleepy",lv:3},
{h:'老',p:"lǎo",e:"old; always",lv:3},
{h:'了解',p:"liǎojiě",e:"to understand, to know about",lv:3},
{h:'离开',p:"líkāi",e:"to leave, to depart",lv:3},
{h:'礼物',p:"lǐwù",e:"gift, present",lv:3},
{h:'历史',p:"lìshǐ",e:"history",lv:3},
{h:'脸',p:"liǎn",e:"face",lv:3},
{h:'练习',p:"liànxí",e:"to practise, exercise",lv:3},
{h:'辆',p:"liàng",e:"measure word for vehicles",lv:3},
{h:'聊天',p:"liáotiān",e:"to chat",lv:3},
{h:'邻居',p:"línjū",e:"neighbour",lv:3},
{h:'留学',p:"liúxué",e:"to study abroad",lv:3},
{h:'楼',p:"lóu",e:"building, storey",lv:3},
{h:'绿',p:"lǜ",e:"green",lv:3},
{h:'马',p:"mǎ",e:"horse",lv:3},
{h:'马上',p:"mǎshàng",e:"at once, immediately",lv:3},
{h:'满意',p:"mǎnyì",e:"satisfied",lv:3},
{h:'帽子',p:"màozi",e:"hat, cap",lv:3},
{h:'米',p:"mǐ",e:"metre; rice",lv:3},
{h:'面包',p:"miànbāo",e:"bread",lv:3},
{h:'明白',p:"míngbai",e:"to understand, clear",lv:3},
{h:'拿',p:"ná",e:"to take, to hold",lv:3},
{h:'奶奶',p:"nǎinai",e:"grandmother",lv:3},
{h:'难',p:"nán",e:"difficult",lv:3},
{h:'难过',p:"nánguò",e:"sad, upset",lv:3},
{h:'年级',p:"niánjí",e:"grade, year (at school)",lv:3},
{h:'年轻',p:"niánqīng",e:"young",lv:3},
{h:'鸟',p:"niǎo",e:"bird",lv:3},
{h:'努力',p:"nǔlì",e:"to work hard, effort",lv:3},
{h:'爬山',p:"pá shān",e:"to climb a mountain",lv:3},
{h:'盘子',p:"pánzi",e:"plate, dish",lv:3},
{h:'胖',p:"pàng",e:"fat, plump",lv:3},
{h:'皮鞋',p:"píxié",e:"leather shoes",lv:3},
{h:'瓶子',p:"píngzi",e:"bottle",lv:3},
{h:'其实',p:"qíshí",e:"actually, in fact",lv:3},
{h:'其他',p:"qítā",e:"other, the rest",lv:3},
{h:'奇怪',p:"qíguài",e:"strange, odd",lv:3},
{h:'骑',p:"qí",e:"to ride (a bike, horse)",lv:3},
{h:'起飞',p:"qǐfēi",e:"to take off",lv:3},
{h:'起来',p:"qǐlái",e:"to get up; to rise",lv:3},
{h:'清楚',p:"qīngchu",e:"clear, distinct",lv:3},
{h:'秋',p:"qiū",e:"autumn",lv:3},
{h:'裙子',p:"qúnzi",e:"skirt, dress",lv:3},
{h:'然后',p:"ránhòu",e:"then, afterwards",lv:3},
{h:'热情',p:"rèqíng",e:"warm, enthusiastic",lv:3},
{h:'认为',p:"rènwéi",e:"to think, to believe",lv:3},
{h:'认真',p:"rènzhēn",e:"serious, conscientious",lv:3},
{h:'容易',p:"róngyì",e:"easy",lv:3},
{h:'如果',p:"rúguǒ",e:"if",lv:3},
{h:'伞',p:"sǎn",e:"umbrella",lv:3},
{h:'上网',p:"shàngwǎng",e:"to go online",lv:3},
{h:'生气',p:"shēngqì",e:"to be angry",lv:3},
{h:'声音',p:"shēngyīn",e:"sound, voice",lv:3},
{h:'世界',p:"shìjiè",e:"world",lv:3},
{h:'试',p:"shì",e:"to try, to test",lv:3},
{h:'瘦',p:"shòu",e:"thin, lean",lv:3},
{h:'叔叔',p:"shūshu",e:"uncle",lv:3},
{h:'树',p:"shù",e:"tree",lv:3},
{h:'数学',p:"shùxué",e:"mathematics",lv:3},
{h:'刷牙',p:"shuā yá",e:"to brush one's teeth",lv:3},
{h:'水平',p:"shuǐpíng",e:"level, standard",lv:3},
{h:'司机',p:"sījī",e:"driver",lv:3},
{h:'太阳',p:"tàiyáng",e:"sun",lv:3},
{h:'特别',p:"tèbié",e:"especially, special",lv:3},
{h:'疼',p:"téng",e:"to ache, to hurt",lv:3},
{h:'提高',p:"tígāo",e:"to raise, to improve",lv:3},
{h:'体育',p:"tǐyù",e:"physical education, sport",lv:3},
{h:'甜',p:"tián",e:"sweet",lv:3},
{h:'条',p:"tiáo",e:"measure word for long things",lv:3},
{h:'同事',p:"tóngshì",e:"colleague",lv:3},
{h:'同意',p:"tóngyì",e:"to agree",lv:3},
{h:'头发',p:"tóufa",e:"hair (on the head)",lv:3},
{h:'突然',p:"tūrán",e:"suddenly",lv:3},
{h:'图书馆',p:"túshūguǎn",e:"library",lv:3},
{h:'腿',p:"tuǐ",e:"leg",lv:3},
{h:'为了',p:"wèile",e:"in order to, for",lv:3},
{h:'洗澡',p:"xǐzǎo",e:"to take a shower",lv:3},
{h:'夏',p:"xià",e:"summer",lv:3},
{h:'先',p:"xiān",e:"first, before",lv:3},
{h:'相信',p:"xiāngxìn",e:"to believe",lv:3},
{h:'香蕉',p:"xiāngjiāo",e:"banana",lv:3},
{h:'向',p:"xiàng",e:"towards, to face",lv:3},
{h:'像',p:"xiàng",e:"to look like, resemble",lv:3},
{h:'小心',p:"xiǎoxīn",e:"careful, to be careful",lv:3},
{h:'校长',p:"xiàozhǎng",e:"headmaster, principal",lv:3},
{h:'新闻',p:"xīnwén",e:"news",lv:3},
{h:'新鲜',p:"xīnxiān",e:"fresh",lv:3},
{h:'信',p:"xìn",e:"letter; to believe",lv:3},
{h:'需要',p:"xūyào",e:"to need",lv:3},
{h:'选择',p:"xuǎnzé",e:"to choose, choice",lv:3},
{h:'要求',p:"yāoqiú",e:"to require, requirement",lv:3},
{h:'爷爷',p:"yéye",e:"grandfather",lv:3},
{h:'一般',p:"yībān",e:"general, ordinary",lv:3},
{h:'一边',p:"yībiān",e:"while, on one side",lv:3},
{h:'一定',p:"yīdìng",e:"certainly, must",lv:3},
{h:'一共',p:"yīgòng",e:"in total, altogether",lv:3},
{h:'一会儿',p:"yīhuìr",e:"a little while",lv:3},
{h:'一样',p:"yīyàng",e:"the same",lv:3},
{h:'一直',p:"yīzhí",e:"all along, continuously",lv:3},
{h:'以后',p:"yǐhòu",e:"after, later",lv:3},
{h:'以前',p:"yǐqián",e:"before, previously",lv:3},
{h:'以为',p:"yǐwéi",e:"to assume wrongly",lv:3},
{h:'印象',p:"yìnxiàng",e:"impression",lv:3},
{h:'赢',p:"yíng",e:"to win",lv:3},
{h:'用',p:"yòng",e:"to use",lv:3},
{h:'游戏',p:"yóuxì",e:"game",lv:3},
{h:'有名',p:"yǒumíng",e:"famous, well known",lv:3},
{h:'又',p:"yòu",e:"again; and also",lv:3},
{h:'遇到',p:"yùdào",e:"to run into, to meet",lv:3},
{h:'愿意',p:"yuànyì",e:"to be willing",lv:3},
{h:'月亮',p:"yuèliang",e:"moon",lv:3},
{h:'照顾',p:"zhàogù",e:"to look after",lv:3},
{h:'照片',p:"zhàopiàn",e:"photograph",lv:3},
{h:'照相机',p:"zhàoxiàngjī",e:"camera",lv:3},
{h:'着急',p:"zháojí",e:"anxious, in a hurry",lv:3},
{h:'中间',p:"zhōngjiān",e:"middle",lv:3},
{h:'终于',p:"zhōngyú",e:"finally, at last",lv:3},
{h:'种',p:"zhǒng",e:"kind, sort; to plant",lv:3},
{h:'重要',p:"zhòngyào",e:"important",lv:3},
{h:'周末',p:"zhōumò",e:"weekend",lv:3},
{h:'主要',p:"zhǔyào",e:"main, principal",lv:3},
{h:'注意',p:"zhùyì",e:"to pay attention to",lv:3},
{h:'祝',p:"zhù",e:"to wish (well)",lv:3},
{h:'字典',p:"zìdiǎn",e:"dictionary",lv:3},
{h:'自己',p:"zìjǐ",e:"oneself",lv:3},
{h:'总是',p:"zǒngshì",e:"always",lv:3},
{h:'嘴',p:"zuǐ",e:"mouth",lv:3},
{h:'最后',p:"zuìhòu",e:"finally, in the end",lv:3},
{h:'最近',p:"zuìjìn",e:"recently",lv:3},
{h:'作业',p:"zuòyè",e:"homework",lv:3},
{h:'作用',p:"zuòyòng",e:"effect, function",lv:3},
{h:'安排',p:"ānpái",e:"to arrange",lv:4},
{h:'安全',p:"ānquán",e:"safe, security",lv:4},
{h:'安慰',p:"ānwèi",e:"to comfort",lv:4},
{h:'安装',p:"ānzhuāng",e:"to install",lv:4},
{h:'按时',p:"ànshí",e:"on time",lv:4},
{h:'按照',p:"ànzhào",e:"according to",lv:4},
{h:'包括',p:"bāokuò",e:"to include",lv:4},
{h:'保护',p:"bǎohù",e:"to protect",lv:4},
{h:'保险',p:"bǎoxiǎn",e:"insurance",lv:4},
{h:'保证',p:"bǎozhèng",e:"to guarantee",lv:4},
{h:'报到',p:"bàodào",e:"to register, to report",lv:4},
{h:'报道',p:"bàodào",e:"to report (news)",lv:4},
{h:'报告',p:"bàogào",e:"report",lv:4},
{h:'报名',p:"bàomíng",e:"to sign up",lv:4},
{h:'抱歉',p:"bàoqiàn",e:"sorry",lv:4},
{h:'倍',p:"bèi",e:"times, -fold",lv:4},
{h:'本来',p:"běnlái",e:"originally",lv:4},
{h:'本领',p:"běnlǐng",e:"skill, ability",lv:4},
{h:'本质',p:"běnzhì",e:"essence",lv:4},
{h:'比例',p:"bǐlì",e:"proportion",lv:4},
{h:'笔记',p:"bǐjì",e:"notes",lv:4},
{h:'毕竟',p:"bìjìng",e:"after all",lv:4},
{h:'毕业',p:"bìyè",e:"to graduate",lv:4},
{h:'避免',p:"bìmiǎn",e:"to avoid",lv:4},
{h:'便',p:"biàn",e:"convenient; then",lv:4},
{h:'表达',p:"biǎodá",e:"to express",lv:4},
{h:'表格',p:"biǎogé",e:"form, table",lv:4},
{h:'表扬',p:"biǎoyáng",e:"to praise",lv:4},
{h:'饼干',p:"bǐnggān",e:"biscuit",lv:4},
{h:'病毒',p:"bìngdú",e:"virus",lv:4},
{h:'博士',p:"bóshì",e:"doctor (PhD)",lv:4},
{h:'不管',p:"bùguǎn",e:"no matter",lv:4},
{h:'不过',p:"bùguò",e:"however",lv:4},
{h:'不仅',p:"bùjǐn",e:"not only",lv:4},
{h:'布置',p:"bùzhì",e:"to arrange, to decorate",lv:4},
{h:'步',p:"bù",e:"step",lv:4},
{h:'部分',p:"bùfen",e:"part, section",lv:4},
{h:'部门',p:"bùmén",e:"department",lv:4},
{h:'擦',p:"cā",e:"to wipe",lv:4},
{h:'猜',p:"cāi",e:"to guess",lv:4},
{h:'材料',p:"cáiliào",e:"material",lv:4},
{h:'采访',p:"cǎifǎng",e:"to interview",lv:4},
{h:'采取',p:"cǎiqǔ",e:"to adopt",lv:4},
{h:'参观',p:"cānguān",e:"to visit",lv:4},
{h:'参与',p:"cānyù",e:"to take part in",lv:4},
{h:'餐厅',p:"cāntīng",e:"restaurant",lv:4},
{h:'藏',p:"cáng",e:"to hide",lv:4},
{h:'操场',p:"cāochǎng",e:"playground",lv:4},
{h:'册',p:"cè",e:"volume (of books)",lv:4},
{h:'侧',p:"cè",e:"side",lv:4},
{h:'厕所',p:"cèsuǒ",e:"toilet",lv:4},
{h:'测试',p:"cèshì",e:"to test",lv:4},
{h:'曾',p:"céng",e:"once, ever",lv:4},
{h:'差不多',p:"chàbuduō",e:"almost",lv:4},
{h:'拆',p:"chāi",e:"to tear down, dismantle",lv:4},
{h:'产品',p:"chǎnpǐn",e:"product",lv:4},
{h:'产生',p:"chǎnshēng",e:"to produce",lv:4},
{h:'尝',p:"cháng",e:"to taste",lv:4},
{h:'常识',p:"chángshí",e:"common sense",lv:4},
{h:'场',p:"chǎng",e:"field, venue",lv:4},
{h:'场合',p:"chǎnghé",e:"occasion",lv:4},
{h:'场面',p:"chǎngmiàn",e:"scene",lv:4},
{h:'超过',p:"chāoguò",e:"to exceed",lv:4},
{h:'超级',p:"chāojí",e:"super",lv:4},
{h:'朝',p:"cháo",e:"towards",lv:4},
{h:'潮湿',p:"cháoshī",e:"damp",lv:4},
{h:'吵',p:"chǎo",e:"noisy, to quarrel",lv:4},
{h:'炒',p:"chǎo",e:"to stir-fry",lv:4},
{h:'车辆',p:"chēliàng",e:"vehicle",lv:4},
{h:'称',p:"chēng",e:"to weigh; to be called",lv:4},
{h:'称呼',p:"chēnghu",e:"to address, form of address",lv:4},
{h:'成功',p:"chénggōng",e:"success",lv:4},
{h:'成果',p:"chéngguǒ",e:"achievement",lv:4},
{h:'成就',p:"chéngjiù",e:"accomplishment",lv:4},
{h:'成立',p:"chénglì",e:"to establish",lv:4},
{h:'成人',p:"chéngrén",e:"adult",lv:4},
{h:'成熟',p:"chéngshú",e:"mature",lv:4},
{h:'成为',p:"chéngwéi",e:"to become",lv:4},
{h:'承受',p:"chéngshòu",e:"to bear, to endure",lv:4},
{h:'诚实',p:"chéngshí",e:"honest",lv:4},
{h:'乘',p:"chéng",e:"to ride, to take",lv:4},
{h:'乘客',p:"chéngkè",e:"passenger",lv:4},
{h:'程度',p:"chéngdù",e:"degree, level",lv:4},
{h:'程序',p:"chéngxù",e:"procedure, programme",lv:4},
{h:'吃惊',p:"chījīng",e:"to be startled",lv:4},
{h:'池',p:"chí",e:"pond",lv:4},
{h:'持续',p:"chíxù",e:"to continue",lv:4},
{h:'尺',p:"chǐ",e:"ruler",lv:4},
{h:'翅膀',p:"chìbǎng",e:"wing",lv:4},
{h:'充电',p:"chōngdiàn",e:"to charge (a battery)",lv:4},
{h:'充分',p:"chōngfèn",e:"sufficient, full",lv:4},
{h:'充满',p:"chōngmǎn",e:"to be full of",lv:4},
{h:'冲',p:"chōng",e:"to rush, to charge",lv:4},
{h:'抽烟',p:"chōuyān",e:"to smoke",lv:4},
{h:'臭',p:"chòu",e:"smelly",lv:4},
{h:'出版',p:"chūbǎn",e:"to publish",lv:4},
{h:'出差',p:"chūchāi",e:"to go on a business trip",lv:4},
{h:'出发',p:"chūfā",e:"to set off",lv:4},
{h:'出租',p:"chūzū",e:"to rent out",lv:4},
{h:'除非',p:"chúfēi",e:"unless",lv:4},
{h:'处理',p:"chǔlǐ",e:"to handle, to process",lv:4},
{h:'传播',p:"chuánbō",e:"to spread",lv:4},
{h:'传染',p:"chuánrǎn",e:"to infect",lv:4},
{h:'传说',p:"chuánshuō",e:"legend",lv:4},
{h:'传统',p:"chuántǒng",e:"tradition",lv:4},
{h:'窗户',p:"chuānghu",e:"window",lv:4},
{h:'创造',p:"chuàngzào",e:"to create",lv:4},
{h:'吹',p:"chuī",e:"to blow",lv:4},
{h:'词汇',p:"cíhuì",e:"vocabulary",lv:4},
{h:'辞职',p:"cízhí",e:"to resign",lv:4},
{h:'此外',p:"cǐwài",e:"besides, in addition",lv:4},
{h:'次要',p:"cìyào",e:"secondary",lv:4},
{h:'刺激',p:"cìjī",e:"to stimulate",lv:4},
{h:'从前',p:"cóngqián",e:"in the past",lv:4},
{h:'从事',p:"cóngshì",e:"to engage in",lv:4},
{h:'粗',p:"cū",e:"thick, coarse",lv:4},
{h:'促进',p:"cùjìn",e:"to promote",lv:4},
{h:'促使',p:"cùshǐ",e:"to urge, to impel",lv:4},
{h:'醋',p:"cù",e:"vinegar",lv:4},
{h:'催',p:"cuī",e:"to urge, to hurry",lv:4},
{h:'存在',p:"cúnzài",e:"to exist",lv:4},
{h:'措施',p:"cuòshī",e:"measure, step",lv:4},
{h:'错误',p:"cuòwù",e:"error, mistake",lv:4},
{h:'达到',p:"dádào",e:"to reach",lv:4},
{h:'答应',p:"dāying",e:"to agree, to promise",lv:4},
{h:'打工',p:"dǎgōng",e:"to do part-time work",lv:4},
{h:'打扰',p:"dǎrǎo",e:"to disturb",lv:4},
{h:'打折',p:"dǎzhé",e:"to give a discount",lv:4},
{h:'打针',p:"dǎzhēn",e:"to give an injection",lv:4},
{h:'大夫',p:"dàifu",e:"doctor",lv:4},
{h:'大概',p:"dàgài",e:"probably",lv:4},
{h:'大使馆',p:"dàshǐguǎn",e:"embassy",lv:4},
{h:'大约',p:"dàyuē",e:"about, approximately",lv:4},
{h:'戴',p:"dài",e:"to wear",lv:4},
{h:'当',p:"dāng",e:"when; to serve as",lv:4},
{h:'当时',p:"dāngshí",e:"at that time",lv:4},
{h:'刀',p:"dāo",e:"knife",lv:4},
{h:'导演',p:"dǎoyǎn",e:"director",lv:4},
{h:'到处',p:"dàochù",e:"everywhere",lv:4},
{h:'到底',p:"dàodǐ",e:"after all, in the end",lv:4},
{h:'倒',p:"dǎo",e:"to fall; to pour",lv:4},
{h:'道歉',p:"dàoqiàn",e:"to apologise",lv:4},
{h:'得意',p:"déyì",e:"pleased with oneself",lv:4},
{h:'地点',p:"dìdiǎn",e:"place, location",lv:4},
{h:'地址',p:"dìzhǐ",e:"address",lv:4},
{h:'登机牌',p:"dēngjīpái",e:"boarding pass",lv:4},
{h:'低',p:"dī",e:"low",lv:4},
{h:'底',p:"dǐ",e:"bottom",lv:4},
{h:'调查',p:"diàochá",e:"to investigate",lv:4},
{h:'掉',p:"diào",e:"to fall, to drop",lv:4},
{h:'动作',p:"dòngzuò",e:"movement, action",lv:4},
{h:'肚子',p:"dùzi",e:"belly",lv:4},
{h:'对面',p:"duìmiàn",e:"opposite side",lv:4},
{h:'对于',p:"duìyú",e:"regarding, towards",lv:4},
{h:'儿童',p:"értóng",e:"child",lv:4},
{h:'而',p:"ér",e:"and, but",lv:4},
{h:'发表',p:"fābiǎo",e:"to publish, to issue",lv:4},
{h:'发愁',p:"fāchóu",e:"to worry about",lv:4},
{h:'发达',p:"fādá",e:"developed",lv:4},
{h:'发抖',p:"fādǒu",e:"to tremble",lv:4},
{h:'发挥',p:"fāhuī",e:"to bring into play",lv:4},
{h:'发票',p:"fāpiào",e:"receipt, invoice",lv:4},
{h:'发送',p:"fāsòng",e:"to send",lv:4},
{h:'发言',p:"fāyán",e:"to speak, to make a statement",lv:4},
{h:'发展',p:"fāzhǎn",e:"to develop",lv:4},
{h:'罚',p:"fá",e:"to fine, to punish",lv:4},
{h:'法律',p:"fǎlǜ",e:"law",lv:4},
{h:'翻译',p:"fānyì",e:"to translate; translator",lv:4},
{h:'烦恼',p:"fánnǎo",e:"trouble, worry",lv:4},
{h:'繁荣',p:"fánróng",e:"prosperous",lv:4},
{h:'反应',p:"fǎnyìng",e:"reaction",lv:4},
{h:'反正',p:"fǎnzhèng",e:"anyway, in any case",lv:4},
{h:'范围',p:"fànwéi",e:"scope, range",lv:4},
{h:'方案',p:"fāng'àn",e:"plan, scheme",lv:4},
{h:'方式',p:"fāngshì",e:"way, method",lv:4},
{h:'妨碍',p:"fáng'ài",e:"to hinder",lv:4},
{h:'房东',p:"fángdōng",e:"landlord",lv:4},
{h:'仿佛',p:"fǎngfú",e:"as if",lv:4},
{h:'放松',p:"fàngsōng",e:"to relax",lv:4},
{h:'费用',p:"fèiyong",e:"expense, cost",lv:4},
{h:'分别',p:"fēnbié",e:"separately; to separate",lv:4},
{h:'份',p:"fèn",e:"share, portion",lv:4},
{h:'奋斗',p:"fèndòu",e:"to strive, to struggle",lv:4},
{h:'风格',p:"fēnggé",e:"style",lv:4},
{h:'风景',p:"fēngjǐng",e:"scenery",lv:4},
{h:'疯狂',p:"fēngkuáng",e:"crazy",lv:4},
{h:'扶',p:"fú",e:"to support with the hand",lv:4},
{h:'服从',p:"fúcóng",e:"to obey",lv:4},
{h:'服装',p:"fúzhuāng",e:"clothing",lv:4},
{h:'辅导',p:"fǔdǎo",e:"to tutor",lv:4},
{h:'妇女',p:"fùnǚ",e:"woman",lv:4},
{h:'复制',p:"fùzhì",e:"to copy",lv:4},
{h:'改革',p:"gǎigé",e:"reform",lv:4},
{h:'改进',p:"gǎijìn",e:"to improve",lv:4},
{h:'盖',p:"gài",e:"to cover; to build",lv:4},
{h:'概括',p:"gàikuò",e:"to summarise",lv:4},
{h:'赶',p:"gǎn",e:"to catch up; to hurry",lv:4},
{h:'感动',p:"gǎndòng",e:"to be moved",lv:4},
{h:'感觉',p:"gǎnjué",e:"feeling, to feel",lv:4},
{h:'感情',p:"gǎnqíng",e:"emotion, feeling",lv:4},
{h:'感受',p:"gǎnshòu",e:"to feel, experience",lv:4},
{h:'干活',p:"gànhuó",e:"to work, to do manual work",lv:4},
{h:'干劲',p:"gànjìn",e:"drive, enthusiasm",lv:4},
{h:'刚',p:"gāng",e:"just, only a moment ago",lv:4},
{h:'高速公路',p:"gāosù gōnglù",e:"expressway",lv:4},
{h:'胳膊',p:"gēbo",e:"arm",lv:4},
{h:'各',p:"gè",e:"various, each",lv:4},
{h:'根本',p:"gēnběn",e:"fundamental; at all",lv:4},
{h:'更换',p:"gēnghuàn",e:"to replace",lv:4},
{h:'更新',p:"gēngxīn",e:"to update, to renew",lv:4},
{h:'工程',p:"gōngchéng",e:"engineering, project",lv:4},
{h:'工具',p:"gōngjù",e:"tool, instrument",lv:4},
{h:'工业',p:"gōngyè",e:"industry",lv:4},
{h:'公布',p:"gōngbù",e:"to announce, to publish",lv:4},
{h:'公共',p:"gōnggòng",e:"public",lv:4},
{h:'公开',p:"gōngkāi",e:"public, open",lv:4},
{h:'公平',p:"gōngpíng",e:"fair",lv:4},
{h:'供',p:"gōng",e:"to supply",lv:4},
{h:'贡献',p:"gòngxiàn",e:"contribution",lv:4},
{h:'沟通',p:"gōutōng",e:"to communicate",lv:4},
{h:'构成',p:"gòuchéng",e:"to constitute, to form",lv:4},
{h:'姑娘',p:"gūniang",e:"girl",lv:4},
{h:'古代',p:"gǔdài",e:"ancient times",lv:4},
{h:'鼓励',p:"gǔlì",e:"to encourage",lv:4},
{h:'故意',p:"gùyì",e:"deliberately",lv:4},
{h:'挂',p:"guà",e:"to hang",lv:4},
{h:'关键',p:"guānjiàn",e:"key, crucial",lv:4},
{h:'观众',p:"guānzhòng",e:"audience",lv:4},
{h:'管理',p:"guǎnlǐ",e:"management, to manage",lv:4},
{h:'光',p:"guāng",e:"light; only",lv:4},
{h:'广播',p:"guǎngbō",e:"broadcast",lv:4},
{h:'规定',p:"guīdìng",e:"to stipulate, regulation",lv:4},
{h:'规范',p:"guīfàn",e:"standard, norm",lv:4},
{h:'规律',p:"guīlǜ",e:"law, regular pattern",lv:4},
{h:'规模',p:"guīmó",e:"scale",lv:4},
{h:'柜台',p:"guìtái",e:"counter",lv:4},
{h:'滚',p:"gǔn",e:"to roll",lv:4},
{h:'锅',p:"guō",e:"pot, pan",lv:4},
{h:'国际',p:"guójì",e:"international",lv:4},
{h:'过程',p:"guòchéng",e:"process, course",lv:4},
{h:'过度',p:"guòdù",e:"excessive",lv:4},
{h:'过年',p:"guònián",e:"to celebrate the New Year",lv:4},
{h:'咳嗽',p:"késou",e:"to cough",lv:4},
{h:'害羞',p:"hàixiū",e:"shy",lv:4},
{h:'含',p:"hán",e:"to contain",lv:4},
{h:'寒假',p:"hánjià",e:"winter vacation",lv:4},
{h:'汗',p:"hàn",e:"sweat",lv:4},
{h:'好处',p:"hǎochù",e:"benefit, advantage",lv:4},
{h:'合格',p:"hégé",e:"qualified",lv:4},
{h:'合适',p:"héshì",e:"suitable, appropriate",lv:4},
{h:'盒子',p:"hézi",e:"box",lv:4},
{h:'后悔',p:"hòuhuǐ",e:"to regret",lv:4},
{h:'厚',p:"hòu",e:"thick",lv:4},
{h:'互联网',p:"hùliánwǎng",e:"the internet",lv:4},
{h:'互相',p:"hùxiāng",e:"mutual, each other",lv:4},
{h:'护士',p:"hùshi",e:"nurse",lv:4},
{h:'花生',p:"huāshēng",e:"peanut",lv:4},
{h:'划',p:"huá",e:"to row; to scratch",lv:4},
{h:'怀疑',p:"huáiyí",e:"to doubt, to suspect",lv:4},
{h:'怀孕',p:"huáiyùn",e:"to be pregnant",lv:4},
{h:'环节',p:"huánjié",e:"link, segment",lv:4},
{h:'缓解',p:"huǎnjiě",e:"to ease, to relieve",lv:4},
{h:'黄河',p:"Huánghé",e:"the Yellow River",lv:4},
{h:'灰',p:"huī",e:"grey; ash",lv:4},
{h:'灰尘',p:"huīchén",e:"dust",lv:4},
{h:'恢复',p:"huīfù",e:"to recover, to restore",lv:4},
{h:'回答',p:"huídá",e:"to answer",lv:4},
{h:'回忆',p:"huíyì",e:"memory, to recall",lv:4},
{h:'汇款',p:"huìkuǎn",e:"to remit money",lv:4},
{h:'活动',p:"huódòng",e:"activity",lv:4},
{h:'活跃',p:"huóyuè",e:"active, lively",lv:4},
{h:'火柴',p:"huǒchái",e:"match",lv:4},
{h:'伙伴',p:"huǒbàn",e:"partner, companion",lv:4},
{h:'或许',p:"huòxǔ",e:"perhaps",lv:4},
{h:'货',p:"huò",e:"goods, freight",lv:4},
{h:'获得',p:"huòdé",e:"to obtain",lv:4},
{h:'获取',p:"huòqǔ",e:"to obtain, to gain",lv:4},
{h:'积极',p:"jījí",e:"positive, active",lv:4},
{h:'积累',p:"jīlěi",e:"to accumulate",lv:4},
{h:'基础',p:"jīchǔ",e:"foundation, basis",lv:4},
{h:'激动',p:"jīdòng",e:"excited",lv:4},
{h:'激烈',p:"jīliè",e:"intense, fierce",lv:4},
{h:'及格',p:"jígé",e:"to pass (an exam)",lv:4},
{h:'及时',p:"jíshí",e:"timely, in time",lv:4},
{h:'即使',p:"jíshǐ",e:"even if",lv:4},
{h:'集体',p:"jítǐ",e:"collective",lv:4},
{h:'集中',p:"jízhōng",e:"to concentrate, to focus",lv:4},
{h:'计算',p:"jìsuàn",e:"to calculate",lv:4},
{h:'记录',p:"jìlù",e:"to record; record",lv:4},
{h:'记忆',p:"jìyì",e:"memory",lv:4},
{h:'纪律',p:"jìlǜ",e:"discipline",lv:4},
{h:'纪念',p:"jìniàn",e:"to commemorate",lv:4},
{h:'技巧',p:"jìqiǎo",e:"skill, technique",lv:4},
{h:'技术',p:"jìshù",e:"technology, technique",lv:4},
{h:'既然',p:"jìrán",e:"since, now that",lv:4},
{h:'寄',p:"jì",e:"to send by post",lv:4},
{h:'加班',p:"jiābān",e:"to work overtime",lv:4},
{h:'加油站',p:"jiāyóuzhàn",e:"petrol station",lv:4},
{h:'家具',p:"jiājù",e:"furniture",lv:4},
{h:'假',p:"jiǎ",e:"false, fake",lv:4},
{h:'价值',p:"jiàzhí",e:"value",lv:4},
{h:'驾驶',p:"jiàshǐ",e:"to drive",lv:4},
{h:'坚决',p:"jiānjué",e:"resolute, firm",lv:4},
{h:'坚强',p:"jiānqiáng",e:"strong, firm",lv:4},
{h:'肩膀',p:"jiānbǎng",e:"shoulder",lv:4},
{h:'减肥',p:"jiǎnféi",e:"to lose weight",lv:4},
{h:'减少',p:"jiǎnshǎo",e:"to reduce, to decrease",lv:4},
{h:'建议',p:"jiànyì",e:"suggestion, to suggest",lv:4},
{h:'将来',p:"jiānglái",e:"future",lv:4},
{h:'奖金',p:"jiǎngjīn",e:"bonus",lv:4},
{h:'奖励',p:"jiǎnglì",e:"to reward",lv:4},
{h:'降低',p:"jiàngdī",e:"to lower, to reduce",lv:4},
{h:'降落',p:"jiàngluò",e:"to land",lv:4},
{h:'交流',p:"jiāoliú",e:"to exchange, to communicate",lv:4},
{h:'郊区',p:"jiāoqū",e:"suburb",lv:4},
{h:'骄傲',p:"jiāo'ào",e:"proud, arrogant",lv:4},
{h:'焦点',p:"jiāodiǎn",e:"focus, focal point",lv:4},
{h:'角色',p:"juésè",e:"role, character",lv:4},
{h:'饺子',p:"jiǎozi",e:"dumpling",lv:4},
{h:'脚步',p:"jiǎobù",e:"footstep",lv:4},
{h:'教授',p:"jiàoshòu",e:"professor",lv:4},
{h:'教育',p:"jiàoyù",e:"education",lv:4},
{h:'接触',p:"jiēchù",e:"to contact, to touch",lv:4},
{h:'接待',p:"jiēdài",e:"to receive, to entertain",lv:4},
{h:'接近',p:"jiējìn",e:"to approach, to be close to",lv:4},
{h:'节约',p:"jiéyuē",e:"to save, to economise",lv:4},
{h:'结构',p:"jiégòu",e:"structure",lv:4},
{h:'结果',p:"jiéguǒ",e:"result",lv:4},
{h:'解释',p:"jiěshì",e:"to explain",lv:4},
{h:'紧张',p:"jǐnzhāng",e:"nervous, tense",lv:4},
{h:'进步',p:"jìnbù",e:"progress, to improve",lv:4},
{h:'进口',p:"jìnkǒu",e:"to import",lv:4},
{h:'进行',p:"jìnxíng",e:"to carry out, to conduct",lv:4},
{h:'禁止',p:"jìnzhǐ",e:"to forbid, to ban",lv:4},
{h:'京剧',p:"jīngjù",e:"Beijing opera",lv:4},
{h:'经历',p:"jīnglì",e:"experience, to experience",lv:4},
{h:'经验',p:"jīngyàn",e:"experience",lv:4},
{h:'经营',p:"jīngyíng",e:"to run, to operate",lv:4},
{h:'精彩',p:"jīngcǎi",e:"marvellous, brilliant",lv:4},
{h:'精神',p:"jīngshén",e:"spirit, mind",lv:4},
{h:'景色',p:"jǐngsè",e:"scenery, view",lv:4},
{h:'警察',p:"jǐngchá",e:"police, policeman",lv:4},
{h:'竞争',p:"jìngzhēng",e:"to compete, competition",lv:4},
{h:'竟然',p:"jìngrán",e:"unexpectedly",lv:4},
{h:'镜子',p:"jìngzi",e:"mirror",lv:4},
{h:'究竟',p:"jiūjìng",e:"exactly, after all",lv:4},
{h:'举办',p:"jǔbàn",e:"to hold, to organise",lv:4},
{h:'举例',p:"jǔlì",e:"to give an example",lv:4},
{h:'举行',p:"jǔxíng",e:"to hold (an event)",lv:4},
{h:'拒绝',p:"jùjué",e:"to refuse",lv:4},
{h:'距离',p:"jùlí",e:"distance",lv:4},
{h:'聚会',p:"jùhuì",e:"party, gathering",lv:4},
{h:'聚集',p:"jùjí",e:"to gather, to assemble",lv:4},
{h:'卷',p:"juǎn",e:"to roll; volume",lv:4},
{h:'绝对',p:"juéduì",e:"absolute, absolutely",lv:4},
{h:'考虑',p:"kǎolǜ",e:"to consider",lv:4},
{h:'烤',p:"kǎo",e:"to roast, to bake",lv:4},
{h:'科技',p:"kējì",e:"science and technology",lv:4},
{h:'科学',p:"kēxué",e:"science",lv:4},
{h:'棵',p:"kē",e:"measure word for trees",lv:4},
{h:'可怜',p:"kělián",e:"pitiful, poor thing",lv:4},
{h:'可怕',p:"kěpà",e:"terrible, frightening",lv:4},
{h:'可惜',p:"kěxī",e:"a pity, too bad",lv:4},
{h:'课程',p:"kèchéng",e:"course, curriculum",lv:4},
{h:'空',p:"kōng",e:"empty, blank",lv:4},
{h:'空气',p:"kōngqì",e:"air",lv:4},
{h:'恐怕',p:"kǒngpà",e:"to be afraid that; perhaps",lv:4},
{h:'苦',p:"kǔ",e:"bitter; hard",lv:4},
{h:'矿泉水',p:"kuàngquánshuǐ",e:"mineral water",lv:4},
{h:'困难',p:"kùnnan",e:"difficulty, difficult",lv:4},
{h:'扩大',p:"kuòdà",e:"to expand, to enlarge",lv:4},
{h:'拉',p:"lā",e:"to pull, to drag",lv:4},
{h:'辣',p:"là",e:"spicy, hot",lv:4},
{h:'来不及',p:"láibují",e:"there is not enough time",lv:4},
{h:'来得及',p:"láidejí",e:"there is still time",lv:4},
{h:'来自',p:"láizì",e:"to come from",lv:4},
{h:'懒',p:"lǎn",e:"lazy",lv:4},
{h:'浪费',p:"làngfèi",e:"to waste",lv:4},
{h:'浪漫',p:"làngmàn",e:"romantic",lv:4},
{h:'老虎',p:"lǎohǔ",e:"tiger",lv:4},
{h:'礼貌',p:"lǐmào",e:"politeness, manners",lv:4},
{h:'理发',p:"lǐfà",e:"to have a haircut",lv:4},
{h:'理想',p:"lǐxiǎng",e:"ideal, dream",lv:4},
{h:'力气',p:"lìqi",e:"strength, effort",lv:4},
{h:'例如',p:"lìrú",e:"for example",lv:4},
{h:'俩',p:"liǎ",e:"two (people)",lv:4},
{h:'连',p:"lián",e:"even; to link",lv:4},
{h:'联系',p:"liánxì",e:"to contact, connection",lv:4},
{h:'凉快',p:"liángkuai",e:"pleasantly cool",lv:4},
{h:'另外',p:"lìngwài",e:"in addition, besides",lv:4},
{h:'流利',p:"liúlì",e:"fluent",lv:4},
{h:'流行',p:"liúxíng",e:"popular, to be in fashion",lv:4},
{h:'留',p:"liú",e:"to stay, to keep",lv:4},
{h:'律师',p:"lǜshī",e:"lawyer",lv:4},
{h:'乱',p:"luàn",e:"chaotic, in disorder",lv:4},
{h:'轮',p:"lún",e:"wheel; to take turns",lv:4},
{h:'论文',p:"lùnwén",e:"thesis, paper",lv:4},
{h:'落',p:"luò",e:"to fall, to drop",lv:4},
{h:'麻烦',p:"máfan",e:"trouble; troublesome",lv:4},
{h:'马虎',p:"mǎhu",e:"careless",lv:4},
{h:'满',p:"mǎn",e:"full",lv:4},
{h:'毛巾',p:"máojīn",e:"towel",lv:4},
{h:'美丽',p:"měilì",e:"beautiful",lv:4},
{h:'梦',p:"mèng",e:"dream",lv:4},
{h:'迷路',p:"mílù",e:"to get lost",lv:4},
{h:'免费',p:"miǎnfèi",e:"free of charge",lv:4},
{h:'秒',p:"miǎo",e:"second",lv:4},
{h:'民族',p:"mínzú",e:"nation, ethnic group",lv:4},
{h:'名牌',p:"míngpái",e:"famous brand",lv:4},
{h:'名片',p:"míngpiàn",e:"business card",lv:4},
{h:'明显',p:"míngxiǎn",e:"obvious, clear",lv:4},
{h:'命令',p:"mìnglìng",e:"order, command",lv:4},
{h:'摸',p:"mō",e:"to touch, to feel",lv:4},
{h:'模仿',p:"mófǎng",e:"to imitate",lv:4},
{h:'模糊',p:"móhu",e:"blurred, vague",lv:4},
{h:'模特',p:"mótè",e:"model",lv:4},
{h:'摩托车',p:"mótuōchē",e:"motorbike",lv:4},
{h:'陌生',p:"mòshēng",e:"strange, unfamiliar",lv:4},
{h:'某',p:"mǒu",e:"certain, some",lv:4},
{h:'目标',p:"mùbiāo",e:"goal, target",lv:4},
{h:'目的',p:"mùdì",e:"purpose, aim",lv:4},
{h:'目录',p:"mùlù",e:"catalogue, table of contents",lv:4},
{h:'耐心',p:"nàixīn",e:"patience, patient",lv:4},
{h:'难道',p:"nándào",e:"could it be that...",lv:4},
{h:'难受',p:"nánshòu",e:"uncomfortable, upset",lv:4},
{h:'内',p:"nèi",e:"inside, within",lv:4},
{h:'内容',p:"nèiróng",e:"content",lv:4},
{h:'能力',p:"nénglì",e:"ability, capability",lv:4},
{h:'年龄',p:"niánlíng",e:"age",lv:4},
{h:'弄',p:"nòng",e:"to make, to handle",lv:4},
{h:'暖和',p:"nuǎnhuo",e:"warm",lv:4},
{h:'偶尔',p:"ǒu'ěr",e:"occasionally",lv:4},
{h:'排列',p:"páiliè",e:"to arrange, to line up",lv:4},
{h:'判断',p:"pànduàn",e:"to judge, to decide",lv:4},
{h:'陪',p:"péi",e:"to accompany",lv:4},
{h:'批评',p:"pīpíng",e:"to criticise; criticism",lv:4},
{h:'皮肤',p:"pífū",e:"skin",lv:4},
{h:'脾气',p:"píqi",e:"temper",lv:4},
{h:'篇',p:"piān",e:"piece (of writing)",lv:4},
{h:'骗',p:"piàn",e:"to cheat, to deceive",lv:4},
{h:'乒乓球',p:"pīngpāngqiú",e:"table tennis",lv:4},
{h:'平时',p:"píngshí",e:"usually, ordinarily",lv:4},
{h:'破',p:"pò",e:"broken, to break",lv:4},
{h:'葡萄',p:"pútao",e:"grape",lv:4},
{h:'普遍',p:"pǔbiàn",e:"universal, widespread",lv:4},
{h:'普通话',p:"pǔtōnghuà",e:"Mandarin Chinese",lv:4},
{h:'其次',p:"qícì",e:"secondly, next",lv:4},
{h:'其中',p:"qízhōng",e:"among them, of which",lv:4},
{h:'气候',p:"qìhòu",e:"climate",lv:4},
{h:'千万',p:"qiānwàn",e:"must (not); ten million",lv:4},
{h:'签证',p:"qiānzhèng",e:"visa",lv:4},
{h:'敲',p:"qiāo",e:"to knock",lv:4},
{h:'桥',p:"qiáo",e:"bridge",lv:4},
{h:'巧克力',p:"qiǎokèlì",e:"chocolate",lv:4},
{h:'巧妙',p:"qiǎomiào",e:"clever, ingenious",lv:4},
{h:'轻',p:"qīng",e:"light (in weight)",lv:4},
{h:'轻松',p:"qīngsōng",e:"relaxed, easy",lv:4},
{h:'情况',p:"qíngkuàng",e:"situation, condition",lv:4},
{h:'穷',p:"qióng",e:"poor",lv:4},
{h:'区别',p:"qūbié",e:"difference, to distinguish",lv:4},
{h:'取',p:"qǔ",e:"to take, to get",lv:4},
{h:'全部',p:"quánbù",e:"all, whole",lv:4},
{h:'缺点',p:"quēdiǎn",e:"shortcoming, weakness",lv:4},
{h:'缺少',p:"quēshǎo",e:"to lack, to be short of",lv:4},
{h:'确实',p:"quèshí",e:"indeed, really",lv:4},
{h:'然而',p:"rán'ér",e:"however, yet",lv:4},
{h:'燃烧',p:"ránshāo",e:"to burn",lv:4},
{h:'热烈',p:"rèliè",e:"warm, enthusiastic",lv:4},
{h:'人才',p:"réncái",e:"talent, talented person",lv:4},
{h:'任何',p:"rènhé",e:"any, whatever",lv:4},
{h:'任务',p:"rènwu",e:"task, assignment",lv:4},
{h:'扔',p:"rēng",e:"to throw",lv:4},
{h:'仍然',p:"réngrán",e:"still, yet",lv:4},
{h:'日记',p:"rìjì",e:"diary",lv:4},
{h:'入口',p:"rùkǒu",e:"entrance",lv:4},
{h:'软',p:"ruǎn",e:"soft",lv:4},
{h:'温度',p:"wēndù",e:"temperature",lv:4},
{h:'小区',p:"xiǎoqū",e:"neighbourhood, residential compound",lv:4},
{h:'修理',p:"xiūlǐ",e:"to repair, to fix",lv:4},
{h:'长城',p:"Chángchéng",e:"the Great Wall",lv:4},
{h:'质量',p:"zhìliàng",e:"quality",lv:4},
{h:'重复',p:"chóngfù",e:"to repeat",lv:4},
{h:'租',p:"zū",e:"to rent",lv:4}
];

const SENTENCES = [
{en:'I drink tea.', toks:[['我','wǒ'],['喝','hē'],['茶','chá'],['。','']]},
{en:'He is my teacher.', toks:[['他','tā'],['是','shì'],['我','wǒ'],['的','de'],['老师','lǎoshī'],['。','']]},
{en:'I like studying Chinese.', toks:[['我','wǒ'],['喜欢','xǐhuan'],['学习','xuéxí'],['汉语','Hànyǔ'],['。','']]},
{en:'The weather is nice today.', toks:[['今天','jīntiān'],['天气','tiānqì'],['很','hěn'],['好','hǎo'],['。','']]},
{en:'I want to buy a book.', toks:[['我','wǒ'],['想','xiǎng'],['买','mǎi'],['一','yī'],['本','běn'],['书','shū'],['。','']]},
{en:'What is your name?', toks:[['你','nǐ'],['叫','jiào'],['什么','shénme'],['名字','míngzi'],['？','']]},
{en:'We are going to Beijing tomorrow.', toks:[['我们','wǒmen'],['明天','míngtiān'],['去','qù'],['北京','Běijīng'],['。','']]},
{en:'Her mother is a doctor.', toks:[['她','tā'],['妈妈','māma'],['是','shì'],['医生','yīshēng'],['。','']]},
{en:'This apple is delicious.', toks:[['这个','zhège'],['苹果','píngguǒ'],['很','hěn'],['好吃','hǎochī'],['。','']]},
{en:'I take a plane to China.', toks:[['我','wǒ'],['坐','zuò'],['飞机','fēijī'],['去','qù'],['中国','Zhōngguó'],['。','']]},
{en:'Excuse me, where is the restroom?', toks:[['请问','qǐngwèn'],['洗手间','xǐshǒujiān'],['在','zài'],['哪儿','nǎr'],['？','']]},
{en:'I do not drink coffee, I drink tea.', toks:[['我','wǒ'],['不','bù'],['喝','hē'],['咖啡','kāfēi'],['，',''],['我','wǒ'],['喝','hē'],['茶','chá'],['。','']]},
{en:'This piece of clothing is too expensive.', toks:[['这','zhè'],['件','jiàn'],['衣服','yīfu'],['太','tài'],['贵','guì'],['了','le'],['。','']]},
{en:'We go to the park in the afternoon.', toks:[['我们','wǒmen'],['下午','xiàwǔ'],['去','qù'],['公园','gōngyuán'],['。','']]},
{en:'She sings very well.', toks:[['她','tā'],['唱歌','chànggē'],['唱','chàng'],['得','de'],['很','hěn'],['好','hǎo'],['。','']]},
{en:'Please say it again.', toks:[['请','qǐng'],['你','nǐ'],['再','zài'],['说','shuō'],['一','yī'],['遍','biàn'],['。','']]},
{en:'Beijing is colder than Shanghai.', toks:[['北京','Běijīng'],['比','bǐ'],['上海','Shànghǎi'],['冷','lěng'],['。','']]},
{en:'I did not go to school yesterday.', toks:[['我','wǒ'],['昨天','zuótiān'],['没','méi'],['去','qù'],['学校','xuéxiào'],['。','']]},
{en:'Can you speak Chinese?', toks:[['你','nǐ'],['会','huì'],['说','shuō'],['中文','Zhōngwén'],['吗','ma'],['？','']]},
{en:'I want to drink water.', toks:[['我','wǒ'],['想','xiǎng'],['喝','hē'],['水','shuǐ'],['。','']]},
{en:'He gets up at six every morning.', toks:[['他','tā'],['每天','měitiān'],['早上','zǎoshang'],['六','liù'],['点','diǎn'],['起床','qǐchuáng'],['。','']]},
{en:'How much is this?', toks:[['这个','zhège'],['多少','duōshao'],['钱','qián'],['？','']]}
];

const RADICALS = [
{c:'妈',r:'女'},{c:'好',r:'女'},{c:'她',r:'女'},{c:'姓',r:'女'},
{c:'吃',r:'口'},{c:'喝',r:'口'},{c:'叫',r:'口'},{c:'吗',r:'口'},{c:'哪',r:'口'},
{c:'洗',r:'氵'},{c:'游',r:'氵'},{c:'汉',r:'氵'},{c:'海',r:'氵'},
{c:'说',r:'讠'},{c:'请',r:'讠'},{c:'认',r:'讠'},{c:'语',r:'讠'},
{c:'明',r:'日'},{c:'晴',r:'日'},{c:'时',r:'日'},{c:'早',r:'日'},{c:'昨',r:'日'},
{c:'朋',r:'月'},{c:'快',r:'忄'},{c:'忙',r:'忄'},{c:'情',r:'忄'},
{c:'打',r:'扌'},{c:'找',r:'扌'},{c:'报',r:'扌'},
{c:'跑',r:'足'},{c:'跳',r:'足'},
{c:'花',r:'艹'},{c:'茶',r:'艹'},{c:'菜',r:'艹'},{c:'药',r:'艹'},
{c:'钱',r:'钅'},{c:'铅',r:'钅'},{c:'银',r:'钅'},
{c:'杯',r:'木'},{c:'桌',r:'木'},{c:'校',r:'木'},{c:'机',r:'木'},
{c:'家',r:'宀'},{c:'字',r:'宀'},{c:'客',r:'宀'},
{c:'病',r:'疒'},{c:'疼',r:'疒'},
{c:'想',r:'心'},{c:'忘',r:'心'},{c:'意',r:'心'},
{c:'他',r:'亻'},{c:'住',r:'亻'},{c:'们',r:'亻'},{c:'做',r:'亻'}
];
const RAD_GLOSS = {
  '女':'woman','口':'mouth','氵':'water','讠':'speech','日':'sun','月':'moon',
  '忄':'heart (side form)','扌':'hand','足':'foot','艹':'grass','钅':'metal',
  '木':'wood','宀':'roof','疒':'sickness','心':'heart','亻':'person'
};

const ASSEMBLY = [
{a:'女',b:'马',out:'妈',p:'mā',e:'mother'},
{a:'日',b:'月',out:'明',p:'míng',e:'bright'},
{a:'女',b:'子',out:'好',p:'hǎo',e:'good'},
{a:'木',b:'木',out:'林',p:'lín',e:'woods'},
{a:'亻',b:'木',out:'休',p:'xiū',e:'to rest'},
{a:'禾',b:'口',out:'和',p:'hé',e:'and, harmony'},
{a:'日',b:'生',out:'星',p:'xīng',e:'star'},
{a:'门',b:'口',out:'问',p:'wèn',e:'to ask'},
{a:'日',b:'十',out:'早',p:'zǎo',e:'early'},
{a:'相',b:'心',out:'想',p:'xiǎng',e:'to think, to want'},
{a:'氵',b:'先',out:'洗',p:'xǐ',e:'to wash'},
{a:'饣',b:'反',out:'饭',p:'fàn',e:'meal, rice'}
];

const TONES = [
{set:'ma', items:[['妈','mā'],['麻','má'],['马','mǎ'],['骂','mà']]},
{set:'shi', items:[['师','shī'],['十','shí'],['使','shǐ'],['是','shì']]},
{set:'yi', items:[['一','yī'],['姨','yí'],['椅','yǐ'],['意','yì']]},
{set:'ba', items:[['八','bā'],['拔','bá'],['把','bǎ'],['爸','bà']]},
{set:'tang', items:[['汤','tāng'],['糖','táng'],['躺','tǎng'],['烫','tàng']]},
{set:'hao', items:[['蒿','hāo'],['毫','háo'],['好','hǎo'],['号','hào']]},
{set:'shu', items:[['书','shū'],['熟','shú'],['数','shǔ'],['树','shù']]},
{set:'xing', items:[['星','xīng'],['行','xíng'],['醒','xǐng'],['姓','xìng']]},
{set:'fan', items:[['帆','fān'],['烦','fán'],['反','fǎn'],['饭','fàn']]},
{set:'qi', items:[['七','qī'],['骑','qí'],['起','qǐ'],['气','qì']]}
];

const TONE_NAMES = [
{mark:'ˉ', n:'1st tone', d:'high and flat'},
{mark:'ˊ', n:'2nd tone', d:'rising'},
{mark:'ˇ', n:'3rd tone', d:'dips, then rises'},
{mark:'ˋ', n:'4th tone', d:'sharp fall'}
];

/* =========================================================
   2. speech
   ========================================================= */
let zhVoice = null, speechOK = false;
function initVoices(){
  if(!('speechSynthesis' in window)) { speechOK = false; return; }
  const vs = speechSynthesis.getVoices() || [];
  const zh = vs.find(v => /zh|cmn|Chinese/i.test(v.lang)) || vs.find(v => /Chinese|中文|普通话/i.test(v.name));
  if (zh) { zhVoice = zh; speechOK = true; }
}
if ('speechSynthesis' in window) {
  initVoices();
  speechSynthesis.addEventListener('voiceschanged', initVoices);
  setTimeout(initVoices, 600);
}
function speak(text){
  if(!text || !('speechSynthesis' in window)) return;
  if(!zhVoice) initVoices();
  if(!zhVoice) return;
  try{
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.voice = zhVoice;
    u.lang = zhVoice.lang || 'zh-CN';
    u.rate = 0.82;
    speechSynthesis.speak(u);
  }catch(e){}
}

/* =========================================================
   3. store
   ========================================================= */
let store = {};
try { store = JSON.parse(localStorage.getItem('hanziArcade.v1') || '{}') || {}; } catch(e){ store = {}; }
if (!store.best) store.best = {};
const saveStore = () => { try{ localStorage.setItem('hanziArcade.v1', JSON.stringify(store)); }catch(e){} };

/* =========================================================
   4. portal
   ========================================================= */
let levelFilter = 'all';
let catFilter = 'all';
let query = '';

/* 级别可由 URL 指定：?level=1…4|12|all */
const LEVEL_FROM_URL = (function () {
  try {
    const v = new URLSearchParams(location.search).get('level');
    if (!v) return null;
    if (v === 'all') return 'all';
    if (v === '12') return '12';
    return /^[1-6]$/.test(v) ? v : null;
  } catch (e) { return null; }
})();
if (LEVEL_FROM_URL) levelFilter = LEVEL_FROM_URL;

function wordPool(){
  if (levelFilter === 'all') return WORDS;
  if (levelFilter === '12') return WORDS.filter(w => w.lv <= 2);
  return WORDS.filter(w => String(w.lv) === String(levelFilter));
}

const GAMES = [
{id:'match', title:'Hanzi Match', zh:'汉字配对', glyph:'配', cat:'vocab', tag:'Vocabulary',
 desc:'Flip two cards and pair every character with its English meaning.', meta:'Memory · 6 pairs', lvTag:'HSK 1–4',
 g1:'#ff6a46', g2:'#e0331f', mount:()=>{}},
{id:'pinyin', title:'Pinyin Sprint', zh:'拼音冲刺', glyph:'拼', cat:'vocab', tag:'Vocabulary',
 desc:'Sixty seconds to name the pinyin. Streaks multiply your score.', meta:'Timed · 60s', lvTag:'HSK 1–4',
 g1:'#22c99b', g2:'#0b8f74', mount:()=>{}},
{id:'listen', title:'Listen & Pick', zh:'听力速选', glyph:'听', cat:'listen', tag:'Listening',
 desc:'Hear a word, then tap the character you heard.', meta:'Audio · 12 rounds', lvTag:'HSK 1–4',
 g1:'#8b6cff', g2:'#5a3fe0', mount:()=>{}},
{id:'tone', title:'Tone Trainer', zh:'声调大师', glyph:'调', cat:'tones', tag:'Tones',
 desc:'Four tones, one syllable. Train the ear that Chinese depends on.', meta:'Audio · 10 rounds', lvTag:'All levels',
 g1:'#f6c860', g2:'#d98b1f', mount:()=>{}},
{id:'sentence', title:'Sentence Builder', zh:'造句工厂', glyph:'句', cat:'sentence', tag:'Sentences',
 desc:'Tap the tiles into the right order to build a real sentence.', meta:'Word order · 7 items', lvTag:'HSK 1–4',
 g1:'#4f8dff', g2:'#2b53c4', mount:()=>{}},
{id:'radical', title:'Radical Hunter', zh:'部首猎人', glyph:'部', cat:'chars', tag:'Characters',
 desc:'Find the radical hiding inside each character.', meta:'Components · 12 rounds', lvTag:'HSK 1–4',
 g1:'#ff5c8a', g2:'#c02b57', mount:()=>{}},
{id:'assemble', title:'Character Assembly', zh:'拆字造字', glyph:'合', cat:'chars', tag:'Characters',
 desc:'Two parts, one character. Put the pieces back together.', meta:'Etymology · 10 rounds', lvTag:'HSK 1–4',
 g1:'#9dd44f', g2:'#5d8a1d', mount:()=>{}},
{id:'quick', title:'Quick Fire', zh:'极速回想', glyph:'快', cat:'vocab', tag:'Vocabulary',
 desc:'Meaning in English, character on screen. Sixty seconds, go.', meta:'Timed · 60s', lvTag:'HSK 1–4',
 g1:'#c06cff', g2:'#7a25d6', mount:()=>{}}
];

function cardHTML(g, i){
  const best = store.best[g.id] || 0;
  return `<article class="card" data-id="${g.id}" data-cat="${g.cat}" style="animation-delay:${i * 45}ms;--g1:${g.g1};--g2:${g.g2}">
    <a class="cover" href="games/${g.id}.html" aria-label="Play ${esc(g.title)} - full game page">
      <span class="badge">${esc(g.tag)}</span>
      <span class="lvl-tag">${esc(g.lvTag)}</span>
      <span class="cover-glyph hz">${g.glyph}</span>
      <span class="play-dot">▶</span>
    </a>
    <div class="card-body">
      <h3>${esc(g.title)}<span class="zh">${g.zh}</span></h3>
      <p>${esc(g.desc)}</p>
      <div class="card-foot">
        <span class="meta">${esc(g.meta)}</span>
        <span class="best" data-best="${g.id}">${best ? 'Best ' + best : ''}</span>
      </div>
    </div>
  </article>`;
}

function renderCards(){
  const host = $('#games');
  host.innerHTML = GAMES.map(cardHTML).join('');
  applyFilters();
}
function applyFilters(){
  let shown = 0;
  $$('.card').forEach(card => {
    const g = GAMES.find(x => x.id === card.dataset.id);
    const okCat = catFilter === 'all' || g.cat === catFilter;
    const okQ = !query || (g.title + ' ' + g.zh + ' ' + g.desc + ' ' + g.tag).toLowerCase().includes(query);
    card.style.display = (okCat && okQ) ? '' : 'none';
    if (okCat && okQ) shown++;
  });
  const host = $('#games');
  let empty = $('#emptyMsg');
  if (!shown) {
    if (!empty) { empty = document.createElement('p'); empty.id = 'emptyMsg'; empty.className = 'empty'; empty.textContent = 'No game matches that search. Try “tones”, “characters” or “sentence”.'; host.appendChild(empty); }
  } else if (empty) { empty.remove(); }
}
function paintBest(){
  $$('[data-best]').forEach(el => {
    const v = store.best[el.dataset.best] || 0;
    el.textContent = v ? 'Best ' + v : '';
  });
}

/* hero mini quiz */
function heroQuiz(){
  const host = $('#heroQuiz');
  if (!host) return;
  function round(){
    const w = pick(WORDS);
    const distract = shuffle(WORDS.filter(x => x.e !== w.e)).slice(0, 3).map(x => x.e);
    const opts = shuffle([{e:w.e, c:true}, ...distract.map(e => ({e, c:false}))]);
    host.innerHTML = `
      <div class="mini-top"><span class="mini-tag">Try a round</span><span class="mini-hz">HSK ${w.lv}</span></div>
      <div class="mini-q">What does <strong class="hz">${w.h}</strong> mean?</div>
      <div class="mini-opts">${opts.map(o => `<button class="mini-opt" data-c="${o.c ? 1 : 0}">${esc(o.e)}</button>`).join('')}</div>
      <div class="mini-foot"><span class="mini-ans" id="miniAns"></span></div>`;
    $$('.mini-opt', host).forEach(btn => {
      btn.addEventListener('click', () => {
        $$('.mini-opt', host).forEach(b => { b.disabled = true; if (b.dataset.c === '1') b.classList.add('ok'); });
        if (btn.dataset.c !== '1') btn.classList.add('bad');
        $('#miniAns', host).innerHTML = `<b>${w.h}</b> · ${w.p} · ${esc(w.e)}`;
        const nf = $('.mini-foot', host);
        const next = document.createElement('button');
        next.className = 'mini-next';
        next.textContent = 'Next word →';
        next.addEventListener('click', round);
        nf.appendChild(next);
      });
    });
  }
  round();
}

/* =========================================================
   5. player shell
   ========================================================= */
let activeTimers = [];
let currentGame = null;
const clearTimers = () => { activeTimers.forEach(id => clearInterval(id)); activeTimers = []; };
const EMBEDDED = document.body.classList.contains('embed');

function openGame(id){
  const g = GAMES.find(x => x.id === id);
  if (!g) return;
  currentGame = g;
  clearTimers();
  if ('speechSynthesis' in window) { try{ speechSynthesis.cancel(); }catch(e){} }
  if (!EMBEDDED) document.body.style.overflow = 'hidden';

  $('#pTitle').textContent = g.title;
  $('#pZh').textContent = g.zh;
  const glyph = $('#pGlyph');
  glyph.textContent = g.glyph;
  glyph.style.background = `linear-gradient(140deg,${g.g1},${g.g2})`;
  $('#pDesc').textContent = g.desc;
  $('#hudA').textContent = '';
  $('#hudB').textContent = '';
  $('#hudC').textContent = '';
  $('#hudC').style.opacity = 0;

  // fresh stage node so no stale listeners survive
  const oldStage = $('#pStage');
  const stage = oldStage.cloneNode(false);
  oldStage.replaceWith(stage);
  stage.innerHTML = '';

  $('#scrim').classList.add('open');

  const api = {
    hud(o){
      $('#hudA').textContent = o.a || '';
      $('#hudB').textContent = o.b === undefined || o.b === '' ? '' : o.b;
      $('#hudC').textContent = o.c || '';
      $('#hudC').style.opacity = o.c ? 1 : 0;
    },
    timer(fn){ const id = setInterval(fn, 1000); activeTimers.push(id); return id; },
    finish(res){ renderResult(g, res); }
  };
  g.mount(stage, api);
}

function closePlayer(){
  clearTimers();
  if ('speechSynthesis' in window) { try{ speechSynthesis.cancel(); }catch(e){} }
  if (EMBEDDED) { location.href = '../index.html'; return; }
  $('#scrim').classList.remove('open');
  document.body.style.overflow = '';
  currentGame = null;
}

function renderResult(g, res){
  clearTimers();
  if ('speechSynthesis' in window) { try{ speechSynthesis.cancel(); }catch(e){} }

  const answered = res.answered || res.total || 1;
  const acc = (res.correct || 0) / answered;
  const stars = acc >= 0.85 ? 3 : acc >= 0.6 ? 2 : 1;
  const prev = store.best[g.id] || 0;
  const score = res.score || 0;
  if (score > prev) { store.best[g.id] = score; saveStore(); }
  paintBest();

  const review = (res.review || []).slice(0, 8);
  const reviewHTML = review.length ? `
    <div class="review">
      <h5>Take these with you</h5>
      <div class="review-list">${review.map(w => `<span class="rw"><b>${w.h}</b>${w.p} · ${esc(w.e)}</span>`).join('')}</div>
    </div>` : '';

  const stage = $('#pStage');
  stage.innerHTML = `
    <div class="result">
      <div class="stars">${[1, 2, 3].map(i => `<span class="star ${i <= stars ? 'on' : ''}">★</span>`).join('')}</div>
      <div class="r-score">${score}<span>points</span></div>
      <div class="r-line">${res.correct || 0} correct · accuracy ${Math.round(acc * 100)}% · best ${Math.max(prev, score)}</div>
      ${reviewHTML}
      <div class="r-actions">
        <button class="btn primary" data-act="again">Play again</button>
        <button class="btn ghost" data-act="close">Back to arcade</button>
      </div>
    </div>`;
  $('#hudA').textContent = 'Round complete';
  $('#hudB').textContent = '';
  $('#hudC').textContent = '';
  $('#hudC').style.opacity = 0;

  stage.addEventListener('click', e => {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    if (btn.dataset.act === 'again') openGame(g.id);
    if (btn.dataset.act === 'close') closePlayer();
  });
}

/* =========================================================
   6. generic quiz engine
   ========================================================= */
function runQuiz(stage, api, cfg){
  const items = cfg.items;
  let idx = 0, score = 0, correct = 0, answered = 0, streak = 0, locked = false, dead = false;
  let timeLeft = cfg.time || 0;
  const review = [];
  const timeouts = [];
  const later = (fn, ms) => { const id = setTimeout(fn, ms); timeouts.push(id); };

  function paintHud(){
    if (cfg.time) {
      api.hud({ a: '⏱ ' + timeLeft + 's', b: score, c: streak >= 2 ? '×' + streak + ' streak' : '' });
    } else {
      api.hud({ a: Math.min(idx + 1, items.length) + ' / ' + items.length, b: score, c: streak >= 2 ? '×' + streak + ' streak' : '' });
    }
  }

  function finish(){
    if (dead) return;
    dead = true;
    clearTimers();
    timeouts.forEach(clearTimeout);
    api.finish({ score, correct, answered: answered || idx, total: items.length, review });
  }

  function render(){
    if (dead) return;
    if (idx >= items.length) { finish(); return; }
    const it = items[idx];
    locked = false;
    stage.innerHTML = `<div class="q">
      ${it.kicker ? `<span class="kicker">${it.kicker}</span>` : ''}
      <div class="q-head">${it.head}</div>
      ${it.sub ? `<div class="q-sub">${it.sub}</div>` : ''}
      ${it.audio && speechOK ? `<button class="pill" data-act="audio">🔊 Hear it again</button>` : ''}
      <div class="choices">${it.choices.map((c, i) => `<button class="choice" data-i="${i}">${c.html}</button>`).join('')}</div>
      <div class="reveal" hidden></div>
    </div>`;
    paintHud();
    if (it.auto && it.audio) speak(it.audio);
  }

  stage.addEventListener('click', e => {
    if (dead) return;
    if (e.target.closest('[data-act="audio"]')) { const it = items[idx]; if (it && it.audio) speak(it.audio); return; }
    const btn = e.target.closest('.choice');
    if (!btn || locked) return;
    const it = items[idx];
    if (!it) return;
    const choice = it.choices[Number(btn.dataset.i)];
    locked = true;
    answered++;
    const all = $$('.choice', stage);
    if (choice.correct) {
      btn.classList.add('is-ok');
      streak++;
      correct++;
      score += 10 + Math.min(streak - 1, 4) * 5;
    } else {
      btn.classList.add('is-bad');
      all.forEach(b => { if (it.choices[Number(b.dataset.i)].correct) b.classList.add('is-ok'); });
      streak = 0;
      if (it.review) review.push(it.review);
    }
    paintHud();
    const rv = $('.reveal', stage);
    if (rv && it.reveal) { rv.hidden = false; rv.innerHTML = it.reveal; }
    later(() => { if (!dead) { idx++; render(); } }, choice.correct ? 600 : 1050);
  });

  if (cfg.time) {
    api.timer(() => {
      if (dead) return;
      timeLeft--;
      if (timeLeft <= 0) { timeLeft = 0; paintHud(); finish(); return; }
      paintHud();
    });
  }
  render();
}

/* ---------- question builders ---------- */
function pinyinItems(n){
  const pool = wordPool();
  const out = [];
  for (let i = 0; i < n; i++) {
    const w = pick(pool);
    const ds = shuffle(pool.filter(x => x.p !== w.p)).slice(0, 3);
    const opts = shuffle([{ v: w.p, c: true }, ...ds.map(x => ({ v: x.p, c: false }))]);
    out.push({
      head: `<span class="hz">${w.h}</span>`,
      sub: 'Which pinyin is correct?',
      audio: w.h,
      choices: opts.map(o => ({ html: `<span class="py">${o.v}</span>`, correct: o.c })),
      reveal: `<b>${w.h}</b> · ${w.p} · ${esc(w.e)}`,
      review: { h: w.h, p: w.p, e: w.e }
    });
  }
  return out;
}

function listenItems(n){
  const pool = wordPool();
  const out = [];
  for (let i = 0; i < n; i++) {
    const w = pick(pool);
    const ds = shuffle(pool.filter(x => x.h !== w.h)).slice(0, 3);
    const opts = shuffle([{ v: w, c: true }, ...ds.map(x => ({ v: x, c: false }))]);
    out.push({
      head: speechOK ? '<span style="font-size:46px">🔊</span>' : `<span class="hz">${w.p}</span>`,
      sub: speechOK ? 'Listen, then tap the character you heard.' : 'No Chinese voice found — match the pinyin to the character instead.',
      audio: w.h,
      auto: true,
      choices: opts.map(o => ({ html: `<span class="hz">${o.v.h}</span><br><small style="font-size:11px;color:#8b96a8">${o.v.p}</small>`, correct: o.c })),
      reveal: `<b>${w.h}</b> · ${w.p} · ${esc(w.e)}`,
      review: { h: w.h, p: w.p, e: w.e }
    });
  }
  return out;
}

function toneItems(n){
  const out = [];
  for (let i = 0; i < n; i++) {
    const row = pick(TONES);
    const t = Math.floor(Math.random() * 4);
    const entry = row.items[t];
    const opts = TONE_NAMES.map((x, k) => ({
      html: `<span style="font-size:20px;color:#c9d2df">${x.mark}</span><br><span style="font-size:12px;color:#8b96a8">${x.n} · ${x.d}</span>`,
      correct: k === t
    }));
    out.push({
      head: speechOK ? `<span style="font-size:44px">🔊</span><br><span style="font-size:24px;letter-spacing:.06em">${row.set}</span>` : `<span style="letter-spacing:.04em">${entry[1]}</span>`,
      sub: speechOK ? 'Which tone did you hear?' : 'No Chinese voice found — read the tone mark and name the tone.',
      audio: entry[0],
      auto: true,
      choices: shuffle(opts),
      reveal: `<b>${entry[0]}</b> ${entry[1]} · ${TONE_NAMES[t].n}`,
      review: { h: entry[0], p: entry[1], e: row.set + ' · ' + TONE_NAMES[t].n }
    });
  }
  return out;
}

function radicalItems(n){
  const out = [];
  const keys = Object.keys(RAD_GLOSS);
  const used = new Set();
  for (let i = 0; i < n; i++) {
    let r = pick(RADICALS);
    let guard = 0;
    while (used.has(r.c) && guard++ < 40) r = pick(RADICALS);
    used.add(r.c);
    const ds = shuffle(keys.filter(k => k !== r.r && RAD_GLOSS[k] !== RAD_GLOSS[r.r])).slice(0, 3);
    const opts = shuffle([{ v: r.r, c: true }, ...ds.map(k => ({ v: k, c: false }))]);
    out.push({
      kicker: 'Radical Hunter',
      head: `<span class="hz">${r.c}</span>`,
      sub: 'Which radical is inside this character?',
      choices: opts.map(o => ({ html: `<span class="rad hz">${o.v}</span><span class="radg">${RAD_GLOSS[o.v]}</span>`, correct: o.c })),
      reveal: `<b>${r.c}</b> → ${r.r} · ${RAD_GLOSS[r.r]}`
    });
  }
  return out;
}

function assemblyItems(n){
  const out = [];
  for (let i = 0; i < n; i++) {
    const it = pick(ASSEMBLY);
    const ds = shuffle(ASSEMBLY.filter(x => x.out !== it.out)).slice(0, 3);
    const opts = shuffle([{ v: it.out, c: true }, ...ds.map(x => ({ v: x.out, c: false }))]);
    out.push({
      head: `<span class="hz">${it.a}</span><span style="font-size:26px;color:#6f7b8e;vertical-align:8px"> + </span><span class="hz">${it.b}</span><span style="font-size:26px;color:#6f7b8e;vertical-align:8px"> =</span><span style="color:#6f7b8e"> ?</span>`,
      sub: 'Which character do these parts make?',
      choices: opts.map(o => ({ html: `<span class="hz">${o.v}</span>`, correct: o.c })),
      reveal: `<b>${it.out}</b> ${it.p} · ${esc(it.e)} — ${it.a} + ${it.b}`,
      review: { h: it.out, p: it.p, e: it.e }
    });
  }
  return out;
}

function quickItems(n){
  const pool = wordPool();
  const out = [];
  for (let i = 0; i < n; i++) {
    const w = pick(pool);
    const ds = shuffle(pool.filter(x => x.h !== w.h)).slice(0, 3);
    const opts = shuffle([{ v: w, c: true }, ...ds.map(x => ({ v: x, c: false }))]);
    out.push({
      kicker: 'Quick Fire',
      head: `<span style="font-size:clamp(22px,4vw,32px);line-height:1.3">${esc(w.e)}</span>`,
      sub: 'Which character means this?',
      choices: opts.map(o => ({ html: `<span class="hz">${o.v.h}</span>`, correct: o.c })),
      reveal: `<b>${w.h}</b> · ${w.p} · ${esc(w.e)}`,
      review: { h: w.h, p: w.p, e: w.e }
    });
  }
  return out;
}

/* =========================================================
   7. game mounts
   ========================================================= */
function mountMatch(stage, api){
  const words = shuffle(wordPool()).slice(0, 6);
  const deck = shuffle(words.flatMap(w => [{ w, face: 'hz' }, { w, face: 'en' }]));
  let openIdx = [];
  let moves = 0, done = 0, locked = false;

  const paint = () => api.hud({ a: '6 pairs', b: done + ' / 6', c: moves + (moves === 1 ? ' flip' : ' flips') });

  stage.innerHTML = `
    <div class="match-grid">${deck.map((c, i) => `
      <button class="mcard" data-i="${i}" aria-label="card">
        <span class="mcard-inner">
          <span class="mcard-front">汉</span>
          <span class="mcard-back ${c.face === 'hz' ? 'hz' : ''}">${c.face === 'hz' ? c.w.h : esc(c.w.e)}</span>
        </span>
      </button>`).join('')}</div>
    <p class="hint">Flip two cards at a time and pair the character with its meaning.</p>`;
  paint();

  stage.addEventListener('click', e => {
    const card = e.target.closest('.mcard');
    if (!card || locked || card.classList.contains('matched') || card.classList.contains('flipped')) return;
    const i = Number(card.dataset.i);
    card.classList.add('flipped');
    openIdx.push(i);
    if (openIdx.length < 2) return;

    moves++;
    const [a, b] = openIdx;
    const same = deck[a].w.h === deck[b].w.h;
    const cards = $$('.mcard', stage);
    if (same) {
      cards[a].classList.add('matched');
      cards[b].classList.add('matched');
      done++;
      openIdx = [];
      const w = deck[a].w;
      speak(w.h);
      paint();
      if (done === 6) {
        setTimeout(() => api.finish({ score: Math.max(0, 60 - (moves - 6) * 4), correct: 6, answered: Math.max(moves, 6), total: 6, review: [] }), 500);
      }
    } else {
      locked = true;
      setTimeout(() => {
        cards[a].classList.remove('flipped');
        cards[b].classList.remove('flipped');
        openIdx = [];
        locked = false;
        paint();
      }, 700);
    }
    paint();
  });
}

function mountPinyin(stage, api){
  runQuiz(stage, api, { items: pinyinItems(44), time: 60 });
}
function mountListen(stage, api){
  runQuiz(stage, api, { items: listenItems(12) });
}
function mountTone(stage, api){
  runQuiz(stage, api, { items: toneItems(10) });
}
function mountRadical(stage, api){
  runQuiz(stage, api, { items: radicalItems(12) });
}
function mountAssembly(stage, api){
  runQuiz(stage, api, { items: assemblyItems(10) });
}
function mountQuick(stage, api){
  runQuiz(stage, api, { items: quickItems(40), time: 60 });
}

function mountSentence(stage, api){
  const list = shuffle(SENTENCES).slice(0, 7);
  let idx = 0, score = 0, correct = 0, answered = 0, locked = false;
  const review = [];

  const buildEl = () => $('#build', stage);
  const poolEl = () => $('#pool', stage);
  const tilesIn = host => Array.from(host.querySelectorAll('.tile'));

  function paintHud(){
    api.hud({ a: Math.min(idx + 1, list.length) + ' / ' + list.length, b: score, c: '' });
  }

  function tileEl(orig){
    const t = list[idx].toks[orig];
    const b = document.createElement('button');
    b.className = 'tile' + (t[1] === '' ? ' punct' : '');
    b.dataset.orig = String(orig);
    b.innerHTML = '<span class="t-hz hz">' + t[0] + '</span><span class="t-py">' + t[1] + '</span>';
    return b;
  }

  function refresh(){
    const toks = list[idx].toks;
    const build = buildEl();
    if (!build) return;
    const count = tilesIn(build).length;
    const ph = build.querySelector('.ph');
    if (ph) ph.style.display = count ? 'none' : 'inline';
    build.classList.toggle('empty-state', count === 0);
    const btn = $('#checkBtn', stage);
    if (btn) btn.disabled = count !== toks.length || locked;
  }

  function render(){
    if (idx >= list.length) {
      api.finish({ score, correct, answered: answered || idx, total: list.length, review });
      return;
    }
    const s = list[idx];
    locked = false;
    stage.innerHTML = '<div class="sent">' +
      '<div class="sent-en">Build: <b>' + esc(s.en) + '</b></div>' +
      '<div class="build empty-state" id="build"><span class="ph">Tap the tiles below, in order</span></div>' +
      '<div class="pool" id="pool"></div>' +
      '<div class="sent-actions">' +
        '<button class="btn primary" id="checkBtn" data-act="check" disabled>Check answer</button>' +
        '<button class="btn ghost" data-act="reset">Reset</button>' +
      '</div>' +
      '<div class="sent-fb" id="fb"></div>' +
    '</div>';
    const pool = poolEl();
    shuffle(s.toks.map((_, i) => i)).forEach(o => pool.appendChild(tileEl(o)));
    paintHud();
    refresh();
  }

  function check(){
    if (locked) return;
    const s = list[idx];
    const toks = s.toks;
    const order = tilesIn(buildEl()).map(t => Number(t.dataset.orig));
    const ok = order.length === toks.length && order.every((v, i) => v === i);
    locked = true;
    answered++;
    const fb = $('#fb', stage);
    const full = toks.map(t => t[0]).join('');
    if (ok) {
      correct++;
      score += 20;
      if (fb) fb.innerHTML = '<span class="ok">Correct.</span><span class="full">' + full + '</span>';
      speak(full);
    } else {
      if (fb) fb.innerHTML = '<span class="bad">Not quite. The right order is:</span><span class="full">' + full + '</span>';
      review.push({ h: full, p: '', e: s.en });
    }
    paintHud();
    refresh();
    setTimeout(() => { idx++; render(); }, 1600);
  }

  stage.addEventListener('click', e => {
    const act = e.target.closest('[data-act]');
    if (act) {
      if (act.dataset.act === 'check') check();
      if (act.dataset.act === 'reset' && !locked) render();
      return;
    }
    const tile = e.target.closest('.tile');
    if (!tile || locked) return;
    const build = buildEl();
    const pool = poolEl();
    if (!build || !pool) return;
    if (tile.parentElement === build) pool.appendChild(tile);
    else build.appendChild(tile);
    refresh();
  });

  render();
}

/* =========================================================
   8. wire up
   ========================================================= */
GAMES[0].mount = mountMatch;
GAMES[1].mount = mountPinyin;
GAMES[2].mount = mountListen;
GAMES[3].mount = mountTone;
GAMES[4].mount = mountSentence;
GAMES[5].mount = mountRadical;
GAMES[6].mount = mountAssembly;
GAMES[7].mount = mountQuick;

window.HANZI_OPEN = openGame;
window.HANZI_GAMES = GAMES;

document.addEventListener('click', e => {
  const open = e.target.closest('[data-open]');
  if (open) { e.preventDefault(); openGame(open.dataset.open); }
});

const pCloseBtn = document.getElementById('pClose');
if (pCloseBtn) pCloseBtn.addEventListener('click', closePlayer);

const scrimEl = document.getElementById('scrim');
if (scrimEl) scrimEl.addEventListener('click', e => { if (e.target.id === 'scrim' && !EMBEDDED) closePlayer(); });

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && scrimEl && scrimEl.classList.contains('open') && !EMBEDDED) closePlayer();
});

const isArcade = !!document.getElementById('games');
if (isArcade) {
  $$('.chip').forEach(c => c.addEventListener('click', () => {
    $$('.chip').forEach(x => x.classList.remove('on'));
    c.classList.add('on');
    catFilter = c.dataset.cat;
    applyFilters();
  }));

  $$('.lvl-btn').forEach(b => b.addEventListener('click', () => {
    $$('.lvl-btn').forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    levelFilter = b.dataset.lvl;
  }));

  const qInput = document.getElementById('q');
  if (qInput) qInput.addEventListener('input', e => { query = e.target.value.trim().toLowerCase(); applyFilters(); });

  if (LEVEL_FROM_URL) $$('.lvl-btn').forEach(b => b.classList.toggle('on', b.dataset.lvl === LEVEL_FROM_URL));

  renderCards();
  heroQuiz();
}

/* 由 HSK 级别页进入时：把级别带进站内互链，并在标题下标注当前范围 */
if (LEVEL_FROM_URL && LEVEL_FROM_URL !== 'all') {
  const lvLabel = LEVEL_FROM_URL === '12' ? 'HSK 1–4' : 'HSK ' + LEVEL_FROM_URL;

  $$('a').forEach(a => {
    const href = a.getAttribute('href') || '';
    /* 游戏目录内的互链是同级相对路径，如 listen.html */
    if (!/^[a-z]+\.html$/.test(href)) return;
    a.setAttribute('href', href + '?level=' + LEVEL_FROM_URL);
  });

  const gtitle = document.querySelector('.gtitle') || document.querySelector('h1');
  if (gtitle && !document.querySelector('.lvbadge')) {
    const badge = document.createElement('div');
    badge.className = 'lvbadge';
    badge.innerHTML = '<b>' + lvLabel + '</b> words only';
    gtitle.insertAdjacentElement('afterend', badge);
  }
}