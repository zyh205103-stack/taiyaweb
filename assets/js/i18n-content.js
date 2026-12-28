
(function () {
  var _s = localStorage.getItem('taiya-lang');
  var _bl = (navigator.language || '').toLowerCase();
  var _l = (_s === 'zh' || _s === 'fr' || _s === 'en') ? _s : (_bl.indexOf('zh') === 0 ? 'zh' : 'en');
  if (_l !== 'zh' && _l !== 'fr') return;
  var seg = location.pathname.replace(/\/+$/, '').split('/').pop() || 'index.html';
  var page = seg.indexOf('.') === -1 ? seg + '.html' : seg;
  function set(sel, html) { var el = document.querySelector(sel); if (el) el.innerHTML = html; }
  function text(sel, value) { var el = document.querySelector(sel); if (el) el.textContent = value; }

  function brands() {
    text('.page-hero .eyebrow', '品牌组合');
    set('#page-title', '精选欧洲好物<br>陪伴温暖餐桌');
    set('.page-hero__count', '精选品牌<br>成都 · 中国');
    text('.page-hero__copy', '精选来自欧洲等地的餐桌器物，承袭传统工艺与匠人手作，材质各异，却都为好好吃饭而生。');
    set('.page-hero__actions', '<a class="button button--dark" href="index.html#contact"><span>开始沟通</span><svg class="icon"><use href="#icon-arrow"></use></svg></a><a class="text-link" href="services.html"><span>探索更多服务</span><svg class="icon"><use href="#icon-arrow"></use></svg></a>');

    var data = {
      'brand-cutipol': ['01','葡萄牙 · 西餐餐具','Cutipol','1920 年始创于葡萄牙里斯本，百年手工西餐餐具世家。以极简克制的线条与匠人精修手感，陪伴日常三餐与相聚时刻，久用如初。',['百年工艺','手工精修','极简线条'],'品牌垂询'],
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
    set('.page-cross__inner', '<div><p class="eyebrow">致意合作</p><h2>源自欧洲匠心<br>服务中国餐桌</h2><p>欢迎授权分销商与零售伙伴联系洽谈。</p></div><a class="text-link" href="index.html#contact"><span>联系我们</span><svg class="icon"><use href="#icon-arrow"></use></svg></a>');
  }

  function servicesOverview() {
    set('#page-title', '服务范围');
    text('.page-hero__copy', '携手欧洲餐具品牌，认真走好中国的每一步。');
    var jumpLabels = ['活动展会', '社交媒体', '电子商务', '渠道拓展', '视觉中心'];
    document.querySelectorAll('.svc-jump a').forEach(function (a, i) {
      if (jumpLabels[i]) a.innerHTML = '<span>0' + (i + 1) + '</span> ' + jumpLabels[i];
    });
    var blocks = [
      ['#events', '活动展会', '从展位空间设计、器物陈列到现场接待，把欧洲工坊的器物与氛围真实带到线下。借由行业展会、主题活动与品牌私享沙龙，让买手、媒体与客人亲手触摸器物的温度。', [['历年亮相', '进博会 · 法国 Art de Vivre · 设计中国 · 时尚家居展 · Hotelex · 广州礼品展'], ['主要城市', '上海 · 北京 · 广州']]],
      ['#social', '社交媒体', '以小红书为核心，联动微博与抖音，从内容企划、餐桌实拍到直播互动均由内部团队日常打理。用真实的一日三餐记录日常器物，让好器物在日常分享中被看见、被喜欢。', [['主力平台', '小红书 · 微博 · 抖音'], ['日常内容', '器物实拍 · 餐桌搭配 · 达人共创 · 品牌直播'], ['杂志媒体', '时尚 COSMOPOLITAN 等生活美学杂志']]],
      ['#ecommerce', '电子商务', '从店铺资质申请、页面视觉设计到礼赠企划与仓储发货，独立完成旗舰店从 0 到 1 的搭建与长期运营。始终守护品牌原有的视觉质感与稳定的品牌维护，让线上选购同样体面安心。', [['在营店铺', 'Cutipol · Costa Nova · Le Parfait · KAPKA（4 家官方旗舰店）'], ['运营支持', '视觉陈列 · 礼赠企划 · 品牌维护 · 仓储物流']]],
      ['#b2b', '渠道拓展', '长期服务国内百货、概念买手店、企业礼赠与星级酒店餐饮伙伴，提供选品规划、门店陈列指引、团队培训与稳健补货。其中为胖东来家居空间定制的欧洲餐桌器物组合，让经典器物走进更多家庭的日常选购。', [['代表伙伴', '胖东来 · JD101 · 野兽派 · 周生生 · 梅赛德斯-奔驰 · 洲际酒店 · 华尔道夫'], ['渠道支持', '选品规划 · 门店陈列 · 团队培训 · 稳定补货']]],
      ['#shooting', '视觉中心', '成都自建内部视觉拍摄与设计团队，专攻餐厨与家居静物摄影。坚持克制的构图与自然光线，真实还原陶瓷釉面、不锈钢拉丝与玻璃器皿的细节质感，为店铺、画册与社交媒体提供统一而细腻的画面表达。', [['团队配置', '静物摄影 · 餐桌造型 · 电商设计 · 后期精修'], ['应用场景', '品牌旗舰店 · 社交媒体 · 节日企划 · 品牌画册']]]
    ];
    blocks.forEach(function (b) {
      var sec = document.querySelector(b[0]);
      if (!sec) return;
      var t = sec.querySelector('.svc-block__title');
      var n = sec.querySelector('.svc-block__note');
      var f = sec.querySelector('.svc-block__facts');
      if (t) t.textContent = b[1];
      if (n) n.textContent = b[2];
      if (f && b[3]) {
        f.innerHTML = b[3].map(function (row) {
          return '<div><dt>' + row[0] + '</dt><dd>' + row[1] + '</dd></div>';
        }).join('');
      }
    });
    document.querySelectorAll('.tmall-store-card span').forEach(function (el) { el.textContent = '品牌旗舰店'; });
    document.querySelectorAll('.tmall-store-card small').forEach(function (el) { el.innerHTML = '访问店铺 &#8599;'; });
    set('.page-cross__inner', '<div><p class="eyebrow">与泰亚合作</p><h2>携手同行，共赴长远</h2><p>如您有品牌合作、零售选品、活动内容或行业交流需求，欢迎随时与我们联系，携手共进。</p></div><a class="text-link" href="index.html#contact"><span>开始沟通</span><svg class="icon"><use href="#icon-arrow"></use></svg></a>');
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
      eyebrow:'服务 / 活动展会', title:'活动展会',
      copy:'行业展会 / 主题活动 / 私享沙龙',
      sections:'<span class="service-detail__badge">Events &amp; Exhibition</span><h2>品牌展陈与体验</h2><p>策划品牌专属线下展、国际设计展会与餐桌体验活动，完整保留欧洲品牌原生基因，在中国核心商业与艺术空间中建立清晰的线下认知。</p><h2>历年亮相展会</h2><ul><li>进博会 · 上海</li><li>法国领事馆和商务投资署 Art de Vivre · 上海</li><li>设计中国 · 北京</li><li>时尚家居展 · 上海</li><li>Hotelex · 上海</li><li>礼品展 · 广州</li></ul>',
      aside:'<p class="micro-label">概要</p><h3>线下展陈执行</h3><p>行业展会 · 限时空间 · 品牌私宴</p><p class="micro-label" style="margin-top:20px">主要城市</p><p>上海 · 北京 · 广州</p><a class="text-link" href="index.html#contact">活动垂询 <svg class="icon"><use href="#icon-arrow"></use></svg></a>',
      cross:'<div><p class="eyebrow">下一个服务</p><h2>社交媒体</h2><p>媒体运营 / 内容视觉 / 品牌声量</p></div><a class="text-link" href="service-social.html"><span>查看社交媒体</span><svg class="icon"><use href="#icon-arrow"></use></svg></a>'
    });
  }

  function social() {
    servicePage({
      eyebrow:'服务 / 社交媒体', title:'社交媒体',
      copy:'媒体运营 / 内容视觉 / 达人共创',
      sections:'<span class="service-detail__badge">Social Media / RED</span><h2>平台矩阵</h2><p>小红书 / 微博 / 抖音 · 聚焦 Cutipol、Costa Nova 与 KAPKA 的日常餐桌表达。</p>',
      aside:'<p class="micro-label">渠道分布</p><h3>小红书为核心</h3><p>小红书 · 微博 · 抖音</p><div class="platform-row"><span class="platform-chip">小红书 · CUTIPOL</span><span class="platform-chip">小红书 · COSTA NOVA</span><span class="platform-chip">小红书 · KAPKA</span><span class="platform-chip">微博 · CUTIPOL</span><span class="platform-chip">抖音 · CUTIPOL</span></div><a class="text-link" href="index.html#contact">媒体垂询 <svg class="icon"><use href="#icon-arrow"></use></svg></a>',
      cross:'<div><p class="eyebrow">下一个服务</p><h2>电子商务</h2><p>旗舰运营 / 商品陈列 / 品牌维护</p></div><a class="text-link" href="service-ecommerce.html"><span>查看电子商务</span><svg class="icon"><use href="#icon-arrow"></use></svg></a>'
    });
    set('.social-gallery__head', '<p class="eyebrow">小红书精选笔记</p><span class="social-gallery__meta">小红书 / RED</span>');
  }

  function ecommerce() {
    servicePage({
      eyebrow:'服务 / 电子商务', title:'电子商务',
      copy:'旗舰运营 / 商品陈列 / 品牌维护',
      sections:'<span class="service-detail__badge">Brand Flagships</span><h2>官方旗舰空间</h2><p>统一品牌视觉与价格体系，服务中国品质零售客群。</p>',
      aside:'<p class="micro-label">在营店铺</p><h3>4 家品牌旗舰店</h3><p>点击上方品牌卡片，直抵官方线上空间。</p><a class="text-link" href="index.html#contact">电商垂询 <svg class="icon"><use href="#icon-arrow"></use></svg></a>',
      cross:'<div><p class="eyebrow">下一个服务</p><h2>渠道拓展</h2><p>高端百货 / 买手零售 / 星级酒店</p></div><a class="text-link" href="service-b2b.html"><span>查看渠道拓展</span><svg class="icon"><use href="#icon-arrow"></use></svg></a>'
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
      copy:'高端百货 / 买手零售 / 星级酒店 / 精致餐饮',
      sections:'<span class="service-detail__badge">零售与酒店伙伴</span><h2>合作客户</h2><p>覆盖高端百货、概念买手零售、企业礼赠与星级酒店。</p><div class="client-wall client-wall--merged"><div class="client-mark client-mark--logo client-mark--jd101"><img src="assets/images/client-jd101.png?v=2" alt="JD101"></div><div class="client-mark client-mark--logo client-mark--thebeast"><img src="assets/images/client-thebeast.png" alt="THE BEAST"></div><div class="client-mark client-mark--logo client-mark--heilind"><img src="assets/images/client-heilind-mark.png" alt="赫联电子 Heilind"></div><div class="client-mark client-mark--logo client-mark--pdl"><img src="assets/images/client-pangdonglai-mark.png" alt="胖东来"></div><div class="client-mark client-mark--logo client-mark--css"><img src="assets/images/client-chowsangsang-mark.png" alt="周生生"></div><div class="client-mark client-mark--logo client-mark--mercedes"><img src="assets/images/client-mercedes-mark.svg" alt="梅赛德斯-奔驰"></div><div class="client-mark client-mark--logo client-mark--ic"><img src="assets/images/client-ihg-mark.png" alt="洲际酒店集团"></div><div class="client-mark client-mark--logo client-mark--waldorf"><img src="assets/images/client-waldorf-mark.svg" alt="华尔道夫"></div></div><h2>渠道支持</h2><p>商品企划 / 门店视觉陈列 / 品牌培训 / 稳健补货</p><h2>覆盖城市</h2><p>上海 · 商务拓展 / 成都 · 运营与视觉 / 北京 · 广州 · 杭州</p>',
      aside:'<span class="service-detail__badge">零售案例 / 在营合作</span><p class="micro-label">代表伙伴</p><h3>胖东来</h3><p>门店空间欧洲餐桌器物合作。</p><a class="text-link" href="index.html#contact">渠道垂询 <svg class="icon"><use href="#icon-arrow"></use></svg></a>',
      cross:'<div><p class="eyebrow">下一个服务</p><h2>视觉中心</h2><p>商业摄影 / 餐桌美学 / 节日企划 / 视觉体系</p></div><a class="text-link" href="service-shooting.html"><span>查看视觉中心</span><svg class="icon"><use href="#icon-arrow"></use></svg></a>'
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
      copy:'商业摄影 / 餐桌美学 / 节日企划',
      sections:'<span class="service-detail__badge">Visual Studio</span><h2>内部视觉制片</h2><p>产品静物 / 材质细节 / 节日企划 / 全渠道统一交付。</p>',
      aside:'<span class="service-detail__badge">内部自持</span><p class="micro-label">概要</p><h3>独立视觉制片</h3><p>专属服务 TAIYA 合作品牌。</p><div class="platform-row"><span class="platform-chip">商业摄影</span><span class="platform-chip">视觉指导</span><span class="platform-chip">标准交付</span></div><a class="text-link" href="index.html#contact">制片垂询 <svg class="icon"><use href="#icon-arrow"></use></svg></a>',
      cross:'<div><p class="eyebrow">下一个服务</p><h2>活动展会</h2><p>行业展会 / 主题活动 / 私享沙龙</p></div><a class="text-link" href="service-events.html"><span>查看活动展会</span><svg class="icon"><use href="#icon-arrow"></use></svg></a>'
    });
  }

  function about() {
    text('.team-hero .eyebrow','关于我们 / 团队');
    set('.team-hero__count','12 人<br>成都');
    set('#page-title','融汇两种文化<br>共筑一张餐桌');
    var intro = document.querySelectorAll('.team-hero__intro p');
    if (intro[0]) intro[0].textContent = '我们在中国，和一群喜欢器物、也认真过日子的人一起，把欧洲工坊的作品慢慢带给更多家庭。';
    if (intro[1]) intro[1].textContent = '一头连着欧洲工坊，一头连着家里的餐桌。';
    text('.team-section .eyebrow','团队');
    set('#team-title','认真做事，也认真生活');
    var headP = document.querySelector('.team-section__head > p');
    if (headP) headP.style.display = 'none';
  }

  function home() {
    set('#contact-title', '深耕长期合作<br>携手相伴同行');
    text('.home-intro__statement', '成立 15 年来，我们只认真做一件事：把欧洲的好餐具，带进中国家庭的日常。');
    set('#brands-title', '精选欧洲好物<br>陪伴温暖餐桌');
    var brandsIntro = document.querySelector('.brands-head p');
    if (brandsIntro) brandsIntro.textContent = '精选来自欧洲的餐具品牌，让好器物融入一日三餐。';
    var heroFoot = document.querySelectorAll('.hero-foot span');
    if (heroFoot[0]) heroFoot[0].textContent = '';
    if (heroFoot[1]) heroFoot[1].textContent = '中国成都 · 法国兰斯';
    var statSpans = document.querySelectorAll('.stat span');
    if (statSpans[0]) statSpans[0].textContent = '进口品牌';
    if (statSpans[1]) statSpans[1].textContent = '核心服务';
    if (statSpans[2]) statSpans[2].textContent = '核心团队';
    if (statSpans[3]) statSpans[3].textContent = '品牌旗舰';
    var scopeDesc = [
      '行业展会 / 品牌展陈 / 主题活动 / 私享沙龙',
      '媒体运营 / 内容视觉 / 达人共创 / 品牌声量',
      '旗舰运营 / 商品陈列 / 礼赠企划 / 品牌维护',
      '高端百货 / 买手零售 / 星级酒店 / 精致餐饮',
      '商业摄影 / 餐桌美学 / 节日企划 / 视觉体系'
    ];
    document.querySelectorAll('.scope-row__desc').forEach(function (el, i) { if (scopeDesc[i]) el.textContent = scopeDesc[i]; });
    var brandDesc = ['Cutipol 于 1920 年成立，起源于葡萄牙幽静的里斯本，是一家专注手工餐具的百年老店。','葡萄牙手工陶瓷，以极简线条，演绎地中海的克制与浪漫。','50 余年意大利手工陶瓷，沉浸式托斯卡纳生活美学。','源自意大利托斯卡纳，以鲜活色彩与手绘工艺，融合传统意式匠心与现代餐桌美学。','始于 1930 年的法国百年密封罐品牌，以匠心封存食物本味与法式生活美学。','土耳其手工搪瓷品牌 KAPKA，用鲜活缤纷的手绘设计，把相聚的喜悦带到餐桌。'];
    document.querySelectorAll('.brand-card__body p').forEach(function (el, i) { if (brandDesc[i]) el.textContent = brandDesc[i]; });
    var aboutPs = document.querySelectorAll('.about-copy > p');
    if (aboutPs[0]) aboutPs[0].textContent = '往来中国成都与法国兰斯，用心做好选品、供应链与日常运营，陪好器物在中国慢慢扎根。';
    if (aboutPs[1]) aboutPs[1].textContent = '好的器物不喧哗，只是安静陪着每一餐热饭，和桌边相聚的人。';
    set('#about-title','从欧洲连接<br>在中国生根');
    text('.closing-note','中国成都 · 法国兰斯');
    var statPs = document.querySelectorAll('.stat p');
    if (statPs[3]) statPs[3].innerHTML = 'CUTIPOL、COSTA NOVA、<br>LE PARFAIT 与 KAPKA，品牌旗舰店在营。';
  }

  function servicesOverviewFr() {
    set('#page-title', 'Nos Services');
    text('.page-hero__copy', 'Accompagner les maisons européennes d’arts de la table en Chine, avec soin et durée.');
    var jumpLabels = ['Salons & Événements', 'Réseaux Sociaux', 'E-Commerce', 'Distribution B2B', 'Studio Visuel'];
    document.querySelectorAll('.svc-jump a').forEach(function (a, i) {
      if (jumpLabels[i]) a.innerHTML = '<span>0' + (i + 1) + '</span> ' + jumpLabels[i];
    });
    var blocks = [
      ['#events', 'Salons & Événements', 'De la scénographie de stand à la mise en table et l’accueil sur place, nous faisons vivre le savoir-faire européen en personne afin que acheteurs, presse et invités puissent toucher chaque pièce.', [['Salons', 'CIIE · Art de Vivre à la Française · Design China · Interior Lifestyle · Hotelex · Foire de Canton'], ['Villes', 'Shanghai · Pékin · Guangzhou']]],
      ['#social', 'Réseaux Sociaux', 'Portés par Xiaohongshu (RED) ainsi que Weibo et Douyin, nos contenus quotidiens, photographies de table et diffusions en direct sont gérés en interne — pour faire découvrir et aimer les beaux objets au fil du quotidien.', [['Plateformes', 'Xiaohongshu (RED) · Weibo · Douyin'], ['Contenus', 'Photographie nature morte · Art de la table · Collaborations créateurs · Live'], ['Magazines', 'COSMOPOLITAN Chine & presse art de vivre']]],
      ['#ecommerce', 'E-Commerce', 'Création et gestion complète des boutiques officielles — de l’ouverture et du merchandising visuel aux coffrets cadeaux et à la logistique soignée — en préservant l’esthétique et la pérennité de chaque maison.', [['Boutiques', 'Cutipol · Costa Nova · Le Parfait · KAPKA (4 boutiques officielles)'], ['Exploitation', 'Merchandising · Offres cadeaux · Suivi de marque · Logistique']]],
      ['#b2b', 'Distribution B2B', 'Partenariats durables avec les grands magasins, concept-stores, cadeaux d’affaires et hôtels de luxe — incluant notre sélection dédiée d’arts de la table européens pour Pang Dong Lai.', [['Partenaires', 'Pang Dong Lai · JD101 · The Beast · Chow Sang Sang · Mercedes-Benz · InterContinental · Waldorf Astoria'], ['Accompagnement', 'Sélection produits · Implantation boutique · Formation équipes · Réassort']]],
      ['#shooting', 'Studio Visuel', 'Notre studio photo et design intégré à Chengdu est dédié à la nature morte d’arts de la table : compositions sobres et lumière naturelle pour révéler émaux, métal brossé et verre avec justesse.', [['Équipe', 'Photo nature morte · Stylisme de table · Design e-commerce · Retouche'], ['Usages', 'Boutiques officielles · Réseaux sociaux · Campagnes · Catalogues']]]
    ];
    blocks.forEach(function (b) {
      var sec = document.querySelector(b[0]);
      if (!sec) return;
      var t = sec.querySelector('.svc-block__title');
      var n = sec.querySelector('.svc-block__note');
      var f = sec.querySelector('.svc-block__facts');
      if (t) t.textContent = b[1];
      if (n) n.textContent = b[2];
      if (f && b[3]) {
        f.innerHTML = b[3].map(function (row) {
          return '<div><dt>' + row[0] + '</dt><dd>' + row[1] + '</dd></div>';
        }).join('');
      }
    });
    set('.page-cross__inner', '<div><p class="eyebrow">Collaborer avec TAIYA</p><h2>Accompagner les maisons dans la durée</h2><p>Pour tout projet de partenariat, sélection retail, événementiel ou échange professionnel, n’hésitez pas à nous contacter.</p></div><a class="button button--dark" href="index.html#contact"><span>Nous contacter</span><svg class="icon"><use href="#icon-arrow"></use></svg></a>');
  }

  var pages = {'brands.html':brands,'services.html':servicesOverview,'service-events.html':events,'service-social.html':social,'service-ecommerce.html':ecommerce,'service-b2b.html':b2b,'service-shooting.html':shooting,'about.html':about,'index.html':home};
  var pagesFr = {'services.html':servicesOverviewFr};
  function run(){
    var handler = _l === 'fr' ? pagesFr[page] : (pages[page] || (document.getElementById('hero-title') ? home : null));
    if (handler) handler();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
