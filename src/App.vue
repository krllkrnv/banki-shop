<template>
  <div :class="$style.App">
    <TheHeader>
      <template #search>
        <UiSearch
          v-model="query"
          @search="onSearch"
        />
      </template>
    </TheHeader>

    <main :class="$style.main">
      <h1 :class="$style.title">Картины эпохи Возрождения</h1>
      <ProductList
        :products="filteredProducts"
        :cart="cart"
        :processing-id="processingId"
        @open="onOpen"
        @buy="onBuy"
      />
      <p
        v-if="filteredProducts.length === 0"
        :class="$style.empty"
      >
        По запросу ничего не найдено
      </p>
    </main>

    <TheFooter />

    <ProductModal
      :product="selectedProduct"
      @close="onClose"
    />
  </div>
</template>

<script lang="ts">
import { CartMap, getProductName, Product } from '@/types/product'
import { products } from '@/data/products'
import { loadCart, saveCart } from '@/utils/cartStorage'
import Vue from 'vue'
import TheHeader from '@/components/common/TheHeader.vue'
import TheFooter from '@/components/common/TheFooter.vue'
import ProductModal from '@/components/modals/ProductModal.vue'
import ProductList from '@/components/product/ProductList.vue'
import UiSearch from '@/components/ui/UiSearch.vue'

const BUY_PROCESSING_MS = 2000

function buildDefaultCart(): CartMap {
  return products.reduce<CartMap>((acc, product) => {
    if (product.defaultInCart) {
      acc[product.id] = true
    }
    return acc
  }, {})
}

export default Vue.extend({
  name: 'App',
  components: {
    TheHeader,
    TheFooter,
    ProductList,
    ProductModal,
    UiSearch,
  },
  data() {
    return {
      products,
      query: '',
      cart: buildDefaultCart() as CartMap,
      processingId: null as string | null,
      selectedProduct: null as Product | null,
      buyTimerId: null as number | null,
    }
  },
  computed: {
    filteredProducts(): Product[] {
      const normalizedQuery = this.query.trim().toLowerCase()
      if (!normalizedQuery) {
        return this.products
      }
      return this.products.filter((product) =>
        getProductName(product).toLowerCase().includes(normalizedQuery)
      )
    },
  },
  created(): void {
    this.cart = loadCart(buildDefaultCart())
  },
  beforeDestroy(): void {
    this.clearBuyTimer()
  },
  methods: {
    onSearch(value: string): void {
      this.query = value
    },
    onOpen(product: Product): void {
      this.selectedProduct = product
    },
    onClose(): void {
      this.selectedProduct = null
    },
    onBuy(product: Product): void {
      if (this.processingId || this.cart[product.id] || product.sold) {
        return
      }

      this.processingId = product.id
      this.clearBuyTimer()
      this.buyTimerId = window.setTimeout(() => {
        this.$set(this.cart, product.id, true)
        saveCart(this.cart)
        this.processingId = null
        this.buyTimerId = null
      }, BUY_PROCESSING_MS)
    },
    clearBuyTimer(): void {
      if (this.buyTimerId !== null) {
        window.clearTimeout(this.buyTimerId)
        this.buyTimerId = null
      }
    },
  },
})
</script>

<style lang="scss" module>
.App {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: $color-bg;
}

.main {
  flex: 1;
  width: 100%;
  max-width: $layout-max;
  margin: 0 auto;
  padding: 2.8125rem 0 3rem;

  @media (max-width: $layout-max) {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }

  @include respond-to(tablet) {
    padding: 2rem 1.5rem 2.5rem;
  }

  @include respond-to(mobile) {
    padding: 1.5rem 1rem 2rem;
  }
}

.title {
  margin: 0 0 2.4375rem;
  @include text(1.5rem, 700, 2.25rem);
  color: $color-text;

  @include respond-to(tablet) {
    margin-bottom: 1.75rem;
  }

  @include respond-to(mobile) {
    margin-bottom: 1.25rem;
    @include text(1.25rem, 700, 1.875rem);
  }
}

.empty {
  margin: 2rem 0 0;
  @include text(0.875rem, 400, 1.3125rem);
  color: $color-text-muted;
}
</style>
