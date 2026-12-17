
(function () {
  if (localStorage.getItem('taiya-lang') !== 'zh') return;
  var seg = location.pathname.replace(/\/+$/, '').split('/').pop() || 'index.html';
  var page = seg.indexOf('.') === -1 ? seg + '.html' : seg;
  function set(sel, html) { var el = document.querySelector(sel); if (el) el.innerHTML = html; }
  function text(sel, value) { var el = document.querySelector(sel); if (el) el.textContent = value; }

  function brands() {
    text('.page-hero .eyebrow', '品牌组合');
    set('#page-title', '六个品牌<br>同一种坚持');
    set('.page-hero__count', '06 个品牌<br>成都 · 中国');
    text('.page-hero__copy', '甄选欧洲与国际餐桌器物品牌，以各异材质与工艺语境，构筑一致的日常美学。');
    set('.page-hero__actions', '<a class="button button--dark" href="index.html#contact"><span>开始沟通</span><svg class="icon"><use href="#icon-arrow"></use></svg></a><a class="text-link" href="services.html"><span>探索更多服务</span><svg class="icon"><use href="#icon-arrow"></use></svg></a>');

    var data = {
      'brand-cutipol': ['01','葡萄牙 · 西餐餐具','Cutipol','1920 年始创于葡萄牙里斯本，百年手工西餐餐具世家。以极简克制的线条与匠人精修手感，赋予日常与宴席长久的餐桌礼序。',['百年工艺','手工精修','极简线条'],'品牌垂询'],
      'brand-costa': ['02','葡萄牙 · 炻器陶瓷','Costa Nova','源自葡萄牙大西洋海岸，以本土天然陶土与可持续釉料高温烧制。每一件器物皆自带窑变肌理，质地温润致密，将海岸松弛感延展至现代餐桌。',['葡萄牙原产','可持续炻器','海岸窑变肌理'],'品牌垂询'],
      'brand-lagabbianella': ['03','意大利 · 手绘陶瓷','La Gabbianella','1967 年诞生于意大利托斯卡纳卢卡，承袭世代手绘陶瓷工艺并践行环保再生理念，将意式田园诗意与温润釉彩融入当代生活。',['托斯卡纳工艺','匠人手绘','可持续理念'],'品牌垂询'],
      'brand-arcucci': ['04','意大利 · 手绘陶瓷','Arcucci','1981 年始于意大利托斯卡纳，融汇传统手绘彩陶与现代器型设计，以明媚克制的地中海色泽适配私宅与精致餐饮空间。',['托斯卡纳出品','手绘釉彩','地中海色泽'],'品牌垂询'],
      'brand-leparfait': ['05','法国 · 玻璃器皿','Le Parfait','始于 1930 年的法国经典玻璃密封罐，以标志性金属卡扣与厚润玻璃器型，留存食材本味与从容的法式厨房美学。',['法式经典','标志性卡扣','法式厨房美学'],'品牌垂询'],
      'brand-kapka': ['06','土耳其 · 手工搪瓷','KAPKA','源自土耳其伊斯坦布尔的手工搪瓷品牌，由匠人以多彩釉面手工绘就，将鲜活明快的地中海色彩带入相聚餐桌。',['伊斯坦布尔手作','手绘釉彩','鲜活餐桌色彩'],'品牌垂询']
    };
    Object.keys(data).forEach(function (id) {
      var row = document.getElementById(id);
      if (!row) return;
      var d = data[id];
      var copy = row.querySelector('.case-row__copy');
      if (copy) {
        var existingLogo = copy.querySelector('.case-row__logo');
        var headingHtml = existingLogo ? existingLogo.outerHTML : '<h2>' + d[2] + '</h2>';
        copy.innerHTML = '<p class="case-row__meta"><span>' + d[0] + '</span> ' + d[1] + '</p>' + headingHtml + '<p>' + d[3] + '</p><ul class="case-row__points"><li>' + d[4][0] + '</li><li>' + d[4][1] + '</li><li>' + d[4][2] + '</li></ul><a class="text-link" href="index.html#contact">' + d[5] + ' <svg class="icon"><use href="#icon-arrow"></use></svg></a>';
      }
      var panel = row.querySelector('.brand-panel');
      if (panel) {
        var meta = panel.querySelector('.brand-panel__meta');
        if (meta) meta.textContent = d[1];
      }
    });
    set('.page-cross__inner', '<div><p class="eyebrow">致意合作</p><h2>欧洲器物<br>中国长期伙伴</h2><p>面向品牌授权、高端零售及空间合作，欢迎垂询。</p></div><a class="text-link" href="index.html#contact"><span>联系我们</span><svg class="icon"><use href="#icon-arrow"></use></svg></a>');
  }

  function servicesOverview() {
    set('#page-title', '核心业务体系');
    var items = document.querySelectorAll('.service-entry');
    var descriptions = ['策划品牌专属线下展、行业展会与餐桌体验活动，完整保留品牌原生基因，面向中国市场做沉浸式展示。','打造优质美学内容，在社交平台种草餐桌生活方式，积累精准客群，持续放大品牌影响力。','运营线上品牌旗舰店，规范货品、服务与品牌表达，高效服务零售客户，实现稳定线上销售。','联动高端百货、家居集合店、精品餐饮空间，搭建优质线下分销网络，塑造立体的实体品牌存在感。','自建产品摄影与内容视觉团队，统一画面质感，为线上线下所有渠道提供品牌视觉物料。'];
    items.forEach(function (el, i) { var p = el.querySelector('.service-entry__copy p'); if (p && descriptions[i]) p.textContent = descriptions[i]; });
    text('.page-hero__copy', '五大品牌管理维度，为欧洲及国际餐桌品牌构建长期、克制而可持续的中国市场体系。');
  }

  function servicePage(cfg) {
    text('.page-hero .eyebrow', cfg.eyebrow);
    set('#page-title', cfg.title);
    text('.page-hero__copy', cfg.copy);
    var sections = document.querySelector('.service-detail__sections');
    if (sections && cfg.sections) sections.innerHTML = cfg.sections;
    var aside = document.querySelector('.service-detail__aside');
    if (aside && cfg.aside) aside.innerHTML = cfg.aside;
    if (cfg.cross) set('.page-cross__inner', cfg.cross);
  }

  function events() {
    servicePage({
      eyebrow:'服务 / 活动与展会', title:'活动与展会',
      copy:'以国际设计展会、品牌限时空间与体验营销为载体，在核心商业与艺术语境中建立清晰而克制的线下品牌高度。',
      sections:'<span class="service-detail__badge">活动与展会</span><h2>品牌展陈与体验营销</h2><p>依托国际设计展会、高端百货限时空间及买手私宴，将欧洲工坊的材质语言与文化底蕴转化为具象可感的空间体验。</p><ul><li>国际设计展会空间规划与展位架构</li><li>高端商业体限时展陈（Pop-up）与主题陈列</li><li>核心买手预览沙龙与媒体公关晚宴</li></ul><h2>项目管理与视觉陈列（VM）</h2><p>严格遵循欧洲原厂视觉规范，统筹跨城制作、陈列标准与现场执行，保障品牌每一次线下亮相均保持一致水准。</p><ul><li>空间视觉陈列（VM）与展陈美学标准制定</li><li>道具制作监理与跨城供应链物流统筹</li><li>现场光影调试与核心客群定向接待</li></ul><h2>代表性展会履历</h2><p>持续携合作品牌亮相上海、北京与广州的核心设计、旅居及生活方式展会。</p><ul><li>进博会 · 上海</li><li>法国领事馆和商务投资署 Art de Vivre · 上海</li><li>设计中国 · 北京</li><li>时尚家居展 · 上海</li><li>Hotelex · 上海</li><li>礼品展 · 广州</li></ul>',
      aside:'<p class="micro-label">概要</p><h3>线下品牌体验</h3><p>国际展会 · 限时空间 · 公关私宴</p><p class="micro-label" style="margin-top:20px">覆盖城市</p><p>上海 · 北京 · 广州</p><a class="text-link" href="index.html#contact">活动垂询 <svg class="icon"><use href="#icon-arrow"></use></svg></a>',
      cross:'<div><p class="eyebrow">下一个服务</p><h2>社交媒体</h2><p>以小红书为核心的内容营销、本土化叙事与圈层口碑建设。</p></div><a class="text-link" href="service-social.html"><span>查看社交媒体</span><svg class="icon"><use href="#icon-arrow"></use></svg></a>'
    });
  }

  function social() {
    servicePage({
      eyebrow:'服务 / 社交媒体', title:'社交媒体',
      copy:'以小红书为核心阵地，系统推进品牌本土化叙事、内容营销与圈层口碑管理，在中国数字语境中持续沉淀品牌资产。',
      sections:'<span class="service-detail__badge">内容营销 / 小红书核心</span><h2>内容营销与小红书运营</h2><p>立足小红书这一中国品质家居与餐桌美学的核心心智场域，统筹 Cutipol、Costa Nova 与 KAPKA 的常态化品牌内容建设，并与微博、抖音形成多平台声量协同。</p><ul><li>小红书官方账号内容企划与长期心智占位</li><li>核心品类关键词搜索布局（SEO）与场景渗透</li><li>微博官方品牌发声与抖音工艺影像协同传播</li></ul><h2>品牌本土化叙事与视觉指导</h2><p>依托内部视觉中心，在完整守护欧洲原产工艺基因的前提下，将品牌故事自然转译为契合中国当代生活的审美表达。</p><ul><li>欧洲品牌文化与工艺价值的本土化编辑叙事</li><li>餐桌造型视觉指导（Art Direction）与质感影像</li><li>跨季度与新品上市节点的统一视觉规范</li></ul><h2>达人营销（KOL / KOC）与口碑管理</h2><p>甄选家居、美食与设计领域的专业创作者，以真实餐桌场景涵养高净值圈层口碑，拒绝短期流量透支。</p><ul><li>分层级 KOL / KOC 达人矩阵与内容共创</li><li>社区长效口碑维护与专业选购养护指引</li><li>互动质量、收藏与品牌搜索趋势的数据复盘</li></ul>',
      aside:'<p class="micro-label">渠道分布</p><h3>小红书为核心</h3><p>小红书 · 微博 · 抖音</p><div class="platform-row"><span class="platform-chip">小红书 · CUTIPOL</span><span class="platform-chip">小红书 · COSTA NOVA</span><span class="platform-chip">小红书 · KAPKA</span><span class="platform-chip">微博 · CUTIPOL</span><span class="platform-chip">抖音 · CUTIPOL</span></div><a class="text-link" href="index.html#contact">媒体垂询 <svg class="icon"><use href="#icon-arrow"></use></svg></a>',
      cross:'<div><p class="eyebrow">下一个服务</p><h2>电子商务</h2><p>品牌旗舰店视觉企划、价格治理与 CRM 客户管理。</p></div><a class="text-link" href="service-ecommerce.html"><span>查看电子商务</span><svg class="icon"><use href="#icon-arrow"></use></svg></a>'
    });
    set('.social-gallery__head', '<p class="eyebrow">小红书精选笔记</p><span class="social-gallery__meta">小红书 / RED</span>');
  }

  function ecommerce() {
    servicePage({
      eyebrow:'服务 / 电子商务', title:'电子商务',
      copy:'统筹合作品牌官方旗舰店的视觉陈列、商品企划与精细化运营，在中国电商生态中稳健守护品牌调性、价格体系与长期价值。',
      sections:'<span class="service-detail__badge">品牌旗舰店</span><h2>旗舰店视觉与商品企划</h2><p>承袭欧洲品牌视觉体系并结合中国线上消费语境，系统规划店铺视觉陈列、货盘结构与核心礼赠企划。</p><ul><li>线上视觉陈列（VM）与高质感商品详情页体系</li><li>SKU 货盘层级、核心单品与礼赠组合企划</li><li>独家授权合规、防伪溯源与知识产权治理</li></ul><h2>精细化运营与客户关系管理（CRM）</h2><p>坚持稳健的渠道控价与专业礼赠服务，围绕节庆周期与会员生命周期，平衡品牌溢价与商业增长。</p><ul><li>多渠道价格体系维护与季节性营销节奏管控</li><li>CRM 会员生命周期运营与专业顾问式服务</li><li>国内仓配供应链管理与高标准履约体验</li></ul><h2>数据洞察与品牌资产增长</h2><p>打通小红书内容心智与官方旗舰店搜索承接，以真实经营数据反哺选品策略与高价值客群沉淀。</p><ul><li>社媒种草至旗舰店搜索的高效承接与转化</li><li>餐桌场景搭配与客单价（AOV）结构优化</li><li>复购率与品牌高价值客群（CLV）长期增长</li></ul>',
      aside:'<p class="micro-label">在营店铺</p><h3>4 家品牌旗舰店</h3><p>点击上方品牌卡片，直抵官方线上空间。</p><a class="text-link" href="index.html#contact">电商垂询 <svg class="icon"><use href="#icon-arrow"></use></svg></a>',
      cross:'<div><p class="eyebrow">下一个服务</p><h2>渠道拓展</h2><p>高端百货、买手零售与星级酒店（HORECA）渠道管理。</p></div><a class="text-link" href="service-b2b.html"><span>查看渠道拓展</span><svg class="icon"><use href="#icon-arrow"></use></svg></a>'
    });
    var storeLabels = document.querySelectorAll('.tmall-store-card span');
    if (storeLabels[0]) storeLabels[0].textContent = '品牌旗舰店';
    if (storeLabels[1]) storeLabels[1].textContent = '品牌旗舰店';
    if (storeLabels[2]) storeLabels[2].textContent = '品牌旗舰店';
    if (storeLabels[3]) storeLabels[3].textContent = '品牌旗舰店';
  }

  function b2b() {
    servicePage({
      eyebrow:'服务 / 渠道拓展', title:'渠道拓展',
      copy:'联结高端百货、概念买手零售与星级酒店（HORECA），为欧洲品牌构建选择性、可持续的中国线下分销网络。',
      sections:'<span class="service-detail__badge">零售渠道 / HORECA</span><h2>核心商业零售伙伴</h2><p>长期布局高端商业零售领域，与知名百货、概念买手空间及区域零售集团建立稳定伙伴关系，合作版图涵盖胖东来、JD101 上海旗舰店、北京汉光百货、南京德基广场及奔驰三里屯 Club。</p><div class="client-wall"><div class="client-mark client-mark--logo client-mark--jd101"><img src="assets/images/client-jd101.png?v=2" alt="JD101"></div><div class="client-mark client-mark--logo client-mark--thebeast"><img src="assets/images/client-thebeast.png" alt="THE BEAST"></div><div class="client-mark client-mark--logo client-mark--heilind"><img src="assets/images/client-heilind-mark.png" alt="赫联电子 Heilind"></div><div class="client-mark client-mark--logo client-mark--pdl"><img src="assets/images/client-pangdonglai-mark.png" alt="胖东来"></div><div class="client-mark client-mark--logo client-mark--css"><img src="assets/images/client-chowsangsang-mark.png" alt="周生生"></div><div class="client-mark client-mark--logo client-mark--mercedes"><img src="assets/images/client-mercedes-mark.svg" alt="梅赛德斯-奔驰"></div></div><h2>星级酒店与精致餐饮（HORECA）</h2><p>面向星级旅居与精致餐饮空间，服务国际酒店集团、独立餐厅与特色咖啡馆，已携手洲际酒店、华尔道夫酒店等伙伴，将欧洲器物美学融入待客之道。</p><div class="client-wall client-wall--hotel"><div class="client-mark client-mark--logo client-mark--ic"><img src="assets/images/client-ihg-mark.png" alt="洲际酒店集团"></div><div class="client-mark client-mark--logo client-mark--waldorf"><img src="assets/images/client-waldorf-mark.svg" alt="华尔道夫"></div></div><h2>渠道管理与视觉陈列（VM）</h2><p>围绕高端百货、买手零售、企业礼赠与 HORECA 渠道，建立规范的选品企划、视觉陈列与供应链支持体系。</p><ul><li>分渠道商品企划（Merchandising）与品类组合</li><li>门店视觉陈列（VM）规范与道具美学指引</li><li>品牌历史、材质工艺与零售团队专业培训</li><li>国内仓配供应链管理与稳健库存补货</li></ul><h2>核心城市商业布局</h2><p>以成都为运营枢纽、上海为商业拓展前沿，辐射中国核心商业与旅居城市。</p><ul><li>上海 — 商业拓展前沿、国际零售与设计买手枢纽</li><li>北京 — 高端百货与品牌会所网络</li><li>广州 — 华南星级旅居与设计渠道</li><li>杭州 — 华东生活方式与美学空间</li><li>成都 — 品牌运营枢纽与西南核心市场</li></ul>',
      aside:'<span class="service-detail__badge">零售案例 / 在营合作</span><p class="micro-label">代表伙伴</p><h3>胖东来</h3><p>于门店空间落地的欧洲餐桌器物合作。</p><a class="text-link" href="index.html#contact">渠道垂询 <svg class="icon"><use href="#icon-arrow"></use></svg></a>',
      cross:'<div><p class="eyebrow">下一个服务</p><h2>视觉中心</h2><p>内部视觉制片体系、创意指导与品牌视觉资产管理。</p></div><a class="text-link" href="service-shooting.html"><span>查看视觉中心</span><svg class="icon"><use href="#icon-arrow"></use></svg></a>'
    });
    var caseEl = document.querySelector('.b2b-case');
    if (caseEl) {
      caseEl.querySelector('.eyebrow').textContent = '零售案例 / 胖东来';
      caseEl.querySelector('h2').innerHTML = '每一天的<br>一张餐桌';
      var ps = caseEl.querySelectorAll('.b2b-case__copy p');
      if (ps[0]) ps[0].textContent = '胖东来以严谨的选品标准与细腻的门店体验，成为中国颇具影响力的区域零售集团。';
      if (ps[1]) ps[1].textContent = 'TAIYA 为其家居生活空间定制欧洲餐桌器物组合，涵盖品牌结构规划、门店陈列指引与团队工艺培训。';
      if (ps[2]) ps[2].textContent = '葡萄牙炻器、Cutipol 餐具与欧洲装饰器物由此自然融入中国消费者的日常选购场景。';
      var facts = caseEl.querySelectorAll('.b2b-case__facts div');
      if (facts[0]) facts[0].innerHTML = '<span>合作伙伴</span><strong>胖东来</strong>';
      if (facts[1]) facts[1].innerHTML = '<span>合作范围</span><strong>选品 · 陈列 · 培训</strong>';
      if (facts[2]) facts[2].innerHTML = '<span>品类</span><strong>餐具与生活方式</strong>';
    }
  }

  function shooting() {
    servicePage({
      eyebrow:'服务 / 视觉中心', title:'视觉中心',
      copy:'自持内部视觉制片体系，为合作品牌提供创意指导、商业摄影与多渠道视觉资产管理（DAM），守住欧洲原厂的统一审美基准。',
      sections:'<span class="service-detail__badge">自持视觉中心</span><h2>内部视觉制片体系</h2><p>作为面向 TAIYA 合作品牌的专属内部影像机构，确保高频上新与多渠道传播始终保持一致的影调与质感标准。</p><h2>创意指导与商业摄影</h2><p>严格遵循欧洲品牌视觉手册（Brand Book），结合中国当代数字语境，系统出品静物、餐桌造型与季度大片。</p><ul><li>商业静物与陶瓷釉面、金属拉丝等材质细节摄影</li><li>中欧交融的餐桌造型（Tablescape）与食谱视觉</li><li>季度品牌主题大片与工艺短视频制作</li></ul><h2>视觉资产管理（DAM）与标准化输出</h2><p>视觉团队与品牌运营、小红书及旗舰店团队深度协同，从创意企划到色彩校准形成标准化视觉资产沉淀。</p><ul><li>创意简报（Brief）、情绪板与分镜清单规划</li><li>色彩还原校准与欧洲品牌视觉手册合规核验</li><li>适配小红书、旗舰店与公关媒体的多规格资产归档</li></ul><h2>影棚硬件与置景资源</h2><p>专为餐桌器物与生活方式影像打造的内部拍摄空间。</p><ul><li>四季自然采光拍摄区</li><li>实景备餐厨房与食谱创作角</li><li>多材质台面、织物与器皿道具库</li></ul>',
      aside:'<span class="service-detail__badge">内部自持</span><p class="micro-label">概要</p><h3>独立视觉制片</h3><p>专属服务 TAIYA 合作欧洲品牌组合。</p><div class="platform-row"><span class="platform-chip">创意指导</span><span class="platform-chip">商业摄影</span><span class="platform-chip">视觉资产</span></div><a class="text-link" href="index.html#contact">制片垂询 <svg class="icon"><use href="#icon-arrow"></use></svg></a>',
      cross:'<div><p class="eyebrow">下一个服务</p><h2>活动与展会</h2><p>品牌展陈、体验营销与国际设计展会落地。</p></div><a class="text-link" href="service-events.html"><span>查看活动与展会</span><svg class="icon"><use href="#icon-arrow"></use></svg></a>'
    });
  }

  function about() {
    text('.team-hero .eyebrow','关于我们 / 团队');
    set('.team-hero__count','12 人<br>上海 · 成都');
    set('#page-title','两种文化<br>一张共享的餐桌');
    var intro = document.querySelectorAll('.team-hero__intro p');
    if (intro[0]) intro[0].textContent = 'TAIYA home 以成都为运营总部与视觉中心，并在上海布局商业拓展，专注欧洲及国际餐具品牌在中国的独家代理与长期经营。';
    if (intro[1]) intro[1].textContent = '团队汇集品牌、高端零售、数字内容与视觉影像成员，理解欧洲百年工坊的工艺坚持，亦深谙中国当代品质消费语境。';
    text('.team-section .eyebrow','团队');
    set('#team-title','品牌背后的人');
    var headP = document.querySelector('.team-section__head > p');
    if (headP) headP.textContent = '十二位成员常驻上海与成都，联结欧洲品牌与中国市场。';
  }

  function home() {
    set('#contact-title', '汇聚世界器物<br>丰盈一方餐桌<br>深耕长期合作<br>相伴同行');
    text('.home-intro__statement', 'TAIYA home 携手欧洲及国际餐具品牌，引介经典器物并立足中国市场——始于初次亮相，流转于展陈空间与席间，安放于日常餐桌。');
    set('#brands-title', '六个品牌<br>共筑一张温暖餐桌');
    var brandsIntro = document.querySelector('.brands-head p');
    if (brandsIntro) brandsIntro.textContent = '甄选欧洲及国际餐具品牌组合，我们不只关注器物陈列于货架的模样，更在意它们在餐桌上呈现的美好。';
    var heroFoot = document.querySelectorAll('.hero-foot span');
    if (heroFoot[0]) heroFoot[0].textContent = 'TAIYA HOME / 品牌组合 2026';
    if (heroFoot[1]) heroFoot[1].textContent = '成都 · 中国';
    var scopeDesc = ['策划品牌专属线下展、行业展会与餐桌体验活动，完整保留品牌原生基因，面向中国市场做沉浸式展示。', '打造优质美学内容，在社交平台种草餐桌生活方式，积累精准客群，持续放大品牌影响力。', '运营线上品牌旗舰店，规范货品、服务与品牌表达，高效服务零售客户，实现稳定线上销售。', '联动高端百货、家居集合店、精品餐饮空间，搭建优质线下分销网络，塑造立体的实体品牌存在感。', '自建产品摄影与内容视觉团队，统一画面质感，为线上线下所有渠道提供品牌视觉物料。'];
    document.querySelectorAll('.scope-row__desc').forEach(function (el, i) { if (scopeDesc[i]) el.textContent = scopeDesc[i]; });
    var brandDesc = ['Cutipol 于 1920 年成立，起源于葡萄牙幽静的里斯本，是一家专注手工餐具的百年老店。','葡萄牙手工陶瓷，以极简线条，演绎地中海的克制与浪漫。','50 余年意大利手工陶瓷，沉浸式托斯卡纳生活美学。','源自意大利托斯卡纳，以鲜活色彩与手绘工艺，融合传统意式匠心与现代餐桌美学。','始于 1930 年的法国百年密封罐品牌，以匠心封存食物本味与法式生活美学。','土耳其手工搪瓷品牌 KAPKA，用鲜活缤纷的手绘设计，把相聚的喜悦带到餐桌。'];
    document.querySelectorAll('.brand-card__body p').forEach(function (el, i) { if (brandDesc[i]) el.textContent = brandDesc[i]; });
    var aboutPs = document.querySelectorAll('.about-copy > p');
    if (aboutPs[0]) aboutPs[0].textContent = 'TAIYA home 总部设于成都，专注与欧洲及国际餐具品牌建立长期合作。';
    if (aboutPs[1]) aboutPs[1].textContent = '我们融合选品、供应链与品牌叙事，用心读懂每一个品牌的核心工艺，深度理解品牌本源，为品牌在中国搭建合适的生长土壤。';
    set('#about-title','一座联结<br>欧洲与中国的<br>美学桥梁');
    text('.closing-note','成都 · 中国');
  }

  var pages = {'brands.html':brands,'services.html':servicesOverview,'service-events.html':events,'service-social.html':social,'service-ecommerce.html':ecommerce,'service-b2b.html':b2b,'service-shooting.html':shooting,'about.html':about,'index.html':home};
  function run(){ if(pages[page]) pages[page](); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
