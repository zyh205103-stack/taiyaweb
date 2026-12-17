# TAIYAWEB — 交付说明

**版本：** 1.0.0  
**状态：** 可本地运行，未正式上线  
**交接对象：** Antigravity  
**项目根目录：** `TAIYAWEB/`

---

## 1. 技术栈与启动方式

| 项目 | 说明 |
|---|---|
| 类型 | 纯静态站点 |
| 框架 | 无（HTML5 / CSS3 / Vanilla JS） |
| 样式 | 原生 CSS，`assets/css/styles.css` + `pages.css` |
| JS | 原生 JS，无打包器、无 npm 运行时依赖 |
| 字体 | 自托管 Inter 300/400/500（`assets/fonts/`） |
| 语言 | 中文 / 英文 / 法文，前端 localStorage 切换 |
| 依赖 | 无第三方 JS 依赖；无 `.env` 变量 |
| 本地环境 | Python 3.10+（推荐）或任意静态服务器 |

### 启动

```bash
cd TAIYAWEB
python -m http.server 4181 --bind 127.0.0.1
```

打开：`http://127.0.0.1:4181/`

或：

```bash
npm run dev
```

### 打包

无构建步骤。整个 `TAIYAWEB/` 根目录就是可部署产物。

```bash
npm run build
```

部署时把根目录上传到静态服务器 / Netlify / Cloudflare Pages / OSS 即可，入口 `index.html`。

---

## 2. 模块进度清单

### 已完成

- 首页 `index.html`
  - Hero、服务列表、6 个品牌卡片、数据模块、About/Team、Contact、Footer
- About `about.html`
  - 12 人团队卡片、成员弹层
- Brands `brands.html`
  - 6 个品牌展示、品牌 logo、案例式布局
- Services `services.html`
  - 5 个服务入口
- 服务二级页
  - `service-events.html`
  - `service-social.html`
  - `service-ecommerce.html`
  - `service-b2b.html`
  - `service-shooting.html`
- 中 / 英 / 法切换
- 移动端 / 桌面端响应式
- 首页团队墙与 About 人物比例
- 公司信息、团队资料、品牌名称
- Vercel/Netlify 无需构建的静态结构

### 进行中 / 暂停点

| 模块 | 停在哪一步 |
|---|---|
| Contact 表单 | UI 已完成；仍是演示表单，不会真正发送邮件，需接后端/Formspree/Netlify Forms |
| 案例结果 | 胖东来案例只保留合作范围与过程，未公开销售数据；真实结果待同事提供并确认可公开范围 |
| 品牌数量 | 首页 Data 写 `08`，Brands 页实际展示 6 个；当前决策是“展示 6 个、Data 保留 8 个”，需 Antigravity 确认最终口径 |
| 法语 | 已翻译，建议法语母语者做一次品牌语气校对 |
| 图片版权 | 品牌图/团队图/项目图需最终确认公开与授权范围 |

### 未开始

- 正式域名、HTTPS、服务器部署
- 表单后端 / CRM 对接
- 数据统计（百度统计 / GA4）
- CMS 或内容后台
- 单独的 For Brands 页面（当前决策：不做）
- CLW 团队内容合并（当前 TAIYAWEB 只含 TAIYA 12 人）

---

## 3. 图片资产核查表

状态说明：

- **R**：本地真实图片（产品图 / 团队图 / 项目图 / 官方 logo）
- **R***：本地真实图片，但公开使用权 / 品牌授权仍需确认
- **P**：Pexels / 网图临时占位，需 Antigravity 替换
- **M**：空缺待补
- **D**：动态图片位，由 JS 填充

### 3.1 全站公共图片

| 位置 | 代码路径 | 文件 | 容器 |
|---|---|---|---|
| Header logo | 全部页面 `.brand-mark__lockup` | `assets/images/taiya-logo-lockup-white.png` | 品牌区自适应宽度 |
| Footer logo | 全部页面 `.brand-mark--footer` | `assets/images/taiya-logo-lockup-white.png` | 页脚品牌区 |
| OG image | `index.html` / `about.html` meta | `assets/images/about.webp` | 1200×630 分享图 | **P** |

