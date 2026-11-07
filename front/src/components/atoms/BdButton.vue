<template>
  <component
    :is="!!to ? 'router-link' : 'button'"
    class="bdButton"
    :class="{
      ['bdButton--' + type]: !!type,
      'bdButton--inverted': !!inverted,
      ['bdButton--' + size]: !!size
    }"
    :to="to"
  >
    <template v-if="loading && !icon">
      <span>
        <font-awesome-icon icon="spinner" spin />
      </span>
    </template>
    <template v-else-if="icon">
      <span v-if="loading" class="bdButton__icon">
        <font-awesome-icon icon="spinner" spin />
      </span>
      <span v-else class="bdButton__icon">
        <font-awesome-icon :icon="icon" />
      </span>
      <slot />
    </template>
    <template v-else>
      <slot />
    </template>
  </component>
</template>

<script lang="ts" setup>
import type { RouteLocationRaw } from 'vue-router'

withDefaults(
  defineProps<{
    type?: string
    inverted?: boolean
    size?: string
    to?: RouteLocationRaw
    disabled?: boolean
    icon?: string
    loading?: boolean
  }>(),
  {
    inverted: false,
    disabled: false,
    loading: false
  }
)
</script>
<style lang="scss" scoped>
.bdButton {
  @include font-default;
  background-color: $scheme-main;
  border: 1px solid $scheme-main-ter;
  border-radius: 4px;
  color: $scheme-invert;
  padding: 12px 28px;
  text-align: center;
  text-decoration: none;
  display: inline-block;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;
  align-self: flex-start;

  &:hover {
    background-color: $scheme-main-bis;
  }

  &:disabled,
  &[disabled] {
    border: 1px solid $scheme-main-ter;
    background-color: $scheme-main-bis;
    color: $dark-grey;
    cursor: not-allowed;
    pointer-events: none;
  }

  &--inverted {
    background-color: $scheme-invert;
    border: 1px solid $scheme-main;
    color: $scheme-main;
  }

  &--primary {
    background-color: $primary;
    color: $scheme-invert;
    &.bdButton--inverted {
      background-color: $scheme-main;
      border: 1px solid $primary;
      color: $scheme-invert;
    }
    &.bdButton:hover {
      background-color: $primary;
      filter: brightness(105%);
    }
  }

  &--small {
    font-size: 14px;
    padding: 8px 14px;

    .bdButton__icon {
      margin: 4px 0;
      display: block;
    }
  }

  &__icon {
    margin-right: 10px;
  }
}
</style>
