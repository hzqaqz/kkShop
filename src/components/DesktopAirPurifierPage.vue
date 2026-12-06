<script setup>
import { computed, ref } from 'vue';
import {
  ChevronDown,
  Feather,
  House,
  Layers,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Truck,
  Usb,
  Volume2,
  Wind,
  Zap,
} from 'lucide-vue-next';
import ProductHeroBuyBox from './ProductHeroBuyBox.vue';
import ProductPriceTag from './ProductPriceTag.vue';
import { getProduct } from '../data/products';
import { getProductOverview } from '../data/productOverview';
import { getProductFaqs } from '../data/productFaqs';
import { contactEmailHref, fulfilment } from '../data/siteInfo';
import { useCart } from '../composables/useCart';
import { isShopifyConfigured } from '../composables/useShopify';
import { useShopifyProduct } from '../composables/useShopifyPrices';
import { useVariantSelection } from '../composables/useVariantSelection';

/**
 * Desktop air purifier — laid out exactly like Mw200AirPurifierPage.vue (split
 * hero with the warm wash, benefits band, "Key Features" icon grid, overview
 * with spec chips and filter stages, then a three-card strip) so the two
 * air-purifier pages read as one family: same palette (#334c51 ink, #75949a
 * accent, #fef5ed warm), same type scale, same section rhythm.
 *
 * Every figure repeats the manufacturer data sheet: 114 × 114 × 190 mm (4.5 × 4.5 × 7.5 in) body,
 * 119 × 119 × 199 mm (4.7 × 4.7 × 7.8 in) packing, 300 g (10.6 oz) net (pack 490 g / 17.3 oz), EPA11 filter with a VOC
 * pad, 51–150 m³/h (30–88 CFM) airflow at a single fan setting, ≤ 37 dB(A), 11–20 m² (118–215 sq ft),
 * USB-C 5 V 2 A / 50 Hz, 10 W rated with a 12 W peak. Keep `products.js`,
 * `productOverview.js` and `productFaqs.js` in sync with any change here.
 */
const shopifyHandle = getProduct('desktop-air-purifier')?.shopifyHandle ?? '';

/* Same inline "Add to cart" as the other purchasable single-variant pages
   (TriangleCatBedPage.vue): the hero button adds the default variant and keeps
   the fixed buy bar's selection in sync. */
const shopifyReady = isShopifyConfigured() && Boolean(shopifyHandle);
const { product: shopifyProduct } = useShopifyProduct(shopifyHandle);
const variant = computed(() => shopifyProduct.value?.variants?.nodes?.[0] ?? null);

const { addToCart, isAdding } = useCart();
const { setVariant } = useVariantSelection();
const adding = computed(() => isAdding(variant.value?.id));
const quantity = ref(1);

function addToCartFromPage() {
  const entry = variant.value;
  if (!entry?.id || !entry.availableForSale || adding.value) {
    return;
  }
  setVariant(shopifyHandle, entry.id);
  addToCart(entry.id, quantity.value);
  quantity.value = 1;
}

/* Shopify-style buy box: image gallery plus collapsible specs & FAQs. */
const overview = getProductOverview('desktop-air-purifier');
const overviewSpecs = overview?.specs ?? [];
const faqs = getProductFaqs('desktop-air-purifier');

const gallery = [
  {
    src: '/images/products/desktop-air-purifier/scene-office.webp',
    alt: 'Desktop air purifier on an office desk beside an open laptop, a mug and a plant',
  },
  {
    src: '/images/products/desktop-air-purifier/scene-bedside.webp',
    alt: 'Desktop air purifier on a bedside table beside a lamp, with the bed pillows behind it',
  },
  {
    src: '/images/products/desktop-air-purifier/scene-study.webp',
    alt: 'Desktop air purifier on a sunlit study desk with a laptop, books and a mug',
  },
  {
    src: '/images/products/desktop-air-purifier/scene-dining.webp',
    alt: 'Desktop air purifier on a wooden dining table with flowers, a striped mug and cane chairs',
  },
];
const activeImage = ref(gallery[0]);

function selectImage(image) {
  activeImage.value = image;
}

