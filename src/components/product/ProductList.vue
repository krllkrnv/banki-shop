<template>
  <div :class="$style.ProductList">
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
      :buy-state="getBuyState(product)"
      @open="onOpen"
      @buy="onBuy"
    />
  </div>
</template>

<script lang="ts">
import { BuyButtonState, CartMap, Product } from '@/types/product'
import Vue, { PropType } from 'vue'
import ProductCard from '@/components/product/ProductCard.vue'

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
    onOpen(product: Product): void {
      this.$emit('open', product)
    },
    onBuy(product: Product): void {
      this.$emit('buy', product)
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
    gap: 1.5rem;
  }

  @include respond-to(mobile) {
    flex-direction: column;
    align-items: stretch;
    gap: 1.25rem;
  }
}
</style>
