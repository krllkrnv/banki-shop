<template>
  <div :class="$style.App">
    <TheHeader>
      <template #search>
        <div :class="$style.searchStub" aria-hidden="true" />
      </template>
    </TheHeader>
    <main :class="$style.main">
      <h1 :class="$style.title">Картины эпохи Возрождения</h1>
      <div :class="$style.gridStub" />
    </main>
    <TheFooter />
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import TheHeader from '@/components/common/TheHeader.vue'
import TheFooter from '@/components/common/TheFooter.vue'

export default Vue.extend({
  name: 'App',
  components: {
    TheHeader,
    TheFooter,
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
}

.title {
  margin: 0 0 2.4375rem;
  @include text(1.5rem, 700, 2.25rem);
  color: $color-text;
}

.searchStub {
  width: 100%;
  height: 3rem;
  border: 1px solid $color-border;
  background-color: $color-bg;
}

.gridStub {
  min-height: 20.5rem;
}
</style>
