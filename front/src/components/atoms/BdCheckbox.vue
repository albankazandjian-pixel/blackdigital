<template>
  <div class="checkbox">
    <label class="checkbox__label">
      <input
        :value="modelValue"
        @input="input"
        type="checkbox"
        class="checkbox__checkbox"
        v-bind="$attrs"
      />
      <slot />
    </label>
    <p v-if="error" class="checkbox__error">
      {{ error }}
    </p>
  </div>
</template>

<script lang="ts" setup>
const emit = defineEmits(['update:modelValue'])

defineProps<{
  id: string
  label?: string
  placeholder?: string
  error?: string
  modelValue: boolean
}>()

function input(e) {
  emit('update:modelValue', (e.target as HTMLInputElement).checked)
}
</script>

<style lang="scss" scoped>
.checkbox {
  display: flex;
  flex-direction: column;

  &:not(:last-child) {
    margin-bottom: 0.75rem;
  }

  &__label {
    display: flex;
    align-items: center;
    gap: $spacing-8;
    cursor: pointer;
  }

  &__error {
    @include font-form-error;
    margin-top: $spacing-4;
  }

  &__checkbox {
    margin: 0;
    position: relative;
    width: 26px;
    height: 26px;
    color: $scheme-main;
    border: 1px solid $grey;
    border-radius: 4px;
    appearance: none;
    outline: 0;
    cursor: pointer;
    transition: background 175ms cubic-bezier(0.1, 0.1, 0.25, 1);
    &::before {
      position: absolute;
      content: '';
      display: block;
      top: 2px;
      left: 7px;
      width: 8px;
      height: 14px;
      border-style: solid;
      border-color: $scheme-invert;
      border-width: 0 2px 2px 0;
      transform: rotate(45deg);
      opacity: 0;
    }
    &:checked {
      color: $scheme-invert;
      border-color: $scheme-invert;
      background: $scheme-main;
      &::before {
        opacity: 1;
      }
    }
  }
}
</style>
