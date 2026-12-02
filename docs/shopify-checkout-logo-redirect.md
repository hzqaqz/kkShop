# 结账页点 Logo 返回 meowerair.com（而不是 Shopify 页面）

## 零、当前状态：跳转是好的（2026-12-03 复核，先看这一节）

**结论：线上现在就是跳的，不用再改。** 2026-12-03 用真浏览器（headless Chromium，
不是 curl）实测：

| 打开 | 落到 |
|---|---|
| `https://meowerair.myshopify.com/` | `https://meowerair.com/` |
| `…myshopify.com/products/framed-cat-scratching-board` | `https://meowerair.com/products/woven-sisal-cat-scratcher` |
| `…myshopify.com/collections/all` | `https://meowerair.com/products` |
| `…myshopify.com/pages/about` | `https://meowerair.com/business` |

线上发布的就是**方案 B 那套跳转主题**（theme id `189952196834`，不再是 Dwell），
根路径 HTML 里带着 `storefrontHostname = "meowerair.com"` 和 13 条 `custom_redirects`，
`src/data/products.js` 里 10 个 handle≠slug 的商品映射一条不缺，落地页都 200。

### 但它看起来「还是没跳」的四种情况

| 你看到的现象 | 真实原因 |
|---|---|
| 地址栏打 `meower.myshopify.com`，一片空白 / 404 | **这个店不存在**。真正的店铺域名是 `meowerair.myshopify.com`（少一个 `air`） |
| **自己的浏览器**打开还是 Dwell 商城，无痕窗口却正常跳 | **后台预览态**：这个浏览器登录着 Shopify 后台，地址栏带着 `?preview_theme_id=…`（自动补全 / 书签 / 恢复的标签页都会带上）。主题代码第一行 `if (!window.Shopify.designMode)` 就是为这种情况跳过的——不然后台编辑主题时预览会被弹走。**真实客户不会有这个登录态，看到的就是正常跳转**（2026-12-03 实测确认） |
| 昨天还跳，今天不跳 | 换了主题编辑器里的预览、或者主题被换回 Dwell。`npm run check:redirect` 退出码 0 就没事 |
| 打开 `…myshopify.com/cart/c/…`、`/checkouts/…`、`/orders/…` 没跳 | **本来就不该跳**。结账相关的路径故意不拦，否则付不了款 |

> 判断「是配置坏了」还是「你自己看到的假象」，最省事的办法就一句：**开无痕窗口**打开
> `https://meowerair.myshopify.com/?cb=1`。无痕跳、普通窗口不跳 = 预览态，不是 bug。
> 想两台都干净：管理员浏览器和客户视角浏览器分开（或用 Chrome 的「个人资料」分离）。

> ⚠️ 2026-12-03 之前 `npm run check:redirect` 会误报红：脚本原来带浏览器 UA 去 curl，
> Shopify 的风控对这种请求一律回 `403`，脚本把 403 当成「跳转主题没装」，
> 于是线上明明是好的，自检却显示不通过。**现在已修**（换非浏览器 UA，遇到 403 直接报
> 「被挡在门外」并以退出码 2 结束，不再误判成配置问题）。

### 主题又丢了怎么复原

复原包不再手工维护，用脚本从原版重新生成（配置内容与线上当前这套逐字节一致）：

```bash
npm run theme:zip          # → parked/shopify-headless-theme-meowerair.zip
```

1. Shopify 后台 → **在线商店 → 模板 → 添加模板 → 上传 zip 文件** → 选它；
2. 新主题卡片 → **⋯ → 发布**；
3. 终端跑 `npm run check:redirect`，**退出码 0** 才算好。

这个包相对 `parked/shopify-headless-theme.zip`（原始下载版）改了四处：

- 文件直接放在 zip 根目录，不再套一层 `shopify-headless-theme-master/`；
- 加了 `config/settings_data.json`，**预填** `storefront_hostname = meowerair.com` 与
  下面那 13 条 `custom_redirects` —— 上传+发布即可，不用再进主题编辑器手填；
- 删掉 `.vscode/`、`README.md`、`LICENSE`、`package.json`；
- 配色/字体/间距等设置全部写成 `settings_schema.json` 里的默认值，避免渲染时取到空值。

`custom_redirects` 是脚本从 `src/data/products.js` 现算的，**以后加商品只要跑一次
`npm run theme:zip` 再上传**，不会出现「新商品跳过去 404」。

