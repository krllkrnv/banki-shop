<template>
  <header :class="$style.TheHeader">
    <div :class="$style.inner">
      <nav :class="$style.nav" aria-label="Основное меню">
        <a
          v-for="item in menuItems"
          :key="item"
          :href="'#'"
          :class="$style.navLink"
          @click.prevent
        >
          {{ item }}
        </a>
      </nav>
      <div :class="$style.searchSlot">
        <slot name="search" />
      </div>
    </div>
  </header>
</template>

<script lang="ts">
import Vue from 'vue'

const MENU_ITEMS = ['Каталог', 'Доставка', 'Оплата', 'Контакты', 'О компании']

export default Vue.extend({
  name: 'TheHeader',
  data() {
    return {
      menuItems: MENU_ITEMS,
    }
  },
})
</script>

<style lang="scss" module>
.TheHeader {
  height: $header-height;
  background-color: $color-bg;
  border-bottom: 1px solid $color-border;
}

.inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: $layout-max;
  height: 100%;
  margin: 0 auto;
  padding: 0;
}

.nav {
  display: flex;
  align-items: center;
  gap: 3rem;
}

.navLink {
  @include text(0.875rem, 400, 1.3125rem);
  color: $color-text;
  white-space: nowrap;
}

.searchSlot {
  flex-shrink: 0;
  width: 26rem;
}
</style>
