<script setup>
import { computed, ref } from 'vue';
import { ChevronDown, Truck } from 'lucide-vue-next';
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
 * Shopify-style product buy area, shared by every Shop product page.
 *
 * Left: image gallery. Right: title, price, variant picker (or "One size"),
 * quantity, Add to cart, shipping facts, plus collapsible Specifications and
 * FAQ accordions. It is the same format as the desktop air purifier page.
 */
const props = defineProps({
  productId: {
    type: String,
    required: true,
  },
});

const product = computed(() => getProduct(props.productId));
const shopifyHandle = computed(() => product.value?.shopifyHandle ?? '');
const overview = computed(() => getProductOverview(props.productId));
const overviewSpecs = computed(() => overview.value?.specs ?? []);
const faqs = computed(() => getProductFaqs(props.productId));

/** Per-product galleries, in display order (first image is the hero). */
const GALLERIES = {
  'desktop-air-purifier': [
    { src: '/images/products/desktop-air-purifier/scene-cat-table.webp', alt: 'A Bengal cat sitting on a blue side table beside the desktop air purifier' },
    { src: '/images/products/desktop-air-purifier/scene-blue-table.webp', alt: 'The desktop air purifier standing on a blue wooden table against a plain wall' },
    { src: '/images/products/desktop-air-purifier/scene-office.webp', alt: 'Desktop air purifier on an office desk beside an open laptop, a mug and a plant' },
    { src: '/images/products/desktop-air-purifier/scene-bedside.webp', alt: 'Desktop air purifier on a bedside table beside a lamp, with the bed pillows behind it' },
    { src: '/images/products/desktop-air-purifier/scene-study.webp', alt: 'Desktop air purifier on a sunlit study desk with a laptop, books and a mug' },
    { src: '/images/products/desktop-air-purifier/scene-dining.webp', alt: 'Desktop air purifier on a wooden dining table with flowers, a striped mug and cane chairs' },
  ],
  mw200: [
    { src: '/images/products/mw200/hero-armchair.webp', alt: 'Meower MW200 air purifier beside a linen armchair and houseplants' },
    { src: '/images/products/mw200/scene-living-room.webp', alt: 'MW200 air purifier running in a sunlit living room' },
    { src: '/images/products/mw200/space-bedroom.webp', alt: 'MW200 air purifier in a bedroom' },
    { src: '/images/products/mw200/space-pet-room.webp', alt: 'MW200 air purifier in a room with a cat tree and litter tray' },
  ],
  'christmas-pet-bed': [
    { src: '/images/products/christmas-pet-bed/hero-sizes.webp', alt: 'The festive plaid pet bed in three sizes modelled by a cat, a beagle and a labrador' },
    { src: '/images/products/christmas-pet-bed/home-cat.webp', alt: 'A cat resting in the festive plaid pet bed at home' },
    { src: '/images/products/christmas-pet-bed/detail.webp', alt: 'Close-up of the plaid fabric and pom-pom trim' },
    { src: '/images/products/christmas-pet-bed/large.webp', alt: 'The large festive pet bed' },
  ],
  'pom-pom-cat-toy': [
    { src: '/images/products/cat-toy/hero.webp', alt: 'The push-button pom-pom cat toy' },
    { src: '/images/products/cat-toy/lifestyle-wide.webp', alt: 'A cat playing with the retractable pom-pom toy' },
    { src: '/images/products/cat-toy/closeup.webp', alt: 'Close-up of the rabbit-fur pom-pom on its cord' },
    { src: '/images/products/cat-toy/gift-box.webp', alt: 'The pom-pom toy presented in its box' },
  ],
  'loofah-cat-toy': [
    { src: '/images/products/loofah-cat-toy/hero.webp', alt: 'The loofah bakery cat chew toy set' },
    { src: '/images/products/loofah-cat-toy/sizes.webp', alt: 'The bread, donut and star cookie chew toys with their measurements' },
  ],
  'plush-squeaky-chew-toys': [
    { src: '/images/products/plush-squeaky-toys/puppy-mint.webp', alt: 'The mint plush puppy squeaky chew toy' },
    { src: '/images/products/plush-squeaky-toys/puppy-cocoa.webp', alt: 'The cocoa plush puppy squeaky chew toy' },
    { src: '/images/products/plush-squeaky-toys/seahorse-sunshine.webp', alt: 'The sunshine seahorse plush chew toy with a rope loop' },
    { src: '/images/products/plush-squeaky-toys/manta-ray.webp', alt: 'The manta ray plush chew toy' },
  ],
  'car-pet-seat': [
    { src: '/images/products/car-pet-seat/car-dog.webp', alt: 'A dog in the car seat pet bed strapped into a car' },
    { src: '/images/products/car-pet-seat/flat-bed.webp', alt: 'The car seat bed unzipped flat as a mat' },
    { src: '/images/products/car-pet-seat/product-white.webp', alt: 'The cream car seat pet bed in a studio shot' },
    { src: '/images/products/car-pet-seat/car-cat.webp', alt: 'A cat in the car seat pet bed' },
  ],
  'pet-stroller': [
    { src: '/images/products/pet-stroller/hero-sunset.webp', alt: 'A corgi sitting in the cream pet stroller beside a lake at sunset' },
    { src: '/images/products/pet-stroller/studio-portrait.webp', alt: 'The foldable pet stroller in a studio shot' },
  ],
  'triangle-cat-bed': [
    { src: '/images/products/triangle-cat-bed/hero.webp', alt: 'A Bengal cat investigating the waffle-weave triangle cat bed' },
    { src: '/images/products/triangle-cat-bed/form-triangle.webp', alt: 'The bed stood up as a triangle cave' },
    { src: '/images/products/triangle-cat-bed/form-sofa.webp', alt: 'The bed opened into a small sofa' },
    { src: '/images/products/triangle-cat-bed/form-mat.webp', alt: 'The bed folded flat as a sleeping mat' },
  ],
  'woven-sisal-cat-scratcher': [
    { src: '/images/products/woven-sisal-cat-scratcher/hero.webp', alt: 'A Bengal cat scratching the woven Starry Night sisal board on a wall' },
    { src: '/images/products/woven-sisal-cat-scratcher/design-starry.webp', alt: 'The Starry Night woven sisal scratching board' },
    { src: '/images/products/woven-sisal-cat-scratcher/design-sunflowers.webp', alt: 'The Sunflowers woven sisal scratching board' },
    { src: '/images/products/woven-sisal-cat-scratcher/velcro-strip.webp', alt: 'The velcro mounting pads on the back of the board' },
  ],
  'sisal-cat-scratcher': [
    { src: '/images/products/sisal-cat-scratcher/hero.webp', alt: 'A Bengal cat stretching to scratch the sisal rope cat scratcher' },
    { src: '/images/products/sisal-cat-scratcher/lounging.webp', alt: 'A cat curled up on the sisal rope scratcher and lounger' },
  ],
};

