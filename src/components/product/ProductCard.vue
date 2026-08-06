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
        :alt="product.name"
        :class="$style.image"
        width="280"
        height="168"
      />
    </button>

    <div :class="$style.body">
      <button
        type="button"
        :class="$style.title"
        @click="handleOpen"
      >
        {{ product.name }}
      </button>

      <div :class="$style.footer">
        <template v-if="product.sold">
          <p :class="$style.soldText">Продана на аукционе</p>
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
              :class="[
                $style.price,
                { [$style._withOld]: product.oldPrice !== null },
              ]"
            >
              {{ formatPrice(product.price) }}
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
            />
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
    </div>
  </article>
</template>

<script lang="ts">
import Vue, { PropType } from 'vue'
import { formatPrice } from '@/data/products'
import { BuyButtonState, Product } from '@/types/product'
import checkIcon from '@/assets/icons/check.svg'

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
  data() {
    return {
      checkIcon,
    }
  },
  computed: {
    buyLabel(): string {
      if (this.buyState === 'processing') {
        return 'Обрабатывается'
      }
      if (this.buyState === 'inCart') {
        return 'В корзине'
      }
      return 'Купить'
    },
  },
  methods: {
    formatPrice,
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
  display: flex;
  flex-direction: column;
  width: $card-width;
  height: 20.5rem;
  background-color: $color-white;
  border: 1px solid $color-border;

  @include respond-to(mobile) {
    width: 100%;
    max-width: 22.5rem;
    height: auto;
    min-height: 20.5rem;
  }
}

._sold {
  opacity: 0.5;
}

.media {
  display: block;
  width: 100%;
  height: 10.5rem;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  overflow: hidden;
}

.image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.body {
  display: flex;
  flex: 1;
  flex-direction: column;
  border-top: 1px solid $color-border;
  padding: 1.25rem 1.5rem 1.5rem 1.5rem;
}

.title {
  display: block;
  width: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  text-align: left;
  @include text(1.125rem, 400, 1.6875rem);
  color: $color-text;
  cursor: pointer;
}

.footer {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: auto;
  min-height: 3rem;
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

.price._withOld {
  margin-top: 0;
}

.soldText {
  margin: 0;
  @include text(1rem, 700, 1.5rem);
  color: $color-text;
}

.buy {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  flex-shrink: 0;
  min-width: 7.375rem;
  height: 3rem;
  padding: 0 0.75rem;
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
}

.buy._processing {
  background-color: $color-button-disabled;
  min-width: 9.5rem;
}

.buy._inCart {
  background-color: $color-button-in-cart;
  min-width: 7.375rem;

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