> 万一上传报「无效的主题文件」：改用 `parked/shopify-headless-theme.zip` 上传，
> 再进 **主题编辑器 → 主题设置 → Storefront** 手填下面两段（内容完全一样）。

### Hostname

```text
meowerair.com
```

不带 `https://`，不带结尾斜杠。

### Custom redirects（13 行，原样粘贴）

```text
/collections/all > /products
/collections/frontpage > /products
/pages/about > /business
/products/meower-desktop-epa11-air-purifier-for-the-desk-the-bedside-table-the-study-corner > /products/desktop-air-purifier
/products/framed-cat-scratching-board > /products/woven-sisal-cat-scratcher
/products/sisal-cat-scratcher-lounger > /products/sisal-cat-scratcher
/products/car-seat-pet-bed-travel-carrier > /products/car-pet-seat
/products/travel-pet-stroller > /products/pet-stroller
/products/3-in-1-triangle-cat-bed > /products/triangle-cat-bed
/products/push-button-pom-pom-cat-toy > /products/pom-pom-cat-toy
/products/meower-loofah-silvervine-cat-chew-toy-set-bread-cookie-donut > /products/loofah-cat-toy
/products/meower-plush-squeaky-chew-toys-for-puppies-cats-machine-washable > /products/plush-squeaky-chew-toys
/products/christmas-plaid-cat-dog-bed > /products/christmas-pet-bed
```

为什么需要这些映射：跳转主题默认按**同路径**换域名，而 Shopify 的 handle 与主站 slug
大多对不上，直接换会 404 —— 比如 `/products/framed-cat-scratching-board` 在主站叫
`/products/woven-sisal-cat-scratcher`。映射表跟着 `src/data/products.js` 的
`shopifyHandle` 走，**新增/改名商品时要同步改这里**（`npm run check:redirect` 会报出漏掉的）。

### 验收清单

`npm run check:redirect` 自动覆盖前 4 条：

- [ ] `https://meowerair.myshopify.com/` 源码里出现 `storefrontHostname = "meowerair.com"`
- [ ] 无痕窗口打开 `https://meowerair.myshopify.com/` → 落到 `https://meowerair.com/`
- [ ] `…myshopify.com/products/framed-cat-scratching-board` → 落到主站猫抓板页
- [ ] `…myshopify.com/checkouts/…` 不被拦，结账照常
- [ ] 真下一单：付款完成页点 Logo /「Continue shopping」→ 回主站
- [ ] 订单邮件里的店铺链接 → 回主站

### 这步对 GA4 有没有影响：没有

GA4 归因靠的是结账链接上的 `?gacid=<client_id>`（见 `src/composables/useGoogleAnalytics.js`）
+ Shopify 侧自定义像素读这个参数，跟「结账挂在哪个域名」无关。跳转主题只接管**主题模板**
（`/`、`/products/…`），`/cart/c/*`、`/checkouts/*`、`/orders/*` 都不经过它，
`gacid` 也不会被丢。**不要**在任何地方给 `myshopify.com` 或结账路径加服务端 302。

### 回滚

在线商店 → 模板 → 点 Dwell 那张卡片 → **⋯ → 发布**。跳转主题会留在模板库里，
下次直接发布就能恢复，不用重新上传。

## 一、为什么现在会跳去 Shopify

Shopify 结账页（`meowerair.myshopify.com/checkouts/...`）顶部的 Logo 是一个**写死的链接**，
指向 **`shop.url` = 店铺主域名的根路径 `/`**。后台没有任何开关可以改这个地址：

- `在线商店 → 偏好设置` 里只有 Logo 图片、没有链接；
- `设置 → 结账 → 自定义 → 品牌` 只能换 Logo 图 / 字号 / 对齐；
- Checkout Branding 的 API（`CheckoutBrandingHeader`）字段只有
  `alignment / banner / cartLink / colorScheme / divided / logo / padding / position`
  ——**没有 URL 字段**（而且品牌 API 本身就要 Plus / 开发店）；
- 老的自定义入口 `checkout.liquid` 已于 2025 年 8 月彻底停用。

所以"改 Logo 链接"这条路不存在，**正确做法是让 Shopify 的根路径自己跳回 meowerair.com**。

当前实测（2026-11-06，2026-11-25 / 2026-12-03 复核）：

| 请求 | 结果 |
|---|---|
| Storefront API 建购物车 → `checkoutUrl` | `https://meowerair.myshopify.com/cart/c/...`（未变） |
| `https://meowerair.myshopify.com/` | 2026-11-06：`302 → /password`（密码保护开着）；2026-11-25：`200` + Dwell 主题、无跳转；**2026-12-03：`200` + 跳转主题，浏览器里已跳回主站**（见「零」节） |

