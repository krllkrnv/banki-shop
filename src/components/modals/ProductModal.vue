<template>
  <div
    v-if="product"
    :class="$style.ProductModal"
    role="dialog"
    aria-modal="true"
    :aria-label="productFullName"
    @click.self="handleClose"
  >
    <div :class="$style.dialog">
      <button
        type="button"
        :class="$style.close"
        aria-label="Закрыть"
        @click="handleClose"
      >
        ×
      </button>

      <ProductGallery
        :images="product.images"
        :alt="productFullName"
      />

      <div :class="$style.content">
        <h2 :class="$style.title">{{ productFullName }}</h2>
        <p :class="$style.description">{{ product.description }}</p>
        <div :class="$style.priceRow">
          <template v-if="product.sold">
            <span :class="$style.soldText">Продана на аукционе</span>
          </template>
          <template v-else>
            <div :class="$style.prices">
              <span
                v-if="product.oldPrice !== null"
                :class="$style.oldPrice"
              >
                {{ formatPrice(product.oldPrice) }}
              </span>
              <span
                v-if="product.price !== null"
                :class="$style.price"
              >
                {{ formatPrice(product.price) }}
              </span>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { getProductName, Product } from '@/types/product'
import { formatPrice } from '@/data/products'
import Vue, { PropType } from 'vue'
import ProductGallery from '@/components/modals/ProductGallery.vue'

export default Vue.extend({
  name: 'ProductModal',
  components: {
    ProductGallery,
  },
  props: {
    product: {
      type: Object as PropType<Product | null>,
      default: null,
    },
  },
  computed: {
    productFullName(): string {
      return this.product ? getProductName(this.product) : ''
    },
  },
  watch: {
    product(value: Product | null): void {
      if (value) {
        this.lockScroll()
        document.addEventListener('keydown', this.handleKeydown)
      } else {
        this.unlockScroll()
        document.removeEventListener('keydown', this.handleKeydown)
      }
    },
  },
  beforeDestroy(): void {
    this.unlockScroll()
    document.removeEventListener('keydown', this.handleKeydown)
  },
  methods: {
    formatPrice,
    handleClose(): void {
      this.$emit('close')
    },
    handleKeydown(event: KeyboardEvent): void {
      if (event.key === 'Escape') {
        this.handleClose()
      }
    },
    lockScroll(): void {
      document.body.style.overflow = 'hidden'
    },
    unlockScroll(): void {
      document.body.style.overflow = ''
    },
  },
})
</script>

<style lang="scss" module>
.ProductModal {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background-color: rgba(52, 48, 48, 0.55);

  @include respond-to(mobile) {
    padding: 1rem;
    align-items: flex-start;
  }
}

.dialog {
  position: relative;
  width: 100%;
  max-width: 40rem;
  max-height: calc(100vh - 3rem);
  overflow: auto;
  background-color: $color-white;
  border: 1px solid $color-border;

  @include respond-to(mobile) {
    max-height: calc(100vh - 2rem);
  }
}

.close {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
  border: 0;
  background-color: rgba(64, 52, 50, 0.85);
  color: $color-button-text;
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;

  @include hover {
    background-color: $color-button-hover;
  }
}

.content {
  padding: 1.5rem;

  @include respond-to(mobile) {
    padding: 1.25rem 1rem;
  }
}

.title {
  margin: 0 0 0.75rem;
  @include text(1.125rem, 700, 1.6875rem);
  color: $color-text;
}

.description {
  margin: 0 0 1.25rem;
  @include text(0.875rem, 400, 1.3125rem);
  color: $color-text;
}

.priceRow {
  display: flex;
  align-items: flex-end;
}

.prices {
  display: flex;
  flex-direction: column;
}

.oldPrice {
  @include text(0.875rem, 300, 1.3125rem);
  color: $color-text-old-price;
  text-decoration: line-through;
}

.price {
  @include text(1rem, 700, 1.5rem);
  color: $color-text;
}

.soldText {
  @include text(1rem, 700, 1.5rem);
  color: $color-text;
}
</style>