const benefits = [
  {
    title: 'Cleaner air, where you sit.',
    text: '51–150 m³/h (30–88 CFM) of airflow rated for 11–20 m² (118–215 sq ft), aimed at the desk or the bedside table rather than the whole floor.',
    icon: Wind,
  },
  {
    title: 'Quiet enough to leave on.',
    text: 'At ≤ 37 dB(A) it can stay beside you through a working day, an evening of reading or a night’s sleep — there is no speed to fiddle with.',
    icon: Volume2,
  },
  {
    title: 'Pick it up and take it.',
    text: 'At 300 g (10.6 oz) it lifts off the desk in one hand, and USB-C at 5 V 2 A (10 W, 12 W peak) runs it from a laptop, a charger or a power bank — no socket required.',
    icon: Usb,
  },
];

const features = [
  { label: '11–20 m² (118–215 sq ft) Coverage', icon: House },
  { label: '51–150 m³/h (30–88 CFM) Airflow', icon: Wind },
  { label: 'Lift-Off Top', icon: RotateCcw },
  { label: '≤ 37 dB(A)', icon: Volume2 },
  { label: '10 W Rated Power', icon: Zap },
  { label: 'USB-C Input', icon: Usb },
  { label: 'EPA11 Filter', icon: ShieldCheck },
  { label: 'VOC Pad', icon: Layers },
  { label: '360° Air Intake', icon: RefreshCw },
  { label: '300 g (10.6 oz) Portable', icon: Feather },
];

const filterStages = [
  { label: 'EPA11 filter', icon: ShieldCheck },
  { label: 'VOC pad', icon: Layers },
  { label: '360° intake', icon: RefreshCw },
];

const specs = [
  ['Airflow', '51–150 m³/h\n30–88 CFM'],
  ['Recommended room', '11–20 m²\n118–215 sq ft'],
  ['Noise level', '≤ 37 dB(A)'],
  ['Rated power', '10 W'],
];

/**
 * Jump to the long-form "Key specifications" table in the SEO block below.
 * Native fragment scrolling ignores that block's `scroll-margin-top`, which
 * would tuck the heading under the fixed header, so scroll it manually.
 */
function scrollToSpecs(event) {
  const target = document.getElementById('product-specs');
  if (!target) {
    return;
  }
  event.preventDefault();
  const reducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
}

const upClose = [
  {
    label: 'Ring outlet',
    image: '/images/products/desktop-air-purifier/top-rings.webp',
    alt: 'Top-down view of the concentric ring outlet on the desktop air purifier',
  },
  {
    label: 'USB-C port',
    image: '/images/products/desktop-air-purifier/front-usb-c.webp',
    alt: 'USB-C port set into the upper band of the desktop air purifier',
  },
  {
    label: 'Lift-off top',
    image: '/images/products/desktop-air-purifier/two-piece.webp',
    alt: 'The desktop air purifier with its top section lifted off beside the perforated body',
  },
];

/** The four places the unit is shown working, in page order. */
const scenes = [
  {
    label: 'The bedside table',
    image: '/images/products/desktop-air-purifier/scene-bedside.webp',
    alt: 'Desktop air purifier on a bedside table beside a lamp, with the bed pillows behind it',
  },
  {
    label: 'The office desk',
    image: '/images/products/desktop-air-purifier/scene-office.webp',
    alt: 'Desktop air purifier on an office desk beside an open laptop, a mug and a plant',
  },
  {
    label: 'The study corner',
    image: '/images/products/desktop-air-purifier/scene-study.webp',
    alt: 'Desktop air purifier on a sunlit study desk with a laptop, books and a mug',
  },
  {
    label: 'The dining table',
    image: '/images/products/desktop-air-purifier/scene-dining.webp',
    alt: 'Desktop air purifier on a wooden dining table with flowers, a striped mug and cane chairs',
  },
];
</script>

