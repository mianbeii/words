// 加新词：在最下面照样子添一行。
// w 单词原形 | ipa 美式音标（查过再填）| pos 词性 | zh 这句话里的意思
// en 整句，要标粗的词用 ** 包起来 | cn 整句翻译 | note 可选，一句小提示 | d 加进来的日子
// 同一个词第二次出现（换了意思），加一个 id，比如 id:"linger-2"
// 网页是公开的，例句里不写私事
window.WORDS = [
  {w:"deserted", ipa:"dɪˈzɜːrtɪd", pos:"adj.", zh:"空无一人的", en:"The streets were **deserted** on Christmas morning.", cn:"圣诞节早上，街上空无一人。", d:"2026-12-25"},
  {w:"cozy", ipa:"ˈkoʊzi", pos:"adj.", zh:"温暖舒服的", en:"They spent the whole evening in a **cozy** little café.", cn:"他们整晚都待在一家暖和舒服的小咖啡馆里。", note:"英式写作 cosy", d:"2026-12-25"},
  {w:"linger", ipa:"ˈlɪŋɡər", pos:"v.", zh:"久久不散", en:"The smell of coffee **lingered** in the kitchen.", cn:"咖啡的香味在厨房里久久不散。", note:"lingered 是过去式", d:"2026-12-25"},
  {w:"glimpse", ipa:"ɡlɪmps", pos:"n.", zh:"一瞥，匆匆看到一眼", en:"She caught a **glimpse** of the sea from the train window.", cn:"她从火车窗里匆匆看到了一眼海。", note:"常说 catch a glimpse of", d:"2026-12-25"},
  {w:"reluctant", ipa:"rɪˈlʌktənt", pos:"adj.", zh:"不情愿的", en:"He was **reluctant** to get out of bed on such a cold day.", cn:"这么冷的天，他不情愿起床。", note:"后面接 to do", d:"2026-12-25"},
  {w:"craving", ipa:"ˈkreɪvɪŋ", pos:"n.", zh:"特别想要，嘴馋", en:"I have a sudden **craving** for something sweet.", cn:"我突然特别想吃点甜的。", note:"后面接 for", d:"2026-12-25"},
  {w:"stroll", ipa:"stroʊl", pos:"n.", zh:"散步，溜达", en:"We took a slow **stroll** along the river after dinner.", cn:"晚饭后，我们沿着河边慢慢散了会儿步。", note:"常说 take a stroll", d:"2026-12-25"},
  {w:"crisp", ipa:"krɪsp", pos:"adj.", zh:"（空气）清冽的，凉爽的", en:"The air was cold and **crisp** this morning.", cn:"今天早上的空气又冷又清爽。", note:"说饼干、苹果就是“脆的”", d:"2026-12-25"},
  {w:"hesitate", ipa:"ˈhezəteɪt", pos:"v.", zh:"犹豫", en:"Don't **hesitate** to ask if you need help.", cn:"需要帮忙就尽管开口，别犹豫。", note:"后面接 to do", d:"2026-12-25"},
  {w:"overwhelmed", ipa:"ˌoʊvərˈwelmd", pos:"adj.", zh:"应付不过来的，喘不过气的", en:"She felt **overwhelmed** by all the work on her desk.", cn:"桌上那堆工作压得她喘不过气。", note:"后面常接 by", d:"2026-12-25"},
  {w:"subtle", ipa:"ˈsʌtl", pos:"adj.", zh:"淡淡的，不易察觉的", en:"There is a **subtle** hint of vanilla in this tea.", cn:"这茶里有一丝淡淡的香草味。", note:"b 不发音", d:"2026-12-25"},
  {w:"stubborn", ipa:"ˈstʌbərn", pos:"adj.", zh:"倔的，固执的", en:"My cat is too **stubborn** to come when I call.", cn:"我家猫太倔了，叫它也不过来。", d:"2026-12-25"},
  {w:"grateful", ipa:"ˈɡreɪtfl", pos:"adj.", zh:"感激的", en:"I'm **grateful** for a warm bed on a rainy night.", cn:"下雨的夜里能有张暖和的床，我很感激。", note:"grateful for 事，grateful to 人", d:"2026-12-25"},
  {w:"exhausted", ipa:"ɪɡˈzɔːstɪd", pos:"adj.", zh:"累坏了的", en:"He was so **exhausted** that he fell asleep on the sofa.", cn:"他累坏了，倒在沙发上就睡着了。", note:"比 tired 累得多", d:"2026-12-25"},
  {w:"souvenir", ipa:"ˌsuːvəˈnɪr", pos:"n.", zh:"纪念品", en:"I bought a small **souvenir** at the airport.", cn:"我在机场买了个小纪念品。", d:"2026-12-25"},
  {w:"postpone", ipa:"poʊstˈpoʊn", pos:"v.", zh:"推迟", en:"They had to **postpone** the picnic because of the rain.", cn:"因为下雨，他们只好把野餐推迟了。", note:"后面接 doing，口语也说 put off", d:"2026-12-25"},
];
