
(function () {
  var _s = localStorage.getItem('taiya-lang');
  var _bl = (navigator.language || '').toLowerCase();
  var _l = (_s === 'zh' || _s === 'fr' || _s === 'en') ? _s : (_bl.indexOf('zh') === 0 ? 'zh' : 'en');
  if (_l !== 'zh') return;
  var seg = location.pathname.replace(/\/+$/, '').split('/').pop() || 'index.html';
  var page = seg.indexOf('.') === -1 ? seg + '.html' : seg;
  function set(sel, html) { var el = document.querySelector(sel); if (el) el.innerHTML = html; }
  function text(sel, value) { var el = document.querySelector(sel); if (el) el.textContent = value; }

  function brands() {
    text('.page-hero .eyebrow', '品牌组合');
    set('#page-title', '重点合作品牌');
    set('.page-hero__count', '精选品牌<br>成都 · 中国');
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
    set('#page-title', '服务范围');
    var items = document.querySelectorAll('.service-entry');
    var descriptions = [
      '国际展会 / 品牌展厅 / 主题快闪 / 买手私宴',
      '小红书运营 / 内容视觉 / 达人共创 / 品牌声量',
      '品牌旗舰店 / 线上陈列 / 礼赠企划 / 价格维护',
      '高端百货 / 买手集合店 / 星级酒店 / 精致餐饮',
      '商业摄影 / 餐桌造型 / 季度大片 / 视觉规范'
    ];
    items.forEach(function (el, i) { var p = el.querySelector('.service-entry__copy p'); if (p && descriptions[i]) p.textContent = descriptions[i]; });
    text('.page-hero__copy', '欧洲餐具品牌中国全案管理。');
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
      copy:'国际展会 / 主题快闪 / 买手私宴',
      sections:'<span class="service-detail__badge">Events &amp; Exhibition</span><h2>品牌展陈与体验</h2><p>策划品牌专属线下展、国际设计展会与餐桌体验活动，完整保留欧洲品牌原生基因，在中国核心商业与艺术空间中建立清晰的线下认知。</p><h2>历年亮相展会</h2><ul><li>进博会 · 上海</li><li>法国领事馆和商务投资署 Art de Vivre · 上海</li><li>设计中国 · 北京</li><li>时尚家居展 · 上海</li><li>Hotelex · 上海</li><li>礼品展 · 广州</li></ul>',
      aside:'<p class="micro-label">概要</p><h3>线下展陈执行</h3><p>国际展会 · 限时空间 · 品牌私宴</p><p class="micro-label" style="margin-top:20px">主要城市</p><p>上海 · 北京 · 广州</p><a class="text-link" href="index.html#contact">活动垂询 <svg class="icon"><use href="#icon-arrow"></use></svg></a>',
      cross:'<div><p class="eyebrow">下一个服务</p><h2>社交媒体</h2><p>小红书运营 / 内容视觉 / 品牌声量</p></div><a class="text-link" href="service-social.html"><span>查看社交媒体</span><svg class="icon"><use href="#icon-arrow"></use></svg></a>'
    });
  }

  function social() {
    servicePage({
      eyebrow:'服务 / 社交媒体', title:'社交媒体',
      copy:'小红书运营 / 内容视觉 / 达人共创',
      sections:'<span class="service-detail__badge">Social Media / RED</span><h2>平台矩阵</h2><p>小红书 / 微博 / 抖音 · 聚焦 Cutipol、Costa Nova 与 KAPKA 的日常餐桌表达。</p>',
      aside:'<p class="micro-label">渠道分布</p><h3>小红书为核心</h3><p>小红书 · 微博 · 抖音</p><div class="platform-row"><span class="platform-chip">小红书 · CUTIPOL</span><span class="platform-chip">小红书 · COSTA NOVA</span><span class="platform-chip">小红书 · KAPKA</span><span class="platform-chip">微博 · CUTIPOL</span><span class="platform-chip">抖音 · CUTIPOL</span></div><a class="text-link" href="index.html#contact">媒体垂询 <svg class="icon"><use href="#icon-arrow"></use></svg></a>',
      cross:'<div><p class="eyebrow">下一个服务</p><h2>电子商务</h2><p>品牌旗舰店 / 线上陈列 / 价格维护</p></div><a class="text-link" href="service-ecommerce.html"><span>查看电子商务</span><svg class="icon"><use href="#icon-arrow"></use></svg></a>'
    });
    set('.social-gallery__head', '<p class="eyebrow">小红书精选笔记</p><span class="social-gallery__meta">小红书 / RED</span>');
  }

  function ecommerce() {
    servicePage({
      eyebrow:'服务 / 电子商务', title:'电子商务',
      copy:'品牌旗舰店 / 线上陈列 / 价格维护',
      sections:'<span class="service-detail__badge">Brand Flagships</span><h2>官方旗舰空间</h2><p>统一品牌视觉与价格体系，服务中国品质零售客群。</p>',
      aside:'<p class="micro-label">在营店铺</p><h3>4 家品牌旗舰店</h3><p>点击上方品牌卡片，直抵官方线上空间。</p><a class="text-link" href="index.html#contact">电商垂询 <svg class="icon"><use href="#icon-arrow"></use></svg></a>',
      cross:'<div><p class="eyebrow">下一个服务</p><h2>渠道拓展</h2><p>高端百货 / 买手集合店 / 星级酒店</p></div><a class="text-link" href="service-b2b.html"><span>查看渠道拓展</span><svg class="icon"><use href="#icon-arrow"></use></svg></a>'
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
      copy:'联结高端百货、概念买手零售与星级酒店，为欧洲品牌构建选择性、可持续的中国线下分销网络。',
      sections:'<span class="service-detail__badge">零售渠道</span><h2>核心商业零售伙伴</h2><p>长期布局高端商业零售领域，与知名百货、概念买手空间及区域零售集团建立稳定伙伴关系，合作版图涵盖胖东来、JD101 上海旗舰店、北京汉光百货、南京德基广场及奔驰三里屯 Club。</p><div class="client-wall"><div class="client-mark client-mark--logo client-mark--jd101"><img src="assets/images/client-jd101.png?v=2" alt="JD101"></div><div class="client-mark client-mark--logo client-mark--thebeast"><img src="assets/images/client-thebeast.png" alt="THE BEAST"></div><div class="client-mark client-mark--logo client-mark--heilind"><img src="assets/images/client-heilind-mark.png" alt="赫联电子 Heilind"></div><div class="client-mark client-mark--logo client-mark--pdl"><img src="assets/images/client-pangdonglai-mark.png" alt="胖东来"></div><div class="client-mark client-mark--logo client-mark--css"><img src="assets/images/client-chowsangsang-mark.png" alt="周生生"></div><div class="client-mark client-mark--logo client-mark--mercedes"><img src="assets/images/client-mercedes-mark.svg" alt="梅赛德斯-奔驰"></div></div><h2>星级酒店与精致餐饮</h2><p>面向星级旅居与精致餐饮空间，服务国际酒店集团、独立餐厅与特色咖啡馆，已携手洲际酒店、华尔道夫酒店等伙伴，将欧洲器物美学融入待客之道。</p><div class="client-wall client-wall--hotel"><div class="client-mark client-mark--logo client-mark--ic"><img src="assets/images/client-ihg-mark.png" alt="洲际酒店集团"></div><div class="client-mark client-mark--logo client-mark--waldorf"><img src="assets/images/client-waldorf-mark.svg" alt="华尔道夫"></div></div><h2>渠道管理与视觉陈列</h2><p>围绕高端百货、买手零售、企业礼赠与酒店餐饮渠道，建立规范的选品企划、视觉陈列与供应链支持体系。</p><ul><li>分渠道商品企划与品类组合</li><li>门店视觉陈列规范与道具美学指引</li><li>品牌历史、材质工艺与零售团队专业培训</li><li>国内仓配供应链管理与稳健库存补货</li></ul><h2>核心城市布局</h2><p>以成都为运营基地、上海负责商务拓展，服务中国核心城市合作渠道。</p><ul><li>上海 · 商务拓展与渠道合作</li><li>成都 · 品牌运营与视觉中心</li><li>北京 / 广州 / 杭州 · 百货与酒店合作网络</li></ul>',
      aside:'<span class="service-detail__badge">零售案例 / 在营合作</span><p class="micro-label">代表伙伴</p><h3>胖东来</h3><p>门店空间欧洲餐桌器物合作。</p><a class="text-link" href="index.html#contact">渠道垂询 <svg class="icon"><use href="#icon-arrow"></use></svg></a>',
      cross:'<div><p class="eyebrow">下一个服务</p><h2>视觉中心</h2><p>内部商业摄影、视觉指导与标准化输出。</p></div><a class="text-link" href="service-shooting.html"><span>查看视觉中心</span><svg class="icon"><use href="#icon-arrow"></use></svg></a>'
    });
    var caseEl = document.querySelector('.b2b-case');
    if (caseEl) {
      caseEl.querySelector('.eyebrow').textContent = '零售案例 / 胖东来';
      caseEl.querySelector('h2').innerHTML = '餐桌美学<br>实体空间实践';
      var ps = caseEl.querySelectorAll('.b2b-case__copy p');
      if (ps[0]) ps[0].textContent = 'TAIYA 为胖东来家居空间定制欧洲餐桌器物组合，覆盖选品规划、门店陈列指引与团队培训。';
      if (ps[1]) ps[1].textContent = '葡萄牙炻器、Cutipol 餐具与欧洲器物由此进入更多中国家庭的日常选购场景。';
      if (ps[2]) ps[2].style.display = 'none';
      var facts = caseEl.querySelectorAll('.b2b-case__facts div');
      if (facts[0]) facts[0].innerHTML = '<span>合作伙伴</span><strong>胖东来</strong>';
      if (facts[1]) facts[1].innerHTML = '<span>合作范围</span><strong>选品 · 陈列 · 培训</strong>';
      if (facts[2]) facts[2].innerHTML = '<span>品类</span><strong>餐具与生活方式</strong>';
    }
  }

  function shooting() {
    servicePage({
      eyebrow:'服务 / 视觉中心', title:'视觉中心',
      copy:'商业摄影 / 餐桌造型 / 季度大片',
      sections:'<span class="service-detail__badge">Visual Studio</span><h2>内部视觉制片</h2><p>产品静物 / 材质细节 / 季度大片 / 全渠道统一交付。</p>',
      aside:'<span class="service-detail__badge">内部自持</span><p class="micro-label">概要</p><h3>独立视觉制片</h3><p>专属服务 TAIYA 合作品牌。</p><div class="platform-row"><span class="platform-chip">商业摄影</span><span class="platform-chip">视觉指导</span><span class="platform-chip">标准交付</span></div><a class="text-link" href="index.html#contact">制片垂询 <svg class="icon"><use href="#icon-arrow"></use></svg></a>',
      cross:'<div><p class="eyebrow">下一个服务</p><h2>活动与展会</h2><p>国际展会 / 主题快闪 / 买手私宴</p></div><a class="text-link" href="service-events.html"><span>查看活动与展会</span><svg class="icon"><use href="#icon-arrow"></use></svg></a>'
    });
  }

  function about() {
    text('.team-hero .eyebrow','关于我们 / 团队');
    set('.team-hero__count','12 人<br>上海 · 成都');
    set('#page-title','两种文化<br>一张共享的餐桌');
    var intro = document.querySelectorAll('.team-hero__intro p');
    if (intro[0]) intro[0].textContent = '成都运营与视觉中心 · 上海商务拓展，专注欧洲餐具品牌中国长期经营。';
    if (intro[1]) intro[1].textContent = '团队涵盖品牌、零售、内容与视觉，连接欧洲工坊与中国当代餐桌。';
    text('.team-section .eyebrow','团队');
    set('#team-title','品牌背后的人');
    var headP = document.querySelector('.team-section__head > p');
    if (headP) headP.textContent = '常驻上海与成都，服务欧洲及国际餐具品牌。';
  }

  function home() {
    set('#contact-title', '汇聚世界器物<br>丰盈一方餐桌<br>深耕长期合作<br>相伴同行');
    text('.home-intro__statement', 'TAIYA home 专注欧洲及国际餐具品牌在中国的独家代理与长期经营。');
    set('#brands-title', '重点合作品牌<br>共筑一张温暖餐桌');
    var brandsIntro = document.querySelector('.brands-head p');
    if (brandsIntro) brandsIntro.textContent = '精选欧洲及国际餐具品牌，让经典器物走进当代日常餐桌。';
    var heroFoot = document.querySelectorAll('.hero-foot span');
    if (heroFoot[0]) heroFoot[0].textContent = 'TAIYA HOME / 品牌组合 2026';
    if (heroFoot[1]) heroFoot[1].textContent = '成都 · 中国';
    var scopeDesc = [
      '国际展会 / 品牌展厅 / 主题快闪 / 买手私宴',
      '小红书运营 / 内容视觉 / 达人共创 / 品牌声量',
      '品牌旗舰店 / 线上陈列 / 礼赠企划 / 价格维护',
      '高端百货 / 买手集合店 / 星级酒店 / 精致餐饮',
      '商业摄影 / 餐桌造型 / 季度大片 / 视觉规范'
    ];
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
  function run(){
    var handler = pages[page] || (document.getElementById('hero-title') ? home : null);
    if (handler) handler();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