### 3.2 首页

| 模块 | 代码路径 | 文件 | 容器 | 状态 |
|---|---|---|---|---|
| 品牌卡 1 | `index.html #brand-cutipol .brand-card__media` | `brand-home-cutipol.webp` | 4:3 | **R*** |
| 品牌卡 2 | `#brand-costa` | `brand-home-costa.webp` | 4:3 | **R*** |
| 品牌卡 3 | `#brand-lagabbianella` | `brand-home-lagabbianella.webp` | 4:3 | **R*** |
| 品牌卡 4 | `#brand-arcucci` | `brand-home-arcucci.webp` | 4:3 | **R*** |
| 品牌卡 5 | `#brand-leparfait` | `brand-home-leparfait.webp` | 4:3 | **R*** |
| 品牌卡 6 | `#brand-kapka` | `brand-home-kapka.webp` | 4:3 | **R*** |
| 品牌 logo 1–6 | `.brand-card__logo img` | `logo-cutipol.svg` / `logo-costa.svg` / `logo-gabbianella.png` / `logo-arcucci.svg` / `logo-leparfait.png` / `logo-kapka.png` | 52px 高；Costa 51px、Arcucci 22px 单独光学调整 | **R*** |
| 品牌 logo 墙 | `.logo-wall .logo-item img` | 上述 6 个 logo | 38px 高（响应式降至 26px） | **R*** |
| 团队墙（桌面 / 手机） | `.team-wall` 12 张 | `team-yanghong-thumb.webp`、`team-zhangjiaxin-thumb.webp`、`team-zhangting-thumb.webp`、`team-zhuli-thumb.webp`、`team-zhengli-thumb.webp`、`team-daimin-thumb.webp`、`team-zhongdexu-thumb.webp`、`team-sunye-thumb.webp`、`team-huangchengzhong-thumb.webp`、`team-limeixia-thumb.webp`、`team-renshuangyi-thumb.webp`、`team-goujunbo-thumb.webp` | 4:5，4 列 / 手机 3 列 | **R*** |

### 3.3 Services 总览

| 服务 | 文件 | 容器 | 状态 |
|---|---|---|---|
| Events | `services-events-shanghai-final.webp` | 158×118，4:3 | **R*** |
| Social | `services-social-hero.webp` | 158×118，4:3 | **R*** |
| E-Commerce | `logo-cutipol.svg` + `logo-costa.svg` | 158×118，4:3 | **R*** |
| B2B | `services-hotel.webp` | 158×118，4:3 | **P** |
| Shooting | `services-shooting-entry.webp` | 158×118，4:3 | **R*** |

### 3.4 Brands 页面

| 品牌 | 产品图 | 品牌 logo | 容器 | 状态 |
|---|---|---|---|---|
| Cutipol | `brand-page-cutipol.webp` | `logo-cutipol.svg` | square 1:1 | **R*** |
| Costa Nova | `brand-page-costa.webp` | `logo-costa.svg` | portrait 4:5 | **R*** |
| La Gabbianella | `brand-page-lagabbianella.webp` | `logo-gabbianella.png` | portrait 4:5 | **R*** |
| Arcucci | `brand-page-arcucci.webp` | `logo-arcucci.svg` | portrait 4:5 | **R*** |
| Le Parfait | `brand-page-leparfait.webp` | `logo-leparfait.png` | landscape 4:3 | **R*** |
| KAPKA | `brand-page-kapka.webp` | `logo-kapka.png` | portrait 4:5 | **R*** |

品牌面板 logo 容器：`max-height: 88px`（手机 66px）。

### 3.5 服务二级页

