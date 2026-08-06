<template>
  <div :class="$style.ProductGallery">
    <div :class="$style.viewport">
      <img
        :src="images[activeIndex]"
        :alt="alt"
        :class="$style.image"
      />
      <button
        v-if="images.length > 1"
        type="button"
        :class="[$style.nav, $style._prev]"
        aria-label="Предыдущее изображение"
        @click="handlePrev"
      >
        ‹
      </button>
      <button
        v-if="images.length > 1"
        type="button"
        :class="[$style.nav, $style._next]"
        aria-label="Следующее изображение"
        @click="handleNext"
      >
        ›
      </button>
    </div>
    <div v-if="images.length > 1" :class="$style.dots">
      <button
        v-for="(image, index) in images"
        :key="`${image}-${index}`"
        type="button"
        :class="[$style.dot, { [$style._active]: index === activeIndex }]"
        :aria-label="`Слайд ${index + 1}`"
        @click="handleSelectSlide(index)"
      ></button>
    </div>
  </div>
</template>

<script lang="ts">
import Vue, { PropType } from 'vue'

export default Vue.extend({
  name: 'ProductGallery',
  props: {
    images: {
      type: Array as PropType<string[]>,
      required: true,
    },
    alt: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      activeIndex: 0,
    }
  },
  watch: {
    images(): void {
      this.activeIndex = 0
    },
  },
  methods: {
    handlePrev(): void {
      const last = this.images.length - 1
      this.activeIndex = this.activeIndex === 0 ? last : this.activeIndex - 1
    },
    handleNext(): void {
      const last = this.images.length - 1
      this.activeIndex = this.activeIndex === last ? 0 : this.activeIndex + 1
    },
    handleSelectSlide(index: number): void {
      this.activeIndex = index
    },
  },
})
</script>

<style lang="scss" module>
.ProductGallery {
  width: 100%;
}

.viewport {
  position: relative;
  width: 100%;
  height: 20rem;
  overflow: hidden;
  background-color: $color-bg;
}

.image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.nav {
  position: absolute;
  top: 50%;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
  border: 0;
  background-color: rgba(64, 52, 50, 0.85);
  color: $color-button-text;
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
  transform: translateY(-50%);

  @include hover {
    background-color: $color-button-hover;
  }
}

._prev {
  left: 0.75rem;
}

._next {
  right: 0.75rem;
}

.dots {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

.dot {
  width: 0.5rem;
  height: 0.5rem;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background-color: $color-border;
  cursor: pointer;
}

.dot._active {
  background-color: $color-button;
}
</style>
