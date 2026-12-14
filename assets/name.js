/* Hanzi Quiz — English name → Chinese name generator. Runs fully in the browser. */
(function () {
  'use strict';
  var form = document.getElementById('nform');
  if (!form) return;

  /* ---------- 1. curated standard transliterations (Xinhua-style) ---------- */
  var D = {
    john:['约翰','Yuēhàn'],michael:['迈克尔','Màikè’ěr'],david:['大卫','Dàwèi'],james:['詹姆斯','Zhānmǔsī'],robert:['罗伯特','Luóbótè'],
    william:['威廉','Wēilián'],daniel:['丹尼尔','Dānní’ěr'],matthew:['马修','Mǎxiū'],andrew:['安德鲁','Āndélǔ'],thomas:['托马斯','Tuōmǎsī'],
    peter:['彼得','Bǐdé'],paul:['保罗','Bǎoluó'],mark:['马克','Mǎkè'],steven:['史蒂文','Shǐdìwén'],steve:['史蒂夫','Shǐdìfū'],kevin:['凯文','Kǎiwén'],
    brian:['布赖恩','Bùlàiēn'],eric:['埃里克','Āilǐkè'],alex:['亚历克斯','Yàlìkèsī'],ryan:['瑞安','Ruì’ān'],jason:['杰森','Jiésēn'],
    tom:['汤姆','Tāngmǔ'],jack:['杰克','Jiékè'],ben:['本','Běn'],sam:['山姆','Shānmǔ'],chris:['克里斯','Kèlǐsī'],adam:['亚当','Yàdāng'],
    henry:['亨利','Hēnglì'],oliver:['奥利弗','Àolìfú'],harry:['哈里','Hālǐ'],george:['乔治','Qiáozhì'],charles:['查尔斯','Chá’ěrsī'],
    joseph:['约瑟夫','Yuēsèfū'],richard:['理查德','Lǐchádé'],anthony:['安东尼','Āndōngní'],edward:['爱德华','Àidéhuá'],frank:['弗兰克','Fúlánkè'],
    jeff:['杰夫','Jiéfū'],ethan:['伊森','Yīsēn'],lucas:['卢卡斯','Lúkǎsī'],leo:['利奥','Lì’ào'],max:['马克斯','Mǎkèsī'],nick:['尼克','Níkè'],
    tony:['托尼','Tuōní'],simon:['西蒙','Xīméng'],patrick:['帕特里克','Pàtèlǐkè'],victor:['维克多','Wéikèduō'],oscar:['奥斯卡','Àosīkǎ'],
    noah:['诺亚','Nuòyà'],liam:['利亚姆','Lìyàmǔ'],mason:['梅森','Méisēn'],jake:['杰克','Jiékè'],luke:['卢克','Lúkè'],nathan:['内森','Nèisēn'],
    mary:['玛丽','Mǎlì'],jennifer:['詹妮弗','Zhānnīfú'],linda:['琳达','Líndá'],elizabeth:['伊丽莎白','Yīlìshābái'],sarah:['莎拉','Shālā'],sara:['莎拉','Shālā'],
    jessica:['杰西卡','Jiéxīkǎ'],emily:['艾米丽','Àimǐlì'],emma:['艾玛','Àimǎ'],anna:['安娜','Ānnà'],lisa:['丽莎','Lìshā'],amy:['艾米','Àimǐ'],
    julia:['朱莉娅','Zhūlìyà'],laura:['劳拉','Láolā'],rachel:['瑞秋','Ruìqiū'],rebecca:['丽贝卡','Lìbèikǎ'],sophia:['索菲亚','Suǒfēiyà'],
    olivia:['奥利维亚','Àolìwéiyà'],alice:['爱丽丝','Àilìsī'],grace:['格蕾丝','Géléisī'],kate:['凯特','Kǎitè'],katie:['凯蒂','Kǎidì'],lily:['莉莉','Lìlì'],
    jane:['简','Jiǎn'],helen:['海伦','Hǎilún'],sophie:['苏菲','Sūfēi'],michelle:['米歇尔','Mǐxiē’ěr'],nicole:['妮可','Nīkě'],christina:['克里斯蒂娜','Kèlǐsīdìnà'],
    maria:['玛丽亚','Mǎlìyà'],sandra:['桑德拉','Sāngdélā'],natalie:['娜塔莉','Nàtǎlì'],lucy:['露西','Lùxī'],eva:['伊娃','Yīwá'],mia:['米娅','Mǐyà'],
    chloe:['克洛伊','Kèluòyī'],ella:['艾拉','Àilā'],hannah:['汉娜','Hànnà'],jenny:['珍妮','Zhēnní'],diana:['黛安娜','Dài’ānnà'],victoria:['维多利亚','Wéiduōlìyà'],
    isabella:['伊莎贝拉','Yīshābèilā'],charlotte:['夏洛特','Xiàluòtè'],amanda:['阿曼达','Āmàndá'],anne:['安妮','Ānnī'],ann:['安','Ān'],susan:['苏珊','Sūshān'],
    karen:['凯伦','Kǎilún'],nancy:['南希','Nánxī'],betty:['贝蒂','Bèidì'],brandon:['布兰登','Bùlándēng'],zachary:['扎卡里','Zhākǎlǐ'],dylan:['迪伦','Dílún'],logan:['洛根','Luògēn'],tyler:['泰勒','Tàilè'],jordan:['乔丹','Qiáodān'],austin:['奥斯汀','Àosīdīng'],justin:['贾斯汀','Jiǎsīdīng'],aaron:['亚伦','Yàlún'],jacob:['雅各布','Yǎgèbù'],joshua:['约书亚','Yuēshūyà'],ian:['伊恩','Yī’ēn'],sean:['肖恩','Xiào’ēn'],dennis:['丹尼斯','Dānnísī'],gary:['加里','Jiālǐ'],larry:['拉里','Lālǐ'],jerry:['杰里','Jiélǐ'],terry:['特里','Tèlǐ'],kelly:['凯利','Kǎilì'],ashley:['阿什利','Āshílì'],megan:['梅根','Méigēn'],lauren:['劳伦','Láolún'],rose:['罗丝','Luósī'],bella:['贝拉','Bèilā'],zoe:['佐伊','Zuǒyī'],ruby:['鲁比','Lǔbǐ'],amber:['安珀','Ānpò'],ivy:['艾薇','Àiwēi'],brandon2:['',''],jonathan:['乔纳森','Qiáonàsēn'],benjamin:['本杰明','Běnjiémíng'],samuel:['塞缪尔','Sàimiù’ěr'],nicholas:['尼古拉斯','Nígǔlāsī'],christopher:['克里斯托弗','Kèlǐsītuōfú'],alexander:['亚历山大','Yàlìshāndà'],katherine:['凯瑟琳','Kǎisèlín'],catherine:['凯瑟琳','Kǎisèlín'],christine:['克里斯汀','Kèlǐsīdīng'],stephen:['斯蒂芬','Sīdìfēn'],tina:['蒂娜','Dìnà']
  };
  var ALIAS = { mike:'michael', dave:'david', jim:'james', jimmy:'james', bob:'robert', rob:'robert', bill:'william', will:'william', dan:'daniel',
    danny:'daniel', matt:'matthew', andy:'andrew', tommy:'thomas', pete:'peter', joe:'joseph', ed:'edward',
    eddie:'edward', rick:'richard', ricky:'richard', liz:'elizabeth', beth:'elizabeth', jen:'jennifer', jess:'jessica',
    kathy:'kate', becky:'rebecca', sophy:'sophie', annie:'anne', vicky:'victoria',
    izzy:'isabella', lizzy:'elizabeth', johnny:'john' };

  /* ---------- 2. syllable table for names not in the list ---------- */
  var S = {
    a:['阿','ā'],e:['埃','āi'],i:['伊','yī'],o:['奥','ào'],u:['乌','wū'],
    ba:['巴','bā'],be:['贝','bèi'],bi:['比','bǐ'],bo:['博','bó'],bu:['布','bù'],bea:['比','bǐ'],bra:['布拉','bùlā'],bre:['布雷','bùléi'],bri:['布里','bùlǐ'],bro:['布罗','bùluó'],
    ca:['卡','kǎ'],ce:['塞','sāi'],ci:['西','xī'],co:['科','kē'],cu:['库','kù'],cha:['查','chá'],che:['切','qiē'],chi:['奇','qí'],cho:['乔','qiáo'],chu:['丘','qiū'],
    cla:['克拉','kèlā'],cle:['克莱','kèlái'],cli:['克利','kèlì'],cro:['克罗','kèluó'],cra:['克拉','kèlā'],
    da:['达','dá'],de:['德','dé'],di:['迪','dí'],do:['多','duō'],du:['杜','dù'],dra:['德拉','délā'],dre:['德雷','déléi'],dri:['德里','délǐ'],
    fa:['法','fǎ'],fe:['费','fèi'],fi:['菲','fēi'],fo:['福','fú'],fu:['弗','fú'],fra:['弗拉','fúlā'],fre:['弗雷','fúléi'],fri:['弗里','fúlǐ'],fro:['弗罗','fúluó'],
    ga:['加','jiā'],ge:['格','gé'],gi:['吉','jí'],go:['戈','gē'],gu:['古','gǔ'],gra:['格拉','gélā'],gre:['格雷','géléi'],gri:['格里','gélǐ'],
    ha:['哈','hā'],he:['赫','hè'],hi:['希','xī'],ho:['霍','huò'],hu:['胡','hú'],
    ja:['贾','jiǎ'],je:['杰','jié'],ji:['吉','jí'],jo:['乔','qiáo'],ju:['朱','zhū'],
    ka:['卡','kǎ'],ke:['凯','kǎi'],ki:['基','jī'],ko:['科','kē'],ku:['库','kù'],kra:['克拉','kèlā'],kri:['克里','kèlǐ'],
    la:['拉','lā'],le:['莱','lái'],li:['莉','lì'],lo:['洛','luò'],lu:['卢','lú'],ly:['莉','lì'],
    ma:['玛','mǎ'],me:['梅','méi'],mi:['米','mǐ'],mo:['莫','mò'],mu:['穆','mù'],my:['迈','mài'],
    na:['娜','nà'],ne:['内','nèi'],ni:['妮','nī'],no:['诺','nuò'],nu:['努','nǔ'],
    pa:['帕','pà'],pe:['佩','pèi'],pi:['皮','pí'],po:['波','bō'],pu:['普','pǔ'],pra:['普拉','pǔlā'],pre:['普雷','pǔléi'],pri:['普里','pǔlǐ'],
    qui:['奎','kuí'],
    ra:['拉','lā'],re:['雷','léi'],ri:['里','lǐ'],ro:['罗','luó'],ru:['鲁','lǔ'],ry:['瑞','ruì'],
    sa:['萨','sà'],se:['塞','sāi'],si:['西','xī'],so:['索','suǒ'],su:['苏','sū'],sha:['沙','shā'],she:['谢','xiè'],shi:['希','xī'],sho:['肖','xiào'],
    sta:['斯塔','sītǎ'],ste:['斯特','sītè'],sti:['斯蒂','sīdì'],sto:['斯托','sītuō'],stra:['斯特拉','sītèlā'],spe:['斯佩','sīpèi'],
    ta:['塔','tǎ'],te:['特','tè'],ti:['蒂','dì'],to:['托','tuō'],tu:['图','tú'],tra:['特拉','tèlā'],tre:['特雷','tèléi'],tri:['特里','tèlǐ'],
    tha:['萨','sà'],the:['塞','sāi'],thi:['西','xī'],tho:['索','suǒ'],
    va:['瓦','wǎ'],ve:['维','wéi'],vi:['维','wéi'],vo:['沃','wò'],
    wa:['沃','wò'],we:['韦','wéi'],wi:['威','wēi'],wo:['沃','wò'],
    xa:['萨','sà'],xi:['西','xī'],
    ya:['亚','yà'],ye:['耶','yē'],yo:['约','yuē'],yu:['尤','yóu'],
    za:['扎','zhā'],ze:['泽','zé'],zi:['齐','qí'],zo:['佐','zuǒ'],
    /* closing / lone consonants */
    b:['布','bù'],c:['克','kè'],d:['德','dé'],f:['夫','fū'],g:['格','gé'],h:['赫','hè'],j:['杰','jié'],k:['克','kè'],l:['尔','ěr'],m:['姆','mǔ'],
    n:['恩','ēn'],p:['普','pǔ'],q:['克','kè'],r:['尔','ěr'],s:['斯','sī'],t:['特','tè'],v:['夫','fū'],w:['沃','wò'],x:['克斯','kèsī'],y:['伊','yī'],z:['兹','zī'],
    th:['斯','sī'],sh:['什','shí'],ch:['奇','qí'],ck:['克','kè'],ph:['夫','fū'],ng:['恩','ēn'],st:['斯特','sītè'],
    /* vowel pairs */
    ai:['艾','ài'],ay:['艾','ài'],ee:['伊','yī'],ea:['伊','yī'],ie:['伊','yī'],oo:['乌','wū'],ou:['奥','ào'],oa:['奥','ào'],ei:['艾','ài']
  };
  var KEYS = Object.keys(S).sort(function (a, b) { return b.length - a.length; });

  function sound(name) {
    var w = name.toLowerCase().replace(/[^a-z]/g, '');
    if (w.length > 4 && /[^aeiouy]e$/.test(w)) w = w.slice(0, -1);   /* silent final e */
    var hz = '', py = [], i = 0, guard = 0;
    while (i < w.length && guard++ < 40) {
      var hit = null;
      for (var k = 0; k < KEYS.length; k++) {
        if (w.substr(i, KEYS[k].length) === KEYS[k]) { hit = KEYS[k]; break; }
      }
      if (!hit) { i++; continue; }
      hz += S[hit][0]; py.push(S[hit][1]); i += hit.length;
    }
    return hz ? { hz: hz, py: py.join(' ').replace(/\s+/g, '') } : null;
  }
  function lookup(name) {
    var k = name.toLowerCase().replace(/[^a-z]/g, '');
    if (ALIAS[k]) k = ALIAS[k];
    if (D[k] && D[k][0]) return { hz: D[k][0], py: D[k][1], std: true };
    var s = sound(name);
    return s ? { hz: s.hz, py: s.py, std: false } : null;
  }

  /* surnames: English surnames with standard renderings, and Chinese surnames given in pinyin */
  var ES = { smith:['史密斯','Shǐmìsī'],johnson:['约翰逊','Yuēhànxùn'],williams:['威廉姆斯','Wēiliánmǔsī'],brown:['布朗','Bùlǎng'],jones:['琼斯','Qióngsī'],miller:['米勒','Mǐlè'],
    davis:['戴维斯','Dàiwéisī'],wilson:['威尔逊','Wēi’ěrxùn'],taylor:['泰勒','Tàilè'],anderson:['安德森','Āndésēn'],thomas:['托马斯','Tuōmǎsī'],moore:['摩尔','Mó’ěr'],
    martin:['马丁','Mǎdīng'],jackson:['杰克逊','Jiékèxùn'],white:['怀特','Huáitè'],harris:['哈里斯','Hālǐsī'],clark:['克拉克','Kèlākè'],lewis:['刘易斯','Liúyìsī'],
    walker:['沃克','Wòkè'],hall:['霍尔','Huò’ěr'],allen:['艾伦','Àilún'],young:['扬','Yáng'],king:['金','Jīn'],scott:['斯科特','Sīkētè'],green:['格林','Gélín'],
    baker:['贝克','Bèikè'],adams:['亚当斯','Yàdāngsī'],nelson:['纳尔逊','Nà’ěrxùn'],hill:['希尔','Xī’ěr'],carter:['卡特','Kǎtè'],turner:['特纳','Tènà'],
    parker:['帕克','Pàkè'],morgan:['摩根','Mógēn'],cooper:['库珀','Kùpò'],murphy:['墨菲','Mòfēi'],cook:['库克','Kùkè'],bell:['贝尔','Bèi’ěr'],kelly:['凯利','Kǎilì'],
    wood:['伍德','Wǔdé'],watson:['沃森','Wòsēn'],ross:['罗斯','Luósī'],evans:['埃文斯','Āiwénsī'],stewart:['斯图尔特','Sītú’ěrtè'],russell:['拉塞尔','Lāsài’ěr'] };
  var CS = { wang:'王',li:'李',zhang:'张',liu:'刘',chen:'陈',yang:'杨',huang:'黄',zhao:'赵',zhou:'周',wu:'吴',xu:'徐',sun:'孙',ma:'马',zhu:'朱',hu:'胡',guo:'郭',he:'何',
    gao:'高',lin:'林',luo:'罗',zheng:'郑',liang:'梁',xie:'谢',song:'宋',tang:'唐',han:'韩',feng:'冯',deng:'邓',cao:'曹',peng:'彭',zeng:'曾',xiao:'萧',tian:'田',dong:'董',
    pan:'潘',yuan:'袁',cai:'蔡',jiang:'蒋',yu:'于',du:'杜',ye:'叶',cheng:'程',wei:'魏',su:'苏',lu:'吕',ding:'丁',ren:'任',shen:'沈',yao:'姚',cui:'崔',zhong:'钟',tan:'谭' };
  var CS_PY = { 王:'Wáng',李:'Lǐ',张:'Zhāng',刘:'Liú',陈:'Chén',杨:'Yáng',黄:'Huáng',赵:'Zhào',周:'Zhōu',吴:'Wú',徐:'Xú',孙:'Sūn',马:'Mǎ',朱:'Zhū',胡:'Hú',郭:'Guō',何:'Hé',
    高:'Gāo',林:'Lín',罗:'Luó',郑:'Zhèng',梁:'Liáng',谢:'Xiè',宋:'Sòng',唐:'Táng',韩:'Hán',冯:'Féng',邓:'Dèng',曹:'Cáo',彭:'Péng',曾:'Zēng',萧:'Xiāo',田:'Tián',董:'Dǒng',
    潘:'Pān',袁:'Yuán',蔡:'Cài',蒋:'Jiǎng',于:'Yú',杜:'Dù',叶:'Yè',程:'Chéng',魏:'Wèi',苏:'Sū',吕:'Lǚ',丁:'Dīng',任:'Rèn',沈:'Shěn',姚:'Yáo',崔:'Cuī',钟:'Zhōng',谭:'Tán' };
  function lookupSurname(name) {
    var k = name.toLowerCase().replace(/[^a-z]/g, '');
    if (ES[k]) return { hz: ES[k][0], py: ES[k][1], note: 'standard rendering of the English surname' };
    if (CS[k]) return { hz: CS[k], py: CS_PY[CS[k]], note: 'this is a Chinese surname, written with its own character' };
    var s = sound(name);
    return s ? { hz: s.hz, py: s.py, note: 'sound-match' } : null;
  }
  /* ---------- 3. surnames ---------- */
  var SUR = {
    a:['安','Ān','peace'],b:['白','Bái','white'],c:['陈','Chén','one of the most common surnames'],d:['杜','Dù','a classical surname (poet Du Fu)'],e:['艾','Ài','mugwort'],
    f:['范','Fàn','a classical surname'],g:['高','Gāo','tall, high'],h:['何','Hé','a common surname'],i:['伊','Yī','a rarer surname'],j:['江','Jiāng','river'],
    k:['柯','Kē','a branch'],l:['李','Lǐ','the second most common surname'],m:['马','Mǎ','horse'],n:['倪','Ní','a classical surname'],o:['欧','Ōu','a surname (also in 欧阳)'],
    p:['潘','Pān','a common surname'],q:['秦','Qín','the Qin dynasty, which gave China its name'],r:['任','Rén','a common surname'],s:['孙','Sūn','grandchild; the surname of Sun Yat-sen'],
    t:['唐','Táng','the Tang dynasty'],u:['于','Yú','a common surname'],v:['韦','Wéi','a classical surname'],w:['王','Wáng','the most common surname, meaning “king”'],
    x:['徐','Xú','a common surname'],y:['杨','Yáng','poplar'],z:['张','Zhāng','the third most common surname']
  };

  /* ---------- 4. meaning-based given names ---------- */
  var N = {
    wisdom:{ m:[['博文','Bówén','broad learning and culture'],['明哲','Míngzhé','bright and wise'],['智渊','Zhìyuān','wise as a deep pool']],
             f:[['慧敏','Huìmǐn','wise and quick'],['静思','Jìngsī','quiet thought'],['雅慧','Yǎhuì','graceful and wise']],
             n:[['明远','Míngyuǎn','bright and far-sighted'],['睿思','Ruìsī','insightful thinking'],['知行','Zhīxíng','knowing and doing']] },
    strength:{ m:[['刚毅','Gāngyì','firm and resolute'],['浩然','Hàorán','a vast, upright spirit'],['志坚','Zhìjiān','firm in purpose']],
             f:[['英姿','Yīngzī','heroic bearing'],['竹韵','Zhúyùn','the charm of bamboo, which bends but does not break'],['清劲','Qīngjìn','clear and strong']],
             n:[['志远','Zhìyuǎn','lofty aims'],['天行','Tiānxíng','“heaven moves ceaselessly”'],['自强','Zìqiáng','constant self-improvement']] },
    kindness:{ m:[['仁杰','Rénjié','kind and outstanding'],['德厚','Déhòu','generous virtue'],['善文','Shànwén','kind and cultured']],
             f:[['善美','Shànměi','kind and beautiful'],['温婉','Wēnwǎn','gentle and graceful'],['仁惠','Rénhuì','benevolent']],
             n:[['怀仁','Huáirén','carrying kindness'],['德馨','Déxīn','the fragrance of virtue'],['善和','Shànhé','kind and harmonious']] },
    grace:{ m:[['俊逸','Jùnyì','handsome and elegant'],['文彬','Wénbīn','refined and cultured'],['君雅','Jūnyǎ','a gentleman’s elegance']],
             f:[['梦琪','Mèngqí','a dream of fine jade'],['雅婷','Yǎtíng','elegant and graceful'],['诗涵','Shīhán','poetic and cultivated']],
             n:[['清雅','Qīngyǎ','pure and elegant'],['如玉','Rúyù','like jade'],['若兰','Ruòlán','like an orchid']] },
    joy:{ m:[['乐天','Lètiān','cheerful and carefree'],['欣然','Xīnrán','gladly'],['嘉乐','Jiālè','fine and joyful']],
             f:[['欣怡','Xīnyí','happy and content'],['悦心','Yuèxīn','pleasing to the heart'],['乐瑶','Lèyáo','joy and jade']],
             n:[['欢喜','Huānxǐ','delight'],['乐怡','Lèyí','joyful and at ease'],['悦然','Yuèrán','happily']] },
    peace:{ m:[['静远','Jìngyuǎn','calm and far-reaching'],['安平','Ānpíng','safe and peaceful'],['宁远','Níngyuǎn','tranquil and far-sighted']],
             f:[['静怡','Jìngyí','calm and content'],['安然','Ānrán','at ease'],['宁馨','Níngxīn','peaceful and fragrant']],
             n:[['平安','Píng’ān','peace and safety'],['若水','Ruòshuǐ','like water (“the highest good is like water”)'],['安和','Ānhé','at peace, in harmony']] },
    luck:{ m:[['嘉祥','Jiāxiáng','a good omen'],['鸿运','Hóngyùn','great luck'],['福生','Fúshēng','born with fortune']],
             f:[['吉祥','Jíxiáng','lucky and auspicious'],['瑞雪','Ruìxuě','auspicious snow'],['如意','Rúyì','as one wishes']],
             n:[['嘉瑞','Jiāruì','a good omen'],['福安','Fú’ān','fortune and peace'],['祥和','Xiánghé','auspicious harmony']] },
    nature:{ m:[['青松','Qīngsōng','green pine'],['云天','Yúntiān','clouds and sky'],['山川','Shānchuān','mountains and rivers']],
             f:[['雨桐','Yǔtóng','rain and the paulownia tree'],['清莲','Qīnglián','a clear lotus'],['晓梅','Xiǎoméi','plum blossom at dawn']],
             n:[['竹风','Zhúfēng','bamboo in the wind'],['明月','Míngyuè','the bright moon'],['云舒','Yúnshū','clouds unfurling']] }
  };

  /* ---------- 5. rendering ---------- */
  var out = document.getElementById('nresult');
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var btn = function (t) { return '<button class="speak" data-say="' + esc(t) + '" aria-label="Hear ' + esc(t) + '">▶</button>'; };

  function run() {
    var first = form.elements.first.value.trim();
    var last = form.elements.last.value.trim();
    var gender = form.elements.gender.value;
    var vibe = form.elements.vibe.value;
    if (!/[a-z]/i.test(first)) { out.innerHTML = '<p class="z-err">Type your first name using English letters.</p>'; return; }

    var f = lookup(first);
    if (!f) { out.innerHTML = '<p class="z-err">Could not read that name — try letters a–z only.</p>'; return; }
    var initial = ((last || first).match(/[a-z]/i) || ['w'])[0].toLowerCase();
    var sur = SUR[initial];
    var l = last ? lookupSurname(last) : null;
    if (l && /^this is a Chinese/.test(l.note)) sur = [l.hz, l.py, 'your own surname'];
    var pool = N[vibe][gender === 'any' ? 'n' : gender].concat(gender === 'any' ? [] : N[vibe].n).slice(0, 3);

    var html = '<h3 class="n-h">1 · Your name by sound</h3>' +
      '<div class="n-card n-main"><button class="z-glyph hz n-big" data-say="' + esc(f.hz) + '">' + esc(f.hz) + '</button>' +
      '<div><span class="z-k">' + (f.std ? 'Standard transliteration' : 'Sound-match') + '</span>' +
      '<h3>' + esc(first) + ' → <span class="hz">' + esc(f.hz) + '</span></h3>' +
      '<p class="z-py">' + esc(f.py) + '</p>' +
      '<p class="z-more">' + (f.std
        ? 'This is the established Chinese rendering of the name, the one you see in news and books.'
        : 'Not on our list of standard names, so this is built syllable by syllable from similar-sounding characters. Chinese cannot reproduce every English sound, so ask a Chinese friend before printing it.') + '</p>' +
      (l ? '<p class="z-more">Surname (' + l.note + '): <span class="hz">' + esc(l.hz) + '</span> ' + esc(l.py) + ' ' + btn(l.hz) + '</p>' : '') +
      '</div></div>' +
      '<h3 class="n-h">2 · A Chinese name by meaning</h3>' +
      '<p class="z-more">A real Chinese name is a surname plus one or two characters chosen for their meaning. For the surname, <span class="hz">' + sur[0] + '</span> (' + sur[1] + ', ' + sur[2] + ') matches the letter “' + initial.toUpperCase() + '” — or pick another from <a href="#surnames">the table below</a>.</p>' +
      '<div class="n-grid">' + pool.map(function (n) {
        var full = sur[0] + n[0];
        return '<div class="n-card"><button class="n-name hz" data-say="' + full + '">' + full + '</button>' +
          '<div class="z-py">' + sur[1] + ' ' + n[1].toLowerCase() + ' ' + btn(full) + '</div>' +
          '<p>Given name <span class="hz">' + n[0] + '</span> — ' + esc(n[2]) + '.</p></div>';
      }).join('') + '</div>';
    out.innerHTML = html;
    try { history.replaceState(null, '', '#' + encodeURIComponent(first) + '|' + encodeURIComponent(last) + '|' + gender + '|' + vibe); } catch (e) {}
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); run(); });
  Array.prototype.forEach.call(form.querySelectorAll('select'), function (s) { s.addEventListener('change', function () { if (form.elements.first.value.trim()) run(); }); });

  var h = decodeURIComponent(location.hash.slice(1)).split('|');
  if (h.length === 4 && h[0]) {
    form.elements.first.value = h[0]; form.elements.last.value = h[1];
    form.elements.gender.value = h[2]; form.elements.vibe.value = h[3];
    if (!form.elements.vibe.value) form.elements.vibe.value = 'wisdom';
    run();
  }
})();