<template>
  <article class="dp-purifier">
    <ProductHeroBuyBox product-id="desktop-air-purifier" />

    <section class="dp-slogan" aria-label="Cleaner air, where you sit">
      <img
        class="dp-slogan-bg"
        src="/images/products/desktop-air-purifier/scene-study.webp"
        alt="Desktop air purifier on a sunlit study desk with a laptop, books and a mug"
        loading="lazy"
        decoding="async"
      />
      <span class="dp-slogan-scrim" aria-hidden="true"></span>
      <h2 class="dp-slogan-title">Cleaner air, where you sit.</h2>
    </section>

    <section class="dp-benefits" aria-label="Everyday benefits">
      <article v-for="benefit in benefits" :key="benefit.title" class="dp-benefit">
        <component :is="benefit.icon" aria-hidden="true" />
        <div>
          <h2>{{ benefit.title }}</h2>
          <p>{{ benefit.text }}</p>
        </div>
      </article>
    </section>

    <section class="dp-features" aria-labelledby="dp-features-title">
      <div class="dp-section-heading">
        <p>Built for the space beside you</p>
        <h2 id="dp-features-title">Key Features</h2>
      </div>
      <div class="dp-feature-grid">
        <article v-for="feature in features" :key="feature.label" class="dp-feature">
          <component :is="feature.icon" aria-hidden="true" />
          <strong>{{ feature.label }}</strong>
        </article>
      </div>
    </section>

    <section class="dp-scenes" aria-labelledby="dp-scenes-title">
      <div class="dp-section-heading">
        <p>One person, four places</p>
        <h2 id="dp-scenes-title">Where It Earns Its Space</h2>
        <p class="dp-section-note">
          Same unit in all four: 300 g (10.6 oz), one USB-C cable, no socket of its own — so it moves
          with you instead of staying where it was plugged in.
        </p>
      </div>
      <div class="dp-scene-grid">
        <article v-for="scene in scenes" :key="scene.label" class="dp-scene-card">
          <img :src="scene.image" :alt="scene.alt" loading="lazy" decoding="async" />
          <h3>{{ scene.label }}</h3>
        </article>
      </div>
    </section>

    <section class="dp-overview" aria-labelledby="dp-overview-title">
      <div class="dp-overview-copy">
        <span class="dp-rule" aria-hidden="true"></span>
        <h2 id="dp-overview-title">More air,<br />where you sit.</h2>
        <p>
          Most purifiers are sized for a room and sold on room coverage. This one starts from the
          other end: the air that matters is the air one person is sitting in. Dust, dander and the
          fine particles that carry odour gather around a desk or a bedside table, and a
          floor-standing unit has to turn over the whole room to reach them.
        </p>
        <p>
          The body is 114 mm (4.5 in) across and 190 mm (7.5 in) tall, and weighs 300 g (10.6 oz) with the EPA11 filter and
          VOC pad fitted. Air comes in through the perforated lower half from every direction and
          leaves through the concentric rings on top, so the unit only has to be near you rather
          than pointed at you. It runs at a single fan setting rather than offering a speed
          selector, so it works the same way whether you are at the desk or out of the room.
          USB-C at 5 V 2 A draws 10 W, peaking at
          12 W, which is what makes it genuinely portable: 300 g (10.6 oz) in one hand, a cable in the
          bag, and it runs from a laptop, a charger or a power bank wherever you set it down —
          desk, nightstand, hotel shelf or café table.
        </p>

        <ul class="dp-chips" aria-label="Key specifications">
          <li v-for="[label, value] in specs" :key="label">
            <span class="dp-chip-label">{{ label }}</span>
            <span class="dp-chip-value">{{ value }}</span>
          </li>
        </ul>

        <ul class="dp-stages" aria-label="Filtration and intake">
          <li v-for="stage in filterStages" :key="stage.label">
            <component :is="stage.icon" aria-hidden="true" />
            <span>{{ stage.label }}</span>
          </li>
        </ul>
      </div>
      <img
        src="/images/products/desktop-air-purifier/overview-desk.webp"
        width="1200"
        height="1600"
        alt="Meower desktop air purifier on a desk beside an open laptop and a monitor"
        loading="lazy"
        decoding="async"
      />
    </section>

    <section class="dp-spaces" aria-labelledby="dp-spaces-title">
      <div class="dp-section-heading">
        <p>Up close</p>
        <h2 id="dp-spaces-title">Rings, Ports and Perforations</h2>
      </div>
      <div class="dp-space-grid">
        <article v-for="shot in upClose" :key="shot.label" class="dp-space-card">
          <img :src="shot.image" :alt="shot.alt" loading="lazy" decoding="async" />
          <h3>{{ shot.label }}</h3>
        </article>
      </div>
    </section>
  </article>
