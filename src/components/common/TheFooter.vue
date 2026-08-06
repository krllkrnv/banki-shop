<template>
  <footer :class="$style.TheFooter">
    <div :class="$style.inner">
      <nav :class="$style.nav" aria-label="Меню в подвале">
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
import Vue from 'vue'
import phoneIcon from '@/assets/icons/phone.svg'
import addressIcon from '@/assets/icons/address.svg'

const MENU_ITEMS = ['Каталог', 'Доставка', 'Оплата', 'Контакты', 'О компании']

export default Vue.extend({
  name: 'TheFooter',
  data() {
    return {
      menuItems: MENU_ITEMS,
      phoneIcon,
      addressIcon,
    }
  },
})
</script>

<style lang="scss" module>
.TheFooter {
  min-height: $footer-height;
  background-color: $color-bg-footer;
}

.inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  width: 100%;
  max-width: $layout-max;
  min-height: $footer-height;
  margin: 0 auto;
  padding: 1.5rem;

  @include respond-to(tablet) {
    flex-direction: column;
    align-items: flex-start;
  }
}

.nav {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 3rem;

  @include respond-to(tablet) {
    gap: 1rem 1.5rem;
  }

  @include respond-to(mobile) {
    gap: 0.75rem 1rem;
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
  flex-wrap: wrap;
  gap: 2.625rem;

  @include respond-to(mobile) {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }
}

.contactItem {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  @include text(0.875rem, 400, 1.3125rem);
  color: $color-text-footer;
  white-space: nowrap;

  @include respond-to(mobile-sm) {
    white-space: normal;
  }
}

.icon {
  flex-shrink: 0;
  width: 1rem;
  height: 1rem;
}
</style>
