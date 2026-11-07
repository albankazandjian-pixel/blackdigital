<template>
  <BdBox :type="type" class="tile">
    <div class="tile__container">
      <div v-if="$slots.media || media" class="tile__media">
        <slot name="media">
          <figure v-if="media">
            <img :src="media.url" :alt="media.alt" class="tile__media__image" />
          </figure>
        </slot>
      </div>
      <div v-if="title" class="tile__title">{{ title }}</div>
      <p :class="['tile__content', { 'tile__content--justify': justify }]">
        <slot />
      </p>
    </div>
  </BdBox>
</template>

<script lang="ts" setup>
import type { BdBoxType } from '../atoms/BdBox.vue'

withDefaults(
  defineProps<{
    title?: string
    type?: BdBoxType
    media?: {
      url: string
      alt: string
    }
    justify?: boolean
  }>(),
  { justify: true }
)
</script>

<style lang="scss" scoped>
.tile {
  &__title {
    font-weight: $bold;
    margin-bottom: $spacing-8;
  }
  &__content {
    &--justify {
      text-align: justify;
    }
  }
  &__container {
    display: flex;
    flex-direction: column;
    gap: $spacing-8;
    @media (min-width: $breakpoint-desktop) {
      display: unset;
    }
  }
  &__media {
    align-self: center;
    @media (min-width: $breakpoint-desktop) {
      align-self: unset;
      float: left;
      margin-right: $spacing-16;
    }
  }
}
</style>