也就是说：结账页点左上角 Meower 会先落到 `meowerair.myshopify.com/`，
再由跳转主题（JS）送回 `meowerair.com` —— 所以**主题一旦被换掉，这条路就断了**。

## 二、方案 A：主题首页跳转（推荐，10 分钟，不需要 Plus）

### 1. 关掉在线商店的密码保护

`Shopify 后台 → 在线商店 → 偏好设置 → 密码保护` 取消勾选、保存。

> 开着密码保护时，根路径根本不渲染主题，只会显示 password 页，跳转代码不会执行。
> 如果一定要保留密码保护，就改走第 4 步的备选。

### 2. 在主题里加跳转

`在线商店 → 模板 → 当前模板 → ⋯ → 编辑代码 → layout/theme.liquid`，
把下面这段放进 `<head>` 里的最前面（`{{ content_for_header }}` 之前）：

```liquid
{%- if template.name == 'index' -%}
  {%- comment -%}
    结账页顶部 Logo、结账完成后的 “Continue shopping”、邮件里的店铺链接，
    都会落到 Shopify 店铺根路径。这里把首页送回 Meower 主站。
    只拦首页模板，/checkouts、/orders、/account 保持正常。
  {%- endcomment -%}
  <meta name="robots" content="noindex">
  <meta http-equiv="refresh" content="0; url=https://meowerair.com/">
  <script>location.replace('https://meowerair.com/');</script>
{%- endif -%}
```

- 想落到别的页面（比如 `/products`），把两处 `https://meowerair.com/` 换掉即可。
- `template.name == 'index'` 比 `request.path == '/'` 稳：以后加多语言（`/en-nz`）也不会漏。
- `noindex` 是为了避免 `meowerair.myshopify.com` 被抓进搜索结果、和主站重复内容。

#### 界面里到底在哪点（含英文后台对照）

1. 用**电脑浏览器**打开后台：<https://admin.shopify.com/store/meowerair>
   （手机 App 里没有代码编辑器。）
2. 左侧边栏「**在线商店** / Online Store」→ 顶部标签「**模板** / Themes」。
   找不到就在地址栏直接开：<https://admin.shopify.com/store/meowerair/themes>
3. 「**当前模板 / Current theme**」那张卡片，右上角有「**⋯**」→ 菜单里选「**编辑代码 / Edit code**」。
4. 代码编辑器左边是文件树：展开「**Layout**」文件夹 → 点 **`theme.liquid`**。
5. 右边代码区最上面长这样，光标放到 `<head>` 的**下一行**：

   ```liquid
   <!doctype html>
   <html class="no-js" lang="{{ request.locale.iso_code }}">
     <head>
       <meta charset="utf-8">      ← 光标放这行的上面（即 <head> 后新起一行）
   ```

   粘贴上面那段 `{%- if template.name == 'index' -%}` 代码，结果应类似：

   ```liquid
     <head>
       {%- if template.name == 'index' -%}
         <meta name="robots" content="noindex">
         <meta http-equiv="refresh" content="0; url=https://meowerair.com/">
         <script>location.replace('https://meowerair.com/');</script>
       {%- endif -%}
       <meta charset="utf-8">
   ```

   ⚠️ 别粘到 `{% style %}`、`{% schema %}` 里，也别覆盖原来的 `<meta charset>` 等标签。
6. 右上角「**保存 / Save**」（显示 Saved 即生效，线上主题即时生效）。
7. 开**无痕窗口**验证（普通窗口有缓存，容易误判）。

### 3. 验证

1. 无痕窗口打开 `https://meowerair.myshopify.com/` → 应立刻跳到 `https://meowerair.com/`；
2. 主站加购 → 结账 → 点左上角 Logo → 应回到 `meowerair.com`；
3. 下单走完整流程，确认 thank-you 页的「Continue shopping」也回到主站；
4. `https://meowerair.myshopify.com/orders/<token>` 这类订单状态页**不受影响**（没被拦）。

### 4. 备选：必须保留密码保护

把同一段（去掉 `template.name` 判断）加到 `layout/password.liquid` 的 `<head>` 里：

```liquid
<script>location.replace('https://meowerair.com/');</script>
```

这样即使客户先被 302 到 `/password`，也会立刻被送回主站。

## 三、方案 B：直接用现成的 headless 跳转主题（更彻底，完全不用写代码）

