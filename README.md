# Hanzi Quiz 上线手册（域名 → Cloudflare Pages → 广告）

这个目录就是可直接部署的静态站点，没有构建步骤、没有依赖、没有服务端。上传即上线。

---

## 0. 包里有什么

| 文件 | 作用 |
|---|---|
| `index.html` | 首页 + 8 个可玩游戏（全部逻辑内联，离线也能跑） |
| `assets/site.css` | 内容页共用样式 |
| `assets/ads.js` | 广告位加载器（未配置时自动折叠广告位，不加载任何外部脚本） |
| `favicon.svg` | 站点图标 |
| `learn/index.html` | 学习中心（13 篇指南的总目录） |
| `learn/hello-in-chinese.html` | 打招呼：你好/您好/嗨/早上好 的场合区别 |
| `learn/pinyin-chart.html` | 拼音全表：声母、韵母、声调符号位置、变调规则 |
| `learn/tones.html` | 四声讲解页 |
| `learn/difficult-sounds.html` | j/q/x vs zh/ch/sh vs z/c/s vs r/ü 的发音位置 |
| `learn/chinese-numbers.html` | 数字 1–100、价格、电话号码、万/亿的进位差异 |
| `learn/measure-words.html` | 量词：个/只/条/张 等 15 个高频量词 |
| `learn/word-order.html` | 语序：时间+地点+动词、否定词、疑问词位置 |
| `learn/hsk1-words.html` | HSK1 高频词表（100+ 词） |
| `learn/hsk2-words.html` | HSK2 词表（130 词，七张主题表） |
| `learn/radicals.html` | 30 个部首讲解 + 猜字法 |
| `learn/stroke-order.html` | 笔顺：八种笔画、七条规则、逐字拆解 |
| `learn/type-chinese.html` | 在各平台装拼音输入法 + 简拼等提速技巧 |
| `learn/how-long-to-learn-chinese.html` | 学中文要多久：FSI 学时与各 HSK 级对应 |
| `about.html` | 关于页（AdSense 审核会看） |
| `privacy.html` | 隐私政策（AdSense 必需） |
| `404.html` | 404 页 |
| `robots.txt` / `sitemap.xml` | 搜索引擎 |
| `ads.txt` | AdSense 授权文件（占位，审核后填真实 pub-id） |
| `_headers` | Cloudflare Pages 的安全头与缓存策略 |

**共 13 篇内容页 + 1 个游戏页（18 个 HTML）。** 这个体量可以提交 AdSense 了，但仍要注意"内容是否够独特"这一关（见第 5 节）。

---

## 1. 域名已替换完成（hanziquiz.com）

域名 `hanziquiz.com` 已于 2026-12-01 在阿里云购入，站内所有 `canonical`、`og:url`、`sitemap.xml`、`robots.txt`、`ads.txt` 以及 `hello@hanziquiz.com` 邮箱都已替换完毕，无需再手工处理。

如果以后换域名，重跑下面这条（把 `新域名.com` 换掉）即可：

```powershell
cd C:\Users\huangrx220406010\Doubao\chats\2026-12-01\new-chat-1\hanzi-arcade-site
Get-ChildItem -Recurse -Include *.html,*.xml,*.txt | ForEach-Object {
  (Get-Content $_.FullName -Raw) -replace 'hanziquiz\.com','新域名.com' |
    Set-Content $_.FullName -NoNewline -Encoding utf8
}
```

验一下有没有漏：

```powershell
Select-String -Path (Get-ChildItem -Recurse -Include *.html,*.xml,*.txt).FullName -Pattern 'hanziquiz.com' -SimpleMatch
```

**还有一件事必须手工做**：去邮箱后台建一个 `hello@hanziquiz.com` 别名（或用 Cloudflare Email Routing 免费转发到你的 Gmail），否则 `about.html` 和 `privacy.html` 里那个联系邮箱是死的，AdSense 审核会看出来。

**域名侧两个前提**（在阿里云控制台完成，缺一个解析就不生效）：

1. 域名完成**实名认证**（状态从「未实名」变「已实名」），否则会被 serverHold 暂停解析。
2. 打开**自动续费**，避免忘记续费进入赎回期（恢复费 $200）。

---

## 1.5 GitHub 仓库与 Pages（已配好）

代码已经推到 GitHub，并且开了 Pages：

