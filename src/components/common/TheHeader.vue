<template>
  <header :class="$style.TheHeader">
    <div :class="$style.inner">
      <nav :class="$style.nav" aria-label="Основное меню">
        <a
          v-for="item in menuItems"
          :key="item"
          :href="'#'"
          :class="$style.navLink"
          @click="handleNavClick"
        >
          {{ item }}
        </a>
      </nav>
      <div :class="$style.searchSlot">
        <slot name="search"></slot>
      </div>
    </div>
  </header>
</template>

<script lang="ts">
import { MENU_ITEMS } from '@/constants/menu'
import Vue from 'vue'

export default Vue.extend({
  name: 'TheHeader',
  data() {
    return {
      menuItems: MENU_ITEMS,
    }
  },
  methods: {
    handleNavClick(event: Event): void {
      event.preventDefault()
    },
  },
})
</script>

<style lang="scss" module>
.TheHeader {
  height: $header-height;
  background-color: $color-bg;
  border-bottom: 1px solid $color-border;

  @include respond-to(tablet) {
    height: auto;
  }
}

.inner {
  @include layout-shell(true);
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;

  @include respond-to(tablet) {
    flex-direction: column;
    align-items: stretch;
    gap: 1rem;
    height: auto;
    padding-top: 1rem;
    padding-bottom: 1rem;
  }

  @include respond-to(mobile) {
    gap: 0.875rem;
    padding-top: 0.875rem;
    padding-bottom: 0.875rem;
  }
}

.nav {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 3rem;

  @include respond-to(tablet) {
    order: 2;
    width: 100%;
    gap: 0.75rem 1.25rem;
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
    max-width: none;
  }
}
</style>
