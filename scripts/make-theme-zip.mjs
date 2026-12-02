#!/usr/bin/env node
/**
 * 把 `parked/shopify-headless-theme.zip`（Instant Commerce 原版）加工成
 * **可以直接在 Shopify 后台上传的** `parked/shopify-headless-theme-meowerair.zip`。
 *
 *     npm run theme:zip
 *
 * 原版直接传会被 Shopify 拒掉：文件全在一层 `shopify-headless-theme-master/`
 * 目录里，而且没有 `config/settings_data.json`（= 上传后跳转配置是空的，
 * 还得进主题编辑器手填）。这个脚本做四件事：
 *
 *   1. 把文件提到 zip 根目录，去掉那层包装目录；
 *   2. 删掉 `.vscode/`、`README.md`、`LICENSE`、`package.json`、`.gitignore`；
 *   3. 生成 `config/settings_data.json`：配色/字体/间距等全部写成
 *      `settings_schema.json` 里的默认值（不写会渲染成空值，页面就塌了）；
 *   4. 预填 Storefront 两栏 —— `storefront_hostname = meowerair.com`
 *      和 `custom_redirects`（`/collections/all` 那三条 + `src/data/products.js`
 *      里所有 `shopifyHandle` ≠ id 的商品，自动跟着商品表走）。
 *
 * 这个 zip 只是「主题又丢了」时的复原包。线上已经发布好的那套不需要重传；
 * 传完记得在后台「发布」，然后 `npm run check:redirect` 验一遍。
 *
 * 依赖系统自带的 `zip` / `unzip`（macOS、Linux 都有）。
 */

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC_ZIP = join(ROOT, 'parked', 'shopify-headless-theme.zip');
const OUT_ZIP = join(ROOT, 'parked', 'shopify-headless-theme-meowerair.zip');

/** 域名：不带协议、不带结尾斜杠，否则主题会拼出 `https://https://…`。 */
const HOSTNAME = process.env.STOREFRONT_HOSTNAME || 'meowerair.com';

/** 主题模板里没对应商品、但线下一定有人点到的固定路径。 */
const STATIC_REDIRECTS = [
  ['/collections/all', '/products'],
  ['/collections/frontpage', '/products'],
  ['/pages/about', '/business'],
];

/** 打包时不需要进 zip 的东西（Shopify 只认 assets/config/layout/sections/snippets/templates/locales）。 */
const DROP = new Set(['.vscode', 'README.md', 'LICENSE', 'package.json', '.gitignore', '.github']);

const say = (msg) => console.log(`  ${msg}`);

/** 从 products.js 读 `{ id, shopifyHandle }`：handle 和主站 slug 不一致的要加映射。 */
function readProductRedirects() {
  const src = readFileSync(join(ROOT, 'src', 'data', 'products.js'), 'utf8');
  const starts = [...src.matchAll(/\{\s*id:\s*'([^']+)'/g)];
  const pairs = [];
  for (let i = 0; i < starts.length; i += 1) {
    const match = starts[i];
    const block = src.slice(match.index, starts[i + 1]?.index ?? src.length);
    const handle = block.match(/shopifyHandle:\s*\n?\s*'([^']*)'/);
    const id = match[1];
    if (handle && handle[1] && handle[1] !== id) {
      pairs.push([`/products/${handle[1]}`, `/products/${id}`]);
    }
  }
  return pairs;
}

if (!existsSync(SRC_ZIP)) {
  console.error(`找不到原版主题包：${SRC_ZIP}`);
  process.exit(1);
}

const work = join(tmpdir(), `meower-theme-${process.pid}`);
const extract = join(work, 'raw');
const stage = join(work, 'stage');
rmSync(work, { recursive: true, force: true });
mkdirSync(extract, { recursive: true });
mkdirSync(stage, { recursive: true });

execFileSync('unzip', ['-q', SRC_ZIP, '-d', extract]);
say(`解压原版包 → ${SRC_ZIP}`);

// ── 1) 剥掉那层包装目录 ──────────────────────────────────────
const top = readdirSync(extract).filter((name) => name !== '__MACOSX');
const inner = top.length === 1 && existsSync(join(extract, top[0], 'config')) ? top[0] : null;
const filesRoot = inner ? join(extract, inner) : extract;
if (inner) say(`去掉包装目录 ${inner}/`);

for (const name of readdirSync(filesRoot)) {
  if (DROP.has(name)) {
    say(`删掉 ${name}`);
    continue;
  }
  execFileSync('cp', ['-R', join(filesRoot, name), stage]);
}

// ── 2) settings_data.json：默认值 + 跳转配置 ────────────────
const schemaPath = join(stage, 'config', 'settings_schema.json');
if (!existsSync(schemaPath)) {
  console.error('原版包缺 config/settings_schema.json，没法推导默认值');
  process.exit(1);
}
const schema = JSON.parse(readFileSync(schemaPath, 'utf8'));
const current = {};
for (const group of schema) {
  for (const setting of group.settings ?? []) {
    if (!setting.id || setting.type === 'header' || setting.type === 'paragraph') continue;
    if (setting.default === undefined) continue;
    current[setting.id] = setting.default;
  }
}

const redirects = [...STATIC_REDIRECTS, ...readProductRedirects()];
if (redirects.length > 20) {
  // Shopify 后台那一栏就是个 textarea，行数太多也会让人看不下去，提醒一下。
  console.warn(`  ! custom_redirects 有 ${redirects.length} 行，留意 Shopify 那边是否有行数上限`);
}
current.storefront_hostname = HOSTNAME;
// 主题渲染时会 `newline_to_br | strip_newlines | replace: ' ', ''`，
// 所以这里就是要一行一条、带 ` > ` 空格的原样文本。
current.custom_redirects = redirects.map(([from, to]) => `${from} > ${to}`).join('\n');
current.multipass_login = false;

writeFileSync(
  join(stage, 'config', 'settings_data.json'),
  JSON.stringify({ current, presets: {} }, null, 2) + '\n',
);
say(`写入 settings_data.json：hostname=${HOSTNAME}，custom_redirects ${redirects.length} 条`);

// ── 3) 打包（文件在根目录，-X 去掉额外属性） ────────────────
rmSync(OUT_ZIP, { force: true });
execFileSync('zip', ['-q', '-r', '-X', OUT_ZIP, '.'], { cwd: stage });
rmSync(work, { recursive: true, force: true });

const entries = execFileSync('unzip', ['-l', OUT_ZIP], { encoding: 'utf8' })
  .split('\n')
  .filter((line) => /\s\S+\.(liquid|json|css|js|svg|png|jpg|webp)$/.test(line));
say(`生成 ${OUT_ZIP.replace(ROOT + '/', '')}（${entries.length} 个文件）`);
say(`下一步：Shopify 后台 → 在线商店 → 模板 → 添加模板 → 上传 zip → 发布 → npm run check:redirect`);