</template>

<style scoped>
/* Same palette and rhythm as Mw200AirPurifierPage.vue. */
.dp-purifier {
  --ink: #334c51;
  --accent: #75949a;
  --warm: #f1f5f4;
  --price-ink: var(--ink);
  --price-muted: var(--accent);
  color: #202222;
  background: #fff;
}

/* Shopify-style two-column product section: image gallery on the left, buy box
   on the right. */
.dp-product {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: clamp(28px, 4vw, 64px);
  align-items: start;
  padding: clamp(120px, 10vw, 168px) max(7vw, calc((100vw - 1240px) / 2)) clamp(56px, 6vw, 84px);
  background: #fff;
}

.dp-gallery-main {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: 14px;
  object-fit: cover;
  background: var(--warm);
}

.dp-gallery-thumbs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin-top: 12px;
}

.dp-thumb {
  padding: 0;
  border: 2px solid transparent;
  border-radius: 10px;
  background: var(--warm);
  overflow: hidden;
  cursor: pointer;
}

.dp-thumb.is-active {
  border-color: var(--ink);
}

.dp-thumb img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.dp-buy {
  min-width: 0;
}

/* Full-screen slogan band between the buy box and the selling points. */
.dp-slogan {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  min-height: 100svh;
  overflow: hidden;
  padding: 24px;
  text-align: center;
}

.dp-slogan-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.dp-slogan-scrim {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse 70% 60% at 50% 50%,
    rgba(10, 24, 28, 0.42) 0%,
    rgba(10, 24, 28, 0.18) 60%,
    rgba(10, 24, 28, 0) 100%
  );
}

.dp-slogan-title {
  position: relative;
  z-index: 1;
  max-width: 18ch;
  margin: 0;
  color: #fef5ed;
  font-size: clamp(38px, 6vw, 84px);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.04;
  text-wrap: balance;
  text-shadow:
    0 2px 8px rgba(10, 24, 28, 0.4),
    0 16px 48px rgba(10, 24, 28, 0.5);
}

.dp-eyebrow,
.dp-section-heading p {
  margin: 0 0 14px;
  color: var(--accent);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.dp-section-heading h2,
.dp-overview h2 {
  margin: 0;
  color: var(--ink);
  font-weight: 600;
  letter-spacing: -0.045em;
  line-height: 0.98;
}

.dp-buy h1 {
  margin: 0;
  color: var(--ink);
  font-size: clamp(28px, 3vw, 40px);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.08;
  text-wrap: balance;
}

/* Single-variant selection line (replaces a variant picker). */
.dp-variant {
  margin: 18px 0 0;
  color: #5f7a80;
  font-size: 14px;
  font-weight: 500;
}

/* Quantity stepper above Add to cart. */
.dp-qty {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 18px;
}

.dp-qty-label {
  color: #5f7a80;
  font-size: 14px;
  font-weight: 500;
}

.dp-qty-stepper {
  display: flex;
  align-items: center;
  height: 46px;
  border: 1px solid rgba(51, 76, 81, 0.2);
  border-radius: 10px;
  background: #fff;
  overflow: hidden;
}

.dp-qty-stepper button {
  width: 42px;
  height: 100%;
  border: none;
  background: transparent;
  color: var(--ink);
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
}

.dp-qty-stepper button:hover:not(:disabled) {
  background: rgba(51, 76, 81, 0.06);
}

.dp-qty-stepper button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.dp-qty-value {
  min-width: 36px;
  text-align: center;
  font-size: 15px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

/* Full-width Add to cart + shipping line. */
.dp-add {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 52px;
  margin-top: 22px;
  border: none;
  border-radius: 10px;
  background: var(--ink);
  color: #fff;
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.02em;
  cursor: pointer;
  transition: background-color 180ms ease, transform 180ms ease, opacity 180ms ease;
}

.dp-add:hover:not(:disabled),
.dp-add:focus-visible:not(:disabled) {
  background: #334c51;
  transform: translateY(-1px);
}

.dp-add:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.dp-add--ghost {
  border: 1px solid rgba(51, 76, 81, 0.28);
  background: #fff;
  color: var(--ink);
  text-decoration: none;
}

.dp-add--ghost:hover,
.dp-add--ghost:focus-visible {
  border-color: var(--ink);
}

.dp-shipping {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  margin: 18px 0 0;
  padding: 12px 14px;
  border: 1px solid rgba(51, 76, 81, 0.16);
  border-radius: 10px;
  background: #fff;
  color: #40595e;
  font-size: 13.5px;
  line-height: 1.5;
}

.dp-shipping svg {
  flex: 0 0 auto;
  width: 18px;
  height: 18px;
  margin-top: 1px;
  color: var(--ink);
  stroke-width: 1.9;
}

.dp-shipping strong {
  color: var(--ink);
  font-weight: 600;
}

/* Collapsible Specifications / FAQs accordions. */
.dp-acc {
  margin-top: 14px;
  border: 1px solid rgba(51, 76, 81, 0.16);
  border-radius: 12px;
  background: #fff;
  overflow: hidden;
}

.dp-acc summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 18px;
  color: var(--ink);
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  list-style: none;
  user-select: none;
}

.dp-acc summary::-webkit-details-marker {
  display: none;
}

.dp-acc-chevron {
  width: 18px;
  height: 18px;
  color: var(--accent);
  transition: transform 200ms ease;
}

.dp-acc[open] .dp-acc-chevron {
  transform: rotate(180deg);
}

.dp-spec-list {
  margin: 0;
  padding: 0 18px 18px;
}

.dp-spec-row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 0;
  border-top: 1px solid rgba(51, 76, 81, 0.08);
  font-size: 14px;
}