- 仓库：`https://github.com/nanxiuzi/hanzi-quiz`（public）
- 预览地址：`https://nanxiuzi.github.io/hanzi-quiz/`

**为什么是 public**：GitHub Pages 对私有仓库要付费计划。这个站是公开给外国人用的，公开仓库没有影响。

**以后改内容怎么发**：

```powershell
cd C:\Users\huangrx220406010\Doubao\chats\2026-12-01\new-chat-1\hanzi-arcade-site
git add -A
git commit -m "update"
git push
```

推送后约 1 分钟自动重建，刷新 `nanxiuzi.github.io/hanzi-quiz/` 就能看到。

**两个已经处理过的坑**：

- 站内路径全部改成了相对路径（`favicon.svg`、`../assets/site.css` 等）。原来用的 `/favicon.svg` 在 `github.io/hanzi-quiz/` 这种子路径下会 404，现在不会了。
- `_headers` 只在 Cloudflare 生效，GitHub Pages 会直接忽略它——不影响页面打开，只是少了那几个安全响应头。

**绑自有域名**：仓库 Settings → Pages → Custom domain 填域名；DNS 那边给 `A` 记录（或 `CNAME` 指向 `nanxiuzi.github.io`）。绑完后建议在仓库根目录放一个 `CNAME` 文件写上域名，防止以后重新部署时丢配置。

**建议**：GitHub 当"代码仓库 + 预览"，正式对外还是走 Cloudflare Pages 连这个仓库（push 即发布，而且对广告、重定向、缓存的控制更细）。两边可以同时存在，互不影响。

---

## 2. 买域名

**在哪买**

- **Porkbun / Namecheap**：新注册便宜，`.com` 通常首年 8–12 美元，续费 10–15 美元。买完把 NS 改成 Cloudflare 的两个地址即可。
- **Cloudflare Registrar**：按成本价卖，没有溢价续费，但部分 TLD 只支持"转入"不支持新注册。想省心就直接在 Cloudflare 后台搜索域名，能买就买，不能买就回 Porkbun。
- 不建议在国内注册商买：解析和改 NS 麻烦，而且后面接 Cloudflare 要绕。

**选什么名字**

- 优先 `.com`，其次 `.app`、`.fun`、`.xyz`（便宜，但部分邮箱会拦 `.xyz` 发信）。
- 名字要能被外国人念出来、拼得对。`hanziarcade.com` 这种"主题词 + 品类词"最好，也最好记。
- 别用拼音缩写（`hzyd.com` 这种），老外记不住，SEO 也没帮助。

**一个坑**：买之前一定在注册商页面搜一下商标/同名站，`hanzi` 相关的域名被占的概率不低，多准备 3 个备选。

---

## 3. 部署到 Cloudflare Pages

Cloudflare Pages 免费额度足够这个站用一辈子：每月 500 次构建、无限带宽、无限请求。静态站不涉及备案问题（服务器在境外）。

**方式 A：网页拖拽（最快，1 分钟）**

1. 登录 https://dash.cloudflare.com → 左侧 **Workers & Pages** → **Create** → **Pages** → **Upload assets**。
2. 项目名填 `hanzi-quiz`。
3. 把 `hanzi-arcade-site` **文件夹里的内容**（不是文件夹本身）拖进去，或上传同目录的 `hanzi-arcade-site.zip`。
4. Deploy，拿到 `hanzi-quiz.pages.dev` 的临时地址，先打开验一遍。

**方式 B：命令行（后续更新更快）**

你本机 Node 22 已经有了，直接：

```powershell
cd C:\Users\huangrx220406010\Doubao\chats\2026-12-01\new-chat-1\hanzi-arcade-site
npx wrangler login
npx wrangler pages deploy . --project-name=hanzi-quiz
```

以后每次改完，重跑最后一行就发布新版。`wrangler login` 会弹浏览器授权，只需要一次。

**方式 C：接 GitHub**（想要"push 即发布"再考虑）

建个仓库，把站点文件推到根目录，Cloudflare Pages 里连这个仓库，构建命令留空、输出目录填 `/`。优点是有版本记录，缺点是这套流程对一个静态站来说属于多余。

---

## 4. 绑自有域名

