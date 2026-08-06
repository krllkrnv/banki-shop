<template>
  <div :class="$style.App">
    <main :class="$style.main">
      <h1 :class="$style.title">Картины эпохи Возрождения</h1>
    </main>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'App',
})
</script>

<style lang="scss" module>
.App {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main {
  flex: 1;
  width: 100%;
  max-width: $layout-max;
  margin: 0 auto;
  padding: 2.8125rem 0 3rem;
}

.title {
  margin: 0;
  @include text(1.5rem, 700, 2.25rem);
  color: $color-text;
}
</style>