.dp-spec-row dt {
  color: #6b8388;
  font-weight: 500;
}

.dp-spec-row dd {
  margin: 0;
  color: var(--ink);
  font-weight: 600;
  text-align: right;
}

.dp-faq-list {
  padding: 0 18px 18px;
}

.dp-faq {
  padding: 14px 0;
  border-top: 1px solid rgba(51, 76, 81, 0.08);
}

.dp-faq h3 {
  margin: 0;
  color: var(--ink);
  font-size: 14.5px;
  font-weight: 600;
}

.dp-faq p {
  margin: 8px 0 0;
  color: #40595e;
  font-size: 13.5px;
  line-height: 1.6;
}

.dp-benefits {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
  padding: clamp(42px, 5vw, 78px) max(7vw, calc((100vw - 1440px) / 2));
  background: var(--warm);
}

.dp-benefit {
  display: grid;
  grid-template-columns: 54px 1fr;
  gap: 18px;
  align-items: start;
}

.dp-benefit svg {
  width: 45px;
  height: 45px;
  color: var(--accent);
  stroke-width: 1.55;
}

.dp-benefit h2 {
  margin: 0 0 8px;
  color: var(--ink);
  font-size: clamp(18px, 1.5vw, 23px);
}

.dp-benefit p {
  max-width: 290px;
  margin: 0;
  font-size: 15px;
  line-height: 1.5;
}

.dp-features,
.dp-spaces {
  padding: clamp(62px, 7vw, 108px) max(7vw, calc((100vw - 1440px) / 2));
}

.dp-features {
  background: #fff;
}

.dp-section-heading {
  margin-bottom: clamp(30px, 4vw, 54px);
  text-align: center;
}

.dp-section-heading h2 {
  font-size: clamp(38px, 4vw, 64px);
}

/* The shared eyebrow rule styles every `p` inside a section heading, so the
   note below it has to undo the uppercase/accent treatment explicitly. */
.dp-section-heading .dp-section-note {
  max-width: 62ch;
  margin: 18px auto 0;
  color: #40595e;
  font-size: clamp(15px, 1.15vw, 17.5px);
  font-weight: 400;
  letter-spacing: 0;
  line-height: 1.6;
  text-transform: none;
}

.dp-feature-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(130px, 1fr));
  gap: 16px;
  width: min(1160px, 100%);
  margin: 0 auto;
}

.dp-feature {
  display: grid;
  min-height: 146px;
  padding: 20px 12px;
  place-items: center;
  gap: 12px;
  border: 1px solid #fef5ed;
  border-radius: 16px;
  background: #f1f5f4;
  text-align: center;
}

.dp-feature svg {
  width: 34px;
  height: 34px;
  color: var(--accent);
  stroke-width: 1.65;
}