1. 在 Cloudflare 添加你的域名（Add a site），选 Free 计划，按提示把注册商处的 NS 改成 Cloudflare 给的两个。
2. 等 NS 生效（几分钟到 24 小时）。
3. 回到 Pages 项目 → **Custom domains** → **Set up a domain**，填 `hanziarcade.com`，再补一个 `www.hanziarcade.com`。
4. 证书是自动签的，通常 1–2 分钟。
5. 在 **Rules → Redirect Rules** 加一条：`www` → 主域名的 301。避免同一内容两个地址，SEO 会分散。

**验证**：浏览器打开 `https://你的域名/`，按 F5 刷新看是否 200；再打开 `/learn/`、`/learn/tones.html`、随便敲一个不存在的路径看是否出 404 页。

---

## 5. 接广告（AdSense）

先说清楚现实：**AdSense 对新站的门槛不是流量，是"内容厚度"与"独特性"**。现在这个包有 13 篇内容页，其中 11 篇是真正的干货（发音、语法、词表、写作），刚好过了"内容单薄"这条线；剩下要拼的是**是否被判定为模板化、搬运式内容**——这几篇都是针对外国人常见错误写的原创说明，不是词表堆砌，过审概率比之前高很多。

**建议的顺序**

1. 先上线 + 绑域名，让站点真实可访问。
2. 注册 **Google Search Console**，验证域名，提交 `https://你的域名/sitemap.xml`。
3. 等 2–4 周，让 Google 先收录一部分页面（`site:你的域名` 能看到几条就算开始了）。这一步别跳过：**零收录、零流量直接提交，被拒的概率最高**。
4. 再去 https://adsense.google.com 提交。已有内容：打招呼、拼音全表、四声、难发音、数字、量词、语序、HSK1 词表、HSK2 词表、部首、笔顺、输入法、学习周期。
5. 被拒也不慌。常见理由和处理：
   - *low value content* → 每篇再加 200–300 词的实例，尤其是"实际对话里怎么用"。
   - *site does not comply with policies* → 检查隐私政策链接、About 页、导航是否都能通。
   - *insufficient content* → 再加 3–5 篇，不要靠拆分页面凑数量。

**之后还能补的选题**（写一篇只需要一小时，但能覆盖很实的长尾搜索）：

- `Chinese vs English grammar: what actually changes`
- `How to read Chinese menus`（菜单词、点菜句式）
- `Chinese family vocabulary`（爷爷/奶奶/外公/外婆 的区分，外国人常错）
- `Talking about the weather in Chinese`
- `Chinese slang you will hear on Douyin`
- `How to apologise in Chinese`（对不起/不好意思/抱歉 的区别）

**提交时要做的三件事**

- 在 `index.html` 的 head 里把被注释掉的 `<meta name="google-adsense-account" ...>` 取消注释，填上你的 `ca-pub-` ID（这是最快的站点验证方式）。
- `ads.txt` 里把 `pub-0000000000000000` 换成你的真实 ID。
- 确认 `privacy.html`、`about.html` 都能打开，且页脚有链接到它们。

审核一般 1–14 天。被拒会告诉你原因，最常见就是"内容单薄"和"站点导航/结构不清"，按提示补内容再提交，不要换域名重开。

---

## 6. 审核通过后：开广告位（改两行）

广告位已经在页面里预留好了（首页网格下方一个、页面底部一个），现在因为没配置而被自动折叠，**访问者看不到任何空框，也不会加载任何外部脚本**。

打开 `index.html`，搜 `window.HANZI_ADS`，把两个空值填上：

```html
<script>
window.HANZI_ADS = {
  client: "ca-pub-1234567890123456",                       // 你的发布商 ID
  slots: { inline: "1234567890", bottom: "0987654321" }    // 广告单元 ID，按位填
};
</script>
<script src="assets/ads.js" defer></script>
```

`slots` 的键必须和页面里的 `data-ad` 值对应（现在首页有 `inline` 和 `bottom` 两个）。哪个键留空，对应的广告位就继续保持隐藏——所以可以只开一处，先观察对体验的影响。

保存 → 重新部署 → 刷新页面，广告位就出来了。

**改广告位数量/位置**：在 HTML 里加 `<div class="ad-slot" data-ad="名字"></div>` 即可，`ads.js` 会自动接管，不用改脚本。

**别做的事**：不要为了多赚把广告塞进游戏区域或结算弹窗里，AdSense 明文禁止诱导点击和遮挡内容，被封号一次基本没救。

---

## 7. 合规（会卡审核的两点）