| 页面 | 图片 | 容器 | 状态 |
|---|---|---|---|
| Events | `services-events-shanghai-final.webp` | 16:8 hero | **R*** |
| Events | `services-events-hall-final.webp` | gallery 4:3 | **R*** |
| Events | `services-events-fair-final.webp` | gallery 4:3 | **R*** |
| Social | `services-social-post-1.webp` | gallery 4:3 | **R*** |
| Social | `services-social-post-2.webp` | gallery 4:3 | **R*** |
| Social | `services-social-post-3.webp` | gallery 4:3 | **R*** |
| Social | `services-social-post-4.webp` | gallery 4:3 | **R*** |
| E-Commerce | `logo-cutipol.svg` | store card | **R*** |
| E-Commerce | `logo-costa.svg` | store card | **R*** |
| B2B | `services-hotel.webp` | 16:8 hero | **P** |
| B2B | `b2b-pangdonglai-1.webp` | case 4:3 | **R*** |
| B2B | `b2b-pangdonglai-2.webp` | case 4:3 | **R*** |
| Shooting | `services-shooting-room.webp` | 16:8 hero | **R*** |
| Shooting | `services-shooting-table.webp` | gallery 4:3 | **R*** |
| Shooting | `services-shooting-cabinet.webp` | gallery 4:3 | **R*** |
| Shooting | `services-shooting-detail.webp` | gallery 4:3 | **R*** |

### 3.6 About / 团队弹层

| 位置 | 文件 | 容器 | 状态 |
|---|---|---|---|
| 12 人头像 | `team-daimin.webp`、`team-yanghong.webp`、`team-zhangjiaxin.webp`、`team-limeixia.webp`、`team-sunye.webp`、`team-zhongdexu.webp`、`team-zhengli.webp`、`team-zhuli.webp`、`team-zhangting.webp`、`team-goujunbo.webp`、`team-renshuangyi.webp`、`team-huangchengzhong.webp` | 4:5 卡片 | **R*** |
| 弹层头像 | `about.html:233 [data-member-photo]` | 弹层整幅 | **D** |
| 弹层 `src=""` | JS 从成员 `img` 字段填充 | — | **D**，不是缺图 |

### 3.7 临时占位 / 未使用

| 文件 | 使用位置 | 状态 |
|---|---|---|
| `about.webp` | 仅 OG meta | **P** |
| `service-hospitality.webp` | 当前未引用 | **P** |
| `service-marketing.webp` | 当前未引用 | **P** |
| `services-hotel.webp` | Services 总览 + B2B | **P** |

### 3.8 缺失

- 没有静态空图片位。
- `about.html` 弹层 `src=""` 是动态图片位，不是缺图。
- 8 个品牌中的 KNLNDUSTRIE、Zecchin 当前没有页面图片位；Brands 页仍只展示 6 个。

> Antigravity 重点：所有 **P** 状态图替换为真实产品/空间图；所有 **R*** 图确认品牌、员工、项目方、摄影师的公开使用授权。

---

## 4. 遗留问题与下一步

### 当前已知问题

- Contact 表单为 demo，提交不会发送邮件。
- 首页 Data 显示 `08` 品牌，Brands 页展示 6 个，口径未统一。
- `services-hotel.webp`、`about.webp` 等是 Pexels/stock 占位。
- 部分法语文案是翻译稿，建议母语校对。
- 未接正式域名、HTTPS、统计、CMS。
- 公开站不应展示销售数据；案例只写合作范围、过程和公开评价。

### Antigravity 接手后最优先 3 件事

1. **图片资产替换与授权**：替换 4 个 P 状态占位图；确认 6 个品牌产品图/logo、12 人团队照、胖东来项目图、活动图、社媒截图的公开授权。
2. **Contact 表单**：接真实后端或 Netlify Forms/Formspree，配置接收邮箱、成功/失败状态和隐私说明。
3. **统一品牌口径并部署**：确认 Data `08` 与 Brands `6` 的对外解释；随后部署固定 staging，再绑定正式域名与 HTTPS。
