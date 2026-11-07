<template>
  <div class="switch">
    <input
      type="checkbox"
      :id="id"
      class="switch__checkbox"
      :value="modelValue"
      @input="input"
      :checked="modelValue"
      :v-bind="$attrs"
      :aria-label="id"
    />
    <label :for="id" class="switch__label">
      <slot />
    </label>
  </div>
</template>

<script lang="ts" setup>
const emit = defineEmits(['update:modelValue'])

defineProps<{
  id: string
  modelValue: boolean
}>()

function input(e) {
  emit('update:modelValue', (e.target as HTMLInputElement).checked)
}
</script>

<style lang="scss" scoped>
.switch {
  position: relative;
  width: fit-content;

  &__checkbox {
    user-select: none;
    opacity: 0;

    &:checked {
      & + label {
        &::before {
          background: $primary;
        }
        &::after {
          left: 1.8rem;
        }
      }
    }
  }

  &__label {
    padding-left: 2.3rem;
    padding-top: 0.3rem;
    cursor: pointer;
    line-height: 1.5;

    &::before {
      position: absolute;
      display: block;
      top: 0.54545rem;
      height: 0.375rem;
      left: 0;
      width: 3rem;
      border: 0.1rem solid transparent;
      border-radius: 4px;
      background: $scheme-invert;
      content: '';
      cursor: pointer;
    }
    &::after {
      box-shadow: 0 0 3px #7a7a7a;
      display: block;
      position: absolute;
      top: 0.3rem;
      left: 0.3rem;
      width: 1rem;
      height: 1rem;
      transform: translateZ(0);
      border-radius: 4px;
      background: $scheme-invert;
      transition: all 0.25s ease-out;
      content: '';
      cursor: pointer;
    }
  }
}
</style>