**EEA / UK / 瑞士的同意弹窗**：如果在这些地区有流量，Google 要求用经过认证的 CMP（同意管理平台）。AdSense 后台 → **Privacy & messaging** → 启用 GDPR 消息和 CCPA 消息，用 Google 自带的就行，免费，不用改代码。

**ads.txt**：已放好占位文件，填真实 ID 后 Cloudflare 会直接当成静态文件返回，访问 `https://你的域名/ads.txt` 能打开就对了。

---

## 8. 现实收入预期（别抱太高期望）

教育类、欧美流量的展示广告 RPM（每千次浏览收入）大致在 **1–5 美元**，中文学习这个垂类偏小众，取中位数算 2 美元：

| 月访问量 | 月收入（估算） |
|---|---|
| 1,000 | 约 2 美元 |
| 10,000 | 约 20 美元 |
| 50,000 | 约 100 美元 |
| 200,000 | 约 400 美元 |

AdSense 起付线 100 美元。也就是说，**这个站短期内是"回本域名钱"，不是收入项目**。真正的价值在于：它是一个能长期挂着的、可迭代的作品，流量起来之后可以接更值钱的东西（iTalki / Preply 的推荐佣金、Amazon 中文教材链接、自己卖 PDF 词表）。

如果目标是"尽快见到钱"，AdSense 是最慢的一条路；先做内容拿搜索流量，是这个模式里唯一有效的顺序。

---

## 9. 拉第一批流量的具体动作

按性价比排序，都是能当天做完的：

1. **Search Console 提交 sitemap**，然后等 3–7 天看有没有开始被收录。新站收录慢是正常的，别反复重提交。
2. **Reddit**：`r/ChineseLanguage`、`r/languagelearning` 有严格的自我推广规则。不要直接发链接帖，去回答"怎么练声调""推荐什么 App"这类问题，在回答里自然提到"我自己做了个小站"——这种帖子能活，纯广告帖会被秒删。
3. **Hacker News 的 Show HN**：标题写成 `Show HN: Free mini-games for learning Chinese characters`，正文说清楚做了什么、为什么做、技术栈是纯静态无依赖。这类"个人做的小工具"在 HN 上有稳定曝光。
4. **Product Hunt**：需要准备 3–5 张截图和一个 30 秒的使用说明，适合在正式发布那周做。
5. **短视频**：把你玩"Tone Trainer"的 15 秒录屏发 TikTok / YouTube Shorts / Instagram Reels，标题 `Can you hear the 4 Chinese tones?`。这类"测验式"内容天然有互动，是这个垂类最有效的冷启动方式。
6. **中文教学社区**：Twitter/X 上搜 `#ChineseLearning`、`#HSK`，关注那些做中文教学的账号，转发互动，别一上来就发广告。

---

## 10. 之后可以加的东西（按投入产出排）

- **多语言界面**：日/韩/西语用户学中文的量很大，加一层 `?lang=ja` 的文案切换，搜索面直接翻倍。
- **更多游戏**：现在的 8 个已经覆盖了"认字/拼音/声调/部首/造句"，缺的是"打字"和"听力长句"，这两个是搜索需求最大的。
- **每日一词**：一个 `/word/` 页面按日期渲染同一个词，能骗到"每日坚持"类回访流量，实现成本极低。
- **进度/错题本**：目前最高分存在 localStorage，可以扩展到错题列表，显著提升回访率（有回访才有广告价值）。
- **账号与云同步**：现阶段不建议做，静态站加后端会把这套东西的维护成本翻几倍。

---

## 附：常见问题

**Q：能不能直接放国内服务器？**
可以，但需要 ICP 备案，个人备案对"游戏/教育"类内容审核较严。既然目标是国外用户，放 Cloudflare 是最省事且合法的选择。

**Q：Cloudflare Pages 会不会因为流量大收费？**
免费计划的带宽和请求数不计量，只在极端滥用场景才会联系你。这个站不会碰到。

**Q：广告没配置的时候，页面上的空框会不会很难看？**
不会。`ads.js` 检测到 `client` 为空，会给广告位加 `.is-empty` 类直接隐藏，占位高度也不保留。

**Q：改完文件怎么让线上生效？**
方式 A 需要重新拖一次；方式 B 重跑 `wrangler pages deploy`。两种都在 1 分钟内完成，Cloudflare 会自动切到新版本。