const gallery = computed(() => {
  const list = GALLERIES[props.productId];
  if (list?.length) {
    return list;
  }
  const main = product.value?.image;
  return main ? [{ src: main, alt: product.value?.title ?? '' }] : [];
});

/* Products whose gallery artwork should fill the frame instead of being shown
   whole with letterboxing — their images are landscape and crop cleanly. */
const FILL_IMAGE_PRODUCTS = new Set(['desktop-air-purifier', 'mw200']);
const fillImage = computed(() => FILL_IMAGE_PRODUCTS.has(props.productId));

const activeIndex = ref(0);
const activeImage = computed(
  () => gallery.value[activeIndex.value] ?? gallery.value[0] ?? { src: '', alt: '' },
);

function selectImage(index) {
  activeIndex.value = index;
}

function prevImage() {
  const total = gallery.value.length;
  if (total < 2) {
    return;
  }
  activeIndex.value = (activeIndex.value - 1 + total) % total;
}

function nextImage() {
  const total = gallery.value.length;
  if (total < 2) {
    return;
  }
  activeIndex.value = (activeIndex.value + 1) % total;
}

/* Swipe left/right on the artwork to page through the gallery (touch and mouse
   drag). `touch-action: pan-y` keeps vertical page scroll working on phones. */
const SWIPE_THRESHOLD_PX = 40;
let swipeStartX = null;
let swipeStartY = null;
let swipeLastX = null;
let swipeLastY = null;

function onPointerDown(event) {
  if (event.pointerType === 'mouse' && event.button !== 0) {
    return;
  }
  /* The prev/next buttons sit inside the frame. If we captured the pointer for
     them, the pointerup would be retargeted at the frame, so the browser would
     dispatch the click to the frame instead of the button and the buttons would
     appear dead. Let those presses through untouched. */
  if (event.target instanceof Element && event.target.closest('.pb-gallery-nav')) {
    return;
  }
  if (gallery.value.length < 2) {
    return;
  }
  swipeStartX = event.clientX;
  swipeStartY = event.clientY;
  swipeLastX = event.clientX;
  swipeLastY = event.clientY;

  /* Capture the pointer so a mouse drag keeps reporting moves/up even when the
     cursor leaves the frame (touch already gets implicit capture). */
  const target = event.currentTarget;
  if (target && typeof target.setPointerCapture === 'function') {
    try {
      target.setPointerCapture(event.pointerId);
    } catch {
      // A pointer that already ended can throw; the swipe still works inside.
    }
  }
}

