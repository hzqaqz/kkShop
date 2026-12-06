/**
 * Central product data.
 *
 * Kept in one place so the product detail page, related-product cards,
 * breadcrumbs and blog cross-links all stay in sync.
 *
 * Two fields decide where a product is listed:
 *   shopCategoryId — a Shop category id (see `src/data/catalog.js`)
 *   businessGroup  — a Business range id (see `src/data/catalog.js`)
 * Omit either field to keep the product out of that listing.
 *
 * `title` is the product name, and it mirrors the Shopify product title
 * character for character (Shopify Admin → Products). The same string drives
 * the <title>, the H1, the breadcrumb, the buy bar and the related-product
 * cards, so both surfaces name a product the same way — that is what a shopper
 * sees in the SERP, and what the Shopping feed reports. Renaming a product
 * means renaming it in both places.
 *
 * `cardLabel` is the short name used where space is tight (product cards,
 * navigation); it is not an SEO field and does not have to match `title`.
 */
export const products = {
  mw100: {
    id: 'mw100',
    // MW100 暂时不展示：从商品列表/导航/相关推荐中隐藏，但数据保留以便日后恢复。
    hidden: true,
    label: 'MW100',
    cardLabel: 'Meower 100',
    category: 'Air Purifier',
    title: 'MW100 Pet-Friendly Air Purifier',
    cardSubtitle: 'Smart Air Purifier for Pet Homes',
    description:
      'The Meower MW100 pet-friendly air purifier reduces airborne fur, dander, dust and odors with HEPA filtration for calmer, cleaner cat-friendly homes.',
    image: '/images/products/list/mw100.webp',
    // Link-preview image. `image` above is a tall product cut-out, which a
    // 1.91:1 social card would crop through the middle of the product.
    ogImage: '/images/products/mw100/hero-scene.webp',
  },
  mw200: {
    id: 'mw200',
    // MW200 是唯一可在线下单的商品：走 Shopify Storefront 结账。
    purchasable: true,
    shopifyHandle: 'mw200',
    label: 'MW200',
    cardLabel: 'Meower 200',
    category: 'Air Purifier',
    // Shop 分类归属（见 src/data/catalog.js）。
    shopCategoryId: 'air-purifiers',
    // Business 页产品线归属。
    businessGroup: 'air-purifiers',
    title: 'Meower MW200 H13 True HEPA Air Purifier for Pet Dander, Hair & Odor',
    cardSubtitle: '360° Air Intake with H13 HEPA',
    // Own page component, laid out like MD001 (Mw100ProductPage stays for MW100).
    page: 'mw200',
    description:
      'The Meower MW200 air purifier combines 360° air intake, three-stage composite filtration and H13 HEPA media with a 400 m³/h (235 CFM) CADR for rooms of 20–40 m² (215–431 sq ft).',
    image: '/images/products/list/mw200.webp',
    ogImage: '/images/products/mw200/hero-armchair.webp',
    // Transparent cut-out for the navigation mega menu.
    navImage: '/images/products/navigation/mw200-transparent.webp',
  },
  'desktop-air-purifier': {
    id: 'desktop-air-purifier',
    // 桌面 / 个人空间空气净化器。参数来自厂家数据表：114×114×190mm、净重 300g、
    // EPA11 滤网 + VOC 贴棉、风量 51–150 m³/h (30–88 CFM)（三档）、≤37 dB(A)、11–20 m² (118–215 sq ft)、
    // USB-C 5V2A、额定 10W / 峰值 12W。页面上的规格表见
    // DesktopAirPurifierPage.vue 的 `specs`，改一处要三处同步
    // （这里 + productOverview.js + productFaqs.js）。
    // 通过 Shopify Storefront 在线下单（单变体 Default Title，US$39.00）。
    // handle 是 Shopify 自动生成的超长串，和站内路由 id 无关，所以照抄全名。
    purchasable: true,
    shopifyHandle:
      'meower-desktop-epa11-air-purifier-for-the-desk-the-bedside-table-the-study-corner',
    label: 'Desktop Air Purifier',
    cardLabel: 'Desktop Air Purifier',
    category: 'Air Purifier',
    // Shop 分类归属：Air Purifiers（见 src/data/catalog.js）。
    shopCategoryId: 'air-purifiers',
    page: 'desktop-air-purifier',
    // 与 Shopify 后台商品标题逐字一致（Shopify Admin → Products）。
    title:
      'Meower Desktop Air Purifier for the Desk, the Bedside Table & the Study Corner',
    cardSubtitle: 'USB-C · 11–20 m² (118–215 sq ft) · ≤ 37 dB(A)',
    description:
      'A 114 × 114 × 190 mm (4.5 × 4.5 × 7.5 in) desktop air purifier that weighs 300 g (10.6 oz) with its EPA11 filter fitted. 51–150 m³/h (30–88 CFM) airflow covers 11–20 m² (118–215 sq ft) at a single fan setting and ≤ 37 dB(A), and it runs from USB-C at 5 V 2 A on 10 W rated power (12 W peak).',
    // 目录/卡片用白底产品图；导航 mega menu 用按 MW200 同比例裁切好的抠图，
    // 社交卡片保留桌面实景。
    image: '/images/products/desktop-air-purifier/product-white.webp',
    navImage: '/images/products/navigation/desktop-air-purifier-nav.webp',
    ogImage: '/images/products/desktop-air-purifier/og-card.jpg',
    inquiryNote: 'Stock and filter spares — ask us and we will confirm.',
  },

  'woven-sisal-cat-scratcher': {
    id: 'woven-sisal-cat-scratcher',
    // 通过 Shopify Storefront 在线下单（四种画面为四个变体，US$38.00）。
    purchasable: true,
    shopifyHandle: 'framed-cat-scratching-board',
    // Shopify 里的变体值是中文，前台统一显示英文。
    variantLabels: {
      '星月夜': 'Starry Night',
      '向日葵': 'Sunflowers',
      '带珍珠耳环的少女': 'Meow with a Pearl Earring',
      '森林': 'Cypress Field',
    },
    label: 'Woven Cat Scratcher',
    cardLabel: 'Woven Sisal Cat Scratcher',
    category: 'Cat Scratcher',
    // Shop 分类归属：Cat Scratching Posts（见 src/data/catalog.js）。
    shopCategoryId: 'cat-scratchers',
    page: 'woven-sisal-cat-scratcher',
    title: 'Meower Wall-Mounted Sisal Cat Scratcher & Furniture Protector',
    cardSubtitle: 'Woven Sisal, Wall-Hung Art',
    description:
      'A wall-hung cat scratching board with a woven sisal face and a colour-matched woven border, made in four cat-themed artworks — 38 × 30 × 0.5 cm (15.0 × 11.8 × 0.2 in) and 210 g (7.4 oz), mounted on walls, sofas or cabinets with four velcro pads that leave no residue.',
    image: '/images/products/woven-sisal-cat-scratcher/design-starry.webp',
    ogImage: '/images/products/woven-sisal-cat-scratcher/hero.jpg',
    inquiryNote: 'Stock, designs and delivery — ask us and we will confirm.',
  },

  'sisal-cat-scratcher': {
    id: 'sisal-cat-scratcher',
    // 通过 Shopify Storefront 在线下单（单变体，US$40.00）。
    // Shopify 里的 handle 是 sisal-cat-scratcher-lounger，与站内路由解耦，
    // 和 woven-sisal-cat-scratcher ↔ framed-cat-scratching-board 的做法一致。
    purchasable: true,
    shopifyHandle: 'sisal-cat-scratcher-lounger',
    label: 'Sisal Cat Scratcher',
    cardLabel: 'Sisal Scratcher & Lounger',
    category: 'Cat Scratcher',
    // Shop 分类归属：Cat Scratching Posts（见 src/data/catalog.js）。
    shopCategoryId: 'cat-scratchers',
    page: 'sisal-cat-scratcher',
    title: 'Meower Curved Sisal Cat Scratcher & Lounger, 60 × 40 cm',
    cardSubtitle: 'A Scratcher It Can Sleep In',
    description:
      'A sisal rope cat scratcher and lounger — 60 × 40 × 8 cm (23.6 × 15.7 × 3.1 in) and 600 g (21.2 oz), with a raised rim so a cat can stretch, scratch and then curl up on it. The rope wrap does not crumble into flakes the way a cardboard board does.',
    image: '/images/products/sisal-cat-scratcher/card-cutout.webp',
    ogImage: '/images/products/sisal-cat-scratcher/hero.webp',
    inquiryNote: 'Stock, sizes and delivery — ask us and we will confirm.',
  },

  'car-pet-seat': {
    id: 'car-pet-seat',
    // 通过 Shopify Storefront 在线下单（两个颜色变体，US$119.00）。
    purchasable: true,
    shopifyHandle: 'car-seat-pet-bed-travel-carrier',
    // Shopify 里的变体值目前是中文，前台统一显示英文。
    variantLabels: { '卡其色': 'Camel', '灰蓝色': 'Grey-blue' },
    label: 'Car Pet Seat',
    cardLabel: 'Car Seat Travel Bed',
    category: 'Pet Carrier',
    // Shop 分类归属：Pet Carriers & Bags（见 src/data/catalog.js）。
    shopCategoryId: 'pet-carriers',
    page: 'car-pet-seat',
    title: 'Meower Waterproof 2-in-1 Pet Car Seat & Travel Carrier',
    cardSubtitle: 'Seat, Carrier and Flat Bed',
    description:
      'A waterproof faux-leather car seat bed that straps into the car, carries like a bag and unzips into a flat bed — 60 × 50 × 32 cm (23.6 × 19.7 × 12.6 in), for cats and small dogs up to about 10 kg (22 lb).',
    image: '/images/products/car-pet-seat/card-cutout.webp',
    ogImage: '/images/products/car-pet-seat/car-dog.webp',
    inquiryNote: 'Stock, colours and delivery — ask us and we will confirm.',
  },

  'pet-stroller': {
    id: 'pet-stroller',
    // 通过 Shopify Storefront 在线下单（单变体，US$399.00）。
    purchasable: true,
    shopifyHandle: 'travel-pet-stroller',
    label: 'Pet Stroller',
    cardLabel: 'Foldable Pet Stroller',
    category: 'Pet Stroller',
    // Shop 分类归属：Pet Strollers（见 src/data/catalog.js）。
    shopCategoryId: 'pet-strollers',
    page: 'pet-stroller',
    title: 'Meower Foldable Cat & Dog Stroller with Detachable Carrier',
    cardSubtitle: 'Click-Off Carrycot, Folding Frame',
    description:
      'An aluminium pet stroller whose carrycot lifts off the frame in one click — the carrycot rides on the back seat for a long drive while the frame folds into the boot. 82 × 59 × 95–105 cm (32.3 × 23.2 × 37.4–41.3 in) open, 25 kg (55.1 lb) load, six-panel canopy, brake and quick-release ETPU wheels.',
    image: '/images/products/pet-stroller/studio.webp',
    ogImage: '/images/products/pet-stroller/hero-sunset.jpg',
    inquiryNote: 'Stock, colours and delivery — ask us and we will confirm.',
  },

  'triangle-cat-bed': {
    id: 'triangle-cat-bed',
    // 通过 Shopify Storefront 在线下单（单变体，US$89.00）。
    purchasable: true,
    shopifyHandle: '3-in-1-triangle-cat-bed',
    label: 'Triangle Cat Bed',
    cardLabel: '3-in-1 Triangle Cat Bed',
    category: 'Pet Bed',
    // Shop 分类归属：Pet Beds（见 src/data/catalog.js）。
    shopCategoryId: 'pet-beds',
    page: 'triangle-cat-bed',
    title: 'Meower 3-in-1 Triangle Cat Cave Bed & Foldable Indoor Pet Tent',
    cardSubtitle: 'Triangle, Sofa and Sleeping Mat',
    description:
      'A waffle-weave cat bed that works three ways — stood up as a triangle cave, propped open as a sofa or laid flat as a sleeping mat. 58 × 50 × 40 cm (22.8 × 19.7 × 15.7 in), with a sherpa fleece lining over a PP cotton fill that keeps its shape, for cats and small dogs up to about 7.5 kg (16.5 lb).',
    image: '/images/products/triangle-cat-bed/card-cutout.webp',
    ogImage: '/images/products/triangle-cat-bed/hero.webp',
    inquiryNote: 'Stock, sizes and delivery — ask us and we will confirm.',
  },

  'pom-pom-cat-toy': {
    id: 'pom-pom-cat-toy',
    // 通过 Shopify Storefront 在线下单（单变体，US$49.00）。
    purchasable: true,
    shopifyHandle: 'push-button-pom-pom-cat-toy',
    label: 'Pom-Pom Cat Toy',
    cardLabel: 'Retractable Pom-Pom Toy',
    category: 'Pet Toy',
    // Shop 分类归属：Pet Toys（见 src/data/catalog.js）。
    shopCategoryId: 'pet-toys',
    page: 'cat-toy',
    title: 'Meower Interactive Cat Toy with Bell, Retractable Pom-Pom',
    cardSubtitle: 'Launch and Retract the Ball',
    description:
      'A battery-powered cat toy with one button to fire a rabbit-fur pom-pom across the room and another to reel it back in, so play carries on without anyone bending down. Two replaceable pom-poms included; takes 2 AAA batteries, not included.',
    // Product cards use the cut-out (transparent background); the social card
    // keeps the lifestyle artwork.
    image: '/images/products/cat-toy/card-cutout.webp',
    ogImage: '/images/products/cat-toy/lifestyle-wide.webp',
  },
  'loofah-cat-toy': {
    id: 'loofah-cat-toy',
    // 通过 Shopify Storefront 在线下单（单变体 Default Title，US$25.00）。
    // handle 是 Shopify 自动生成的，和站内路由 id 无关，改名容易忘，所以照抄全名。
    purchasable: true,
    shopifyHandle: 'meower-loofah-silvervine-cat-chew-toy-set-bread-cookie-donut',
    label: 'Loofah Cat Toy',
    cardLabel: 'Loofah Bakery Cat Toy Set',
    category: 'Pet Toy',
    // Shop 分类归属：Pet Toys（见 src/data/catalog.js）。
    shopCategoryId: 'pet-toys',
    page: 'loofah-cat-toy',
    title: 'Meower Loofah & Silvervine Cat Chew Toy Set, Bread, Cookie & Donut',
    cardSubtitle: 'Bread, Cookie & Donut Chew Toys',
    description:
      'Three bakery-shaped cat chew toys — a bread loaf, a donut and a star cookie — made from loofah sponge and silvervine, packed in a printed bakery bag. Washable, durable and US$25 a set.',
    image: '/images/products/loofah-cat-toy/hero.webp',
    ogImage: '/images/products/loofah-cat-toy/hero.webp',
    inquiryNote: 'Stock, sizes and delivery — ask us and we will confirm.',
  },
  'plush-squeaky-chew-toys': {
    id: 'plush-squeaky-chew-toys',
    // 通过 Shopify Storefront 在线下单（9 个款式为 9 个 variant，每个 US$20.00）。
    purchasable: true,
    shopifyHandle: 'meower-plush-squeaky-chew-toys-for-puppies-cats-machine-washable',
    label: 'Plush Chew Toys',
    cardLabel: 'Plush Squeaky Chew Toys',
    category: 'Pet Toy',
    // Shop 分类归属：Pet Toys（见 src/data/catalog.js）。
    shopCategoryId: 'pet-toys',
    page: 'plush-chew-toys',
    title: 'Meower Plush Squeaky Chew Toys for Puppies & Cats, Machine Washable',
    cardSubtitle: 'Squeaker Inside, Washable',
    description:
      'Plush squeaky chew toys — two puppies, a donkey, a green onion, a banana, three seahorses and a manta ray — about 21 × 12 cm (8.3 × 4.7 in) and 74 g (2.6 oz) each, with a rope loop or tail and a squeaker sealed inside. Machine washable.',
    image: '/images/products/plush-squeaky-toys/puppy-mint.webp',
    ogImage: '/images/products/plush-squeaky-toys/puppy-mint.webp',
    inquiryNote: 'Designs, stock and delivery — ask us and we will confirm.',
  },
  'christmas-pet-bed': {
    id: 'christmas-pet-bed',
    // 通过 Shopify Storefront 在线下单（三个尺码为三个 variant）。
    purchasable: true,
    shopifyHandle: 'christmas-plaid-cat-dog-bed',
    label: 'Christmas Pet Bed',
    cardLabel: 'Festive Plaid Pet Bed',
    category: 'Pet Bed',
    // Shop 分类归属：Pet Beds（见 src/data/catalog.js）。
    shopCategoryId: 'pet-beds',
    page: 'pet-bed',
    title: 'Meower Christmas Plaid Bolster Cat & Dog Bed, Washable Cushion',
    cardSubtitle: 'Festive Plaid, Plush Comfort',
    description:
      'A festive plaid cat and dog bed with a short plush surface and PP cotton fill, raised bolsters and red pom-pom trim — warm all year, in three sizes from 40 × 30 × 20 cm (15.7 × 11.8 × 7.9 in) to 60 × 50 × 30 cm (23.6 × 19.7 × 11.8 in).',
    // Product cards use the cut-out (transparent background) so the wide bed
    // reads at a similar weight to the tall purifier cut-outs; the category tile
    // and the social card keep their own framings.
    image: '/images/products/christmas-pet-bed/card-cutout.webp',
    ogImage: '/images/products/christmas-pet-bed/hero-sizes.webp',
  },
  'commercial-air-purifier': {
    id: 'commercial-air-purifier',
    label: 'Commercial Air Purifier',
    cardLabel: 'Commercial Air Purifier',
    category: 'Commercial Air Purifier',
    businessGroup: 'air-purifiers',
    page: 'commercial-air-purifier',
    title: 'Commercial Air Purifier MW1000',
    cardSubtitle: 'H13 Filtration for Large Spaces',
    description:
      'The Meower MW1000 commercial air purifier pairs an H13 filter with an 877 m³/h (516 CFM) particle CADR to cover commercial spaces of up to 105 m² (1,130 sq ft).',
    image: '/images/products/mw1000/product-white.webp',
    navImage: '/images/products/mw1000/product-transparent.webp',
    ogImage: '/images/products/mw1000/hero-gym.webp',
  },
  md001: {
    id: 'md001',
    label: 'MD001 Dehumidifier',
    cardLabel: 'MD001',
    category: 'Home Dehumidifier',
    businessGroup: 'dehumidifiers',
    page: 'md001',
    title: 'MD001 Home Dehumidifier',
    cardSubtitle: 'Comfortable Living, Healthier Home',
    description:
      'The Meower MD001 home dehumidifier keeps bedrooms, living rooms, bathrooms and closets comfortably dry for everyday indoor living.',
    image: '/images/products/md001/product-white.webp',
    ogImage: '/images/products/md001/hero-living-room.webp',
    navImage: '/images/products/md001/product-transparent.webp',
  },
  // NOTE: asset folder is `md002` (this product). The existing `md0002` folder
  // holds the unrelated MD0002 ceiling-mounted unit — one character apart.
  md002: {
    id: 'md002',
    label: 'MD002 Dehumidifier',
    cardLabel: 'MD002',
    category: 'Home Dehumidifier',
    businessGroup: 'dehumidifiers',
    page: 'md002',
    title: 'MD002 Home Dehumidifier with Clothes Drying',
    cardSubtitle: 'Dry Laundry, Dry Rooms',
    description:
      'The Meower MD002 home dehumidifier removes up to 20 L/day (42.3 pints/day) at high temperature and includes a clothes-drying function for bathrooms, laundry rooms and bedrooms.',
    image: '/images/products/md002/product-white.webp',
    ogImage: '/images/products/md002/og-card.jpg',
    navImage: '/images/products/md002/product-transparent.webp',
  },
  'commercial-dehumidifier': {
    id: 'commercial-dehumidifier',
    label: 'Commercial Dehumidifier',
    cardLabel: 'Commercial',
    category: 'Commercial Dehumidifier',
    businessGroup: 'dehumidifiers',
    page: 'commercial',
    title: 'Commercial Dehumidifier',
    cardSubtitle: 'Reliable Moisture Management',
    description:
      'Meower commercial dehumidifiers provide reliable moisture management for warehouses, basements, garages and larger professional spaces.',
    image: '/images/products/list/commercial-dehumidifier.webp',
    ogImage: '/images/products/md0001/warehouse-hero.webp',
    navImage: '/images/products/navigation/md0001-transparent.webp',
  },
  'ceiling-mounted-dehumidifier': {
    id: 'ceiling-mounted-dehumidifier',
    label: 'Ceiling-Mounted Dehumidifier',
    cardLabel: 'Ceiling-Mounted',
    category: 'Commercial Dehumidifier',
    businessGroup: 'dehumidifiers',
    page: 'ceiling-mounted',
    title: 'Ceiling-Mounted Dehumidifier',
    cardSubtitle: 'Space-Saving Ceiling Installation',
    description:
      'Meower ceiling-mounted dehumidifiers save floor space while keeping factories, facilities and commercial spaces dry and comfortable.',
    image: '/images/products/md0002/ceiling-mounted-dehumidifier-white.webp',
    ogImage: '/images/products/md0002/ceiling-mounted-factory-scene.webp',
    navImage: '/images/products/navigation/md0002-transparent.webp',
  },
};

/** Display order used by related-product lists (hidden products excluded). */
export const productOrder = [
  'mw100',
  'desktop-air-purifier',
  'mw200',
  'christmas-pet-bed',
  'pom-pom-cat-toy',
  'loofah-cat-toy',
  'plush-squeaky-chew-toys',
  'car-pet-seat',
  'pet-stroller',
  'triangle-cat-bed',
  'woven-sisal-cat-scratcher',
  'sisal-cat-scratcher',
  'commercial-air-purifier',
  'md001',
  'md002',
  'commercial-dehumidifier',
  'ceiling-mounted-dehumidifier',
].filter((id) => !products[id]?.hidden);

export function getProduct(id) {
  return products[id] ?? null;
}

/** Related products = the other products, prioritising shared category. */
export function getRelatedProducts(id, limit = 3) {
  const current = products[id];
  if (!current) {
    return productOrder.slice(0, limit).map((key) => products[key]);
  }

  return productOrder
    .filter((key) => key !== id)
    .map((key) => products[key])
    .sort((a, b) => {
      const aSame = a.category === current.category ? 0 : 1;
      const bSame = b.category === current.category ? 0 : 1;
      return aSame - bSame;
    })
    .slice(0, limit);
}
