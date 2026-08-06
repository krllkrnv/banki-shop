<template>
  <article
    :class="[$style.ProductCard, { [$style._sold]: product.sold }]"
  >
    <button
      type="button"
      :class="$style.media"
      @click="handleOpen"
    >
      <img
        :src="product.image"
        :alt="productFullName"
        :class="$style.image"
        width="280"
        height="160"
      />
    </button>

    <div :class="$style.divider" aria-hidden="true"></div>

    <button
      type="button"
      :class="$style.title"
      @click="handleOpen"
    >
      <span :class="$style.titleLine">{{ product.title }}</span>
      <span :class="$style.titleLine">{{ product.artist }}</span>
    </button>

    <div
      :class="[
        $style.footer,
        {
          [$style._withOld]: hasOldPrice,
          [$style._soldFooter]: product.sold,
        },
      ]"
    >
      <template v-if="product.sold">
        <p :class="$style.soldText">Продана на аукционе</p>
      </template>
      <template v-else>
        <div :class="$style.prices">
          <span
            v-if="oldPriceLabel"
            :class="$style.oldPrice"
          >
            {{ oldPriceLabel }}
          </span>
          <span
            v-if="priceLabel"
            :class="$style.price"
          >
            {{ priceLabel }}
          </span>
        </div>
        <button
          type="button"
          :class="[
            $style.buy,
            {
              [$style._processing]: buyState === 'processing',
              [$style._inCart]: buyState === 'inCart',
            },
          ]"
          :disabled="buyState !== 'idle'"
          @click="handleBuy"
        >
          <span
            v-if="buyState === 'processing'"
            :class="$style.spinner"
            aria-hidden="true"
          ></span>
          <img
            v-else-if="buyState === 'inCart'"
            :src="checkIcon"
            alt=""
            width="20"
            height="20"
            :class="$style.check"
          />
          <span>{{ buyLabel }}</span>
        </button>
      </template>
    </div>
  </article>
</template>

<script lang="ts">
import { BuyButtonState, getProductName, Product } from '@/types/product'
import { formatPrice } from '@/data/products'
import checkIconUrl from '@/assets/icons/check.svg'
import Vue, { PropType } from 'vue'

export default Vue.extend({
  name: 'ProductCard',
  props: {
    product: {
      type: Object as PropType<Product>,
      required: true,
    },
    buyState: {
      type: String as PropType<BuyButtonState>,
      default: 'idle',
    },
  },
  computed: {
    productFullName(): string {
      return getProductName(this.product)
    },
    hasOldPrice(): boolean {
      return this.product.oldPrice !== null
    },
    oldPriceLabel(): string {
      return this.product.oldPrice !== null
        ? formatPrice(this.product.oldPrice)
        : ''
    },
    priceLabel(): string {
      return this.product.price !== null
        ? formatPrice(this.product.price)
        : ''
    },
    buyLabel(): string {
      if (this.buyState === 'processing') {
        return 'Обрабатывается'
      }
      if (this.buyState === 'inCart') {
        return 'В корзине'
      }
      return 'Купить'
    },
    checkIcon(): string {
      return checkIconUrl
    },
  },
  methods: {
    handleOpen(): void {
      this.$emit('open', this.product)
    },
    handleBuy(): void {
      if (this.buyState !== 'idle') {
        return
      }
      this.$emit('buy', this.product)
    },
  },
})
</script>

<style lang="scss" module>
.ProductCard {
  position: relative;
  width: 17.5rem;
  height: 20.5rem;
  background-color: transparent;
  box-shadow: inset 0 0 0 1px $color-border;

  @include respond-to(mobile) {
    width: 100%;
    max-width: none;
  }
}

._sold {
  opacity: 0.5;
}

.media {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  display: block;
  width: 17.5rem;
  height: 10rem;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  overflow: hidden;

  @include respond-to(mobile) {
    width: 100%;
  }
}

.image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.divider {
  position: absolute;
  top: 10rem;
  left: 0;
  z-index: 2;
  width: 100%;
  height: 1px;
  background-color: $color-border;
}

.title {
  position: absolute;
  top: 11.25rem;
  left: 1.5rem;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 13.75rem;
  height: 3.375rem;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  text-align: left;
  color: $color-text;
  cursor: pointer;

  @include respond-to(mobile) {
    right: 1.5rem;
    left: 1.5rem;
    width: auto;
  }
}

.titleLine {
  display: block;
  @include text(1.125rem, 400, 1.6875rem);

  @include respond-to(mobile) {
    @include text(1rem, 400, 1.5rem);
  }
}

.footer {
  position: absolute;
  right: 1.5rem;
  bottom: 1.5rem;
  left: 1.5rem;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 3rem;

  @include respond-to(mobile-sm) {
    gap: 0.75rem;
  }
}

.footer._withOld {
  align-items: flex-end;
}

.footer._soldFooter {
  justify-content: flex-start;
}

.prices {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-width: 0;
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
  margin: 0;
  @include text(1rem, 700, 1.5rem);
  color: $color-text;

  @include respond-to(mobile-sm) {
    @include text(0.875rem, 700, 1.3125rem);
  }
}

.buy {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  flex-shrink: 0;
  width: 7.375rem;
  height: 3rem;
  margin: 0;
  padding: 0;
  border: 0;
  background-color: $color-button-alt;
  @include text(0.875rem, 700, 1.3125rem);
  color: $color-button-text;
  cursor: pointer;
  transition: background-color 0.2s ease;

  @include hover {
    background-color: $color-button-hover;
  }

  &:disabled {
    cursor: default;
  }

  @include respond-to(mobile-sm) {
    width: 6.75rem;
  }
}

.buy._processing {
  width: auto;
  min-width: 7.375rem;
  padding: 0 0.75rem;
  background-color: $color-button-disabled;

  @include respond-to(mobile-sm) {
    min-width: 6.75rem;
  }
}

.buy._inCart {
  background-color: $color-button-in-cart;

  @include hover {
    background-color: $color-button-in-cart;
  }
}

.check {
  width: 1.25rem;
  height: 1.25rem;
}

.spinner {
  width: 1rem;
  height: 1rem;
  border: 2px solid rgba(244, 246, 249, 0.35);
  border-top-color: $color-button-text;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
