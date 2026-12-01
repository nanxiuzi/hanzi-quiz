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
{h:'我',p:'wǒ',e:'I, me',lv:1},
{h:'你',p:'nǐ',e:'you',lv:1},
{h:'他',p:'tā',e:'he, him',lv:1},
{h:'她',p:'tā',e:'she, her',lv:1},
{h:'我们',p:'wǒmen',e:'we, us',lv:1},
{h:'人',p:'rén',e:'person',lv:1},
{h:'名字',p:'míngzi',e:'name',lv:1},
{h:'家',p:'jiā',e:'home, family',lv:1},
{h:'妈妈',p:'māma',e:'mother',lv:1},
{h:'爸爸',p:'bàba',e:'father',lv:1},
{h:'儿子',p:'érzi',e:'son',lv:1},
{h:'女儿',p:"nǚ'ér",e:'daughter',lv:1},
{h:'老师',p:'lǎoshī',e:'teacher',lv:1},
{h:'学生',p:'xuésheng',e:'student',lv:1},
{h:'同学',p:'tóngxué',e:'classmate',lv:1},
{h:'朋友',p:'péngyou',e:'friend',lv:1},
{h:'医生',p:'yīshēng',e:'doctor',lv:1},
{h:'先生',p:'xiānsheng',e:'sir, mister',lv:1},
{h:'中国',p:'Zhōngguó',e:'China',lv:1},
{h:'北京',p:'Běijīng',e:'Beijing',lv:1},
{h:'汉语',p:'Hànyǔ',e:'Chinese language',lv:1},
{h:'米饭',p:'mǐfàn',e:'cooked rice',lv:1},
{h:'苹果',p:'píngguǒ',e:'apple',lv:1},
{h:'水果',p:'shuǐguǒ',e:'fruit',lv:1},
{h:'茶',p:'chá',e:'tea',lv:1},
{h:'咖啡',p:'kāfēi',e:'coffee',lv:1},
{h:'水',p:'shuǐ',e:'water',lv:1},
{h:'牛奶',p:'niúnǎi',e:'milk',lv:1},
{h:'鸡蛋',p:'jīdàn',e:'egg',lv:1},
{h:'面条',p:'miàntiáo',e:'noodles',lv:1},
{h:'钱',p:'qián',e:'money',lv:1},
{h:'书',p:'shū',e:'book',lv:1},
{h:'桌子',p:'zhuōzi',e:'table',lv:1},
{h:'椅子',p:'yǐzi',e:'chair',lv:1},
{h:'电脑',p:'diànnǎo',e:'computer',lv:1},
{h:'电视',p:'diànshì',e:'television',lv:1},
{h:'手机',p:'shǒujī',e:'mobile phone',lv:1},
{h:'电影',p:'diànyǐng',e:'movie',lv:1},
{h:'衣服',p:'yīfu',e:'clothes',lv:1},
{h:'杯子',p:'bēizi',e:'cup',lv:1},
{h:'飞机',p:'fēijī',e:'airplane',lv:1},
{h:'出租车',p:'chūzūchē',e:'taxi',lv:1},
{h:'学校',p:'xuéxiào',e:'school',lv:1},
{h:'医院',p:'yīyuàn',e:'hospital',lv:1},
{h:'商店',p:'shāngdiàn',e:'shop',lv:1},
{h:'饭馆',p:'fànguǎn',e:'restaurant',lv:1},
{h:'天气',p:'tiānqì',e:'weather',lv:1},
{h:'下雨',p:'xiàyǔ',e:'to rain',lv:1},
{h:'冷',p:'lěng',e:'cold',lv:1},
{h:'热',p:'rè',e:'hot',lv:1},
{h:'高兴',p:'gāoxìng',e:'happy',lv:1},
{h:'漂亮',p:'piàoliang',e:'pretty',lv:1},
{h:'好吃',p:'hǎochī',e:'tasty, delicious',lv:1},
{h:'贵',p:'guì',e:'expensive',lv:1},
{h:'忙',p:'máng',e:'busy',lv:1},
{h:'累',p:'lèi',e:'tired',lv:1},
{h:'大',p:'dà',e:'big',lv:1},
{h:'小',p:'xiǎo',e:'small',lv:1},
{h:'多',p:'duō',e:'many, much',lv:1},
{h:'少',p:'shǎo',e:'few, little',lv:1},
{h:'好',p:'hǎo',e:'good',lv:1},
{h:'去',p:'qù',e:'to go',lv:1},
{h:'来',p:'lái',e:'to come',lv:1},
{h:'吃',p:'chī',e:'to eat',lv:1},
{h:'喝',p:'hē',e:'to drink',lv:1},
{h:'看',p:'kàn',e:'to look, to watch',lv:1},
{h:'听',p:'tīng',e:'to listen',lv:1},
{h:'说',p:'shuō',e:'to speak',lv:1},
{h:'读',p:'dú',e:'to read',lv:1},
{h:'写',p:'xiě',e:'to write',lv:1},
{h:'买',p:'mǎi',e:'to buy',lv:1},
{h:'卖',p:'mài',e:'to sell',lv:1},
{h:'想',p:'xiǎng',e:'to want, to miss',lv:1},
{h:'会',p:'huì',e:'can, to know how',lv:1},
{h:'能',p:'néng',e:'can, to be able',lv:1},
{h:'有',p:'yǒu',e:'to have',lv:1},
{h:'是',p:'shì',e:'to be',lv:1},
{h:'在',p:'zài',e:'at, in',lv:1},
{h:'坐',p:'zuò',e:'to sit',lv:1},
{h:'住',p:'zhù',e:'to live (somewhere)',lv:1},
{h:'睡觉',p:'shuìjiào',e:'to sleep',lv:1},
{h:'工作',p:'gōngzuò',e:'work, job',lv:1},
{h:'学习',p:'xuéxí',e:'to study',lv:1},
{h:'认识',p:'rènshi',e:'to know (a person)',lv:1},
{h:'叫',p:'jiào',e:'to be called',lv:1},
{h:'打',p:'dǎ',e:'to hit, to play',lv:1},
{h:'开',p:'kāi',e:'to open, to drive',lv:1},
{h:'回',p:'huí',e:'to return',lv:1},
{h:'时间',p:'shíjiān',e:'time',lv:1},
{h:'今天',p:'jīntiān',e:'today',lv:1},
{h:'明天',p:'míngtiān',e:'tomorrow',lv:1},
{h:'昨天',p:'zuótiān',e:'yesterday',lv:1},
{h:'现在',p:'xiànzài',e:'now',lv:1},
{h:'上午',p:'shàngwǔ',e:'morning',lv:1},
{h:'下午',p:'xiàwǔ',e:'afternoon',lv:1},
{h:'晚上',p:'wǎnshang',e:'evening',lv:1},
{h:'年',p:'nián',e:'year',lv:1},
{h:'月',p:'yuè',e:'month',lv:1},
{h:'几',p:'jǐ',e:'how many',lv:1},
{h:'什么',p:'shénme',e:'what',lv:1},
{h:'谁',p:'shéi',e:'who',lv:1},
{h:'哪儿',p:'nǎr',e:'where',lv:1},
{h:'怎么',p:'zěnme',e:'how',lv:1},
{h:'为什么',p:'wèishénme',e:'why',lv:1},
{h:'多少',p:'duōshao',e:'how much',lv:1},
{h:'个',p:'gè',e:'general measure word',lv:1},
{h:'本',p:'běn',e:'measure word for books',lv:1},
{h:'只',p:'zhī',e:'measure word for animals',lv:1},
{h:'件',p:'jiàn',e:'measure word for clothes',lv:1},
{h:'旅游',p:'lǚyóu',e:'to travel',lv:2},
{h:'休息',p:'xiūxi',e:'to rest',lv:2},
{h:'帮忙',p:'bāngmáng',e:'to help out',lv:2},
{h:'开始',p:'kāishǐ',e:'to begin',lv:2},
{h:'结束',p:'jiéshù',e:'to end',lv:2},
{h:'知道',p:'zhīdào',e:'to know (a fact)',lv:2},
{h:'觉得',p:'juéde',e:'to feel, to think',lv:2},
{h:'希望',p:'xīwàng',e:'to hope',lv:2},
{h:'准备',p:'zhǔnbèi',e:'to prepare',lv:2},
{h:'洗',p:'xǐ',e:'to wash',lv:2},
{h:'穿',p:'chuān',e:'to wear',lv:2},
{h:'找',p:'zhǎo',e:'to look for',lv:2},
{h:'送',p:'sòng',e:'to give, to deliver',lv:2},
{h:'等',p:'děng',e:'to wait',lv:2},
{h:'笑',p:'xiào',e:'to laugh',lv:2},
{h:'哭',p:'kū',e:'to cry',lv:2},
{h:'红',p:'hóng',e:'red',lv:2},
{h:'白',p:'bái',e:'white',lv:2},
{h:'黑',p:'hēi',e:'black',lv:2},
{h:'蓝',p:'lán',e:'blue',lv:2},
{h:'新',p:'xīn',e:'new',lv:2},
{h:'旧',p:'jiù',e:'old',lv:2},
{h:'快',p:'kuài',e:'fast',lv:2},
{h:'慢',p:'màn',e:'slow',lv:2},
{h:'远',p:'yuǎn',e:'far',lv:2},
{h:'近',p:'jìn',e:'near',lv:2},
{h:'晴',p:'qíng',e:'sunny',lv:2},
{h:'雪',p:'xuě',e:'snow',lv:2},
{h:'风',p:'fēng',e:'wind',lv:2},
{h:'公司',p:'gōngsī',e:'company',lv:2},
{h:'银行',p:'yínháng',e:'bank',lv:2},
{h:'宾馆',p:'bīnguǎn',e:'hotel',lv:2},
{h:'机场',p:'jīchǎng',e:'airport',lv:2},
{h:'火车站',p:'huǒchēzhàn',e:'train station',lv:2},
{h:'房间',p:'fángjiān',e:'room',lv:2},
{h:'洗手间',p:'xǐshǒujiān',e:'restroom',lv:2},
{h:'铅笔',p:'qiānbǐ',e:'pencil',lv:2},
{h:'报纸',p:'bàozhǐ',e:'newspaper',lv:2},
{h:'音乐',p:'yīnyuè',e:'music',lv:2},
{h:'足球',p:'zúqiú',e:'soccer',lv:2},
{h:'篮球',p:'lánqiú',e:'basketball',lv:2},
{h:'游泳',p:'yóuyǒng',e:'swimming',lv:2},
{h:'生日',p:'shēngrì',e:'birthday',lv:2},
{h:'羊肉',p:'yángròu',e:'mutton',lv:2},
{h:'鱼',p:'yú',e:'fish',lv:2},
{h:'西瓜',p:'xīguā',e:'watermelon',lv:2},
{h:'蛋糕',p:'dàngāo',e:'cake',lv:2},
{h:'药店',p:'yàodiàn',e:'pharmacy',lv:2},
{h:'地图',p:'dìtú',e:'map',lv:2},
{h:'护照',p:'hùzhào',e:'passport',lv:2},
{h:'行李箱',p:'xínglixiāng',e:'suitcase',lv:2},
{h:'地铁',p:'dìtiě',e:'subway',lv:2},
{h:'左边',p:'zuǒbian',e:'left side',lv:2},
{h:'右边',p:'yòubian',e:'right side',lv:2},
{h:'中间',p:'zhōngjiān',e:'middle',lv:2},
{h:'外面',p:'wàimiàn',e:'outside',lv:2},
{h:'里面',p:'lǐmiàn',e:'inside',lv:2},
{h:'东',p:'dōng',e:'east',lv:2},
{h:'西',p:'xī',e:'west',lv:2},
{h:'南',p:'nán',e:'south',lv:2},
{h:'北',p:'běi',e:'north',lv:2},
{h:'习惯',p:'xíguàn',e:'habit',lv:2},
{h:'健康',p:'jiànkāng',e:'healthy',lv:2},
{h:'舒服',p:'shūfu',e:'comfortable',lv:2}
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

