<template>
  <div :class="$style.ProductList">
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
      :buy-state="getBuyState(product)"
      @open="$emit('open', $event)"
      @buy="$emit('buy', $event)"
    />
  </div>
</template>

<script lang="ts">
import Vue, { PropType } from 'vue'
import ProductCard from '@/components/product/ProductCard.vue'
import { BuyButtonState, CartMap, Product } from '@/types/product'

export default Vue.extend({
  name: 'ProductList',
  components: {
    ProductCard,
  },
  props: {
    products: {
      type: Array as PropType<Product[]>,
      required: true,
    },
    cart: {
      type: Object as PropType<CartMap>,
      required: true,
    },
    processingId: {
      type: String as PropType<string | null>,
      default: null,
    },
  },
  methods: {
    getBuyState(product: Product): BuyButtonState {
      if (this.processingId === product.id) {
        return 'processing'
      }
      if (this.cart[product.id]) {
        return 'inCart'
      }
      return 'idle'
    },
  },
})
</script>

<style lang="scss" module>
.ProductList {
  display: flex;
  flex-wrap: wrap;
  gap: $card-gap;

  @include respond-to(tablet) {
    justify-content: center;
  }

  @include respond-to(mobile) {
    gap: 1.25rem;
  }
}
</style>
