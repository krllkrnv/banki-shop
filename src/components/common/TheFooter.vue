<template>
  <footer :class="$style.TheFooter">
    <div :class="$style.inner">
      <nav :class="$style.nav" aria-label="Меню в подвале">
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
      <div :class="$style.contacts">
        <a :href="'tel:+78125555555'" :class="$style.contactItem">
          <img
            :src="phoneIcon"
            alt=""
            width="16"
            height="16"
            :class="$style.icon"
          />
          <span>+7 (812) 555-55-55</span>
        </a>
        <div :class="$style.contactItem">
          <img
            :src="addressIcon"
            alt=""
            width="16"
            height="16"
            :class="$style.icon"
          />
          <span>г. Санкт-Петербург, ул. Ефимова, 3</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script lang="ts">
import { MENU_ITEMS } from '@/constants/menu'
import phoneIconUrl from '@/assets/icons/phone.svg'
import addressIconUrl from '@/assets/icons/address.svg'
import Vue from 'vue'

export default Vue.extend({
  name: 'TheFooter',
  data() {
    return {
      menuItems: MENU_ITEMS,
    }
  },
  computed: {
    phoneIcon(): string {
      return phoneIconUrl
    },
    addressIcon(): string {
      return addressIconUrl
    },
  },
  methods: {
    handleNavClick(event: Event): void {
      event.preventDefault()
    },
  },
})
</script>

<style lang="scss" module>
.TheFooter {
  height: $footer-height;
  background-color: $color-bg-footer;

  @include respond-to(tablet) {
    height: auto;
  }
}

.inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: $layout-max;
  height: 100%;
  margin: 0 auto;
  padding-left: 6rem;

  @include respond-to(tablet) {
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 0;
    height: auto;
    padding: 1.5rem;
  }

  @include respond-to(mobile) {
    padding: 1.25rem 1rem 1.5rem;
  }
}

.nav {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 3rem;

  @include respond-to(tablet) {
    width: 100%;
    row-gap: 0.75rem;
    column-gap: 1.25rem;
    margin: 0;
    padding: 0 0 1.5rem;
  }

  @include respond-to(mobile) {
    column-gap: 1rem;
    padding-bottom: 1.25rem;
  }
}

.navLink {
  @include text(0.875rem, 400, 1.3125rem);
  color: $color-text-footer;
  white-space: nowrap;
}

.contacts {
  display: flex;
  align-items: center;
  gap: 3.1875rem;

  @include respond-to(tablet) {
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
    gap: 0.75rem;
    margin: 0;
    padding: 0;
  }
}

.contactItem {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  @include text(0.875rem, 400, 1.3125rem);
  color: $color-text-footer;
  white-space: nowrap;

  @include respond-to(tablet) {
    align-items: flex-start;
    white-space: normal;
    max-width: 100%;
  }
}

.icon {
  flex-shrink: 0;
  width: 1rem;
  height: 1rem;

  @include respond-to(tablet) {
    margin-top: 0.125rem;
  }
}
</style>