function onPointerMove(event) {
  if (swipeStartX === null) {
    return;
  }
  swipeLastX = event.clientX;
  swipeLastY = event.clientY;
}

function finishSwipe() {
  if (swipeStartX === null) {
    return;
  }
  const dx = swipeLastX - swipeStartX;
  const dy = swipeLastY - swipeStartY;
  swipeStartX = null;
  swipeStartY = null;
  swipeLastX = null;
  swipeLastY = null;
  if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) {
    if (dx < 0) {
      nextImage();
    } else {
      prevImage();
    }
  }
}

const shopifyReady = isShopifyConfigured() && Boolean(shopifyHandle.value);
const { product: shopifyProduct } = useShopifyProduct(shopifyHandle.value);
const variants = computed(() => shopifyProduct.value?.variants?.nodes ?? []);
const hasVariants = computed(() => variants.value.length > 1);

const { selection, setVariant } = useVariantSelection();
const selectedVariantId = computed({
  get: () => selection.value[shopifyHandle.value] ?? variants.value[0]?.id ?? null,
  set: (id) => {
    if (id) {
      setVariant(shopifyHandle.value, id);
    }
  },
});
const selectedVariant = computed(
  () =>
    variants.value.find((item) => item.id === selectedVariantId.value) ??
    variants.value[0] ??
    null,
);

const { addToCart, isAdding } = useCart();
const adding = computed(() => isAdding(selectedVariant.value?.id));
const quantity = ref(1);

function variantLabel(variant) {
  const labels = product.value?.variantLabels ?? {};
  const options = (variant.selectedOptions ?? []).map((option) => labels[option.value] ?? option.value);
  return options.length ? options.join(' / ') : (labels[variant.title] ?? variant.title);
}

function addToCartFromPage() {
  const entry = selectedVariant.value;
  if (!entry?.id || !entry.availableForSale || adding.value) {
    return;
  }
  setVariant(shopifyHandle.value, entry.id);
  addToCart(entry.id, quantity.value);
  quantity.value = 1;
}
</script>

