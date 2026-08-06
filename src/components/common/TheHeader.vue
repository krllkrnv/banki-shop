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
  min-height: $header-height;
  background-color: $color-bg;
  border-bottom: 1px solid $color-border;
}

.inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  width: 100%;
  max-width: $layout-max;
  min-height: $header-height;
  margin: 0 auto;
  padding: 0 1.5rem;

  @include respond-to(tablet) {
    flex-wrap: wrap;
    padding-top: 1rem;
    padding-bottom: 1rem;
  }
}

.nav {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 3rem;

  @include respond-to(tablet) {
    gap: 1rem 1.5rem;
    order: 2;
    width: 100%;
  }

  @include respond-to(mobile) {
    gap: 0.75rem 1rem;
  }
}

.navLink {
  @include text(0.875rem, 400, 1.3125rem);
  color: $color-text;
  white-space: nowrap;
}

.searchSlot {
  flex-shrink: 0;
  width: 26rem;

  @include respond-to(tablet) {
    order: 1;
    width: 100%;
    max-width: 26rem;
    margin-left: auto;
  }

  @include respond-to(mobile) {
    max-width: none;
  }
}
</style>