.dp-feature strong {
  font-size: 14px;
  line-height: 1.2;
}

.dp-overview {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(340px, 0.9fr);
  align-items: center;
  gap: clamp(38px, 7vw, 110px);
  min-height: 610px;
  padding: clamp(58px, 7vw, 106px) max(7vw, calc((100vw - 1440px) / 2));
  background: #f1f5f4;
}

.dp-overview-copy {
  max-width: 640px;
}

.dp-rule {
  display: block;
  width: 130px;
  height: 10px;
  margin-bottom: 24px;
  background: var(--accent);
}

.dp-overview h2 {
  font-size: clamp(40px, 4.3vw, 66px);
}

.dp-overview p {
  margin: 26px 0;
  font-size: clamp(17px, 1.35vw, 22px);
  line-height: 1.62;
}

/* Four chips: two tidy columns instead of orphaning the fourth. */
.dp-chips {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  max-width: 430px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.dp-chips li {
  min-width: 128px;
  padding: 12px 16px;
  border-radius: 10px;
  background: #fff;
}

.dp-chip-label {
  display: block;
  color: var(--accent);
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

.dp-chip-value {
  display: block;
  margin-top: 5px;
  color: var(--ink);
  font-size: 18px;
  font-weight: 600;
  /* Metric and US figures sit on separate lines (see the `specs` array). */
  white-space: pre-line;
}

.dp-stages {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  margin: 22px 0 0;
  padding: 0;
  list-style: none;
}

.dp-stages li {
  display: inline-flex;
  gap: 8px;
  align-items: center;
  color: #40595e;
  font-size: 14px;
  font-weight: 600;
}

.dp-stages svg {
  width: 20px;
  height: 20px;
  color: var(--accent);
  stroke-width: 1.7;
}

/* A photograph rather than a cut-out here, so it gets the same corner radius as
   the other cards. The box matches the photo's own 3:4 ratio: with `contain` the
   image letterboxes inside its box and the radius would fall on empty space. */
.dp-overview > img {
  width: min(100%, 420px);
  aspect-ratio: 3 / 4;
  justify-self: center;
  border-radius: 16px;
  object-fit: cover;
  object-position: center 45%;
}

/* Scene strip: four places, so four columns on desktop. White band with cream
   cards, so it reads as its own module between the features grid and the cream
   overview block that follows. */
.dp-scenes {
  padding: clamp(62px, 7vw, 108px) max(7vw, calc((100vw - 1440px) / 2));
  background: #fff;
}

.dp-scene-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  width: min(1320px, 100%);
  margin: 0 auto;
}

.dp-scene-card {
  overflow: hidden;
  border-radius: 16px;
  background: var(--warm);
}

.dp-scene-card img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.dp-scene-card h3 {
  margin: 0;
  padding: 16px;
  color: var(--ink);
  font-size: 18px;
  text-align: center;
}

.dp-spaces {
  background: #fff;
}

.dp-space-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  width: min(1260px, 100%);
  margin: 0 auto;
}

.dp-space-card {
  overflow: hidden;
  border-radius: 16px;
  background: var(--warm);
}

.dp-space-card img {
  display: block;
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
}

.dp-space-card h3 {
  margin: 0;
  padding: 16px;
  color: var(--ink);
  font-size: 18px;
  text-align: center;
}

@media (max-width: 900px) {
  /* Stack the gallery above the buy box on tablet/phone. */
  .dp-product {
    grid-template-columns: minmax(0, 1fr);
    padding-top: 136px;
  }

  .dp-benefits {
    grid-template-columns: 1fr;
    padding: 48px 28px;
  }

  .dp-features,
  .dp-scenes,
  .dp-spaces {
    padding: 64px 28px;
  }

  .dp-feature-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .dp-overview {
    grid-template-columns: 1fr;
    min-height: 0;
    padding: 64px 28px;
  }

  .dp-overview > img {
    max-width: 320px;
  }

  .dp-scene-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .dp-space-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 520px) {
  .dp-product {
    padding: 124px 22px 44px;
  }

  .dp-feature {
    min-height: 126px;
  }

  .dp-scene-grid,
  .dp-space-grid {
    grid-template-columns: 1fr;
  }
}
</style>
