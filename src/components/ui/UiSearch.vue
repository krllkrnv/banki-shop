<template>
  <form
    :class="[$style.UiSearch, { [$style._active]: isFocused }]"
    @submit.prevent="handleSubmit"
  >
    <input
      :class="$style.input"
      type="search"
      :value="value"
      :placeholder="placeholder"
      autocomplete="off"
      @input="handleInput"
      @focus="handleFocus"
      @blur="handleBlur"
    />
    <button :class="$style.button" type="submit">
      Найти
    </button>
  </form>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'UiSearch',
  props: {
    value: {
      type: String,
      default: '',
    },
    placeholder: {
      type: String,
      default: 'Поиск по названию картины',
    },
  },
  data() {
    return {
      isFocused: false,
    }
  },
  methods: {
    handleInput(event: Event): void {
      const target = event.target as HTMLInputElement
      this.$emit('input', target.value)
    },
    handleFocus(): void {
      this.isFocused = true
    },
    handleBlur(): void {
      this.isFocused = false
    },
    handleSubmit(): void {
      this.$emit('search', this.value)
    },
  },
})
</script>

<style lang="scss" module>
.UiSearch {
  display: flex;
  width: 100%;
  height: 3rem;
  background-color: $color-bg;
  box-shadow: inset 0 0 0 1px $color-border;
}

._active {
  box-shadow: inset 0 0 0 1px $color-border-active;
}

.input {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0 1rem;
  border: 0;
  background: transparent;
  @include text(0.875rem, 400, 1.3125rem);
  color: $color-text;
  outline: none;

  &::placeholder {
    color: $color-text-muted;
  }

  &::-webkit-search-decoration,
  &::-webkit-search-cancel-button {
    appearance: none;
  }
}

.button {
  flex-shrink: 0;
  width: 7.625rem;
  height: 100%;
  padding: 0;
  border: 0;
  background-color: $color-button;
  @include text(0.875rem, 700, 1.3125rem);
  color: $color-white;
  cursor: pointer;
  transition: background-color 0.2s ease;

  @include hover {
    background-color: $color-button-hover;
  }
}
</style>