function wordPool(){
  if (levelFilter === '1') return WORDS.filter(w => w.lv === 1);
  if (levelFilter === '2') return WORDS.filter(w => w.lv === 2);
  return WORDS;
}

const GAMES = [
{id:'match', title:'Hanzi Match', zh:'汉字配对', glyph:'配', cat:'vocab', tag:'Vocabulary',
 desc:'Flip two cards and pair every character with its English meaning.', meta:'Memory · 6 pairs', lvTag:'HSK 1–2',
 g1:'#ff6a46', g2:'#e0331f', mount:()=>{}},
{id:'pinyin', title:'Pinyin Sprint', zh:'拼音冲刺', glyph:'拼', cat:'vocab', tag:'Vocabulary',
 desc:'Sixty seconds to name the pinyin. Streaks multiply your score.', meta:'Timed · 60s', lvTag:'HSK 1–2',
 g1:'#22c99b', g2:'#0b8f74', mount:()=>{}},
{id:'listen', title:'Listen & Pick', zh:'听力速选', glyph:'听', cat:'listen', tag:'Listening',
 desc:'Hear a word, then tap the character you heard.', meta:'Audio · 12 rounds', lvTag:'HSK 1–2',
 g1:'#8b6cff', g2:'#5a3fe0', mount:()=>{}},
{id:'tone', title:'Tone Trainer', zh:'声调大师', glyph:'调', cat:'tones', tag:'Tones',
 desc:'Four tones, one syllable. Train the ear that Chinese depends on.', meta:'Audio · 10 rounds', lvTag:'All levels',
 g1:'#f6c860', g2:'#d98b1f', mount:()=>{}},
{id:'sentence', title:'Sentence Builder', zh:'造句工厂', glyph:'句', cat:'sentence', tag:'Sentences',
 desc:'Tap the tiles into the right order to build a real sentence.', meta:'Word order · 7 items', lvTag:'HSK 1–2',
 g1:'#4f8dff', g2:'#2b53c4', mount:()=>{}},
{id:'radical', title:'Radical Hunter', zh:'部首猎人', glyph:'部', cat:'chars', tag:'Characters',
 desc:'Find the radical hiding inside each character.', meta:'Components · 12 rounds', lvTag:'HSK 1–2',
 g1:'#ff5c8a', g2:'#c02b57', mount:()=>{}},
{id:'assemble', title:'Character Assembly', zh:'拆字造字', glyph:'合', cat:'chars', tag:'Characters',
 desc:'Two parts, one character. Put the pieces back together.', meta:'Etymology · 10 rounds', lvTag:'HSK 1–2',
 g1:'#9dd44f', g2:'#5d8a1d', mount:()=>{}},
{id:'quick', title:'Quick Fire', zh:'极速回想', glyph:'快', cat:'vocab', tag:'Vocabulary',
 desc:'Meaning in English, character on screen. Sixty seconds, go.', meta:'Timed · 60s', lvTag:'HSK 1–2',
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

  renderCards();
  heroQuiz();
}