<template>
  <section v-if="product" class="pb-hero" aria-labelledby="pb-title">
    <div class="pb-gallery">
      <div
        class="pb-gallery-frame"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="finishSwipe"
        @pointercancel="finishSwipe"
      >
        <div
          class="pb-gallery-track"
          :style="{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }"
        >
          <img
            v-for="(image, index) in gallery"
            :key="image.src"
            class="pb-gallery-main"
            :class="{ 'pb-gallery-main--fill': fillImage }"
            :src="image.src"
            :alt="image.alt"
            :loading="index === 0 ? 'eager' : 'lazy'"
            decoding="async"
            draggable="false"
          />
        </div>
        <template v-if="gallery.length > 1">
          <button
            type="button"
            class="pb-gallery-nav pb-gallery-nav--prev"
            aria-label="Previous image"
            @click="prevImage"
          >
            ‹
          </button>
          <button
            type="button"
            class="pb-gallery-nav pb-gallery-nav--next"
            aria-label="Next image"
            @click="nextImage"
          >
            ›
          </button>
        </template>
      </div>
      <div v-if="gallery.length > 1" class="pb-gallery-thumbs">
        <button
          v-for="(image, index) in gallery"
          :key="image.src"
          type="button"
          class="pb-thumb"
          :class="{ 'is-active': activeIndex === index }"
          :aria-label="image.alt"
          @click="selectImage(index)"
        >
          <img :src="image.src" :alt="image.alt" />
        </button>
      </div>
    </div>

    <div class="pb-buy">
      <p class="pb-eyebrow">{{ product.category }}</p>
      <h1 id="pb-title">{{ product.title }}</h1>

      <ProductPriceTag :handle="shopifyHandle" fallback="Price on request" />

      <label v-if="hasVariants" class="pb-variant">
        <span class="pb-variant-label">Option</span>
        <select v-model="selectedVariantId">
          <option v-for="variant in variants" :key="variant.id" :value="variant.id">
            {{ variantLabel(variant) }}<template v-if="!variant.availableForSale"> — Sold out</template>
          </option>
        </select>
      </label>
      <p v-else class="pb-variant pb-variant--single">One size{{ selectedVariant && !selectedVariant.availableForSale ? ' — Sold out' : '' }}</p>

      <div class="pb-qty">
        <span class="pb-qty-label">Quantity</span>
        <div class="pb-qty-stepper">
          <button
            type="button"
            :disabled="quantity <= 1 || adding"
            aria-label="Decrease quantity"
            @click="quantity -= 1"
          >
            −
          </button>
          <span class="pb-qty-value">{{ quantity }}</span>
          <button type="button" :disabled="adding" aria-label="Increase quantity" @click="quantity += 1">
            +
          </button>
        </div>
      </div>

      <button
        v-if="shopifyReady && selectedVariant?.id && selectedVariant.availableForSale !== false"
        type="button"
        class="pb-add"
        :disabled="adding"
        @click="addToCartFromPage"
      >
        {{ adding ? 'Adding…' : 'Add to cart' }}
      </button>
      <a v-else class="pb-add pb-add--ghost" :href="contactEmailHref">Ask about this item</a>

      <p class="pb-shipping">
        <Truck aria-hidden="true" />
        <span>
          Ships from {{ fulfilment.shipsFrom }} · Dispatched in
          {{ fulfilment.dispatchWindow }} · Delivery to the US
          <strong>{{ fulfilment.usDelivery }}</strong> · {{ fulfilment.returnsShortLabel }}
        </span>
      </p>

      <details v-if="overviewSpecs.length" class="pb-acc">
        <summary>
          Specifications
          <ChevronDown class="pb-acc-chevron" aria-hidden="true" />
        </summary>
        <dl class="pb-spec-list">
          <div v-for="[label, value] in overviewSpecs" :key="label" class="pb-spec-row">
            <dt>{{ label }}</dt>
            <dd>{{ value }}</dd>
          </div>
        </dl>
      </details>

      <details v-if="faqs.length" class="pb-acc">
        <summary>
          FAQs
          <ChevronDown class="pb-acc-chevron" aria-hidden="true" />
        </summary>
        <div class="pb-faq-list">
          <div v-for="faq in faqs" :key="faq.question" class="pb-faq">
            <h3>{{ faq.question }}</h3>
            <p>{{ faq.answer }}</p>
          </div>
        </div>
      </details>
    </div>
  </section>
</template>

<style scoped>
.pb-hero {
  --pb-ink: #334c51;
  --pb-accent: #75949a;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: clamp(28px, 4vw, 64px);
  align-items: start;
  padding: clamp(120px, 10vw, 168px) max(7vw, calc((100vw - 1240px) / 2)) clamp(56px, 6vw, 84px);
  background: #fff;
}

.pb-gallery-frame {
  position: relative;
  overflow: hidden;
  border-radius: 14px;
  touch-action: pan-y;
  user-select: none;
}

/* A single flex track of all the gallery images; the active index slides it. */
.pb-gallery-track {
  display: flex;
  transition: transform 380ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

@media (prefers-reduced-motion: reduce) {
  .pb-gallery-track {
    transition: none;
  }
}

.pb-gallery-nav {
  position: absolute;
  top: 50%;
  /* The transformed track creates its own stacking context; keep the buttons
     above it so they stay clickable. */
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid rgba(51, 76, 81, 0.14);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.92);
  color: #334c51;
  font-size: 26px;
  line-height: 1;
  cursor: pointer;
  transform: translateY(-50%);
  box-shadow: 0 6px 18px rgba(20, 28, 30, 0.12);
  transition: background-color 160ms ease, transform 160ms ease;
}

.pb-gallery-nav:hover,
.pb-gallery-nav:focus-visible {
  background: #fff;
  transform: translateY(-50%) scale(1.06);
}

.pb-gallery-nav--prev {
  left: 14px;
}

.pb-gallery-nav--next {
  right: 14px;
}

/* Native image drag would hijack the swipe on desktop; the frame handles it. */
.pb-gallery-main {
  flex: 0 0 100%;
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: contain;
  background: #f1f5f4;
  -webkit-user-drag: none;
  user-select: none;
}

/* Landscape products fill the frame instead of being letterboxed. */
.pb-gallery-main.pb-gallery-main--fill {
  object-fit: cover;
}

.pb-gallery-thumbs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin-top: 12px;
}

.pb-thumb {
  padding: 0;
  border: none;
  border-radius: 10px;
  background: transparent;
  overflow: hidden;
  cursor: pointer;
}

/* Active thumbnail: a subtle inset ring, no extra border or light fill so it
   does not turn into a bright patch in dark mode. */
