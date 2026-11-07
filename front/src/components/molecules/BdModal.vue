<template>
  <div v-if="model" class="modal" v-bind="$attrs">
    <div class="modal__container">
      <a title="Close" class="modal__close" @click="model = false">X</a>
      <h2 class="modal__title">{{ title }}</h2>
      <div class="modal__content">
        <slot />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
const model = defineModel<boolean>(false)

defineProps<{
  title: string
}>()
</script>

<style lang="scss" scoped>
.modal {
  position: fixed;
  margin: $spacing-16;
  top: 0;
  z-index: 99999;
  transition: opacity 400ms ease-in;
  opacity: 1;
  pointer-events: auto;

  @media (min-width: $breakpoint-tablet) {
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    margin: unset;
  }

  &__title {
    @include font-header;
    margin: $spacing-16 0;
    text-align: center;
  }

  &__content {
    max-height: calc(100vh - 130px);
    max-width: $breakpoint-tablet;
    overflow-y: auto;
  }

  &__container {
    position: relative;
    margin: $spacing-16 auto;
    padding: 5px $spacing-8 13px $spacing-8;
    border-radius: 5px;
    border: 1px solid $grey;
    background: $scheme-main;

    @media (min-width: $breakpoint-tablet) {
      padding: 5px 20px 13px 20px;
    }
  }

  &__close {
    background: #606061;
    color: $scheme-main;
    line-height: 25px;
    position: absolute;
    right: -12px;
    text-align: center;
    top: -10px;
    width: 24px;
    text-decoration: none;
    font-weight: bold;
    border-radius: 12px;
    box-shadow: 1px 1px 3px #000;
    @include font-default();

    &:hover {
      background: $scheme-invert;
    }
  }
}
</style>