如果希望**所有**主题页面（首页、商品页、集合页、`/account`）都回主站，只留
`/checkouts`、`/orders` 在 Shopify 上：

1. 拿到主题 zip：已经下载好放在仓库里 —— `parked/shopify-headless-theme.zip`
   （来源 <https://github.com/instantcommerce/shopify-headless-theme>，`master` 分支）；
   **日常请用「零」节那个预配好的 `parked/shopify-headless-theme-meowerair.zip`**，
   这个原始包只在预配包上传失败时当退路；
2. `在线商店 → 模板` → 页面右上「**添加模板 / Add theme**」→「**上传 zip 文件 / Upload zip file**」→ 选这个 zip；
3. 上传完成后，在新主题卡片上点「**自定义 / Customize**」→ 左侧「**主题设置 / Theme settings**」→
   「**Storefront**」→ `storefront_hostname` 填 `meowerair.com` → 保存；
4. 回到模板页，这张卡片「**⋯**」→「**发布 / Publish**」。

它做的正是：把 `meowerair.myshopify.com/<路径>` 换成 `meowerair.com/<路径>`，
`/checkouts`、`/orders`、`/account/login` 保持不跳（登录页会变成一个"回主站"的提示页）。

代价：默认主题被这个"只负责跳转"的主题替换掉（原主题还在库里，随时能换回）；
同样需要先关掉密码保护，否则根路径只会显示 password 页。

## 四、不要走的弯路

| 想法 | 为什么不行 |
|---|---|
| 把 `meowerair.com` 设成 Shopify 主域名 | 不行，`meowerair.com` 的 DNS 在 Cloudflare Pages（主站），Shopify 要求域名解析到 Shopify |
| 装个 App 改结账页 Logo 链接 | 不行，结账页是沙盒，非 Plus 不能注入脚本；Plus 也没有"改 Logo 链接"的扩展点 |
| 在品牌设置里把 Logo 去掉 | 只能换图/调大小，去不掉链接；客户仍会点走 |
| 用 `URL Redirects` 重定向 `/` | Shopify 的 URL 重定向不允许重定向根路径 `/` |

## 五、以后可选的进阶（让 checkout 也挂在自己的域名上）

现在结账跑在 `meowerair.myshopify.com`，信任感和品牌都一般。可以：

1. `设置 → 域名` 添加 `shop.meowerair.com`（CNAME → `shops.myshopify.com`），设为 Shopify 店铺主域名；
2. 结账就变成 `shop.meowerair.com/checkouts/...`；
3. Logo 仍会跳到 `shop.meowerair.com/`，用方案 A 同样能跳回主站
   （或在 Cloudflare 加一条 Redirect Rule：`host = shop.meowerair.com` 且 `path = /` → 302 到 `https://meowerair.com/`）。

> 注意：把 Shopify 域名挂到 Cloudflare 代理（橙色云）可能影响结账与 A/B 测试，
> 开代理前先测一遍完整下单流程。

## 六、常见卡点（编辑代码这一步）

| 现象 | 原因 / 解法 |
|---|---|
| 卡片上没有「⋯」或「编辑代码」是灰的 | 需要**店主**账号；员工账号要在 `设置 → 用户和权限 → 该员工 → 在线商店/主题` 勾上权限 |
| 点了「编辑代码」白屏 / 一直转圈 | 换 Chrome、关广告拦截插件、换个网络；或先把模板「复制」一份再试 |
| 左侧文件树里找不到 `layout` | 主题太精简；直接看有没有 `layout/theme.liquid`，没有就用方案 B 上传整包主题 |
| 保存了但点 Logo 还是回 Shopify | ① **密码保护还开着**（最常见，根路径只渲染 password 页）② 访问的是 `/password` 而不是 `/` ③ 普通窗口有缓存，用无痕 ④ 改的是草稿主题，没改已发布那套 |
| 怕改坏 | 先在模板卡片上「⋯ → 复制 / Duplicate」备份一份，原主题留在库里随时能换回 |
| 想撤销 | 编辑器里 `Ctrl/Cmd + Z` 后保存，或把粘贴的那几行删掉保存即可 |

## 七、验收清单

- [ ] `https://meowerair.myshopify.com/` 秒跳 `https://meowerair.com/`
- [ ] 结账页点 Logo → 回主站
- [ ] 下单完成页「Continue shopping」→ 回主站
- [ ] 订单状态页 `/orders/...` 仍可正常打开
- [ ] `curl -sI https://meowerair.myshopify.com/` 不再 302 到 `/password`