.pb-thumb.is-active {
  box-shadow: inset 0 0 0 2px #334c51;
}

.pb-thumb img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.pb-buy {
  min-width: 0;
}

.pb-eyebrow {
  margin: 0 0 14px;
  color: var(--pb-accent);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.pb-buy h1 {
  margin: 0;
  color: var(--pb-ink);
  font-size: clamp(28px, 3vw, 40px);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.08;
  text-wrap: balance;
}

.pb-variant {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 18px 0 0;
  color: #5f7a80;
  font-size: 14px;
  font-weight: 500;
}

.pb-variant-label {
  color: var(--pb-ink);
  font-weight: 600;
}

.pb-variant select {
  height: 40px;
  padding: 0 12px;
  border: 1px solid rgba(51, 76, 81, 0.2);
  border-radius: 8px;
  background: #fff;
  color: var(--pb-ink);
  font-family: inherit;
  font-size: 14px;
  cursor: pointer;
}

.pb-variant--single {
  margin: 18px 0 0;
  color: #5f7a80;
  font-size: 14px;
  font-weight: 500;
}

.pb-qty {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 18px;
}

.pb-qty-label {
  color: #5f7a80;
  font-size: 14px;
  font-weight: 500;
}

.pb-qty-stepper {
  display: flex;
  align-items: center;
  height: 46px;
  border: 1px solid rgba(51, 76, 81, 0.2);
  border-radius: 10px;
  background: #fff;
  overflow: hidden;
}

.pb-qty-stepper button {
  width: 42px;
  height: 100%;
  border: none;
  background: transparent;
  color: var(--pb-ink);
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
}

.pb-qty-stepper button:hover:not(:disabled) {
  background: rgba(51, 76, 81, 0.06);
}

.pb-qty-stepper button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.pb-qty-value {
  min-width: 36px;
  text-align: center;
  font-size: 15px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.pb-add {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 52px;
  margin-top: 22px;
  border: none;
  border-radius: 10px;
  background: var(--pb-ink);
  color: #fff;
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.02em;
  cursor: pointer;
  transition: background-color 180ms ease, transform 180ms ease, opacity 180ms ease;
}

.pb-add:hover:not(:disabled),
.pb-add:focus-visible:not(:disabled) {
  transform: translateY(-1px);
}

.pb-add:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.pb-add--ghost {
  border: 1px solid rgba(51, 76, 81, 0.28);
  background: #fff;
  color: var(--pb-ink);
  text-decoration: none;
}

.pb-shipping {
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

.pb-shipping svg {
  flex: 0 0 auto;
  width: 18px;
  height: 18px;
  margin-top: 1px;
  color: var(--pb-ink);
  stroke-width: 1.9;
}

.pb-shipping strong {
  color: var(--pb-ink);
  font-weight: 600;
}

.pb-acc {
  margin-top: 14px;
  border: 1px solid rgba(51, 76, 81, 0.16);
  border-radius: 12px;
  background: #fff;
  overflow: hidden;
}

.pb-acc summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 18px;
  color: var(--pb-ink);
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  list-style: none;
  user-select: none;
}

.pb-acc summary::-webkit-details-marker {
  display: none;
}

.pb-acc-chevron {
  width: 18px;
  height: 18px;
  color: var(--pb-accent);
  transition: transform 200ms ease;
}

.pb-acc[open] .pb-acc-chevron {
  transform: rotate(180deg);
}

.pb-spec-list {
  margin: 0;
  padding: 0 18px 18px;
}

.pb-spec-row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 0;
  border-top: 1px solid rgba(51, 76, 81, 0.08);
  font-size: 14px;
}

.pb-spec-row dt {
  color: var(--pb-ink);
  font-weight: 500;
}

.pb-spec-row dd {
  margin: 0;
  color: var(--pb-ink);
  font-weight: 600;
  text-align: right;
}

.pb-faq-list {
  padding: 0 18px 18px;
}

.pb-faq {
  padding: 14px 0;
  border-top: 1px solid rgba(51, 76, 81, 0.08);
}

.pb-faq h3 {
  margin: 0;
  color: var(--pb-ink);
  font-size: 14.5px;
  font-weight: 600;
}

.pb-faq p {
  margin: 8px 0 0;
  color: #40595e;
  font-size: 13.5px;
  line-height: 1.6;
}

@media (max-width: 900px) {
  .pb-hero {
    grid-template-columns: minmax(0, 1fr);
    padding-top: 136px;
  }
}

@media (max-width: 520px) {
  .pb-hero {
    padding: 124px 22px 44px;
  }
}
</style>
